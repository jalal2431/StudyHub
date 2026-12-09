# 2018 Cambridge AS component inventory — 9709 Mathematics and 9702 Physics

Audit date: 9 December 2026

## Scope

- Cambridge 9709 Mathematics: Paper 1 (Pure Mathematics 1) and Paper 4 (Mechanics 1).
- Cambridge 9702 Physics: Paper 1 (Multiple Choice), Paper 2 (AS Structured Questions), and Paper 3 (Advanced Practical Skills).
- February/March, May/June and October/November 2018 sessions.
- Exclude all A2 papers and all 9709/9702 components outside the agreed AS scope.

Expected component identifiers are taken from Cambridge grade-threshold tables for each syllabus and session. A numerical gap is not assumed to be a missing component. The audit then compares the independently expected AS keys against the StudyHub catalogue manifests. Exact QP/MS content and final question/task endpoints are audited separately per component before mapping.

## Expected component inventory

### Mathematics 9709 — P1/P4

| Session | P1 components | P4 components | Total |
|---|---|---|---:|
| F/M 2018 | /12 | /42 | 2 |
| M/J 2018 | /11, /12, /13 | /41, /42, /43 | 6 |
| O/N 2018 | /11, /12, /13 | /41, /42, /43 | 6 |
| **Total** | **7** | **7** | **14** |

### Physics 9702 — P1/P2/P3

| Session | P1 components | P2 components | P3 components | Total |
|---|---|---|---|---:|
| F/M 2018 | /12 | /22 | /33 | 3 |
| M/J 2018 | /11, /12, /13 | /21, /22, /23 | /31, /32, /33, /34, /35 | 11 |
| O/N 2018 | /11, /12, /13 | /21, /22, /23 | /31, /33, /34, /35, /36 | 11 |
| **Total** | **7** | **7** | **11** | **25** |

**Combined expected AS inventory: 39 components** (14 Mathematics + 25 Physics).

Session-specific gaps are intentional and evidenced by the thresholds: there is no F/M Physics P3 other than /33, no M/J Physics P3 /36, and no O/N Physics P3 /32.

## Cambridge grade-threshold evidence

