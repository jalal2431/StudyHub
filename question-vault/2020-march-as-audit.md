# 2020 February/March first AS mapping batch — 6 December 2026

## Scope

This batch closes three catalogue-to-map gaps in the AS-first scope:
- Mathematics 9709 Paper 1 /12.
- Physics 9702 Paper 1 /12.
- Physics 9702 Paper 2 /22.

## Source verification

Exact QP/MS PDFs were opened and checked for component, series, paper identity and maximum marks:
- 9709/12 QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_qp_12.pdf
- 9709/12 MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m20_ms_12.pdf
- 9702/12 QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_12.pdf
- 9702/12 MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_ms_12.pdf
- 9702/22 QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_qp_22.pdf
- 9702/22 MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m20_ms_22.pdf

Question-to-topic/chapter classifications were checked against the Exam Science per-question inventories:
- Maths P1 /12: https://www.examsci.com/past-papers/cie-ial/mathematics/9709-p1/2020-march-9709-12/
- Physics P1 /12: https://www.examsci.com/past-papers/cie-ial/physics/9702-paper-1/2020-march-9702-12/
- Physics P2 /22: https://www.examsci.com/past-papers/cie-ial/physics/9702-paper-2/2020-march-9702-22/

## Mappings added

- Maths P1 /12: 12 sequential questions, 75 marks; current 9709 P1 topic IDs. The exact per-question sequence is asserted against the source inventory in tests.
- Physics P1 /12: 40 sequential MCQs, 40 marks; historical question topics mapped to the current AS Physics chapter IDs.
- Physics P2 /22: 7 sequential structured questions, 60 marks; question topics mapped to the current AS Physics chapter IDs.
- Total new records: 59.

## Tests and validation

- Data tests assert exact component counts, sequential question numbering, valid topic/chapter IDs and exact QP source URLs.
- Browser tests assert all 59 filtered results and the matching direct QP link for each component.
- Static in-tool validation: 2,756 unique map records; Physics 1,655, Maths 543, CS 558; no duplicate keys and no missing Workload Manager paper/chapter/topic IDs.
- Full GitHub Actions regression/browser workflow passed in run #47649630676.

## Explicitly deferred, not counted

- Maths 9709/42 F/M/20: MS cover verified, but the direct QP could not be independently opened in this source-verification pass.
- Physics 9702/33 F/M/20: QP cover verified, but the matching direct MS could not be independently opened.
- These two components must remain unmapped until exact QP/MS pairs are confirmed.


## Merge result

PR #65 was merged into `main` as commit `b6f79465dbedc187f5caa2f6ad59d058452123e8`. The 59 question references are now production-map entries; the post-merge total is 2,756.
