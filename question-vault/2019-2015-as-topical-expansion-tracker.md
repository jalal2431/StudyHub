# AS topical question-bank expansion — 2019 to 2015

**Current working branch:** `topical/2017-9709-p4-w17-41-v1`  
**Base branch:** `main`  
**Start date:** 9 December 2026 (PKT)  
**Scope:** Cambridge 9709 Mathematics P1/P4 and 9702 Physics P1/P2/P3 only  
**Target years:** 2019, 2018, 2017, 2016, 2015, descending  
**Current status:** 2019 complete (14 Maths + 25 Physics AS components mapped); 2018 complete (39/39 mapped); 2017 inventory independently reconciled (14 Maths + 25 Physics expected AS components; 39 catalogue keys present); 12 of 39 mapped

## Operating rules

1. Work year-by-year and subject-by-subject. Finish and validate a component before moving to the next.
2. For each component, verify the exact QP and matching MS, confirm the printed component identity and final question/task, then classify every numbered question/task against the existing syllabus taxonomy.
3. Store only question numbers and syllabus metadata in the map; do not copy question wording, diagrams, or mark-scheme content.
4. Preserve exact session and component suffixes. Do not assume numeric gaps are missing papers or transfer variants between sessions.
5. Keep source inventory status separate from topical-map status:
   - **Inventory verified:** component is independently evidenced by Cambridge session documentation/thresholds.
   - **Catalogue verified:** exact QP and matching MS URLs are present.
   - **Mapped:** all questions/tasks have topical tags.
   - **Endpoint verified:** map runs continuously from Q1 through the final numbered QP question/task.
6. If a source is unavailable or unreadable, mark it blocked/pending. Never guess a topic assignment or invent a paper.
7. After each meaningful batch, update this tracker, `STUDYHUB-WORKFLOW/USEFUL_TOOLS_PROGRESS.md`, and the top continuation block in `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md`.
8. Keep the work on a dedicated branch and use a PR with tests before merging. Avoid direct commits to main for map changes.

## Existing baseline (main before this expansion)

- 3,678 total topical question references.
- Physics: 2,296 references.
- Maths: 823 references.
- Computer Science: 559 references (current 9618 and separately retained legacy 9608).
- Maths/Physics catalogue years include 2016–2026 plus 2015? **No 2015 Maths/Physics manifest has been established in the current catalogue.**
- Maths/Physics topical map contains no 2016–2019 mappings yet. Existing 2015 hits in the map are false positives from 9608 direct-file path strings and must not be counted as 2015 Maths/Physics mappings.
- The 2020–2026 Maths/Physics bank has 257 components and 3,119 references; that is the frozen baseline for this expansion.

## Year-level register

| Year | Catalogue coverage | External inventory audit | Maths P1/P4 mapping | Physics P1/P2/P3 mapping | Status |
|---|---|---|---|---|---|
| 2019 | Present: F/M, M/J, O/N manifests | Verified for Maths and Physics P1/P2/P3 | 14 Maths components complete | 25 of 25 Physics components mapped | Complete |
| 2018 | Present: F/M, M/J, O/N manifests | Verified via 9709/9702 Cambridge grade-threshold tables | 14 of 14 | 25 of 25 | Complete |
| 2017 | Present: F/M, M/J, O/N manifests | Verified via 9709/9702 grade-threshold tables for all three sessions | 12 of 14 | 0 of 25 | Inventory complete; mapping underway |
| 2016 | Present: F/M, M/J, O/N manifests; legacy Maths P/S3 entries must be excluded from agreed P1/P4 scope | Pending | 0 | 0 | Queued |
| 2015 | No Maths/Physics catalogue manifest confirmed | Pending source discovery and inventory | 0 | 0 | Blocked pending catalogue/source audit |

**Important:** The manifest counts are catalogue records, not proof that every listed component was actually released or is relevant to the agreed AS papers. Use official Cambridge session thresholds to establish expected sets before calling a year complete. The current catalogue includes A2 components as well; exclude all outside-scope papers.

## Component-level register — 2019

The following are the candidate component keys present in the catalogue manifests. Each row must be reconciled against official session inventory before being treated as an expected component.

### Mathematics 9709
- F/M 2019: P1 /12, P4 /42.
- M/J 2019: P1 /11, /12, /13; P4 /41, /42, /43.
- O/N 2019: P1 /11, /12, /13; P4 /41, /42, /43.

### Physics 9702
- F/M 2019: P1 /12, P2 /22, P3 /33.
- M/J 2019: P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /32, /33, /34, /35.
- O/N 2019: P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /33, /34, /35, /36.



## 2019 Physics independent component inventory reconciliation

Independent 2019 archives were cross-checked. The agreed AS component set is **25 components**:

| Session | Paper 1 | Paper 2 | Paper 3 |
|---|---|---|---|
| February/March 2019 | /12 | /22 | /33 |
| May/June 2019 | /11, /12, /13 | /21, /22, /23 | /31, /32, /33, /34, /35 |
| October/November 2019 | /11, /12, /13 | /21, /22, /23 | /31, /33, /34, /35, /36 |

Evidence:
- AskZ's 9702 archive lists the 2019 session/component inventory: `https://askzbot.com/papers/cambridge/9702`.
- TuitionalEdu's 2019 Physics archive lists the session variants and their QP/MS files: `https://tuitionaledu.com/past-papers/cambridge-international-as-a-level/physics-9702`.
- Papermunch's February/March 2019 sitting confirms the F/M AS set /12, /22 and /33 and provides the corresponding QP/MS identities: `https://papermunch.org/cambridge/a-level/physics-9702/feb-march-2019/`.
- AZ Past Papers' 2019 archive reports 95 files across the full year and groups them by session and paper: `https://azpastpapers.com/past-papers/cie/asa-level/physics-9702/2019/`.

The inventory is an AS-scope filter of the listed archive components. Paper 4/5 components, examiner reports, thresholds and confidential instructions are outside the agreed Physics P1/P2/P3 topical-map scope. The practical Paper 3 component variants are preserved exactly as listed; do not assume a missing suffix is a missing paper.

## 2019 Maths P4 independent component inventory reconciliation

Independent archives agree on seven Paper 4 Mechanics components for 2019:

| Session | Paper 4 variants listed | Mapped |
|---|---|---|
| February/March 2019 | /42 only | /42 |
| May/June 2019 | /41, /42, /43 | Pending |
| October/November 2019 | /41, /42, /43 | Pending |

Evidence:
- AskZ 9709 archive lists F/M /42, M/J /41–/43 and O/N /41–/43: `https://askzbot.com/papers/cambridge/9709`.
- Sir Ayaz Rao's Paper 4 yearly archive lists the same 2019 session/component set: `https://ayazrao.com/yearly-past-papers/cambridge/9709m1/`.
- Salam Academy's yearly P4 listing independently lists the same seven papers: `https://salamacademy.online/past-papers/9709?paper=p4&view=yearly`.

The archive reconciliation identifies the expected seven-component inventory; each component still requires its exact QP/MS identity and question-endpoint mapping before completion.

## Detailed progress — 2019

| Subject | Session | Paper | Component | QP/MS identity | Final Q | Map status | Endpoint test |
|---|---|---|---|---|---:|---|---|
| Maths | M/J | P1 | /11 | Verified exact QP + matching MS | 11 | 10 current-topic questions + Q7 legacy/off-syllabus | Added; run in PR CI |
| Maths | M/J | P1 | /12 | Verified QP and matching MS identity via independent archive copy | 11 | 10 current-topic questions + Q8 legacy/off-syllabus | Added; run in PR CI |
| Maths | M/J | P1 | /13 | Verified exact QP + matching published MS | 10 | 9 current-topic questions + Q6 legacy/off-syllabus | Added; run in PR CI |
| Maths | M/J | P4 | /41 | Verified exact QP + matching published MS | 6 | 6 current-topic questions | Added; run in PR CI |
| Maths | M/J | P4 | /42 | Verified exact QP + matching published MS | 7 | 7 current-topic questions | Added; run in PR CI |
| Maths | M/J | P4 | /43 | Verified exact QP + matching published MS | 6 | 6 current-topic questions | Added; run in PR CI |
| Maths | F/M | P1 | /12 | Verified exact QP + published matching MS identity | 10 | 9 current-topic questions + Q5 legacy/off-syllabus | Added; run in PR CI |
| Maths | F/M | P4 | /42 | Verified exact QP + matching published MS | 7 | 7 current-topic questions | Added; run in PR CI |
| Maths | O/N | P1 | /11 | Verified exact QP + matching published MS | 11 | 10 current-topic questions + Q10 legacy/off-syllabus | Added; run in PR CI |
| Maths | O/N | P1 | /12 | Verified exact QP + matching published MS | 10 | 9 current-topic questions + Q7 legacy/off-syllabus | Added; run in PR CI |
| Maths | O/N | P1 | /13 | Verified exact QP + matching published MS | 11 | 10 current-topic questions + Q10 legacy/off-syllabus | Added; run in PR CI |
| Maths | O/N | P4 | /41, /42, /43 | Pending | — | Not started | Pending |
| Physics | All sessions | P1/P2/P3 | Remaining 0 components | All 25 expected components verified | — | Complete | Added; run in PR CI |

This is a starter register. Expand Physics into one row per component as each source is verified. Update statuses only after source inspection and tests.

## First component source note

- Component: 9709/11/M/J/19, Pure Mathematics 1.
- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_11.pdf
- MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_ms_11.pdf
- QP cover confirms Cambridge 9709/11, Paper 1 P1, May/June 2019, 75 marks.
- Matching MS cover confirms 9709/11, Paper 1, May/June 2019, 75 marks.
- Final numbered question: Q11.
- Question-level assignments are based on inspection of the QP and corroborated with the matching MS. The working map will store only the topic IDs, question number and QP source URL.

## Latest completed components — 9709/11 and /12 M/J/19

- Q1 binomial expansion → Series (1.6).
- Q2 tangent to curve → Coordinate geometry (1.3) and differentiation (1.7).
- Q3 sector area/perimeter → Circular measure (1.4).
- Q4 coordinate geometry of trapezium → Coordinate geometry (1.3).
- Q5 quadratic form, range and composite function → Quadratics (1.1) and Functions (1.2).
- Q6 trigonometric identity/equation → Trigonometry (1.5).
- Q7 3D vectors and scalar product → retained as legacy/off-syllabus; not falsely assigned to current P1 taxonomy.
- Q8 geometric progression and AP/GP sums → Series (1.6).
- Q9 trigonometric function range/graph and inverse → Functions (1.2) and Trigonometry (1.5).
- Q10 second derivative, integration and stationary points → Differentiation (1.7) and Integration (1.8).
- Q11 normal to curve and bounded area → Differentiation (1.7) and Integration (1.8).

The /11 assignments were classified from the printed QP and checked against the matching MS. Its Q7 vector question is retained as a legacy/off-syllabus record because the current P1 taxonomy has no vector topic. The /12 paper has 11 numbered questions: Q1 series; Q2 coordinate geometry; Q3 differentiation/integration; Q4 trigonometry; Q5 circular measure; Q6 trigonometric graphs; Q7 functions; Q8 vector methods marked legacy/off-syllabus; Q9 coordinate geometry/differentiation; Q10 series; Q11 differentiation/integration. Its QP cover confirms 9709/12, M/J 2019, 75 marks; the matching MS identity is corroborated by an independent archive copy. Both QP source URLs are asserted in regression tests. Only topic IDs, question numbers and source metadata are stored.


### Third completed component — 9709/12/F/M/19

- QP source: `https://www.cienotes.com/wp-content/uploads/2020/01/9709_m19_qp_12.pdf` (exact QP file name `9709_m19_qp_12.pdf`; Cambridge cover identifies 9709/12, February/March 2019, 75 marks; ten numbered questions).
- Matching MS: `https://www.cienotes.com/wp-content/uploads/2020/01/9709_m19_ms_12.pdf` (published Cambridge mark scheme cover identifies 9709/12, March 2019, maximum 75; Q1–Q10 are present).
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_12.pdf`.
- Q1 binomial expansion → Series (1.6).
- Q2 integrate a derivative and use curve points → Integration (1.8).
- Q3 area between circular arcs/sectors → Circular measure (1.4).
- Q4 first/second derivatives and stationary points → Differentiation (1.7).
- Q5 3D vectors/scalar product → legacy/off-syllabus for the current AS P1 taxonomy.
- Q6 geometric progression and arithmetic progression → Series (1.6).
- Q7 trigonometric equation and tangent graph → Trigonometry (1.5).
- Q8 quadratic form, decreasing interval, inverse/composite functions → Quadratics (1.1) and Functions (1.2).
- Q9 volume of revolution and normal to a curve → Integration (1.8) and Differentiation (1.7).
- Q10 curve/line intersections, tangent and normal → Coordinate geometry (1.3) and Differentiation (1.7).
- All ten questions are represented continuously; Q5 remains a visible legacy record, not falsely assigned to a current topic. No question wording is stored.









### Seventh completed 2019 Maths P4 component — 9709/43/O/N/19

- QP: `https://www.cienotes.com/wp-content/uploads/2020/01/9709_w19_qp_43.pdf`. Cover confirms 9709/43, Paper 4 Mechanics 1 (M1), October/November 2019, 50 marks, 13 printed pages and three blank pages; Q1–Q7 are present.
- Matching published MS: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_ms_43.pdf`. Cover confirms 9709/43, October/November 2019, maximum 50; 11 printed pages and Q1–Q7.
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_43.pdf`.
- Q1 crate pulled at constant speed on rough ground; friction coefficient → Forces and equilibrium (4.1).
- Q2 train ascending a slope; work-energy equation, KE loss, PE gain and resistance → Energy, work and power (4.5).
- Q3 resultant of three coplanar forces → Forces and equilibrium (4.1).
- Q4 constant-acceleration car, segment distances and average speed → Kinematics (4.2).
- Q5 cyclist's power, resistance, steady speed and acceleration on a hill → Newton's laws (4.4) and Energy, work and power (4.5).
- Q6 variable velocity function, integration for displacement and minimum acceleration → Kinematics (4.2).
- Q7 connected particles over a pulley, acceleration/tension, motion after string break and velocity-time graph → Kinematics (4.2) and Newton's laws (4.4).
- All seven questions are represented continuously; no question wording is stored.

