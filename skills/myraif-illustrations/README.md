# Illustration skill

Portable skill package location. Full source migration pending review and private storage. Repository workflow, model routing, budget and quality rules are maintained in [illustrations/AGENTS.md](../../illustrations/AGENTS.md) and [agents/README.md](../../agents/README.md). This README does not claim that an installed skill package has been updated.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
