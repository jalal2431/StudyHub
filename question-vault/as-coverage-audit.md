# AS coverage reconciliation — Pakistan-first scope (6 December 2026)

## Scope lock

This audit implements the priority reset in `USEFUL_TOOLS_PROGRESS.md`.

- Mathematics 9709: Paper 1 (Pure Mathematics 1) and Paper 4 (Mechanics / M1).
- Physics 9702: Paper 1 (MCQ), Paper 2 (AS structured), and Paper 3 (AS practical).
- Computer Science 9618: retain the current syllabus work from 2022 onward; audit all available P1/P2 variants from 2022–2026, but do not backfill 2020–2021 legacy 9608.
- Do not work on Physics P4/P5 or Maths P2/P5/P6 until this AS scope is reconciled.
- Include every available variant in each catalogue session. `m` = February/March, `s` = May/June, `w` = October/November.

## First map-to-catalogue comparison

A static comparison of `past-papers/catalogue.js` with `useful-tools/topical-navigator/topical-map.js` found **67 catalogue components in the target Maths/Physics AS papers with zero mapped question references**. Existing CS 9618 P1/P2 components from 2022–2026 had no missing component in this comparison.

### Mathematics 9709 gaps (24 components)

| Year/session | Missing P1 | Missing P4 (Mechanics) |
|---|---|---|
| 2020 F/M (`m`) | /12 | /42 |
| 2020 O/N (`w`) | Complete in PR #66: /11 (12), /12 (11), /13 (11) | Complete in PR #66: /41 (7), /42 (8), /43 (7) |
| 2021 F/M (`m`) | /12 | /42 |
| 2021 M/J (`s`) | /11, /12, /13 | /41, /42, /43 |
| 2021 O/N (`w`) | /11, /12, /13 | /41, /42, /43 |
| 2023 F/M (`m`) | /12 | /42 |
| 2023 O/N (`w`) | /11, /12, /13 | /41, /42, /43 |

### Physics 9702 gaps (43 components)

| Year/session | Missing P1 | Missing P2 | Missing P3 |
|---|---|---|---|
| 2020 F/M (`m`) | /12 mapped in PR #65 | /22 mapped in PR #65 | /33 mapped in PR #68 |
| 2020 O/N (`w`) | /11, /12, /13 | /21, /22, /23 | /31, /33, /34, /35, /36 |
| 2021 F/M (`m`) | /12 | /22 | /33 |
| 2021 M/J (`s`) | /11, /12, /13 | /23 | /31, /32, /33, /34, /35 |
| 2021 O/N (`w`) | /11, /12, /13 | — | /31, /33, /34, /35, /36 |
| 2022 F/M (`m`) | /12 | — | — |
| 2023 F/M (`m`) | /12 | — | — |
| 2023 O/N (`w`) | /12 | — | — |

A dash means the current catalogue-to-map comparison found no missing component for that paper in that session.

## Important 2020 May/June finding: published practice papers despite cancelled exams

The repository catalogue intentionally omitted June 2020 because Cambridge cancelled the sitting. However, Cambridge subsequently published question papers and mark schemes for most June 2020 components. These should be treated as **practice-only papers from a cancelled series**, not as an exam sitting that candidates completed.

Official Cambridge announcement: https://www.cambridgeinternational.org/news/news-details/view/update-from-cambridge-international-on-may-june-2020-exams-20200323/

The official 9709/11 question paper and mark scheme were opened and checked:
- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s20_qp_11.pdf
- MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s20_ms_11.pdf

The official 9702/11 question paper and mark scheme were opened and checked:
- QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s20_qp_11.pdf
- MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s20_ms_11.pdf

The verified 9709/11 MS explicitly states that students did not sit the June 2020 paper and that the MS was published for teaching and learning. Cambridge's announcement confirms no May/June 2020 international examinations were run in any country. Before adding any 2020 M/J record, verify the exact QP/MS pair and show a visible “practice-only — exam cancelled” note in Paper Finder.

Initial 2020 M/J candidate inventory to verify component by component:
- Maths P1: /11, /12, /13.
- Maths P4: /41, /42, /43.
- Physics P1: /11, /12, /13.
- Physics P2: /21, /22, /23.
- Physics P3: /31, /32, /33, /34, /35.
These are not yet in the repository catalogue or question map. Do not count them as completed until every pair and question inventory has been verified.

## Verification rules for closing a component