### February/March 2018
- 9709 Mathematics: [Cambridge March 2018 grade-threshold table (archive copy)](https://dynamicpapers.com/paper/2015/09/9709_m18_gt/) — confirms components 12 and 42 for the agreed P1/P4 scope.
- 9702 Physics: [Cambridge March 2018 grade-threshold table (archive copy)](https://dynamicpapers.com/paper/2015/09/9702_m18_gt/) — confirms components 12, 22 and 33 for the agreed P1/P2/P3 scope.

### May/June 2018
- 9709 Mathematics: [Cambridge June 2018 grade-threshold table](https://www.cambridgeinternational.org/Images/500617-maths-9709-june-2018.pdf) — confirms P1 components 11–13 and P4 components 41–43.
- 9702 Physics: [Cambridge June 2018 grade-threshold table](https://www.cambridgeinternational.org/Images/500611-physics-9702-june-2018.pdf) — confirms P1 11–13, P2 21–23 and P3 31–35.

### October/November 2018
- 9709 Mathematics: [Cambridge November 2018 grade-threshold table](https://www.cambridgeinternational.org/Images/521890-mathematics-9709-grade-threshold-table.pdf) — confirms P1 11–13 and P4 41–43.
- 9702 Physics: [Cambridge November 2018 grade-threshold table](https://www.cambridgeinternational.org/Images/521882-physics-9702-grade-threshold-table.pdf) — confirms P1 11–13, P2 21–23 and P3 31, 33, 34, 35 and 36.

## StudyHub catalogue reconciliation

The existing past-papers/catalogue.js contains manifests for all six syllabus/session combinations:

- 9709 F/M, M/J and O/N 2018.
- 9702 F/M, M/J and O/N 2018.

The 39 expected AS component keys are all present in the generated catalogue and use matching direct QP/MS filename patterns. The regression test added to past-papers/catalogue-tests.js freezes the exact 2018 in-scope component sets and verifies matching QP/MS filenames.

The catalogue manifests also include out-of-scope A2 components; those are not counted here.

| Measure | Result |
|---|---:|
| Independently expected AS components | 39 |
| Expected keys present in catalogue | 39/39 |
| Matching QP/MS filename patterns | 39/39 |
| 2018 topical-map groups currently present | 3/39 |
| QP/MS content and final endpoints audited per component | 3/39 |

## Mapping sequence

Begin with **9709/12/F/M/18** (Mathematics P1). For each component:

1. Open and inspect the exact QP and matching published MS.
2. Confirm the printed syllabus/component/session identity and final numbered question/task.
3. Confirm the catalogue direct QP/MS links match the inspected files.
4. Map every numbered question/task to the existing syllabus taxonomy.
5. Add exact-source, sequential endpoint and topic-assignment regression tests.
6. Add browser acceptance for the exact component filter and direct QP link.
7. Update the 2018 component matrix, tracker, progress file and handover; merge only after all required CI checks pass.


## First mapped component — 9709/12/F/M/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf. Cambridge cover identifies Mathematics 9709/12, Paper 1 Pure Mathematics 1, February/March 2018, 75 marks and 20 printed pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2015/09/9709_m18_qp_12/ .
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_12.pdf. Cover identifies 9709/12, March 2018, maximum 75, Published, 13 printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2015/09/9709_m18_ms_12/ .
- The QP contains 11 numbered questions (Q1–Q11), 75 marks. The final numbered question is Q11; the remaining final page is an additional page, not another question.
- Topic mapping: Q1 integration; Q2 binomial expansion; Q3 linear/exponential growth models; Q4 coordinate geometry and trigonometry; Q5 trigonometric equation; Q6 circular measure; Q7 three-dimensional vectors; Q8 differentiation/stationary points; Q9 functions and tangents; Q10 functions, composition/inverse and differentiation; Q11 tangent and area/integration.
- Q7 uses three-dimensional vector methods that are not in the current 2026–2027 9709 P1 topic tree. It is explicitly marked as a legacy mapping with a reason, rather than being forced into an unrelated current topic. The other ten questions have topic-level mappings.
- Regression tests assert Q1–Q11 continuity, exact topic arrays, the Q7 legacy exception and exact QP URL. Browser acceptance verifies all eleven questions and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

Updated 2018 status: **1/39 mapped** (Maths 1/14; Physics 0/25). Remaining next component: 9709/42/F/M/18.


## Second mapped component — 9709/42/F/M/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf. Cambridge cover identifies Mathematics 9709/42, Paper 4 Mechanics 1, February/March 2018, 50 marks and 12 printed pages. Readable QP independently inspected: https://dynamicpapers.com/paper/2015/09/9709_m18_qp_42/ .
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_42.pdf. Cover identifies 9709/42, March 2018, maximum 50, Published, nine printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2015/09/9709_m18_ms_42/ .
- The QP contains seven numbered questions (Q1–Q7), 50 marks. Q7 is the final numbered question.
- Topic mapping: Q1 Newton's laws; Q2 forces and equilibrium; Q3 energy, work and power; Q4 forces and equilibrium on a rough inclined plane; Q5 straight-line kinematics; Q6 Newton's laws plus energy/work/power; Q7 straight-line kinematics.
- Regression tests assert Q1–Q7 continuity, exact topic arrays, topic-level mapping and exact QP URL. Browser acceptance verifies all seven questions and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

Updated 2018 status: **2/39 mapped** (Maths 2/14; Physics 0/25). Next mapping component: **9709/11/M/J/18**.


## Third mapped component — 9709/11/M/J/18

- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf. Cambridge cover identifies Mathematics 9709/11, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks and 19 printed pages plus one blank page. Readable QP independently inspected: https://dynamicpapers.com/paper/2015/09/9709_s18_qp_11/ .
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_11.pdf. Cover identifies 9709/11, May/June 2018, maximum 75, Published, 15 printed pages. Readable MS independently inspected: https://dynamicpapers.com/paper/2015/09/9709_s18_ms_11/ .
- The QP contains ten numbered questions (Q1–Q10), 75 marks. Q10 is the final numbered question.
- Topic mapping: Q1 binomial expansion; Q2 related rates/differentiation; Q3 integration; Q4 trigonometric identity/equation; Q5 coordinate geometry; Q6 circular measure; Q7 three-dimensional vectors; Q8 geometric and arithmetic progressions; Q9 functions/composite/inverse; Q10 differentiation and integration.
- Q7 is explicitly marked legacy/off-syllabus because three-dimensional vectors are absent from the current 2026–2027 P1 topic tree. The other nine questions have topic-level mappings.
- Regression tests assert Q1–Q10 continuity, exact topic arrays, Q7 legacy reason and exact QP URL. Browser acceptance verifies all ten questions and exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

Updated 2018 status: **3/39 mapped** (Maths 3/14; Physics 0/25). Next mapping component: **9709/12/M/J/18**.

No question wording, diagrams or mark-scheme content is copied into StudyHub.
