# 2023 February/March AS question-map audit

Branch: `as/2023-feb-march-three-gaps`

## Scope

These were the final three catalogue-listed 2023 February/March components in the requested AS scope that had no question references.

| Component | Questions | Marks |
|---|---:|---:|
| Maths 9709/12 Paper 1 Pure Mathematics 1 | 11 | 75 |
| Maths 9709/42 Paper 4 Mechanics | 7 | 50 |
| Physics 9702/12 Paper 1 Multiple Choice | 40 | 40 |
| **Total** | **58** | **165** |

## Exact source pairs

- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_ms_12.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_ms_42.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_ms_12.pdf)

All six PDFs were opened and checked for exact component, February/March 2023 identity and maximum marks. The Physics question paper explicitly states 40 questions and 40 marks; the matching mark scheme contains answers for Q1–Q40.

## Maths 9709/12 topic mapping

Question-level inventory cross-check:
1. Quadratics
2. Quadratics
3. Differentiation
4. Sequences
5. Coordinate geometry
6. Sequences
7. Trigonometry
8. Circular measure
9. Functions
10. Differentiation
11. Coordinate geometry

Existing 9709 Paper 1 topic IDs are used.

## Maths 9709/42 topic mapping

The seven questions are mapped using the existing Mechanics subtopic taxonomy. Multiple tags are retained when a question genuinely tests more than one area.

1. Kinematics; energy/work/power; Newton's laws
2. Kinematics; Newton's laws
3. Kinematics
4. Energy/work/power; Newton's laws
5. Forces and equilibrium
6. Forces and equilibrium; Newton's laws
7. Kinematics; energy/work/power; momentum

The topic assignments were checked against the question text and the per-question topic inventory. The independent chapter-level inventory identifies Kinematics, Forces, Work/Power/Energy and Newton's Laws across the seven questions; the detailed subtopic mapping is preserved in the map.

## Physics 9702/12 chapter mapping

All 40 MCQs were classified from their question content using the current AS chapter tree:
- Q1–3: Physical quantities and units
- Q4: Dynamics/momentum
- Q5–6: Kinematics
- Q7–10: Dynamics, force and collisions
- Q11–15: Forces, density and pressure
- Q16–17: Work, energy and power
- Q18–19: Deformation
- Q20–24: Progressive waves
- Q25–29: Superposition
- Q30–33: Electricity
- Q34–37: D.C. circuits
- Q38–40: Particle physics

## Regression and status

- 58 new references: Maths 18, Physics 40.
- Data tests assert counts, sequential question numbers, topic/chapter IDs and exact QP source URLs.
- Browser tests verify all three components under the February/March 2023 filters and their exact direct QP links.
- Static branch totals: 3,606 unique references (Physics 2,245; Maths 803; CS 558), no duplicate keys, no invalid IDs in the new records.
- PR #75 passed full regression/browser CI (run #47658363745) and merged to main as `555f4f6cd6db2edc8ff4b8013f7b99bafddbb2ec`. All 58 references are live in main.