A component is complete only when all of the following are true:
1. It appears in the catalogue for the correct syllabus, year, session and variant.
2. Its QP and matching MS direct PDFs are verified as the exact component.
3. Every numbered question is represented sequentially in the map, with correct question count and paper maximum marks recorded in the audit/tests.
4. Every question has valid current AS syllabus topic/chapter IDs (Physics P3 uses the practical-skill taxonomy).
5. The map source resolves to the matching QP PDF, including any justified provider override.
6. Data tests and browser tests prove the variant appears under the correct subject/paper/session filters and opens the correct direct paper.
7. A final catalogue-vs-map diff shows no unexplained missing variants or question numbers.

## Status at audit creation

- Current main-branch map baseline: 2,697 records (Physics 1,608; Maths 531; CS 558).
- The initial 67 missing components were a catalogue-to-map gap count only. The first 2020 F/M batch has merged (three mapped components), and the six 2020 O/N Maths components have merged in PR #66. The remaining count within the original catalogue comparison was 58 after PR #66; all eleven 2020 O/N Physics P1/P2/P3 components have merged in PR #67. The remaining count within the original catalogue comparison was 47 after PR #67; PR #68 now closes two further components, leaving 45 after PR #68. This does not include the additional 2020 M/J cancelled-series practice papers not yet in the catalogue.
- The 2020 M/J papers are to be added only after pair-by-pair source verification and clear practice-only labelling.
- No question-map or catalogue production changes were made by this audit.


## 2020 February/March first mapping batch — prepared on branch `as/2020-march-initial`

Three previously unmapped catalogue components now have question-level records in the proposed change:

| Subject/paper | Component | Questions | Status |
|---|---:|---:|---|
| Maths 9709 P1 | /12 | 12 | Mapped; exact QP/MS covers verified |
| Physics 9702 P1 | /12 | 40 | Mapped; exact QP/MS covers verified |
| Physics 9702 P2 | /22 | 7 | Mapped; exact QP/MS covers verified |

- New references: 59. Existing map totals on this branch: 2,756 (Physics 1,655; Maths 543; CS 558).
- Topic classifications: Exam Science question-by-question inventories; Physics historical topic labels were mapped to the current AS chapter taxonomy rather than inventing old-numbered topic IDs that do not exist in the current Workload Manager.
- Direct QP/MS checks: 9709_m20_qp_12.pdf + ms_12.pdf; 9702_m20_qp_12.pdf + ms_12.pdf; 9702_m20_qp_22.pdf + ms_22.pdf.
- Regression additions: sequential question-number assertions, valid chapter/topic ID assertions, exact QP source assertions, and browser checks for all 59 results and the direct QP links.
- Static structural validation found no duplicate question keys and no missing Workload Manager paper/chapter/topic IDs.
- Two other F/M/20 components remain deferred in this first batch: Maths 9709/42 because the direct QP could not be independently opened during source verification (the MS cover is verified); Physics 9702/33 because the matching direct MS could not be independently opened. Do not count either as mapped or verified.
- PR #65 has merged these three additions to main. The original 67 mapped-zero catalogue components are now reduced to 64; the separate 17 candidate June 2020 cancelled-series practice components remain outside the catalogue until their pairs and status label are verified.


## 2020 February/March final two gaps — PR #68 merged

- Maths 9709/42: 7 questions, 50 marks; exact QP/MS pair verified; topic tags cross-checked against question-level inventory.
- Physics 9702/33: 2 practical tasks, 40 marks; exact QP/MS pair verified; both tasks mapped using the P3 practical-skill taxonomy.
- Added 9 references and browser/data assertions. Branch static totals: 2,973 (Physics 1,809; Maths 606; CS 558), no duplicate question keys or invalid syllabus IDs.
- PR #68 merged to main as `aacdc1cba709ccf65559f50f9b3df95ceadc6910` after full regression/browser workflow passed (run #47650926240). Both components are now live in the question map.


## 2020 May/June cancelled-series AS practice set — source verification complete, mapping pending

Cambridge cancelled the May/June 2020 examination series. The exact QP/MS pairs below have been checked for the correct subject, component and May/June 2020 session. The matching mark schemes explicitly say candidates did not sit the June 2020 papers and that the files were published for teaching and learning. If these papers are added, they must carry a prominent **practice-only — exam cancelled** notice in both Paper Finder and Topical Navigator.

### Candidate components (17 pairs)

- Maths 9709 P1: /11, /12, /13 — 11 questions each.
- Maths 9709 P4 Mechanics: /41 (7 questions), /42 (6), /43 (7).
- Physics 9702 P1: /11, /12, /13 — 40 questions each.
- Physics 9702 P2: /21 (6 questions), /22 (7), /23 (7).
- Physics 9702 P3: /31, /32, /33, /34, /35 — two practical tasks each.

