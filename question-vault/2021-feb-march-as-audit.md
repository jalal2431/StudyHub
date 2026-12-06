# 2021 February/March AS all-variant mapping audit — 6 December 2026

## Scope and component inventory

All five catalogue-listed Pakistan-first AS components for the February/March 2021 session were mapped; no available variant in the requested AS scope was omitted.

| Subject | Component | Question count | Maximum marks |
|---|---|---:|---:|
| Maths 9709 | P1 /12 | 11 | 75 |
| Maths 9709 | P4 Mechanics /42 | 7 | 50 |
| Physics 9702 | P1 /12 | 40 | 40 |
| Physics 9702 | P2 /22 | 7 | 60 |
| Physics 9702 | P3 /33 | 2 practical tasks | 40 |

Total: 67 mapped question/task references.

## Exact QP/MS verification

- Maths 9709/12: [QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_ms_12.pdf). QP cover: Paper 1 Pure Mathematics 1, February/March 2021, 75 marks. MS cover: matching 9709/12, March 2021, maximum 75.
- Maths 9709/42: [QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_qp_42.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m21_ms_42.pdf). QP/MS covers: Paper 4 Mechanics, February/March 2021, maximum 50.
- Physics 9702/12: [QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_12.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_ms_12.pdf). QP/MS covers: Paper 1 Multiple Choice, February/March 2021, 40 questions/40 marks.
- Physics 9702/22: [QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_22.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_ms_22.pdf). QP cover: Paper 2 AS Level Structured Questions, February/March 2021, 60 marks. The MS PDF has a generic 9702/COMP cover label; its exact /22 URL and Paper 2 March 2021 content are cross-checked against the component record on Paperstreak.
- Physics 9702/33: [QP](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_33.pdf) · [MS](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_ms_33.pdf). QP/MS covers: Paper 3 Advanced Practical Skills 1, February/March 2021, two tasks, maximum 40.

## Topic mapping sources

- Maths P1 question-by-question topic audit: [ExamPilot 9709/12 F/M 2021](https://exampilot.io/cambridge/9709/past-papers/pure-1/2021-feb-mar-12), cross-checked against the actual QP.
- Maths Mechanics question/topic audit: [Exam Science 9709/42 March 2021](https://www.examsci.com/past-papers/cie-ial/mathematics/9709-p4/2021-march-9709-42/).
- Physics P1 question-level topic list: [Exam Science 9702/12 March 2021](https://www.examsci.com/past-papers/cie-ial/physics/9702-paper-1/2021-march-9702-12/).
- Physics P2 question-level topic list: [Paperstreak 9702/22 F/M 2021](https://paperstreak.com/past/9702_m21_22).
- Physics P3 task classification: [actual question paper](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_qp_33.pdf), [matching mark scheme](https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m21_ms_33.pdf), and task descriptions in [Exam Ready Physics](https://examreadyphysics.com/9702-paper-3/9702-33-feb-march-2021/).

## Syllabus alignment correction

The 2019–2021 Cambridge 9702 syllabus includes Electric fields in AS content, whereas the current 2022–2027 AS tree does not include those fields in the same AS section. To avoid incorrectly dropping or mislabelling old-syllabus questions, the Workload Manager now contains clearly labelled legacy topics:
- 9.4 Electric fields and field lines (legacy AS 2019–2021)
- 9.5 Uniform electric fields (legacy AS 2019–2021)

It also now includes the missing current AS topic 9.3 Resistance and resistivity. This is a syllabus-tree correction, not an A2 expansion.

## Mapping and regression

- Added 67 references: Maths 18; Physics 49.
- Tests assert exact per-component question counts, sequential question numbering, question-level topic sets, valid Workload Manager topic IDs and exact QP URLs.
- Browser tests cover all five components and verify the direct QP links.
- Workload Manager tests updated for 88 total AS topic entries (Maths 13, Physics 45, CS 30); browser test verifies the expanded Physics theory topic selector.
- Static branch validation: 3,040 unique map records (Physics 1,858; Maths 624; CS 558), no duplicate keys or invalid topic IDs.
- PR #69 passed full regression/browser CI and merged to main as `ffb787f0b4212fb6419abc3135e38c08a16c81f6`. All 67 references are live in main.
