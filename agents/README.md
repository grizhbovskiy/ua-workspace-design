# Agent roles

Orchestrator, Creator, SVG Creator, Inspector. Sol is the economical default; Astra is reserved for complex SVG work with the lowest sufficient reasoning. One creator and one independent inspector per task/batch; one targeted correction at most. Actual model routing and independent execution must be verified. Role-level rules: [Orchestrator](orchestrator/README.md), [SVG Creator](svg-creator/README.md), [Inspector](inspector/README.md). Canonical workflow: [illustrations/AGENTS.md](../illustrations/AGENTS.md).

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
