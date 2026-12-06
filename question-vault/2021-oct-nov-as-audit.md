# 2021 October/November AS mapping audit — 6 December 2026

## Scope

This batch covers only the AS priority:
- Mathematics 9709 Paper 1 Pure Mathematics 1 and Paper 4 Mechanics.
- Physics 9702 Paper 1 Multiple Choice, Paper 2 AS Structured Questions and Paper 3 Advanced Practical Skills.

No Maths P2/P3 or Physics P4/P5 A2 content is included.

## Mathematics 9709

### Paper 1 Pure Mathematics 1

| Component | Questions | Marks |
|---|---:|---:|
| /11 | 10 | 75 |
| /12 | 12 | 75 |
| /13 | 10 | 75 |

Question-topic assignments were checked against the individual question lists and exact question papers. /11 covers binomial expansion, quadratics, sequences, trigonometry, circular measure, coordinate geometry, functions and differentiation. /12 covers trigonometry, functions, coordinate geometry, sequences, circular measure and differentiation. /13 covers functions, binomial expansion, differentiation, sequences, coordinate geometry and trigonometry.

### Paper 4 Mechanics

| Component | Questions | Marks |
|---|---:|---:|
| /41 | 7 | 50 |
| /42 | 7 | 50 |
| /43 | 6 | 50 |

Question-by-question tags were assigned from the actual QP bodies and matching mark schemes:
- /41: multi-stage kinematics; collision and kinetic-energy loss; coplanar force equilibrium; friction on an inclined plane; work/energy/power on a slope; variable acceleration and velocity-time analysis; connected particles and subsequent motion.
- /42: velocity-time graph and distance; towing system and Newton's laws; energy and friction on a curved track; displacement/velocity calculus; engine power on a slope; force equilibrium; two particles moving on a rough incline.
- /43: impact/momentum and energy; string tensions and equilibrium; energy transfer in a bounce; work and engine power; variable acceleration/calculus; connected particles with friction and limiting equilibrium.

The three variants have 20 question references in total.

## Physics 9702

### Paper 1 Multiple Choice

All 40 questions from each of /11, /12 and /13 were mapped (120 total). The chapter tags were checked against the per-question inventory on Pastopic:
- /11: Physical quantities/units, waves, kinematics, dynamics, forces/density/pressure, work/energy/power, deformation, superposition, electric fields/electricity/DC circuits and particle physics.
- /12: the same AS chapter coverage, with its variant-specific question order and distribution.
- /13: the same AS chapter coverage, with its variant-specific question order and distribution.

### Paper 2 AS Structured Questions

The existing /21 and /23 records each cover all six questions. /22 already had Q1 and Q3–Q7, but Q2 was absent. The exact 9702/22/O/N/21 QP and matching MS confirm that Q2 is the electric-field question, including the charged oil drop between parallel plates and electric-field-line comparison. Added Q2 with the legacy AS electric-field topics 9.4 and 9.5. This completes the /22 sequence from Q1 to Q7.

### Paper 3 Advanced Practical Skills

The October/November 2021 catalogue includes /31, /33, /34, /35 and /36. Each has two tasks and a 40-mark total:
- /31: oscillations experiment and second practical investigation.
- /33: resistor combinations in an electrical circuit and graph/data analysis.
- /34: electrical circuit and potential-difference/length investigation.
- /35: metre-rule oscillations and second practical investigation.
- /36: wooden-strip oscillations and an underwater lifting/air-volume investigation.

Both tasks of all five variants are mapped to the established Paper 3 practical-skill taxonomy. All ten tasks are included.

The /36 paper was already present in the Paper Finder manifest, but the component-name lookup omitted code 36 and therefore displayed a generic title. Added the missing 36 → Advanced Practical Skills label and a regression assertion. The exact /36 mark scheme was checked through a second archive mirror after the PapaCambridge PDF endpoint failed to load in the web reader; the matching component/session and 40-mark maximum were confirmed.

## Source verification

Exact direct QP/MS pairs were checked for all 15 scoped components:
- Maths: 9709_w21_qp/ms_11, _12, _13, _41, _42, _43.
- Physics: 9702_w21_qp/ms_11, _12, _13, _22, _31, _33, _34, _35, _36.

The direct PapaCambridge QP/MS files are the Paper Finder resources. For the two practical MS PDFs that did not render in the web reader (/35 and /36), matching component/session identity and paper maximum were confirmed through alternate mirrors.

## Regression and status

- Added 183 unique references: Maths 52; Physics 131.
- Existing 18 Physics P2 references were retained; the missing /22 Q2 was added, resulting in 19 complete P2 references across /21,/22,/23.
- Full scoped 2021 O/N map: 201 references (Maths 52, Physics 149).
- Branch static totals: 3,414 references (Physics 2,125; Maths 731; CS 558).
- No duplicate question keys or invalid Workload Manager chapter/topic IDs.
- Data tests assert exact question counts, sequential question numbering, topic/chapter IDs and exact QP sources.
- Browser tests cover all six Maths variants, all three Physics P1 variants, the missing Physics P2 /22 Q2, and all five Physics P3 variants including /36.
- PR #72 passed full regression/browser CI and merged to main as `f75458851dabb8d578cacf8c0800832d940fcd72`. All 183 references are live in main.


## Follow-up regression guard — 2021 O/N Physics P2

- Added explicit assertions for all three P2 components: /21 has Q1–Q6, /22 has Q1–Q7, /23 has Q1–Q6.
- The special /22 Q2 legacy electric-field mapping remains separately asserted.
- No new question records were required; this PR closes a missing full-component test assertion.


## PR #77 merge confirmation

- PR #77 merged as `d32e084012e1a8007e165744988e8c15fda80389` after CI passed (run #47659767444).
- Full P2 sequences now have explicit assertions: /21 six questions, /22 seven, /23 six. No question-map data changed.