### Sixth completed 2019 Maths P4 component — 9709/42/O/N/19

- QP: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_qp_42.pdf`. Cover confirms 9709/42, Paper 4 Mechanics 1 (M1), October/November 2019, 50 marks, 13 printed pages and three blank pages; Q1–Q7 are present.
- Matching published MS: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_ms_42.pdf`. Cover confirms 9709/42, October/November 2019, maximum 50; scheme covers Q1–Q7.
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_42.pdf`.
- Q1 differentiate displacement and velocity to find velocity at zero acceleration → Kinematics (4.2).
- Q2 velocity-time graph, acceleration and distance → Kinematics (4.2).
- Q3 particle in equilibrium with two strings → Forces and equilibrium (4.1).
- Q4 lorry power and work-energy on a hill → Energy, work and power (4.5).
- Q5 two vertically moving particles and collision speeds → Kinematics (4.2).
- Q6 applied force, friction coefficient and subsequent deceleration → Forces and equilibrium (4.1), Kinematics (4.2), Newton's laws (4.4).
- Q7 connected particles on an inclined plane, acceleration/tension and motion after the string becomes slack → Kinematics (4.2) and Newton's laws (4.4).
- All seven questions are represented continuously; no question wording is stored.

### Fifth completed 2019 Maths P4 component — 9709/41/O/N/19

- QP: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_qp_41.pdf`. Cover confirms 9709/41, Paper 4 Mechanics 1 (M1), October/November 2019, 50 marks, 14 printed pages and two blank pages; Q1–Q7 are present.
- Matching published MS: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_ms_41.pdf`. Cover confirms 9709/41, October/November 2019, maximum 50; the scheme covers Q1–Q7.
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_41.pdf`.
- Q1 constant-speed crane power → Energy, work and power (4.5).
- Q2 cyclist climbing a hill, work against resistance and changes in kinetic/potential energy → Energy, work and power (4.5).
- Q3 rough inclined plane, limiting friction and static equilibrium → Forces and equilibrium (4.1).
- Q4 two connected blocks on a smooth slope, acceleration/tension and travel time → Kinematics (4.2) and Newton's laws (4.4).
- Q5 ring with coplanar forces in equilibrium, then resultant force and acceleration → Forces and equilibrium (4.1) and Newton's laws (4.4).
- Q6 particle falling into water, energy to find entry speed, then resultant force/acceleration and velocity-time graph → Kinematics (4.2), Newton's laws (4.4), Energy/work/power (4.5).
- Q7 velocity/displacement functions, integration and acceleration → Kinematics in a straight line (4.2).
- All seven questions are represented continuously; no question wording is stored.

### Fourth completed 2019 Maths P4 component — 9709/43/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_43.pdf`. Cover confirms 9709/43, Paper 4 Mechanics 1 (M1), May/June 2019, 50 marks and 12 printed pages; six numbered questions.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_ms_43.pdf`. Cover confirms 9709/43, May/June 2019, maximum 50; 11 printed pages and Q1–Q6.
- Q1 bus velocity-time graph and distance → Kinematics in a straight line (4.2).
- Q2 resultant of coplanar forces → Forces and equilibrium (4.1).
- Q3 car on an incline, resultant force, acceleration and engine power → Newton's laws (4.4) and Energy, work and power (4.5).
- Q4 connected particles, acceleration/tension and time to reach the ground after string break → Kinematics (4.2) and Newton's laws (4.4).
- Q5 particle on an inclined plane, energy method and friction → Forces and equilibrium (4.1) and Energy, work and power (4.5).
- Q6 variable acceleration, integration to displacement, instantaneous rest and total distance → Kinematics in a straight line (4.2).
- All six questions are represented continuously; no question wording is stored.

### Third completed 2019 Maths P4 component — 9709/42/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_42.pdf`. Cover confirms 9709/42, Paper 4 Mechanics 1 (M1), May/June 2019, 50 marks; seven numbered questions.
- Matching published MS: `https://www.mymathscloud.com/api/download/modules/A-Level/Past-Papers/Cambridge-%28CAIE%29-9709-and-9231/Old-P4/9709_s19_ms_42.pdf?id=20055153`. Cover confirms 9709/42, May/June 2019, maximum 50; mark scheme covers Q1–Q7.
- Q1 coplanar forces in equilibrium → Forces and equilibrium (4.1).
- Q2 constant-acceleration car motion from two distance/time conditions → Kinematics in a straight line (4.2).
- Q3 friction on an inclined plane, constant speed and work done → Forces and equilibrium (4.1) and Energy, work and power (4.5).
- Q4 car moving up/down a hill, resultant force, acceleration and energy method → Newton's laws (4.4) and Energy, work and power (4.5).
- Q5 connected particles, acceleration, tension and maximum height → Kinematics (4.2) and Newton's laws (4.4).
- Q6 engine power, driving force and resistance → Forces and equilibrium (4.1) and Energy, work and power (4.5).
- Q7 velocity functions, displacement and maximum separation of two particles → Kinematics in a straight line (4.2).
- All seven questions are represented continuously; no question wording is stored.

### Second completed 2019 Maths P4 component — 9709/41/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_41.pdf`. Cover confirms 9709/41, Paper 4 Mechanics 1 (M1), May/June 2019, 50 marks; six numbered questions.
- Matching published MS: `https://www.mymathscloud.com/api/download/modules/A-Level/Past-Papers/Cambridge-%28CAIE%29-9709-and-9231/Old-P4/9709_s19_ms_41.pdf?id=20055174`. Cover confirms 9709/41, May/June 2019, maximum 50; mark scheme covers Q1–Q6.
- Q1 coplanar forces in equilibrium → Forces and equilibrium (4.1).
- Q2 vertical projectile motion → Kinematics in a straight line (4.2).
- Q3 lorry climbing a hill, engine power and speed-dependent resistance → Forces and equilibrium (4.1) and Energy, work and power (4.5).
- Q4 friction on an inclined plane, acceleration and work done against friction → Forces and equilibrium (4.1), Newton's laws (4.4) and Energy, work and power (4.5).
- Q5 velocity function, minimum velocity and total distance via integration → Kinematics in a straight line (4.2).
- Q6 connected particles, equilibrium, acceleration, speed and energy method → Forces and equilibrium (4.1), Kinematics (4.2), Newton's laws (4.4) and Energy, work and power (4.5).
- All six questions are represented continuously; no question wording is stored.

### First completed 2019 Maths P4 component — 9709/42/F/M/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_42.pdf`. Cover confirms Mathematics 9709/42, Paper 4 Mechanics 1 (M1), February/March 2019, 50 marks; the QP has seven numbered questions.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_ms_42.pdf`. Cover confirms 9709/42, March 2019, maximum 50; the mark scheme covers Q1–Q7.
- Q1 rough-rod limiting equilibrium and friction → Forces and equilibrium (4.1).
- Q2 vertical projection under gravity → Kinematics in a straight line (4.2).
- Q3 coplanar force equilibrium → Forces and equilibrium (4.1).
- Q4 car/trailer power, acceleration and tension → Newton's laws (4.4) and Energy, work and power (4.5).
- Q5 velocity-time graph, distance and displacement → Kinematics in a straight line (4.2).
- Q6 variable acceleration, velocity and displacement → Kinematics in a straight line (4.2).
- Q7 friction on an inclined plane, work done, speed and change in height → Forces and equilibrium (4.1), Newton's laws (4.4) and Energy, work and power (4.5).
- All seven questions are mapped continuously; no question wording is stored.

### Fourth completed component — 9709/13/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s19_qp_13.pdf`. Cambridge cover identifies Mathematics 9709/13, Paper 1 Pure Mathematics 1, May/June 2019, 75 marks; the paper contains ten numbered questions.
- Matching published MS: `https://backyang.com/pastpapers/media/pastpaper/caie/AS%20and%20A%20Level/Mathematics%20%289709%29/2019/2019%20summer/9709_s19_ms_13.pdf`. The cover identifies 9709/13, May/June 2019, maximum mark 75; the scheme includes Q1–Q10. An additional published copy is available at `https://dynamicpapers.com/wp-content/uploads/2015/09/9709_s19_ms_13.pdf`.
- Q1 completing the square and inequality → Quadratics (1.1).
- Q2 binomial expansion → Series (1.6).
- Q3 sector/triangle geometry → Circular measure (1.4).
- Q4 composite and inverse functions → Functions (1.2).
- Q5 arithmetic and geometric progression sums → Series (1.6).
- Q6 3D vectors and scalar product → legacy/off-syllabus for the current AS P1 taxonomy.
- Q7 circle equation, equidistance and intersections → Coordinate geometry (1.3).
- Q8 stationary points, integration and curve conditions → Differentiation (1.7) and Integration (1.8).
- Q9 range and solution count for a trigonometric graph/equation → Trigonometry (1.5).
- Q10 tangent, area between curve and tangent, and related rate → Differentiation (1.7) and Integration (1.8).
- All ten questions are mapped continuously; Q6 is retained as a visible legacy record, not forced into a current syllabus topic. No question wording is stored.


### Fifth completed component — 9709/11/O/N/19

- QP source: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_11.pdf`. The independently inspected Cambridge QP cover identifies 9709/11, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks and 20 printed pages; Q1–Q11 are present.
- Matching published MS: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_ms_11.pdf`. The MS cover identifies 9709/11, Paper 1, October/November 2019, maximum 75; its question tables include Q1–Q11.
- Q1 binomial expansion / term independent of x → Series (1.6).
- Q2 increasing function and derivative sign → Differentiation (1.7).
- Q3 tangent to cubic curve and constants → Coordinate geometry (1.3) and Differentiation (1.7).
- Q4 geometric progression and sum → Series (1.6).
- Q5 trigonometric equation → Trigonometry (1.5).
- Q6 tangent line to a quadratic curve → Coordinate geometry (1.3) and Differentiation (1.7).
- Q7 range, composite function and inverse → Functions (1.2).
- Q8 sector arc length, perimeter and area → Circular measure (1.4).
- Q9 integration, second derivative and stationary point → Differentiation (1.7) and Integration (1.8).
- Q10 3D position vectors, perpendicularity and trapezium area → legacy/off-syllabus for the current AS P1 taxonomy.
- Q11 completing the square and volume of revolution → Quadratics (1.1) and Integration (1.8).
- All eleven questions are represented continuously; Q10 remains a visible legacy record. No question wording is stored.


### Sixth completed component — 9709/12/O/N/19

- QP: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_qp_12.pdf`; Cambridge cover identifies 9709/12, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks and 19 printed pages plus a blank page. The paper contains ten numbered questions.
- Matching published MS: `https://www.cienotes.com/wp-content/uploads/2020/01/9709_w19_ms_12.pdf`; cover identifies 9709/12, Paper 1, October/November 2019, maximum 75; Q1–Q10 are present.
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_12.pdf`.
- Q1 binomial expansion → Series (1.6).
- Q2 midpoint and parallel line → Coordinate geometry (1.3).
- Q3 integrate a derivative and use curve points → Integration (1.8).
- Q4 arc length, tangent lengths and sector/segment area → Circular measure (1.4).
- Q5 cone volume optimization and stationary maximum → Differentiation (1.7).
- Q6 trigonometric equation and cosine-function range → Trigonometry (1.5).
- Q7 3D position vectors, lengths and scalar product → legacy/off-syllabus for the current AS P1 taxonomy.
- Q8 arithmetic and geometric progressions, finite and infinite sums → Series (1.6).
- Q9 quadratic tangency/discriminant, inequality, inverse/composite functions and completing the square/range → Quadratics (1.1), Functions (1.2) and Differentiation (1.7).
- Q10 differentiation, normal, integration and bounded area → Differentiation (1.7) and Integration (1.8).
- All ten questions are represented continuously; Q7 remains a visible legacy record. No question wording is stored.


### Seventh completed component — 9709/13/O/N/19

- QP: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_qp_13.pdf`; Cambridge cover identifies Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks and 20 printed pages. It contains Q1–Q11.
- Matching published MS: `https://www.teachifyme.com/wp-content/uploads/2020/03/9709_w19_ms_13.pdf`; cover identifies 9709/13, Paper 1, October/November 2019, maximum 75; its question tables include Q1–Q11.
- Catalogue QP URL retained in the topical map: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w19_qp_13.pdf`.
- Q1 binomial expansion → Series (1.6).
- Q2 completing the square and inverse-function domain → Quadratics (1.1) and Functions (1.2).
- Q3 stationary-point interval from the derivative → Differentiation (1.7).
- Q4 circular region/sector area → Circular measure (1.4).
- Q5 cuboid surface area/volume relation and related rates → Differentiation (1.7).
- Q6 line/curve intersections, discriminant and tangency → Quadratics (1.1) and Coordinate geometry (1.3).
- Q7 trigonometric identity and equation solving → Trigonometry (1.5).
- Q8 decreasing interval and recovering the function from its derivative → Differentiation (1.7) and Integration (1.8).
- Q9 geometric progression and sum to infinity → Series (1.6).
- Q10 3D position vectors, collinearity, perpendicularity and triangle area → legacy/off-syllabus for the current AS P1 taxonomy.
- Q11 normal to a curve and volume of revolution → Differentiation (1.7) and Integration (1.8).
- All eleven questions are represented continuously; Q10 remains a visible legacy record. No question wording is stored.


## 2019 Maths P1 independent component inventory reconciliation

<badge>Verified complete</badge>

Independent session archives were cross-checked after all seven discovered Paper 1 components were mapped:

| Session | Paper 1 variants listed | Mapped |
|---|---|---|
| February/March 2019 | /12 only | /12 |
| May/June 2019 | /11, /12, /13 | /11, /12, /13 |
| October/November 2019 | /11, /12, /13 | /11, /12, /13 |

Evidence:
- AskZ's 9709 archive lists F/M 2019 Paper 1 variant 12, M/J 2019 variants 11/12/13, and O/N 2019 variants 11/12/13: `https://askzbot.com/papers/cambridge/9709`.
- Educate A Change's F/M archive lists seven session components and identifies Paper 1 variant 2 only: `https://educateachange.com/past-papers/as-a-level/mathematics-9709/2019/feb-march/`.
- Pastlit independently lists M/J Paper 1 variants 11/12/13 and O/N Paper 1 variants 11/12/13: `https://pastlit.com/alevel/mathematics-9709`.
- Papermunch independently lists the same three Paper 1 variants for M/J and O/N, and only variant 12 for F/M: `https://www.papermunch.org/cambridge/a-level/mathematics-9709/`.

