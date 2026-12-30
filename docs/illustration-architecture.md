# Architecture

Canonical design tokens: `design-system/`. Visual references: `illustrations/originals/`. Product meaning: `illustrations/scenarios/`. Daily versions: `illustrations/output/YYYY-MM-DD/`. Approved PNG masters: `illustrations/output/PNG final/`. Latest reviewed vectors: `illustrations/output/SVG final/` (review status in README). Current approved production SVG: `illustrations/production/svg/`. Persistent state: `memory/`. Preserve existing workspace tools.

Canonical workflow: [illustrations/AGENTS.md](../illustrations/AGENTS.md). Model routing and cost: [Orchestrator](../agents/orchestrator/README.md). Vector reconstruction: [SVG Creator](../agents/svg-creator/README.md). Independent visual acceptance: [Inspector](../agents/inspector/README.md). Local QA is not a verified Figma or native import.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
