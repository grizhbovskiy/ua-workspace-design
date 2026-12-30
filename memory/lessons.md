# Lessons

Record verified findings here; avoid duplicating session transcripts.

## 2026-12-30 — Card to card and savings chest SVG

Initial SVGs passed structural checks but were rejected by the user: geometry and satin volume did not match the approved PNG. Chest defects: latch shape/edge, right cream rim seam/spike, lid-right highlight, left shell outline. Transfer: flat cards and arrow ribbons; edge transitions and contact shadows overlooked.

Reconstructed from the full-size approved PNGs with smooth hand-built contours, gradients and editable groups; independent Inspector passed after a targeted right-rim seam fix. Local visual/structural QA does not confirm actual Figma/native import or exact pixel equality; PNG masters unchanged.

Cost lesson: two parallel high-reasoning Astra creators plus repeated checks consumed excessive user quota. Default to Sol; use Astra only for complex vector work at the lowest sufficient reasoning, one creator and one Inspector per task/batch, one targeted correction/recheck maximum. Ask before expensive escalation; stop optional work on budget pressure. Do careful source measurement and edge inspection on the first attempt instead of generating a cheap but visibly inaccurate draft.

## SVG size gate

Target ≤30,000 bytes; hard default maximum 50,000 bytes per actual uncompressed editable `.svg`, including each variant. Build efficiently from the beginning, run deterministic optimization without an AI agent, measure bytes and verify appearance against the approved PNG. Above the limit: REVISE, not final, unless Andrew approves an explicit per-file exception. Full policy: `illustrations/AGENTS.md`.