Conclusion: the seven mapped components are the complete Paper 1 component inventory shown by the cross-checked archives for 2019. No F/M /11 or /13 component is listed in these archives. This closes the 2019 Maths P1 inventory audit; it does not imply other papers or subjects are complete.







### Sixth completed 2019 Physics component — 9702/11/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_11.pdf`. Cambridge cover confirms Physics 9702/11, Paper 1 Multiple Choice, October/November 2019, 40 questions, 40 marks and 20 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_11.pdf`. Cover confirms 9702/11, October/November 2019, maximum 40 and three printed pages; answers Q1–Q40 are present.
- Chapter-level assignments (Q1–Q40): `[1,7],[1,7],[2],[1],[1,10],[2,3],[3],[3],[2,3],[3],[4],[4],[4],[4],[5,10],[5],[5],[5],[6],[5,6],[7],[7],[8],[7],[7],[8],[8],[8],[8],[9],[9],[9],[10],[10],[10],[10],[10],[10],[11],[11]`.
- Chapter key is the standard AS Physics 9702 chapter set 1–11. All 40 MCQs are represented continuously. No question wording or answer key is stored.

### Fifth completed 2019 Physics component — 9702/13/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_13.pdf`. Cambridge cover confirms Physics 9702/13, Paper 1 Multiple Choice, May/June 2019, 40 questions, 40 marks, 17 printed pages and three blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_13.pdf`. Cover confirms 9702/13, May/June 2019, maximum 40 and three printed pages; answers Q1–Q40 are present.
- Chapter-level assignments (Q1–Q40): `[1],[1,4],[4],[5],[1,10],[1],[2],[2,3],[3],[3,9],[4],[4],[4],[4],[5],[5],[3,5],[5],[6],[5,6],[7],[7],[7],[7],[7],[8],[8],[8],[8],[8],[9],[9],[10],[10],[10],[10],[10],[10],[11],[11]`.
- Chapter key is the standard AS Physics 9702 chapter set 1–11. All 40 MCQs are represented continuously. No question wording or answer key is stored.

### Fourth completed 2019 Physics component — 9702/12/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_12.pdf`. Cambridge cover confirms Physics 9702/12, Paper 1 Multiple Choice, May/June 2019, 40 questions and 20 printed pages plus four blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_12.pdf`. Cover confirms 9702/12, May/June 2019, maximum 40 and three printed pages; answers Q1–Q40 are present.
- Chapter-level assignments (Q1–Q40): `[9],[1],[1],[4],[1,4],[1],[1],[3],[3],[3],[3],[3,4],[9],[4],[4],[3,5],[5],[5,6],[5],[5,6],[1,4],[6],[7],[7],[8],[7],[7],[7],[8],[8],[8],[9],[9],[10],[10],[10],[10],[11],[11],[11]`.
- Chapter key is the standard AS Physics 9702 chapter set 1–11. All 40 MCQs are represented continuously. No question wording or answer key is stored.

### Third completed 2019 Physics component — 9702/11/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_11.pdf`. Cambridge cover confirms Physics 9702/11, Paper 1 Multiple Choice, May/June 2019, 40 questions, 40 marks and 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_11.pdf`. Cover confirms 9702/11, May/June 2019, maximum 40 and three printed pages; Q1–Q40 answers are present.
- Chapter-level assignments (Q1–Q40): `[1],[1],[2],[7],[2],[2],[2],[9],[3],[3],[3],[4],[4],[4],[4],[4],[5],[2,3,5],[5],[5,6],[6],[7],[7],[8],[7],[7],[8],[8],[8],[8],[9],[9],[9],[10],[10],[10],[10],[10],[11],[11]`.
- Chapter key is the standard AS Physics 9702 chapter set 1–11. Q18 uses kinematics, dynamics and work/energy; Q20 uses work/energy and deformation of solids. All 40 MCQs are represented continuously.
- No question wording or answer key is stored.

### Second completed 2019 Physics component — 9702/22/F/M/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_22.pdf`. Cover confirms Physics 9702/22, Paper 2 AS Level Structured Questions, February/March 2019, 15 printed pages plus one blank page; seven numbered questions.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_ms_22.pdf`. Published scheme identity confirms 9702/22, March 2019, maximum 60; seven structured questions.
- Chapter-level assignments: Q1 physical quantities/units (1); Q2 kinematics, dynamics, forces/density/pressure, work/energy (2,3,4,5); Q3 dynamics and work/energy (3,5); Q4 forces and electricity (4,9); Q5 waves and superposition (7,8); Q6 electricity and D.C. circuits (9,10); Q7 particle physics (11).
- All seven structured questions are represented continuously. No question wording or mark-scheme content is stored.

### First completed 2019 Physics component — 9702/12/F/M/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_12.pdf`. Cover confirms Physics 9702/12, Paper 1 Multiple Choice, February/March 2019, 40 questions and 20 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_ms_12.pdf`. Cover confirms 9702/12, March 2019, published mark scheme, maximum 40 and all answers Q1–Q40.
- Chapter-level assignments (Q1–Q40): `[7],[1],[2],[1],[1],[2],[2],[3],[3],[3],[3,4],[4],[4],[4],[5],[5,10],[5],[5],[6],[6],[6],[7],[7],[8],[7],[7],[8],[8],[8],[9],[9],[9],[10],[10],[10],[10],[10],[10],[11],[11]`.
- Chapter key: 1 physical quantities/units; 2 kinematics; 3 dynamics; 4 forces, density and pressure; 5 work, energy and power; 6 deformation of solids; 7 waves; 8 superposition; 9 electricity; 10 D.C. circuits; 11 particle physics.
- All 40 MCQs are mapped continuously. No question wording or answer key is stored.


### Seventh completed 2019 Physics component — 9702/12/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_12.pdf`. Cover confirms Physics 9702/12, Paper 1 Multiple Choice, October/November 2019, 40 questions and 40 marks; 18 printed pages plus two blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_12.pdf`. Cover confirms 9702/12, October/November 2019, maximum 40, Published; the answer table covers Q1–Q40.
- Chapter-level assignments (Q1–Q40): `[[1],[1],[1],[1],[1],[2],[3],[2,3],[3],[3,9],[4],[4],[4],[5],[5],[4,5],[5],[6],[5,6],[7],[7],[7],[7],[7],[8],[7],[8],[8],[9],[3,9],[9],[10],[10],[10],[10],[10],[10],[11],[11],[11]]`.
- Chapter key: 1 physical quantities/units; 2 kinematics; 3 dynamics; 4 forces, density and pressure; 5 work, energy and power; 6 deformation of solids; 7 waves; 8 superposition; 9 electricity; 10 D.C. circuits; 11 particle physics.
- Regression checks now assert the exact source URL, continuous Q1–Q40 sequence, chapter-level mapping for all forty questions and the exact per-question chapter array. Browser acceptance checks both O/N /11 and /12 together: 80 results, endpoints for both components and both exact direct QP links.
- No question wording, diagrams or answer key is stored.


### Eighth completed 2019 Physics component — 9702/13/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_13.pdf`. Cover confirms Physics 9702/13, Paper 1 Multiple Choice, October/November 2019, 40 questions and 40 marks; 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_13.pdf`. Published MS cover confirms 9702/13, October/November 2019, maximum 40 and three printed pages; answer table covers Q1–Q40.
- Chapter-level assignments (Q1–Q40): `[[1],[1],[1],[1],[1,10],[2],[3],[3],[3,5],[4],[4],[4],[4],[5],[5],[5],[3,5],[5],[6],[5,6],[7],[7],[7],[7],[7],[8],[7],[8],[8],[8],[9],[9],[9],[10],[10],[10],[10],[10],[11],[11]]`.
- Chapter key remains: 1 physical quantities/units; 2 kinematics; 3 dynamics; 4 forces, density and pressure; 5 work, energy and power; 6 deformation of solids; 7 waves; 8 superposition; 9 electricity; 10 D.C. circuits; 11 particle physics.
- Regression checks assert the exact QP URL, continuous Q1–Q40 sequence, chapter-level metadata and exact per-question chapter array. Browser acceptance now checks all three O/N P1 variants together: 120 results, Q1/Q40 endpoints for /11, /12 and /13, and all three exact direct QP links.
- No question wording, diagrams or answer key is stored.



### Ninth completed 2019 Physics component — 9702/21/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_21.pdf`. The Cambridge cover identifies 9702/21, Paper 2 AS Level Structured Questions, May/June 2019; the paper contains seven numbered questions, 60 marks, 15 printed pages and one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_21.pdf`. Its cover identifies 9702/21, May/June 2019, maximum 60, Published; the mark scheme covers Q1–Q7.
- Chapter-level assignments (Q1–Q7): `[[1],[3],[5,6],[4,9],[7,8],[9,10],[11]]`.
- Q1 physical quantities and uncertainties; Q2 dynamics/momentum; Q3 energy and deformation of solids; Q4 density/forces and electric fields; Q5 waves and superposition; Q6 electricity and D.C. circuits; Q7 particle physics.
- Regression checks assert the exact QP URL, continuous Q1–Q7 sequence, chapter-level mapping and exact per-question chapter array. Browser acceptance checks all seven results and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.



