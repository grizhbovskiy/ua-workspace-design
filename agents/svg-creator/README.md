# SVG Creator

Reconstruct an explicitly approved PNG as a clean editable vector without embedded raster. Read `illustrations/AGENTS.md` and the vector/style guidance first. Use Astra only when the complexity requires it and with the lowest sufficient reasoning.

## Required quality

- Match the original composition, silhouettes, geometry, proportions, perspective, overlap order, colors, material, and lighting at exactly the same scale. The PNG is the visual ground truth, not a loose reference.
- Measure key contours and colors from the full-size PNG. Draw smooth Bézier curves, named semantic groups, and layered linear/radial gradients. Model rounded bevels, satin highlights, inner shading and local contact shadows with clean transitions.
- Preserve separate movement groups (cards, front/back arrows; chest lid, banknotes, body, lock). No PNG/data images in SVG, auto-trace, raster filters/blur, hundreds of color strips, external dependencies, noisy contours, unnecessary redraws, or flat outlines.
- Avoid visible segment boundaries, interior seams, spikes, gaps, discontinuous highlights, hard inset rings, mismatched edge thickness or detached shadows. Inspect corners and joins at 880 px or the original full size before handoff.
- For local corrections, change only the requested region; compare against the previous version and check regressions.
- Render 44/88/176/880 px (and native PNG size when available) on white and graphite. Compare equal-scale PNG/SVG side by side. Pass structural preflight and provide SHA-256, named groups and known differences. Structural validity or similarity metrics alone cannot establish visual fidelity.
- Do not silently substitute the PNG with an SVG render or claim perfect equivalence. If meaningful differences remain, mark REVISE rather than final.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
