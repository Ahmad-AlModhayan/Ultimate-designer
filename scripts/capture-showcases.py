#!/usr/bin/env python3
"""Render showcase HTML pages in real Chromium and run Finish Gate probes."""

from pathlib import Path
import sys
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "assets" / "showcase"
OUT_DIR.mkdir(parents=True, exist_ok=True)

CHROME_CANDIDATES = [
    Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe"),
    Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"),
]

TARGETS = [
    ("examples/before-after/without-ultimate-designer.html", "before-after-slop.png", 1280, 800),
    ("examples/before-after/with-ultimate-designer.html", "before-after-crafted.png", 1280, 800),
    ("examples/web-page/index.html", "web-page.png", 1440, 900),
    ("examples/product-ui/index.html", "product-ui.png", 1440, 900),
    ("examples/mobile-app/index.html", "mobile-app.png", 1440, 900),
    ("examples/motion-video/index.html", "motion-video.png", 1440, 900),
    ("examples/design-review/index.html", "design-review.png", 1440, 900),
]


def find_browser() -> str | None:
    for candidate in CHROME_CANDIDATES:
        if candidate.exists():
            return str(candidate)
    return None


def main() -> int:
    exe = find_browser()
    launch_kwargs = {"headless": True}
    if exe:
        launch_kwargs["executable_path"] = exe

    failures: list[str] = []

    with sync_playwright() as p:
        browser = p.chromium.launch(**launch_kwargs)
        try:
            for rel_html, out_name, width, height in TARGETS:
                html_path = ROOT / rel_html
                out_path = OUT_DIR / out_name
                context = browser.new_context(
                    viewport={"width": width, "height": height},
                    device_scale_factor=2,
                )
                page = context.new_page()
                console_errors: list[str] = []
                page_errors: list[str] = []

                page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
                page.on("pageerror", lambda err: page_errors.append(str(err)))

                page.goto(html_path.as_uri(), wait_until="networkidle", timeout=30000)
                page.evaluate("() => document.fonts.ready")
                page.wait_for_timeout(350)

                probe = page.evaluate(
                    """() => {
                        const overflowX = document.documentElement.scrollWidth > window.innerWidth;
                        const brokenImgs = [...document.querySelectorAll('img')]
                            .filter(i => !i.complete || i.naturalWidth === 0)
                            .map(i => i.src);
                        const emptySvgs = [...document.querySelectorAll('svg')]
                            .filter(s => {
                                const r = s.getBoundingClientRect();
                                return r.width === 0 || r.height === 0;
                            }).length;
                        return {
                            innerWidth: window.innerWidth,
                            scrollWidth: document.documentElement.scrollWidth,
                            overflowX,
                            brokenImgs,
                            emptySvgs,
                        };
                    }"""
                )

                if probe["overflowX"]:
                    failures.append(
                        f"{rel_html}: horizontal overflow ({probe['scrollWidth']} > {probe['innerWidth']})"
                    )
                if probe["brokenImgs"]:
                    failures.append(f"{rel_html}: broken images {probe['brokenImgs']}")
                if probe["emptySvgs"] > 0:
                    failures.append(f"{rel_html}: {probe['emptySvgs']} empty SVG element(s)")
                if console_errors:
                    failures.append(f"{rel_html}: console errors: {console_errors}")
                if page_errors:
                    failures.append(f"{rel_html}: page errors: {page_errors}")

                page.screenshot(path=str(out_path), full_page=False)
                print(
                    f"Captured {out_name} ({width}x{height}@2x) | "
                    f"scrollW={probe['scrollWidth']}/{probe['innerWidth']} | "
                    f"brokenImgs={len(probe['brokenImgs'])} | emptySvgs={probe['emptySvgs']}"
                )
                context.close()
        finally:
            browser.close()

    if failures:
        print("\nVisual Finish Gate FAILED:", file=sys.stderr)
        for item in failures:
            print(f"- {item}", file=sys.stderr)
        return 1

    print(f"\nAll {len(TARGETS)} showcase captures passed Visual Verification Finish Gate.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