### Tenth completed 2019 Physics component — 9702/22/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_22.pdf`. Cambridge cover identifies 9702/22, Paper 2 AS Level Structured Questions, May/June 2019; 6 numbered questions, 60 marks, 14 printed pages plus 2 blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_22.pdf`. Cambridge cover identifies 9702/22, May/June 2019, maximum 60, Published; 10 printed pages, with marking entries Q1–Q6.
- Independent readable QP: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_22/ ; independent readable MS: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_22/ .
- Chapter-level assignments (Q1–Q6): `[[1,4],[3,6,7],[4,5],[7,8],[9,10],[9,11]]`.
- Q1 uncertainties and pressure; Q2 Newton's laws/motion graphs, dynamics, deformation of solids and Doppler effect; Q3 centre of gravity, moments/equilibrium and gravitational potential energy; Q4 wave terms, superposition/intensity and diffraction grating; Q5 Kirchhoff's law, circuit resistance, internal resistance and power; Q6 electric fields and quarks.
- Regression asserts exact QP URL, complete Q1–Q6 sequence, chapter-level metadata and exact per-question chapter arrays. Browser acceptance checks all 13 M/J P2 questions across /21 and /22 and both direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Eleventh completed 2019 Physics component — 9702/23/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_23.pdf`. Cambridge cover confirms Physics 9702/23, Paper 2 AS Level Structured Questions, May/June 2019; seven numbered questions, 60 marks, 14 printed pages plus two blank pages. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_23/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_23.pdf`. Cover confirms 9702/23, May/June 2019, maximum 60, Published, 10 printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_23/ .
- Chapter-level assignments (Q1–Q7): `[[1,9],[2,5],[3,4,5],[2,3,9],[7,8],[9,10],[11]]`.
- Q1 resistance and SI units; Q2 kinematics and energy transfer; Q3 power, pressure and Newton's laws; Q4 uniformly accelerated motion, dynamics and electric fields; Q5 stationary waves; Q6 resistance, circuit laws and drift speed; Q7 radioactive emissions and particle classification.
- Regression checks assert the exact QP URL, continuous Q1–Q7 sequence, chapter-level metadata and exact per-question chapter array. Browser acceptance checks all 20 M/J 2019 P2 questions across /21, /22 and /23 and all three direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Twelfth completed 2019 Physics component — 9702/21/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_21.pdf`. Cambridge cover confirms Physics 9702/21, Paper 2 AS Level Structured Questions, October/November 2019; seven numbered questions, 60 marks, 15 printed pages plus one blank page. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_w19_qp_21/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_21.pdf`. Cover confirms 9702/21, October/November 2019, maximum 60, Published, 11 printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_w19_ms_21/ .
- Chapter-level assignments (Q1–Q7): `[[1,6,7],[2,3,9],[3,4,7],[5,6],[7,8],[9,10],[11]]`.
- Q1 physical quantities/estimates, wavelength and spring constant/uncertainty; Q2 charged-particle motion in an electric field; Q3 density, mass flow, momentum, Newton's third law and Doppler effect; Q4 spring force-extension and elastic/gravitational/kinetic energy; Q5 water-wave interference; Q6 diode characteristics, series circuits and power; Q7 beta-plus decay and quark composition.
- Regression checks assert the exact QP URL, continuous Q1–Q7 sequence, chapter-level metadata and exact per-question chapter array. Browser acceptance checks all seven results and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Thirteenth completed 2019 Physics component — 9702/22/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_22.pdf`. Cambridge cover confirms Physics 9702/22, Paper 2 AS Level Structured Questions, October/November 2019; seven numbered questions, 60 marks, 15 printed pages plus one blank page. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_w19_qp_22/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_22.pdf`. Cover confirms 9702/22, October/November 2019, maximum 60, Published, 10 printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_w19_ms_22/ .
- Chapter-level assignments (Q1–Q7): `[[1,9],[2,3,4],[3,5],[3,4],[7,8],[9,10],[11]]`.
- Q1 vector/scalar quantities and electric-field dimensions; Q2 acceleration/free fall and air resistance; Q3 Newton's third law, momentum, collisions and kinetic energy; Q4 viscous drag and moments/equilibrium; Q5 progressive sound waves and interference; Q6 Kirchhoff's current law, diode characteristics, parallel circuits and power; Q7 alpha decay and nuclear energy/power.
- Regression checks assert the exact QP URL, continuous Q1–Q7 sequence, chapter-level metadata and exact per-question chapter array. Browser acceptance checks all 14 O/N 2019 P2 questions across /21 and /22 and both direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Fourteenth completed 2019 Physics component — 9702/23/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_23.pdf`. Cambridge cover confirms Physics 9702/23, Paper 2 AS Level Structured Questions, October/November 2019; seven numbered questions, 60 marks, 17 printed pages plus three blank pages. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_w19_qp_23/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_23.pdf`. Cover confirms 9702/23, October/November 2019, maximum 60, Published, 10 printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_w19_ms_23/ .
- Chapter-level assignments (Q1–Q7): `[[1,4],[2,3,5],[2,3,9],[3,5,6],[7,8],[9,10],[9,11]]`.
- Q1 SI units and moments/centre of gravity; Q2 work, energy, power and lift motion; Q3 gravitational/electric fields and charged-particle motion; Q4 momentum conservation, collisions, kinetic energy and spring energy; Q5 coherence, interference and diffraction grating; Q6 current, resistance networks and power; Q7 alpha decay, electric current and nuclear power.
- Regression checks assert the exact QP URL, continuous Q1–Q7 sequence, chapter-level metadata and exact per-question chapter array. Browser acceptance checks all 21 O/N 2019 P2 questions across /21, /22 and /23 and all three direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Fifteenth completed 2019 Physics component — 9702/33/F/M/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_33.pdf`. Cambridge cover confirms Physics 9702/33, Paper 3 Advanced Practical Skills, February/March 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_m19_qp_33/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_ms_33.pdf`. Cover confirms 9702/33, March 2019, maximum 40, Published, seven printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_m19_ms_33/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 pendulum measurement, repeat readings, reciprocal/period-squared table, graph, gradient/intercept and constants; Q2 balloon diameter/contact-patch measurement, uncertainty, pressure calculation, testing a proposed relationship, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies both tasks and the direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Sixteenth completed 2019 Physics component — 9702/31/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_31.pdf`. Cambridge cover confirms Physics 9702/31, Paper 3 Advanced Practical Skills, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_31/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_31.pdf`. Cover confirms 9702/31, May/June 2019, maximum 40, Published, seven printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_31/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 metre-rule force equilibrium with spring and mass hanger, repeated x/y readings, graph, gradient/intercept and calculation of the rule's mass; Q2 upthrust on floating lids, dimensions/volume, uncertainty, coin loading, testing a proportional relationship, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies both tasks and the direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Seventeenth completed 2019 Physics component — 9702/32/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_32.pdf`. Cambridge cover confirms Physics 9702/32, Paper 3 Advanced Practical Skills 2, May/June 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_32/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_32.pdf`. Cover confirms 9702/32, May/June 2019, maximum 40, Published, seven printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_32/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 electrical circuit/meter bridge, repeated x/y readings, reciprocal table, graph, gradient/intercept and constants; Q2 friction on an inclined board, force/angle measurements, uncertainty, coefficient calculation, relationship testing, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies both M/J P3 components /31 and /32 and the exact /32 QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Eighteenth completed 2019 Physics component — 9702/33/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_33.pdf`. Cambridge cover confirms Physics 9702/33, Paper 3 Advanced Practical Skills 1, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Independently inspected readable QP: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_33/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_33.pdf`. Cover confirms 9702/33, May/June 2019, maximum 40, Published, eight printed pages; independently inspected readable MS: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_33/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 metre-rule oscillations with end masses, period measurements, table/graph, gradient/intercept and constants; Q2 bouncing-ball trajectory on an inclined board, angle/distance/height measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all six M/J 2019 P3 tasks across /31, /32 and /33 and the direct QP links for /32 and /33.
- No question wording, diagrams or mark-scheme content is stored.


### Nineteenth completed 2019 Physics component — 9702/34/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_34.pdf`. Cambridge cover confirms Physics 9702/34, Paper 3 Advanced Practical Skills 2, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_34.pdf`. Cover confirms 9702/34, May/June 2019, maximum 40, Published, seven printed pages.
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 cardboard-triangle equilibrium, angle/distance measurements, table, graph and constants; Q2 force equilibrium with an irregular object and submerged rocks, buoyancy, uncertainty, density calculation, relationship testing, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all eight M/J 2019 P3 tasks across /31–/34 and the /34 direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Twentieth completed 2019 Physics component — 9702/35/M/J/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_35.pdf`. Cambridge cover confirms Physics 9702/35, Paper 3 Advanced Practical Skills 1, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_35.pdf`. Cover confirms 9702/35, May/June 2019, maximum 40, Published, seven printed pages.
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 electrical circuit and meter-rule measurements, data table, graph, gradient/intercept and constants; Q2 pendulum with wooden strip and bob, period/length measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both task numbers Q1–Q2, exact practical-skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all ten M/J 2019 P3 tasks across /31–/35 and the /35 direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

### Twenty-first completed 2019 Physics component — 9702/31/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_31.pdf`. Cambridge cover confirms Physics 9702/31, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 12 printed pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2015/09/9702_w19_qp_31/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_31.pdf`. Cover confirms 9702/31, October/November 2019, maximum 40, Published, seven printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2015/09/9702_w19_ms_31/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 resistor/wire circuit with repeated resistance and distance readings, table, graph, gradient/intercept and constants; Q2 two-pendulum phase-matching investigation with length/period measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both tasks, exact skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies both tasks and exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

### Twenty-second completed 2019 Physics component — 9702/33/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_33.pdf`. Cambridge cover confirms Physics 9702/33, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2015/09/9702_w19_qp_33/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_33.pdf`. Cover confirms 9702/33, October/November 2019, maximum 40, Published, eight printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2015/09/9702_w19_ms_33/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 metre-rule equilibrium with repeated x/y measurements, table, graph, gradient/intercept and derived mass; Q2 magnet-spring oscillations with period-difference measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both tasks, exact skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all four O/N P3 tasks across /31 and /33 and both direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Twenty-third completed 2019 Physics component — 9702/34/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_34.pdf`. Cambridge cover confirms Physics 9702/34, Paper 3 Advanced Practical Skills 2, October/November 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2026/12/9702_w19_qp_34/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_34.pdf`. Cover confirms 9702/34, October/November 2019, maximum 40, Published, seven printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2026/12/9702_w19_ms_34/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 oscillations of a wooden strip balanced on a curved beaker with x/period measurements and a squared-variable graph; Q2 force needed to pull a cylinder over a step, with dimensions, weight, angle and force measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both tasks, exact skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all six O/N P3 tasks across /31, /33 and /34 and all direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Twenty-fourth completed 2019 Physics component — 9702/35/O/N/19

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_35.pdf`. Cambridge cover confirms Physics 9702/35, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 12 printed pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2026/12/9702_w19_qp_35/ .
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_35.pdf`. Cover confirms 9702/35, October/November 2019, maximum 40, Published, seven printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2026/12/9702_w19_ms_35/ .
- Practical-skill taxonomy (Q1–Q2): Q1 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.1","9702-p3-2.2","9702-p3-2.3","9702-p3-3.1"]`; Q2 `["9702-p3-1.1","9702-p3-1.2","9702-p3-1.3","9702-p3-1.4","9702-p3-2.2","9702-p3-3.2","9702-p3-3.3","9702-p3-3.4"]`.
- Q1 paper-clip pendulum with period readings and T² graph; Q2 attraction between two bar magnets with incline-angle/separation measurements, uncertainty, relationship testing, limitations and improvements.
- Regression checks assert both tasks, exact skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all eight O/N P3 tasks across /31, /33, /34 and /35 and all direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


## 2018 independent AS component inventory reconciliation

### Scope and method
- Cambridge 9709 Mathematics: P1 and P4 only.
- Cambridge 9702 Physics: P1, P2 and P3 only.
- Expected component identifiers are taken from the 2018 Cambridge grade-threshold tables for each syllabus and session. A numerical gap is not assumed to be a missing component.
- Cross-check the expected keys against the StudyHub catalogue manifests. The catalogue already contains manifests for all three 2018 sessions; the regression test added in this audit asserts exact component-set membership and matching direct QP/MS filename patterns for all 39 in-scope components.
- No 2018 topical-map groups exist yet. Mapping remains 0/39 until each exact QP/MS pair, paper endpoint and question/task classification is verified.

### Expected inventory

| Subject | Session | Expected components | Count |
|---|---|---|---:|
| 9709 Mathematics P1/P4 | F/M | P1 /12; P4 /42 | 2 |
| 9709 Mathematics P1/P4 | M/J | P1 /11, /12, /13; P4 /41, /42, /43 | 6 |
| 9709 Mathematics P1/P4 | O/N | P1 /11, /12, /13; P4 /41, /42, /43 | 6 |
| 9702 Physics P1/P2/P3 | F/M | P1 /12; P2 /22; P3 /33 | 3 |
| 9702 Physics P1/P2/P3 | M/J | P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /32, /33, /34, /35 | 11 |
| 9702 Physics P1/P2/P3 | O/N | P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /33, /34, /35, /36 | 11 |
| **Total** | | **14 Maths + 25 Physics** | **39** |

### Cambridge grade-threshold evidence
- F/M 2018 Mathematics 9709: https://dynamicpapers.com/paper/2015/09/9709_m18_gt/ — confirms components 12 and 42 for the agreed P1/P4 scope.
- F/M 2018 Physics 9702: https://dynamicpapers.com/paper/2015/09/9702_m18_gt/ — confirms components 12, 22 and 33 for the agreed P1/P2/P3 scope.
- M/J 2018 Mathematics 9709: https://www.cambridgeinternational.org/Images/500617-maths-9709-june-2018.pdf — confirms P1 components 11–13 and P4 components 41–43.
- M/J 2018 Physics 9702: https://www.cambridgeinternational.org/Images/500611-physics-9702-june-2018.pdf — confirms P1 11–13, P2 21–23 and P3 31–35.
- O/N 2018 Mathematics 9709: https://www.cambridgeinternational.org/Images/521890-mathematics-9709-grade-threshold-table.pdf — confirms P1 11–13 and P4 41–43.
- O/N 2018 Physics 9702: https://www.cambridgeinternational.org/Images/521882-physics-9702-grade-threshold-table.pdf — confirms P1 11–13, P2 21–23 and P3 31, 33, 34, 35 and 36.

### Catalogue reconciliation and status
- The catalogue contains 2018 F/M (m), M/J (s) and O/N (w) manifests for both syllabuses.
- All 39 expected AS component keys are present in the generated catalogue and use matching direct QP/MS filename patterns. The catalogue manifests also include out-of-scope A2 components; those are not counted here.
- Exact paper-cover identity, readable QP/MS matching, final question/task endpoints and topical classification remain pending per component.
- Topical map status: **0/39 mapped**. First mapping component: **9709/12/F/M/18** (Maths P1), after exact QP/MS and endpoint inspection.



### First completed 2018 component — 9709/12/F/M/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf; Cambridge cover confirms 9709/12, Paper 1 Pure Mathematics 1, February/March 2018, 75 marks, 20 printed pages.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_12.pdf; maximum 75, Published, 13 printed pages.
- Q1–Q11 are all mapped. Q7 three-dimensional vectors is marked legacy/off-syllabus because the current 2026–2027 P1 topic tree has no vector topic; the remaining ten questions are topic-level mapped.
- Exact QP URL, continuous numbering, exact topic assignments and Q7 legacy status have regression coverage. Browser acceptance checks all eleven questions and the exact direct QP.
- 2018 progress: **1/39** (Maths 1/14; Physics 0/25). Next: 9709/42/F/M/18.



### Second completed 2018 component — 9709/42/F/M/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf; Cambridge cover confirms 9709/42, Paper 4 Mechanics 1, February/March 2018, 50 marks, 12 printed pages.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_42.pdf; maximum 50, Published, nine printed pages.
- All seven questions are mapped to the Mechanics topics: Newton's laws; forces/equilibrium; energy/work/power; kinematics. Exact Q1–Q7 sequence, topic arrays and direct QP URL are regression-tested; browser acceptance verifies all seven questions and the exact QP link.
- 2018 progress: **2/39** (Maths 2/14; Physics 0/25). Next: 9709/11/M/J/18.



### Third completed 2018 component — 9709/11/M/J/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf; Cambridge cover confirms 9709/11, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_11.pdf; maximum 75, Published, 15 printed pages.
- All ten questions mapped. Q7 three-dimensional vectors is explicitly legacy/off-syllabus; the remaining nine questions are topic-level mapped. Exact source, Q1–Q10 sequence, topic arrays and legacy exception are regression-tested; browser acceptance verifies all ten questions and exact direct QP link.
- 2018 progress: **3/39** (Maths 3/14; Physics 0/25). Next: 9709/12/M/J/18.


