# Illustration workspace

Daily work: `output/YYYY-MM-DD/<scenario>/v01/`, `v02/`, etc. Store transparent PNG first; create editable SVG only after explicit visual approval. Keep QA under `<scenario>/qa/v01/`. Never overwrite previous versions.

`originals/` contains approved visual references; `scenarios/` contains product meaning only; `output/PNG final/` contains approved PNG masters; `output/SVG final/` contains the latest reviewed vector variants and their QA status; `production/svg/` contains the latest approved production SVG for each stable ID. Register each candidate in the daily register and each released SVG in the production index. No confidential assets or credentials may be committed to a public repository.

Follow [AGENTS.md](AGENTS.md) for model routing, budget and visual SVG quality gates.
