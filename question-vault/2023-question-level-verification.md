# 2023 AS Maths and Physics — question-level verification

**Scope:** Cambridge AS Maths 9709 P1/P4 and Physics 9702 P1/P2/P3, all variants, beginning with February/March 2023.

## February/March 2023 — completed 5/5 components

The F/M AS inventory comprises Maths P1 /12 and P4 /42, plus Physics P1 /12, P2 /22 and P3 /33. All five were checked against their printed question papers and available per-question topic inventory. The external component and question-count totals are unchanged.

### Pure Mathematics 1 — 9709/12

All 11 existing question-level topic assignments match the printed QP. No map changes were needed. Added exact ordered-topic and sequential-numbering regression assertions for all 11 questions.

### Mechanics — 9709/42

Three questions needed topic-tag corrections:

- **Q1:** the crate initially moves at constant speed, then decelerates after the rope breaks. The full method uses Forces and equilibrium (4.1), Kinematics (4.2), Newton's laws (4.4) and Work, energy and power (4.5). Added Forces and equilibrium (4.1).
- **Q2:** the vertical-projection and dropped-particle problem is Kinematics (4.2); removed the unsupported Newton's laws (4.4) tag.
- **Q4:** the locomotive/truck problem includes constant-speed force balance, power and subsequent acceleration. Added Forces and equilibrium (4.1) alongside Newton's laws (4.4) and Work, energy and power (4.5).

The other four questions retain their existing tags: Q3 Kinematics; Q5 Forces and equilibrium; Q6 Forces and equilibrium plus Newton's laws; Q7 Kinematics, Momentum and Work/energy/power.

### Physics P1 — 9702/12

All 40 existing chapter assignments match the printed QP review. No map changes were needed. Added exact ordered-chapter and sequential-numbering regression assertions for all 40 questions.

### Physics P2 — 9702/22

Four questions needed corrections against the per-question topic inventory:

- **Q2:** Kinematics, Dynamics, Work, energy and power, and Deformation of solids (chapters 2,3,5,6), replacing the unsupported Forces/Deformation-only tags.
- **Q3:** Forces, density and pressure (chapter 4) only, replacing Work, energy and power.
- **Q4:** Dynamics and Work, energy and power (chapters 3,5); added the missing Work/energy tag.
- **Q6:** Electricity and D.C. circuits (chapters 9,10); added the missing D.C. circuits tag.

Q1 (Physical quantities and Kinematics), Q5 (Waves and Superposition) and Q7 (Particle physics) retain their existing tags.

### Physics P3 — 9702/33

Both practical tasks were checked against the printed QP:

- **Q1:** wooden-rod equilibrium investigation; six measurement sets, results table, graph of sinθ against h, best-fit line, gradient/intercept and derived constants. The existing Q1 practical-skill array matches.
- **Q2:** sugar-solution investigation; measurements, percentage uncertainty, calculated focal length and refractive index, comparison using uncertainty, limitations and improvements. The existing Q2 practical-skill array matches.

Added exact ordered skill-array assertions for both tasks.

## Regression coverage

Added exact tests for all five F/M components. Tests assert complete question/task counts, sequential numbering, ordered topic/chapter or practical-skill arrays, mapping level and exact direct QP source.

## 2023 status boundary

February/March is complete at **5/5** components. May/June and October/November remain pending question-level review. The next batch should continue with the full May/June component set; no A2 scope is added.

## Source papers and mark schemes

- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_ms_12.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m23_ms_42.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_ms_12.pdf)
- [9702/22 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_22.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_ms_22.pdf) · [per-question topic inventory](https://pastopic.com/cambridge/physics-9702/papers/2023/feb-march/22)
- [9702/33 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_qp_33.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m23_ms_33.pdf)


## May/June 2023 Physics Paper 2 — completed 3/3 components

The three M/J Physics P2 components (/21, /22 and /23) were reviewed question by question against their printed QPs and matching mark schemes. Their mapped endpoints are 8, 8 and 7 questions respectively, for 23 references. All sequences are complete and use the exact direct QP source.

### 9702/21 — eight questions

| Question | Reviewed AS chapters |
|---|---|
| Q1 | 1 — Physical quantities and units |
| Q2 | 2 — Kinematics; 4 — Forces, density and pressure; 5 — Work, energy and power; 6 — Deformation of solids |
| Q3 | 3 — Dynamics |
| Q4 | 4 — Forces, density and pressure |
| Q5 | 7 — Waves; 8 — Superposition |
| Q6 | 9 — Electricity |
| Q7 | 10 — D.C. circuits |
| Q8 | 3 — Dynamics; 11 — Particle physics |

Corrections to the existing map: Q1 no longer carries an unsupported Waves tag; Q2 gains Kinematics and Forces, density and pressure alongside its energy and spring content; Q4 is corrected to Forces, density and pressure only; Q7 is corrected from Particle physics to D.C. circuits. The existing Q3, Q5, Q6 and Q8 assignments were retained.

### 9702/22 — eight questions

| Question | Reviewed AS chapters |
|---|---|
| Q1 | 1 — Physical quantities and units |
| Q2 | 2 — Kinematics; 4 — Forces, density and pressure; 5 — Work, energy and power |
| Q3 | 3 — Dynamics; 5 — Work, energy and power |
| Q4 | 6 — Deformation of solids |
| Q5 | 7 — Waves; 8 — Superposition |
| Q6 | 9 — Electricity |
| Q7 | 10 — D.C. circuits |
| Q8 | 11 — Particle physics |

Corrections: Q1 is limited to Physical quantities and units; Q2 now includes the beam-equilibrium, projectile-motion and energy content rather than an unsupported Deformation tag; Q3 gains Work, energy and power for its power calculation; Q7 is corrected from Particle physics to D.C. circuits. Q4, Q5, Q6 and Q8 were retained.

### 9702/23 — seven questions

| Question | Reviewed AS chapters |
|---|---|
| Q1 | 1 — Physical quantities and units; 2 — Kinematics |
| Q2 | 3 — Dynamics; 4 — Forces, density and pressure |
| Q3 | 3 — Dynamics; 5 — Work, energy and power |
| Q4 | 7 — Waves; 8 — Superposition |
| Q5 | 9 — Electricity; 10 — D.C. circuits |
| Q6 | 6 — Deformation of solids |
| Q7 | 11 — Particle physics |

Corrections: Q2 is corrected to Forces, density and pressure alongside Dynamics (floating-body forces, acceleration and drag), replacing unsupported Work, energy and power; Q3 gains Work, energy and power for its kinetic-energy calculation; Q5 gains D.C. circuits for the heater/LDR circuit analysis. Q1, Q4, Q6 and Q7 were retained.

### Regression and source evidence

Added exact ordered chapter-array assertions for all 23 questions across /21, /22 and /23. Tests assert each component's question count, sequential numbering, exact chapter set, chapter-level mapping and direct QP URL.

Official source pairs:
- [9702/21 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_21.pdf) · [matching MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_21.pdf)
- [9702/22 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_22.pdf) · [matching MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_22.pdf)
- [9702/23 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_23.pdf) · [matching MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_23.pdf)
- Secondary per-question topical cross-check: [NotesBazar 9702 question-by-topic index](https://www.notesbazar.in/cambridge/a-level/physics-9702-past-papers-by-topic). Its chapter groupings were treated as corroborating evidence, not a substitute for reading the Cambridge QPs/MS.

The three M/J P2 components are now question-level reviewed at **3/3**. The remaining M/J components are Maths P1/P4 (six), Physics P1 (three) and Physics P3 (five); O/N remains pending. The 2023 external inventory and 480-reference total are unchanged.


## May/June 2023 Physics Paper 3 — completed 5/5 variants

All five M/J P3 variants (/31,/32,/33,/34,/35) were reviewed at task level against their printed Cambridge question papers. Each has two practical tasks. The existing skill arrays were retained because the five Q1 tasks all assess measurement, tabulation, graph construction, best-fit analysis and derived constants/conclusions, while the five Q2 tasks assess measurement, uncertainty, calculations, evidence-based conclusions and evaluation. Added exact regression assertions for both tasks in every variant: 10 tasks total, each tied to its exact direct QP URL.

| Component | Q1 experiment and assessed work | Q2 experiment and assessed work |
|---|---|---|
| 9702/31 | Balanced metre rule with single/connected springs; repeated measurements, table, graph of extension ratio against position, gradient/intercept and constants | Wooden-strip oscillation compared with a pendulum; timing, length difference, percentage uncertainty, testing a relationship and deriving (g) |
| 9702/32 | Equilibrium position of a metre rule supported by springs; angle/position readings, graph of (cos\theta) against position, gradient/intercept and spring constant | Flywheel; dimensions, timing, uncertainty, calculated constants and testing the proposed (T^2)-to-inertia relationship |
| 9702/33 | Pendulum; repeated period/length readings, table, graph of (T^3) against (L^2), gradient/intercept and constants | Card equilibrium/centre-of-gravity investigation; dimensions, plumb-line measurements, percentage uncertainty and testing a relationship |
| 9702/34 | Oscillating wooden rod with added masses; period readings, table, graph of (T^2) against (M^2), gradient/intercept and constants | Thermal expansion of plastic pipes; length and temperature measurements, displacement uncertainty, calculated constants, relationship check and procedural limitations |
| 9702/35 | Electrical circuit with wire length varied; paired current readings, calculated products/reciprocals, graph, gradient/intercept and constants | Pendulum with two cylinders; diameter/length and period measurements, uncertainty, period differences, relationship check and procedural limitations |

The skill arrays remain:
- Q1: `1.1, 1.2, 1.3, 1.4, 2.1, 2.2, 2.3, 3.1`.
- Q2: `1.1, 1.2, 1.3, 1.4, 2.2, 3.2, 3.3, 3.4`.

This follows the project Paper 3 content map: Q1 emphasizes measurement, presentation and analysis/conclusions; Q2 places greater emphasis on evaluation and analysis/conclusions. The task-specific source papers were checked before retaining the shared skill arrays.

Official Cambridge source papers and matching mark schemes:
- [9702/31 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_31.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_31.pdf)
- [9702/32 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_32.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_32.pdf)
- [9702/33 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_33.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_33.pdf)
- [9702/34 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_34.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_34.pdf)
- [9702/35 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_35.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_35.pdf)

M/J Physics P3 is now complete at **5/5 variants**. Together with the three M/J Physics P2 components and the five F/M components, 2023 question-level progress is **13/39** components. M/J Maths P1/P4 (six) and Physics P1 (three), plus all O/N components, remain pending. The 39-component external inventory and 480-reference total are unchanged.


## May/June 2023 Mathematics P1 and P4 — completed 6/6 components

All six M/J Maths components were reviewed against the Cambridge QPs and matching mark schemes: 9709/11, /12, /13, /41, /42 and /43. This covers 33 P1 questions and 21 Mechanics questions (54 references). Exact ordered topic-array assertions now cover every question in all six components.

### Pure Mathematics 1

- **9709/11:** 12 questions; the existing chapter assignments were retained after source review.
- **9709/12:** 11 questions; Q4 is corrected to Quadratics only. The earlier Functions tag was unsupported: Q4 solves a polynomial equation by treating it as a quadratic in a power of (x). Q1 and Q5 are both Integration, as shown by the Cambridge paper and mark scheme.
- **9709/13:** 10 questions; the existing chapter assignments were retained after source review.

A secondary topical website mislabels 9709/12 Q1 and Q5 as Coordinate Geometry and Circular Measure. The Cambridge QP/MS show that both questions require integration, so the official documents take precedence.

### Mechanics

| Component | Question-level corrections |
|---|---|
| 9709/41 | Q1: Momentum only (remove Kinematics); Q2: add Work, energy and power; Q7: add Forces and equilibrium plus Newton's laws alongside Work, energy and power |
| 9709/42 | Q2: Momentum plus Work, energy and power (remove Kinematics); Q4: Forces and equilibrium plus Work, energy and power (remove Kinematics); Q5: Forces and equilibrium (not Newton's laws); Q7: add Forces and equilibrium plus Newton's laws alongside Kinematics |
| 9709/43 | Q1: Momentum only (remove Kinematics); Q2: Newton's laws (not Work, energy and power); Q4: Forces and equilibrium, Newton's laws and Work, energy and power (remove Kinematics); Q6: add Newton's laws alongside Kinematics; Q7: add Forces and equilibrium alongside Work, energy and power |

The retained assignments in the other Mechanics questions were checked against the actual question methods and matching mark schemes. In particular, the corrections distinguish momentum-only collisions, static equilibrium, accelerated motion requiring Newton's second law, and explicit work/energy/power methods.

### Official Cambridge source pairs

- [9709/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_11.pdf)
- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_12.pdf)
- [9709/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_13.pdf)
- [9709/41 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_41.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_41.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_42.pdf)
- [9709/43 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_qp_43.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s23_ms_43.pdf)

M/J Maths P1/P4 is now complete at **6/6 components**. Together with the five F/M components and all eight M/J Physics P2/P3 components, 2023 question-level progress is **19/39** components. Only M/J Physics P1 (three components) and the October/November session (17 components) remain pending. The external inventory remains 39 components / 480 mapped references; question-level corrections do not change its component or reference counts.


## May/June 2023 Physics Paper 1 — completed 3/3 variants

All 120 MCQs across 9702/11, /12 and /13 were reviewed against the official Cambridge question papers. The current map was checked question by question, and exact ordered chapter-array tests now cover all 40 questions in each component.

| Component | Questions | Outcome |
|---|---:|---|
| 9702/11 | 40 | Existing chapter assignments retained after review |
| 9702/12 | 40 | Q32 corrected from D.C. circuits to Electricity: resistivity |
| 9702/13 | 40 | Q17 corrected from Kinematics to Work, energy and power; Q31 and Q33 corrected from D.C. circuits to Electricity |

### Correction rationale

- **9702/12 Q32:** the item asks for the resistivity of copper from the resistance and geometry of parallel wire strands. The assessed concept is resistance/resistivity (Electricity, chapter 9), not circuit topology (D.C. circuits, chapter 10).
- **9702/13 Q17:** the item asks for kinetic energy at the projectile's maximum height. Its primary assessed concept is kinetic energy (Work, energy and power, chapter 5), not Kinematics.
- **9702/13 Q31:** the item asks for power dissipated by two parallel resistors. Its primary assessed concept is electrical power (Electricity, chapter 9).
- **9702/13 Q33:** the item asks how current varies with the temperature-dependent resistance of a thermistor. Its primary assessed concept is resistance (Electricity, chapter 9).

No other chapter assignments were changed. The /12 Q1 density item remains under Forces, density and pressure (chapter 4) in StudyHub. A secondary topic index labels it under Physical quantities and units (chapter 1); this is a taxonomy difference, not a missing question, and the official paper's density focus supports the StudyHub chapter-4 classification.

### Official Cambridge source papers and matching mark schemes

- [9702/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_11.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_12.pdf)
- [9702/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_ms_13.pdf)

Secondary per-question topic cross-checks: [9702/11](https://revizona.com/a-level/physics-9702/past-papers/9702-11-m-j-23/), [9702/12](https://revizona.com/a-level/physics-9702/past-papers/9702-12-m-j-23/), and [9702/13](https://revizona.com/a-level/physics-9702/past-papers/9702-13-m-j-23/). The third-party topic index was used only as corroboration; Cambridge QPs/MS and the syllabus chapter definitions determine the final mapping.

M/J Physics P1 is now complete at **3/3 variants**. The entire 2023 May/June session is now question-level reviewed at **17/17 components**: Maths P1/P4 (six), Physics P1/P2/P3 (eleven). Together with F/M (5/5), 2023 question-level progress is **22/39 components**. October/November 2023 (17 components) remains pending. The external inventory remains 39 components / 480 mapped references.


## October/November 2023 Mathematics P1/P4 — completed 6/6 components

All six O/N Maths components were reviewed: 9709/11,/12,/13 (33 P1 questions) and /41,/42,/43 (21 Mechanics questions). Exact ordered topic-array tests now cover all 54 questions, including sequential numbering, multi-topic chapter assignments, topic-level mapping and direct QP URLs.

### Pure Mathematics 1 corrections

- **9709/12 Q3:** corrected from Coordinate Geometry to Differentiation and Integration. The question asks for the normal to a curve and the curve equation; the method uses the derivative for the normal gradient and integration to recover the curve.
- **9709/13 Q1:** corrected from Coordinate Geometry to Integration. The question gives a gradient function and a point on the curve, then asks for the curve equation.

The remaining P1 assignments in /11,/12 and /13 were retained after comparing the question stems with the source topic lists and Cambridge mark schemes.

### Mechanics corrections

| Component | Question-level corrections |
|---|---|
| 9709/41 | Q2: Forces and equilibrium (not Newton's laws); Q4: add Forces/equilibrium, Kinematics, Momentum and Work/energy/power to Newton's laws; Q6: Newton's laws plus Work/energy/power (not Kinematics) |
| 9709/42 | Q3: include Forces/equilibrium, Kinematics, Newton's laws and Work/energy/power; Q4: add Kinematics to Forces/equilibrium and Newton's laws; Q5: include Kinematics, Momentum and Work/energy/power |
| 9709/43 | Q2: include Kinematics, Momentum, Newton's laws and Work/energy/power; Q3: add Kinematics to Forces/equilibrium and Newton's laws; Q7: include Forces/equilibrium, Kinematics, Newton's laws and Work/energy/power |

The expanded Mechanics tags reflect the full methods shown in the mark schemes, including resolving forces/friction, applying Newton's second law, using suvat, conserving momentum, and work-energy alternatives. The retained assignments in the other Mechanics questions were checked and left unchanged.

### Source evidence

Cambridge QP/MS pairs:
- [9709/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_11.pdf)
- [9709/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_12.pdf)
- [9709/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_13.pdf)
- [9709/41 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_41.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_41.pdf)
- [9709/42 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_42.pdf)
- [9709/43 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_qp_43.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w23_ms_43.pdf)

The direct 9709/41 QP PDF did not render in the PDF reader during this pass. Its question text was checked through [CIE Buddy's public QP/MS rendering](https://ciebuddy.com/mark-schemes/9709/w23-41), with the matching Cambridge mark scheme used to verify the methods. Secondary topic lists: [9709/11](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-11-oct-nov), [9709/12](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-12-oct-nov), [9709/13](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-13-oct-nov), [9709/41](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-41-oct-nov), [9709/42](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-42-oct-nov), [9709/43](https://prepwithtee.com/yearly/a-level/mathematics-9709/2023/9709-43-oct-nov). Secondary labels were treated as corroboration; the Cambridge question and mark-scheme methods determine the final tags.

O/N Maths P1/P4 is now complete at **6/6 components**. Across 2023, question-level progress is **28/39 components**: F/M 5/5, M/J 17/17, O/N Maths P1/P4 6/17. The remaining O/N components are Physics P1 (three), Physics P2 (three) and Physics P3 (five), matching the official variant list. The external inventory remains 39 components / 480 mapped references.


## October/November 2023 Physics Paper 1 — completed 3/3 variants

All 120 O/N Physics P1 map entries across 9702/11,/12,/13 were reviewed against the official question papers, with the independent per-question topic inventory used as a secondary cross-check. Exact chapter-array regression assertions now cover all 40 questions in each component.

### Corrections

- **9702/11:** Q9 moved from Forces/density/pressure to Dynamics (terminal velocity); Q20 moved from Superposition to Waves (phase difference in a progressive wave); Q32 moved from D.C. circuits to Electricity (I–V characteristic/resistance).
- **9702/12:** no chapter reassignment was needed after checking the official 40-question paper and matching mark scheme; the existing chapter map was retained.
- **9702/13:** Q1 moved to Physical quantities and units (estimating a wavelength); Q2 moved to Physical quantities and units (SI prefixes); Q4 moved to Physical quantities and units (vector addition); Q9 moved to Dynamics (terminal velocity); Q33 moved from D.C. circuits to Electricity (thermistor resistance).

The topic-count cross-checks are consistent with the final chapter assignments. The official question papers determine the classifications; the third-party topic pages are corroborating evidence only.

### Official Cambridge source papers and matching mark schemes

- [9702/11 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_11.pdf)
- [9702/12 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_12.pdf)
- [9702/13 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_13.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_13.pdf)

Secondary topic cross-checks: [9702/11](https://revizona.com/a-level/physics-9702/past-papers/9702-11-o-n-23/), [9702/12](https://revizona.com/a-level/physics-9702/past-papers/9702-12-o-n-23/), and [9702/13](https://revizona.com/a-level/physics-9702/past-papers/9702-13-o-n-23/).

O/N Physics P1 is now complete at **3/3 components**. The 2023 O/N session has **9/17** components reviewed at question level (Maths P1/P4 six; Physics P1 three). Combined 2023 progress is **31/39 components**: F/M 5/5, M/J 17/17, O/N 9/17. Remaining O/N Physics: P2 three components and P3 five variants. The external inventory remains 39 components / 480 mapped references.


## October/November 2023 Physics Paper 2 — completed 3/3 variants

All three O/N Physics P2 variants were reviewed question-by-question against the Cambridge QPs and matching mark schemes: 9702/21 (7 questions), /22 (7 questions) and /23 (8 questions), **22 questions total**. The map remains chapter-level for Physics P2; each question is assigned every relevant AS chapter.

### Final question-to-chapter mapping

| Component | Ordered question chapter assignments |
|---|---|
| 9702/21 | Q1: 1; Q2: 4,6; Q3: 2,3; Q4: 7,8; Q5: 7; Q6: 9,10; Q7: 11 |
| 9702/22 | Q1: 1,2; Q2: 3,4; Q3: 5,6; Q4: 3; Q5: 7,8; Q6: 9,10; Q7: 11 |
| 9702/23 | Q1: 1,4; Q2: 2; Q3: 3,4,5; Q4: 6; Q5: 7,8; Q6: 7; Q7: 9,10; Q8: 11 |

Chapter key: 1 Physical quantities and units; 2 Kinematics; 3 Dynamics; 4 Forces, density and pressure; 5 Work, energy and power; 6 Deformation of solids; 7 Waves; 8 Superposition; 9 Electricity; 10 D.C. circuits; 11 Particle physics.

### Map corrections

- **9702/21:** Q1 is measurement/scalars-vectors (chapter 1), not chapter 4; Q2 combines upthrust with stress/strain and elastic energy (4,6); Q3 combines motion graphs and elastic collision/momentum (2,3); Q5 is Doppler effect and sound intensity (7); Q6 uses LDR and circuit analysis (9,10).
- **9702/22:** Q1 combines SI units and kinematics (1,2); Q2 combines terminal-velocity dynamics with upthrust/density (3,4); Q3 combines spring deformation and energy transfers (5,6); Q6 includes resistivity and series-circuit/LDR analysis (9,10).
- **9702/23:** Q3 spans equilibrium/upthrust, momentum transfer and kinetic energy (3,4,5); Q6 is Doppler effect and progressive-wave intensity (7); Q7 combines resistivity/current with potential-divider circuitry (9,10).
- Remaining assignments were checked against the question stems and mark-scheme methods and retained.

### Official Cambridge source pairs

- [9702/21 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_21.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_21.pdf)
- [9702/22 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_22.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_22.pdf)
- [9702/23 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_23.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_23.pdf)

Exact ordered chapter-array assertions now cover all 22 questions, sequential numbering, chapter-level mapping and exact direct QP URLs. The entire 2023 O/N session has **12/17** components reviewed (Maths P1/P4 six; Physics P1 three; Physics P2 three). Combined 2023 progress is **34/39 components**: F/M 5/5, M/J 17/17, O/N 12/17. Only O/N Physics P3 (five variants) remains. The external inventory remains 39 components / 480 mapped references.


## October/November 2023 Physics Paper 3 — completed 5/5 variants

All five released O/N Physics P3 components were reviewed task-by-task against the Cambridge question papers and matching mark schemes: 9702/31, /33, /34, /35 and /36. This is the official session set; there is no /32 in O/N/23. The five papers contain **10 practical tasks**.

### Task-by-task review

| Component | Task 1 | Task 2 |
|---|---|---|
| 9702/31 | Circuit current ratios against wire length; table, graph, gradient/intercept and constants | Trolley/ramp displaces water; two angle/volume sets, uncertainty, relationship check and limitations/improvements |
| 9702/33 | Pendulum with a rod contact; period against effective length, graph and determination of (g) | Inclined wooden strip; dimensions, force measurements, moment relationship, uncertainty and evaluation |
| 9702/34 | Bridge-style circuit; (b/a) against (1/R), graph and constants | Water jet trajectory; geometry, repeated height readings, uncertainty and relationship evaluation |
| 9702/35 | Circuit and metal-wire resistivity; (1/I) against (R_1+R_2), micrometer and resistivity calculation | Falling mass hanger; paper-clip mass, time/acceleration, uncertainty and relationship evaluation |
| 9702/36 | Circuit voltage against reciprocal resistance; graph and constants | Linked rubber bands; extension and drop measurements, uncertainty and model evaluation |

### Practical-skill mappings

Both tasks in every variant have explicit practical-skill tags. The reviewed Q1 tasks share the skill set for apparatus/instructions, measurement, data collection, range/quality, tables, graphs and gradient/intercept analysis:

- Q1: `9702-p3-1.1`, `1.2`, `1.3`, `1.4`, `2.1`, `2.2`, `2.3`, `3.1`.

The reviewed Q2 tasks share the skill set for apparatus/instructions, measurement, data collection, data recording, conclusions, uncertainty and evaluation. The final subparts explicitly ask candidates to identify limitations and suggest improvements:

- Q2: `9702-p3-1.1`, `1.2`, `1.3`, `1.4`, `2.2`, `3.2`, `3.3`, `3.4`.

The map already used these two arrays for the O/N variants, so no topical-map data change was needed. Added exact ordered practical-skill assertions for both tasks in all five variants, including complete task numbering, mapping level and exact direct QP source.

### Official Cambridge source pairs

- [9702/31 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_31.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_31.pdf)
- [9702/33 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_33.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_33.pdf)
- [9702/34 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_34.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_34.pdf)
- [9702/35 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_35.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_35.pdf)
- [9702/36 QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_36.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_36.pdf)

The 2023 October/November session is now **17/17 components** complete at question/task level. Combined 2023 progress is **39/39 components**: F/M 5/5, M/J 17/17 and O/N 17/17. The full 2023 question-level review is closed; the independent external inventory remains 39 components / 480 mapped references.
