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
| 2018 topical-map groups currently present | 0/39 |
| QP/MS content and final endpoints audited per component | Pending |

## Mapping sequence

Begin with **9709/12/F/M/18** (Mathematics P1). For each component:

1. Open and inspect the exact QP and matching published MS.
2. Confirm the printed syllabus/component/session identity and final numbered question/task.
3. Confirm the catalogue direct QP/MS links match the inspected files.
4. Map every numbered question/task to the existing syllabus taxonomy.
5. Add exact-source, sequential endpoint and topic-assignment regression tests.
6. Add browser acceptance for the exact component filter and direct QP link.
7. Update the 2018 component matrix, tracker, progress file and handover; merge only after all required CI checks pass.

No question wording, diagrams or mark-scheme content is copied into StudyHub.
