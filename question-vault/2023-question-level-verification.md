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
