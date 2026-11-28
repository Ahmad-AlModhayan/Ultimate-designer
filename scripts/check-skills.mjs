#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { parseDocument } from "yaml";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PROMOTED_BUCKETS = ["workflows", "foundations"];
const failures = [];

function fail(msg) {
  failures.push(msg);
}

function walkFiles(dir, predicate, results = []) {
  if (!existsSync(dir)) return results;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === "node_modules" || entry.name === ".git") continue;
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      walkFiles(full, predicate, results);
    } else if (predicate(full, entry.name)) {
      results.push(full);
    }
  }
  return results;
}

function parseYamlStrict(raw, label) {
  const doc = parseDocument(raw, { strict: true, uniqueKeys: true });
  if (doc.errors.length > 0) {
    fail(`${label}: YAML error: ${doc.errors[0].message.split("\n")[0]}`);
    return null;
  }
  return doc.toJS();
}

function stripCodeBlocks(md) {
  return md.replace(/```[\s\S]*?```/g, "");
}

// 1. Collect and validate all SKILL.md files
const allSkillFiles = walkFiles(join(root, "skills"), (_, name) => name === "SKILL.md");
const promoted = [];
const workflowNames = new Set();
const foundationNames = new Set();
const skillContents = [];

for (const file of allSkillFiles) {
  const rel = relative(root, file).replace(/\\/g, "/");
  const parts = rel.split("/"); // skills/<bucket>/<skill-name>/SKILL.md
  if (parts.length < 4) {
    fail(`${rel}: unexpected skill directory nesting`);
    continue;
  }
  const bucket = parts[1];
  const folderName = parts[2];
  const raw = readFileSync(file, "utf8");
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) {
    fail(`${rel}: missing YAML frontmatter`);
    continue;
  }
  const fm = parseYamlStrict(match[1], rel);
  if (!fm) continue;

  for (const key of ["name", "description"]) {
    if (typeof fm?.[key] !== "string" || fm[key].trim() === "") {
      fail(`${rel}: missing or empty \`${key}\``);
    }
  }
  if (fm.name !== folderName) {
    fail(`${rel}: frontmatter name "${fm.name}" does not match folder "${folderName}"`);
  }

  skillContents.push({ rel, bucket, name: folderName, raw });

  if (PROMOTED_BUCKETS.includes(bucket)) {
    promoted.push({ rel, bucket, name: folderName, dir: dirname(file), fm });
    if (bucket === "workflows") workflowNames.add(folderName);
    if (bucket === "foundations") foundationNames.add(folderName);
  }
}

// 2. Validate promoted skills: openai.yaml, invocation parity, docs, README links
const rootReadmePath = join(root, "README.md");
const rootReadme = existsSync(rootReadmePath) ? readFileSync(rootReadmePath, "utf8") : "";
if (!rootReadme) fail("README.md: missing at repo root");

const bucketReadmes = {};
for (const bucket of PROMOTED_BUCKETS) {
  const p = join(root, "skills", bucket, "README.md");
  if (!existsSync(p)) {
    fail(`skills/${bucket}/README.md: missing`);
    bucketReadmes[bucket] = "";
  } else {
    bucketReadmes[bucket] = readFileSync(p, "utf8");
  }
}

for (const skill of promoted) {
  const relDir = `skills/${skill.bucket}/${skill.name}`;
  const openaiPath = join(skill.dir, "agents", "openai.yaml");
  if (!existsSync(openaiPath)) {
    fail(`${relDir}/agents/openai.yaml: missing`);
  } else {
    const openaiRaw = readFileSync(openaiPath, "utf8");
    const openai = parseYamlStrict(openaiRaw, `${relDir}/agents/openai.yaml`);
    if (openai) {
      if (
        typeof openai?.interface?.display_name !== "string" ||
        openai.interface.display_name.trim() === ""
      ) {
        fail(`${relDir}/agents/openai.yaml: missing interface.display_name`);
      }
      if (
        typeof openai?.interface?.short_description !== "string" ||
        openai.interface.short_description.trim() === ""
      ) {
        fail(`${relDir}/agents/openai.yaml: missing interface.short_description`);
      }

      if (skill.bucket === "workflows") {
        if (skill.fm["disable-model-invocation"] !== true) {
          fail(`${skill.rel}: workflow skill must set disable-model-invocation: true`);
        }
        if (openai?.policy?.allow_implicit_invocation !== false) {
          fail(
            `${relDir}/agents/openai.yaml: workflow skill must set policy.allow_implicit_invocation: false`,
          );
        }
      } else if (skill.bucket === "foundations") {
        if (skill.fm["disable-model-invocation"] !== undefined) {
          fail(`${skill.rel}: foundation skill must omit disable-model-invocation`);
        }
        if (openai?.policy !== undefined) {
          fail(`${relDir}/agents/openai.yaml: foundation skill must omit policy`);
        }
      }
    }
  }

  // Docs page parity
  const docRel = `docs/${skill.bucket}/${skill.name}.md`;
  const docPath = join(root, docRel);
  if (!existsSync(docPath)) {
    fail(`${docRel}: missing docs page`);
  } else {
    const docBody = stripCodeBlocks(readFileSync(docPath, "utf8"));
    if (/^#\s+/m.test(docBody)) {
      fail(`${docRel}: must not contain an H1 heading (# ...)`);
    }
    for (const section of ["## What it does", "## When to reach for it", "## Where it fits"]) {
      if (!docBody.includes(section)) {
        fail(`${docRel}: missing required section "${section}"`);
      }
    }
  }

  // README link parity
  if (rootReadme && !rootReadme.includes(`skills/${skill.bucket}/${skill.name}/SKILL.md`)) {
    fail(`README.md: missing link to skills/${skill.bucket}/${skill.name}/SKILL.md`);
  }
  const bReadme = bucketReadmes[skill.bucket];
  if (bReadme && !bReadme.includes(`${skill.name}/SKILL.md`)) {
    fail(`skills/${skill.bucket}/README.md: missing link to ${skill.name}/SKILL.md`);
  }
}

