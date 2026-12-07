# 2022 February/March AS question-level verification

Date: 7 December 2026

## Scope and result

This review covers the five February/March 2022 AS components in the requested scope:

- Mathematics 9709/12 Pure Mathematics 1 — 11 questions
- Mathematics 9709/42 Mechanics — 7 questions
- Physics 9702/12 Multiple Choice — 40 questions
- Physics 9702/22 Structured Questions — 7 questions
- Physics 9702/33 Advanced Practical Skills 1 — 2 tasks

All five components have been checked against their printed QPs. The matching MSs were also reviewed for the theory-paper method/topic boundaries; the P3 skill classification is grounded in the printed task structure and its existing practical-skill regression model. Five question mappings needed correction; the other question/task mappings were retained. Question numbering, component inventory and catalogue QP/MS pairs are unchanged.

## Findings and corrections

### Mathematics 9709/12 — Pure Mathematics 1

- Q2 asks for the parameter range that gives two distinct intersections between a quadratic curve and a straight line.
- The matching mark scheme explicitly equates the expressions and applies the discriminant condition. This is the Quadratics topic (1.1), not Coordinate Geometry (1.3).
- Corrected Q2 from topic 1.3 to topic 1.1. The other ten question assignments match the printed paper and topic inventory.

### Mathematics 9709/42 — Mechanics

Three questions were under-tagged or assigned the wrong area:

- **Q3:** the work-energy method is used for the mass calculation and Newton's second law is used for the tow-bar tension. Replaced the incorrect Momentum tag (4.3) with Newton's laws (4.4), retaining Work, energy and power (4.5).
- **Q4:** the power/energy analysis also requires Newton's second law for the acceleration. Added Newton's laws (4.4) alongside Work, energy and power (4.5).
- **Q7:** part (a) uses kinematics, force resolution, friction and Newton's laws, with a work-energy alternative; part (b) also uses conservation of momentum and Newton's second law. Added Kinematics (4.2), Momentum (4.3) and Work, energy and power (4.5), retaining Forces and equilibrium (4.1) and Newton's laws (4.4).

Q1, Q2, Q5 and Q6 remain unchanged.

### Physics 9702/12 — Multiple Choice

The existing 40-question chapter sequence was already cross-checked against the question-by-question topic inventory and direct QP/MS covers. It matches the printed paper; no mapping change was needed.

### Physics 9702/22 — Structured Questions

- The seven-question chapter sequence was checked against the QP and the per-question topic inventory.
- **Q6** covers both Electricity and D.C. circuits. The map previously included chapter 9 only; added chapter 10.
- Q1–Q5 and Q7 remain unchanged.

### Physics 9702/33 — Advanced Practical Skills 1

The two existing practical-skill sets match the task requirements:

- **Q1:** measure liquid-column and water-level quantities, collect six data sets, construct a table, calculate values, plot a graph, determine gradient/intercept and use the resulting constants.
- **Q2:** measure a sphere and spring-system quantities, estimate uncertainty, obtain data for two configurations, calculate the constant, compare results against the stated uncertainty, and discuss limitations and improvements.

The existing P3.1.1–1.4, P3.2.1–2.3 and P3.3.1 set for Q1, and P3.1.1–1.4, P3.2.2 and P3.3.2–3.4 set for Q2, are retained.

## Regression coverage

Added exact ordered topic-array assertions for all 11 questions in 9709/12, all 7 questions in 9709/42 and all 7 questions in 9702/22. The tests also assert sequential numbering, mapping level and exact direct QP URL.

Existing tests continue to assert all 40 chapter assignments and the direct QP source for 9702/12, plus the two ordered practical-skill arrays and source URL for 9702/33.

## Source papers and mark schemes

- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_ms_12.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m22_ms_42.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_ms_12.pdf)
- [9702/22 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_22.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_ms_22.pdf)
- [9702/33 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_qp_33.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m22_ms_33.pdf)
- [Physics 9702/22 per-question topic inventory](https://pastopic.com/cambridge/physics-9702/papers/2022/feb-march/22)


## May/June 2022 — Maths P1 and Mechanics P4

The six M/J Maths components (9709/11, /12, /13, /41, /42 and /43) were checked against their printed QPs and matching MSs.

### Pure Mathematics 1

- **9709/11:** the existing chapter map contained 39 question entries for a 40-question paper. The missing Forces, density and pressure entry shifted later assignments. Rebuilt the complete 40-question sequence, including the paper's Waves/Superposition ordering.
- **9709/12:** Q5 uses the roots and discriminant of the quadratic formed by the curve-line intersection; added Quadratics (1.1) alongside Coordinate Geometry (1.3). Q11 reduces the trigonometric equation to a quadratic in cos 2x; added Quadratics (1.1) alongside Trigonometry (1.5).
- **9709/13:** the existing 40-question topic assignments match the paper; no changes required.

### Mechanics

Eight questions had missing or incorrect topic tags:

- **9709/41 Q2:** connected particles with acceleration and tension uses Newton's laws (4.4), not Momentum (4.3).
- **9709/41 Q5:** the work-energy/power analysis also uses Newton's second law; corrected to Newton's laws (4.4) and Work, energy and power (4.5), replacing the incorrect Momentum tag.
- **9709/41 Q7:** the sequence uses kinematics, conservation of momentum and Newton's laws; added Kinematics (4.2) and Momentum (4.3) alongside Newton's laws (4.4).
- **9709/42 Q1:** collision analysis uses conservation of momentum and loss of kinetic energy; corrected to Momentum (4.3) and Work, energy and power (4.5), replacing the Newton's laws tag.
- **9709/42 Q3:** connected-particle acceleration and subsequent motion use Newton's laws and kinematics; corrected to Kinematics (4.2) and Newton's laws (4.4), replacing the Momentum tag.
- **9709/43 Q1:** collision is a Momentum (4.3) question, not Newton's laws (4.4).
- **9709/43 Q5:** cyclist power requires Newton's second law as well as Work, energy and power; added Newton's laws (4.4).
- **9709/43 Q6:** connected particles use forces/equilibrium and Newton's laws; corrected the second tag from Momentum (4.3) to Newton's laws (4.4).

### Physics P1 and P2

- **9702/11:** the map contained 39 entries rather than 40. Rebuilt the full 40-question sequence; the missing entry had shifted later topic assignments, including the Waves/Superposition ordering.
- **9702/12:** corrected Q4 to Kinematics (2), Q13 to Forces, density and pressure (4), Q26 to Waves (7), and Q33–Q34 to Electricity (9).
- **9702/13:** corrected Q10 to Kinematics (2) and Q16 to Work, energy and power (5).
- **9702/21:** all seven existing chapter assignments match the printed QP: Q1 Kinematics/Dynamics (2,3); Q2 Forces, density and pressure (4); Q3 Forces and Work, energy and power (4,5); Q4 Deformation of solids (6); Q5 Waves/Superposition (7,8); Q6 Electricity/D.C. circuits (9,10); Q7 Particle physics (11). No mapping change was needed.
- **9702/22 Q2:** corrected to Forces, density and pressure (chapter 4) only; removed unsupported Work and Deformation tags.
- **9702/22 Q5:** corrected to Superposition (chapter 8) only; removed the unsupported Waves tag.
- **9702/23 Q1:** corrected to Physical quantities and units (chapter 1) only; removed the unsupported Forces tag.
- **9702/23 Q5:** corrected to Waves (chapter 7) only; removed the unsupported Superposition tag.

### Physics P3 practical skills

All five May/June variants (/31–/35) were checked against their printed QPs. Their existing skill arrays are retained:

- **Q1 in each variant:** observation and measurement, six data sets, a results table, graph plotting, best-fit line, gradient/intercept and derived constants.
- **Q2 in each variant:** practical measurements, uncertainty estimates, calculated quantities, comparison against uncertainty, limitations and improvements.

Variant /34 was checked directly as well: Q1 is a circuit investigation requiring a table and graph of reciprocal quantities; Q2 compares two liquids using measured forces/times, calculated constants, uncertainty and evaluation. Its tasks match the existing Q1/Q2 skill sets.

## M/J regression coverage

Added exact ordered topic/chapter arrays and sequential-number assertions for all six Maths P1/P4 components, all three 40-question Physics P1 components, and Physics P2 /22 and /23. Tests also assert mapping level and exact direct QP URL. P2 /21 and P3 /31–/35 are not marked complete.


## October/November 2022 — final AS question-level review

All 17 O/N components were checked: Maths P1 /11,/12,/13 and P4 /41,/42,/43; Physics P1 /11,/12,/13, P2 /21,/22,/23 and P3 /31,/33,/34,/35,/36.

### Pure Mathematics 1

The existing question-level topic arrays for 9709/11, /12 and /13 match the printed papers. No mapping changes were required. Exact ordered assertions were added for all 33 questions.

### Mechanics

Ten questions had missing or incorrect topic tags:

- **9709/41 Q2:** collision and kinetic-energy loss use Momentum (4.3) and Work, energy and power (4.5), not Newton's laws (4.4).
- **9709/41 Q3:** constant-speed power and the accelerating car/trailer parts require Forces and equilibrium (4.1), Newton's laws (4.4) and Work, energy and power (4.5).
- **9709/41 Q4:** the rough-plane block uses Forces and equilibrium (4.1), Kinematics (4.2) and Newton's laws (4.4); replaced the incorrect Momentum tag.
- **9709/41 Q6:** limiting equilibrium and the stated energy method require Forces and equilibrium (4.1) and Work, energy and power (4.5); removed the unsupported Momentum tag.
- **9709/42 Q2:** limiting equilibrium followed by accelerated motion uses Forces and equilibrium (4.1), Kinematics (4.2) and Newton's laws (4.4).
- **9709/42 Q4:** the accelerating car power calculation uses Newton's laws (4.4) and Work, energy and power (4.5).
- **9709/42 Q5:** connected particles use Kinematics (4.2) and Newton's laws (4.4), not Momentum (4.3).
- **9709/42 Q6:** the collisions use Kinematics (4.2) and Momentum (4.3), not Newton's laws (4.4).
- **9709/43 Q6:** the car/caravan power and acceleration parts use Forces and equilibrium (4.1), Newton's laws (4.4) and Work, energy and power (4.5).
- **9709/43 Q7:** limiting equilibrium, subsequent motion, collision/coalescence and the accepted energy method use all five Mechanics areas: Forces and equilibrium (4.1), Kinematics (4.2), Momentum (4.3), Newton's laws (4.4) and Work, energy and power (4.5).

### Physics P1

The three 40-question chapter arrays were checked against the per-question topic inventories:

- **9702/11:** corrected Q2 to Physical quantities and units (1), Q16 to Work, energy and power (5), and Q34 to Electricity (9).
- **9702/12:** corrected Q32 to D.C. circuits (10).
- **9702/13:** corrected Q1 to Physical quantities and units (1).

### Physics P2

- **9702/21:** Q2 is Kinematics, Work/energy and Deformation (2,5,6), not a five-chapter combination; Q3 is Forces and Work/energy (4,5), not Physical quantities and Work/energy; Q4 is Waves (7), not Waves and Superposition.
- **9702/22:** Q1 is Physical quantities and units (1) only; Q3 is Forces, density and pressure (4) only; Q4 is Work, energy and power and Deformation (5,6), not Dynamics; Q5 is Superposition (8) only.
- **9702/23:** Q3 is Forces, density and pressure (4) only; Q4 is Waves (7) only.

### Physics P3 practical skills

All five O/N variants (/31,/33,/34,/35,/36) were checked against their printed QPs. Their existing two-task arrays are retained and now have exact regression assertions: Q1 uses the measurement/table/graph/gradient/intercept/derived-constant skill set; Q2 uses practical measurement, uncertainty, calculated quantities, comparison and evaluation skills.

## O/N regression coverage

Added exact ordered topic/chapter assertions for all six Maths P1/P4 components, all three 40-question Physics P1 components and all three Physics P2 components. Added exact P3 Q1/Q2 skill-array assertions for all five O/N variants. Tests assert sequential numbering, mapping level and exact direct QP source.

## Final 2022 status

The F/M batch is complete at 5/5, the M/J batch at 17/17 and the O/N batch at 17/17. **All 39/39 components in the 2022 AS Maths P1/P4 and Physics P1/P2/P3 scope have now received question-level review.** The external inventory totals and QP/MS catalogue records are unchanged. The next year-level scope is 2023, following the same all-variants process.

### October/November source papers and mark schemes

- [9709/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_11.pdf)
- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_12.pdf)
- [9709/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_13.pdf)
- [9709/41 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_41.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_41.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_42.pdf)
- [9709/43 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_qp_43.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w22_ms_43.pdf)
- [9702/11 topic inventory](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/11) · [9702/12](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/12) · [9702/13](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/13)
- [9702/21 topic inventory](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/21) · [9702/22](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/22) · [9702/23](https://pastopic.com/cambridge/physics-9702/papers/2022/oct-nov/23)
- [9702/31 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_31.pdf) · [9702/33 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_33.pdf) · [9702/34 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_34.pdf) · [9702/35 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_35.pdf) · [9702/36 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w22_qp_36.pdf)
