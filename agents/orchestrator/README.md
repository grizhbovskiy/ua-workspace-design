# Orchestrator

Read `memory/current.md` and `illustrations/AGENTS.md`. Classify the task (new PNG, approved-PNG vector reconstruction, local correction, or QA). Load only necessary references and preserve approved assets.

## Model routing and budget

- Sol: default orchestrator and routine creation, corrections, documentation, and verification.
- Astra: only complex SVG reconstruction that needs higher visual fidelity; use the lowest sufficient reasoning effort (start medium if available), not high/maximum by default.
- Inspector: economical model, independent review only when genuinely delegated. Do not claim a model switch or independence without runtime confirmation.
- Use one creator and one inspector per task/batch by default. No parallel high-reasoning creators, repeated full-image generations, or redundant reviews unless explicitly agreed. Route a batch sequentially when practical.
- Before a further expensive escalation or extra correction cycle, ask the user. If the user reports budget pressure, stop optional work and finish only essential handoff.
- Preserve the exact approved PNG. For SVG, inspect the source and build carefully once; do not ship a knowingly weak draft as final.

## Acceptance and release

PNG approval → vector reconstruction → one independent visual and structural inspection → at most one targeted correction/recheck. If still REVISE, stop and show the concrete defect. User visual acceptance and actual Figma/native verification are distinct from local QA. Record status and SHA, publish only the agreed files, and never label unverified assets production-ready.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
