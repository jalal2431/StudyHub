# 2023 October/November AS paper mapping audit

Branch: `as/2023-oct-nov-maths-physics-gaps`

## Scope and component inventory

All currently catalogue-listed variants of the requested AS papers are included.

| Subject / paper | Components | Question count |
|---|---|---:|
| Maths 9709 Paper 1 Pure Mathematics 1 | /11, /12, /13 | 11 each (33) |
| Maths 9709 Paper 4 Mechanics | /41, /42, /43 | 7 each (21) |
| Physics 9702 Paper 1 Multiple Choice | /12 | 40 |
| **Total** | **7 components** | **94** |

## Direct source pairs

- [9709/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_11.pdf)
- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_12.pdf)
- [9709/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_13.pdf)
- [9709/41 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_41.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_41.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_42.pdf)
- [9709/43 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_43.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_43.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_12.pdf)

All seven QP/MS pairs were opened and checked for the exact component and October/November 2023 identity. The QP covers confirm 75 marks for each Maths P1 variant, 50 marks for each Mechanics variant, and 40 marks for Physics P1 /12.

## Maths Paper 1 topic assignments

- /11: Q1 Series/binomial; Q2 Quadratics; Q3 Differentiation; Q4 Functions; Q5 Trigonometry; Q6 Circular measure; Q7 Series; Q8 Circular measure; Q9 Functions; Q10 Differentiation; Q11 Coordinate geometry.
- /12: Q1 Series/binomial; Q2 Trigonometry; Q3 Coordinate geometry; Q4 Circular measure; Q5 Series; Q6 Differentiation; Q7 Trigonometry; Q8 Functions; Q9 Circular measure; Q10 Differentiation; Q11 Coordinate geometry.
- /13: Q1–2 Coordinate geometry; Q3 Trigonometry; Q4–5 Series/binomial; Q6 Differentiation; Q7 Functions; Q8–9 Differentiation; Q10 Circular measure; Q11 Integration.

These question-topic assignments were cross-checked against per-question topic inventories and the question text. They use the existing 9709 Paper 1 topic IDs.

## Maths Mechanics topic assignments

The seven questions in each component are mapped individually using the existing 9709 Paper 4 topic taxonomy:
- /41: energy/work/power; Newton's laws; kinematics; mixed kinematics/friction; forces; mixed kinematics/dynamics; kinematics.
- /42: energy/work/power; forces; mixed kinematics/dynamics; equilibrium/friction; kinematics; mixed dynamics/energy; kinematics.
- /43: kinematics; momentum; mixed forces/dynamics; energy/work/power; forces; kinematics; connected-particle forces/dynamics.

**Series-specific mark-scheme note:** 9709/43/O/N/23 states that all candidates were awarded full marks for Q1 and Q2(a) due to a series-specific issue. The map keeps the original question numbering and the relevant topic tags; this note is preserved here for review context.

## Physics Paper 1 /12 chapter mapping

All 40 MCQs are mapped to the 2022–2027 Workload Manager AS chapter tree. The sequence follows the question content: physical quantities/units (Q1–3), forces and equilibrium (Q4), kinematics (Q5–6), dynamics/momentum (Q7–10), forces/pressure (Q11–14), work/energy (Q15–17), deformation (Q18–19), waves (Q20–24), superposition (Q25–29), electricity (Q30–32), D.C. circuits (Q33–37), and particle physics (Q38–40). The final chapter group also reflects the retained legacy AS particle-physics syllabus content.

## Regression and status

- Added 94 records: Maths 54, Physics 40.
- Data assertions cover exact question counts, sequential question numbers, topic/chapter IDs, mapping granularity and direct QP sources.
- Browser tests verify all 33 Maths P1, all 21 Mechanics and all 40 Physics P1 references appear for the session filters, and that every expected variant has its direct QP link.
- Static branch totals: 3,548 unique records (Physics 2,205; Maths 785; CS 558); no duplicate keys; all new IDs validated.
- PR #74 passed full regression/browser CI (run #47657934667) and merged to main as `7eaad88d3c9e6eded52a5b67a48a2f4eac9e6014`. All 94 references are live in main.
