# 9618 Computer Science — May/June 2022 AS Paper 1 and Paper 2 source-endpoint audit

Audit date: 7 December 2026

## Scope

This audit reconciles the six current-syllabus AS components for Cambridge 9618 in the May/June 2022 session. The components were already present in StudyHub's catalogue and topical question map before this audit. This was a source-verification and documentation correction; **no duplicate question records were added**.

## Inventory and endpoint cross-check

For each component, the QP was checked for its syllabus/component/session identity and final numbered question. The matching MS component/session is listed in the catalogue source index. Cambridge's official June 2022 grade-threshold table independently lists all six components and gives each a maximum raw mark of 75.

| Component | Paper | Mapped questions | Last QP question | QP endpoint evidence | Exact QP source in StudyHub | Matching MS source in StudyHub | Result |
|---|---|---:|---:|---|---|---|---|
| 9618/11 | P1 | 6 | Q6 | Printed page 15; printed page 16 is blank | [QP /11](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-11.pdf) | [MS /11](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-11.pdf) | Match |
| 9618/12 | P1 | 9 | Q9 | Printed page 14; final answer page | [QP /12](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-12.pdf) | [MS /12](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-12.pdf) | Match |
| 9618/13 | P1 | 8 | Q8 | Printed page 15; final question | [QP /13](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-13.pdf) | [MS /13](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-13.pdf) | Match |
| 9618/21 | P2 | 8 | Q8 | Printed page 17; later printed pages are blank | [QP /21](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-21.pdf) | [MS /21](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-21.pdf) | Match |
| 9618/22 | P2 | 8 | Q8 | Printed page 18; final part of Q8 | [QP /22](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-22.pdf) | [MS /22](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-22.pdf) | Match |
| 9618/23 | P2 | 9 | Q9 | Printed page 18; final part of Q9 | [QP /23](https://files.askzbot.com/papers/cie/9618/2022-jun/qp-23.pdf) | [MS /23](https://files.askzbot.com/papers/cie/9618/2022-jun/ms-23.pdf) | Match |

Paper 2 companion inserts are also present in the catalogue for all three variants:
- [Insert /21](https://files.askzbot.com/papers/cie/9618/2022-jun/in-21.pdf)
- [Insert /22](https://files.askzbot.com/papers/cie/9618/2022-jun/in-22.pdf)
- [Insert /23](https://files.askzbot.com/papers/cie/9618/2022-jun/in-23.pdf)

The Cambridge June 2022 grade-threshold table lists components 11, 12, 13, 21, 22 and 23, each with a maximum raw mark of 75. It corroborates the six-component inventory and paper maximums.

## Existing topical-map reconciliation

The current map already contains the following exact question sequences, each linked to its own component QP URL and classified at topic level:

| Component | Existing map sequence | Reference count |
|---|---|---:|
| 9618/11 | Q1–Q6 | 6 |
| 9618/12 | Q1–Q9 | 9 |
| 9618/13 | Q1–Q8 | 8 |
| 9618/21 | Q1–Q8 | 8 |
| 9618/22 | Q1–Q8 | 8 |
| 9618/23 | Q1–Q9 | 9 |
| **Total** | **All six sequences continuous** | **48** |

Regression coverage already present in `useful-tools/topical-navigator/topical-map-tests.js` asserts the six component counts (6, 9, 8, 8, 8, 9), sequential question numbers from Q1, topic-level mappings, and 2022-June QP source paths. Browser checks in `useful-tools/topical-navigator/topical-browser-tests.js` assert 23 P1 results and 25 P2 results, each across all three variants, and check the direct QP/insert links.

No map changes were necessary in this reconciliation.

## Correction to the historical 2022 audit note

The opening scope statement in the previous version of `2022-audit.md` incorrectly said no M/J/22 CS components were catalogued. That statement is superseded. The main catalogue manifest already contained the six May/June components, `ASKZ_FILE_OVERRIDES` provided their QP/MS/insert URLs, the topical map contained all 48 question records, and regression/browser checks exercised the session.

The 2022 CS AS total is:
- M/J/22: 6 components, 48 mapped question references.
- O/N/22: 6 components, 52 mapped question references (documented in the existing O/N audit sections).
- **2022 total: 12 P1/P2 components, 100 mapped references.**

## Verification boundary

This audit confirms that the six catalogue-listed M/J/22 P1/P2 components have source-matching, continuous question sequences through their final numbered questions, with corresponding MS and Paper 2 insert files present in the catalogue.

It does not claim that every subpart of every question has an independent subpart-level topical record; StudyHub's map granularity is the existing question-level/topic-level scheme. It also does not replace the separate all-session/all-variant inventory audit for every year from 2021–2026.