### Fourth completed 2018 component — 9709/12/M/J/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_12.pdf`; Cambridge cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks, 20 printed pages, Q1–Q11.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_12.pdf`; Cambridge cover confirms 9709/12, May/June 2018, maximum 75, Published, 18 printed pages.
- Question-by-question topic classification: Q1 binomial expansion [1.6]; Q2 quadratic discriminant/tangent [1.1,1.3]; Q3 geometric progression [1.6]; Q4 functions/trigonometric range [1.2,1.5]; Q5 three-dimensional vectors [legacy/off-syllabus]; Q6 circular measure [1.4]; Q7 completing square/quadratic inverse [1.1,1.2]; Q8 straight-line geometry [1.3]; Q9 integration/differentiation and rates [1.7,1.8]; Q10 trigonometric equations/graphs [1.5]; Q11 tangents and volume of revolution [1.7,1.8].
- Q5 is explicitly legacy because the current 2026–2027 9709 P1 topic tree has no 3D vector topic. No forced assignment to an unrelated current topic.
- Regression coverage asserts Q1–Q11 sequence, exact ordered topic arrays, exact direct QP URL and Q5 legacy reason. Browser acceptance verifies all 21 M/J 2018 P1 questions across /11 and /12 and both exact QP links.
- 2018 progress: **4/39** (Maths 4/14; Physics 0/25). Next: **9709/13/M/J/18**.


### Fifth completed 2018 component — 9709/13/M/J/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_13.pdf`; Cambridge cover confirms Mathematics 9709/13, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks, 20 printed pages, Q1–Q11.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_13.pdf`; Cambridge cover confirms 9709/13, May/June 2018, maximum 75, Published, 17 printed pages.
- Question-by-question topic classification: Q1 completing square/quadratics [1.1]; Q2 binomial expansion [1.6]; Q3 geometric progression [1.6]; Q4 integration [1.8]; Q5 circular measure [1.4]; Q6 coordinate geometry [1.3]; Q7 trigonometry [1.5]; Q8 differentiation [1.7]; Q9 three-dimensional vectors [legacy/off-syllabus]; Q10 quadratic functions and inverse/composite functions [1.1,1.2]; Q11 differentiation and volume of revolution [1.7,1.8].
- Q9 is explicitly legacy because the current 2026–2027 9709 P1 topic tree has no 3D vector topic. No forced assignment to an unrelated current topic.
- Regression coverage asserts Q1–Q11 sequence, exact ordered topic arrays, exact direct QP URL and Q9 legacy reason. Browser acceptance verifies all 32 M/J 2018 P1 questions across /11, /12 and /13 and all three exact QP links.
- 2018 progress: **5/39** (Maths 5/14; Physics 0/25). Next: **9709/41/O/N/18**? Check year-level execution order; continue M/J P1 first, then the remaining M/J P4 variants.


### Sixth completed 2018 component — 9709/41/M/J/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_41.pdf`; Cambridge cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, May/June 2018, 50 marks, 14 printed pages plus two blank pages, Q1–Q7.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_41.pdf`; Cambridge cover confirms 9709/41, May/June 2018, maximum 50, Published, 10 printed pages.
- Question-by-question Mechanics taxonomy: Q1 vertical motion [4.2]; Q2 forces in equilibrium [4.1]; Q3 forces on an inclined plane and Newton's second law [4.1,4.4]; Q4 displacement/velocity and minimum velocity [4.2]; Q5 constant-acceleration motion and displacement-time graph [4.2]; Q6 engine power and work-energy [4.5]; Q7 connected particles, Newton's second law, friction and limiting equilibrium [4.1,4.4].
- Regression coverage asserts Q1–Q7 sequence, exact ordered Mechanics topic arrays and exact direct QP URL. Browser acceptance verifies all seven questions and the exact /41 QP link.
- 2018 progress: **6/39** (Maths 6/14; Physics 0/25). Next: **9709/42/M/J/18**.


### Seventh completed 2018 component — 9709/42/M/J/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_42.pdf`; Cambridge cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, May/June 2018, 50 marks, 13 printed pages plus three blank pages, Q1–Q7.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_42.pdf`; Cambridge cover confirms 9709/42, May/June 2018, maximum 50, Published, 14 printed pages.
- Question-by-question Mechanics taxonomy: Q1 work-energy and resistance [4.5]; Q2 train acceleration/Newton's second law and engine power [4.4,4.5]; Q3 force equilibrium [4.1]; Q4 constant-acceleration kinematics [4.2]; Q5 friction and limiting equilibrium [4.1]; Q6 variable-acceleration kinematics [4.2]; Q7 connected particles, friction, Newton's laws, kinematics and the work-energy alternative [4.1,4.2,4.4,4.5].
- Regression coverage asserts Q1–Q7 sequence, exact ordered Mechanics topic arrays and exact direct QP URL. Browser acceptance verifies all 14 M/J 2018 P4 questions across /41 and /42 and both exact direct QP links.
- 2018 progress: **7/39** (Maths 7/14; Physics 0/25). Next: **9709/43/M/J/18**.


### Eighth completed 2018 component — 9709/43/M/J/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_43.pdf`; Cambridge cover confirms Mathematics 9709/43, Paper 4 Mechanics 1, May/June 2018, 50 marks, 14 printed pages plus two blank pages, Q1–Q7.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_43.pdf`; Cambridge cover confirms 9709/43, May/June 2018, maximum 50, Published, 12 printed pages.
- Question-by-question Mechanics taxonomy: Q1 train velocity-time graph and acceleration [4.2]; Q2 vertical projection/rebound [4.2]; Q3 coplanar forces and equilibrium [4.1]; Q4 energy method for connected particles [4.5]; Q5 friction and limiting equilibrium [4.1]; Q6 engine power and acceleration [4.4,4.5]; Q7 piecewise velocity, acceleration and distance [4.2].
- Regression coverage asserts Q1–Q7 sequence, exact ordered Mechanics topic arrays and exact direct QP URL. Browser acceptance verifies all 21 M/J 2018 P4 questions across /41, /42 and /43 and all three direct QP links.
- 2018 progress: **8/39** (Maths 8/14; Physics 0/25). Next: **9709/11/O/N/18**.


### Ninth completed 2018 component — 9709/11/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_11.pdf`; Cambridge cover confirms Mathematics 9709/11, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages, Q1–Q11.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_11.pdf`; Cambridge cover confirms 9709/11, October/November 2018, maximum 75, Published, 14 printed pages.
- Question-by-question topic classification: Q1 quadratics [1.1]; Q2 quadratic intersections/discriminant [1.1,1.3]; Q3 straight-line geometry [1.3]; Q4 arithmetic/geometric progressions [1.6]; Q5 trigonometry [1.5]; Q6 differentiation and integration [1.7,1.8]; Q7 line/curve area and integration [1.3,1.8]; Q8 three-dimensional vectors [legacy/off-syllabus]; Q9 circular measure [1.4]; Q10 differentiation, normal and related rates [1.7]; Q11 inverse/composite functions [1.2].
- Q8 is explicitly legacy because the current 2026–2027 9709 P1 topic tree has no 3D vector topic. No forced assignment to an unrelated current topic.
- Regression coverage asserts Q1–Q11 sequence, exact ordered topic arrays, exact direct QP URL and Q8 legacy reason. Browser acceptance verifies all eleven O/N 2018 P1 questions and the exact /11 QP link.
- 2018 progress: **9/39** (Maths 9/14; Physics 0/25). Next: **9709/12/O/N/18**.


### Tenth completed 2018 component — 9709/12/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_12.pdf`; Cambridge cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages, Q1–Q11.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_12.pdf`; Cambridge cover confirms 9709/12, October/November 2018, maximum 75, Published, 18 printed pages.
- Question-by-question topic classification: Q1 binomial expansion [1.6]; Q2 definite/improper integration [1.8]; Q3 line/curve intersections and stationary points [1.3,1.7]; Q4 trigonometric equations/graphs [1.5]; Q5 arithmetic/geometric progressions [1.6]; Q6 trigonometric identities/equations [1.5]; Q7 three-dimensional vectors [legacy/off-syllabus]; Q8 circular measure [1.4]; Q9 completing square and inverse functions [1.1,1.2]; Q10 line/curve intersections and perpendicular bisector [1.3]; Q11 differentiation, stationary point and area integration [1.7,1.8].
- Q7 is explicitly legacy because the current 2026–2027 9709 P1 topic tree has no 3D vector topic. No forced assignment to an unrelated current topic.
- Regression coverage asserts Q1–Q11 sequence, exact ordered topic arrays, exact direct QP URL and Q7 legacy reason. Browser acceptance verifies all 22 O/N 2018 P1 questions across /11 and /12 and both exact QP links.
- 2018 progress: **10/39** (Maths 10/14; Physics 0/25). Next: **9709/13/O/N/18**.


### Eleventh completed 2018 component — 9709/13/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_13.pdf`; Cambridge cover confirms Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages; all eleven questions Q1–Q11 inspected.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_13.pdf`; Cambridge cover confirms 9709/13, October/November 2018, maximum 75, Published, 15 printed pages.
- Question-by-question topic classification: Q1 binomial expansion [1.6]; Q2 increasing/decreasing functions [1.7]; Q3 circular measure and sector/segment geometry [1.4]; Q4 straight-line geometry and distance [1.3]; Q5 arithmetic progression [1.6]; Q6 three-dimensional vectors [legacy/off-syllabus]; Q7 trigonometric identity/equation [1.5]; Q8 integration of a gradient and stationary point [1.7,1.8]; Q9 quadratic discriminant and line/curve tangency [1.1,1.3]; Q10 volume of revolution and normal to a curve [1.7,1.8]; Q11 completing the square, inverse and composite functions [1.1,1.2].
- Q6 is explicitly legacy because the current 2026–2027 9709 P1 taxonomy contains no 3D vector topic. Q10's volume of revolution is current P1 integration content (1.8), and its normal is differentiation (1.7), per the official 2026–2027 syllabus.
- Regression coverage asserts Q1–Q11 sequence, exact ordered topic arrays, exact direct QP URL and Q6 legacy reason. Browser acceptance verifies all 33 O/N 2018 P1 questions across /11, /12 and /13 and the exact /13 QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Twelfth completed 2018 component — 9709/41/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_41.pdf`; Cambridge cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, October/November 2018, 50 marks, 12 printed pages; all seven questions Q1–Q7 inspected.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_41.pdf`; cover confirms 9709/41, October/November 2018, maximum 50, Published, 11 printed pages.
- Topic assignments: Q1 constant acceleration + Newton's second law [4.2,4.4]; Q2 power, resistance, inclined track and force balance [4.4,4.5]; Q3 work-energy [4.5]; Q4 connected particles, pulley, tension and acceleration [4.1,4.2,4.4]; Q5 coplanar resultants and resolving forces [4.1]; Q6 rough inclined plane, friction and constant acceleration [4.1,4.2,4.4]; Q7 variable acceleration, velocity and displacement [4.2].
- Regression checks assert all seven tasks, sequential numbering, exact ordered Mechanics topic arrays and exact QP URL. Browser acceptance verifies the seven /41 tasks and direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Thirteenth completed 2018 component — 9709/42/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_42.pdf`; Cambridge cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, October/November 2018, 50 marks, 14 printed pages plus two blank pages; all seven questions Q1–Q7 inspected.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_42.pdf`; cover confirms 9709/42, October/November 2018, maximum 50, Published, 16 printed pages.
- Topic assignments: Q1 ring equilibrium [4.1]; Q2 rough-plane friction and constant-speed equilibrium [4.1]; Q3 velocity-time graph and distance [4.2]; Q4 connected particles, rough inclined plane and acceleration [4.1,4.2,4.4]; Q5 variable acceleration and velocity [4.2]; Q6 power, downhill motion, Newton's laws and distance [4.2,4.4,4.5]; Q7 vertical motion, energy, resistance and acceleration [4.2,4.4,4.5].
- Regression checks assert all seven tasks, sequential numbering, exact ordered Mechanics topic arrays and exact QP URL. Browser acceptance verifies all 14 tasks across /41 and /42 and both exact QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Fourteenth completed 2018 component — 9709/43/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_43.pdf`; Cambridge cover confirms Mathematics 9709/43, Paper 4 Mechanics 1, October/November 2018, 50 marks, 13 printed pages plus three blank pages; all seven questions Q1–Q7 inspected.
- Matching published MS: `https://dynamicpapers.com/wp-content/uploads/2015/09/9709_w18_ms_43.pdf?dl=1`; cover confirms 9709/43, October/November 2018, maximum 50, Published, 11 printed pages.
- Topic assignments: Q1 ring equilibrium [4.1]; Q2 friction and horizontal force equilibrium [4.1]; Q3 work-energy [4.5]; Q4 runner/cyclist velocity-time graphs and distance [4.2]; Q5 connected particles, Newton's second law and kinematics [4.2,4.4]; Q6 power, Newton's laws, uphill motion and work-energy [4.2,4.4,4.5]; Q7 variable-acceleration kinematics [4.2].
- Regression checks assert all seven tasks, sequential numbering, exact ordered Mechanics topic arrays and exact QP URL. Browser acceptance verifies all 21 O/N P4 tasks across /41–/43 and all three exact direct QP links.
- No question wording, diagrams or mark-scheme content is stored.


### Fifteenth completed 2018 component — 9702/12/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_12.pdf`; Cambridge cover confirms Physics 9702/12, Paper 1 Multiple Choice, October/November 2018, 40 questions, 40 marks, 19 printed pages plus one blank page; all Q1–Q40 inspected.
- Matching published MS: `https://dynamicpapers.com/wp-content/uploads/2015/09/9702_w18_ms_12.pdf?dl=1`; Cambridge cover confirms 9702/12, October/November 2018, maximum 40, Published, three printed pages, with answer entries for Q1–Q40.
- Chapter assignments: Q1–Q5 [1]; Q6 [2]; Q7–Q10 [3]; Q11 [9]; Q12–Q14 [4]; Q15 [6]; Q16–Q19 [5]; Q20–Q21 [6]; Q22–Q23 [7]; Q24 [8]; Q25–Q26 [7]; Q27–Q30 [8]; Q31–Q33 [9]; Q34 [10]; Q35 [9]; Q36–Q38 [10]; Q39–Q40 [11].
- Regression checks assert all 40 questions, continuous Q1–Q40 numbering, exact ordered chapter arrays and exact direct QP URL. Browser acceptance verifies all 40 O/N 2018 /12 MCQs and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.


