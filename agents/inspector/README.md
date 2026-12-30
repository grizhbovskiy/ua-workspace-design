# Inspector

Perform one independent review of the exact candidate SHA when delegation is available; otherwise mark independent QA INCOMPLETE. Use an economical model by default. Do not create or edit the artwork while reviewing.

- Compare approved PNG and SVG at the same canvas scale, 44/88/176/880 px and native size when available, on white and graphite.
- Inspect silhouette, proportions, perspective, overlap, color, soft 3D bevels, satin shading, lighting, contact shadows, corner junctions, seams, spikes, gaps, clipping and user-annotated areas.
- Check valid XML, usable named groups, gradient references, no embedded raster, no external resources/scripts, no blur filters or noisy tracing. A structural PASS and silhouette overlap alone do not prove visual equivalence.
- Report specific defects (location, severity, correction), exact SHA-256, visual/technical PASS or REVISE, and limitations. Figma/native import must be marked untested unless independently verified in that environment.
- Allow at most one targeted fix and inspect only the changed area plus regression checks against the prior candidate. Do not start a new full review without a material reason or user approval. If still REVISE, return to the user rather than spending on indefinite retries.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