Total expected references/tasks: 203 (Maths 53; Physics 150). All variants in this candidate set are included; do not reduce to a single regional variant.

### Important legacy syllabus issue

The Cambridge 9702 syllabus for examination in 2019–2021 explicitly lists **Electric fields** and **Particle and nuclear physics** among AS Level topics (syllabus overview pp. 9–10). The current 2022–2027 Workload Manager AS chapter tree does not model the old syllabus in the same way. Before mapping these 2020 papers, add a separate, clearly labelled legacy AS topic taxonomy for the 2019–2021 syllabus. Do not map legacy questions to unrelated modern chapters merely to satisfy current validation.

### Status

- QP/MS pair verification: complete for all 17 candidate components.
- Question-count inventory: verified as listed above.
- Catalogue practiceOnly metadata, visible cancelled-series badge/notice, legacy AS taxonomy, question-level mappings and regression/browser tests: not yet implemented.
- No production catalogue or map changes have been made for June 2020.


## 2021 February/March AS coverage — PR #69 merged

- Maths 9709/12 P1: 11 questions; Maths 9709/42 Mechanics: 7 questions.
- Physics 9702/12 P1: 40 MCQs; 9702/22 P2: 7 questions; 9702/33 P3: 2 practical tasks.
- Total: 67 question/task references across all five catalogue-listed components.
- Added three Physics AS topic-tree entries: 9.3 Resistance and resistivity (current AS), 9.4 Electric fields and field lines (legacy AS 2019–2021), and 9.5 Uniform electric fields (legacy AS 2019–2021). The old syllabus includes electric fields in AS; the two legacy topics are explicitly labelled.
- Static branch totals: 3,040 unique references (Physics 1,858; Maths 624; CS 558); no duplicate question keys or invalid topic IDs. Full regression/browser workflow passed (run #47652106463). PR #69 merged to main as `ffb787f0b4212fb6419abc3135e38c08a16c81f6`.


PR #69 is merged. The 67 references are live in main. The initial zero-mapped component count is now 40 remaining (excluding the separate 2020 M/J cancelled-series practice set).


## 2021 May/June Maths AS coverage — PR #70 merged

- Maths 9709 P1: /11 (11 questions), /12 (12), /13 (11) — all three variants.
- Maths 9709 P4 Mechanics: /41, /42, /43 — 7 questions each, all three variants.
- Total: 55 new question references. QP/MS pairs checked; topic mappings cross-checked against question-level inventories and the actual papers.
- Main totals after merge: 3,095 (Physics 1,858; Maths 679; CS 558). Full regression/browser workflow passed (run #47652494730); PR #70 merged as `81773e7484ee395c3f88cb7629f612685be7c607`.


PR #70 is merged; the 55 2021 M/J Maths references are live in main. Next in chronological order is the complete 2021 M/J Physics P1/P2/P3 set, including all 11 catalogue-listed variants.


## 2021 May/June Physics AS coverage — PR #71 merged

- Physics P1: /11,/12,/13 — 40 MCQs each (120).
- Physics P2: /21,/22,/23 — 6 structured questions each (18).
- Physics P3: /31,/32,/33,/34,/35 — 2 practical tasks each (10).
- Total: 148 question/task references across all 11 catalogue-listed components. All QP/MS pairs checked; P1/P2 question-topic inventories cross-checked and P3 practical skill mappings checked against papers/mark schemes.
- The pre-existing /21 and /22 P2 chapter-level placeholder records were upgraded in place to topic-level mapping; no duplicate references were added.
- Static branch totals: 3,231 (Physics 1,994; Maths 679; CS 558), no duplicate keys or invalid topic IDs. Workload Manager totals 92 topic entries (Physics49, Maths13, CS30). PR #71 merged as `e62bb5cd52816ce4245bdcdf95dd951a0e52c9bb`; branch regression passed (run #47653286981), and post-merge regression passed (run #47653391848). Pages deploy run #47653390668 was cancelled; verify a later deployment before claiming live.


PR #71 is merged. The 2021 M/J Physics set is complete across all 11 catalogue-listed variants. The original zero-mapped component gap count is now 23 (excluding the separate cancelled 2020 M/J practice set).


## 2021 October/November AS coverage — PR #72 merged

- Maths 9709 P1: /11 (10 questions), /12 (12), /13 (10) — 32 total.
- Maths 9709 P4 Mechanics: /41 (7), /42 (7), /43 (6) — 20 total.
- Physics 9702 P1: /11,/12,/13 — 40 MCQs each (120).
- Physics 9702 P2: /21 (6), /22 (7), /23 (6). The /22 Q2 electric-field question was missing and is now added; this closes the 7-question sequence.
- Physics 9702 P3: /31,/33,/34,/35,/36 — two tasks each (10). /36 was already in the catalogue manifest but its component label was missing; the Paper Finder label is fixed.
- 183 new references (Maths 52; Physics 131). The full 2021 O/N scoped set has 201 references including 18 pre-existing Physics P2 entries.
- Exact QP/MS pairs checked for all 15 scoped components. Static totals: 3,414 (Physics 2,125; Maths 731; CS 558), no duplicate keys or invalid syllabus IDs. PR #72 merged as f75458851dabb8d578cacf8c0800832d940fcd72 after full CI passed (run #47655393986). Post-merge regression/Pages runs pending.


## PR #72 merge confirmation

- PR #72 merged to main as f75458851dabb8d578cacf8c0800832d940fcd72.
- Full branch regression/browser workflow passed (run #47655393986).
- Post-merge main regression and Pages deployment were in progress at checkpoint; verify before marking the production site live.


## 2022 February/March AS coverage — PR #73 merged

- Maths P1 /12 (11 questions) and P4 /42 (7 questions) were already mapped.
- Physics P2 /22 (7 structured questions) and P3 /33 (2 practical tasks) were already mapped.
- Physics P1 /12 was the only missing scoped component; added all 40 MCQs with chapter-level tags verified against the per-question inventory.
- The full F/M 2022 Physics archive lists /12, /22, /33, /42 and /52. /42 and /52 are A2 and deliberately excluded; /12,/22,/33 are the AS set. No additional P1 variants are listed for this session.
- Added 40 references. Static totals: 3,454 (Physics 2,165; Maths 731; CS 558), no duplicate question keys or invalid Physics chapter IDs. PR #73 merged as 9c3be156fe65553f02a3cfbb75524dfd0432e898 after full regression/browser CI passed (run #47655943531).


## PR #73 merge confirmation

- PR #73 merged to main as 9c3be156fe65553f02a3cfbb75524dfd0432e898.
- Full branch regression/browser workflow passed (run #47655943531).
- Post-merge main regression and Pages deployment are running; verify before marking the production site live.


## 2023 October/November AS coverage — PR pending

- Maths 9709 P1: /11, /12, /13 — 11 questions each, 33 total.
- Maths 9709 P4 Mechanics: /41, /42, /43 — 7 questions each, 21 total.
- Physics 9702 P1: /12 — 40 MCQs.
- Total 94 new references. All variants in the current catalogue for the scoped AS papers are included.
- Exact QP/MS component and session identities were checked. QP URLs stored in the map are direct PDFs. Topic-level Maths assignments use the question-by-question topic inventories and paper question text; Physics uses the AS chapter tree.
- Special mark-scheme note: 9709/43/O/N/23 states all candidates were awarded full marks for Q1 and Q2(a) due to a series-specific issue. This does not alter the paper's question numbering or topical mapping.
- Branch static totals: 3,548 (Physics 2,205; Maths 785; CS 558), no duplicate keys, all 94 new references use valid Workload Manager IDs.
- Data tests cover 11/7/40 question counts, sequential numbering, topic/chapter assignments, and exact QP URLs. Browser tests verify all components and direct links in the session-filtered results. CI/PR pending; do not count as live until merged.


## PR #74 merge confirmation — 2023 October/November AS

- PR #74 merged to main as `7eaad88d3c9e6eded52a5b67a48a2f4eac9e6014` after the full regression/browser workflow passed (run #47657934667).
- The 94 new references are live in main: Maths 54, Physics 40. Main map totals: 3,548 (Physics 2,205; Maths 785; CS 558).
- 2023 O/N scoped catalogue components now have full question coverage: Maths P1 /11,/12,/13; Mechanics /41,/42,/43; Physics P1 /11,/12,/13. Physics /11 and /13 were pre-existing and /12 was the missing component added here.
- Post-merge main regression run #47659888165 passed. Pages deployment #47659887415 was cancelled; production is not verified live.
- Remaining 2023 official-series zero-mapped components identified: 9709/12 P1 F/M/23 (11), 9709/42 Mechanics F/M/23 (7), 9702/12 P1 F/M/23 (40). The session key `m` is February/March, not May/June.


## 2023 February/March AS three-gap batch — PR pending

- 9709/12 P1: all 11 questions, 75 marks.
- 9709/42 Mechanics: all 7 questions, 50 marks.
- 9702/12 Physics P1: all 40 MCQs, 40 marks.
- Exact QP/MS pairs checked; Maths topics mapped question-by-question, Mechanics questions tagged to all applicable subtopics, Physics MCQs mapped to AS chapters.
- 58 references added. Static branch totals: 3,606 (Physics 2,245; Maths 803; CS 558), no duplicate keys, no invalid IDs in new records.
- Data and browser acceptance added. PR/CI/merge pending; not live until merged.


## PR #75 merge confirmation — 2023 February/March AS

- PR #75 merged to main as `555f4f6cd6db2edc8ff4b8013f7b99bafddbb2ec` after full regression/browser CI passed (run #47658363745).
- The 58 new references are live in main: Maths 18, Physics 40. Main totals: 3,606 (Physics 2,245; Maths 803; CS 558).
- This closes the three zero-mapped 2023 F/M components identified in the catalogue audit.
- Post-merge regression #47658507908 and Pages deployment #47658507031 were running; verify before claiming production site is updated.
- Next action is a full 2020–2026 AS coverage audit against every available catalogue component, including partial mapping checks.


## 2020–2026 catalogue-wide AS structural coverage audit — PR pending

- Scope: every catalogue-listed Maths P1/P4 and Physics P1/P2/P3 component from 2020 through 2026. Total 252 components: Maths 90, Physics 162.
- 0/252 components are unmapped. Total mapped questions: 3,048 (Maths 803; Physics 2,245).
- No duplicate question numbers and no internal numbering gaps: every component's map starts at Q1 and has a continuous sequence through its current highest mapped question.
- Observed count distributions: Maths components 5–12; Physics P1 40 each, P2 5–8, P3 2 each. These are mapped counts, not a substitute for checking each QP's independently verified final question number.
- PR #76 merged to main as `9d321310504df500ee380b00c933b01a987e4a97` after full regression/browser CI passed (run #47658764626). The new regression guard ensures future changes cannot leave any of the 252 scoped catalogue components with zero mapped questions, duplicate question numbers or internal numbering gaps.
- Follow-up still required: independently verify the expected final question number for each of the 252 QPs. The structural audit alone cannot prove that no trailing question is missing.
- 2020 M/J cancelled-series practice papers remain excluded from official-sitting totals; 2026 O/N remains pending publication.


## PR #76 merge confirmation — catalogue-wide AS structural guard

- PR #76 merged as `9d321310504df500ee380b00c933b01a987e4a97` after full CI passed (run #47658764626).
- All 252 catalogue-listed AS components from 2020–2026 now have map references. Current AS map total remains 3,048 (Maths 803, Physics 2,245).
- The merged test guards against zero-mapped components, duplicate question numbers and internal Q-number gaps.
- A separate expected-final-question audit is still required to prove that every mapped component reaches the final question in its actual QP. Do not call this full per-question completeness yet.


## 2022 per-component source-count reconciliation

- New audit: `question-vault/2022-as-maths-physics-audit.md`.
- All 39 catalogue-listed 2022 AS components are reconciled: Maths 124 refs (14 components), Physics 349 refs (25 components), 473 total.
- Session totals: F/M 67, M/J 204, O/N 202. Per-component mapped counts and exact catalogue QP/MS links are listed in the audit.
- The batch PRs (#55–#58 and #73) assert the exact expected counts and sequential numbering for their covered components.


## Latest validation update

- PR #77 adds full count assertions for 2021 O/N Physics P2 /21 (6), /22 (7), /23 (6); it merged and CI passed.
- Post-merge main regression #47659888165 passed; Pages deployment #47659887415 was cancelled.
- The 2020 M/J cancelled practice-only set remains outside the official 252-component scope; 2026 O/N is awaiting publication.


## 2023 Physics P2 source-endpoint correction — 6 December 2026

- A source-level review of all seven 2023 Physics P2 variants found that M/J /21 and /22 both end at Q8, although the map and previous component assertions stopped at Q7.
- Added the two missing Q8 mappings and exact count assertions. The other five variants' final question numbers match their mapped endpoints.
- Current AS total is 3,050 references (Maths 803; Physics 2,247) across the same 252 components. See `question-vault/2023-physics-p2-final-question-source-audit.md` and the refreshed component matrix.
- The wider expected-final-question audit remains open for the other components. A continuous Q1..Qn sequence cannot establish that n is the source paper's last question.