// 3. Composition & cross-link invariants
for (const s of skillContents) {
  const noCode = stripCodeBlocks(s.raw);
  // Check forbidden relative cross-skill paths like ../other-skill/FILE.md
  const relSkillLinks = noCode.match(/\]\(\.\.\/[a-z0-9-]+\/[^)]+\)/gi);
  if (relSkillLinks) {
    fail(`${s.rel}: forbidden relative cross-skill link(s): ${relSkillLinks.join(", ")}`);
  }

  // Check Call the Skill tool directives only reference foundations
  const lines = noCode.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (/call the skill tool/i.test(line)) {
      const quoted = [...line.matchAll(/(?:"|`)([a-z0-9-]+)(?:"|`)/g)].map((m) => m[1]);
      if (quoted.length === 0) {
        fail(`${s.rel}:${i + 1}: "Call the Skill tool" directive names no quoted skill`);
      }
      for (const target of quoted) {
        if (workflowNames.has(target)) {
          fail(`${s.rel}:${i + 1}: cannot invoke user-invoked workflow "${target}" via Skill tool`);
        } else if (!foundationNames.has(target)) {
          fail(`${s.rel}:${i + 1}: Skill tool target "${target}" is not a foundation skill`);
        }
      }
    }
  }
}

// 4. .claude-plugin/plugin.json parity
const pluginJsonPath = join(root, ".claude-plugin", "plugin.json");
if (!existsSync(pluginJsonPath)) {
  fail(".claude-plugin/plugin.json: missing");
} else {
  const pluginJson = JSON.parse(readFileSync(pluginJsonPath, "utf8"));
  const declared = [...(pluginJson.skills ?? [])].sort();
  const expected = promoted.map((s) => `./skills/${s.bucket}/${s.name}`).sort();
  if (JSON.stringify(declared) !== JSON.stringify(expected)) {
    const missing = expected.filter((x) => !declared.includes(x));
    const extra = declared.filter((x) => !expected.includes(x));
    if (missing.length) fail(`.claude-plugin/plugin.json: missing skills: ${missing.join(", ")}`);
    if (extra.length) fail(`.claude-plugin/plugin.json: unexpected skills: ${extra.join(", ")}`);
  }
}

// 5. Router parity in ask-designer
const routerPath = join(root, "skills", "workflows", "ask-designer", "SKILL.md");
if (!existsSync(routerPath)) {
  fail("skills/workflows/ask-designer/SKILL.md: missing");
} else {
  const routerText = readFileSync(routerPath, "utf8");
  for (const skill of promoted) {
    if (skill.name === "ask-designer") continue;
    if (!routerText.includes(skill.name)) {
      fail(`skills/workflows/ask-designer/SKILL.md: missing reference to "${skill.name}"`);
    }
  }
}

// 6. Zero em-dashes across all markdown files
const allMdFiles = walkFiles(root, (_, name) => name.endsWith(".md"));
for (const md of allMdFiles) {
  const content = readFileSync(md, "utf8");
  const lines = content.split(/\r?\n/);
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes("\u2014")) {
      fail(`${relative(root, md).replace(/\\/g, "/")}:${i + 1}: contains forbidden em-dash (U+2014)`);
    }
  }
}

if (failures.length > 0) {
  console.error(`Check failed with ${failures.length} error(s):\n`);
  for (const f of failures) {
    console.error(`- ${f}`);
  }
  process.exit(1);
}

console.log(
  `All checks passed: ${promoted.length} promoted skills (${workflowNames.size} workflows, ${foundationNames.size} foundations), docs, manifests, router, and zero em-dashes across ${allMdFiles.length} markdown files.`,
);
