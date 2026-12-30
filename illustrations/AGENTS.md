# Illustration workflow

Read `memory/current.md` and load only relevant references. Create one PNG candidate and obtain explicit visual approval before SVG reconstruction. Keep historical versions and QA. Never overwrite approved PNG masters or originals unless explicitly requested. Never commit secrets or confidential assets to a public repository.

## Mandatory cost and routing rules

Sol by default. Astra only for complex SVG reconstruction, lowest sufficient reasoning effort. One creator and one independent inspector per task/batch; no parallel high-reasoning runs or redundant full reviews without explicit approval. One targeted correction cycle maximum; if unresolved, report and ask. Never claim model routing or independent QA without verification. Stop optional operations when budget pressure is reported.

## SVG acceptance

Treat the approved PNG as visual ground truth. Reproduce geometry, materials, soft bevels, satin lighting, shadows and overlap with smooth Bézier paths, meaningful editable groups and vector gradients. No embedded raster, autotracing, blur filters, excessive strips, seams, spikes, hard outlines or discontinuous shading. Use full-size source, render 44/88/176/880 px and source size on white and graphite, compare equal scale and inspect all joins and specified local defects. Structural check alone is not visual acceptance. Use exact SHA and independent Inspector status; targeted fixes require only changed-area and regression checks. Actual Figma/native import and user acceptance must be separately recorded; no claim of pixel equivalence or production readiness while unverified.

## Storage

Daily work and QA: `output/YYYY-MM-DD/`. User-approved PNG masters: `output/PNG final/`. Latest reviewed SVG variants: `output/SVG final/`; record review status there. Release to `production/svg/` and update its index only after approval and QA. Keep register and memory up to date after meaningful changes. See role files under `agents/`.
