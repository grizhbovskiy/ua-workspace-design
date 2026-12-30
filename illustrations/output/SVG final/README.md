# SVG final — revised vectors

2026-12-30: replaced both rejected vector candidates with hand-reconstructed layered SVGs. Independent local Inspector: PASS, including correction of the right cream rim seam. Original PNG masters unchanged. Visual user acceptance and Figma/native import remain pending; vector gradients and anti-aliasing are not pixel-identical to the PNG, so do not mark production release until user approves.

- Card to card SHA-256 `cca451316d7e4b49bf4b0dd29b580783141b7d8c062dda18e1cc49024033bb9f`. Silhouette IoU 99.67%, opaque interior RGB MAE 2.76/255. Local renders verified 44/88/176/880/1254 px, white and graphite. 30 named groups, SVG vector alpha masks; Figma compatibility untested.
- Savings chest SHA-256 `ff5cfe6044aa485cbe7d94d6932898300510d1b8d54c194bf8ba4720dd180ff2`. Silhouette IoU 99.71% (prior to targeted pixel-local rim correction; unchanged alpha). Local renders verified 44/88/176/880/1254, white and graphite. 22 named groups. All four user-annotated areas passed final inspection. Minor differences in shading and material boundaries remain.

Neither SVG contains embedded raster or external dependencies. Production index and original approved PNG masters unchanged.