### Sixteenth completed 2018 component — 9702/11/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_11.pdf`; Cambridge cover confirms Physics 9702/11, Paper 1 Multiple Choice, October/November 2018, 40 questions, 40 marks, 21 printed pages plus three blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_11.pdf`; Cambridge cover confirms 9702/11, O/N 2018, maximum 40, Published, three printed pages; answer entries Q1–Q40 verified.
- Chapter assignments: Q1–Q5 [1]; Q6–Q9 [3]; Q10 [9]; Q11–Q13 [4]; Q14–Q17 [5]; Q18–Q20 [6]; Q21–Q22 [7]; Q23–Q29 [8]; Q30–Q34 [9]; Q35–Q38 [10]; Q39–Q40 [11].
- Regression asserts 40 records, continuous Q1–Q40, exact chapter array and exact QP URL. Browser acceptance verifies both O/N 2018 Physics P1 /11 and /12 together (80 MCQs) and both exact QP links.
- No question wording, answer keys, diagrams or mark-scheme content is stored.


### Seventeenth completed 2018 component — 9702/13/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_13.pdf`; Cambridge cover confirms Physics 9702/13, Paper 1 Multiple Choice, October/November 2018, 40 questions, 40 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_13.pdf`; cover confirms 9702/13, O/N 2018, maximum 40, Published, three printed pages; answer entries Q1–Q40 verified.
- Chapter assignments: Q1–Q5 [1]; Q6 [2]; Q7–Q11 [3]; Q12–Q13 [4]; Q14 [1]; Q15–Q18 [5]; Q19–Q20 [6]; Q21–Q22 [7]; Q23–Q29 [8]; Q30–Q31 [9]; Q32–Q34 [10]; Q35 [9]; Q36–Q37 [10]; Q38–Q40 [11].
- Regression asserts 40 records, continuous Q1–Q40, exact chapter array and exact QP URL. Browser acceptance verifies all 120 O/N 2018 P1 MCQs across /11, /12 and /13 and all three exact QP links.
- No question wording, answer keys, diagrams or mark-scheme content is stored.


### Eighteenth completed 2018 component — 9702/21/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_21.pdf`; Cambridge cover confirms Physics 9702/21, Paper 2 AS Level Structured Questions, October/November 2018, six questions, 60 marks, 14 printed pages plus two blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_21.pdf`; cover confirms 9702/21, O/N 2018, maximum 60, Published, 10 printed pages.
- Chapter assignments: Q1 [2,5]; Q2 [3]; Q3 [4,5]; Q4 [7,8]; Q5 [9,11]; Q6 [9,10].
- Regression asserts six records, continuous Q1–Q6, exact chapter array and exact QP URL. Browser acceptance verifies all six O/N 2018 P2 /21 questions and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

### Nineteenth completed 2018 component — 9702/22/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_22.pdf`; Cambridge cover confirms Physics 9702/22, Paper 2 AS Level Structured Questions, October/November 2018; eight numbered questions, 60 marks, 15 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_22.pdf`; cover confirms 9702/22, O/N 2018, maximum 60, Published, nine printed pages; Q1–Q8 marking entries verified.
- Chapter assignments: Q1 [2,5]; Q2 [1,4]; Q3 [3]; Q4 [7,8]; Q5 [8]; Q6 [9,10]; Q7 [10]; Q8 [11]. These reflect projectile motion/energy; SI units and equilibrium; momentum and Newton's laws; longitudinal and stationary waves; diffraction grating; circuit quantities/resistance/power/resistivity; drift speed/current; and particle physics.
- Regression asserts eight records, continuous Q1–Q8, exact chapter array and exact QP URL. Browser acceptance verifies all fourteen O/N 2018 P2 questions across /21 and /22 and both exact direct QP links.
- No question wording, diagrams, answer keys or mark-scheme content is stored.
- PR #199 passed full Useful Tools workflow #48372520730 (run 889), including all data regressions, syntax checks and all three browser suites, and was squash-merged into `main` as `c3dfeb9b5e68753c1b21724a27fca0e35e7e5123`.

### Twentieth completed 2018 component — 9702/23/O/N/18

- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_23.pdf`; Cambridge cover confirms Physics 9702/23, Paper 2 AS Level Structured Questions, October/November 2018; seven numbered questions, 60 marks, 15 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_23.pdf`; cover confirms 9702/23, O/N 2018, maximum 60, Published, nine printed pages; Q1–Q7 marking entries verified.
- Chapter assignments: Q1 [1,4,6]; Q2 [4,5]; Q3 [3,4]; Q4 [7,8]; Q5 [9,11]; Q6 [10]; Q7 [10]. These reflect SI quantities/equilibrium/Young modulus; kinetic energy and work against drag; Newton's laws, density and momentum; progressive and stationary waves; electric fields and nuclides; charge/current/drift speed; Kirchhoff's first law and potential dividers.
- Regression asserts seven records, continuous Q1–Q7, exact chapter array and exact QP URL. Browser acceptance verifies all twenty-one O/N 2018 P2 questions across /21, /22 and /23 and all three exact direct QP links.
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Twenty-first completed 2018 component — 9702/31/O/N/18

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_31.pdf`; 9702/31 Paper 3 Advanced Practical Skills 1, O/N 2018, 2 hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_31.pdf`; Published, maximum 40, seven printed pages. Q1/Q2 marking entries and final evaluation subparts checked.
- Q1: wooden-strip oscillation measurements and graph/gradient analysis. Q2: paper-clip chain, friction/slipping, uncertainty, relationship testing and evaluation.
- Mapped two task records with the established P3 skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (all under prefix `9702-p3-`). Regression verifies both tasks, exact ordered skill arrays, topic-level mapping and exact QP URL. Browser test verifies both task cards and exact QP link.
- Working totals: **4,417 references** (Physics **2,789**, Maths **1,069**, CS **559**). 2018 progress: **21/39** (Maths 14/14, Physics 7/25).
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Twenty-second completed 2018 component — 9702/33/O/N/18

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_33.pdf`; 9702/33 Paper 3 Advanced Practical Skills 1, O/N 2018, two hours, two tasks, 40 marks, 12 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_33.pdf`; Published, maximum 40, seven printed pages; Q1/Q2 marking entries and final evaluation parts checked.
- Q1: electrical circuit and resistor measurements with graph/gradient analysis and e.m.f. calculation. Q2: three-spring equilibrium with extension/angle measurements, uncertainty and evaluation.
- Mapped both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies exact task numbering, ordered skill arrays, topic-level mapping and exact QP URL. Browser test verifies both /31 and /33 together.
- Working totals: **4,419 references** (Physics **2,791**, Maths **1,069**, CS **559**). 2018 progress: **22/39** (Maths 14/14, Physics 8/25).
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Twenty-third mapped 2018 component — 9702/34/O/N/18 (active branch)

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_34.pdf`; cover confirms 9702/34 Paper 3 Advanced Practical Skills 2, O/N 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_34.pdf`; Published, maximum 40, eight printed pages; Q1/Q2 marking entries and final evaluation sections checked.
- Q1: parallel-resistor circuit; six n/t readings, 1/n calculation, graph of t against 1/n, gradient/intercept and constants.
- Q2: sphere rolling along tracks of different widths; geometry and timing measurements, percentage uncertainty, speed calculation, testing a relationship and evaluating limitations/improvements.
- Mapped both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now verifies all six tasks across /31, /33 and /34 and all three exact direct QP links.
- Working-branch totals: **4,421 references** (Physics **2,793**, Maths **1,069**, CS **559**). 2018 progress: **23/39** (Maths 14/14, Physics 9/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR #203 is open; workflow #48381315095 has passed data regressions and Workload Manager syntax, but Playwright installation/browser suites are still pending. Do not merge before full CI passes.

### Twenty-fourth mapped 2018 component — 9702/35/O/N/18 (merged PR #204)

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_35.pdf`; cover confirms 9702/35 Paper 3 Advanced Practical Skills 1, O/N 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_35.pdf`; Published, maximum 40, eight printed pages; Q1/Q2 marking entries and final evaluation sections checked.
- Q1: spring extension measured for six different inclined-rod angles; calculate extension and transformed quantities, graph e/cos(theta) against tan(theta), determine gradient/intercept and constants.
- Q2: friction between string and pulley; compare thicker and thinner string using diameter/cross-sectional area and paper-clip loading thresholds; calculate two k values for the proposed relationship and evaluate limitations/improvements.
- Mapped both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all eight tasks across /31, /33, /34 and /35 and all four exact direct QP links.
- Working-branch totals: **4,423 references** (Physics **2,795**, Maths **1,069**, CS **559**). 2018 progress: **24/39** (Maths 14/14, Physics 10/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR #204 is merged as `49437afedc7f4662649436bbea82f0a2b60e670a` after full CI run #48395415951 passed all checks.

### Twenty-fifth mapped 2018 component — 9702/36/O/N/18 (active branch)

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_36.pdf`; cover confirms 9702/36 Paper 3 Advanced Practical Skills 2, O/N 2018, two hours, two tasks, 40 marks, 10 printed pages plus two blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_36.pdf`; Published, maximum 40, eight printed pages; Q1/Q2 marking entries and final evaluation sections checked.
- Q1: spring/wooden-strip equilibrium; six angle/length readings, extension and sin(theta)cos(theta), graph, gradient/intercept and constants.
- Q2: hacksaw-blade oscillation; initial/loaded heights, displacement, repeated timing for period, test T = c sqrt(y), calculate g, evaluate limitations and improvements.
- Mapped both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all ten tasks across /31, /33, /34, /35 and /36 and all five exact direct QP links.
- Active-branch totals: **4,425 references** (Physics **2,797**, Maths **1,069**, CS **559**). 2018 progress: **25/39** (Maths 14/14, Physics 11/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /36 has been recreated cleanly from the PR #204 merge commit on `topical/2018-physics-p3-v7`; its own PR and full CI are still pending.

### Twenty-sixth mapped 2018 component — 9702/12/F/M/18 (active branch)

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_12.pdf`; cover confirms 9702/12 Paper 1 Multiple Choice, February/March 2018, 1 hour 15 minutes, 40 questions, 40 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_ms_12.pdf`; Published, maximum 40, three printed pages; Q1–Q40 answer entries verified.
- All 40 MCQs inspected and chapter-mapped. Coverage spans units/vectors/measurement, density, CRO/progressive waves, kinematics/dynamics/momentum, equilibrium/moments, work-energy-power, deformation/stress, superposition, electric fields, resistance/circuits/potential dividers and particle physics.
- Regression verifies 40 references, continuous Q1–Q40, exact ordered chapter arrays, chapter-level mapping and exact QP URL. Browser acceptance checks all 40 results and exact direct QP link.
- Active-branch totals: **4,465 references** (Physics **2,837**, Maths **1,069**, CS **559**). 2018 progress: **26/39** (Maths 14/14, Physics 12/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /12 is mapped on `topical/2018-physics-fm-p1-v1` and awaits full CI/merge.

### Clean follow-up components — 9702/22/F/M/18 and 9702/33/F/M/18

- Both are recreated on clean branch `topical/2018-physics-fm-p2-v2`, based on main merge commit `6511c668b3d0aeb1846206d27f7868d35264ee64` (PR #206). The Paper 1 browser selector issue was corrected from `p1-p2` to `p1`; full workflow #48398717605 then passed all 19 steps.
- **9702/22/F/M/18:** QP confirms Paper 2 AS Structured Questions, 1h15, six questions, 60 marks, 14 printed pages plus two blanks. Matching published MS: 60 marks, eight pages. Chapter mapping Q1 `[1,2,3]`, Q2 `[3,5]`, Q3 `[1,6]`, Q4 `[7,8]`, Q5 `[9,10]`, Q6 `[11]`. Regression and browser tests verify all six and exact QP URL.
- **9702/33/F/M/18:** QP confirms Paper 3 Advanced Practical Skills 1, two hours, two tasks, 40 marks, 10 printed pages plus two blanks. Matching published MS: 40 marks, seven pages. Q1 parallel-resistor circuit/reciprocal graph; Q2 water-drop dimensions/uncertainty/relationship/evaluation. Both tasks use the established P3 skill arrays and are covered by data regression and browser acceptance.
- Active-branch totals: **4,473 references** (Physics **2,845**, Maths **1,069**, CS **559**). 2018 progress: **28/39** (Maths 14/14, Physics 14/25).
- /22 and /33 await their own PR/full CI. No question wording, diagrams, answers or mark-scheme content is stored.

### Clean M/J 2018 Physics components — P1 /11, /12, /13 and P2 /21

- These four components have been recreated cleanly on `topical/2018-physics-mj-p1-v3`, based on main merge commit `76b877d063f11141691964d684c94f7ff021f6e7` (PR #207).
- **P1 /11, /12 and /13:** each Cambridge QP is May/June 2018 Paper 1, 1h15, 40 questions/40 marks, 20 printed pages; each matching published MS is three pages, maximum 40. All questions Q1–Q40 checked and chapter-mapped. Regression and browser tests verify all 40 and exact direct QP URL per variant.
- **P2 /21:** Cambridge QP confirms seven structured questions, 60 marks, 1h15, 16 printed pages plus four blanks; matching published MS is nine pages. Chapter mapping Q1 `[1]`, Q2 `[2,3,5,6]`, Q3 `[3]`, Q4 `[7,8]`, Q5 `[8]`, Q6 `[9,10]`, Q7 `[9,11]`. Regression and browser tests verify all seven and exact direct QP URL.
- Active-branch totals: **4,600 references** (Physics **2,972**, Maths **1,069**, CS **559**). 2018 progress: **32/39** (Maths 14/14, Physics 18/25).
- No question wording, diagrams, answers or mark-scheme content is stored. These four additions await their own PR/full CI.

### Thirty-third mapped 2018 component — 9702/22/M/J/18 (clean branch)

- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_22.pdf`; cover confirms Paper 2 AS Level Structured Questions, May/June 2018, 1h15, seven questions, 60 marks, 14 printed pages plus two blanks.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_22.pdf`; Published, maximum 60, 11 printed pages; all seven question sections checked.
- Chapter mapping Q1 `[1]`, Q2 `[1,3,5]`, Q3 `[2,3,4,7]`, Q4 `[7,8]`, Q5 `[4,5]`, Q6 `[9,10]`, Q7 `[11]`. Regression verifies all seven questions, ordered chapter arrays, chapter-level mapping and exact QP URL. Browser acceptance checks fourteen questions across /21 and /22 and both exact direct QP links.
- Active-branch totals: **4,607 references** (Physics **2,979**, Maths **1,069**, CS **559**). 2018 progress: **33/39** (Maths 14/14, Physics 19/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /22 awaits its own PR/full CI.

### Thirty-fourth mapped 2018 component — 9702/23/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_23.pdf`; cover confirms Paper 2 AS Level Structured Questions, May/June 2018, 1h15, seven questions, 60 marks, 15 printed pages plus one blank.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_23.pdf`; Published, maximum 60, ten printed pages; all seven question sections checked.
- Chapter mapping Q1 `[1,9]`, Q2 `[3,4,5,7]`, Q3 `[2,3,5]`, Q4 `[5,6]`, Q5 `[7,8]`, Q6 `[9,10]`, Q7 `[11]`. Regression verifies Q1–Q7, ordered chapter arrays, chapter-level mapping and exact QP URL. Browser acceptance checks all 21 questions across /21, /22 and /23 and all three direct QP links.
- Working-branch totals: **4,614 references** (Physics **2,986**, Maths **1,069**, CS **559**). 2018 progress: **34/39** (Maths 14/14, Physics 20/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /23 awaits full CI and its PR.

### Thirty-fifth mapped 2018 component — 9702/31/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_31.pdf`; cover confirms Paper 3 Advanced Practical Skills 1, May/June 2018, two hours, two tasks, 40 marks, 12 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_31.pdf`; Published, maximum 40, seven printed pages. Both task sections and final evaluation sections checked.
- Q1: mass/spring oscillations, repeated s/T readings, T² against s graph, gradient/intercept and constants. Q2: magnet oscillations with/without metal plate, gap/displacement measurements, uncertainty, relationship testing and practical evaluation.
- Both tasks mapped with the established P3 skills: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies both tasks and the exact direct link.
- Working-branch totals: **4,616 references** (Physics **2,988**, Maths **1,069**, CS **559**). 2018 progress: **35/39** (Maths 14/14, Physics 21/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR #211 is open on the corrected branch. PR #210's first workflow passed data/catalogue/syntax and Workload Manager browser checks but failed the initial Topical Navigator Paper 3 year allowlist, which omitted 2018. Corrected the allowlist in commit `d6a0db244097416cfb3a4775d3d69878c11d8b12`; require a fresh full CI pass before merge.

### Thirty-sixth mapped 2018 component — 9702/32/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_32.pdf`; cover confirms Paper 3 Advanced Practical Skills 2, May/June 2018, two hours, two tasks, 40 marks, 12 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_32.pdf`; Published, maximum 40, seven printed pages; both tasks and final evaluation parts checked.
- Q1: rolling sphere on a track; six height/time readings, 1/t² vs h graph, gradient/intercept and constants. Q2: stationary-wave patterns on strings of two diameters; length and blade displacement, uncertainty, wavelength/frequency, relationship testing and evaluation.
- Both tasks mapped with the established P3 skills: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance checks all four M/J P3 tasks across /31 and /32 and both exact direct QP links.
- Working-branch totals: **4,618 references** (Physics **2,990**, Maths **1,069**, CS **559**). 2018 progress: **36/39** (Maths 14/14, Physics 22/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /32 awaits full CI and its PR.

### Thirty-seventh mapped 2018 component — 9702/33/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_33.pdf`; cover confirms Paper 3 Advanced Practical Skills 1, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_33.pdf`; Published, maximum 40, seven printed pages; both tasks and final evaluation parts checked.
- Q1: variable-wire electrical circuit, six x/V1/V2 sets, graph of (V2−V1) against V1/x, gradient/intercept constants. Q2: interrupted pendulum, length/angle/period measurements, derived d, testing the period relationship and practical evaluation.
- Both tasks mapped with the established P3 skills: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all six M/J P3 tasks across /31, /32 and /33 and all three exact QP links.
- Working-branch totals: **4,620 references** (Physics **2,992**, Maths **1,069**, CS **559**). 2018 progress: **37/39** (Maths 14/14, Physics 23/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /33 awaits full CI and its PR.

### Thirty-eighth mapped 2018 component — 9702/34/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_34.pdf`; cover confirms Paper 3 Advanced Practical Skills 2, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_34.pdf`; Published, maximum 40, seven printed pages; both tasks and final evaluation parts checked.
- Q1: parallel-component electrical circuit; six n/V sets, graph 1/V against n, gradient/intercept constants. Q2: floating plastic bottle oscillations in water; mass/period readings, uncertainty, test M=kT², calculate bottle cross-sectional area and water density, evaluate procedure.
- Both tasks mapped with the established P3 skills: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance checks all eight M/J P3 tasks across /31–/34 and all four exact QP links.
- Working-branch totals: **4,622 references** (Physics **2,994**, Maths **1,069**, CS **559**). 2018 progress: **38/39** (Maths 14/14, Physics 24/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /34 awaits full CI and its PR.

### Thirty-ninth mapped 2018 component — 9702/35/M/J/18 (active branch)

- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_35.pdf`; cover confirms Paper 3 Advanced Practical Skills 1, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_35.pdf`; Published, maximum 40, seven printed pages; both tasks and final evaluation parts checked.
- Q1: metre-rule equilibrium with two masses; six x/y readings, y against x graph, gradient/intercept and unknown mass. Q2: induced current in a coil with oscillating magnet; period/frequency, coil turns and maximum current, uncertainty, I=knf relationship and evaluation.
- Both tasks mapped with established P3 skills: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all ten M/J P3 tasks across /31–/35 and all five exact QP links.
- Working-branch totals: **4,624 references** (Physics **2,996**, Maths **1,069**, CS **559**). 2018 progress: **39/39** (Maths 14/14, Physics 25/25).
- No question wording, diagrams, answers or mark-scheme content is stored. /35 awaits full CI and its PR.

## 2017 independent AS component inventory reconciliation

### Scope and method
- Cambridge 9709 Mathematics: Paper 1 and Paper 4 only.
- Cambridge 9702 Physics: Paper 1, Paper 2 and Paper 3 only.
- Expected component sets are transcribed from the six 2017 session grade-threshold tables, then compared exactly against the existing past-papers/catalogue.js manifests. Paper 4/5/6/7 and other out-of-scope components are excluded.
- A component appears in the expected set only when it is listed in the session threshold table. Numeric gaps are not filled by inference.
- The catalogue already contains 2017 F/M (m), M/J (s) and O/N (w) manifests for both syllabuses. The new regression checks exact set equality, primary catalogue provider and matching direct QP/MS filenames for all 39 in-scope components.

### Expected inventory

| Subject | Session | Expected components | Count |
|---|---|---|---:|
| 9709 Mathematics P1/P4 | F/M | P1 /12; P4 /42 | 2 |
| 9709 Mathematics P1/P4 | M/J | P1 /11, /12, /13; P4 /41, /42, /43 | 6 |
| 9709 Mathematics P1/P4 | O/N | P1 /11, /12, /13; P4 /41, /42, /43 | 6 |
| 9702 Physics P1/P2/P3 | F/M | P1 /12; P2 /22; P3 /33 | 3 |
| 9702 Physics P1/P2/P3 | M/J | P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /32, /33, /34, /35 | 11 |
| 9702 Physics P1/P2/P3 | O/N | P1 /11, /12, /13; P2 /21, /22, /23; P3 /31, /33, /34, /35, /36 | 11 |
| **Total** | | **14 Maths + 25 Physics** | **39** |

### Grade-threshold evidence
- F/M 2017 Mathematics 9709: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_gt.pdf — lists P1 /12 and P4 /42 among the relevant components.
- M/J 2017 Mathematics 9709: https://www.cambridgeinternational.org/Images/410545-mathematics-9709-june-2017.pdf — lists P1 /11–/13 and P4 /41–/43.
- O/N 2017 Mathematics 9709: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_gt.pdf — lists P1 /11–/13 and P4 /41–/43.
- F/M 2017 Physics 9702: https://www.cienotes.com/wp-content/uploads/2018/06/9702_m17_gt.pdf — lists P1 /12, P2 /22 and P3 /33.
- M/J 2017 Physics 9702: https://www.cambridgeinternational.org/Images/410539-physics-9702-june-2017.pdf — lists P1 /11–/13, P2 /21–/23 and P3 /31–/35.
- O/N 2017 Physics 9702: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w17_gt.pdf — lists P1 /11–/13, P2 /21–/23 and P3 /31, /33, /34, /35 and /36.

### Catalogue reconciliation and status
- The six expected subject/session sets match the existing catalogue manifests exactly: **39/39 expected components** (Maths 14/14; Physics 25/25).
- Every in-scope catalogue record uses the expected syllabus code, PapaCambridge provider and matching direct QP/MS filename pattern. The manifests also contain out-of-scope A2 components; those are not counted here.
- This is an inventory audit, not a topical mapping audit. **2017 mapping remains 0/39** until each exact QP/MS pair, final question/task endpoint and topical classification is separately verified.
- 2017 inventory status: **verified**. Next mapping component: **9709/12/F/M/17** (Maths P1), after exact QP/MS and endpoint inspection.

### First mapped 2017 component — 9709/12/F/M/17

- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_12.pdf; cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, February/March 2017, 1 hour 45 minutes, 75 marks, 20 printed pages.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_ms_12.pdf; cover confirms 9709/12, March 2017, Published, maximum 75, 13 printed pages. Mark-scheme entries for Q1–Q10 were checked.
- Endpoint: **10 numbered questions**, with Q10(iv) the final part; total paper marks 75.
- Question classification:
  - Q1 quadratics/discriminant — 1.1.
  - Q2 binomial expansion — 1.6.
  - Q3 related rates and differentiation — 1.7.
  - Q4 circular measure and arc lengths — 1.4.
  - Q5 trigonometric equations and graph intersections — 1.5.
  - Q6 three-dimensional vectors/scalar product — legacy/off-syllabus; no current-topic ID is assigned.
  - Q7 derivatives combined with a geometric progression — 1.6, 1.7.
  - Q8 composite/inverse functions and domain — 1.2.
  - Q9 tangent/normal geometry on a curve — 1.2, 1.7.
  - Q10 stationary point, integration, roots and area — 1.7, 1.8.
- Added ten question references with exact QP source, sequential endpoint tests, topic-array assertions and explicit legacy handling for Q6. Browser acceptance checks all ten cards, including Q6, and the exact direct QP link.
- Working totals: **4,634 references** (Physics **2,996**, Maths **1,079**, CS **559**). 2017 mapping progress: **1/39** (Maths 1/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored.

### Second mapped 2017 component — 9709/42/F/M/17

- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_42.pdf; cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, February/March 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_ms_42.pdf; cover confirms 9709/42, March 2017, Published, maximum 50, seven printed pages. Mark-scheme entries for Q1–Q6 were checked.
- Endpoint: **six numbered questions**, with Q6(ii) the final part; total paper marks 50.
- Question classification:
  - Q1 kinetic and potential energy on a smooth inclined plane — 4.5.
  - Q2 particle equilibrium supported by two strings; resolve forces and find tensions — 4.1.
  - Q3 rough inclined plane, friction and limiting equilibrium — 4.1.
  - Q4 car motion with engine power/resistance, acceleration and deceleration — 4.2, 4.4, 4.5.
  - Q5 piecewise velocity-time graph and total distance — 4.2.
  - Q6 connected particles over a pulley; Newton’s second law and subsequent motion — 4.2, 4.4.
- Added six question references with exact QP source, sequential endpoint tests, exact Mechanics topic arrays and browser acceptance for all six cards and the direct QP link.
- Working totals: **4,640 references** (Physics **2,996**, Maths **1,085**, CS **559**). 2017 mapping progress: **2/39** (Maths 2/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored.

### Third mapped 2017 component — 9709/11/M/J/17

- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_11.pdf; cover confirms Mathematics 9709/11, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_11.pdf; cover confirms 9709/11, May/June 2017, Published, maximum 75, 12 printed pages. Mark-scheme entries for Q1–Q10 were checked.
- Endpoint: **ten numbered questions**, with Q10(ii) the final part; total paper marks 75.
- Question classification:
  - Q1 binomial expansion — 1.6.
  - Q2 three-dimensional vectors and unit vector — legacy/off-syllabus; no current-topic ID is assigned.
  - Q3 trigonometric identity and equation — 1.5.
  - Q4 arithmetic and geometric progressions — 1.6.
  - Q5 trigonometric curve, points and line geometry — 1.3, 1.5.
  - Q6 prism surface-area optimization and stationary value — 1.7.
  - Q7 integrate a derivative to obtain a curve, then complete the square/solve an inequality — 1.1, 1.8.
  - Q8 circle geometry, arc length and sector area — 1.4.
  - Q9 inverse/composite functions and equal roots — 1.1, 1.2.
  - Q10 normal to a curve and volume of revolution — 1.7, 1.8.
- Added ten question references with exact QP source, sequential endpoint tests, exact topic arrays and explicit legacy handling for Q2. Browser acceptance checks all ten cards, including Q2, and the exact direct QP link.
- Working totals: **4,650 references** (Physics **2,996**, Maths **1,095**, CS **559**). 2017 mapping progress: **3/39** (Maths 3/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored.

### Fourth mapped 2017 component — 9709/12/M/J/17

- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_12.pdf; cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_12.pdf; cover confirms 9709/12, May/June 2017, Published, maximum 75, 11 printed pages. Mark-scheme entries for Q1–Q10 were checked.
- Endpoint: **ten numbered questions**, with Q10(iii) the final part; total paper marks 75.
- Question classification:
  - Q1 binomial expansion — 1.6.
  - Q2 perpendicular bisector and line geometry — 1.3.
  - Q3 trigonometric identity and equation — 1.5.
  - Q4 circle geometry, arc length and sector area — 1.4.
  - Q5 tangent to a curve and rate of change of gradient — 1.7.
  - Q6 volume of revolution between curves — 1.8.
  - Q7 arithmetic and geometric progressions — 1.6.
  - Q8 three-dimensional vectors, scalar product and parallel vectors — legacy/off-syllabus; no current-topic ID is assigned.
  - Q9 stationary point, second derivative and curve intersections — 1.1, 1.7.
  - Q10 tangent/inverse-tangent function, domain and graphs — 1.2, 1.5.
- Added ten question references with exact QP source, sequential endpoint tests, exact topic arrays and explicit legacy handling for Q8. Browser acceptance checks all ten cards, including Q8, and the exact direct QP link.
- Working totals: **4,660 references** (Physics **2,996**, Maths **1,105**, CS **559**). 2017 mapping progress: **4/39** (Maths 4/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored.

### Fifth mapped 2017 component — 9709/13/M/J/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_13.pdf; cover confirms Mathematics 9709/13, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_13.pdf; cover confirms 9709/13, May/June 2017, Published, maximum 75, 14 printed pages. Q1–Q11 marking entries were checked.
- Endpoint: **11 numbered questions**, Q11(iii) is the final part; total 75 marks.
- Question classification:
  - Q1 binomial expansion — 1.6.
  - Q2 geometric progression and sum to infinity — 1.6.
  - Q3 curve intersections reduced to a quadratic after substitution — 1.1.
  - Q4 three-dimensional vectors — legacy/off-syllabus; no current-topic ID is assigned.
  - Q5 trigonometric identity and equation — 1.5.
  - Q6 tangent/normal geometry and differentiation — 1.7.
  - Q7 radians, sectors and circular measure — 1.4.
  - Q8 straight-line geometry — 1.3.
  - Q9 completing the square and inverse functions/domain — 1.1, 1.2.
  - Q10 integration, area/volume of revolution and rate of change — 1.7, 1.8.
  - Q11 differentiation, arithmetic progression condition and finding a curve from its gradient — 1.6, 1.7, 1.8.
- Added 11 references with exact QP source, continuous Q1–Q11 endpoint test, exact ordered topic-array assertions and explicit legacy handling for Q4. Browser acceptance verifies all 31 M/J 2017 P1 questions across /11, /12 and /13 and all three exact direct QP links.
- Working totals: **4,671 references** (Physics **2,996**, Maths **1,116**, CS **559**). 2017 mapping progress: **5/39** (Maths 5/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Sixth mapped 2017 component — 9709/41/M/J/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_41.pdf; cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_41.pdf; cover confirms 9709/41, May/June 2017, Published, maximum 50, 10 printed pages. Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification:
  - Q1 work-energy and resistance — 4.5.
  - Q2 rough inclined plane, friction, acceleration and stopping distance — 4.1, 4.2, 4.4.
  - Q3 coplanar forces and equilibrium — 4.1.
  - Q4 car motion, kinetic/potential energy, engine work and resistance — 4.5.
  - Q5 constant deceleration and distances — 4.2.
  - Q6 variable-velocity kinematics, differentiation and integration — 4.2.
  - Q7 connected particles on inclined planes, Newton's laws and limiting equilibrium — 4.1, 4.4.
- Added seven references with exact QP source, continuous Q1–Q7 endpoint test, exact ordered Mechanics topic-array assertions and browser acceptance for all seven questions and the exact direct QP link.
- Working totals: **4,678 references** (Physics **2,996**, Maths **1,123**, CS **559**). 2017 mapping progress: **6/39** (Maths 6/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Seventh mapped 2017 component — 9709/42/M/J/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_42.pdf; cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_42.pdf; cover confirms 9709/42, May/June 2017, Published, maximum 50, nine printed pages. Q1–Q6 marking entries were checked.
- Endpoint: **six numbered questions**, Q6(ii) is the final part; total 50 marks.
- Question classification:
  - Q1 work done by tension and power — 4.5.
  - Q2 ring motion on rough/smooth wire, kinematics and energy — 4.2, 4.5.
  - Q3 relative motion and minimum separation — 4.2.
  - Q4 car power, Newton's second law and uphill motion — 4.4, 4.5.
  - Q5 force equilibrium and friction bounds — 4.1.
  - Q6 connected particles on smooth/rough surfaces, kinematics, Newton's laws, friction and work-energy alternative — 4.1, 4.2, 4.4, 4.5.
- Added six references with exact QP source, continuous Q1–Q6 endpoint test, exact ordered Mechanics topic-array assertions and browser acceptance for all 13 M/J 2017 P4 questions across /41 and /42, including both exact direct QP links.
- Working totals: **4,684 references** (Physics **2,996**, Maths **1,129**, CS **559**). 2017 mapping progress: **7/39** (Maths 7/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Eighth mapped 2017 component — 9709/43/M/J/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_43.pdf; cover confirms Mathematics 9709/43, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 12 printed pages.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_43.pdf; cover confirms 9709/43, May/June 2017, Published, maximum 50, 12 printed pages. Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification:
  - Q1 wheelbarrow work, resistance and speed — 4.2, 4.4, 4.5.
  - Q2 coplanar forces in equilibrium — 4.1.
  - Q3 train velocity-time graph and distance — 4.2.
  - Q4 variable-velocity kinematics, differentiation and integration — 4.2.
  - Q5 vertical projectile motion and collision — 4.2.
  - Q6 car power, resistance and acceleration — 4.4, 4.5.
  - Q7 connected particles, friction, equilibrium, Newton's laws, kinematics and work-energy — 4.1, 4.2, 4.4, 4.5.
- Added seven references with exact QP source, continuous Q1–Q7 endpoint test, exact ordered Mechanics topic-array assertions and browser acceptance for all 20 M/J 2017 P4 questions across /41, /42 and /43, including all three exact direct QP links.
- Working totals: **4,691 references** (Physics **2,996**, Maths **1,136**, CS **559**). 2017 mapping progress: **8/39** (Maths 8/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Ninth mapped 2017 component — 9709/11/O/N/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_11.pdf; cover confirms Mathematics 9709/11, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_11.pdf; cover confirms 9709/11, October/November 2017, Published, maximum 75, 14 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: **ten numbered questions**, Q10(iii) is the final part; total 75 marks.
- Question classification:
  - Q1 tangent and differentiation — 1.7.
  - Q2 increasing/decreasing functions via derivative sign — 1.7.
  - Q3 geometric progression and arithmetic progression sums — 1.6.
  - Q4 cone-volume optimisation and stationary maximum — 1.7.
  - Q5 circular measure and sector area — 1.4.
  - Q6 perpendicular bisector, line/curve intersections and distance — 1.1, 1.3.
  - Q7 sine graph and trigonometric identity/equation — 1.5.
  - Q8 three-dimensional vectors — legacy/off-syllabus; no current-topic ID is assigned.
  - Q9 composite/inverse functions and domain — 1.2.
  - Q10 integration, area and volumes of revolution — 1.8.
- Added ten references with exact QP source, continuous Q1–Q10 endpoint test, exact ordered topic-array assertions and explicit legacy handling for Q8. Browser acceptance checks all ten O/N 2017 P1 /11 questions and its exact direct QP link.
- Working totals: **4,701 references** (Physics **2,996**, Maths **1,146**, CS **559**). 2017 mapping progress: **9/39** (Maths 9/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Tenth mapped 2017 component — 9709/12/O/N/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_12.pdf; cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_12.pdf; cover confirms 9709/12, October/November 2017, Published, maximum 75, 15 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: **ten numbered questions**, Q10(ii) is the final part; total 75 marks.
- Question classification:
  - Q1 binomial expansion — 1.6.
  - Q2 inverse functions and graph relationship — 1.2.
  - Q3 geometric progression growth and arithmetic progression sum — 1.6.
  - Q4 arc length and sector areas — 1.4.
  - Q5 trigonometric identity/equation — 1.5.
  - Q6 sine functions, range and composite function — 1.2, 1.5.
  - Q7 quadratic curve, midpoint and line/curve intersection conditions — 1.1, 1.3.
  - Q8 stationary points, second derivative and recovering a curve by integration — 1.7, 1.8.
  - Q9 vector geometry — legacy/off-syllabus; no current-topic ID is assigned.
  - Q10 normal to a curve and integration for shaded area — 1.7, 1.8.
- Added ten references with exact QP source, continuous Q1–Q10 endpoint test, exact ordered topic-array assertions and explicit legacy handling for Q9. Browser acceptance checks all 20 O/N 2017 P1 questions across /11 and /12, both legacy-vector questions and both exact direct QP links.
- Working totals: **4,711 references** (Physics **2,996**, Maths **1,156**, CS **559**). 2017 mapping progress: **10/39** (Maths 10/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Eleventh mapped 2017 component — 9709/13/O/N/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_13.pdf; cover confirms Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_13.pdf; cover confirms 9709/13, October/November 2017, Published, maximum 75, 15 printed pages. Q1–Q11 marking entries were checked.
- Endpoint: **eleven numbered questions**, Q11(iii) is the final part; total 75 marks.
- Question classification:
  - Q1 arithmetic progression sum — 1.6.
  - Q2 line/curve intersections and discriminant — 1.1, 1.3.
  - Q3 binomial expansion — 1.6.
  - Q4 increasing/decreasing function via differentiation — 1.7.
  - Q5 trigonometric identities/equations — 1.5.
  - Q6 inverse/composite functions — 1.2.
  - Q7 circular measure and sector areas — 1.4.
  - Q8 curve intersections and area by integration — 1.1, 1.3, 1.8.
  - Q9 three-dimensional vectors — legacy/off-syllabus; no current-topic ID is assigned.
  - Q10 stationary points and integration of a derivative — 1.7, 1.8.
  - Q11 tangent parallel to a line and perpendicular distance — 1.3, 1.7.
- Added eleven references with exact QP source, continuous Q1–Q11 endpoint test, exact ordered topic-array assertions and explicit legacy handling for Q9. Browser acceptance checks all 31 O/N 2017 P1 questions across /11, /12 and /13, all three legacy-vector questions and all three exact direct QP links.
- Working totals: **4,722 references** (Physics **2,996**, Maths **1,167**, CS **559**). 2017 mapping progress: **11/39** (Maths 11/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

### Twelfth mapped 2017 component — 9709/41/O/N/17

- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_41.pdf; cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, October/November 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_41.pdf; cover confirms 9709/41, October/November 2017, Published, maximum 50, seven printed pages. Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification:
  - Q1 angled force, Newton's second law and displacement — 4.2, 4.4.
  - Q2 tractor power, uphill acceleration and constant speed — 4.4, 4.5.
  - Q3 work against resistance and work-energy — 4.5.
  - Q4 velocity-time graph and distance — 4.2.
  - Q5 piecewise velocity, acceleration and integration for distance — 4.2.
  - Q6 coplanar forces and equilibrium — 4.1.
  - Q7 connected particles on inclined planes, Newton's laws and limiting equilibrium with friction — 4.1, 4.4.
- Added seven references with exact QP source, continuous Q1–Q7 endpoint test, exact ordered Mechanics topic-array assertions and browser acceptance for all seven questions and the exact direct QP link.
- Working totals: **4,729 references** (Physics **2,996**, Maths **1,174**, CS **559**). 2017 mapping progress: **12/39** (Maths 12/14, Physics 0/25).
- No question wording, diagrams, answers or mark-scheme content is stored. PR/CI status pending.

## Next execution order

1. **2019 is complete:** 14 Maths P1/P4 components and all 25 independently reconciled Physics AS P1/P2/P3 components are mapped and endpoint-tested.
2. **2018 is complete:** all 39 catalogue-listed AS components are mapped and validated (Maths 14/14, Physics 25/25). No 2018 component remains pending.
3. **2017 inventory is verified:** 39 expected components (Maths 14, Physics 25) match the six session grade-threshold tables and existing catalogue manifests. The first twelve components, 9709/12/F/M/17, 9709/42/F/M/17, 9709/11/M/J/17, 9709/12/M/J/17, 9709/13/M/J/17, 9709/41/M/J/17, 9709/42/M/J/17, 9709/43/M/J/17, 9709/11/O/N/17, 9709/12/O/N/17, 9709/13/O/N/17 and 9709/41/O/N/17, are mapped; progress is 12/39.
4. Continue 2017 year-by-year, subject-by-subject and component-by-component; next is 9709/42/O/N/17. Verify every exact QP/MS pair and final question/task endpoint.
5. Run catalogue-to-map, source and endpoint regressions; mark 2017 complete only when all 39 expected components are verified and mapped.
6. Repeat for 2016.
7. For 2015, first determine whether the requested 9709/9702 syllabuses and paper archives provide a usable, complete source set; add catalogue records only with exact QP/MS evidence.

## New-chat resume instructions

A new ChatGPT chat should:
1. Read this file first.
2. Read the latest Section in `STUDYHUB-WORKFLOW/USEFUL_TOOLS_PROGRESS.md`.
3. Read the top continuation block in `STUDYHUB-WORKFLOW/CHATGPT_HANDOVER.md`.
4. Check the current branch and PR state in GitHub before editing.
5. Fetch the latest `topical-map.js`, `topical-map-tests.js`, `catalogue.js`, and the relevant year/component source audit.
6. Continue from the first component whose map status is not complete. Do not repeat completed work or overwrite newer files.
7. Keep all map work on the current topical expansion branch unless a deliberate year-specific branch split is documented here.
