# Hardcoded Vendor Lock-In

Skills in `Ultimate-designer` must never require a paid SaaS account, proprietary API key, or single external MCP server to function.

## Why This Is Out of Scope

Design skills should work immediately in a clean local repo using standard web, native, and CLI tooling. External services such as Figma MCP, Uizze MCP, Sleek API, or HyperFrames cloud rendering are valuable **optional enhancers**: a workflow may integrate with them when already authenticated in the user's environment, and must degrade cleanly to local files, tokens, or browser rendering when absent.
