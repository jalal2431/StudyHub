# Useful Tools — project progress and handover

Repository: jalal2431/StudyHub  
Live site: https://jalal2431.github.io/StudyHub/  
Useful Tools: https://jalal2431.github.io/StudyHub/useful-tools/  
Primary branch: main  
Last updated: 6 December 2026

This is the durable project ledger. Update it after every meaningful work session and every published milestone. Read it before resuming this work after a context change.

## Product direction

Create a top-level section named Useful Tools. Every tool has its own page and visual identity, while sharing StudyHub navigation and a common design foundation.

Build directly in the existing repository and publish incrementally to main. Do not develop all tools separately and merge everything at the end. Complete, test and publish each functional milestone before beginning the next.

## Agreed order

1. Grade & Component Calculator — first functional tool.
2. Workload Manager + integrated Mistake Bank — second functional tool.
3. Topical Past Paper Navigator — third functional tool.
4. Study Timer — final functional tool.

The proposed Practical Video Companion is dropped.

## Requirements

### Shared Useful Tools area
- Top-level navigation entry and a dedicated landing page.
- A separate route/page for every tool.
- Common design language, but each area has its own visual identity.
- Incomplete tools must be clearly marked as design previews, not working features.

### 1. Grade & Component Calculator
- Cambridge Mathematics 9709, Physics 9702 and Computer Science 9618.
- Valid component combinations for each syllabus route and exam series.
- Correct Cambridge component weighting factors.
- Published Cambridge thresholds for the selected exam series, with source and series shown.
- Distinguish raw marks, weighted totals, grade and PUM where applicable.
- AS and full A-level routes where official data exists.
- Target-grade mode to calculate required marks in remaining components.
- Future/unpublished thresholds clearly labelled estimates, never official results.
- Visual: colourful, cute/aesthetic calculator, fun but readable, subtle effects and grade feedback.

### 2. Workload Manager + Mistake Bank
- Select subject and paper, then expand full hierarchy: chapters → subtopics/individual syllabus objectives.
- Do not limit the list to broad chapter names. Expand all eight Maths P1 chapters into individual objectives and use similar depth for Physics and both CS papers.
- Follow the relevant Cambridge syllabus version; distinguish AS and A-level scope.
- Each topic has four independent checks:
  1. Syllabus coverage / learned.
  2. Revision.
  3. Topical questions — first attempt.
  4. Topical questions — second attempt.
- Show separate percentages and a transparent overall percentage.
- Aggregate topic → chapter → paper → subject with a documented method that reflects individual objectives, not only broad chapter counts.
- Colour-code states with text labels as well as colours.
- Integrated Mistake Bank linked to originating topic:
  - Silly/careless mistake.
  - Real/understanding mistake (question or concept not understood).
  - Record question reference, what went wrong, correct approach and retest status.
  - Workflow: New → Reviewed → Successfully retested.
  - Recurring understanding gaps highlight the topic for revision.
- Print/export the complete hierarchy. Do not truncate it to one page; allow two or more A4 pages with clean breaks, checkboxes, progress and optional notes.
- Plan safe account persistence/sync and local fallback; do not casually alter existing Supabase tables or RLS.

### 3. Topical Past Paper Navigator
- Navigate subject → paper → chapter → topic → question reference.
- Show year/session/component/question number and verified direct QP/MS PDFs.
- Build progressively by subject; verify each mapping against actual papers.
- Do not invent references/URLs or reproduce Cambridge question text.
- Link topical completion to Workload Manager and mistakes to Mistake Bank.

### 4. Study Timer
- Build last.
- Large centered timer.
- Custom practice duration, stopwatch and past-paper presets based on verified durations.
- Cozy and cool backgrounds.
- Start/pause/resume/reset, optional finish notification; session history only if core timer is stable.

## Boundaries
- Preserve current Maths, Physics and CS learning content and progress.
- No broad Supabase schema/RLS changes without separate design and review.
- Respect Cambridge syllabus versions and transitions.
- Do not reproduce copyrighted papers or mark schemes; use metadata and verified links.
- Validate desktop/mobile, accessibility, calculations, persistence, print layout, direct-route refresh.
- Never claim a live visual/PDF test unless it actually happened.

## Progress ledger

### Milestone 0 — research and specification
Status: Complete (5 Dec 2026).
- Feature order and requirements agreed.
- Practical Video Companion removed.
- Owner requested durable progress/handover notes to avoid context loss.

### Milestone 1 — Useful Tools interface and design foundation
Status: Initial implementation committed; static route checks passed; visual browser verification pending.
- Foundation commit: 8028811d305287da10cbdc95b0d66ade4ef81f48.
- Static checks: five HTML pages have balanced tag nesting; all internal links resolve to repository paths; shared CSS braces balance; root nav entries are present; subject switcher link is present and the switcher is loaded on Maths, Physics and CS entry pages.
- Live visual browser verification was not performed. Do not mark deployment/visual QA complete without a successful live check.
- Added /useful-tools/ landing page.
- Added individual design-area routes:
  - /useful-tools/grade-calculator/
  - /useful-tools/workload-manager/
  - /useful-tools/topical-navigator/
  - /useful-tools/study-timer/
- Added shared useful-tools/tools.css.
- Added Useful Tools navigation to root pages and the subject switcher.
- Added this ledger.
- All tool subpages are design previews only. No grade calculation, syllabus tracking, mistake persistence, topical index or timer interaction is active yet.

### Milestone 2 — Grade & Component Calculator
Status: Functional release complete; three published series; 18/18 regression tests pass. Live visual verification remains pending.
- Source set: official Cambridge June 2026, November 2025 and June 2025 grade-threshold PDFs for Mathematics 9709, Physics 9702 and Computer Science 9618; official component-weighting and conversion guidance.
- Imported route counts by series (Mathematics / Physics / Computer Science): June 2026 20 / 14 / 6; November 2025 20 / 11 / 6; June 2025 18 / 13 / 6. Total: 114 supported route combinations. The catalogue is selected, not exhaustive of every Cambridge entry option.
- Physics practical components use the published 0.75 factor (40 raw marks become 30 weighted marks); other components use the listed factor in the data model.
- Calculation engine validates whole-number raw marks, applies exact component weighting, totals syllabus marks and applies the .5-up final-total rule before comparing with the threshold for the selected combination.
- UI supports subject, published exam-series selector, AS/linear full A-level selector, exact component-combination selection, raw mark entry, live threshold display, grade calculation, target-grade planning and a direct link to the selected subject/series threshold PDF.
- Target planner uses unrounded partial weighted marks until all components are considered; evenly spread suggestions are clearly illustrative and are not unique per-paper requirements.
- PUM is not generated; Cambridge reports it separately and it cannot be derived from raw marks or threshold tables.
- Staged AS carry-forward A-level routes are not included. Only combinations present in the source catalogue are selectable.
- Initial single-series commit: 070e3631de9ffcc4ac19d464ecc27171d8dcd6b5. Multi-series commit: a17aad6c631edf97dbd28bd9c6c5ad32428226. Subsequent result label/test fixes: a1fd353a82f5c80984c6d89f7d6c0463709c24c5 and dddfb2c3aaafc8e366b8d8c7e5fc5735d2f4df5e. June 2025 series commit: 40e692821ba7074416ed3f36604ff594a6bee4b4.
- GitHub Actions run 47541801182 completed successfully: 18/18 regression tests passed; Node syntax checks for engine.js and app.js passed.
- Direct live Pages inspection was not available through current web retrieval; no visual browser test is claimed.

### Milestone 3 — Workload Manager + Mistake Bank
Status: Not started.
Next: gather/version official syllabus hierarchies for 9709, 9702 and 9618; create stable topic IDs; define percentage aggregation; design additive safe persistence; implement topic checks, mistake/retest workflow and complete print layout.

### Milestone 4 — Topical Past Paper Navigator
Status: Not started.
Next: define source/verification process; build auditable question/topic catalogue; add topic filters and verified QP/MS links; connect progress and mistakes.

### Milestone 5 — Study Timer
Status: Not started.
Next: implement/test a monotonic timer state machine; add custom countdown, stopwatch and verified paper presets; add themes and notifications; test background/resume behaviour.

## Session update protocol
1. Read this file before changes.
2. Update last-updated date, milestone status, completed work, test results, commit SHA and known limitations.
3. Publish completed milestones directly to main only after checks.
4. Check Actions/Pages deployment and distinguish commit, deployment and actual browser verification.
5. Never leave the next session dependent on chat memory alone.


## Session update — 6 December 2026

Status: implementation staged on `feature/tools-navigation-physics-question-type`; not merged or deployed.

- Home-page cleanup: remove the Past Papers item from the primary Home/About/Resources/Useful Tools navigation and remove the large Past Paper Finder promotional panel below the three subject cards.
- Useful Tools landing page: add Past Paper Finder as a normal tool card, linking to the existing `/past-papers/` route. Remove Past Papers from the Useful Tools top navigation so the collection is the discovery point.
- Topical Navigator: add a Physics-only Question Type selector on the combined AS theory route. `All` retains both Paper 1 and Paper 2; `MCQ` filters to Paper 1 component codes (11–14); `Structured` filters to Paper 2 component codes (21–24). The selector is hidden for other subjects and Physics practicals. It filters both verified question matches and the full-paper archive without changing the underlying combined paper route.
- Added browser regression checks for the new selector, its three modes, and visibility outside Physics.
- Pending: run the full useful-tools regression workflow and inspect the diff before asking for approval to merge. Live visual browser verification is not claimed.


## Follow-up fix — 6 December 2026

PR #32 was merged to `main` (merge commit `6fcf8f18706b75aca51cdfd11c4c7c036242c783`). The first Playwright run then exposed a pre-existing CSS interaction: `.tn-field { display:flex }` overrode the browser's default `[hidden]` rendering, so hidden topic/question-type fields remained visible. A fix branch adds an explicit `.tn-field[hidden]{display:none}` rule and removes temporary diagnostic output from the browser test. Validate the fix before publishing it; no further merge is authorized without explicit approval.


Validation update — PR #33 fix branch (`fix/topical-filter-hidden-state`):
- Added `.tn-field[hidden]{display:none}` so fields marked hidden are actually removed from layout despite the generic flex styling.
- Updated Playwright tests to reflect the single-level Maths P1 selector and to select the exact Physics Paper 1 question card. These exposed test assumptions that had been masked by the hidden-state CSS issue.
- Useful Tools regression workflow run `47563177816` completed successfully, including the Topical Navigator browser acceptance suite; the browser suite verifies MCQ-only, structured-only, all-types, full-paper archive filtering, and correct hide/show behavior.
- PR #33 is open for review and is not merged. Do not merge without the user's explicit approval.


## UX correction — Physics paper selector, 6 December 2026

User feedback identified that a separate Physics Question Type selector was redundant and confusing. The Physics route is now represented directly in the Paper dropdown:
- Paper 1 · Multiple Choice (MCQ), components 11–14.
- Paper 2 · AS Structured Questions, components 21–24.
- Paper 3 · Advanced Practical Skills, practical components.
Papers 1 and 2 share the existing AS theory syllabus tree and Workload Manager route, but question matches and full-paper archive are independently filtered by the selected paper. Results context labels use the selected paper, so Paper 1 never displays the combined “Papers 1 & 2 · AS Theory” label. The standalone Question Type control and state have been removed. Maths and Computer Science paper routes remain unchanged.

Validation required: browser tests for all three Physics paper choices, paper-specific result references, archive components, accurate result headings, and absence of a redundant control. Question-bank expansion remains explicitly on hold pending user approval.


Validation result — 6 December 2026:
- Latest Topical Navigator Playwright suite passed on code commit `36c600c66874aedc410d79ccc4175b5f808c3fef` (workflow run `47563958568`). It checks direct Physics Paper 1/2/3 selection, paper-specific verified question matches and full-paper archive, exact matching PDF URLs, correct results context labels, the shared AS syllabus routing for P1/P2, and that no Question Type control exists.
- Full Useful Tools regression workflow completed successfully. Maths and Computer Science paper selection tests also passed; Workload Manager and Study Timer browser suites passed.
- Paper 1 question mappings are retained where they exist; Paper 3 does not display fabricated question-level matches. The question-bank expansion is not started and remains pending user confirmation.


## Question Vault expansion checkpoint — 6 December 2026

Active work is on draft PR #34, branch `vault/2025-yearly-expansion` (base `main`): https://github.com/jalal2431/StudyHub/pull/34. Do not merge or deploy without explicit user approval.

### Scope and sequencing
- User approved a year-by-year Question Vault expansion: complete 2025 across Maths P1/P4, Physics P1/P2/P3 and Computer Science P1/P2 before starting 2024.
- Within each year, reconcile every session, component and variant; record missing/unavailable variants explicitly.
- A question mapping is only "verified" after the exact printed QP and matching MS are checked, question numbering is confirmed, and topic classification is traceable. Catalogue URL-shape tests alone do not establish PDF validity.
- Keep the question map separate from the paper catalogue. Physics P3 needs practical-skill tags, not forced theory-topic mappings.

### Completed on PR #34
- Added `question-vault/2025-audit.md` with the initial component inventory, evidence rules, endpoint spot-checks, baseline gaps and per-year checklist.
- Added 31 new Maths P1 question references for May/June 2025:
  - 9709/11: Q1–Q10 (10)
  - 9709/13: Q1–Q11 (11)
  - 9709/15: Q1–Q10 (10)
- For those three components, matching QP/MS PDFs were opened and printed covers checked. Topic classifications are recorded in the audit.
- Existing 9709/12 mappings were retained; they have not yet been independently re-audited as part of this expansion.
- Map tests now assert the exact question-number sets and source QP URLs for the three new variants.
- The overall default Maths P1 browser expectation was updated from 53 to 84 mapped results, and that assertion passed in workflow run 47565892078.

### Latest validation state
- Workflow run 47565892078 failed later in `topical-browser-tests.js`, not in the new question-map assertions. The failing stale assertion expects only 11 Maths M/J/25 P1 results; with /11, /12, /13 and /15 present, the correct aggregate should be 42 (10 + 11 + existing /12 mapping + 10). Update the browser test to assert all four component codes and 42 total, then rerun the full workflow.
- Other browser checks preceding that assertion passed, including Physics P1/P2/P3 routing, archive filtering, exact QP opening and no fabricated Paper 3 question matches.
- The most recent branch commit at this checkpoint is `098f495daa31f9717bd9a995adf9ee689f050239`; it changed the default Maths P1 result expectation. The current follow-up must fix the second stale M/J count assertion before continuing paper expansion.

### Immediate next actions (resume here)
1. Fix the stale M/J Maths P1 browser assertions around lines 102–106 of `useful-tools/topical-navigator/topical-browser-tests.js`: M/J total 42; assert that /11, /12, /13 and /15 are represented; after selecting M/J, assert the /12 reference and 42 total. Keep the October/November /12-only assertion at 10 if still accurate.
2. Push the fix and wait for the full Useful Tools workflow to finish. Inspect logs for any subsequent stale assertions; update tests only when the new expected behaviour is grounded in the actual data.
3. Continue Maths P1 audit with February/March 9709/12 and October/November 9709/11, /12, /13, /15. Verify each exact QP/MS and map all printed questions, checking the retained /12 mapping rather than blindly duplicating it.
4. Then complete Maths P4 for all 2025 sessions/components; continue Physics P1/P2/P3 and CS P1/P2.
5. Update this file and `question-vault/2025-audit.md` after each meaningful verified batch, recording commit SHA, sources, tested endpoints, question counts, unresolved issues and the exact next component.

### Useful verified discovery references for the next Maths P1 batch
- February/March 2025 component inventory lists 9709/12: https://www.grademax.org/past-papers/cambridge-a-level-mathematics/2025/feb-mar
- February/March 9709/12 QP/MS identity and 11-question count: https://educateachange.com/past-papers/paper/57175/mathematics-9709-2025-february-march-question-paper-12/
- October/November 2025 P1 variants 11, 12, 13 and 15 with QP/MS pairs: https://www.papermunch.org/cambridge/a-level/mathematics-9709/oct-nov-2025/
- October/November P1 inventory independently corroborated: https://cambridgepapers.net/cambridge-as-a-level-mathematics-9709-pure-mathematics-1-past-papers
- These are discovery references only. Open the exact PDFs and inspect covers/questions before adding mappings.

### Session handover rule
Always read this checkpoint and the 2025 audit before resuming. Do not repeat completed 9709/11, /13 or /15 M/J/25 mapping work. Resume at the stale browser assertion fix, then proceed to 9709/12 F/M/25.


## Question Vault checkpoint — 6 December 2026 (supersedes prior resume point)

Current PR: #34, draft, branch `vault/2025-yearly-expansion`, base `main`: https://github.com/jalal2431/StudyHub/pull/34. Keep it unmerged and undeployed pending user approval.

### What is now complete
- 9709/11 M/J/25: 10/10 question mappings added, exact QP/MS covers checked.
- 9709/13 M/J/25: 11/11 mappings added, exact QP/MS covers checked.
- 9709/15 M/J/25: 10/10 mappings added, exact QP/MS covers checked.
- 9709/12 F/M/25: the repository already had an 11-question mapping. Re-audited it against the exact printed QP and matching MS, corrected Q1 from coordinate geometry to quadratics, corrected Q10 to include differentiation as well as integration, and replaced the generic source link with the exact direct QP PDF URL. Do not add another block for this component.
- 9709/11 O/N/25: 11/11 mappings added from the exact QP; matching MS and covers checked.
- Audit file records the paper identity, exact QP/MS URLs and topic classification for the new/re-audited papers.
- M/J 2025 Maths P1 now has 42 mapped questions across variants 11, 12, 13 and 15. O/N 2025 Maths P1 currently has 21 mapped questions across variants 11 and 12 (the /12 map is pre-existing and not yet re-audited). F/M 2025 /12 has 11 mapped questions.

### Duplicate prevention / validation correction
- An intermediate commit accidentally appended a duplicate F/M /12 map; the workflow correctly failed on the duplicate-key assertion. That duplicate block was removed. The pre-existing F/M /12 block was edited in place instead.
- Current expected topical map totals after the deduplication: 363 records overall (Physics 217, Maths 109, CS 37).
- Default Maths P1 browser result expectation is 95 across currently mapped sessions/years. M/J 2025 is 42; O/N 2025 is 21.
- Browser test expectations were updated for those counts and exact variant presence. The map tests assert the exact 11-question sets and source URLs for F/M /12 and O/N /11.
- Latest branch HEAD at this checkpoint: `4f2a513172079f52538048d04d048e7d219d39e3`. Workflow run `47566360263` was in progress on the preceding map commit `c95f9d95096ed98ae4864b4752d26c4cac421ee9`; the latest commits may have newer pending/cancelled runs. Check Actions by branch HEAD before declaring validation passed.

### Exact next actions
1. Check the latest Actions run for branch HEAD `4f2a513172079f52538048d04d048e7d219d39e3`. If the run on `c95f9d95096ed98ae4864b4752d26c4cac421ee9` completed, inspect its logs; it may predate the last test expectation updates. Do not claim a clean run until the latest HEAD passes.
2. Re-audit existing 9709/12 M/J/25 and 9709/12 O/N/25 maps against their exact printed QPs/MSs. Do not duplicate them. Confirm question counts, fix incorrect topic IDs and replace non-direct source links with exact QP URLs if needed.
3. Map 9709/13 and 9709/15 O/N/25 (each exact QP/MS pair, every printed question) and update exact tests. Then complete Maths P4 2025 before moving to Physics and CS.
4. Continue the 2025 inventory, link checks and component coverage as documented in `question-vault/2025-audit.md`.
5. Update this file and the audit after each verified batch. At each checkpoint record exact branch HEAD, tests and exact next component. Never redo 9709/11, /13, /15 M/J/25 or /11 O/N/25 mapping work.

### Evidence URLs for current completed batch
- 9709/12 F/M/25 QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_qp_12.pdf
- 9709/12 F/M/25 MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m25_ms_12.pdf
- 9709/11 O/N/25 QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_qp_11.pdf
- 9709/11 O/N/25 MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w25_ms_11.pdf


## Question Vault checkpoint — 6 December 2026 (latest handover)

Current work remains in draft PR #34 on `vault/2025-yearly-expansion`: https://github.com/jalal2431/StudyHub/pull/34. It is not merged or deployed. User explicitly asked that this file be kept current so a fresh context can resume without repeating completed work.

### Verified Maths P1 2025 coverage so far
- May/June:
  - 9709/11: 10/10 questions newly mapped.
  - 9709/12: 11/11 existing questions re-audited; exact source URL replaced with direct QP PDF.
  - 9709/13: 11/11 questions newly mapped.
  - 9709/15: 10/10 questions newly mapped.
  - Aggregate: 42 mapped questions across all four listed variants.
- February/March:
  - 9709/12: 11/11 existing questions re-audited; corrected Q1 topic from coordinate geometry to quadratics and Q10 to include differentiation plus integration; exact source URL replaced with direct QP PDF. Do not add a duplicate mapping block.
- October/November:
  - 9709/11: 11/11 questions newly mapped.
  - 9709/12: 10/10 existing questions re-audited; exact source URL replaced with direct QP PDF.
  - 9709/13: 11/11 questions newly mapped.
  - Aggregate: 32 mapped questions across variants 11, 12 and 13.
  - 9709/15 remains the next outstanding Maths P1 component.

### Exact PDF evidence
For all newly mapped or re-audited Maths P1 components listed above, the exact QP and matching MS PDFs were opened; both covers confirmed the matching 9709 component and exam session. The printed QP question counts were checked. The audit document records exact QP/MS links and topic classifications:
- `question-vault/2025-audit.md`
- Exact paper links are recorded there for /11, /12, /13, /15 M/J; /12 F/M; /11, /12, /13 O/N.
- Never treat an external index or generated catalogue URL as proof that an exact PDF was opened.

### Current code and regression totals
- Current expected question-map total: 374 (Physics 217, Maths 120, CS 37).
- Default Maths P1 browser expected result count: 106 across mapped sessions/years.
- M/J 2025 Maths P1 browser result count: 42.
- O/N 2025 Maths P1 browser result count: 32 across /11, /12 and /13.
- Exact map tests exist for the newly mapped/re-audited variants: F/M /12, M/J /11, /12, /13, /15, O/N /11, /12, /13. These assert complete question-number sequences and direct QP source URLs.
- Latest branch HEAD at this checkpoint: `db96d14c2600707335a2ae0a4bb8f11692d42476`.
- Workflow run `47566542113` is currently in progress on code commit `72580b0bbf9210b0bad406006a69dc4fd71fc84e`, immediately before the latest audit-doc-only commit. Wait for its result and inspect logs. If a new workflow run is not triggered for the doc-only commit, the code validation still applies to the same code files; do not overstate the exact tested HEAD.

### Immediate resume point
1. Finish checking run `47566542113` and fix any remaining test failures before adding further map records.
2. Complete 9709/15 O/N/25: open exact QP and matching MS, check covers and all printed questions, add topic-level records, exact map assertions, and update browser counts. This should bring O/N Maths P1 to 43 results and default Maths P1 to 117.
3. Then complete Maths P4 / Mechanics 1 for F/M, M/J and O/N 2025, all inventory variants. After that continue Physics P1/P2/P3 and CS P1/P2.
4. Keep 2025 as the active year until all subjects/components/sessions/variants and endpoint checks are reconciled. Do not begin 2024 yet.
5. Update this file and the audit after each meaningful verified batch. Include the new commit SHA, current map counts, latest workflow status, and exact next paper.

### Important deduplication guard
- F/M /12 and M/J /12 and O/N /12 were already present before this expansion. Their existing records have been audited and corrected in place; do not append new blocks for them.
- A duplicate F/M /12 block was briefly introduced and then removed after the duplicate-map test caught it. The current map has one record per question key.
- Do not repeat the completed /11, /13 or /15 M/J mappings, or /11 O/N and /13 O/N mappings.


## Question Vault checkpoint — 6 December 2026 (Maths P1 2025 complete)

Current PR #34 remains a draft on `vault/2025-yearly-expansion`: https://github.com/jalal2431/StudyHub/pull/34. No merge or deployment.

### Maths P1 2025 — completed coverage
All listed variants for Maths P1 in the 2025 audit inventory now have a question-level mapping:
- F/M 2025: 9709/12 — 11 questions, existing map re-audited and corrected in place.
- M/J 2025: 9709/11 — 10; 9709/12 — 11, existing map re-audited; 9709/13 — 11; 9709/15 — 10.
- O/N 2025: 9709/11 — 11; 9709/12 — 10, existing map re-audited; 9709/13 — 11; 9709/15 — 11.
- Every listed QP and matching MS cover checked. Exact direct QP links and topic assignments are in `question-vault/2025-audit.md`.
- No duplicate question records; pre-existing /12 maps were edited in place rather than duplicated.

### Current code/test totals
- Question map: 385 records total — Physics 217, Maths 131, CS 37.
- Default Maths P1 browser result count expected: 117.
- M/J 2025 Maths P1: 42 mapped questions.
- O/N 2025 Maths P1: 43 mapped questions across /11, /12, /13, /15.
- Exact question-sequence/source URL assertions now cover the completed 2025 Maths P1 components.
- Latest branch HEAD: `b30b7b141dc6600c334cfb625962e7213cb7171f` (latest code commit is `57b0aa5ff5d2592d287dd9c1366af581f135d001`; audit doc update followed).
- Latest workflow run `47566654975` is pending for code commit `57b0aa5ff5d2592d287dd9c1366af581f135d001`. Earlier runs were cancelled by subsequent commits; do not call them failures. Check the latest run before declaring success.

### Exact resume point — next stage
1. Wait for workflow run `47566654975`; inspect the full browser tests and fix any failures before continuing.
2. Start Maths P4 / Mechanics 1 for 2025. Audit February/March, May/June, October/November variants from the component inventory in `question-vault/2025-audit.md`. For each, verify exact QP/MS covers, question counts and topic assignments; check whether existing maps need correction before adding.
3. After Maths P4, complete Physics P1, P2 and P3 (P3 uses practical-skill tags), then Computer Science P1/P2.
4. Do not start 2024 until all 2025 sessions/components/variants have been reconciled.
5. Update this file and the audit after each batch. Never redo the completed Maths P1 mappings above.

### Maths P1 mapping record details
- /11, /13, /15 M/J and /11, /13, /15 O/N are new map blocks; exact question numbers and topics were read from each printed QP.
- /12 F/M was pre-existing. The old mapping had Q1 incorrectly assigned to coordinate geometry and Q10 missing differentiation; both were corrected. Its source now points to the exact QP PDF.
- /12 M/J and /12 O/N were pre-existing. Their 11- and 10-question maps were checked against the printed QPs and matching MS covers; exact direct QP source URLs replaced the generic paperstreak links.
- The temporary duplicate /12 F/M block introduced during work was removed; the duplicate-key regression passed in the subsequent map validation.


## Question Vault checkpoint — 6 December 2026 (Maths P4 started)

Current work remains in draft PR #34, branch `vault/2025-yearly-expansion`; do not merge or deploy.

### Maths P4 / Mechanics 2025 — completed first batch
- 9709/42 F/M/25: all 7 questions mapped after opening exact QP and matching MS; both covers confirm the February/March 2025 component.
- 9709/42 M/J/25: all 7 existing questions re-audited after opening exact QP and matching MS; both covers confirm the May/June 2025 component. Updated Q2 to include both momentum and energy/work/power, and replaced generic source with exact direct QP URL.
- Mechanics topic IDs from the syllabus:
  - 4.1 Forces and equilibrium
  - 4.2 Kinematics of motion in a straight line
  - 4.3 Momentum
  - 4.4 Newton's laws of motion
  - 4.5 Energy, work and power
- Exact component evidence and topic classifications are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 392 records total — Physics 217, Maths 138, CS 37.
- Maths P1 2025 is fully mapped for all listed variants (see prior checkpoint).
- Maths P4 now has question-level mappings for 9709/42 F/M and M/J 2025; all other 2025 variants remain to be audited/mapped.
- Exact map tests assert 7 question numbers and direct QP source for both /42 variants. Browser test now switches the Mechanics selector to F/M/25 and checks the 7 results.
- Latest branch HEAD: `a76da7d5408bfa929cd96bdba6ff36ece08665cb`; latest code commit: `85a3b65e7dfc785b1be5991b0767659bd93c3d33`.
- Workflow run `47566779117` is in progress for code commit `85a3b65e7dfc785b1be5991b0767659bd93c3d33`; subsequent audit-only commit does not alter tested code. Inspect the run before declaring validation passed.

### Exact next actions
1. Check run `47566779117` and inspect the Topical Navigator browser tests. Fix any failure before adding more Mechanics mappings.
2. Continue Maths P4: M/J variants 9709/41, /43, /45; O/N variants /41, /42, /43, /45. The current inventory is in `question-vault/2025-audit.md`.
3. For every variant, open exact QP and matching MS, verify printed component/session, count all numbered questions, map to one or more of the five Mechanics topic IDs, and add exact question-sequence/source assertions. Re-audit any existing map blocks in place.
4. Complete Physics P1/P2/P3 and CS P1/P2 only after Maths P4 2025 is reconciled. Do not start 2024 before the full 2025 scope is complete.
5. Update this progress file and the audit after each verified batch with commit SHA, counts, CI status and exact next variant.

### Do not repeat completed work
- Maths P1 all listed 2025 components are complete.
- Maths P4 9709/42 F/M/25 and M/J/25 are complete. Do not append duplicates; update existing entries if corrections are needed.


## Question Vault checkpoint — 6 December 2026 (Maths P4 May/June completed)

Current PR #34 remains draft and unmerged: https://github.com/jalal2431/StudyHub/pull/34.

### Verified Maths P4 / Mechanics 2025 coverage
- F/M 2025: 9709/42 — 7 questions mapped; exact QP/MS covers checked.
- M/J 2025:
  - 9709/41 — 7 questions newly mapped.
  - 9709/42 — 7 questions re-audited in place; Q2 now includes momentum and energy/work/power.
  - 9709/43 — 7 questions newly mapped.
  - 9709/45 — 7 questions newly mapped.
  - Aggregate: 28 questions across all four listed May/June variants.
- For each listed component above, exact QP and matching MS PDFs were opened and both covers checked. Exact QP source URLs and per-question topic classifications are in `question-vault/2025-audit.md`.
- Mechanics topic IDs:
  - 4.1 Forces and equilibrium
  - 4.2 Kinematics of motion in a straight line
  - 4.3 Momentum
  - 4.4 Newton's laws of motion
  - 4.5 Energy, work and power

### Current code/test totals
- Question map: 413 records total — Physics 217, Maths 159, CS 37.
- Maths P1 2025 remains complete: all listed variants mapped (see earlier checkpoint).
- Maths P4 2025 currently mapped for F/M /42 and M/J /41, /42, /43, /45.
- Map tests assert seven question numbers and exact QP URL for the newly mapped /41, /43, /45 M/J components, as well as /42 F/M and /42 M/J.
- Browser test expects 28 M/J Mechanics results and separately switches to F/M /42, expecting seven results.
- Latest branch HEAD at this checkpoint: `7bc55e91d59f372886542fe9316d3ef6ad93f2e1`; latest code commit: `d72cfa698db5d11427cad8afa81695476b4a8418`.
- Workflow run `47566883980` was triggered for code commit `d72cfa698db5d11427cad8afa81695476b4a8418`; at the time of this note its job log showed checkout only and subsequent test steps had not run yet. Check final status before claiming validation.

### Exact resume point
1. Re-check workflow run `47566883980`; if cancelled, use the latest run for branch HEAD and wait for a complete result.
2. Continue Maths P4 O/N/25 variants 9709/41, /42, /43, /45. Verify exact QP/MS and all question numbers, then add map/test/audit entries.
3. Once Maths P4 is complete, continue Physics P1/P2/P3 and Computer Science P1/P2. Do not begin 2024 until all 2025 work is reconciled.
4. Keep updating this file and the audit after each verified batch. Do not redo any Maths P1 2025 mappings or the Mechanics F/M /42 and M/J /41, /42, /43, /45 mappings.


## Question Vault checkpoint — 6 December 2026 (Maths P4 2025 complete)

Current PR #34 remains draft, unmerged and undeployed: https://github.com/jalal2431/StudyHub/pull/34.

### Verified 2025 Maths coverage
**Maths P1 — complete for all listed 2025 sessions/variants**
- F/M /12: 11 questions, existing map re-audited and corrected in place.
- M/J /11, /12, /13, /15: 10, 11, 11, 10 questions respectively.
- O/N /11, /12, /13, /15: 11, 10, 11, 11 questions respectively.
- All exact QP/MS covers checked. See the earlier P1 checkpoint and `question-vault/2025-audit.md`.

**Maths P4 / Mechanics 1 — complete for all listed 2025 sessions/variants**
- F/M /42: 7 questions.
- M/J /41, /42, /43, /45: 7 questions each.
- O/N /41: 8 questions; /42: 7; /43: 7; /45: 6.
- All exact QP/MS covers checked and printed question counts verified. Each question mapped to the five Mechanics syllabus topics (4.1 forces/equilibrium, 4.2 kinematics, 4.3 momentum, 4.4 Newton's laws, 4.5 energy/work/power).
- Existing M/J /42 map was re-audited and corrected in place (Q2 also covers energy/work/power); no duplicate added.
- Detailed classifications and direct QP/MS URLs are recorded in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 441 records total — Physics 217, Maths 187, CS 37.
- Maths P1: 385 mapped references; Maths P4: 63 mapped references.
- Exact map tests cover all newly added or re-audited 2025 Maths P1/P4 components, with full question-number sequences and direct QP source URL assertions.
- Browser tests expect 28 M/J and 28 O/N Mechanics results, and 7 F/M Mechanics results.
- Latest branch HEAD: `6a5db1d5e97797c9d80609f6b7dbfb169ca768e9`.
- Latest code commit: `6486c92c38b7df4731f3306daeee11c3100553c3`.
- Workflow run `47567015594` is pending for the latest code commit. Previous runs were cancelled due subsequent branch commits; do not label them failures. Wait for this run and inspect the complete Topical Navigator browser acceptance tests before declaring validation.

### Exact next actions
1. Check run `47567015594`. Fix any test failures and wait for a clean full workflow on the latest code.
2. Begin Physics 2025: audit P1, P2 and P3 for F/M, M/J and O/N, all inventory variants. Verify exact QP/MS covers and question counts. Physics P3 must use practical-skill tags (not forced theory-topic IDs).
3. After Physics, complete Computer Science P1 and P2 across the 2025 sessions/variants.
4. Only after all 2025 subjects/papers/sessions/variants are reconciled, start 2024.
5. Keep this progress file and `question-vault/2025-audit.md` current after each batch with exact next task, commit SHA, test status and map counts.

### Do not repeat completed work
- Maths P1 2025 is complete for the inventory variants above.
- Maths P4 2025 is complete for the inventory variants above.
- Do not append duplicate question-map blocks for existing /12 P1 or /42 P4 components; correct them in place if needed.


## Question Vault checkpoint — 6 December 2026 (Physics P1 started)

Current PR #34 remains draft and unmerged: https://github.com/jalal2431/StudyHub/pull/34.

### Physics P1 2025 completed components
- 9702/12 F/M/25: 40/40 MCQs mapped to AS chapters 1–11; exact QP/MS covers checked.
- 9702/11 M/J/25: 40/40 MCQs mapped to AS chapters 1–11; exact QP/MS covers checked.
- Each component is chapter-level (not subtopic-level), consistent with existing Physics P1/P2 data. Exact direct QP URL is stored as source and in the audit.
- Physics chapter mapping: 1 physical quantities/units; 2 kinematics; 3 dynamics; 4 forces/density/pressure; 5 work/energy/power; 6 deformation of solids; 7 waves; 8 superposition; 9 electricity; 10 D.C. circuits; 11 particle physics.
- F/M /12 assignments are recorded in the audit by question ranges; M/J /11 assignments are similarly recorded.

### Current code/test totals
- Question map: 521 records — Physics 297, Maths 187, CS 37.
- Physics P1 map tests assert all 40 question numbers and exact QP URLs for F/M /12 and M/J /11.
- Browser regression checks the F/M /12 measurement questions and both M/J variants /11 and /12.
- Latest branch HEAD: `7f4b8dad9e4b62c402c24c486a4cce36c798df77`.
- Latest code commit: `1a92a4fe24d5d4bd2bfc5aaf617fc891f1c4fe98`.
- Workflow run `47567282524` is in progress on that code commit; later audit-only commit `7f4b8dad9e4b62c402c24c486a4cce36c798df77` followed. Earlier failure on commit `38744d654ad84c3992eb80f83f123ddcda50542d` was the stale total assertion (481 vs 441) before the updated test file. Check the current run and its logs before claiming success.

### Exact next actions
1. Check workflow run `47567282524` and inspect full tests.
2. Continue Physics P1: map M/J /13 and /14, O/N /11, /12, /13, /14. Re-audit existing M/J /12 and O/N /12 mappings in place rather than duplicating.
3. Then complete Physics P2 variants for F/M, M/J and O/N. Physics P3 must use practical-skill tags (measurement, graphing, uncertainty, analysis, planning) rather than theory chapters.
4. Complete Computer Science P1/P2 2025 only after Physics.
5. Keep 2025 as the active year until all sessions/variants/components are reconciled; then start 2024.
6. Update this file and the audit after each verified batch, including exact commit SHA, CI state, totals and next component.

### Do not repeat completed work
- All listed 2025 Maths P1/P4 components are complete.
- Physics P1 F/M /12 and M/J /11 are complete.
- Do not add duplicate records for any existing Physics M/J /12 or O/N /12 mapping; audit and correct those in place.


## Question Vault checkpoint — 6 December 2026 (Physics P1 May/June variant 13 added)

Current PR #34 remains draft, unmerged and undeployed.

### Newly verified Physics P1 components
- 9702/12 F/M/25: 40 MCQs mapped; exact QP/MS covers checked.
- 9702/11 M/J/25: 40 MCQs mapped; exact QP/MS covers checked.
- 9702/13 M/J/25: 40 MCQs mapped; exact QP/MS covers checked.
- All three use chapter-level mapping (not subtopic-level), consistent with the existing Physics P1/P2 design. Exact direct QP sources are stored on each record.
- Audit file records the question-range-to-chapter mapping and exact QP/MS links.

### Current code/test totals
- Question map: 561 records — Physics 337, Maths 187, CS 37.
- Physics P1 exact tests assert Q1–Q40 and direct QP URL for F/M /12, M/J /11 and M/J /13.
- Browser regression now expects 11 mapped chapter-1 questions across M/J variants /11, /12 and /13, and still checks F/M /12 chapter-1 questions.
- Latest branch HEAD: `6b4afb4d5161f8d809f114ab4f77035cad64e77f`.
- Latest code commit: `e73eabd00dec44b1cb7f13b4c710c4f30d2c78e6`.
- Workflow run `47567365623` is in progress on the latest code commit; the latest audit-doc commit followed. Previous runs were cancelled by later commits, and the earlier failure was the old map-count assertion before tests were updated. Inspect this run before claiming validation passed.

### Exact next actions
1. Check workflow run `47567365623` and inspect its complete test logs.
2. Continue Physics P1 M/J/25: map 9702/14 (40 questions), and re-audit existing 9702/12 M/J/25 in place.
3. Then audit Physics P1 O/N/25 variants 11–14, including existing /12, and ensure all F/M/M/J/O/N inventory entries are complete.
4. Continue Physics P2 and P3. P3 must use practical-skill tags rather than theory chapter IDs.
5. Finish CS P1/P2 2025 only after Physics.
6. Do not start 2024 until all 2025 components are reconciled. Keep this file and the audit updated after every batch.

### Do not repeat completed work
- Maths P1/P4 2025 are complete for all listed variants.
- Physics P1 F/M /12, M/J /11 and M/J /13 are complete.
- Existing Physics M/J /12 and O/N /12 are still to be audited in place; do not append duplicates.


## Question Vault checkpoint — 6 December 2026 (Physics P1 May/June variants complete)

Current PR #34 remains draft, unmerged and undeployed.

### Verified Physics P1 2025 components
- F/M /12: 40 questions.
- M/J /11: 40 questions.
- M/J /13: 40 questions.
- M/J /14: 40 questions.
- Exact QP and matching MS covers checked for each; every printed question mapped to the appropriate AS chapter.
- The existing M/J /12 and O/N /12 map records have not yet been independently re-audited; do not append duplicate records for them.
- Full per-paper chapter groupings and direct QP/MS URLs are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 601 records — Physics 377, Maths 187, CS 37.
- Exact map tests assert Q1–Q40 and exact QP source for Physics P1 F/M /12, M/J /11, /13 and /14.
- Browser checks the chapter-1 result sets for all four May/June variants and the February/March /12 paper.
- Latest branch HEAD: `20b2596f96206787e6b0b9c692e1e55684374a96`.
- Latest code commit: `72067f4458e714091981c8c3a3dc684852da08e3`.
- Workflow run `47567446545` is in progress for the latest code commit. The subsequent audit-doc-only commit does not change tested code. Earlier runs were cancelled by later commits; inspect the current run before claiming success.

### Exact next actions
1. Check run `47567446545` and inspect full map/browser test logs.
2. Re-audit existing 9702/12 M/J/25 and O/N/25 mappings against exact QP/MS covers, correct them in place and set direct QP source URLs.
3. Complete Physics P1 O/N/25 variants 11, 12, 13 and 14; F/M /12 is already complete.
4. Then complete Physics P2 across F/M, M/J and O/N. Physics P3 requires a practical-skill taxonomy (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
5. Finish CS P1/P2 2025 only after Physics. Do not start 2024 until all 2025 scope is reconciled.
6. Update this file and the audit after each verified batch with commit SHA, test state, exact coverage and next paper.

### Do not repeat completed work
- Maths P1 and P4 2025 are complete for the inventory variants.
- Physics P1 F/M /12 and M/J /11, /13, /14 are complete.
- Existing Physics /12 M/J and O/N maps are to be audited in place, not duplicated.


## Question Vault checkpoint — 6 December 2026 (Physics P1 O/N variant 11 added)

Current PR #34 remains draft and unmerged.

### Verified Physics P1 2025 components
- F/M /12: 40 questions.
- M/J /11, /13, /14: 40 questions each.
- O/N /11: 40 questions.
- Exact QP and matching MS covers checked for every listed component. Each question is mapped at chapter level, with exact direct QP URLs.
- Physics P1 O/N /11 chapter mapping:
  - Q1–3 chapter 1; Q4 chapter 4; Q5–7 chapter 2; Q8–12 chapter 3; Q13–16 chapter 4; Q17–19 chapter 5; Q20–23 chapter 6; Q24–27 chapter 7; Q28–30 chapter 8; Q31, Q33, Q36 chapter 9; Q32, Q38–40 chapter 11; Q34–35, Q37 chapter 10.
- The existing O/N /12 chapter map already includes Q1–Q40 but still needs exact QP/MS re-audit; the browser check for O/N chapter 1 expects six results from /11 and /12.

### Current code/test totals
- Question map: 641 records — Physics 417, Maths 187, CS 37.
- Exact map tests assert Q1–Q40 and exact QP source for Physics P1 F/M /12, M/J /11, /13, /14 and O/N /11.
- Browser test checks O/N /11 and existing /12 chapter-1 references together.
- Latest branch HEAD: `07b18567f1e62f42709a5b1a53c820a771d0e482`.
- Latest code commit: `68dcb5ad9a3fa7b18df08c9ee85dce1d8ba018d9`.
- Workflow run `47567561603` is in progress for the latest code commit. The latest audit-doc commit followed; inspect the run before claiming validation passed.

### Exact next actions
1. Check run `47567561603` and inspect map/browser logs.
2. Continue Physics P1 O/N /13 and /14; audit existing M/J /12 and O/N /12 in place (do not duplicate).
3. Then finish Physics P2 F/M, M/J, O/N variants; Physics P3 requires practical-skill tags.
4. Complete CS P1/P2 2025 after Physics; do not start 2024 until the full 2025 inventory is reconciled.
5. Keep updating this file and the audit after every batch with exact code SHA, run status, totals and next variant.


## Question Vault checkpoint — 6 December 2026 (Physics P1 O/N variants 13 and 14 added)

Current PR #34 remains draft, unmerged and undeployed.

### Verified Physics P1 2025 components
- F/M /12: 40 questions.
- M/J /11, /13, /14: 40 questions each.
- O/N /11, /13, /14: 40 questions each.
- Exact QP/MS covers checked for each. All 40 printed questions mapped to Physics AS chapter IDs. O/N /13 was checked against its own QP; its question-topic sequence matches /11, so the same chapter assignments were used with a separate exact source URL.
- Existing M/J /12 and O/N /12 mappings remain in the repository but have not yet been independently re-audited; update them in place, never duplicate them.
- Full question-grouping details and exact QP/MS URLs are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 721 records — Physics 497, Maths 187, CS 37.
- Exact map tests assert Q1–Q40 and exact QP source URLs for Physics P1 F/M /12, M/J /11, /13, /14, O/N /11, /13 and /14.
- Browser test checks O/N chapter-1 results across /11, /12, /13 and /14.
- Latest branch HEAD: `1426afe0681136769978aeb879ab9b15b076e6b6`.
- Latest code commit: `c468ec695522aff4992e61f1302b31d2df220536`.
- Workflow run `47567666452` is in progress on that code commit; the latest audit-only commit followed. Earlier runs were cancelled by later commits; inspect the current run before claiming success.

### Exact next actions
1. Check workflow run `47567666452` and inspect full map/browser logs.
2. Re-audit existing Physics P1 9702/12 M/J/25 and O/N/25 records against exact QP/MS covers; correct source URLs and any chapter assignments in place.
3. Physics P1 then becomes complete for F/M, M/J and O/N listed variants.
4. Continue Physics P2 F/M /22, M/J /21–/24 and O/N /21–/24; audit existing mappings in place.
5. Continue Physics P3 with practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
6. Finish CS P1/P2 2025 after Physics; do not start 2024 until all 2025 components are reconciled.
7. Update this file and the audit after each batch with exact code SHA, workflow status, totals and next component.

### Do not repeat completed work
- All listed 2025 Maths P1/P4 components are complete.
- Physics P1 F/M /12, M/J /11, /13, /14, O/N /11, /13, /14 are complete.
- Existing Physics P1 M/J /12 and O/N /12 are to be audited in place, not duplicated.


## Question Vault checkpoint — 6 December 2026 (Physics P1 2025 complete)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P1 — all listed 2025 variants complete
- F/M /12: 40 questions.
- M/J /11, /12, /13, /14: 40 questions each.
- O/N /11, /12, /13, /14: 40 questions each.
- Exact QP covers checked for all components; exact matching MS covers checked. For O/N /12, the Cambridge-hosted MS URL was unreadable in the browser, so a matching mirror copy was opened and its 9702/12 O/N/25 cover and 40-answer sequence checked.
- Existing M/J /12 and O/N /12 mappings were audited in place and corrected:
  - M/J /12: Q3 density changed to chapter 4; Q5 radio-wave ranging changed to chapter 7.
  - O/N /12: Q1 weight estimate changed to chapter 4; Q4 uncertainty changed to chapter 1; Q8 weight definition changed to chapter 4; Q34 charge/current changed to chapter 9.
- Exact direct QP source URLs are now stored on every audited/new Physics P1 2025 map record. Details are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 721 records — Physics 497, Maths 187, CS 37.
- Physics P1 exact map tests assert all Q1–Q40 and exact QP source URLs for all eight listed components.
- Browser tests check the four M/J variants, four O/N variants and F/M /12 chapter result sets.
- A workflow failure on commit `3289fd394c64759c62895dc214de084f725a9d1f` was a stale browser assertion expecting exactly one Maths coordinate-geometry result after expanding the map. It was changed to assert the audited question is present (count >= 1).
- Latest branch HEAD: `e561f08414f12d14220b1fc89c42ebb77a9634bc`.
- Latest browser-test fix commit: `e561f08414f12d14220b1fc89c42ebb77a9634bc`.
- Workflow run `47567841460` is in progress on the preceding code commit `8cf494bc865f7bbdc5ff9f38e8cffe3d9a82d73e`; check for a new run on HEAD `e561f08414f12d14220b1fc89c42ebb77a9634bc`. Do not claim a clean workflow until the latest HEAD passes.

### Exact next actions
1. Check Actions for the latest run on `e561f08414f12d14220b1fc89c42ebb77a9634bc`. Inspect full test logs and fix any remaining stale browser assertions.
2. Begin Physics P2: F/M /22; M/J /21, /22, /23, /24; O/N /21, /22, /23, /24. Re-audit existing M/J /22 and /23 and O/N /21 and /24 in place; do not duplicate.
3. Then complete Physics P3 using practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
4. Complete CS P1/P2 2025 only after Physics. Do not start 2024 until all 2025 sessions/components/variants are reconciled.
5. Update this file and `question-vault/2025-audit.md` after each batch with code SHA, workflow state, exact coverage and next component.

### Do not repeat completed work
- Maths P1 and P4 2025 are complete for all listed variants.
- Physics P1 2025 is complete for all listed variants; do not add duplicate blocks for any /12 component.


## Question Vault checkpoint — 6 December 2026 (Physics P2 started)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P1 2025 status
- Complete for all listed variants: F/M /12; M/J /11–/14; O/N /11–/14.
- Existing M/J /12 and O/N /12 records were re-audited and corrected in place. Exact QP links stored on all audited/new records; matching MS covers checked (O/N /12 MS via a verified mirror copy).
- Do not duplicate any Physics P1 /12 mappings.

### Physics P2 2025 completed first component
- 9702/22 F/M/25: all seven structured questions mapped after opening the exact QP and matching MS; both covers confirm Physics 9702/22, Paper 2 AS Structured Questions, February/March 2025.
- Question-to-chapter assignments: Q1 measurement/density (1,4); Q2 moments/upthrust (4); Q3 kinematics/dynamics/energy (2,3,5); Q4 stationary microwaves (8); Q5 sound waves/Doppler (7); Q6 resistivity/drift (9); Q7 alpha decay (11).
- Exact QP URL is stored as the source and in the audit.

### Current code/test totals
- Question map: 728 records — Physics 504, Maths 187, CS 37.
- Exact map test asserts all seven F/M /22 question numbers and exact QP source. Browser regression checks F/M /22 Q1 appears under the correct chapter.
- Latest branch HEAD: `9f0aab9a68b81a982b481f99ddf516a1493c9e66`.
- Latest code/test commit: `ee94729b17ca96788a5b2526d41574027156e4a4`.
- Workflow run `47567956605` is in progress on the latest code/test commit. The preceding failure on commit `aef57404948e899d3692acf4428b6e2249b3f542` was the old map-total assertion (the map had increased to 728 while the test still expected 721); the expectation was updated before the latest run. Inspect the latest run before claiming success.

### Exact next actions
1. Check run `47567956605` and inspect complete regression logs.
2. Continue Physics P2: M/J /21, /22, /23, /24; O/N /21, /22, /23, /24. Re-audit existing M/J /22 and /23 and O/N /21 and /24 in place; do not duplicate.
3. Then complete Physics P3 using practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
4. Finish CS P1/P2 2025 after Physics. Do not start 2024 until all 2025 subjects, papers, sessions and variants are reconciled.
5. Update this file and the audit after each verified batch with exact code SHA, test state, counts and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete for all listed variants.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22 complete. Do not append a duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P2 May/June variant 21 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 completed components
- F/M /22: 7 structured questions mapped.
- M/J /21: 7 structured questions mapped.
- Both exact QP/MS pairs opened; covers confirm the correct 9702 Paper 2 component/session and 60-mark structure.
- M/J /21 question topics: Q1 kinematics + energy; Q2 moments + spring energy; Q3 work/power + motor circuit; Q4 double-slit superposition; Q5 sound waves/Doppler; Q6 resistivity/drift + parallel circuit; Q7 particle physics.
- Exact QP URLs are stored in the map records and the audit.

### Current code/test totals
- Question map: 735 records — Physics 511, Maths 187, CS 37.
- Exact map tests assert all seven questions and direct QP URLs for F/M /22 and M/J /21.
- Browser tests check F/M /22 under its mapped chapter and M/J /21 under kinematics.
- Latest branch HEAD: `0698d65f570eb8cc2150bf158fac8e23f67e4360`.
- Latest code/test commit: `aaee57c063dfdbbbecfc682aae40e38451e04f05`.
- Workflow run `47568065749` is in progress on the latest code/test commit; the audit-only commit followed. Earlier failure on `aef57404948e899d3692acf4428b6e2249b3f542` was a stale map-count assertion before the test total was updated. Check the current run before claiming success.

### Exact next actions
1. Check run `47568065749` and inspect all map/browser test logs.
2. Continue Physics P2 M/J /22, /23, /24; audit existing /22 and /23 maps in place, and add /24 if missing.
3. Continue Physics P2 O/N /21, /22, /23, /24; audit existing /21 and /24 maps in place, add /22 and /23 if missing.
4. Then complete Physics P3 using practical-skill tags, not theory chapters.
5. Complete CS P1/P2 2025 after Physics. Do not start 2024 until the full 2025 inventory is reconciled.
6. Update this file and the audit after each batch with exact SHA, workflow state, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22 and M/J /21 complete. Do not append duplicates.


## Question Vault checkpoint — 6 December 2026 (Physics P2 May/June variant 22 re-audited)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 completed/re-audited
- F/M /22: 7 questions newly mapped.
- M/J /21: 7 questions newly mapped.
- M/J /22: 7 existing records re-audited in place; Q4 now includes both dynamics and work/energy (collision momentum plus rebound height). Source changed to exact direct QP URL.
- Exact QP/MS covers checked for all three completed components.
- Full topic assignments and direct QP/MS URLs are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 735 records — Physics 511, Maths 187, CS 37.
- Map tests assert all seven questions and exact source URLs for Physics P2 F/M /22 and M/J /21, /22. M/J /22 also asserts Q4 includes chapters 3 and 5.
- Browser tests check the F/M /22 question under its chapter and M/J /21 under kinematics.
- Latest branch HEAD: `1ac7bd3b4126513535eb7a0f871b3c3a6d53dd68`.
- Latest map-test commit: `806f6b093cfb7bacc31d0221ae7d64ec8d3bca3f`.
- Workflow run `47568144291` is pending for the latest test commit; earlier run `47568135945` is in progress on the preceding map commit `a3a0d34f33904bf170782b9c8bac0fc313849516`. Wait for the latest run and inspect all tests before claiming success.

### Exact next actions
1. Check run `47568144291` and inspect full map/browser test logs.
2. Continue Physics P2 M/J /23 and /24; re-audit existing /23 in place and add /24 if missing.
3. Continue Physics P2 O/N /21, /22, /23, /24; re-audit existing /21 and /24 in place, add /22 and /23 if missing.
4. Then complete Physics P3 using practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
5. Complete CS P1/P2 2025 after Physics; do not start 2024 until all 2025 components are reconciled.
6. Update this file and the audit after each batch with exact code SHA, test status, counts and next paper.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22 and M/J /21, /22 complete; /22 was corrected in place, not duplicated.


## Question Vault checkpoint — 6 December 2026 (Physics P2 May/June variant 23 re-audited)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 completed/re-audited
- F/M /22: 7 questions newly mapped.
- M/J /21: 7 questions newly mapped.
- M/J /22: 7 existing questions re-audited; Q4 includes dynamics and energy.
- M/J /23: 8 existing questions re-audited; Q1 includes kinematics and energy.
- Exact QP and matching MS covers checked for all four completed components. Existing /22 and /23 records were edited in place, not duplicated; exact direct QP source URLs are now stored.
- Per-question topic sequences and direct links are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 735 records — Physics 511, Maths 187, CS 37.
- Exact map tests assert all seven questions for F/M /22 and M/J /21, /22; all eight questions for M/J /23; direct QP sources; key mixed-topic assignments.
- Latest branch HEAD: `0c8ea5c85808f0a64e088831fc37cd28051f459e`.
- Latest test commit: `b9fd446b5b83f9f4da7c6f374fea4dba27bf2fa2`.
- Workflow run `47568221712` is pending for the latest map-test commit; preceding run `47568135945` remains in progress on the earlier map commit. Inspect latest full test logs before claiming validation success.

### Exact next actions
1. Check run `47568221712` and inspect full map/browser logs.
2. Continue Physics P2 M/J /24 (new mapping); M/J /22 and /23 are already re-audited.
3. Continue Physics P2 O/N /21, /22, /23, /24; re-audit existing /21 and /24 in place, add /22 and /23 if missing.
4. Then complete Physics P3 using practical-skill tags, not theory chapters.
5. Finish CS P1/P2 2025 after Physics; do not start 2024 until all 2025 components are reconciled.
6. Update this file and the audit after each batch with exact SHA, test status, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22 and M/J /21, /22, /23 complete. Do not append duplicate records for existing /22 or /23.


## Question Vault checkpoint — 6 December 2026 (Physics P2 May/June complete)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 verified coverage so far
- F/M /22: 7 questions newly mapped.
- M/J /21: 7 questions newly mapped.
- M/J /22: 7 existing questions re-audited; Q4 now includes both dynamics and energy.
- M/J /23: 8 existing questions re-audited; Q1 now includes kinematics and energy.
- M/J /24: 7 questions newly mapped.
- Exact QP/MS covers checked for all five completed components. Existing /22 and /23 records were edited in place, not duplicated; exact QP sources recorded.
- Question-by-question chapter classifications and URLs are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 742 records — Physics 518, Maths 187, CS 37.
- Exact map tests assert full question sequences and exact QP sources for F/M /22, M/J /21–/24.
- Latest branch HEAD: `d02478e0aec28d7b836eac406341a72c9a248fbb`.
- Latest code/test commit: `2b93228f6988f8765dccfffaf1c2f84f9b15265b`.
- Workflow run `47568297591` is pending for that code/test commit. The following audit-only commit does not change tested code. Earlier runs were cancelled because new commits were pushed while they were running; do not call those failures. Check this run's final status and full logs before claiming success.

### Exact next actions
1. Check run `47568297591` and inspect the full map/browser test logs.
2. Continue Physics P2 O/N /21 and /24 by re-auditing existing mappings in place against exact QP/MS covers; update exact QP sources and any chapter corrections.
3. Add Physics P2 O/N /22 and /23 (new mappings).
4. Then complete Physics P3 using practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
5. Finish CS P1/P2 2025 after Physics; do not start 2024 until all 2025 sessions/components/variants are reconciled.
6. Update this file and the audit after each verified batch with exact code SHA, test state, counts and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete for all listed variants.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22 and M/J /21, /22, /23, /24 complete. Existing M/J /22 and /23 were re-audited in place.


## Question Vault checkpoint — 6 December 2026 (Physics P2 O/N existing variants re-audited)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 completed/re-audited
- F/M /22: 7 questions newly mapped.
- M/J /21: 7 questions newly mapped; /22 (7) and /23 (8) existing maps re-audited in place; /24 (7) newly mapped.
- O/N /21: 6 existing records re-audited in place; source changed to exact QP URL.
- O/N /24: 6 existing records re-audited in place; Q1 corrected to include kinematics + dynamics; Q5 corrected to include measurement uncertainty + electricity; source changed to exact QP URL.
- Exact QP/MS covers checked for these components; all direct QP URLs and chapter assignments are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 742 records — Physics 518, Maths 187, CS 37.
- Map tests assert exact question sequences, direct QP sources and selected multi-chapter corrections for all completed Physics P2 components.
- Browser regression checks O/N /21 and /24 Q1 appear under kinematics.
- Latest branch HEAD: `4507fa92083fc618817395da4514750b998dd5aa`.
- Latest browser-test commit: `112f413da5ff8cbfc6cc891568acb0c4d06558c7`.
- Workflow run `47568397631` is pending for that browser-test commit. Earlier runs were cancelled due later commits; do not label them failures. Inspect this run's full logs before claiming validation passed.

### Exact next actions
1. Check run `47568397631` and inspect full map/browser regression logs.
2. Complete Physics P2 O/N /22 and /23 (new mappings). Then all P2 sessions/variants will be covered.
3. Complete Physics P3 with practical-skill tags, not theory chapters. Verify exact QP/MS covers for every listed variant and all practical question parts.
4. Complete CS P1/P2 2025 after Physics.
5. Do not start 2024 until all 2025 subjects, papers, sessions and variants are reconciled.
6. Keep this file and the audit updated after each verified batch with exact SHA, CI status, counts and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete for all listed variants.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22, M/J /21–/24, O/N /21 and /24 complete. Existing M/J /22,/23 and O/N /21,/24 were re-audited in place.


## Question Vault checkpoint — 6 December 2026 (Physics P2 O/N variant 22 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 2025 verified coverage
- F/M /22: 7 questions mapped.
- M/J /21: 7 newly mapped; /22 (7) and /23 (8) existing maps re-audited in place; /24 (7) newly mapped.
- O/N /21 (6) and /24 (6) existing maps re-audited in place; both exact sources updated and O/N /24 Q1/Q5 chapter assignments corrected.
- O/N /22: 6 questions newly mapped.
- Exact QP/MS covers checked for every completed component. Direct QP URLs and per-question chapter mappings are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 748 records — Physics 524, Maths 187, CS 37.
- Exact map tests assert full question sequences and direct QP sources for all completed Physics P2 components; corrected O/N /24 chapter assignments are explicitly asserted.
- Browser checks cover the existing O/N /21 and /24 questions under kinematics.
- Latest branch HEAD: `b8c07ce9a520796a8c09accae418eff4bdc8eb8d`.
- Latest test commit: `b49c618f875857e812781017cc533260fed2acd4`.
- Workflow run `47568466328` is pending for that test commit. Previous runs were cancelled by later commits, not failures. Inspect the latest run's complete logs before claiming success.

### Exact next actions
1. Check run `47568466328` and inspect full map/browser logs.
2. Complete Physics P2 O/N /23 (new mapping); then all P2 inventory components will be complete.
3. Complete Physics P3 using practical-skill tags (measurement, graphing, uncertainty, analysis, planning), not theory chapters.
4. Complete CS P1/P2 2025 after Physics; do not start 2024 until all 2025 subjects, papers, sessions and variants are reconciled.
5. Update this file and the audit after each batch with exact SHA, CI state, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete for all listed variants.
- Physics P2 F/M /22, M/J /21–/24, O/N /21, /22 and /24 complete. Do not duplicate existing maps.


## Question Vault checkpoint — 6 December 2026 (Physics P2 2025 complete)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P2 — all listed 2025 variants complete
- F/M /22: 7 questions newly mapped.
- M/J /21: 7 newly mapped; /22 (7) and /23 (8) re-audited in place; /24 (7) newly mapped.
- O/N /21 (6) and /24 (6) re-audited in place; /22 (6) and /23 (6) newly mapped.
- Exact QP and matching MS covers checked for all listed components. Existing /22, /23, /21, /24 records were updated in place where present; no duplicates. Exact QP URLs and chapter classifications are recorded in the audit.
- Physics P2 is now complete for the listed 2025 inventory.

### Current code/test totals
- Question map: 754 records — Physics 530, Maths 187, CS 37.
- Exact map tests assert full question-number sequences and exact QP sources for all newly added/re-audited Physics P2 variants.
- Browser tests check M/J /21 and O/N /21, /23, /24 kinematics references.
- Latest branch HEAD: `adb2c76b3faf73945bf1be61711b442fccf56464`.
- Latest test commit: `37e0cb1b697d259602725f24a19b14ed2fd05c55`.
- Workflow run `47568529773` is pending for the latest test commit. Earlier runs were cancelled by subsequent commits, not failures. Check this run's full logs before claiming validation success.

### Exact next actions
1. Check run `47568529773` and inspect all map/browser tests.
2. Begin Physics P3 practical-skill mapping for F/M /33; M/J /31, /32, /33, /34, /35, /37, /38; O/N /31, /33, /34, /35, /36, /37, /38.
3. Define/use an explicit practical-skill taxonomy (measurement, graphing, uncertainty, analysis, planning) only after confirming how the navigator schema and UI support it. Do not force P3 questions into theory chapter IDs.
4. Complete CS P1/P2 2025 after Physics P3.
5. Do not start 2024 until all 2025 sessions, components and variants are reconciled.
6. Update this file and the audit after each batch with exact code SHA, workflow state, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete for all listed variants.
- Physics P1 2025 complete for all listed variants.
- Physics P2 2025 complete for all listed variants; no duplicate records should be added.


## Question Vault checkpoint — 6 December 2026 (Physics P3 F/M variant 33 started)

Current PR #34 remains draft, unmerged and undeployed.

### P3 taxonomy and first component
- Verified on the active branch: Physics P3 already has three Workload Manager chapters and eleven practical-skill topic IDs. Reuse these exact IDs; no new taxonomy or UI changes are required.
  - P3.1 Manipulation, measurement and observation (four topics).
  - P3.2 Presentation of data and observations (three topics).
  - P3.3 Analysis, conclusions and evaluation (four topics).
- Independent experiment planning is not a Paper 3 skill domain; use P3.3.4 evaluation/improvements instead.
- 9702/33 F/M/25: exact QP and MS covers checked; two practical questions mapped at topic level.
  - Q1 resistance-wire investigation: apparatus/instructions, measurement/data collection, data quality/range, tables, graph construction, graph analysis.
  - Q2 thermal properties of plastic pipe: measurement/data collection, recording/calculations, uncertainty and data-supported conclusions.
- The first CI attempt detected two identical Q1/Q2 blocks for this component. One duplicate block has been removed. The map should now contain exactly two records for 9702/33 F/M/25.

### Current code/test totals
- Expected question map total after duplicate removal: 756 records — Physics 532, Maths 187, CS 37.
- Tests assert both P3 questions, exact QP source, topic-level mapping, graph/uncertainty/conclusion skills and all 11 existing P3 syllabus topics.
- Browser test checks the F/M /33 Q1/Q2 results under the measurement topic.
- Latest branch HEAD and code commit: `3bc7a36af6b0076cbf5c5eb5e090a17ef3d8e039`.
- Latest completed run `47568876068` was on the preceding duplicate-containing commit `dcb7b38a97f456ff8cc05caa18ef4cb15e4e4c92` and failed at the duplicate-question assertion. The duplicate block was removed in the latest commit. Check for a new workflow run on HEAD before claiming validation passed.

### Exact next actions
1. Check Actions for a new run on `3bc7a36af6b0076cbf5c5eb5e090a17ef3d8e039`; inspect all map/browser tests.
2. Continue Physics P3 M/J/25 variants 31, 32, 33, 34, 35, 37 and 38.
3. Then Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38.
4. Each paper has Q1/Q2; inspect its own QP and matching MS, and map each question to the existing P3 practical-skill topic IDs. Do not assume every Q2 needs graph skills.
5. Complete CS P1/P2 2025 after Physics P3. Do not start 2024 until all 2025 sessions/components/variants are reconciled.
6. Update this file and the audit after each batch with exact SHA, workflow status, counts and next variant.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete for all listed variants.
- Physics P2 2025 complete for all listed variants.
- Physics P3 F/M /33 has one Q1/Q2 mapping block only; do not duplicate it.


## Question Vault checkpoint — 6 December 2026 (Physics P3 May/June variant 31 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1 and Q2 mapped to the existing P3 practical-skill topics.
- M/J /31: Q1 and Q2 mapped to the existing P3 practical-skill topics.
- Both exact QP/MS covers checked. The M/J /31 Q1 includes repeated spring-oscillation measurements, a results table, a graph and gradient/intercept analysis; Q2 includes measurements, uncertainty, conclusions and evaluation.
- The existing P3 topic tree has 3 chapters and 11 topics; use those exact IDs. Planning is not tagged for Paper 3.

### Current code/test totals
- Question map: 758 records — Physics 534, Maths 187, CS 37.
- P3 tests assert both question numbers, exact QP sources, topic-level mapping and key practical-skill tags.
- Browser test checks F/M /33 measurement filtering and M/J /31 graph-construction filtering.
- The last completed run on commit `4c195ae707ab3eeb6953c8d6f0233e696a5c53e1` failed because a test incorrectly required every Physics record to be chapter-level. This is no longer true after adding P3 topic-level records. The assertion has been split: P1/P2 must be chapter-level, P3 must be topic-level.
- Latest branch HEAD: `1386eb91453cd3c74090e40b1b8c3a64dbd085cd`.
- Latest code/test commit: `1386eb91453cd3c74090e40b1b8c3a64dbd085cd`.
- Check Actions for a new run on this HEAD; earlier failures are from pre-fix commits.

### Exact next actions
1. Check the new workflow run on `1386eb91453cd3c74090e40b1b8c3a64dbd085cd`; inspect map and browser tests.
2. Continue Physics P3 M/J/25 variants 32, 33, 34, 35, 37 and 38.
3. Then Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38.
4. Each QP/MS pair must be opened and its Q1/Q2 practical skills classified individually. Do not assume every Q2 needs graph skills.
5. Complete CS P1/P2 2025 after P3; do not start 2024 until all 2025 components are reconciled.
6. Update this file and the audit after each batch with exact SHA, CI status, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1 2025 complete.
- Physics P2 2025 complete.
- Physics P3 F/M /33 and M/J /31 complete; no duplicate blocks.


## Question Vault checkpoint — 6 December 2026 (Physics P3 May/June variant 33 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33: Q1/Q2 mapped for each.
- Exact QP/MS covers checked for all four completed P3 components.
- Q1s in these papers include the graph workflow (measurement/data collection, table, graph construction, gradient/intercept analysis).
- Q2 skill tags were assigned per actual question: M/J /31 includes evaluation/improvements; M/J /32 includes evaluation/improvements; M/J /33 includes uncertainty/conclusions but does not receive an evaluation tag because the question does not ask for limitations/improvements.
- All P3 records use the existing Workload Manager practical-skill topics, not theory chapters. Full details are in `question-vault/2025-audit.md`.

### Current code/test totals
- Question map: 762 records — Physics 538, Maths 187, CS 37.
- Map tests assert exact Q1/Q2 counts, source QP URLs, topic-level mapping and selected skill tags for the completed variants.
- Browser test checks F/M /33 measurement results and M/J /31–/33 graph-construction results.
- Latest branch HEAD: `392b3babd3c9b75563a76442d2bd5ae8003b7ddc`.
- Latest code/test commit: `4d0db6af12503c693a55475b73cbcfa207129612`.
- Workflow run `47569214610` is in progress on the latest code/test commit. The preceding failure on `095e5a1d6962e911d2447b72ec40934407f9299a` was a stale expected map total from before the P3 M/J /32 and /33 records were included in tests. Inspect the latest run before claiming validation success.

### Exact next actions
1. Check run `47569214610` and inspect all map/browser tests.
2. Continue Physics P3 M/J/25 variants 34, 35, 37 and 38.
3. Then map Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38.
4. Each QP/MS pair must be opened and its Q1/Q2 skills classified individually; do not assume every Q2 needs graph skills.
5. Complete CS P1/P2 2025 after Physics P3. Do not start 2024 until all 2025 scope is reconciled.
6. Update this file and the audit after each batch with exact SHA, CI state, counts and next variant.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete for all listed variants.
- Physics P3 F/M /33 and M/J /31, /32, /33 complete; do not duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P3 M/J variant 34 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33, /34: Q1/Q2 mapped for each.
- Exact QP/MS covers checked for all five completed components.
- M/J /34 Q1 pendulum experiment uses measurement, repeats, table, graph and gradient/intercept topics; Q2 steel-ball timing uses measurement, uncertainty, conclusions and evaluation/improvements, without an unsupported graph tag.
- P3 mapping reuses the three existing Workload Manager P3 chapters and eleven practical topics.

### Current code/test totals
- Question map: 764 records — Physics 540, Maths 187, CS 37.
- Tests assert exact Q1/Q2 counts, source QP URLs, practical-skill topic IDs and browser filtering for graph construction across M/J /31–/34.
- Latest branch HEAD: `016a0c6109b660774ebf699a21175d01932ef28c`.
- Latest code/test commit: `0bc4eb40153a0e7f9cc994ebd5bd15e109d1cf61`.
- Workflow run `47569319378` is in progress on the latest code/test commit. Earlier runs were cancelled by later commits, not failures. Check this run's complete logs before claiming success.

### Exact next actions
1. Check run `47569319378` and inspect map/browser tests.
2. Continue Physics P3 M/J/25 variants 35, 37 and 38.
3. Then Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38.
4. Complete CS P1/P2 2025 after P3; do not start 2024 until all 2025 scope is reconciled.
5. Update this file and the audit after each batch with exact SHA, CI state, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete for all listed variants.
- Physics P3 F/M /33 and M/J /31–/34 complete; do not duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P3 M/J variant 35 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33, /34, /35: Q1/Q2 mapped for each.
- Exact QP/MS covers checked for all six completed components.
- M/J /35 Q1 magnet oscillations uses measurement, repeated readings, table, graph and gradient/intercept analysis; Q2 suspended-cardboard investigation uses measurement, uncertainty, conclusions and evaluation/improvements, with no unsupported graph tag.
- All P3 records use the existing 3-chapter/11-topic Workload Manager practical-skill tree.

### Current code/test totals
- Question map: 766 records — Physics 542, Maths 187, CS 37.
- Exact map tests assert Q1/Q2 counts, exact QP URLs and P3 practical-topic assignments for all completed components.
- Browser tests check graph-construction mapping across M/J /31–/35.
- Latest branch HEAD: `0ad513e6d2156208f776604fadbf9141b3b169e3`.
- Latest code/test commit: `17057c60517ef4f07b51aca1f4399e547e4a3277`.
- Workflow run `47569410825` is in progress on the latest code/test commit. Earlier runs were cancelled by later commits, not failures. Check this run's full logs before claiming validation passed.

### Exact next actions
1. Check run `47569410825` and inspect map/browser logs.
2. Finish Physics P3 M/J/25 variants 37 and 38.
3. Then map Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38.
4. Complete CS P1/P2 2025 after Physics P3; do not start 2024 until all 2025 components are reconciled.
5. Update this file and the audit after each batch with exact SHA, CI status, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete.
- Physics P3 F/M /33 and M/J /31–/35 complete; do not duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P3 M/J 2025 complete)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33, /34, /35, /37, /38: Q1/Q2 mapped for each.
- Exact QP/MS covers checked for all eight completed P3 components.
- M/J /38 Q1 pendulum experiment uses measurement, repeated readings, table, graph and gradient/intercept analysis; Q2 steel-ball timing uses measurement, uncertainty, conclusions and evaluation/improvements.
- All P3 records use the existing Workload Manager practical-skill tree (3 chapters, 11 topics), not Physics theory chapters.

### Current code/test totals
- Question map: 770 records — Physics 546, Maths 187, CS 37.
- Exact map tests assert Q1/Q2 counts, exact QP URLs and P3 topic assignments for all completed variants.
- Browser test checks graph-construction filtering across all seven M/J P3 variants (31–35, 37, 38).
- Latest branch HEAD: `2486f19d654ff96fe9ce909bed12009e8cdafcb7`.
- Latest code/test commit: `bde22b1293365791ef49b1f06a65026ac1999219`.
- Workflow run `47569547732` is in progress on the latest code/test commit. The preceding failure on `0a827538d435ac0abf33bff7720799c4051d55a3` was a stale expected map total before the P3 /38 tests updated it. Inspect the latest run before claiming success.

### Exact next actions
1. Check run `47569547732` and inspect all map/browser test logs.
2. Map Physics P3 O/N/25 variants 31, 33, 34, 35, 36, 37 and 38. Each QP/MS pair must be opened and Q1/Q2 practical skills classified individually.
3. After Physics P3, complete CS P1/P2 2025.
4. Do not start 2024 until all 2025 sessions, components and variants are reconciled.
5. Update this file and the audit after each batch with exact SHA, workflow state, counts and next variant.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete.
- Physics P3 F/M /33 and all listed M/J variants complete; do not duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P3 O/N variant 31 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33, /34, /35, /37, /38: Q1/Q2 mapped.
- O/N /31: Q1/Q2 mapped.
- Exact QP/MS covers checked for all nine completed components.
- O/N /31 Q1 coupled-spring investigation maps to measurement, data collection, tables, graph construction and graph analysis; Q2 paper-cylinder investigation maps to measurement, calculations, conclusions, uncertainty and evaluation.
- Existing P3 Workload Manager skill topics are used throughout.

### Current code/test totals
- Question map: 772 records — Physics 548, Maths 187, CS 37.
- Exact map tests assert both question numbers, exact QP source and P3 topic-level mapping for O/N /31.
- Browser test now switches to the P3.2 chapter before selecting graph-construction topic 2.3; it checks the M/J graph set and O/N /31 Q1.
- Latest branch HEAD: `3b9f4ceba02399dd6be157098d59bd3e1d445c1a`.
- Latest code/test commit: `aed5969f0f69f486e7bf71c7c0d6c50ee3913ef6`.
- Workflow run `47569665657` is in progress on the latest code/test commit. Earlier runs were cancelled by subsequent commits; one earlier failure was a stale map total before P3 O/N /31 was included. Inspect this run's full logs before claiming success.

### Exact next actions
1. Check run `47569665657` and inspect map/browser tests.
2. Map Physics P3 O/N/25 variants 33, 34, 35, 36, 37 and 38.
3. Complete CS P1/P2 2025 after P3.
4. Do not start 2024 until all 2025 subjects, papers, sessions and variants are reconciled.
5. Update this file and the audit after each batch with exact SHA, CI state, totals and next variant.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete.
- Physics P3 F/M /33, M/J /31–/35,/37,/38 and O/N /31 complete; do not duplicate.


## Question Vault checkpoint — 6 December 2026 (Physics P3 O/N variant 33 added)

Current PR #34 remains draft, unmerged and undeployed.

### Physics P3 verified components
- F/M /33: Q1/Q2 mapped.
- M/J /31, /32, /33, /34, /35, /37, /38: Q1/Q2 mapped.
- O/N /31 and /33: Q1/Q2 mapped.
- Exact QP/MS covers checked for all ten completed components.
- O/N /33 Q1 pendulum-on-board uses measurement, repeated data, table, graph and graph analysis. Q2 LED/LDR uses apparatus, measurement, data recording, conclusions and uncertainty; no unsupported evaluation tag.
- All P3 records use the existing practical-skill tree, with no theory chapter labels.

### Current code/test totals
- Question map: 774 records — Physics 550, Maths 187, CS 37.
- Map tests assert exact Q1/Q2 counts, direct QP URLs and selected P3 skill classifications for O/N /33.
- Browser test checks graph construction across O/N /31 and /33 and the M/J variants.
- Latest branch HEAD: `295f29c3e7c76cd4fadde2a7efeac03258ec5725`.
- Latest code/test commit: `2fea9176b237e6ba5bfc3637e41a6b9e48f09093`.
- Workflow run `47569762330` is in progress on the latest code/test commit. Previous runs were cancelled by later commits, not failures. Inspect this run's full logs before claiming success.

### Exact next actions
1. Check run `47569762330` and inspect map/browser logs.
2. Map Physics P3 O/N/25 variants 34, 35, 36, 37 and 38.
3. Complete CS P1/P2 2025 after Physics P3.
4. Do not start 2024 until all 2025 subjects, papers, sessions and variants are reconciled.
5. Update this file and the audit after each batch with exact SHA, CI state, totals and next component.

### Do not repeat completed work
- Maths P1/P4 2025 complete.
- Physics P1/P2 2025 complete.
- Physics P3 F/M /33, all listed M/J variants, and O/N /31,/33 complete; do not duplicate.


---

# ACTIVE RESUME CHECKPOINT — 6 December 2026 (authoritative; read this first)

This block supersedes older checkpoints above wherever they disagree. It was written after checking the current PR branch files, not from memory.

## Repository state
- Repository: `jalal2431/StudyHub`
- Active branch: `vault/2025-yearly-expansion`
- Draft PR #34: https://github.com/jalal2431/StudyHub/pull/34
- PR is open, draft, unmerged and undeployed.
- Branch HEAD at checkpoint: `38755ef402ace9b912a79d23b9c1f116e2114d0f`.
- Latest Actions run at checkpoint: `47569865248`, on that HEAD, still in progress. Do not call it passed or failed until its final conclusion and logs have been inspected.

## Question Vault status — exact current map state
- Map has **776 records**: Physics **552**, Maths **187**, Computer Science **37**. These totals are asserted in `topical-map-tests.js`.
- Maths P1 and P4 2025: marked complete in prior checkpoints; do not re-add those references.
- Physics P1 and P2 2025: marked complete in prior checkpoints; do not re-add those references.
- Physics P3 2025 currently has question-level practical-skill maps for:
  - F/M: `33`
  - M/J: `31, 32, 33, 34, 35, 37, 38`
  - O/N: `31, 33, 34`
- Each listed P3 component currently has Q1 and Q2 (22 question references total). All use the existing Workload Manager practical-skill topic tree. The matching map tests assert question counts, question numbers, QP URLs and selected skill tags. The audit contains detailed paper-by-paper notes and exact QP/MS links for these variants.
- **Do not assume the remaining P3 variants exist or are missing solely from the catalogue pattern.** The next listed O/N inventory variants still requiring research/verification are `35, 36, 37, 38`; verify the session inventory and exact paper endpoints before adding.
- CS P1/P2 2025 has not yet been expanded beyond its baseline records; it is the next subject after Physics P3 is fully reconciled.

## Files to continue from
1. `useful-tools/topical-navigator/topical-map.js` — actual records; inspect existing keys before every append.
2. `useful-tools/topical-navigator/topical-map-tests.js` — expected total currently 776; expected subject counts Physics 552 / Maths 187 / CS 37. Update assertions with every addition.
3. `useful-tools/topical-navigator/topical-browser-tests.js` — browser filtering coverage.
4. `question-vault/2025-audit.md` — detailed paper evidence, endpoint links and per-component classifications.
5. This file — authoritative resume checkpoint; update it immediately after each completed paper/batch and before moving to the next.

## Exact next actions (resume here)
1. Inspect Actions run `47569865248` and its map/browser test logs. If it was superseded/cancelled, inspect the newest run for the current HEAD.
2. Finish the Physics P3 O/N/25 inventory reconciliation, starting with variants `35, 36, 37, 38`. For each, open the exact QP and matching MS, confirm cover/component/session, classify Q1 and Q2 against actual practical skills, then update map + data tests + browser test as relevant + audit + this progress file in the same batch.
3. When Physics P3 is complete, expand CS P1 and P2 for all verified 2025 sessions/variants.
4. Reconcile all of 2025 before beginning 2024.
5. Keep PR #34 draft. Do not merge or deploy without the user's explicit go-ahead.

## Mandatory checkpoint protocol
After **every completed paper or coherent batch**, before starting another:
1. Update `question-vault/2025-audit.md` with exact evidence and QP/MS URLs.
2. Update `topical-map.js` and its exact count/coverage assertions.
3. Run/trigger validation and record the actual run ID and current state.
4. Update this file with completed variants, current totals, exact branch HEAD, CI status and the single next task.
5. Re-fetch the branch HEAD before writing if other commits may have landed. Never append using stale file SHAs; always fetch the latest file and SHA first.
6. Never overwrite/rebuild the map from a stale snapshot. Before adding, inspect existing composite keys `subject:paper:year:session:component:question` and skip keys already present.
7. If the work session is interrupted, resume from this block and inspect current GitHub state first. Do not redo a listed completed component.

## Connection interruption note
The earlier "connection interrupted" messages have no diagnostic detail available to me, so I cannot reliably attribute them to the user's network. Long multi-call work sequences can be interrupted at the session/tool layer. To reduce lost work, make small, independently committed batches and write this checkpoint immediately after each batch rather than doing a long uncheckpointed run.


## Immediate follow-up — Paper 3 browser regression corrected (6 Dec 2026)

- The first latest CI run `47569865248` failed at browser acceptance line 108, not in map-data validation. The stale assertion expected zero Paper 3 topical results, which ceased to be true once verified P3 question maps were added.
- Updated the assertion to require at least one initial P3 result and verify that every displayed result is a 9702/3x/2025 question reference. This preserves the intent (do not show unrelated/unverified paper references) without rejecting the new verified mappings.
- An intermediate edit used an incorrectly escaped regular expression; run `47570084224` failed on that intermediate commit. It has been replaced with a simpler string-based check to avoid regex escaping.
- Latest browser-test fix commit / current branch HEAD at this checkpoint: `71d0adeaa0204e1af90d11dfe39cf08a7e8144c0`.
- Latest observed run before that fix: `47570084224` (failure on prior commit `7ce00220a0ec6c0208573031184af58ed110c943`). A workflow for the current HEAD may still be queued; check Actions before claiming validation.
- No question-map records were changed in this regression fix. Current asserted totals remain 776 (Physics 552, Maths 187, CS 37).
- Resume by checking the workflow for `71d0adeaa0204e1af90d11dfe39cf08a7e8144c0`; inspect the full browser-test log. Then continue Physics P3 O/N inventory from /35, /36, /37, /38. Do not repeat O/N /31, /33 or /34, nor any M/J/F/M P3 variants listed in the authoritative checkpoint above.


### Checkpoint metadata correction
- The follow-up checkpoint itself was committed after the browser-test fix. Therefore the **current branch HEAD is now** `e590e948c2b9b3c67acbc79ecae85b33473c6a6f` (progress-document-only commit after browser-test fix `71d0adeaa0204e1af90d11dfe39cf08a7e8144c0`).
- Workflow `47570112857` is validating code commit `71d0adeaa0204e1af90d11dfe39cf08a7e8144c0` and was in progress when checked. Check the latest run after this documentation-only commit as well.


## Verified Physics P3 O/N 2025 batch — 6 December 2026

- Audited the actual PR branch `vault/2025-yearly-expansion` (PR #34), not the similarly named feature branch.
- Confirmed O/N Mechanics variants 41, 42, 43 and 45 were already complete; no duplicate mapping was added.
- Opened the exact QP and matching MS PDFs for Physics 9702/35, /36, /37 and /38, O/N 2025. Mapped both printed questions for each component to the existing Paper 3 practical-skills syllabus IDs.
- Updated `useful-tools/topical-navigator/topical-map.js`, `topical-map-tests.js`, `topical-browser-tests.js`, and `question-vault/2025-audit.md`.
- Expected total: 784 question references (Physics 560, Maths 187, CS 37); eight new Physics P3 records.
- Regression assertions now cover Q1/Q2 for all four components and the O/N P3 graph-match browser check expects seven variants (31, 33–38).
- The previous P3 browser assertion fix is already validated by successful run 47570169548 on parent commit f76d10d. This new batch is not validated until its own CI run completes.
- This batch is committed atomically with the source, focused tests, browser test and audit. Code/audit/test batch commit: `b7df8f2911387eba881c578978cb4b0037794e09`. GitHub Actions run `47571311997` was created for this commit and was queued at the time of this checkpoint; its final result must be checked before this batch is called validated. No merge or deployment performed.


## Verified CS Paper 1 batch — 6 December 2026

- Confirmed the prior full 2025 Physics P3 inventory is mapped: F/M /33; M/J /31, /32, /33, /34, /35, /37, /38; O/N /31, /33, /34, /35, /36, /37, /38. Each component has Q1 and Q2 references using the practical-skills tree.
- Latest full Useful Tools CI run before this batch: 47571336118 on code commit b7df8f2911387eba881c578978cb4b0037794e09, conclusion SUCCESS. All data, syntax and Playwright browser acceptance steps passed.
- Opened and checked exact QP and matching MS covers for 9618/11 M/J 2025 and O/N 2025; inspected the numbered question content and mapped all eight M/J questions and all ten O/N questions to existing Paper 1 topic IDs.
- Updated map, map tests, browser tests, 2025 audit and this progress ledger.
- New expected totals: 802 references — Physics 560, Maths 187, Computer Science 55. This batch adds 18 CS P1 references.
- CI for this new batch has not yet run. The next action is inspect its run and resolve any failures before adding another CS component.
- No merge or deployment performed.


### CS P1 batch validation correction — 6 December 2026

- CI run 47572530094 for code commit 6fa7e84561bdd6b03d684cfda96a9bdfd9b381a9 failed at topical-map-tests.js line 51.
- The map itself had the expected 802 total and subject distribution Physics 560 / Maths 187 / CS 55. A second pre-existing hard-coded distribution assertion still expected CS 37, so the new 18 CS references were correctly counted but the old assertion was stale.
- Updated that exact assertion from CS 37 to CS 55. No mapping records or topic assignments changed in this fix.
- The run stopped before browser acceptance tests; full validation remains pending for the next commit.
- Failure log: https://github.com/jalal2431/StudyHub/actions/runs/47572530094


### CS P1 browser regression follow-up — 6 December 2026

- CI run 47572590335 validated the 802-record map and all data-level checks; Workload Manager browser tests passed.
- Topical Navigator browser acceptance then failed on assertions that predated the newly added 9618/11 M/J mapping: it expected no 1.2 Graphics result, one CPU search result, seven M/J CS P1 results, and a /12 QP link as the first result.
- Corrected those expectations to reflect the new verified data: M/J /11 Q3 is a bitmap-graphics match; the CPU topic/search includes M/J /11 Q6 and /12 Q1; the M/J Paper 1 result count is now 15; the first component link is /11.
- This is a test expectation correction only. No question mappings or topic assignments were changed.
- CI run 47572590335: https://github.com/jalal2431/StudyHub/actions/runs/47572590335
- The next run must confirm the updated browser suite and full workflow.


### Tree-base correction — 6 December 2026

- The browser assertion update commit eaeb3431bea7ec8c784df0700c1ec482bd0bb86f was accidentally created using the prior commit's tree as its base instead of its direct parent's tree.
- This unintentionally restored the earlier CS subject-count assertion (37) even though the previous fix commit a5a896eb5650fd67d067e43c57cc9fedf6d3521a had correctly changed it to 55.
- Re-applied the CS 55 assertion against the actual current branch files and built this commit from the current HEAD tree. This preserves the browser-test changes and all question-map additions.
- CI run 47572681550 exposed this regression at the subject distribution assertion before browser tests began.


### Live-versus-branch Question Bank audit — 6 December 2026

- User-reported live Maths counts: 53 verified Paper 1 question references overall; 40 Paper 4 references overall; in 2025, seven Mechanics references and 32 Paper 1 references. These UI figures were reported by the user and have not been independently reproduced in a live browser during this audit.
- Independently inspected the repository's current `main` map and regression assertions. Main commit: `65a3ebe141bfadfa094693289db8b63e6bdd8d74`. Its map test asserts 321 total records: Physics 217, Maths 67 and Computer Science 37. It does not contain the 2025 expansion batch from PR #34.
- The expanded 802-record map (Physics 560, Maths 187, CS 55) is present on `vault/2025-yearly-expansion`, HEAD `4252e165d92eb04aa7c5a10c92156f1b3b7a6d37`, under open PR #34. PR #34 is not merged; therefore these branch counts must not be described as live-site counts.
- Correction to earlier status messages: 802 is the branch's map/test total, not the current live Question Bank count. The earlier statement that 802 references were available on the live site was incorrect.
- Latest full CI run `47572742660`: data/map checks and Workload Manager browser tests passed; Topical Navigator browser tests failed at line 218 because a strict locator found two valid CS Paper 1 PDF links (/12 and /11). The assertion incorrectly assumed only one link and attempted to read a single href.
- Fixed the browser assertion to collect all matching QP hrefs and assert that the audited /11 PDF is among them. This is a test-only correction; no question mappings changed.
- No merge, Pages deployment or production push performed. Re-run the complete workflow and confirm the actual deployed site after the branch passes; obtain explicit user approval before merging PR #34.


- Follow-up checkpoint: browser-link assertion fix committed as `8aafdd327e0245a76cd21ecec0d38c397f4976f1`. The branch ref is updated and PR #34 points to this commit. No Actions run was returned for this SHA at the time of this note; do not claim the correction is validated until a new full workflow run is visible and passes.


## Post-merge Question Bank verification — 6 December 2026

- PR #34 was merged by squash into `main`: merge commit `dc2e71582482ea08b036e9602255f066217ff6fc`. PR state is closed/merged.
- Post-merge GitHub Actions run `47574215115` completed successfully. The map-vs-catalogue regression, topical-map data tests, Workload Manager browser tests, Topical Navigator browser acceptance tests and Study Timer browser tests all passed.
- The live GitHub Pages Topical Navigator was fetched after merge. With its default Mathematics → Paper 1 selection, the rendered counter reads **117 verified question references**.
- Independently counted the current `main` Maths records from the actual map data and grouped by paper/year/session/component: Paper 1 = **117** records; Paper 4 = **70** records. The UI's filtering logic includes all allowed components and applies year/session/topic filters to this map.
- 2025 Maths records across all sessions/components: Paper 1 = **96** (M/J 42, F/M 11, O/N 43); Paper 4 = **63** (F/M 7, M/J 28, O/N 28). These are computed from the merged map data; a live browser interaction with the year selector was not possible in this session, so the interactive 2025 count is not independently observed.
- The user's earlier observed counts (P1 53, P4 40; 2025 P1 32 and Mechanics 7) do not match the current merged map. The live default P1 counter now reads 117. The 2025 Mechanics count of 7 matches the single F/M /42 component, not all 2025 P4 components. Need compare the exact UI filter selections if the discrepancy persists.
- Found a stale static badge on the Useful Tools landing page still showing 225 references. Updated it to **802 mapped question references**, matching the merged regression-tested map total. Used “mapped” rather than implying all mappings are fine-grained topic-level; some Physics P1/P2 references are chapter-level and visibly labelled as such.
- The total map assertions remain 802: Physics 560, Maths 187, Computer Science 55. Maths splits into P1 117 and P4 70.
- No further question-map data was changed in this checkpoint. Next: validate the updated landing-page badge with CI, then continue filling missing year/session/variant coverage using exact QP/MS inspection and update this ledger after each batch.

- Deployment follow-up: GitHub Pages build/deploy run `47574542905` completed successfully for commit `3d8ef90577124880b612c1ce9e48b8f30f86e9b3`. Re-read the live Useful Tools landing page after deployment: the Topical Navigator card now displays **802 mapped question references**. Re-read the live Topical Navigator counter: default Mathematics P1 displays **117 verified question references**, matching the map and the code's filter logic.


### CS Paper 1 /13 M/J 2025 mapping batch — 6 December 2026

- Merged PR #34 is live on `main` at `dc2e71582482ea08b036e9602255f066217ff6fc`; post-merge CI passed. A subsequent Useful Tools landing-page badge refresh was committed at `3d8ef90577124880b612c1ce9e48b8f30f86e9b3` and GitHub Pages deployment run `47574542905` succeeded. The progress-only follow-up commit is `7a6f308d0d409e8a61566e1ff66f5155f4b66d7f`.
- Verified the exact 9618/13 M/J/25 QP and matching MS PDFs. The QP cover confirms 9618/13 Paper 1 Theory Fundamentals, May/June 2025, 75 marks; the MS cover confirms the same variant/session and maximum mark.
- Inspected all seven numbered questions and added seven mappings: Q1 data representation/graphics/sound; Q2 hardware and CPU architecture; Q3 networks, translators, data security and ethics; Q4 logic circuits; Q5 assembly and bit manipulation; Q6 databases/DBMS/SQL; Q7 binary data representation.
- Updated the map, map regression tests, browser acceptance assertions, 2025 audit and this ledger. Expected total is now **809** mapped question references: Physics 560, Maths 187, CS 62. CS P1 M/J/25 now has 22 references across /11 (8), /12 (7) and /13 (7).
- Next full CI must validate the 809-record map and browser counts before another component is added. No deployment or merge was performed for this new batch; it is a direct main-branch change and will publish through Pages after the workflow succeeds.

- CI correction note for CS /13 M/J/25 batch: run `47574842770` failed before browser tests because a second aggregate assertion near the end of `topical-map-tests.js` still expected CS 55 after the new seven /13 questions raised CS to 62. Updated that exact remaining assertion to 62; no map records changed. Re-run full CI before proceeding.


### CS P1 /13 M/J/25 validation and deployment — 6 December 2026

- Corrected the remaining stale CS aggregate assertion from 55 to 62 in commit `c74361117fefcbad7d3217821b7c628d99f2f545`; no mapping data changed in the correction.
- Full Useful Tools regression workflow run `47574891792` completed with conclusion **success** for that commit.
- GitHub Pages build/deployment run `47574891219` also completed with conclusion **success** for the same commit.
- The /13 mapping batch is therefore CI-validated and deployment workflow completed. A fresh interactive live UI verification of the newly added /13 filters was not performed; do not claim that specific browser interaction was observed.
- Current map totals: **809** records — Physics 560, Maths 187, Computer Science 62. CS P1 M/J/25 includes /11 (8), /12 (7), /13 (7) = 22 question references.
- Next: reconcile the remaining 2025 Computer Science P1/P2 components from the audit. Open each exact QP and matching MS, inspect every numbered question, then update map/tests/audit/progress in one small batch. Do not start 2024 until 2025 is reconciled.


### CS Paper 1 /12 O/N/25 mapping batch — 6 December 2026

- Verified exact QP and matching MS covers for 9618/12 October/November 2025 (Paper 1 Theory Fundamentals, 75 marks) and inspected all eleven numbered questions against the matching mark scheme.
- Added eleven question-level topic mappings using existing 9618 Paper 1 syllabus IDs. Coverage includes verification/data integrity, ethics and ownership, CPU/assembly, databases/SQL, networks/security, data representation and multimedia, cloud/touchscreen/utility software, logic circuits, translators/digital signatures, and hardware in a control-system context.
- Updated the 2025 audit, map regression tests and Topical Navigator browser acceptance. Expected map total: **820** references — Physics 560, Maths 187, Computer Science 73. CS P1 O/N/25 now has 21 question references across /11 (10) and /12 (11); /13 remains to be audited.
- This batch is committed to main as one coherent source/data/test/audit checkpoint. CI and Pages deployment must be checked before calling it validated or live.
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_12.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_ms_12.pdf


- CI correction for CS /12 O/N/25 batch: run `47575285301` reached the topical-map regression test and failed only at the final aggregate assertion, which still expected CS 62. The map total and per-subject distribution assertions earlier in the file had already confirmed 820 total and CS 73; the final duplicate assertion was stale. Updated that final assertion to 73; no question mappings changed. Re-run the full workflow before adding another paper.


- CI follow-up for CS /12 O/N/25: after the aggregate assertion was corrected, map/catalogue validation passed at 820 total (Physics 560, Maths 187, CS 73). The run then stopped at the JavaScript syntax check because the browser-test assertion used `await` inside a non-async `.every()` callback. Rewrote it to read the results text once into a local variable before checking both question references. No mapping data changed. Rerun full CI.


### CS Paper 1 /13 O/N/25 mapping batch — 6 December 2026

- Opened and checked the exact 9618/13 October/November 2025 question paper and matching mark scheme. Both covers confirm Paper 1 Theory Fundamentals and 75 marks. Inspected all eight numbered questions and cross-checked topic coverage against the MS.
- Added eight topic-level question references using existing 9618 Paper 1 syllabus IDs. Topics include sound/character representation, binary and multimedia data, logic circuits, LAN and ROM, relational databases/SQL/DBMS security, CPU/assembly, AI ethics/video/data integrity/validation/storage, and translators/libraries/licensing/OS management.
- Updated 2025 audit coverage, map regression assertions and Topical Navigator browser expectations. New expected total: **828 references** — Physics 560, Maths 187, Computer Science 81. CS P1 O/N/25 now covers /11 (10), /12 (11), /13 (8) = **29 questions**.
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_13.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_ms_13.pdf
- Previous CS /12 batch full CI and Pages deployment succeeded (run `47575385773` and `47575384693`). The /13 O/N batch was later validated by CI run `47575754041` and Pages run `47575753176`; see the validation checkpoint below.


- CI correction for CS /13 O/N/25: run `47575713514` confirmed the map total and per-subject distribution assertions at 828 total (Physics 560, Maths 187, CS 81), then failed at the duplicate final aggregate assertion, which still expected CS 73. Updated that final assertion to 81; no mapping data changed. The corrected rerun `47575754041` and Pages deployment `47575753176` both succeeded.


### CS Paper 2 /22 M/J/25 mapping batch — 6 December 2026

- Previous CS P1 /13 O/N/25 batch completed full regression and Pages workflows successfully: CI run `47575754041`, Pages run `47575753176`; browser acceptance tests passed.
- Verified exact 9618/22 M/J/25 QP, matching MS and companion insert. QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Insert cover confirms same component/session and contains pseudocode function/operator references. Inspected all seven numbered questions against the MS and insert.
- Added seven topic-level mappings using existing Paper 2 syllabus IDs: program life cycles/maintenance, data types/arrays, design/testing, algorithms/selection/iteration, flowcharts and reverse array traversal, state transitions/files, linked-list ADT, searching and structured programming.
- Updated 2025 audit and Topical Navigator data/browser tests. New expected total: **835 references** — Physics 560, Maths 187, Computer Science 88. CS P2 M/J/25 now has 14 mapped questions across /21 (7) and /22 (7).
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_22.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_ms_22.pdf
- Exact insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_in_22.pdf
- Validation completed: CI run `47575929623` and Pages run `47575928648` both succeeded; see the validation section below.


### CS Paper 2 /22 M/J/25 validation and live-card correction — 6 December 2026

- Full Useful Tools regression workflow run `47575929623` completed successfully for commit `8df1c243f3938919e1d6269881670bfe02fcd05a`. The map test reported **835 verified references** (Physics 560, Maths 187, CS 88); the 965-record paper catalogue regression passed; Workload Manager browser tests passed 22 checks; Topical Navigator browser tests passed 91 checks; Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47575928648` completed successfully for the same commit.
- Live page inspection found the Useful Tools landing-card badge still said 802 after the map grew to 835. Updated that static badge to **835 mapped question references** in this follow-up commit. The Topical Navigator live page is serving the current page shell; its default Mathematics P1 view continues to show 117 verified question references. Browser acceptance validates the new CS P2 /22 behavior, but this browserless live read did not interact with the CS selectors.
- Current mapped total remains **835** (Physics 560, Maths 187, CS 88). The badge-only correction does not change map data.
- Next audit priority: CS Paper 2 remaining May/June /23 and October/November /21–/23 components. Verify exact QP, matching MS and any companion insert before mapping.


### CS Paper 2 /23 M/J/25 mapping batch — 6 December 2026

- Previous CS P2 /22 M/J/25 batch passed full CI run `47575929623` and Pages run `47575928648`; map regression reported 835 references, Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 91 checks and Study Timer browser tests passed 35 checks.
- Verified exact 9618/23 M/J/25 QP, matching MS and companion insert. All covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks; insert contains the pseudocode function/operator reference material. Inspected all seven numbered questions against the MS and insert.
- Added seven topic-level mappings using existing Paper 2 syllabus IDs: modular programming, data types, stack/list/queue ADTs, random algorithms, file processing, testing/walkthroughs, parity and string operations, structure charts, module parameters and date processing.
- Updated 2025 audit and Topical Navigator data/browser tests. New expected total: **842 references** — Physics 560, Maths 187, Computer Science 95. CS P2 M/J/25 now has 21 mapped questions across /21, /22 and /23 (7 each).
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_qp_23.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_ms_23.pdf
- Exact insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s25_in_23.pdf
- Validation completed: CI run `47576152147` and Pages run `47576151158` both succeeded; see the validation section below.


### CS Paper 2 /23 M/J/25 validation and 835-count badge deployment — 6 December 2026

- CS P2 /23 full regression workflow run `47576152147` completed successfully for commit `b2a58dfb51b5b10025f3e71597487c88f3a0998d`.
- The map test reported **842 verified references** (Physics 560, Maths 187, Computer Science 95); the 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 91 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47576151158` completed successfully for the same commit.
- The separate landing-card correction commit `a3639fa289004be3a5a8919cd4889a7cac49b788` deployed successfully via Pages run `47576070541`; a live Browserless read confirms the Useful Tools card now says **835 mapped question references**. The subsequent /23 deployment contains the 842 map data; the landing-card number was then stale again by seven after /23. Next follow-up should update it to **842** in the same batch as the next source mapping, rather than creating an extra badge-only commit.
- CS P2 M/J/25 now has 21 topic-level question references across /21, /22 and /23 (7 each). Exact QP/MS/insert sources were checked for /22 and /23; the companion inserts were verified.
- Next audit priority: CS Paper 2 O/N/25 variants /21, /22 and /23. Inspect each exact QP, matching MS and companion insert where supplied, then map and update tests/audit/progress.


### CS Paper 2 /21 O/N/25 mapping batch — 6 December 2026

- Previous CS P2 /23 M/J/25 batch passed full CI run `47576152147`: 842 verified references (Physics 560, Maths 187, CS 95), catalogue checks passed, Workload Manager browser 22/22, Topical Navigator browser 91/91 and Study Timer browser 35/35. Pages deployment run `47576151158` succeeded.
- The Useful Tools landing badge had been corrected to 835 and verified live after the previous batch; this batch advances the map to 850, so the static badge is updated to **850 mapped question references** in the same commit.
- Verified exact 9618/21 O/N/25 QP, matching MS and companion insert. All covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Inspected all eight numbered questions against the MS and insert.
- Added eight topic-level mappings using existing Paper 2 syllabus IDs: expressions/data types, testing/IDE debugging, flowcharts, records and arrays, file handling, searching, check-digit algorithms, state-transition and structure charts, and library-loan record/program design.
- Updated 2025 audit and Topical Navigator data/browser tests. New expected total: **850 references** — Physics 560, Maths 187, Computer Science 103. CS P2 O/N/25 /21 now has eight mapped questions.
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_21.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_ms_21.pdf
- Exact insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_in_21.pdf
- Validation completed: CI run `47576390635` and Pages run `47576389716` both succeeded; see the validation section below.


### CS Paper 2 /21 O/N/25 validation — 6 December 2026

- Full Useful Tools regression workflow run `47576390635` completed successfully for commit `902e6bbc54636255df1261810f7ea59dd183bab8`.
- The map test reported **850 verified references** (Physics 560, Maths 187, Computer Science 103); the 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 92 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47576389716` completed successfully for the same commit.
- A live Browserless read confirms the Useful Tools landing card now displays **850 mapped question references**.
- CS P2 O/N/25 variant /21 now has eight topic-level question references; the exact QP, matching MS and companion insert were checked.
- Next audit priority: CS Paper 2 O/N/25 variants /22 and /23. Inspect each exact QP, matching MS and companion insert where supplied, then map and update tests/audit/progress.


### CS Paper 2 /22 O/N/25 mapping batch — 6 December 2026

- Previous CS P2 /21 O/N/25 batch passed full CI run `47576390635`: 850 verified references (Physics 560, Maths 187, CS 103), catalogue checks passed, Workload Manager browser 22/22, Topical Navigator browser 92/92 and Study Timer browser 35/35. Pages deployment run `47576389716` succeeded; the live landing card displayed 850.
- Verified exact 9618/22 O/N/25 QP, matching MS and companion insert. All covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Inspected all eight numbered questions against the MS and insert.
- Added eight topic-level mappings using existing Paper 2 syllabus IDs: data types and pseudocode constructs, arrays and flowcharts, text-file redesign, valid-score arrays, program life cycle and acceptance testing, string comparison functions, structure charts and module design, library-loan records and file/archive extensions.
- Updated 2025 audit and Topical Navigator data/browser tests. New expected total: **858 references** — Physics 560, Maths 187, Computer Science 111. CS P2 O/N/25 now has 16 mapped questions across /21 and /22 (8 each).
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_22.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_ms_22.pdf
- Exact insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_in_22.pdf
- Validation completed: CI run `47576585028` and Pages run `47576583848` both succeeded; see the validation section below.


### CS Paper 2 /23 O/N/25 mapping batch — 6 December 2026

- Previous CS P2 /22 O/N/25 batch passed full regression workflow `47576585028` and Pages deployment `47576583848`; browser acceptance for Workload Manager, Topical Navigator and Study Timer succeeded. The 850-reference baseline and all prior P2 O/N /21 tests passed.
- Verified exact 9618/23 O/N/25 QP and matching MS. Both covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks; inspected all eight numbered questions against the MS. The companion insert was confirmed via its indexed text page after direct PDF retrieval failed in the document viewer; this limitation is recorded in the audit.
- Added eight topic-level mappings using existing Paper 2 syllabus IDs: subroutines/functions, file/array algorithms, stack ADT, delimited string parsing, CASE tracing, check-digit testing, state-transition and structure charts, library-loan records/search/archive.
- Updated 2025 audit and Topical Navigator data/browser tests. New expected total: **866 references** — Physics 560, Maths 187, Computer Science 119. CS P2 O/N/25 now has 24 mapped questions across /21, /22 and /23 (8 each).
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_qp_23.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w25_ms_23.pdf
- Companion insert text page: https://dynamicpapers.com/paper/2015/09/9618_w25_in_23/
- The static Useful Tools landing-card badge is updated to **866 mapped question references** in this same commit.
- Validation completed: CI run `47576764314` and Pages run `47576763292` both succeeded; see the validation section below.


### CS Paper 2 /23 O/N/25 validation and 866-count badge deployment — 6 December 2026

- Full Useful Tools regression workflow run `47576764314` completed successfully for commit `384819c80b1cfb15ae1b95ac2f47b9d81004fa80`.
- The map test reported **866 verified references** (Physics 560, Maths 187, Computer Science 119); the 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 93 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47576763292` completed successfully for the same commit.
- A live Browserless read confirms the Useful Tools landing card displays **866 mapped question references**.
- CS P2 O/N/25 now has all 24 questions mapped across /21, /22 and /23 (8 each). The /23 companion insert was verified through its indexed text page after the direct PDF viewer request failed; this limitation is documented in the audit.
- 2025 Computer Science Paper 2 mapping is now complete across M/J and O/N variants /21, /22 and /23. Current subject totals: Physics 560, Maths 187, CS 119.
- Next audit phase: assess 2024 CS P1/P2 mapping quality and identify any 2024 components still represented only at chapter level. Continue exact QP/MS inspection before replacing any existing entries; update tests, audit and progress in the same small batch.


### 2024 CS P1/P2 source and mapping audit — 6 December 2026

- Replaced the two existing 2024 PaperStreak page references with exact PapaCambridge QP PDF sources after opening the matching question papers and mark schemes.
- Re-audited all eight questions in 9618/12 M/J/24 Paper 1 and 9618/22 M/J/24 Paper 2. Corrected P1 Q5 to include the processor addressing-mode syllabus area and refined the P2 topic assignments across constructs, flowcharts, records/arrays, error types, string/file handling, decomposition, state transitions and staged text-file processing.
- Verified the exact P2 companion insert and its pseudocode function references.
- Added `question-vault/2024-audit.md` documenting sources, question-level coverage and unverified 2024 component gaps. Current map total remains **866** (Physics 560, Maths 187, CS 119); no references were added or removed in this source/mapping-quality correction.
- Added map regression assertions for all 16 existing 2024 questions, exact QP source URLs and representative syllabus-topic assignments.
- Exact P1 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_12.pdf
- Exact P2 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_in_22.pdf
- This audit batch is committed separately; CI and Pages deployment still need verification.


### 2024 CS source audit validation — 6 December 2026

- Full Useful Tools regression workflow run `47577016918` completed successfully for commit `11e92120614f01f0487dcac396bd50da70d3c53c`.
- The map test remained at **866 verified references** (Physics 560, Maths 187, Computer Science 119); all direct QP/MS reference checks passed. The 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 93 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47577016184` completed successfully for the same commit.
- The 2024 audit corrected the two currently indexed 2024 CS components to exact QP PDF sources and refined topic assignments; it did not add or remove references. Added `question-vault/2024-audit.md` with the inspected QP/MS/insert sources and the remaining 2024 component gaps to investigate.
- The 2025 CS P2 /22 O/N batch's earlier pending marker is resolved: CI `47576585028` and Pages `47576583848` succeeded; map total 858, Workload Manager browser 22, Topical Navigator browser 92, Study Timer browser 35.
- The 2025 CS P2 /23 O/N batch's earlier pending marker is resolved: CI `47576764314` and Pages `47576763292` succeeded; map total 866, Workload Manager browser 22, Topical Navigator browser 93, Study Timer browser 35.
- Current map totals remain **866** — Physics 560, Maths 187, Computer Science 119.
- Next: verify the 2024 component gaps from actual QP/MS availability, beginning with the other 2024 M/J Paper 1 and Paper 2 variants. Do not infer a paper exists solely from variant numbering.


### 2024 CS Paper 1 /11 and /13 M/J mapping batch — 6 December 2026

- Verified exact 9618/11 and 9618/13 May/June 2024 question papers and matching mark schemes. Both QP/MS pairs confirm Paper 1 Theory Fundamentals, 75 marks. Inspected all eight /11 questions and all seven /13 questions against the matching MS.
- Added 15 topic-level references using existing 9618 Paper 1 syllabus IDs. /11 covers logic circuits, embedded systems, flash memory, audio/streaming, translators, processor architecture/addressing, security/verification, databases/SQL, binary and networking. /13 covers data representation, graphics/compression, processor architecture/addressing, databases/SQL, networks/cloud, logic circuits, sensors/AI/control/touchscreens, libraries and data integrity/security.
- Updated 2024 audit and map/browser regression assertions. Current expected total: **881 references** — Physics 560, Maths 187, Computer Science 134. CS Paper 1 M/J/24 now covers /11 (8), /12 (8), /13 (7) = **23 questions**.
- Exact /11 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_11.pdf
- Exact /13 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_13.pdf
- Full Useful Tools regression workflow 47582983855 passed; Topical Navigator data tests confirmed 1196 references (560 Physics, 187 Maths, 449 CS), and the browser suite passed 121 checks. GitHub Pages deployment 47582982675 also succeeded.


- CI follow-up for 2024 CS Paper 1 /11 and /13 batch: run `47577215128` correctly computed the map as **881** references, but the aggregate regression assertions still expected 866 total and CS 119. Updated the expected total to 881 and Computer Science count to 134; no question-map records changed. The first failure occurred at the aggregate count before any browser tests. Rerun the full workflow.


### 2024 CS Paper 1 /11 and /13 M/J validation — 6 December 2026

- Corrected the initial stale aggregate assertion (the map correctly grew to 881 while the test still expected 866) in commit `f459ac9e2178523ffc4cc8057f4f89b091f196f2`; no question-map records changed in that correction.
- Full Useful Tools regression workflow run `47577286590` completed successfully for commit `f459ac9e2178523ffc4cc8057f4f89b091f196f2`.
- The map test reported **881 verified references** (Physics 560, Maths 187, Computer Science 134); all direct QP/MS checks passed. The 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 93 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47577286099` completed successfully for the same commit.
- 2024 CS Paper 1 M/J coverage is now /11 (8), /12 (8), /13 (7) = **23 question references**. The 2024 audit file records the exact QP/MS sources and remaining components to investigate.
- Current totals: **881** — Physics 560, Maths 187, Computer Science 134.
- Next audit target: 2024 Paper 2 May/June variants /21 and /23. Inspect exact QP, matching MS and companion inserts before adding topic-level mappings.


### 2024 CS Paper 2 /21 and /23 M/J mapping batch — 6 December 2026

- Previous 2024 CS P1 /11 and /13 M/J batch passed full CI run `47577286590` and Pages run `47577286099`: 881 references (Physics 560, Maths 187, CS 134), Workload Manager browser 22, Topical Navigator browser 93 and Study Timer browser 35.
- Verified exact 9618/21 and 9618/23 May/June 2024 QP, matching MS and companion inserts. Both QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Inspected all eight questions in each component against the MS and insert.
- Added 16 topic-level mappings using existing Paper 2 syllabus IDs. /21 covers data types/naming, flowcharts, linked-list ADT, array algorithms, string-array processing, error handling, right-angle function precision, abstraction/structure charts and staged file processing. /23 covers modularisation, expressions, text files/arrays, records, flowchart validation, sentinel algorithms, array initialisation, file-based progress bars, module hierarchy and 2D-array parsing.
- Updated 2024 audit and Topical Navigator tests. New expected total: **897 references** — Physics 560, Maths 187, Computer Science 150. CS P2 M/J/24 now covers /21 (8), /22 (8), /23 (8) = **24 questions**.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_in_21.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s24_in_23.pdf
- Updated the Useful Tools landing badge to **897 mapped question references**.
- CI and Pages deployment for this batch are pending verification.


### 2024 CS Paper 2 /21 and /23 M/J validation — 6 December 2026

- Full Useful Tools regression workflow run `47577516819` completed successfully for commit `9402f82486c1f5b7d33a69be5cee3dcd5fa4fc1a`.
- The map test reported **897 verified references** (Physics 560, Maths 187, Computer Science 150); all direct QP/MS references passed. The 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 93 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47577515993` completed successfully for the same commit.
- A live Browserless read confirms the Useful Tools landing card displays **897 mapped question references**.
- 2024 CS Paper 2 M/J coverage is now /21 (8), /22 (8), /23 (8) = **24 question references**. Exact QP/MS/insert sources were checked for /21 and /23.
- 2024 CS M/J coverage now includes all three P1 variants (23 questions) and all three P2 variants (24 questions). Remaining gaps to investigate are the 2024 O/N Paper 1 /11,/12,/13 and Paper 2 /21,/22,/23 components; verify actual QP/MS availability before mapping.
- Current totals: **897** — Physics 560, Maths 187, Computer Science 150.


### 2024 CS Paper 1 /11, /12 and /13 O/N mapping batch — 6 December 2026

- Verified exact 9618/11, /12 and /13 October/November 2024 question papers and matching mark schemes. All QP/MS covers confirm Paper 1 Theory Fundamentals, 75 marks. Inspected all eight /11 questions, nine /12 questions and nine /13 questions against the matching MS.
- Added 26 topic-level mappings using existing Paper 1 syllabus IDs: number representation, databases/SQL, CPU/memory/ports/storage, OS/backup/compression/IDE, sensors/logic/control, AI and software licensing, ethics/security, bitmap/vector graphics, processor addressing/bit manipulation, sound representation and WAN/networking.
- Updated 2024 audit and Topical Navigator tests. New expected total: **923 references** — Physics 560, Maths 187, Computer Science 176. CS P1 O/N/24 now covers /11 (8), /12 (9), /13 (9) = **26 questions**; all six 2024 P1 M/J+O/N variants now have 49 mapped questions total.
- Exact /11 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_11.pdf
- Exact /12 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_12.pdf
- Exact /13 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_13.pdf
- Updated the Useful Tools landing badge to **923 mapped question references**.
- CI and Pages deployment for this batch are pending verification.


### 2024 CS Paper 1 O/N /11, /12 and /13 validation — 6 December 2026

- Full Useful Tools regression workflow run `47577750078` completed successfully for commit `53c0dd978d416e483fdd4320fdbdace8bcbb110f`.
- The map test reported **923 verified references** (Physics 560, Maths 187, Computer Science 176); all direct QP/MS references passed. The 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 94 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47577749230` completed successfully for the same commit.
- A live Browserless read confirms the Useful Tools landing card displays **923 mapped question references**.
- 2024 CS Paper 1 O/N coverage is now /11 (8), /12 (9), /13 (9) = **26 questions**. Combined with M/J/24, all six 2024 Paper 1 variants now have 49 mapped questions.
- Current totals: **923** — Physics 560, Maths 187, Computer Science 176.
- Remaining 2024 gaps are Paper 2 O/N variants /21, /22 and /23. Verify exact QP, matching MS and companion inserts before adding mappings.


### 2024 CS Paper 2 /21, /22 and /23 O/N mapping batch — 6 December 2026

- Previous 2024 CS P1 O/N /11,/12,/13 batch passed CI `47577750078` and Pages `47577749230`: 923 references (Physics 560, Maths 187, CS 176), catalogue regression passed, Workload Manager browser 22, Topical Navigator browser 94 and Study Timer browser 35.
- Verified exact 9618/21, /22 and /23 October/November 2024 QP, matching MS and companion inserts. All QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Inspected all eight questions in each component against the MS and insert.
- Added 24 topic-level mappings using existing Paper 2 syllabus IDs: tax/clock algorithms, file processing, numeric validation, lifecycle/testing, dates and arrays, module/structure charts, grade-boundary processing, IDE/debugging, string masking, stack ADTs, timers, random selection, loyalty-card decomposition, records, linked lists and file restoration.
- Updated 2024 audit and Topical Navigator data/browser tests. New expected total: **947 references** — Physics 560, Maths 187, Computer Science 200. CS P2 O/N/24 now covers /21 (8), /22 (8), /23 (8) = **24 questions**; all six 2024 P2 M/J+O/N variants now have 48 questions total.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_in_21.pdf
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w24_in_23.pdf
- Updated the Useful Tools landing badge to **947 mapped question references**.
- CI and Pages deployment for this batch are pending verification.


### 2024 CS Paper 2 O/N /21, /22 and /23 validation — 6 December 2026

- Full Useful Tools regression workflow run `47578023156` completed successfully for commit `a6ebdab13860c7ed7ddd3650cffc08f5c57d5d72`.
- The map test reported **947 verified references** (Physics 560, Maths 187, Computer Science 200); all direct QP/MS references passed. The 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 96 checks, and Study Timer browser tests passed 35 checks.
- GitHub Pages deployment run `47578022535` completed successfully for the same commit.
- A live Browserless read confirms the Useful Tools landing card displays **947 mapped question references**.
- 2024 CS Paper 2 O/N coverage is now /21 (8), /22 (8), /23 (8) = **24 questions**. Combined with M/J/24, all six 2024 P2 variants now have 48 mapped questions.
- All six 2024 Computer Science P1 components and all six P2 components (M/J and O/N, /11-/13 and /21-/23) are now represented at question level. The 2024 audit documents exact QP/MS/insert sources, topic coverage and the no-copying policy.
- Current totals: **947** — Physics 560, Maths 187, Computer Science 200.
- Next audit phase: review 2023 Computer Science mapping/source coverage, starting with the existing entries and verifying exact QP/MS/insert links before adding missing components.


### 2023 CS Paper 1 /12 M/J source audit — 6 December 2026

- Verified exact 9618/12 M/J/23 question paper and matching mark scheme. Both covers confirm Paper 1 Theory Fundamentals and 75 marks; inspected all seven questions against the MS.
- Replaced the existing PaperStreak page source with the exact PapaCambridge QP PDF. Refined Q3 to include addressing modes, removed the incorrect addressing-mode tag from Q4 (which is binary/hex/one's-complement/shift representation), and added hardware architecture to Q5.
- Added map regression assertions for all seven question numbers, exact QP source and representative topic assignments; added a browser acceptance check for the seven live results.
- Added `question-vault/2023-audit.md` documenting the exact QP/MS sources and remaining 2023 component gaps. Map total remains **947** (Physics 560, Maths 187, CS 200); no references were added or removed.
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_12.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_12.pdf
- CI and Pages deployment for this audit batch are pending verification.


- CI correction for the 2023 CS source audit: run `47578224790` passed map/data validation and Workload Manager browser tests, then the Topical Navigator browser test failed because the new 2023 M/J check left the year selector at 2023 before switching only the session to O/N/2024. The test was therefore querying O/N/2023 while expecting O/N/2024. Reset the year selector to 2024 before switching session to `w`; no map data or expected counts changed. Rerun full CI.


### 2023 CS P1 /12 M/J source audit validation — 6 December 2026

- Corrected the first browser-test failure in commit `bab2eb97929346aafca4fb78552eb7b5ce77c50b`: the test now resets the year selector to 2024 before switching from the 2023 M/J view to the 2024 O/N view. No map data or expected totals changed.
- Full Useful Tools regression workflow run `47578321225` completed successfully; GitHub Pages deployment run `47578319972` also succeeded.
- The map test remained at **947 verified references** (Physics 560, Maths 187, Computer Science 200); the 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 97 checks, and Study Timer browser tests passed 35 checks.
- Replaced the existing 2023 CS P1 /12 PaperStreak source with the exact PapaCambridge QP PDF, verified the matching MS, corrected the addressing-mode tag on Q3 and removed an incorrect addressing-mode tag from the binary representation question Q4. Added 2023 audit documentation and map/browser assertions.
- Current totals remain **947** — Physics 560, Maths 187, Computer Science 200.
- Next audit phase: 2023 CS Paper 1 remaining M/J /11,/13 and O/N /11,/12,/13; then 2023 Paper 2 variants /21,/22,/23 across M/J and O/N. Verify each exact QP/MS and any companion insert before mapping.


### 2023 CS Paper 1 /11 and /13 M/J mapping batch — 6 December 2026

- Previous 2023 CS P1 /12 M/J source-audit batch passed CI `47578321225` and Pages `47578319972`: 947 references (Physics 560, Maths 187, CS 200), catalogue regression passed, Workload Manager browser 22, Topical Navigator browser 97 and Study Timer browser 35.
- Verified exact 9618/11 and /13 May/June 2023 QP and matching MS. Both QP/MS covers confirm Paper 1 Theory Fundamentals and 75 marks. Inspected all six /11 questions and all seven /13 questions against the matching MS.
- Added 13 topic-level mappings using existing Paper 1 syllabus IDs: bitmap/vector graphics and compression, DBMS/data integrity/SQL, OS/peripheral/utility management, binary representation, CCTV/AI/IP/subnetting, logic circuits, interrupts, WAN/mesh/thin-client networking, touchscreens/sound sampling, database normalization/validation, translators/licensing, digital signatures/network security and CPU/control-unit/F-E cycle.
- Updated 2023 audit and Topical Navigator data/browser tests. New expected total: **960 references** — Physics 560, Maths 187, Computer Science 213. CS P1 M/J/23 now covers /11 (6), /12 (7), /13 (7) = **20 questions**.
- Exact /11 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_11.pdf
- Exact /13 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_13.pdf
- Updated the Useful Tools landing badge to **960 mapped question references**.
- CI and Pages deployment for this batch are pending verification.


### 2023 CS Paper 1 /11 and /13 M/J validation — 6 December 2026

- Full Useful Tools regression workflow run `47578514745` completed successfully for commit `04bce0da01018777ee9dbbb164063fd908e22ff2`; GitHub Pages deployment run `47578514032` also succeeded.
- The map test reported **960 verified references** (Physics 560, Maths 187, Computer Science 213); the 965-record paper catalogue regression passed. Workload Manager browser tests passed 22 checks, Topical Navigator browser tests passed 97 checks, and Study Timer browser tests passed 35 checks.
- 2023 CS P1 M/J coverage is now /11 (6), /12 (7), /13 (7) = **20 questions**. Exact QP/MS pairs were checked for /11 and /13; the existing /12 exact QP/MS source audit is recorded in the previous checkpoint.
- Current totals: **960** — Physics 560, Maths 187, Computer Science 213.
- Next: 2023 CS Paper 1 O/N variants /11, /12 and /13; then Paper 2 M/J and O/N variants /21, /22 and /23. Verify each exact QP/MS and insert before mapping.


### 2023 CS Paper 1 /11, /12 and /13 O/N mapping batch — 6 December 2026

- Previous 2023 CS P1 M/J /11 and /13 batch passed CI `47578514745` and Pages `47578514032`: 960 references (Physics 560, Maths 187, CS 213), catalogue regression passed, Workload Manager browser 22, Topical Navigator browser 97 and Study Timer browser 35.
- Verified exact 9618/11, /12 and /13 October/November 2023 QP and matching MS. All QP/MS covers confirm Paper 1 Theory Fundamentals, 75 marks. Inspected all eight /11 questions, nine /12 questions and nine /13 questions against the matching MS.
- Added 26 topic-level mappings using existing Paper 1 syllabus IDs: graphics/compression, LAN/public cloud, relational databases/SQL, logic circuits, CPU architecture/registers/interrupts, IDE/translators, sensors/embedded devices, memory/ports/buses, sound sampling, bitmap size, data integrity and network security.
- Updated 2023 audit and Topical Navigator data/browser tests. New expected total: **986 references** — Physics 560, Maths 187, Computer Science 239. CS P1 O/N/23 now covers /11 (8), /12 (9), /13 (9) = **26 questions**; all six 2023 P1 M/J+O/N variants now have 46 questions total.
- Exact /11 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_11.pdf
- Exact /12 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_12.pdf
- Exact /13 QP/MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_13.pdf
- Updated the Useful Tools landing badge to **986 mapped question references**.
- CI and Pages deployment for this batch are pending verification.


### 2023 CS Paper 2 /21 O/N source audit and mapping — 6 December 2026

- The 2023 CS Paper 1 O/N batch landed in commit `74672b406d4c60bbe20295907ec49e121e4fb018`; regression workflow `47578803039` and Pages deployment `47578802065` both succeeded. Workload Manager, Topical Navigator and Study Timer browser acceptance steps all completed successfully.
- Verified exact 9618/21 O/N/23 question paper, matching mark scheme and enclosed insert. QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks; insert cover confirms matching component/session. Inspected all eight numbered questions against the mark scheme.
- Added eight topic-level mappings: CASE/data types/array indexing; stepwise refinement and constructs; stack ADT; arrays/functions/loops; debugging/input handling/testing; procedures/string concatenation/scope; state-transition diagrams; text files/EOF/modular message handling/string parsing.
- Added data regression assertions for all eight question numbers, exact QP source and representative ADT/array/file topics. Added browser acceptance checks for the 2023 O/N Paper 2 /21 total and ADT topic filter.
- Updated `question-vault/2023-audit.md` with QP/MS/insert links and detailed coverage. Updated landing badge to **994 mapped question references**.
- New expected totals: **994** — Physics 560, Maths 187, Computer Science 247. 2023 CS P1 remains 46 references; 2023 CS P2 O/N /21 adds 8. CI and Pages for this batch are pending verification.
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_21.pdf
- Exact MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_21.pdf
- Exact insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_in_21.pdf


### 2023 CS Paper 2 /21 O/N mapping validation — 6 December 2026

- Commit: `ac4e471ff3e3db5bb735dad9f172f1560db0c97d` (`feat: map 2023 CS Paper 2 variant 21`).
- Full Useful Tools regression workflow `47579077411` completed successfully; GitHub Pages deployment `47579076187` also completed successfully for the same commit.
- The workflow's data regression, paper-catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance steps all succeeded. (Calculator UI integration remains intentionally skipped by the workflow configuration.)
- The new 9618/21 O/N/23 slice contains eight question-level mappings. The exact QP, matching MS and matching insert were checked; the insert is included in the 2023 audit table. Regression checks validate all eight question numbers, exact QP source and representative ADT/array/file classifications. Browser checks validate the eight results and ADT topic filter.
- Current totals: **994 mapped references** — Physics 560, Maths 187, Computer Science 247. The 2023 CS P1 audit covers all six variants (46 questions); 2023 CS P2 currently has O/N /21 (8 questions) mapped.
- Next: 2023 CS P2 remaining O/N /22 and /23, then M/J /21-/23. Exact QP/MS/insert verification required before each mapping batch.


### 2023 CS Paper 2 /22 and /23 O/N mapping batch — 6 December 2026

- Previous /21 O/N/23 batch: commit `ac4e471ff3e3db5bb735dad9f172f1560db0c97d`; CI `47579077411` and Pages `47579076187` succeeded. Data, paper-catalogue, topical-map/catalogue, Workload Manager, Topical Navigator and Study Timer checks all passed.
- Verified exact 9618/22 and /23 O/N/23 QP and matching MS. Both QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Verified matching insert covers and pseudocode reference content. Inspected all eight numbered questions for each component against the mark schemes.
- Added 16 topic-level mappings: /22 covers composite records/data types, flowcharts, linked-list ADT, sentinel loops, array tracing, file creation, structure charts and array-based network routing; /23 covers data types/libraries/maintenance, array search, circular queue ADT, random generation/testing, array tracing, string functions, structure charts/records/parameter passing, and file receive/chat routines.
- Added data regression assertions for all question numbers, exact QP sources and representative ADT/file/array/function mappings. Updated browser acceptance checks for all 24 O/N 2023 Paper 2 questions and the three ADT variants.
- Updated 2023 audit with exact QP/MS/insert links and coverage summaries. Updated Useful Tools landing badge to **1010 mapped question references**.
- New expected totals: **1010** — Physics 560, Maths 187, Computer Science 263. O/N/23 CS P2 now has /21-/23 (8 questions each) = **24**; M/J/23 P2 remains pending.
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w23_in_23.pdf
- CI and Pages for this batch are pending verification.


### 2023 CS Paper 2 /22 and /23 O/N validation — 6 December 2026

- Commit: `c5efe14f84f895d5998858579f2ea72330cbca86` (`feat: map 2023 CS Paper 2 variants 22 and 23`).
- Full Useful Tools regression workflow `47579306396` completed successfully; GitHub Pages deployment `47579305951` also completed successfully for the same commit.
- Data regression, existing paper-catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance all succeeded. Calculator UI integration remains intentionally skipped by workflow configuration.
- Added 16 topic-level references across 9618/22 and /23 O/N/23 (eight numbered questions each), with exact QP sources and matching QP/MS/insert links documented in the audit. Regression assertions cover all question numbers, exact sources and representative ADT/file/array/function mappings. Browser acceptance confirms all 24 O/N Paper 2 results and the ADT filter across stack, linked-list and queue questions.
- The live Useful Tools landing page was read after deployment and confirms **1010 mapped question references**.
- Current totals: **1010** — Physics 560, Maths 187, Computer Science 263. 2023 CS Paper 2 O/N is now complete at /21-/23 (24 question references); M/J /21-/23 remains pending.
- Next audit batch: 2023 CS Paper 2 May/June /21, /22 and /23. Verify exact QP/MS/insert before mapping.


### 2023 CS Paper 2 /21, /22 and /23 M/J mapping batch — 6 December 2026

- Previous 2023 CS Paper 2 O/N /22 and /23 batch: commit `c5efe14f84f895d5998858579f2ea72330cbca86`; CI `47579306396` and Pages `47579305951` succeeded. Data, catalogue, topical-map/catalogue, Workload Manager, Topical Navigator and Study Timer checks passed. Live Useful Tools landing page confirmed 1010 mapped references.
- Verified exact 9618/21, /22 and /23 M/J/23 QP and matching MS. All covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Verified each matching insert cover and pseudocode reference material. Inspected all eight numbered questions in each paper against the corresponding MS.
- Added 24 topic-level references: /21 covers IDE/debugging and Boolean logic, flowcharts/date types, records and array processing, string replacement, lifecycle/testing, 2D sample arrays, decomposition/structure charts and text-file validation; /22 covers constants/types, date functions and arrays, circular queue/file processing, string functions, debugging, procedure constructs, abstraction/state diagrams and file validation; /23 covers multidimensional arrays/file I/O, date validation, stack ADT/file output, string generation, testing/maintenance, digit algorithms/modular functions, abstraction/structure charts and text-file transformation/reporting.
- Added data regression assertions for all question numbers, exact QP sources and representative record/ADT/file/algorithm classifications. Added browser acceptance checks for all 24 M/J Paper 2 results and the queue/stack ADT topic filter.
- Updated `question-vault/2023-audit.md` with exact QP/MS/insert links and question-level coverage notes. Updated landing badge to **1034 mapped question references**.
- New expected totals: **1034** — Physics 560, Maths 187, Computer Science 287. 2023 CS P2 M/J now has /21-/23 (8 questions each) = 24; with O/N, all six 2023 P2 variants have **48 questions**. Combined 2023 CS P1 (46) and P2 (48) = **94 question references**.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_in_21.pdf
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s23_in_23.pdf
- CI and Pages for this batch are pending verification.


- CI correction for the 2023 CS P2 M/J browser test: run `47579522121` passed map/data and catalogue validation plus Workload Manager browser tests, but Topical Navigator browser acceptance failed at the new M/J/23 total assertion. Root cause: after choosing the ADT topic, the navigator also selected its parent chapter; resetting only the topic to `all` left that chapter filter active, restricting the all-questions count. Reset the chapter selector to `all` after clearing the topic at both transition points. No mappings or expected totals changed. Rerun full CI.


### 2023 CS Paper 2 M/J mapping validation — 6 December 2026

- Mapping commit: `aae5e24966ce16d62b6574e5145ea6d0bcd7cdd9`; browser-test correction commit: `20f3c7ac0cafc12c69b8ddd15348c52681eb1199`.
- Full Useful Tools regression workflow `47579632174` completed successfully; GitHub Pages deployment `47579631161` also completed successfully for the corrected commit.
- The initial run `47579522121` exposed a browser-test state leak: selecting the ADT topic also selected its parent chapter, and clearing only the topic left the chapter filter active. The test now resets both topic and chapter before counting all M/J 2023 results. No mapping records or expected totals changed.
- On the successful rerun, the data regression, paper-catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance steps all passed. Calculator UI integration remains intentionally skipped by workflow configuration.
- Live Useful Tools landing page read confirms **1034 mapped question references**.
- 2023 CS Paper 2 M/J now covers /21, /22 and /23 (8 questions each) = 24 references. Together with O/N (24), all six 2023 P2 variants now have **48** question references. 2023 CS P1 has 46, so 2023 CS total is **94** question references.
- Current totals: **1034** — Physics 560, Maths 187, Computer Science 287.
- 2023 CS P1 and P2 are both fully mapped for M/J and O/N. Next: move to 2022 CS mapping after auditing current 2022 gaps and exact QP/MS/insert sources.


### 2022 CS Paper 1 /11, /12 and /13 O/N mapping batch — 6 December 2026

- Previous checkpoint: all six 2023 CS Paper 2 variants completed (48 question references), bringing 2023 CS P1+P2 to 94 references. Current pre-batch totals were 1034 (Physics 560, Maths 187, CS 287).
- Catalogue review: `past-papers/catalogue.js` currently lists the 2022 CS 9618 O/N session with components /11, /12, /13 and /21, /22, /23. It does not currently list a 2022 M/J CS session; do not infer one without an exact catalogue/source check.
- Verified exact 9618/11, /12 and /13 O/N/22 QP and matching MS. All QP/MS covers confirm Paper 1 Theory Fundamentals, October/November 2022, maximum mark 75. Inspected all nine /11 questions and all ten /12 and /13 questions against the matching MS.
- Added 29 topic-level mappings: /11 covers number and sound representation, security, logic, databases, CPU architecture, assembly/bitwise operations, OS/compression/cache/ports, CSMA/CD and embedded systems; /12 covers utilities/translators, binary, logic/embedded ROM, validation/checksums, databases, digital signatures/firewalls/sound, CPU/assembly, graphics/compression, facial-recognition impact and LAN routing; /13 covers sound/buffering, databases, OS management, CPU/interrupts, logic, assembly/bitwise operations, cloud/network/subnetting, licensing/AI impact, binary/BCD and feedback control/embedded systems.
- Added regression assertions for all 29 question numbers, exact QP sources and representative classification checks. Added browser acceptance checks for all 29 O/N/22 P1 results and the data-representation topic filter.
- Created `question-vault/2022-audit.md` with exact QP/MS links, question counts and topic-level coverage notes. Updated landing badge to **1063 mapped question references**.
- New expected totals: **1063** — Physics 560, Maths 187, Computer Science 316. CI and Pages for this batch are pending verification.
- Exact QP/MS pairs: /11 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_11.pdf ; /12 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_12.pdf ; /13 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_13.pdf.


- CI correction for the 2022 CS P1 O/N mapping batch: run `47579978142` passed grade/workload and the 965-record paper catalogue regression, but topical-map/catalogue validation failed because the map test's expected CS year list still omitted 2022. The catalogue manifest already contains CS 9618 O/N/22, and the new /11-/13 references are valid. Updated the expected available-year list from 2021, 2023, 2024, 2025 to 2021–2025 inclusive. No mapping records or totals changed. Rerun full CI.


### 2022 CS Paper 1 O/N validation — 6 December 2026

- Mapping commit: `e67a486fe10432fd4532696cec879bc3c7680faa`; year-list assertion correction: `697052b3505a9c4df781035dee0f5e569629add9`.
- Full Useful Tools regression workflow `47580056452` completed successfully; GitHub Pages deployment `47580055345` also completed successfully for the corrected commit.
- Initial CI run `47579978142` passed grade/workload checks and the 965-record paper-catalogue regression, but the topical-map regression failed because its expected year list did not include the 2022 CS catalogue entries. Updated the assertion to include 2022; no map records or totals changed.
- Successful rerun passed grade regression, Workload Manager syllabus and cloud merge tests, 965-record paper catalogue regression, topical-map/catalogue validation, Study Timer duration checks, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance. Calculator UI integration remains intentionally skipped by workflow configuration.
- Live Useful Tools landing page read confirms **1063 mapped question references**.
- 2022 CS O/N Paper 1 coverage: /11 (9), /12 (10), /13 (10) = **29 question references**. Current totals: **1063** — Physics 560, Maths 187, Computer Science 316.
- The current paper catalogue manifest lists 2022 CS O/N/22 components /11, /12, /13 and /21, /22, /23; it does not list a 2022 M/J CS session. Next: audit 2022 O/N Paper 2 variants /21-/23 using exact QP/MS/insert sources.


### 2022 CS Paper 2 /21, /22 and /23 O/N mapping batch — 6 December 2026

- Previous checkpoint: 2022 CS P1 O/N /11 (9), /12 (10), /13 (10) = 29 question references. The first CI run found the map-year assertion omitted 2022; it was corrected in commit `697052b3505a9c4df781035dee0f5e569629add9`. Full CI `47580056452` and Pages `47580055345` passed.
- Verified exact 9618/21, /22 and /23 O/N/22 QP, matching MS and insert. All QP/MS covers confirm Paper 2 Problem-solving/Programming Skills and 75 marks; matching insert covers and pseudocode function references checked. Inspected all eight /21 questions, eight /22 questions and seven /23 questions against their mark schemes.
- Added 23 topic-level mappings: /21 library routines, arrays, abstraction, maximum search, linked-list ADT, sensor averages, string validation, arithmetic parsing and project-file syntax checks; /22 subroutine interfaces/date functions, file modes/state diagrams, stack ADT, flowcharts/arrays, Boolean selection, factorial algorithm/input validation, error-code arrays/search/sort and record structures; /23 data types/RAD/maintenance, decomposition, sentinel accumulation, queue ADT, string unpacking/procedure interfaces/records, boundary testing and syntax-error arrays/modules.
- Added data regression assertions for all 23 question numbers, exact QP sources and representative array/ADT/file classifications. Added browser acceptance checks for all 23 O/N/22 Paper 2 results and the linked-list/stack/queue ADT filter.
- Updated `question-vault/2022-audit.md` with exact QP/MS/insert links and question-level coverage notes. Updated landing badge to **1086 mapped question references**.
- New expected totals: **1086** — Physics 560, Maths 187, Computer Science 339. 2022 O/N CS now has P1 (29) + P2 (23) = **52 question references**. CI and Pages for this batch are pending verification.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_in_21.pdf
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w22_in_23.pdf


### 2022 CS Paper 2 O/N validation — 6 December 2026

- Mapping commit: `2152df44d74714e53e4507b48cd67e9547dd2821` (`feat: map 2022 CS Paper 2 October November variants`).
- Full Useful Tools regression workflow `47580348156` completed successfully; GitHub Pages deployment `47580346919` also completed successfully for the same commit.
- Data regression, 965-record paper catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance all passed. Calculator UI integration remains intentionally skipped by workflow configuration.
- Added 23 topic-level references across 9618/21 (8), /22 (8) and /23 (7) O/N/22. Exact QP/MS/insert pairs were checked and linked in the 2022 audit. Regression assertions cover all question numbers, exact QP sources and representative array/ADT/file mappings; browser checks confirm all 23 results and linked-list/stack/queue ADT filtering.
- Live Useful Tools landing page read confirms **1086 mapped question references**.
- 2022 CS O/N now has P1 (29) + P2 (23) = **52 question references**. Current totals: **1086** — Physics 560, Maths 187, Computer Science 339.
- Current catalogue manifest also lists 2021 CS M/J and O/N, and 2022 CS O/N. Next: audit the remaining 2021 CS variants /11-/13 and /21-/23 against exact QP/MS/insert sources; do not assume unlisted sessions or components.


### 2021 CS Paper 1 /11, /12 and /13 M/J mapping batch — 6 December 2026

- Previous checkpoint: 2022 CS O/N Paper 1 (29 questions) and Paper 2 (23 questions) completed; current totals were 1086 (Physics 560, Maths 187, CS 339). The live Useful Tools landing page confirmed 1086 mapped references.
- Catalogue review: `past-papers/catalogue.js` lists 2021 CS 9618 M/J and O/N, with Paper 1 /11-/13 and Paper 2 /21-/23. This batch covers M/J Paper 1 only.
- Verified exact 9618/11, /12 and /13 M/J/21 QP and matching MS. All QP/MS covers confirm Paper 1 Theory Fundamentals, May/June 2021, maximum mark 75. Inspected all eight questions per component against the corresponding MS.
- Added 24 topic-level mappings: /11 and /13 cover bitmap graphics/compression/number representation/copyright, OS/utility software, CPU registers/instruction sets/assembly/bit shifts, peer-to-peer networks/routers/WWW, embedded systems and control, validation, databases and logic gates; /12 covers databases, ethics/AI/licensing, logic circuits, processor assembly/bitwise operations, CPU/cloud/IP addressing, ASCII/Unicode, libraries/translators/IDE debugging and data security/privacy.
- Added data regression assertions for all 24 question numbers, exact QP sources and representative classification checks. Added browser acceptance for all 24 M/J/21 P1 results and the instruction-set topic filter across all three variants.
- Created `question-vault/2021-audit.md` with exact QP/MS links and question-level coverage notes. Updated landing badge to **1110 mapped question references**.
- New expected totals: **1110** — Physics 560, Maths 187, Computer Science 363. CI and Pages for this batch are pending verification.
- Exact QP/MS pairs: /11 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_11.pdf ; /12 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_12.pdf ; /13 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_13.pdf.


- CI correction for the 2021 CS P1 M/J mapping batch: run `47580591951` passed grade/workload and the 965-record paper-catalogue regression, then topical-map validation failed because the new /11 and /13 peer-to-peer/router questions were tagged with nonexistent topic ID `9618-p1-2.2`. Compared every mapped 9618 topic ID with the workload syllabus; this was the only invalid ID. Replaced it with the valid existing networking topic ID `9618-p1-2.1` in both variant mappings. No question references or totals changed. Rerun full CI.


### 2021 CS Paper 1 M/J validation — 6 December 2026

- Mapping commit: `6cc129974b05615b06b430928a1f390c190e03b9`; valid-topic-ID correction: `af48859b2c01b62e655ac03d3ff072509abcfa85`.
- Full Useful Tools regression workflow `47580682889` completed successfully; GitHub Pages deployment `47580681972` also completed successfully for the corrected commit.
- Initial run `47580591951` passed grade/workload and the 965-record paper-catalogue regression but found one invalid topic ID in the new /11 and /13 network questions. Compared all mapped 9618 topic IDs against the workload syllabus; `9618-p1-2.2` was the only invalid ID and was replaced by the valid networking topic `9618-p1-2.1`. No question references or totals changed.
- Successful rerun passed data/catalogue/topical-map checks, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance. Calculator UI integration remains intentionally skipped by workflow configuration.
- Live Useful Tools landing page read confirms **1110 mapped question references**.
- 2021 M/J CS P1 now covers /11, /12, /13 (8 questions each) = **24 references**. Current totals: **1110** — Physics 560, Maths 187, Computer Science 363.
- Next: 2021 O/N Paper 1 /11-/13 and 2021 M/J + O/N Paper 2 /21-/23, all checked against exact QP/MS/insert sources.


### 2021 CS Paper 1 /11, /12 and /13 O/N mapping batch — 6 December 2026

- Previous checkpoint: 2021 CS P1 M/J /11-/13 (8 questions each) passed CI `47580682889` and Pages `47580681972`; valid-topic correction was committed and the live landing page confirmed 1110 mapped references.
- Verified exact 9618/11, /12 and /13 O/N/21 QP and matching MS. All covers confirm Paper 1 Theory Fundamentals, October/November 2021, maximum mark 75. Inspected all eight numbered questions in each component against the corresponding MS.
- Added 24 topic-level mappings: /11 and /13 cover binary units/overflow/hex, data security/integrity/validation/malware, logic circuits, professional ethics/translators, relational databases/DDL/DML/data dictionaries, F-E registers/assembly/bitwise operations, sound sampling/compression and LAN/WAN hardware; /12 covers security/integrity, logic gates, microphone and router/WAP networking, binary arithmetic, vector/bitmap graphics and compression, relational databases/SQL, OS interrupts/file management/utility programs and Von Neumann registers/assembly.
- Added data regression assertions for all question numbers, exact QP sources and representative topic assignments. Added browser acceptance for all 24 O/N/21 P1 results and instruction-set filtering across all three variants.
- Updated `question-vault/2021-audit.md` with exact QP/MS links and question-level coverage. Updated landing badge to **1134 mapped question references**.
- New expected totals: **1134** — Physics 560, Maths 187, Computer Science 387. 2021 CS P1 now covers both sessions, 48 question references. CI and Pages for this batch are pending verification.
- Exact QP/MS pairs: /11 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_11.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_11.pdf ; /12 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_12.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_12.pdf ; /13 https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_13.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_13.pdf.


### 2021 CS Paper 1 O/N validation — 6 December 2026

- Mapping commit: `5e2361a56ae388c099d1e45e05acfd109167d18a`.
- Full Useful Tools regression workflow `47580892130` completed successfully; GitHub Pages deployment `47580891343` also completed successfully for the same commit.
- Data regression, 965-record paper catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance all passed. Calculator UI integration remains intentionally skipped by workflow configuration.
- Added 24 topic-level references across 9618/11, /12 and /13 O/N/21 (8 questions each), with exact QP/MS pairs documented in `question-vault/2021-audit.md`. Browser tests validate all 24 results and the assembly/instruction-set topic filter across variants.
- Live Useful Tools landing page read confirms **1134 mapped question references**.
- All six 2021 CS Paper 1 variants are now mapped: M/J /11-/13 and O/N /11-/13 = **48 question references**. Current totals: **1134** — Physics 560, Maths 187, Computer Science 387.
- Next: 2021 CS Paper 2 /21-/23 in M/J and O/N, each checked against exact QP/MS/insert sources.


### 2021 CS Paper 2 /21, /22 and /23 M/J mapping batch — 6 December 2026

- Previous checkpoint: all six 2021 CS P1 variants (M/J and O/N /11-/13) were mapped, with 48 references. Full CI `47580892130` and Pages `47580891343` succeeded for the O/N P1 batch; live badge confirmed 1134 references.
- Verified exact 9618/21, /22 and /23 M/J/21 QP, matching MS and insert. All QP/MS covers confirm Paper 2 Fundamental Problem-solving and Programming Skills, 75 marks. Inspected all seven /21 questions, eight /22 questions and seven /23 questions against matching mark schemes.
- Added 22 topic-level mappings: /21 and /23 cover club-member data and pseudocode, modular library-system design, max/average flowchart, text-file persistence/preview, string conversion/trace, 2D arrays/bubble sort, linked-list ADT and initials/string modules; /22 covers data types/expressions/constructs, state-transition diagrams and library data modelling, tree ADT, grade/average algorithm, random arrays and StringClean, vowel counting, black-box testing/fault exposure and modular initials.
- Added regression assertions for all question numbers, exact QP sources and representative text-file/ADT/string/array classifications. Added browser checks for all 22 M/J/21 P2 results and linked-list/tree ADT filtering.
- Updated `question-vault/2021-audit.md` with exact QP/MS/insert links and topic summaries. Updated landing badge to **1156 mapped question references**.
- New expected totals: **1156** — Physics 560, Maths 187, Computer Science 409. All 2021 M/J CS P1+P2 components are mapped: P1 24 + P2 22 = **46 references**. CI and Pages for this batch are pending verification.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_in_21.pdf
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_s21_in_23.pdf


### 2021 CS Paper 2 M/J validation — 6 December 2026

- Mapping commit: `645ee76f95062c4739c22032d1fff89600902677` (`feat: map 2021 CS Paper 2 May June variants`).
- Full Useful Tools regression workflow `47581152828` completed successfully; GitHub Pages deployment `47581151736` also completed successfully for the same commit.
- Grade/workload regressions, 965-record paper catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and calculator syntax checks all passed. Calculator UI integration remains intentionally skipped by workflow configuration.
- Added 22 topic-level references across 9618/21 (7), /22 (8) and /23 (7) M/J/21. Exact QP/MS/insert pairs were checked and documented in the 2021 audit. Regression checks cover all question numbers and sources; browser checks confirm all 22 results and ADT filtering across linked-list/tree variants.
- Live Useful Tools landing page read confirms **1156 mapped question references**.
- All 2021 M/J CS Paper 1 and Paper 2 variants are now mapped: P1 (24) + P2 (22) = **46 references**. Current totals: **1156** — Physics 560, Maths 187, Computer Science 409.
- Next: 2021 O/N Paper 2 /21-/23. After that, the 2021 CS O/N session will be complete.


### 2021 CS Paper 2 /21, /22 and /23 O/N mapping batch — 6 December 2026

- Previous checkpoint: all 2021 M/J CS P1 and P2 variants passed CI `47581152828` and Pages `47581151736`; progress file records the 46 M/J question references and live badge 1156.
- Verified exact 9618/21, /22 and /23 O/N/21 QP, matching MS and insert. All QP/MS covers confirm Paper 2 Problem-solving and Programming Skills, 75 marks; insert covers confirm matching component/session. Inspected all six numbered questions in each paper against the corresponding MS.
- Added 18 topic-level mappings: /21 and /23 cover errors/data types/abstraction, bubble-sort refinement, circular queue ADT, sensor validation/state diagrams, student log arrays/text files and touchscreen 2D-array search; /22 covers decomposition/arrays/Boolean expressions, sentinel flowcharts/lifecycle design, club-membership arrays, string scanning and parity, employee file filtering and touchscreen search.
- Added regression assertions for all 18 question numbers, exact QP sources and representative queue/file/array classifications. Added browser acceptance for all 18 O/N/21 results and the touchscreen 2D-array filter.
- Updated `question-vault/2021-audit.md` with exact QP/MS/insert links and coverage notes. Updated landing badge to **1174 mapped question references**.
- New expected totals: **1174** — Physics 560, Maths 187, Computer Science 427. 2021 CS O/N now has P1 (24) + P2 (18) = **42 references**; with M/J, 2021 CS P1+P2 totals 88 references. CI and Pages for this batch are pending verification.
- Exact /21 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_21.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_in_21.pdf
- Exact /22 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_22.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_in_22.pdf
- Exact /23 QP/MS/insert: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_qp_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_ms_23.pdf ; https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9618_w21_in_23.pdf


### 2021 CS Paper 2 O/N validation — 6 December 2026

- Mapping commit: `3cab5b11be36d7f470ec2b74b345e826d1a8e820` (`feat: map 2021 CS Paper 2 October November variants`).
- Full Useful Tools regression workflow `47581381505` completed successfully; GitHub Pages deployment `47581380964` also completed successfully for the same commit.
- Grade/workload regressions, 965-record paper catalogue regression, topical-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and calculator syntax checks all passed. Calculator UI integration remains intentionally skipped by workflow configuration.
- Added 18 topic-level references across 9618/21, /22 and /23 O/N/21 (six numbered questions each). Exact QP/MS/insert pairs are documented in the 2021 audit. Browser tests validate all 18 results and the 2D touchscreen-array filter across variants.
- Live Useful Tools landing page read confirms **1174 mapped question references**.
- All 2021 CS P1/P2 variants across M/J and O/N are now mapped: P1 48 + P2 40 = **88 question references**. Current totals: **1174** — Physics 560, Maths 187, Computer Science 427.
- 9618 first appeared in 2021. Before extending earlier than 2021, audit the catalogue's 2020 CS entries (legacy 9608 syllabus) and decide whether a separate 9608 topic taxonomy is required; do not map legacy papers onto 9618 topic IDs.


### Legacy Computer Science 9608 taxonomy groundwork — 6 December 2026

- Audited the exact 2020 Cambridge syllabus PDF (9608, June/November 2020, Version 2, April 2019): https://mes.govmu.org/mes/2020/pdf/9608_y20_sy.pdf . It explicitly says there are no significant changes affecting teaching for 2020 and defines four paper-linked syllabus sections. The June 2020 sitting was cancelled; the catalogue includes the November 2020 9608 series.
- Cambridge's 9618 syllabus confirms there is no carry-forward from 9608, so the retired 9608 questions must not be assigned current 9618 topic IDs.
- Added a separate 9608 legacy syllabus tree to Workload Manager data for Papers 1–4: P1 has 8 chapters/26 topics; P2 has 4 chapters/16 topics; P3 has 6 chapters/21 topics; P4 has 4 chapters/14 topics.
- Updated Topical Navigator to switch its paper choices and chapter/topic selectors to the separate 9608 tree when a pre-2021 Computer Science year is selected, and restore the current 9618 tree for 2021 onward or when the year filter is cleared.
- Added data regression assertions for the four legacy paper trees, unique 9608 topic IDs and the exact 2020 syllabus source. Added browser acceptance checks for the 9608 P1/P2/P3/P4 selector and topic counts.
- Updated the legacy-syllabus notice and created question-vault/2020-audit.md. No 9608 questions have been mapped in this batch; exact QP/MS review remains required before question references are added.
- Existing verified totals remain **1174** — Physics 560, Maths 187, Computer Science 427. This taxonomy setup does not change the mapped-question count. Regression workflow and Pages deployment are pending verification.


### Legacy 9608 taxonomy CI and Pages verification — 6 December 2026

- Taxonomy implementation commit: `9d05479a51cb933334787f8d8df767d82a484c23` (`feat: add separate legacy 9608 topical syllabus`).
- Full Useful Tools regression workflow `47582515354` completed successfully for this commit.
- GitHub Pages deployment `47582514861` completed successfully for the same commit.
- Confirmed successful steps: grade calculator data tests, Workload Manager hierarchy/cloud-merge tests, ten-year paper catalogue regression, topical map/catalogue validation (1174 references; 560 Physics, 187 Maths, 427 CS), Study Timer data tests, JavaScript syntax checks, Workload Manager browser acceptance, Topical Navigator browser acceptance and Study Timer browser acceptance.
- The Topical Navigator browser suite now exercises the 9608 year switch, all four legacy paper choices, and syllabus topic selectors for Papers 1–4. The workflow's successful browser step confirms these checks passed.
- The 9608 topic tree is available only when a pre-2021 CS year is selected. 2021 onward remains on the current 9618 tree. Legacy 9608 records are filtered separately and do not create 9618 Workload Manager mistake-log links.
- Mapped-reference total is unchanged at **1174**. No 9608 question mappings have been added yet.
- Next work: inspect exact November 2020 9608 Paper 1 QP/MS pairs for /11, /12 and /13, map only after complete source review, then Paper 2 /21, /22 and /23. Keep Papers 3 and 4 as separate A Level work.


### Legacy 9608 Paper 1 O/N 2020 mapping batch — 6 December 2026

- Verified the exact 9608/11, /12 and /13 October/November 2020 question papers and matching mark schemes. All QP/MS covers confirm Paper 1 Theory Fundamentals and 75 marks.
- The PapaCambridge legacy file URLs for these six files were not accessible. Replaced only these six 2020 Paper 1 links with verified Dynamic Papers direct PDF URLs; the rest of the catalogue remains on PapaCambridge. Updated catalogue tests to validate the two known hosts and provider labels.
- Mapped all numbered questions against the 2020 9608 syllabus tree: /11 has 8 questions, /12 has 7, /13 has 7. Total added: **22 topic-level references**.
- Updated the 2020 audit with exact QP/MS links and per-question syllabus coverage. Added regression tests for exact component totals, question numbers, QP source URLs and representative syllabus classifications. Added browser tests for the 2020 Paper 1 result set and number-representation/compression topic filters.
- Updated Useful Tools badge to **1196 mapped question references**. New totals: **1196** — Physics 560, Maths 187, Computer Science 449.
- Exact QP/MS URLs:
  - /11: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_11.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_11.pdf
  - /12: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_12.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_12.pdf
  - /13: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_13.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_13.pdf
- CI and Pages deployment for this batch are pending verification.


### 2020 9608 Paper 1 regression correction — 6 December 2026

- First workflow run for commit `d7d05ee4154ab7b6be02ddd8c93070521838c986` reached the topical-map regression after the catalogue tests passed. The map correctly included year 20, but the test's global year-set expectation still listed only 21–25.
- Corrected the expected year set to include 20 and clarified the catalogue test summary: 965 direct-PDF component records total, comprising 959 PapaCambridge records and six verified Dynamic Papers overrides for 9608/11, /12 and /13 O/N/20.
- No map data or catalogue links changed in the correction. Corrected workflow 47582983855 and Pages deployment 47582982675 both passed.


### Final 2020 legacy Paper 1 validation — 6 December 2026

- Confirmed the corrected full Useful Tools regression workflow `47582983855` and Pages deployment `47582982675` both succeeded for commit `9248f9e59d6b1215df9d69672e319db8f1881b9c`.
- Topical Navigator data regression: **1196 verified references** — Physics 560, Maths 187, Computer Science 449.
- Topical Navigator browser acceptance: **121 checks passed**, including the separate 9608 syllabus selector, all four legacy paper trees, all 22 Paper 1 question results, and number-representation/compression filters.
- Catalogue tests passed for 965 direct-PDF component records. Corrected the test's console summary so it reports the split accurately: 959 PapaCambridge records and 6 verified Dynamic Papers legacy overrides.
- 2020 9608 Paper 1 O/N/20 mapping is complete for /11, /12 and /13. Next: audit 2020 Paper 2 /21, /22 and /23 exact QP/MS and required pre-release materials before mapping.


### Legacy 9608 Paper 2 O/N 2020 mapping batch — 6 December 2026

- Verified exact 9608/21, /22 and /23 October/November 2020 question papers, matching mark schemes and matching pre-release materials. Each QP/MS cover confirms Paper 2 Fundamental Problem-solving and Programming Skills and 75 marks. The pre-release PDFs are preparation materials and are now separate resource links, not exam inserts.
- Added verified Dynamic Papers direct links for the six QP/MS files and three pre-release PDFs. The /22 pre-release link uses the verified download URL with its download query parameter. The catalogue now shows “Open pre-release material” for these 2020 Paper 2 variants.
- Mapped all 15 numbered questions against the 2020 9608 Paper 2 syllabus: /21 has 5 questions, /22 has 5, /23 has 5. Topics cover algorithms, data types, arrays, file processing, string functions, selection/iteration, structured programming, maintenance, testing and debugging.
- Updated the 2020 audit, catalogue tests, topical map regression tests and Topical Navigator browser tests. Browser checks cover all 15 Paper 2 questions and the file-handling topic filter.
- Updated Useful Tools badge to **1211 mapped question references**. New totals: **1211** — Physics 560, Maths 187, Computer Science 464.
- Combined 2020 legacy CS AS mapping now totals **37 references**: Paper 1 = 22, Paper 2 = 15.
- Exact QP/MS/PM sources:
  - /21: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_21.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_21.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_21.pdf
  - /22: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_22.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_22.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_22.pdf?dl=1
  - /23: https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_qp_23.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_ms_23.pdf ; https://dynamicpapers.com/wp-content/uploads/2015/09/9608_w20_pm_23.pdf
- CI and Pages deployment for this batch are pending verification.


## Priority override and checkpoint — 6 December 2026

The user's latest instruction explicitly changes the active work priority. This supersedes older calculator-first / 9608-legacy continuation notes where they conflict.

### Governing scope
- Finish mapping the current 9618 Computer Science syllabus as comprehensively as possible, covering every available session and variant from the new-syllabus era. Do not continue expanding retired 9608 references. Existing 9608 references may remain separately labelled as legacy; do not delete them.
- After the 9618 mapping audit is complete, continue expanding Mathematics 9709 and Physics 9702 references.
- Fix the Maths Paper 4 Mechanics chapter selector: the five syllabus areas must appear as the main chapter choices, rather than one umbrella Mechanics chapter with the five areas in the secondary individual-topic selector.
- Preserve existing mappings and audit history. Do not duplicate component/question keys.
- Update this ledger after each meaningful batch and before every context handoff. Distinguish code totals from live/deployed totals and report exact CI/deployment evidence.

### Repository state observed before this checkpoint
- Latest inspected commit: 3243d8773478e2409edd75126a827d55cf20c625 — added 15 legacy 9608 Paper 2 O/N 2020 mappings.
- Its general StudyHub regression workflow 47583417409 passed.
- Its Useful Tools workflow 47583417327 failed in the Topical Navigator browser acceptance step. Data/catalogue checks and Workload Manager browser tests passed; this is not a fully green run.
- Map totals at that commit: 1,211 references (Physics 560, Maths 187, CS 464). The 2020 legacy 9608 slice is 37 references; the remaining 427 are current 9618 references. Keep the legacy/current distinction explicit.
- Treat 9608 as a separate legacy syllabus. The user's cutoff is 2021 (Cambridge confirms November 2021 was its final series); prioritise current 9618 first, and do not map any 9608 papers after 2021 or mix legacy IDs into 9618.

### Mechanics selector correction in progress
- Root cause: topical-navigator.js special-cased Maths P1 only. Maths P4 data contains one umbrella chapter named Mechanics with five actual syllabus areas stored as topics, so the UI displayed the umbrella as the only chapter.
- Focused fix on branch fix/math-p4-chapter-selector: treat both Maths P1 and P4 as flat syllabus-topic selectors, expose the eight P1 areas / five Mechanics areas in the main Chapter selector, and hide the redundant Individual topic selector for both.
- Browser acceptance now asserts all five Mechanics chapter choices and verifies that selecting Kinematics filters to mapped questions.
- This branch is not merged or deployed. Run the dedicated Useful Tools workflow and general regression workflow against the exact branch head before considering release.

### Next actions
1. Finish and validate the Mechanics selector fix; update this checkpoint with exact commit and CI results.
2. Audit the full current 9618 reference inventory by year/session/paper/component, compare the map with the ten-year catalogue, and record every missing variant. Verify exact QP/MS and every printed question before adding records.
3. Do not start 9608 work again. Treat 9608 only as an isolated historical syllabus.
4. Once 9618 coverage is reconciled, proceed with 9709 Maths and 9702 Physics, updating this ledger and the 2025 audit after each batch.


## Current-syllabus CS coverage audit — 6 December 2026

### 9618 AS Paper 1 and Paper 2 map inventory
The existing map contains 427 current-syllabus 9618 references across 54 component batches. Every currently catalogued 9618 AS component from the sessions listed below has a mapping; this is not yet a complete historical inventory because the catalogue itself is missing May/June 2022.

| Session | Paper 1 components / question counts | Paper 2 components / question counts |
|---|---|---|
| M/J 2021 | /11: 8; /12: 8; /13: 8 | /21: 7; /22: 8; /23: 7 |
| O/N 2021 | /11: 8; /12: 8; /13: 8 | /21: 6; /22: 6; /23: 6 |
| M/J 2022 | **Missing from StudyHub catalogue** | **Missing from StudyHub catalogue** |
| O/N 2022 | /11: 9; /12: 10; /13: 10 | /21: 8; /22: 8; /23: 7 |
| M/J 2023 | /11: 6; /12: 7; /13: 7 | /21: 8; /22: 8; /23: 8 |
| O/N 2023 | /11: 8; /12: 9; /13: 9 | /21: 8; /22: 8; /23: 8 |
| M/J 2024 | /11: 8; /12: 8; /13: 7 | /21: 8; /22: 8; /23: 8 |
| O/N 2024 | /11: 8; /12: 9; /13: 9 | /21: 8; /22: 8; /23: 8 |
| M/J 2025 | /11: 8; /12: 7; /13: 7 | /21: 7; /22: 7; /23: 7 |
| O/N 2025 | /11: 10; /12: 11; /13: 8 | /21: 8; /22: 8; /23: 8 |

### Confirmed missing 2022 session
- Cambridge's official availability notice says 9618 first examined in June 2021, is available in June and November, and replaces 9608; 9608 was available only through 2021. Source: https://www.cambridgeinternational.org/Images/596760-2021-syllabus-legacy-notice.pdf
- The May/June 2022 9618 archive has QP/MS for all six AS components: /11, /12, /13, /21, /22 and /23. Paper 2 variants also have inserts. Independent inventory: https://askzbot.com/papers/cambridge/9618 (May/June 2022 entries) and https://qualifiedquest.com/past-papers/a-level/computer-science-9618/2022/s22-11/.
- Exact PDFs have been opened for 9618/11 QP and MS, and for the QP/MS of /12, /13, /21, /22 and /23 through the AskZ file index. The /11 covers confirm 9618/11 Theory Fundamentals, May/June 2022, 75 marks. Still needed: check all remaining covers, inspect every printed question, confirm P2 inserts, add the six variants to the StudyHub catalogue and map every question with exact tests.
- Current catalogue has no 9618 M/J 2022 manifest. This is a real coverage gap, not an unmapped-question issue.

### Release/embargo boundary
- The AskZ 9618 inventory lists October/November 2025 files as public from 1 December 2026, matching the already mapped O/N 2025 batches.
- May/June 2026 9618 files are listed as embargoed until 1 July 2027. Do not claim or add unavailable 2026 papers before they become public. Source: https://askzbot.com/papers/cambridge/9618.

### Exact next CS work
1. Complete the six 9618 M/J 2022 AS component catalogue entries and verify all QP/MS covers plus P2 inserts.
2. Map every printed question for /11, /12, /13, /21, /22 and /23; add unique-key, source and exact question-set assertions; update the Navigator browser totals.
3. Reconcile any additional public 9618 AS sessions/variants against an independent inventory before declaring the 9618 catalogue complete.
4. Keep 9608 as a separate legacy track ending in 2021; do not mix its question IDs or syllabus topics with 9618.


## Mechanics PR validation update — 6 December 2026

- Pull request #35: https://github.com/jalal2431/StudyHub/pull/35 — merged into main on 6 December 2026 as squash commit 5e7d4ead49cecbf4757400f336b77dbb68208715.
- In Useful Tools run 47584441787, the new Mechanics browser checks passed: five syllabus areas are shown directly in the Chapter selector, the duplicate Individual topic selector is hidden, and selecting Kinematics returns mapped questions.
- That run then failed in a separate legacy 9608 file-handling assertion. The mapping contains three matching questions, not two; the browser test was corrected to expect all three (/21 Q3, /22 Q1 and /22 Q5).
- Final Useful Tools run 47584740409 completed successfully. All 16 test steps passed, including Workload Manager, Topical Navigator (including Mechanics), Study Timer and syntax checks.
- The code is merged into main. GitHub Pages publication still needs independent confirmation.

### Immediate next steps
1. Verify run 47584687557 against the latest branch head; repair any remaining test failures without changing unrelated mappings.
2. Mechanics PR #35 is merged; no further approval is needed for future merges because the user explicitly authorised merging when ready.
3. Resume the 9618 audit with the confirmed missing May/June 2022 AS session: add the six component catalogue records and map all printed questions only after QP/MS/insert matching is verified.


## 9618 May/June 2022 catalogue batch — 6 December 2026

- Created branch `cs/9618-mj22-as-catalogue` from the post-merge `main`.
- Added six current-syllabus AS catalogue records: 9618/11, /12, /13, /21, /22 and /23 for May/June 2022.
- Each record has a component-matched direct QP and MS PDF. Paper 2 /21, /22 and /23 also have the matching insert.
- These six files use the AskZ direct-file host because those exact PDFs and the inserts were opened and confirmed as 2022 UCLES papers. Source index: https://askzbot.com/papers/cambridge/9618. Individual QP/MS/insert direct files were opened from the 2022 section.
- The catalogue's provider handling and tests now explicitly recognise AskZ, while preserving PapaCambridge and the six separate Dynamic Papers legacy 9608 overrides. Existing records are unchanged.
- The M/J 2022 AS question-topic map has now been added: 48 question references across all six AS components. See the mapping audit below.
- Independent index lists all 12 components for 2022 M/J (P1–P4, all three variants); current batch intentionally adds the six AS components only. A2 catalogue coverage remains a separate gap to reconcile later.


## Current active batch — 9618 M/J 2022 catalogue

- New branch: `cs/9618-mj22-as-catalogue`, based on post-merge main.
- Added six AS component catalogue records for 9618/11, /12, /13, /21, /22 and /23, M/J 2022. QP and MS direct files were opened and verified individually from AskZ's 2022 archive. Paper 2 /21, /22 and /23 have matching inserts.
- The six new files are served from `files.askzbot.com` and are labelled AskZ; no existing PapaCambridge or Dynamic Papers URLs were changed.
- Catalogue tests were extended to validate the AskZ host/path, all six components, their QP/MS files and all three matching inserts. New total expected catalogue records: 971 (959 PapaCambridge + 6 Dynamic Papers + 6 AskZ).
- This batch is catalogue-only so far. The 9618 topical question map still has no M/J 2022 entries; mapping is the next task and must cover every question using the current 9618 syllabus topic IDs.
- Source index and independent inventory: https://askzbot.com/papers/cambridge/9618. The AskZ index lists all 12 M/J 2022 components (P1–P4 variants 1–3). Only AS P1/P2 are in this active batch; A2 P3/P4 will be reconciled separately rather than silently omitted from the overall CS audit.


## 9618 M/J 2022 AS question map batch — 6 December 2026

- Added 48 topic-level question references to `topical-map.js`: 9618/11 (6), /12 (9), /13 (8), /21 (8), /22 (8), /23 (9). Every question number from the six opened question papers is mapped once.
- Topic assignments were made from the actual UCLES 2022 question-paper content, not inferred from the existing O/N 2022 variants. Paper 1 mappings cover data representation, hardware, CPU, security, system software, databases, logic gates and networks; Paper 2 mappings cover algorithms, data types/records, arrays, ADTs, programming constructs, file handling, testing and software development.
- Map regression tests now expect 1,259 total refs (Physics 560, Maths 187, CS 512) and explicitly verify the six new component question counts and sequential question numbers.
- Browser acceptance now checks the 23 Paper 1 questions, 25 Paper 2 questions, matching AskZ QP links and the separate Paper 2 insert link.
- These mappings are on branch `cs/9618-mj22-as-catalogue` and PR #36; pending CI. Do not merge until all regression/browser tests pass.


## CI correction — 6 December 2026

- Useful Tools run 47585495414 validated the catalogue successfully: 971 component records, including all six AskZ M/J 2022 AS direct QP/MS files and the three Paper 2 inserts.
- The topical map test then failed only because a separate final subject-total assertion still expected the old CS count 464. Actual new count is 512 (48 new M/J 2022 questions). The assertion was corrected to 512 in commit c2cd29f57fb80b73125bffd0d0a4443c877db252.
- The same run did not reach browser tests because the map data test stopped the workflow. Re-trigger full Useful Tools regression on the latest branch head; do not merge until it passes, including browser acceptance.


## Topical Navigator Paper 2 insert action correction — 6 December 2026

- Latest Useful Tools run 47585633600 passed all data/catalogue checks and Workload Manager browser acceptance. The new Topical Navigator browser test confirmed the six M/J 2022 paper mappings and direct QP link, then exposed a UI gap: question cards showed QP/MS actions but omitted the matching Paper 2 insert even though the catalogue record contained it.
- Updated `renderQuestionCard()` to add a separate “Open insert” action whenever the matched paper record has an insert. Existing QP and MS actions remain separate; archive cards already had an insert action.
- Browser acceptance verifies that 9618/21 M/J 2022 Q1 opens the matching insert separately. Re-run full Useful Tools regression against the latest branch head before merging.


## Authoritative checkpoint — 6 December 2026 (after PR #36 merge)

This section supersedes earlier historical notes in this file that still describe the May/June 2022 AS gap, PR #35/#36 as unmerged, or the old map/catalogue totals.

### Merged milestones
- PR #35 — Maths Paper 4 Mechanics selector fix — merged as `5e7d4ead49cecbf4757400f336b77dbb68208715`. The five Mechanics syllabus areas appear as the primary Chapter choices; duplicate topic selector hidden for Maths P4. The Useful Tools run `47584740409` passed all 16 steps.
- PR #36 — 9618 May/June 2022 AS catalogue and question map — merged as `62aff1fc6dec9fa9b1e45b8a7dc4372def519139`.
- PR #36 Useful Tools run `47585791653` completed successfully. Catalogue data tests, topical map tests, Workload Manager browser acceptance, Topical Navigator browser acceptance (including the new M/J 2022 question/insert actions), Study Timer browser acceptance and syntax checks all passed.

### Current authoritative counts
- Topical Question Bank: **1,259** mapped question references — Physics 560, Maths 187, Computer Science 512.
- Computer Science breakdown: **475 current 9618 AS references** + **37 legacy 9608 references**. The 9608 references remain separately labelled as legacy and stop at 2020 in the current mapped slice.
- Current 9618 AS map has **60 component batches**: all six AS components (/11, /12, /13, /21, /22, /23) for both May/June and October/November series from 2021 through 2025. This includes the 48 M/J 2022 questions added in PR #36.
- Paper catalogue: **971 component records** (959 PapaCambridge + 6 Dynamic Papers legacy overrides + 6 AskZ 9618 M/J 2022 records). The 2022 M/J AS records have component-matched direct QP/MS files and separate inserts for /21, /22 and /23.
- Useful Tools landing badge updated to 1,259 mapped question references and 971 paper records.
- The Topical Navigator question cards now expose a separate “Open insert” link whenever the matching paper record includes an insert; QP and MS remain separate actions.

### Current-syllabus CS audit status
- **9618 AS Paper 1/Paper 2 question mapping, 2021–2025: complete against the currently available 10 series.** The current map has one topic-level record per printed question in each of the 60 AS component papers.
- **9608 legacy:** retain as historical practice only; do not expand beyond 2021 or mix 9608 IDs into the 9618 map.
- **A2 catalogue gap still to verify:** the AskZ inventory page lists six 9618 M/J 2022 A2 components (/31, /32, /33, /41, /42, /43), but direct files for those entries were not individually accessible through the index parser during this audit. Do not invent direct URLs or mark them catalogued until the QP/MS files are individually opened and verified. The current Workload Manager syllabus tree for CS is AS-only; A2 topical mapping would require a separately audited A2 syllabus tree before adding P3/P4 question references.
- AskZ inventory source: https://askzbot.com/papers/cambridge/9618. It currently lists 277 files across nine series (2021–2025), with 2026 entries embargoed.

### Deployment status
- Both PRs are merged to GitHub `main`.
- The GitHub Pages URL could not be independently opened by the web check during this session. Do not claim that the live site has updated until a successful live check or Pages deployment confirmation is obtained.

### Next work priority
1. Close the A2 9618 M/J 2022 catalogue gap only if all six QP/MS direct files can be individually verified. Do not create unverified links.
2. Keep the current 9618 AS mapping stable; do not rewrite or duplicate the 475 mapped current-syllabus question references.
3. Move on to Mathematics 9709 and Physics 9702 question-reference expansion, as the user requested. Preserve the existing map, verify exact QP/MS and every question before adding, and update this file after each meaningful batch.
4. Recheck GitHub Pages deployment independently when possible; code merge and live deployment are separate states.


## 2024 expansion — Maths P1 M/J first batch — 6 December 2026

- New branch: `vault/2024-yearly-expansion`, based on current main after the 9618 AS merge and the preserved 2025 audit.
- Verified the official covers and matching mark schemes for 9709/11 M/J 2024 and 9709/13 M/J 2024. Both QPs are Paper 1 Pure Mathematics 1, May/June 2024, 75 marks; both matching MS covers confirm the same component/session and maximum mark.
- Re-audited the existing 9709/12 M/J 2024 record: opened its exact QP and MS; replaced the former PaperStreak landing-page source with the exact direct QP PDF. Its ten existing question mappings were preserved; no duplicate added.
- Added all 11 questions for /11 and all 11 for /13, using the existing P1 syllabus IDs (quadratics, functions, coordinate geometry, circular measure, trigonometry, series, differentiation and integration).
- Public session inventory lists only /11, /12 and /13 for 9709 P1 M/J 2024; no /15 is listed, so no /15 record was invented. Source inventory: https://askzbot.com/papers/cambridge/9709 and https://e2alearning.com/past-papers/caie/as-a-level/9709/2024/mj.
- Updated map regression tests to expect 1,281 total references (Physics 560, Maths 209, CS 512), verify 11 sequential questions in each new component, and verify the existing /12 source is now the exact QP.
- Updated browser acceptance to check 32 2024 M/J P1 questions across /11, /12 and /13 and each matching direct QP link.
- Pending CI. Next: finish the remaining verified 2024 Maths P1/P4 variants, then proceed to Physics 2024.


## 2024 Maths P1 CI snapshot discrepancy — 6 December 2026

- Useful Tools run 47586219825 failed at the final subject-total assertion, reporting expected Maths 187 vs actual Maths 209. Catalogue tests passed (971 records); earlier grade calculator and Workload Manager checks also passed.
- Re-fetched `topical-map-tests.js` from the exact PR head commit `28a30dd563998b4841795cae45337bae3c4826d9`: the committed file at that SHA already expects Maths 209, and the branch file SHA is `4e9820219f63d37764cb66ba9dd6f31badb25387`. Thus the failure log and the file currently stored at the tested head disagree; no additional map edit is warranted until a fresh run on a new head confirms the actual checked-out file.
- Re-trigger full Useful Tools regression after this progress-only commit. Do not merge PR #37 until the new run confirms map and browser checks on the latest head.


## 2024 Maths P1 CI correction — 6 December 2026

- Runs 47586219825 and 47586320836 both exposed the same stale assertion in `countsBySubject` at line 57: it still expected Maths 187 even though the new map correctly contains 209. The later `bySubject.maths` assertion had already been updated; the earlier `countsBySubject` assertion was missed.
- Corrected the remaining assertion to Physics 560 / Maths 209 / CS 512. Catalogue tests passed in both runs (971 component records); no map data change is needed for this correction.
- Trigger the complete Useful Tools workflow again on the latest branch head; browser acceptance has not run yet because the map test stopped the workflow.


## 2024 Maths P1 M/J 2024 batch merged — 6 December 2026

- PR #37 merged into main as `31f48604ceb9f6e918e1ddd96b6814164d5f6006`.
- Useful Tools regression run `47586369865` passed all 16 steps: calculator, Workload Manager data/sync/browser, catalogue (971 records), topical-map data, Topical Navigator browser, Study Timer browser and syntax checks.
- Added 22 new topic-level question references: 9709/11 M/J 2024 (11 questions) and 9709/13 M/J 2024 (11 questions).
- Re-audited existing 9709/12 M/J 2024 (10 questions) in place and replaced the PaperStreak landing-page source with the exact direct QP PDF; no duplicate references.
- Current authoritative totals: 1,281 mapped questions — Physics 560, Maths 209, CS 512. Paper catalogue remains 971 component records.
- Next: finish remaining 2024 Maths P1 F/M and O/N variants, then Maths P4, then Physics 2024. Do not redo the completed 2025 map or the three M/J 2024 P1 variants.


## 2024 Maths P1 February/March batch — 6 December 2026

- Verified exact QP and matching MS for 9709/12 F/M 2024. Both covers confirm Mathematics 9709/12, Paper 1 Pure Mathematics 1, February/March 2024, 75 marks.
- Added all 11 printed questions to the existing Maths P1 topic tree, using the exact direct QP source `9709_m24_qp_12.pdf`.
- Added exact question-sequence, topic-level and QP-source assertions; browser acceptance checks the 11 results and exact direct QP link.
- Expected totals after this batch: 1,292 overall — Physics 560, Maths 220, CS 512. CI pending.


## 2024 Maths P1 F/M 2024 batch merged — 6 December 2026

- PR #38 merged into main as `32f76ca5125c7fda363e784e9a58f40c6e57bc7f`.
- Useful Tools run `47586536724` passed all 16 steps, including the map data check, Workload Manager browser tests, Topical Navigator browser tests, Study Timer and syntax checks.
- Added 11 topic-level references for 9709/12 F/M 2024, with the exact direct QP source and matching MS cover verified.
- Current totals: 1,292 mapped questions — Physics 560, Maths 220, CS 512; catalogue 971 component records.
- Next: complete remaining 2024 Maths P1 O/N variants, then 2024 Maths P4, then Physics 2024.


## 2024 Maths P1 O/N 2024 variant 11 — 6 December 2026

- Verified the 9709/11 O/N 2024 QP and matching MS covers: Paper 1 Pure Mathematics 1, October/November 2024, 75 marks.
- Added all 11 numbered questions to the Maths P1 topic map using the exact direct QP URL. Coverage includes binomial expansion, differentiation, circular measure, quadratics/functions, coordinate geometry, integration, trigonometry, AP/GP and inverse functions.
- Added exact question-sequence, topic-level and direct source assertions; browser acceptance checks the 11 O/N results and matching QP link.
- Current expected totals: 1,303 references — Physics 560, Maths 231, CS 512. CI pending.


## 2024 Maths P1 O/N variants 12 and 13 — 6 December 2026

- Added all ten questions from 9709/12 O/N 2024 and all eleven questions from 9709/13 O/N 2024. Exact QP/MS covers for both confirm the matching Mathematics 9709 P1 component and October/November 2024 session.
- Combined with the already mapped /11 O/N component, all three verified O/N P1 variants now have 32 mapped questions. The independent session inventory does not list /15, and regression tests assert that no /15 mapping is invented.
- Added sequential-question, exact-source and browser link assertions for /12 and /13. Expected totals: 1,324 overall — Physics 560, Maths 252, CS 512. CI pending.


## 2024 Maths P1 O/N batch merged — 6 December 2026

- PR #39 merged into main as `b7422be160a9fca38c5bdcf84850c60ebfc347f8`.
- Useful Tools run `47586761228` passed all 16 steps, including map data, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added 32 question references across 9709/11 (11), /12 (10) and /13 (11) O/N 2024. The exact QP/MS covers were checked and each question has a topic-level mapping and direct QP source. No /15 variant was added because it is not listed in the verified series inventory.
- Current totals: 1,324 mapped questions — Physics 560, Maths 252, CS 512; catalogue 971 component records.
- 2024 Maths P1 coverage now includes F/M /12, M/J /11-/13, and O/N /11-/13. The existing 2024 M/J /12 mapping was re-sourced in place.
- Next: 2024 Maths P4 Mechanics variants, then 2024 Physics P1/P2/P3.


## 2024 Maths P4 first batch — 6 December 2026

- Verified exact QP and matching MS covers for 9709/42 F/M 2024, 9709/41 M/J 2024 and 9709/43 M/J 2024. The existing 9709/42 M/J 2024 QP/MS were also opened and its PaperStreak source was replaced in place with the direct QP PDF.
- Added seven questions each for /42 F/M, /41 M/J and /43 M/J, covering kinematics, forces/equilibrium, Newton's laws, momentum and energy/work/power using the existing five Mechanics topic IDs.
- Preserved the seven existing /42 M/J questions and corrected only their source URL. No duplicate question keys.
- Updated map data tests and browser acceptance to verify 21 M/J questions across /41-/43, seven F/M questions, and exact direct QP links.
- Expected totals: 1,345 mapped questions — Physics 560, Maths 273, CS 512. CI pending.


## 2024 Maths P4 F/M + M/J batch merged — 6 December 2026

- PR #40 merged into main as `b4d49521a0a97e1563bc4d18679709e28d743581`.
- Useful Tools run `47587071317` passed all 16 steps, including map data, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added 21 question references across 9709/42 F/M 2024, /41 M/J 2024 and /43 M/J 2024 (seven questions each).
- Preserved the existing seven 9709/42 M/J 2024 mappings and replaced their PaperStreak source with the exact direct QP PDF.
- Current totals: 1,345 mapped questions — Physics 560, Maths 273, CS 512; catalogue 971 component records.
- Next: complete 9709 P4 O/N 2024 /41, /42, /43; then begin 9702 Physics 2024.


## 2024 Maths P4 O/N variants mapped — 6 December 2026

- Added all questions from 9709/41 O/N 2024 (8), /42 (7) and /43 (7), 22 total. Exact QP/MS covers were opened for each component and the questions were mapped to the five existing Mechanics syllabus areas.
- Browser acceptance now checks all 22 results and exact direct QP links for each variant. Map tests verify sequential question numbers, topic-level IDs and exact sources.
- Expected totals: 1,367 overall — Physics 560, Maths 295, CS 512. CI pending.


## 2024 Maths P4 O/N batch merged — 6 December 2026

- PR #41 merged into main as `76692100fa64202706f356e1ea54e0c397aba895`.
- Useful Tools run `47587254667` passed all 16 steps, including map/catalogue data checks, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added 22 question references for 9709/41 (8), /42 (7) and /43 (7) O/N 2024.
- Current totals: 1,367 mapped questions — Physics 560, Maths 295, CS 512; catalogue 971 component records.
- **2024 Maths P1 and P4 are now mapped for all verified 2024 sessions/components in the current catalogue:** P1 F/M /12; M/J /11,/12,/13; O/N /11,/12,/13. P4 F/M /42; M/J /41,/42,/43; O/N /41,/42,/43. Existing 2024 records were preserved and re-sourced where they previously pointed to PaperStreak.
- Next priority: begin 2024 Physics 9702 P1/P2/P3 mapping, starting with May/June components and then F/M and O/N. Keep P3 practical skills mapped separately from theory topics.


## 2024 Physics P1 M/J first batch — 6 December 2026

- Verified exact QP and matching MS covers for 9702/11 M/J 2024 and 9702/13 M/J 2024. Both are 40-question Paper 1 MCQ components; the mark schemes list Q1–Q40. The existing 9702/12 M/J 2024 40-question map was retained and its source updated to the exact direct QP URL.
- Added chapter-level mappings for all 40 questions in /11 and all 40 in /13, using the existing 11 AS Physics chapter IDs. Added map tests for sequential numbering, chapter assignments, exact direct sources, and 120 total M/J 2024 P1 MCQs across /11,/12,/13.
- Browser acceptance checks all 120 results and direct QP links for /11 and /13.
- Expected totals: 1,447 overall — Physics 640, Maths 295, CS 512. CI pending.


## 2024 Physics P1 M/J batch merged — 6 December 2026

- PR #42 merged into main as `13edc3f7a5497ff20abe6af2a1afcb1331530ee0`.
- Useful Tools regression run `47587675804` passed all 16 steps, including map data, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added 40 chapter-level MCQ references each for 9702/11 and /13 M/J 2024; retained the existing 40-question /12 map and updated its source to the exact direct QP PDF.
- The 2024 M/J Physics P1 set now has 120 mapped MCQs across /11,/12,/13.
- Current totals: 1,447 mapped questions — Physics 640, Maths 295, CS 512; catalogue 971 component records.
- Next: add 9702/22 F/M 2024 Paper 2, then continue the remaining 2024 Physics P1/P2/P3 variants. P3 practical skills remain a separate mapping scope.


## 2024 Physics P2 F/M 2024 — 6 December 2026

- Verified the 9702/22 F/M 2024 QP and matching MS covers: Paper 2 AS Structured Questions, February/March 2024, 60 marks. The QP contains eight numbered questions.
- Added all eight questions to the existing AS Physics chapter tree: units/power/intensity; projectile motion and fluid forces; deformation/Young modulus; alpha decay and momentum; transverse/EM waves; double-slit interference and stationary waves; internal resistance and filament-lamp circuits; fundamental particles and radioactive decay.
- Added map and browser assertions for eight sequential questions, exact QP source and direct opening.
- Expected totals: 1,455 overall — Physics 648, Maths 295, CS 512. CI pending.


## 2024 Physics P2 F/M batch merged — 6 December 2026

- PR #43 merged into main as `e01ad33ab2496172149df26f4545d051e0b22aa5`.
- Useful Tools regression run `47587909511` passed all 16 steps, including map/catalogue data checks, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added all eight questions from 9702/22 F/M 2024 to the AS Physics chapter map, with the exact direct QP source and matching MS cover verified.
- Current totals: 1,455 mapped questions — Physics 648, Maths 295, CS 512; catalogue 971 component records.
- Next: complete remaining 2024 Physics P1 F/M and O/N variants, then P3 practical variants. 2024 P2 F/M /22 is now covered; M/J and O/N P2 variants were already mapped.


## 2024 Physics P1 F/M variant 12 — 6 December 2026

- Verified exact QP and matching MS covers for 9702/12 F/M 2024. Both confirm Physics Paper 1 Multiple Choice, February/March 2024; the paper contains 40 questions.
- Added all 40 MCQs at chapter level using the existing 11 AS Physics theory chapters. Topic distribution covers units/dimensional analysis, dynamics, kinematics, fluid forces/pressure, moments, work-energy, deformation, waves/superposition, electricity/circuits and particle physics.
- Added sequential Q1–Q40, exact source and browser acceptance checks. Expected totals: 1,495 overall — Physics 688, Maths 295, CS 512. CI pending.


## 2024 Physics P1 F/M batch merged — 6 December 2026

- PR #44 merged into main as `9cd42168d53e919433e534d1e4e3bb55694071e6`.
- Useful Tools run `47588164760` passed all 16 steps, including data/catalogue, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added all 40 MCQs from 9702/12 F/M 2024 with chapter-level mappings and exact direct QP source.
- Current totals: 1,495 mapped questions — Physics 688, Maths 295, CS 512; catalogue 971 component records.
- 2024 Physics P1 coverage now includes F/M /12 and M/J /11,/12,/13. O/N /11,/12,/13 remain to map. 2024 P2 includes F/M /22 plus the already-mapped M/J/O/N variants. P3 practical components remain uncompleted.


## 2024 Physics P1 O/N variants mapped — 6 December 2026

- Added all 40 MCQs for 9702/11, /12 and /13 O/N 2024, 120 total. Matching mark schemes were opened and confirm all three components have Q1–Q40 and 40 marks; exact QP/MS covers match October/November 2024.
- Mapped all questions across the existing 11 AS Physics theory chapters, with exact direct QP source per component. Added sequential-number, chapter-level, source and browser assertions for all 120 results and direct QP links.
- Expected totals: 1,615 overall — Physics 808, Maths 295, CS 512. CI pending.


## 2024 Physics P1 O/N batch merged — 6 December 2026

- PR #45 merged into main as `cfe2c330297fabcd6b26ace5f7d678af6ac730e9`.
- Useful Tools run `47588410599` passed all 16 steps, including map/catalogue checks, Workload Manager browser, Topical Navigator browser, Study Timer and syntax checks.
- Added all 40 MCQs for each of 9702/11, /12 and /13 O/N 2024, 120 total, with chapter-level mappings and exact direct QP sources.
- Current totals: 1,615 mapped questions — Physics 808, Maths 295, CS 512; catalogue 971 component records.
- 2024 Physics P1 is now covered for F/M /12, M/J /11-/13 and O/N /11-/13 (280 MCQs total). 2024 P2 includes F/M /22 plus the already-mapped M/J and O/N components. Next: map 2024 P3 practical components, then continue expanding Physics P2/P3 and earlier available sessions.


## 2024 Physics P3 practical batch — 6 December 2026

- Verified the catalogue's 11 practical components: F/M /33; M/J /31,/32,/33,/34,/35; O/N /31,/33,/34,/35,/36. Opened each exact QP and matching MS; QPs show two practical questions and matching MS covers confirm 40-mark Paper 3 components.
- Added both questions for all 11 components (22 references) using the existing practical-skills hierarchy: apparatus/measurement, data collection and quality, tables/graphs, interpretation, conclusions, uncertainty and evaluation. This follows the established 2025 P3 mapping structure and does not introduce new skill IDs.
- Added map assertions for two sequential questions per component, practical-skill IDs and exact QP source. Browser checks cover F/M, M/J and O/N 2024 sessions and direct QP links.
- Expected totals: 1,637 overall — Physics 830, Maths 295, CS 512. CI pending.


## 2024 Physics P3 browser regression correction — 6 December 2026

- Useful Tools run `47588686999` passed data/catalogue checks and Workload Manager browser tests, then failed at the old initial Paper 3 browser assertion. That assertion only allowed `/25` references, but this PR correctly adds `/24` practical papers to the default archive.
- Updated the initial P3 acceptance check to allow the verified 2024 and 2025 question-reference years while still requiring valid 9702 Paper 3 Q1/Q2 records. This is a stale browser expectation, not a map or source error.
- Re-run the full Useful Tools workflow on the new branch head before merging PR #46.


## 2024 Physics P3 batch merged — 6 December 2026

- PR #46 merged into main as `d114b481d2ee710b22e683e6b0832843d96c8b17`.
- Useful Tools regression run `47588836142` passed all 16 steps, including map/catalogue validation, Workload Manager browser, Topical Navigator browser, Study Timer and JavaScript syntax checks.
- Added both practical questions for all 11 verified 9702 2024 P3 components: F/M /33; M/J /31–/35; O/N /31,/33,/34,/35,/36. Total 22 new question references mapped to existing P3 practical-skills topics.
- Current totals: 1,637 mapped questions — Physics 830, Maths 295, CS 512; catalogue 971 component records.
- 2024 Physics P1 coverage: F/M /12, M/J /11-/13, O/N /11-/13. 2024 P3: all 11 available catalogue components. Next priority: verify and map 2024 Physics P2 variants comprehensively, then work backwards through 2023/2022 and fill any catalogue gaps. Do not invent unavailable component variants.

 
## 2024 Physics Paper 2 direct-source verification — 6 December 2026

- The six M/J and O/N 2024 P2 mappings were already present in the chapter map (40 questions total), but their source field resolved through the generic Pastopic index. Replaced those six generic sources with exact direct QP PDFs, preserving the existing chapter assignments and question counts.
- Verified the 2024 catalogue inventory: M/J /21,/22,/23 and O/N /21,/22,/23. Public archive listings show matching QP/MS filenames for all six. Question text was checked for representative papers including M/J /21,/22 and O/N /21,/22,/23; the maps preserve the existing syllabus chapter assignments rather than duplicating paper wording.
- Added sequential question-number, chapter-level, exact-source assertions for all six components and browser acceptance for all 40 questions plus direct QP links for each variant. The eight-question F/M /22 entry remains unchanged.
- This is a source-link correction, not a question-count expansion: total remains 1,637 (Physics 830, Maths 295, CS 512). Full regression pending.


## 2024 Physics P2 exact-source correction merged — 6 December 2026

- PR #47 merged into main as `0fb13b9557cd2fbfc256c2451a5586a0603f733c`.
- Useful Tools workflow run `47589201773` passed all 16 checks, including question-map/catalogue validation, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and JavaScript syntax checks.
- Corrected the six existing M/J and O/N 2024 Physics P2 components (/21, /22, /23 in each session): replaced generic Pastopic index sources with exact direct QP URLs. Existing chapter assignments and all 40 question references were preserved.
- Added sequential numbering, chapter-level mapping and exact source assertions for all six components; browser checks now verify all 20 M/J results, all 20 O/N results and the six matching direct QP links. F/M /22 remains unchanged.
- Current totals remain 1,637 mapped questions — Physics 830, Maths 295, CS 512; catalogue 971 component records.
- Next Physics priority: expand earlier 2023 and 2022 papers where catalogue entries exist, audit missing catalogue components, and preserve exact QP sources and regression/browser coverage. Continue Maths after the 2024 Physics audit.

 
## 2023 Physics May/June catalogue gap found and fixed — 6 December 2026

- A catalogue audit found that Physics 9702 May/June 2023 was missing entirely, even though the 2023 February/March and October/November sessions were present. This would have hidden an entire 17-component session from the Full Paper Finder.
- Added the verified M/J 2023 component set: P1 /11,/12,/13; P2 /21,/22,/23; P3 /31,/32,/33,/34,/35; P4 /41,/42,/43; P5 /51,/52,/53. The matching QP and MS filenames are available in the public Cambridge paper archives.
- Added catalogue regression assertions for the exact 17-component inventory and matching direct QP/MS filenames. The catalogue increases from 971 to 988 component records (PapaCambridge records from 959 to 976); question-map totals are unchanged in this catalogue-only change.
- This is a verified catalogue completeness correction. Next: map the 2023 Physics P2 and other useful components against the newly exposed catalogue entries, with exact sources and tests.


## 2023 M/J catalogue regression fix — 6 December 2026

- Initial run `47589419113` failed only in the new catalogue assertion: `assert.deepEqual` compared an array created inside the VM context with a host-realm array. The printed actual and expected component lists were identical; this was a cross-realm prototype mismatch, not a catalogue-content mismatch.
- Changed the assertion to compare the sorted component list as a comma-joined string, while retaining the exact 17-component inventory and matching QP/MS direct filename checks. Re-run the full workflow before merging PR #48.


## 2023 Physics May/June catalogue gap merged — 6 December 2026

- PR #48 merged into main as `37455a846744b639f571a4fbf715ab251cd8c1f8`.
- Useful Tools workflow run `47589480094` passed all 16 checks after correcting a cross-realm assertion in the new catalogue test.
- Added the missing Physics 9702 May/June 2023 session with all 17 available components: P1 /11-/13, P2 /21-/23, P3 /31-/35, P4 /41-/43 and P5 /51-/53. The QP/MS file inventory was independently cross-checked against public archives.
- Full Paper Finder catalogue now contains 988 direct-PDF component records (976 PapaCambridge, 6 Dynamic Papers legacy overrides, 6 AskZ 9618 M/J 2022 files). Question-map totals remain 1,637 — Physics 830, Maths 295, CS 512.
- New finding: 2023 M/J was a missing Physics session, not an unavailable session. Continue by adding topic references for newly exposed 2023 Physics papers, starting with P2, then audit P1/P3/P4/P5 and older years. Do not assume catalogue omissions are true exam-session omissions.

 
## 2023 Physics Paper 2 mapping batch — 6 December 2026

- Added all seven catalogue-verified 2023 P2 components: F/M /22; M/J /21,/22,/23; O/N /21,/22,/23. Mapped 50 question references across the existing AS theory chapter hierarchy, with exact direct QP URLs.
- Map tests verify each paper's sequential question numbering, non-empty chapter mappings and exact direct source. Browser tests verify the F/M seven-question result, M/J 21-question result, O/N 22-question result and direct QP links for all seven components.
- Expected new totals: 1,687 overall — Physics 880, Maths 295, CS 512. Full regression pending.


## 2023 Physics P2 mapping batch merged — 6 December 2026

- PR #49 merged into main as `f7753da5e11b821f9eb6f586f82f0c6d7aaa23d5`.
- Useful Tools workflow run `47589678710` passed all 16 checks, including catalogue/map regression, Workload Manager browser, Topical Navigator browser, Study Timer and JavaScript syntax checks.
- Added all seven available 2023 Physics P2 components: F/M /22; M/J /21,/22,/23; O/N /21,/22,/23. This adds 50 chapter-level question references with exact direct QP URLs.
- Map assertions verify sequential question numbers, non-empty chapter assignments and exact QP source for all seven components. Browser checks verify all 7 F/M, 21 M/J and 22 O/N results and all seven direct QP links.
- Current totals: 1,687 mapped questions — Physics 880, Maths 295, CS 512; Full Paper Finder catalogue 988 components.
- Next: map the 2023 Physics P1 components (F/M /12, M/J /11-/13, O/N /11-/13) and practical P3 components, then continue 2022 and Maths. Audit every catalogue row against independent archives before assuming missing sessions do not exist.


## 2023 Physics Paper 1 research checkpoint — 6 December 2026

- Next mapping target after the merged 2023 P2 batch is 2023 Physics P1. Catalogue availability: F/M /12; M/J /11,/12,/13; O/N /11,/12,/13. Independent Paperstreak year inventory corroborates the same seven P1 components.
- Question-by-question topic inventories retrieved so far:
  - F/M /12: https://paperstreak.com/past/9702_m23_12
  - M/J /11: https://paperstreak.com/past/9702_s23_11
  - M/J /12: https://paperstreak.com/past/9702_s23_12
  - M/J /13: https://paperstreak.com/past/9702_s23_13
  - O/N /12: https://paperstreak.com/past/9702_w23_12
- Each of the above Paperstreak pages lists all 40 questions and its topic tag. Paperstreak explains its topic tagging is automated, second-checked automatically and sample spot-checked by a person, not manually checked for every tag. Treat as a useful cross-reference, not an unquestionable authority; check chapter assignments against the syllabus and question papers before mapping.
- Still need full topic inventories for O/N /11 and /13. Search snippets only confirmed selected individual questions; full page access was unavailable in the last research attempt. Do not fill those components from assumptions or copy another variant's sequence.
- Public archive listings independently confirm QP/MS files for the seven components; the catalogue already exposes all seven. The M/J archive is listed at https://www.papersdaddy.com/cambridge/a-level/physics-9702/2023-may-june and O/N at https://www.papersdaddy.com/cambridge/a-level/physics-9702/2023-oct-nov. F/M is listed at https://azpastpapers.com/past-papers/cie/asa-level/physics-9702/2023/.
- No 2023 P1 map data has been changed in this research checkpoint. Current map totals remain 1,687 (Physics 880, Maths 295, CS 512); catalogue remains 988 components. Next step: complete source-level topic verification for all seven variants, then add 280 chapter-level references with exact direct QP URLs, map assertions and browser coverage.


## 2023 Physics Paper 1 source research update — 6 December 2026

- Continued from the previous 2023 P1 research checkpoint. No question-map records have been added or changed in this research-only batch.
- Opened the exact 9702/11 October/November 2023 question-paper PDF from XtraPapers. Its printed cover confirms Physics Paper 1 Multiple Choice, component 9702/11, October/November 2023, 40 questions and 40 marks. The first half of the paper (Q1–Q20) was inspected directly; remaining questions still require review before any mapping.
- Independent topic-distribution cross-check discovered at AIDE AI's 2023 O/N 9702 page: https://learningaide.ai/past-papers/as-a-level/physics-9702/2023-oct-nov. It lists all three O/N P1 variants (/11, /12, /13), each with 40 questions, and provides aggregate syllabus-topic counts. This is only a cross-check: it does not expose question-by-question tags and must not be used to invent an individual question's mapping.
- The AIDE AI page reports aggregate topic coverage for /11 (12 topics), /12 (11 topics) and /13 (13 topics); topic counts can exceed 40 because a question may cover multiple topics.
- Public archive search corroborates that O/N 2023 has matching QP and MS files for 9702/11, /12 and /13. The session inventory is also listed at https://www.papersdaddy.com/cambridge/a-level/physics-9702/2023-oct-nov and https://azpastpapers.com/past-papers/cie/asa-level/physics-9702/2023/.
- Important limitation: the previous Paperstreak research still lacks full per-question topic inventories for O/N /11 and /13. The AIDE aggregate summary does not close this gap. Do not append mappings until each QP is inspected question-by-question, chapter IDs are checked against the syllabus, and the exact matching MS/QP covers are confirmed.
- Next: finish inspecting 9702_w23_qp_11 (Q21–Q40), verify its matching MS cover, and build a 40-question chapter-level mapping from the actual questions. Then repeat independently for /13. Keep /12's existing mapping and do not duplicate it. Run map and browser tests only after adding complete, source-verified component batches.


### 9702/11 O/N/23 paper-pair verification — 6 December 2026

- Completed inspection of all 40 questions in the 9702/11 O/N/23 QP. The printed QP cover identifies Physics Paper 1 Multiple Choice, 9702/11, October/November 2023, 40 marks. The question sequence spans measurements, mechanics, moments, fluids, work/energy, deformation, waves/superposition, electricity/circuits and particle physics.
- Opened the matching 9702/11 O/N/23 MS text/PDF. Its printed cover confirms the same syllabus/component/session and a maximum mark of 40; the answer key runs sequentially from Q1 to Q40. This verifies the paper pair and numbering, not the final topic map.
- QP inspection source: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf
- Matching MS inspection source: https://dynamicpapers.com/paper/2015/09/9702_w23_ms_11/
- No StudyHub question-map records were changed in this verification step. Before adding the 40 records, cross-check the proposed chapter assignments against the existing 9702 AS chapter tree and its syllabus descriptions; do not rely on aggregate topic counts alone.
- Next: add and test the 40-question /11 mapping with exact direct QP URL, then repeat the same complete QP/MS and topic audit for /13. The existing /12 map must remain unchanged.


## 2023 Physics Paper 1 O/N variant 11 mapped — 6 December 2026

- Continued from the latest source-research checkpoint at main commit 9c8ccdfa17ec245e46abfee4bac5e773529c7ef6. No previous progress entries or map records were overwritten.
- Completed a question-by-question inspection of the 9702/11 October/November 2023 question paper. Its printed cover confirms component 9702/11, Paper 1 Multiple Choice, October/November 2023, 40 questions and 40 marks. The matching 9702_w23_ms_11 mark-scheme cover confirms the same component/session and 40-mark maximum.
- Added 40 chapter-level references using the existing 11 AS Physics chapter IDs. Each question was classified from its actual prompt: physical quantities/units, kinematics, dynamics, forces and moments, work-energy, deformation, waves, superposition, electricity, circuits and particle physics. No question wording or answer content is copied into StudyHub.
- Added data-regression assertions for all 40 sequential questions, chapter-level IDs and the exact QP source. Added browser acceptance checks for the Q1–Q40 range and the direct paper link.
- QP inspection: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_11.pdf. Matching MS cover and numbering: https://dynamicpapers.com/paper/2015/09/9702_w23_ms_11/.
- PR #50 merged to `main` as commit `c80bba7869ee044dc84ee9c5d3373a4094318332` after the full Useful Tools regression workflow passed. The final passing run was `47626984713` on head `341e6aa9300e1e23a93869050f5c3b468e55dd45`; data tests, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- A first browser run caught an incorrect test-only Paper selector value (`p1-p2`) in the new Physics test. Corrected it to `p1`; the full workflow then passed. No production selector behaviour was changed for this correction.
- Current totals after merge: 1,727 mapped questions — Physics 920, Maths 295, CS 512; Full Paper Finder catalogue remains 988 components. The new 40-question /11 batch is included in the Topical Navigator map and tested through the browser UI.
- Merge is confirmed. GitHub Pages build and deployment workflow `47627063482` completed successfully for progress-ledger commit `de0621010f097458c759c31c9d82fdba7bbb27a9`, which includes the merged application commit `c80bba7869ee044dc84ee9c5d3373a4094318332`. A direct live-page fetch was unavailable in this environment, so visual/browser verification against the public URL is still not claimed.
- Next: inspect and map 9702/13 O/N/23 independently; do not copy the /11 sequence. Then map verified 2023 P1 M/J variants and P3 components, followed by 2022 catalogue audit and question-map expansion. Keep 2024 mappings unchanged.


## 2023 Physics Paper 1 O/N variant 13 mapped — 6 December 2026

- Independently inspected all 40 questions in the printed 9702/13 O/N/23 QP and checked the matching 9702/13 O/N/23 mark-scheme cover. The QP identifies component 9702/13, Paper 1 Multiple Choice, October/November 2023, 40 questions and 40 marks; the matching MS confirms the same component/session and maximum mark.
- Added 40 chapter-level question references using the existing 11 AS Physics chapter IDs. This /13 sequence was classified from its own prompts and differs from the /11 variant; no /11 sequence was copied.
- Added map assertions for all 40 sequential questions, chapter-level assignments and the exact direct QP source. Added browser checks for Q1 and Q40 and the exact /13 QP link. Updated expected map totals and the combined 2023 Physics P1/P2 count.
- QP inspection: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_qp_13.pdf. Matching MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w23_ms_13.pdf.
- PR #51 merged to `main` as commit `2518e4aec3ee70edbe2f70dc557641840a34651f` after Useful Tools regression run `47627206408` passed. All data, catalogue, Workload Manager browser, Topical Navigator browser, Study Timer browser and syntax checks passed.
- Current totals after merge: 1,767 mapped questions — Physics 960, Maths 295, CS 512; Full Paper Finder catalogue remains 988 components. The two O/N 2023 P1 variants (/11 and /13) each expose all 40 questions, have independent chapter sequences and direct QP links.
- The /13 assignments were checked against the printed question prompts and the matching 9702/13 O/N/23 mark-scheme cover; no question wording or answer content is stored in StudyHub.
- GitHub Pages build and deployment workflow `47627310351` completed successfully for progress-ledger commit `2164cc9bfc3de95571ed4c4abbb9a32175662513`, which includes the merged /13 application commit `2518e4aec3ee70edbe2f70dc557641840a34651f`. A direct live-page fetch was unavailable, so public-site visual verification is not claimed.
- Next: continue 2023 Physics P1 M/J variants and practical P3 coverage, followed by the 2022 catalogue audit. Preserve all existing maps and do not expand legacy 9608 beyond the agreed pre-2021 coverage.


## 2023 Physics Paper 1 M/J variants mapped — 6 December 2026

- Added all 120 question references for 9702/11, /12 and /13 May/June 2023. Each variant has its own independently classified 40-question sequence; no sequence was copied across variants.
- Source verification: all three printed QP covers confirm Paper 1 Multiple Choice, May/June 2023 and 40 questions/40 marks. The three matching MS covers confirm the same component/session and maximum mark. The Paperstreak question-topic lists were used only as a cross-check; chapter assignments were checked against the printed question prompts and StudyHub's AS Physics chapter hierarchy.
- Added data assertions for complete sequential Q1–Q40 coverage, chapter-level IDs and exact direct QP URLs for all three components. Added browser acceptance checks for all 120 results and the three exact QP links. Updated overall totals and the 2023 Physics paper-year aggregate.
- QP sources: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_11.pdf, https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_12.pdf, https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s23_qp_13.pdf. Matching MS sources use the same paths with ms in place of qp.
- PR #52 merged to main as commit `edf09947f136189ab774ce400192407467533b69` after Useful Tools regression run `47627553064` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first test attempt exposed a test-filter issue only: the M/J 2023 aggregate included 21 mapped Paper 2 questions. The filter was narrowed to components 11, 12 and 13; all 120 Paper 1 questions then passed validation. No production mapping records needed correction.
- Current totals after merge: 1,887 mapped questions — Physics 1,080, Maths 295, CS 512; Full Paper Finder catalogue remains 988 components. 2023 Physics P1 coverage now includes F/M /12, M/J /11-/13 and O/N /11,/13, with 200 question refs across the five mapped P1 components.
- GitHub Pages build and deployment workflow `47627631240` completed successfully for progress-ledger commit `d3148d4c8f5e6e9974029adb5762a91ae2eaa18f`, which includes the merged M/J application commit `edf09947f136189ab774ce400192407467533b69`. A direct live-page fetch was unavailable, so public-site visual verification is not claimed.
- Next: continue 2023 Physics P3 practical variants and then audit 2022 coverage. Keep the 2024 maps unchanged and do not expand 9608 beyond the agreed pre-2021 scope.


## 2023 Physics Paper 3 practical components mapped — 6 December 2026

- Added both practical questions for all eleven 2023 catalogue components: F/M /33; M/J /31–/35; O/N /31 and /33–/36. Each QP is independently linked to its exact direct PDF; no unavailable component was invented.
- Inspected each printed QP and its matching MS cover. The papers cover different practical investigations (including equilibrium, pendulums, circuits, resistivity and motion); the two question records are tagged to the practical-skill outcomes rather than forced into the 11 theory chapters.
- Added data tests for both question numbers, practical topic IDs, exact sources and all 22 references. Added browser acceptance checks for all 11 component/session labels and direct QP links. Updated overall subject and map totals.
- PR #53 merged to main as commit `473c01d21e11217dcd793c47845e4a355a355314` after Useful Tools regression run `47628025062` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first browser run exposed a stale assertion that expected Paper 3 results to contain only 2024–2025 references. Updated the expected range to 2023–2025; the rerun passed. Production mapping records did not need correction.
- Current totals after merge: 1,909 mapped questions — Physics 1,102, Maths 295, CS 512; Full Paper Finder catalogue remains 988 components. 2023 P3 now covers all 11 available components and both questions in each.
- Pages deployment for the latest application commit is pending; verify the latest Pages workflow before claiming the P3 batch is live.
- Next: audit the 2022 question map/catalogue for gaps and expand verified missing references. Keep all 2024/2025 maps unchanged and do not expand 9608 beyond the agreed pre-2021 scope.


## 2022 Physics catalogue gap identified — 6 December 2026

- The 2022 catalogue audit found a missing session-level gap: the Physics catalogue listed only the February/March 2022 five-component session, while the full May/June and October/November 2022 sessions were absent.
- Independent session inventories confirm 17 components for M/J 2022 (11, 12, 13; 21, 22, 23; 31–35; 41–43; 51–53) and 17 for O/N 2022 (11, 12, 13; 21, 22, 23; 31, 33–36; 41–43; 51–53). Direct QP/MS file patterns were sampled against the PapaCambridge archive.
- Added both missing 17-component Physics manifests, catalogue assertions for exact component coverage and matching direct QP/MS URLs, and a cache-bust update for the Full Paper Finder.
- PR #54 merged to main as commit `a991cf723a0cd5f0f1627e5db4589bf781b1915f` after Useful Tools regression run `47628439779` passed. Catalogue data validation, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- Current catalogue count after merge: 1,022 component records (1,010 PapaCambridge, 6 verified Dynamic Papers legacy overrides, 6 verified AskZ 9618 M/J 2022 direct files). The question map was not changed in this catalogue-only batch; mapping 2022 Physics variants remains a follow-up.
- GitHub Pages build and deployment workflow `47628546188` completed successfully for progress-ledger commit `afaee2aaf301463c84620a4ed37ad4217c1d7cdd`, which includes the merged catalogue commit `a991cf723a0cd5f0f1627e5db4589bf781b1915f`. The public Past Paper Finder route rendered successfully in a live browser read; full interactive filter verification remains covered by CI rather than claimed from that page read.
- Next: continue the 2022 question-map audit across Physics, Maths and 9618 Computer Science, using verified papers and session inventories. Preserve the 2024/2025 maps and existing 9608 historical coverage.


## 2022 Physics Paper 1 M/J and O/N variants mapped — 6 December 2026

- Added all 240 question references across 9702/11, /12 and /13 in both May/June and October/November 2022. Each of the six 40-question variants has its own independently classified chapter sequence.
- Printed QP covers confirm the matching 2022 session and Paper 1 Multiple Choice format; matching MS covers were checked for the available components. Paperstreak per-question topic inventories were used only as a cross-check, with chapter assignments made against the printed paper and the existing 11 AS Physics chapters.
- Added map tests for complete sequential Q1–Q40 coverage, non-empty chapter IDs and exact direct QP sources for all six components. Added browser checks for all 240 results and all six direct links. Updated total reference and subject counts.
- PR #55 merged to main as commit `b87119e9384dbee29ac9d5cb58e5260e9b67a296` after Useful Tools regression run `47628959728` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first browser attempt found a test-only selector mismatch (`p1-p2` versus the UI's `p1` value); the test was corrected and the rerun passed. No production map records needed correction.
- Current totals after merge: 2,149 mapped questions — Physics 1,342, Maths 295, CS 512; Full Paper Finder catalogue remains 1,022 components. The new 2022 Physics P1 batch contributes 240 references across six M/J and O/N variants.
- Pages deployment for the latest application commit is pending; verify the latest Pages workflow before claiming the 2022 map is live.
- Next: audit 2022 Physics Paper 2 and practical Paper 3, then continue the 2022 Maths and 9618 CS map gaps. Preserve existing 2024/2025 maps and the historical 9608 boundary.


## 2022 Physics Paper 3 practical components mapped — 6 December 2026

- Added both practical questions for all eleven 2022 catalogue components: F/M /33; M/J /31–/35; O/N /31 and /33–/36. The printed QPs show two practical tasks per component, and each reference links to its exact direct QP PDF.
- The experiments differ by variant (including liquid density, spring systems, circuits, oscillations, resistivity, stability and balancing). The two questions are tagged against the existing practical-skill outcomes, not forced into the 11 theory chapters.
- Added data tests for Q1/Q2, practical topic IDs and exact sources across all eleven components. Added browser checks for all 22 references and all eleven direct QP links. Updated map totals.
- PR #56 merged to main as commit `69d06b0acb2e5e80fd08c1040509064bb2ba3409` after Useful Tools regression run `47629228174` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first browser attempt found a stale Paper 3 initial-result assertion that stopped at 2023–2025. Updated it to include 2022; the rerun passed. No production map records needed correction.
- Current totals after merge: 2,171 mapped questions — Physics 1,364, Maths 295, CS 512; Full Paper Finder catalogue remains 1,022 components. The 2022 P3 batch contributes 22 references across eleven F/M, M/J and O/N components.
- Pages deployment for the latest application commit is pending; verify the latest Pages workflow before claiming the 2022 P3 map is live.
- Next: audit 2022 Physics Paper 2 question mapping, then continue 2022 Maths and 9618 CS map gaps. Preserve existing 2024/2025 mappings and the historical 9608 boundary.


## 2022 Physics Paper 2 components mapped — 6 December 2026

- Added all 47 structured-question references across seven 2022 Physics Paper 2 components: F/M /22; M/J /21–/23; O/N /21–/23.
- Each question was assigned one or more of the existing 11 AS Physics chapters based on the printed QP content. The Paperstreak topic inventories were used as a secondary cross-check; the exact QP and matching MS covers were verified for all seven components.
- Added data tests for each component's expected question count, sequential numbering, chapter IDs and exact direct QP source. Added browser acceptance checks for all 47 results and all seven direct links.
- PR #57 merged to main as commit `717ee8fdf09c5fe1bc42fdc266084a414413cafb` after Useful Tools regression run `47629523934` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first data-test attempt used the UI label `p2` as the map's internal paper ID. Corrected the test to use the shared `p1-p2` map ID while retaining the Paper 2 UI filter; all tests then passed. No production mapping records needed correction.
- Current totals after merge: 2,218 mapped questions — Physics 1,411, Maths 295, CS 512; Full Paper Finder catalogue remains 1,022 components. 2022 Physics P1, P2 and P3 are now mapped for all available M/J and O/N components, plus F/M where available.
- Pages deployment for the latest application commit is pending; verify the latest Pages workflow before claiming the 2022 P2 map is live.
- Next: audit the 2022 Maths and 9618 Computer Science question-map coverage and fill verified gaps. Preserve existing 2024/2025 maps and the historical 9608 boundary.


## 2022 AS Mathematics P1 and M1 variants mapped — 6 December 2026

- Added all 124 question references for the seven 2022 Pure Mathematics 1 components (F/M /12, M/J /11–/13, O/N /11–/13) and seven Mechanics 1 components (F/M /42, M/J /41–/43, O/N /41–/43).
- P1 contributes 76 questions (M/J /11 has 10; the other six components have 11 each). M1 contributes 48 questions (O/N /41 has 6; the other six have 7 each).
- Topic assignments were checked against the printed question papers and cross-checked with per-question topic inventories. Exact direct QP sources and matching catalogue MS entries were verified for all 14 components.
- Added data tests for expected question counts, sequential numbering, topic IDs and exact direct QP sources. Added browser acceptance checks for all 124 results and all 14 direct QP links.
- PR #58 merged to main as commit `63dd4d4d52ee0ab27d9832b86b4d8ffd0543e3a6` after Useful Tools regression run `47630109377` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first browser attempt found a stale default Maths P1 total (182); updated it to 258 to include the 76 newly mapped 2022 P1 questions. The corrected full browser suite passed. No production mappings needed correction.
- Current totals after merge: 2,342 mapped questions — Physics 1,411, Maths 419, CS 512; Full Paper Finder catalogue remains 1,022 components. The 2022 AS Maths batch adds 76 Pure 1 and 48 Mechanics 1 question references across 14 components.
- Audit note: current 9618 AS map covers available 2021–2025 M/J and O/N Paper 1 and Paper 2 components, but does not yet include 2026 M/J. The 2026 M/J set has been confirmed released (13 August 2026), with P1 /11–/13 and P2 /21–/23 question papers and mark schemes.
- Next: map the six released 2026 M/J 9618 AS components independently from their printed QPs, then audit remaining Maths and Physics gaps. Keep 9608 restricted to the agreed pre-2021 scope.


## 2026 Computer Science 9618 AS May/June components mapped — 6 December 2026

- Confirmed that Cambridge's May/June 2026 9618 series was released on 13 August 2026. The available set includes Paper 1 variants /11–/13 and Paper 2 variants /21–/23, each with a matching mark scheme; Paper 2 also has matching inserts.
- Expanded the Full Paper Finder catalogue with all twelve 2026 Computer Science components across Papers 1–4 and all three variants, including the three Paper 2 inserts. Catalogue tests now allow 2026 and verify every QP/MS/insert URL.
- Added 46 question-level syllabus references for the six AS components: P1 /11 (7), /12 (8), /13 (8); P2 /21 (9), /22 (6), /23 (8). Mappings were independently classified from printed QPs and cross-checked against the 2026 per-question topic summaries. No question wording or copyrighted paper content was copied.
- Added data tests for exact sequential question coverage, valid syllabus topic IDs and direct QP links. Added browser acceptance checks for all 46 references and all six direct question-paper URLs.
- PR #59 merged to main as commit `b131c9980721996591e0301952711e539bc884e6` after Useful Tools regression run `47630525272` passed. Catalogue validation, map validation, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- The first map-test run found a stale list of indexed years (it ended at 2025). Updated the expected year set to include 2026; the rerun passed. Catalogue checks verified 1,034 direct-PDF component records: 1,022 PapaCambridge, 6 Dynamic Papers legacy overrides and 6 AskZ 2022 M/J files.
- Current totals after merge: 2,388 mapped questions — Physics 1,411, Maths 419, CS 558; Full Paper Finder catalogue now contains 1,034 component records. The 2026 CS batch adds 46 AS question references and all twelve P1–P4 catalogue components, including Paper 2 inserts.
- 2026 M/J coverage audit: 9618 has six AS components /11–/13 and /21–/23 mapped; 9702 has 23 released components across P1–P5; 9709 has 24 released components across P1–P6. None of the 2026 Physics or Maths papers are mapped or indexed yet.
- Next: add the released 2026 Physics and Maths papers to the catalogue and map the AS components relevant to the current study tracks (Physics P1/P2/P3 practical; Maths P1/M1). Then fill verified gaps in older session variants. Preserve the agreed historical 9608 boundary.


## 2026 May/June Physics and Mathematics catalogue expansion; Maths AS mapped — 6 December 2026

- Added all 23 released 9702 May/June 2026 components and all 24 released 9709 May/June 2026 components to the Full Paper Finder catalogue.
- Verified that 9702/21/M/J/26 has a matching published mark scheme on Dynamic Papers rather than the usual PapaCambridge direct host; added a narrowly scoped direct-PDF override for that one resource. The other 46 components use their matching PapaCambridge QP/MS PDFs.
- Added question-level topic mappings for 2026 Maths P1 variants /11, /12, /13, /15 (44 questions) and Mechanics 1 variants /41, /42, /43, /45 (25 questions), based on the printed paper summaries and per-question topic inventories.
- Added catalogue assertions for all 47 2026 Physics/Maths components, map tests for all 69 Maths questions, and browser checks for the 2026 Maths P1/M1 filters and direct links.
- PR #60 merged to main as commit `aa5a2cd543d0f51b2b2113d468d641cab972dd35` after Useful Tools regression run `47631124741` passed. Catalogue validation, topical-map validation, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- Test-only issues found and corrected before merge: (1) the 9702/21/M/J/26 QP and MS both use verified Dynamic Papers direct PDFs, so both overrides were added to keep the provider label accurate; (2) the direct PDF filename contains two spaces before the component number, so the test now accepts the exact filename spacing; (3) default Maths P1 browser total updated from 258 to 302 to include the 44 new 2026 P1 questions. Production map entries required no corrections.
- Current totals after merge: 2,457 mapped questions — Physics 1,411, Maths 488, CS 558; Full Paper Finder catalogue now contains 1,081 component records. This batch added 23 Physics and 24 Maths 2026 M/J catalogue components, plus 69 Maths AS question references (44 P1, 25 M1).
- Pages deployment for the application commit is now the remaining live-site check; verify the latest Pages workflow before claiming these new catalogue/map additions are live.
- Next: map the released 2026 Physics AS components (P1 /11–/14, P2 /21–/24 and P3 practical /31–/38 where available), then audit the remaining 2026 A2 and older-session gaps without expanding legacy 9608 beyond the agreed boundary.


## 2026 May/June Physics Paper 1 mapped — 6 December 2026

- Added all 160 9702 Paper 1 MCQ references across variants /11, /12, /13 and /14. Each question is tagged to the correct AS Physics chapter based on the per-question topic classifications; multi-chapter questions retain both relevant chapters.
- Used question-by-question topic breakdowns from Exam Science as the classification cross-check and verified the 40-question structure for all four variants. All map links point to the exact direct PapaCambridge QP PDF.
- Added data tests for all 160 sequential question numbers, chapter-level tags and direct QP sources. Added browser acceptance checks for all 160 results and all four direct paper links.
- PR #61 merged to main as commit `2768eee10e8d38cc041166c839ec12272e44f277` after Useful Tools regression run `47631398835` passed. Data/map validation, catalogue tests, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- Current totals after merge: 2,617 mapped questions — Physics 1,571, Maths 488, CS 558; Full Paper Finder catalogue remains 1,081 components. The 2026 Physics P1 batch contributes all 160 MCQs across four M/J variants /11–/14.
- The 2026 P1 map uses question-by-question topic classification at chapter level, including cross-chapter assignments where needed. Regression checks verify sequential Q1–Q40 coverage and exact direct QP sources for each variant; browser checks verify all 160 filtered results and four paper links.
- Pages deployment for the merged application commit must be checked after the next main deployment run.
- Next: map 2026 Physics P2 variants /21–/24 and P3 practical variants /31–/35, /37 and /38, then continue with 2026 Maths and Physics older-session gaps. Preserve the historical 9608 boundary.


## 2026 May/June Physics AS Paper 2 and Paper 3 mapped — 6 December 2026

- Added all 23 structured-question references across the four released 9702 Paper 2 variants: /21 (5 questions), /22 (6), /23 (5) and /24 (7). Each question is tagged to relevant AS Physics chapter(s) from the printed question breakdowns; multi-chapter questions retain cross-topic chapter links.
- Added both practical tasks for all seven released Paper 3 components: /31–/35, /37 and /38, for 14 practical-question references. Practical tasks use the existing Paper 3 skill taxonomy rather than theory chapters.
- Printed QP metadata and matching catalogue files were cross-checked. Exact direct QP URLs are used for all eleven components. The /21 Paper 2 QP uses the verified Dynamic Papers direct-PDF override already present in the catalogue; /22–/24 and all seven P3 variants use PapaCambridge direct QP links. Exam Science topic breakdowns and PrepWithTee's /21 question inventory were used as classification cross-checks; Exam Ready Physics' practical-paper descriptions confirmed the 2026 P3 variant set.
- Added data regression checks for each component's exact question count, sequential numbering, chapter/topic IDs and catalogue-matching direct QP URL. Added browser acceptance tests for all 37 results and all eleven direct paper links.
- PR #62 merged to main as commit `a964239a769d8145f8b64095c48b89deabb41e7c` after Useful Tools regression run `47646855916` passed. Map/catalogue validation, Workload Manager browser tests, Topical Navigator browser tests, Study Timer browser tests and syntax checks all passed.
- Test-only issues found and corrected before merge: (1) the initial Paper 3 browser filter still limited its accepted years to 2022–2025, so it now includes 2026; (2) the /21 Paper 2 browser assertion initially expected PapaCambridge despite the catalogue's verified Dynamic Papers override, so the map, data assertion and browser test now match that exact override. No question classifications or catalogue resources needed alteration.
- Current totals after merge: 2,654 mapped questions — Physics 1,608, Maths 488, CS 558; Full Paper Finder catalogue remains 1,081 components. The 2026 Physics AS P1/P2/P3 coverage now includes 160 P1 MCQs, 23 P2 structured questions and 14 P3 practical tasks.
- Main-branch Useful Tools regression run `47646951235` completed successfully. GitHub Pages build and deployment run `47646977606` also completed successfully for progress-ledger commit `6bf7469045f68d2d4c89c5f3a3c73b359cf639ab`, which includes merged application commit `a964239a769d8145f8b64095c48b89deabb41e7c`; the 2026 Physics P2/P3 batch is therefore deployed to the GitHub Pages site.
- Next: audit 2026 Physics Paper 4/5 and Maths P2/M2/Stats variants, then close older-session gaps in the three current syllabuses. Preserve the agreed 9608 historical boundary.


## 2026 A2 / alternate-route inventory audit — 6 December 2026

- Re-checked the current 2026 catalogue and topical-map scope from the latest main checkpoint `daac27c5d7e125ff19832ad47cc1efc90cf27a33`.
- Confirmed 9702 May/June 2026 A2 inventory: Paper 4 variants /41–/44 (10 questions, 100 marks each) and Paper 5 variants /51–/54 (2 questions, 30 marks each). Question/topic inventories were cross-checked against PrepWithTee and Exam Science pages; see `question-vault/2026-a2-audit.md`.
- Confirmed 9709 catalogue inventory: Paper 2 Pure Mathematics 2 /21,/22,/23,/25; Paper 5 Statistics 1 /51,/52,/53,/55; Paper 6 Statistics 2 /61,/62,/63,/65. Paper 4 remains Mechanics (M1); there is no separate M2 component in the current 9709 component structure.
- Important scope finding: the current Physics workload-manager syllabus tree only models AS Papers 1/2 and practical Paper 3. The current Maths tree models Pure 1 and Mechanics, not Pure 2 or Statistics 1/2. These papers are in the Full Paper Finder catalogue but are not yet eligible for reliable topical mapping until their applicable syllabus topic trees are added.
- Added `question-vault/2026-a2-audit.md` and updated this ledger in PR #63; merged to `main` as commit `2842d540baeeab2f7f71b7717926457c232775e2`. This is an audit record only; no production mapping changed.
- Totals intentionally unchanged: 2,654 mapped references (Physics 1,608; Maths 488; CS 558), 1,081 catalogue components.
- Next: add and validate the missing syllabus models before mapping 9702 A2 P4/P5 or 9709 P2/S1/S2. In parallel, audit older-session gaps only within the paper/topic trees already supported. Preserve the 9608 pre-2021 boundary.


## 2023 May/June Maths P1 and Mechanics gap closure — 6 December 2026

- Audited the 2023 M/J Maths gaps against the actual catalogue and live map. The P1 /12 block already existed; P1 /11 and /13 plus all Mechanics /41–/43 were missing.
- Opened the exact QP/MS pairs for /11, /13, /41, /42 and /43. Covers confirm the matching 9709 component, May/June 2023 session and maximum marks; printed question sequences were counted. Topic classifications were cross-checked against component question inventories.
- Added 43 question-level mappings: P1 /11 (12) and /13 (10); Mechanics /41, /42 and /43 (7 each). Existing /12 (11) question/topic assignments were preserved, with its source corrected to the exact QP PDF. The complete 2023 M/J P1 batch now has 33 references and M1 has 21.
- Added data assertions for sequential question numbering, topic IDs and exact direct QP sources; added browser acceptance for all 54 2023 M/J P1+M1 results and their five direct paper links.
- Static in-tool validation of the updated map found 2,697 unique references with no missing workload paper/topic IDs: Physics 1,608; Maths 531; CS 558. Full Paper Finder remains 1,081 components.
- Audit evidence: `question-vault/2023-maths-audit.md`. PR #64 merged to `main` as `bece5e0192e0d7d51b6cf277a4eab4839d7ea2a4` after the full Useful Tools regression and browser workflow passed (run #47648548564).
- The new 43 references and the corrected /12 direct QP source are now in `main`. GitHub Pages deployment verification is pending.


## Priority reset — AS Pakistan-first coverage only (6 December 2026)

**This section overrides every older “Next” item above. Do not resume A2 / full-A-level expansion until the AS coverage target below is complete and audited.**

### Active scope (strict)

- **Mathematics 9709 AS:** Paper 1 (Pure Mathematics 1) and Paper 4 (Mechanics / M1).
- **Physics 9702 AS:** Paper 1 (Multiple Choice), Paper 2 (AS Structured Questions), and Paper 3 (Advanced Practical Skills).
- **Computer Science 9618 AS:** Paper 1 and Paper 2, within the current 9618 syllabus boundary. Existing 2022–2026 coverage is retained and should be audited for completeness; do not backfill legacy 9608 papers from 2020–2021. 2026 May/June is already included; October/November 2026 is not yet released.
- **Sessions/years:** cover every available variant from 2020 through 2026, including Feb/March, May/June, and Oct/Nov where those sessions/components exist in the catalogue. For 2026, May/June is available and must be included; Oct/Nov 2026 papers are not yet released and are explicitly pending, not missing.
- **Variant completeness is mandatory:** include every available component variant for every in-scope session. Do not stop after one or two variants or use a representative sample. Verify the official component inventory against the catalogue and the map; account for every QP variant and its question references.

### Work sequence

1. Complete **Maths 9709 P1 + P4** for all available 2020–2026 variants.
2. Complete **Physics 9702 P1 + P2 + P3** for all available 2020–2026 variants.
3. Audit existing **CS 9618 P1 + P2** coverage (2022–2025) for every available variant and every question; fill only verified gaps.
4. Run a final component-by-component reconciliation: catalogue QPs vs mapped component variants vs sequential question numbers vs question counts/marks vs topic IDs and direct QP/MS sources. The target is zero unexplained omissions within the stated scope.
5. Only after all five AS paper groups are complete and reconciled, revisit full A-level papers (Physics P4/P5, Maths P2/P5/P6, and other A2 papers).

### Guardrails

- Do not spend time adding Physics P4/P5 or Maths P2/P5/P6 now. The 2026 A2 inventory audit remains useful documentation only; it is not an active development task.
- Do not confuse 9709 Paper 4 Mechanics (M1) with an M2 component.
- Do not claim an entire year/session is complete from a partial variant set.
- Distinguish “not yet released” (notably 2026 Oct/Nov at this checkpoint) from “available but unmapped”.
- Keep this priority section current in every future handover/progress update; update it whenever scope changes.
- Current verified starting point after PR #64: 2,697 map records (Physics 1,608; Maths 531; CS 558), 1,081 Paper Finder catalogue records. These are baseline totals, not proof that the AS scope is complete.


### First AS coverage reconciliation — 6 December 2026

- Added `question-vault/as-coverage-audit.md` as the detailed handover record for the strict Pakistan-first AS scope.
- Compared the current catalogue and question map by subject, syllabus code, year, session and component. Found 67 currently catalogued Maths/Physics target components with zero question references: Maths 24 (P1/P4 gaps in 2020, 2021 and 2023); Physics 43 (P1/P2/P3 gaps mainly in 2020–2021, plus isolated 2022/2023 gaps). Existing CS 9618 P1/P2 records from 2022–2026 have no missing component in this comparison.
- Critical catalogue correction identified: June 2020 was cancelled, but Cambridge later published QPs and MSs for most components. The 9709/11 and 9702/11 QP/MS direct PDFs were opened and verified; their mark schemes explicitly state that candidates did not sit those papers. These must be represented, if added, as **practice-only — exam cancelled**, never as a completed exam sitting. Candidate 2020 M/J component inventory is recorded in the audit and must be verified pair-by-pair before catalogue/map additions.
- This is a reconciliation/audit update only. No production catalogue or question-map changes were made in this step.
- Current baseline remains 2,697 mapped records (Physics 1,608; Maths 531; CS 558). The 67 gaps do not include the additional 2020 M/J practice papers not yet present in the catalogue.
- Next active work: Maths P1/P4 gap closure first, with all variants per session; then Physics P1/P2/P3. Do not resume A2 work.


### 2020 February/March AS first mapping batch — branch validation

- Prepared 59 question references for three previously unmapped catalogue components: Maths 9709 P1 /12 (12 questions), Physics 9702 P1 /12 (40 MCQs), and Physics 9702 P2 /22 (7 structured questions).
- Opened and checked the exact QP/MS covers for all three pairs. Maths P1 uses topic-level IDs; historical Physics question classifications are translated to the current AS Workload Manager chapter IDs, avoiding invalid old full-syllabus topic numbering.
- Added data assertions for exact counts, sequential question numbering, valid syllabus IDs and direct QP sources; added browser acceptance checks for all 59 references and all three direct QP links. Static validation on the branch: 2,756 unique references, no duplicate keys, no invalid paper/chapter/topic IDs.
- Source audit: `question-vault/2020-march-as-audit.md`. Updated overall reconciliation: `question-vault/as-coverage-audit.md`.
- PR #65 merged to `main` as `b6f79465dbedc187f5caa2f6ad59d058452123e8` after the full Useful Tools regression/browser workflow passed (run #47649630676). The 59 references are now in `main`.
- Deferred in this first batch: Maths 9709/42 F/M/20 (QP could not be independently opened, although its MS cover was checked) and Physics 9702/33 F/M/20 (matching MS could not be independently opened). Continue only after exact source-pair verification.
- Do not touch A2 paper mapping; continue the AS-first scope only.


- Post-merge baseline after PR #65: 2,756 mapped references (Physics 1,655; Maths 543; CS 558). Three of the original 67 mapped-zero catalogue components are now mapped, leaving 64 within the original catalogue comparison. The June 2020 cancelled-series practice-paper inventory remains separate and is not counted as catalogue coverage.


### 2020 October/November Maths full-variant batch — branch validation

- Prepared all six missing 9709 components for O/N/20: P1 /11 (12 questions), /12 (11), /13 (11); Mechanics P4 /41 (7), /42 (8), /43 (7).
- Verified all six direct QP/MS pairs by opening the PDFs and checking exact component, session and maximum marks. Question-topic assignments were cross-checked against Exam Science question-level topic inventories; where a question had multiple tagged topics, all listed topic IDs are retained.
- Added 56 question references, sequential question-number checks, exact topic-set assertions, exact QP-source checks and browser acceptance for all six variants and their direct QP links.
- Static validation on branch: 2,812 unique references (Physics 1,655; Maths 599; CS 558), no duplicate keys and no invalid Workload Manager topic IDs.
- Source audit: `question-vault/2020-october-maths-audit.md`. Overall gap audit updated to reflect this six-component batch.
- PR #66 merged to `main` as `a41e5b80a85c55a7705821f33ce29e2ff185cbc6` after the full Useful Tools regression/browser workflow passed (run #47649907050). The 56 references are now in `main`.
- Post-merge, the original 67 mapped-zero components are reduced by nine total (three from PR #65 and six from PR #66), leaving 58 within the original catalogue comparison. This batch closes all six catalogue-listed 2020 O/N Maths AS components; it does not close 2020 O/N Physics or the separate cancelled June 2020 practice-paper inventory.
- AS-only priority remains in force. Do not return to A2 work.


- Latest verified main checkpoint after PR #66: map 2,812 records (Physics 1,655; Maths 599; CS 558). The 2020 O/N Maths six-variant set is now in main; full 2020 O/N Physics and remaining Maths gaps still need mapping.


### 2020 October/November Physics P1 + P2 all-variant batch — branch validation

- Prepared all eleven missing 9702 O/N/20 AS components: P1 /11, /12, /13 (40 MCQs each), P2 /21 (8), /22 (7), /23 (7), and P3 /31, /33, /34, /35, /36 (two practical tasks each).
- Exact QP/MS pairs were checked for every component. The /12 QP was verified through an alternate PDF host because the PapaCambridge QP endpoint did not render in the source checker; its matching PapaCambridge MS cover was verified. The map retains the catalogue's exact PapaCambridge QP link.
- Question classifications were cross-checked against per-component Exam Science inventories. Historical full-syllabus topic codes were translated into current AS Workload Manager chapter IDs; multi-topic chapter tags are retained where the inventory lists them.
- Added 152 references: 142 P1/P2 question references plus 10 P3 practical-task references. Data tests assert sequential question numbers, exact chapter/skill sets, exact QP sources, and browser acceptance for all eleven variants and all 152 references.
- Static validation before merge: 2,964 unique references (Physics 1,807; Maths 599; CS 558), no duplicate keys and no invalid Workload Manager chapter IDs.
- Source audit: `question-vault/2020-physics-on-audit.md`; overall reconciliation updated.
- PR #67 merged to `main` as `deba7550a339dca3c74fd6192d5c9d5c7c63f6ae` after the full regression/browser workflow passed (run #47650534818). All 152 references (142 P1/P2 + 10 P3) are now in `main`.
- All five 2020 O/N Physics P3 variants were included in PR #67, using the current practical-skills taxonomy: Q1 maps measurement/data collection, table/graph and graph interpretation skills; Q2 maps measurement/data collection, recording, conclusions, uncertainty, limitations and improvements. The session is now mapped across all 11 catalogue components in main.
- Do not resume A2 work.


## Post-PR #67 AS checkpoint — 6 December 2026

- Main map: 2,964 references — Physics 1,807; Maths 599; Computer Science 558.
- PR #67 completed all 2020 O/N Physics AS variants: P1 /11,/12,/13; P2 /21,/22,/23; P3 /31,/33,/34,/35,/36. All 152 question/task references are merged and regression/browser tested.
- Catalogue-to-map gaps from the initial 67 comparison: 20 components now closed by PRs #65, #66 and #67; 47 remain within the original catalogue. Separate 2020 M/J cancelled-series practice papers are not included in this count.
- Remaining active scope continues to be Maths P1/P4 and Physics P1/P2/P3 only, every variant, 2020–2026. CS 9618 P1/P2 2022–2026 remains audit-only for any overlooked variant/question; no legacy 9608 backfill.
- Next priority: close the remaining 2020 F/M gaps (Maths P4 /42 and Physics P3 /33, with exact QP/MS pair verification), then 2020 M/J cancelled-series practice-paper catalogue decision/coverage, then continue chronologically with 2021 variants. No A2 work.


### 2020 February/March final AS gaps — branch validation

- Completed the two deferred catalogue components from the 2020 F/M first batch:
  - Maths 9709 Paper 4 Mechanics /42: all 7 questions, 50 marks.
  - Physics 9702 Paper 3 Advanced Practical Skills /33: both practical tasks, 40 marks.
- Verified the exact QP/MS pairs. Maths /42 QP/MS covers show 9709/42, Mechanics, February/March 2020, maximum 50. Physics /33 QP/MS covers show 9702/33, Advanced Practical Skills 1, March 2020, maximum 40. The QP body was inspected for every numbered question/task.
- Maths question-topic assignments cross-checked against the question-by-question inventory and paper body: power; constant acceleration; friction/limiting equilibrium; work-energy; forces/equilibrium; connected particles, acceleration and momentum; variable acceleration.
- Physics P3 task mappings use the established practical-skill taxonomy and were checked against the actual experiment and the matching mark scheme: rod oscillations / data table / graph / gradient / intercept for Q1; coil magnetic-field investigation / measurements / uncertainty / comparison / limitations and improvements for Q2.
- Added 9 references, exact sequential-number assertions, topic/skill-set assertions, direct-QP URL assertions, and browser acceptance for both components.
- Static validation on branch: 2,973 unique records (Physics 1,809; Maths 606; CS 558), no duplicate keys and no invalid Workload Manager topic IDs.
- Source audit: `question-vault/2020-march-final-gaps-audit.md`.
- PR #68 passed the full regression/browser workflow (run #47650926240) and merged to `main` as `aacdc1cba709ccf65559f50f9b3df95ceadc6910`. All 9 new references are now in `main`.
- With this batch, the initial 2020 F/M gaps in Maths P4 /42 and Physics P3 /33 are covered. No A2 work.


## Post-PR #68 AS checkpoint — 6 December 2026

- Main map after PR #68: 2,973 references — Physics 1,809; Maths 606; Computer Science 558.
- PR #68 closed the two deferred 2020 F/M components: Maths 9709/42 (7 questions) and Physics 9702/33 (2 practical tasks).
- Initial catalogue-to-map zero-component gaps: 67 initially; 22 are now closed by PRs #65–#68, leaving 45 in the original catalogue comparison. This does not include 2020 M/J cancelled-series practice papers, which are an additional candidate set.
- PR #68 branch regression/browser workflow passed (run #47650926240). Post-merge main workflow and GitHub Pages deployment were queued at checkpoint creation; verify before reporting deployment.
- Next: address the separate 2020 M/J cancelled-series practice papers with visible practice-only/exam-cancelled labeling before adding them to the finder/catalogue/map. Then continue chronologically with the remaining 2021–2026 gaps, all variants, AS scope only.


### 2020 May/June cancelled-series source audit — verified, mapping not yet started

- Verified the exact QP/MS pair identities for the full Pakistan-first AS component candidate set that Cambridge published for May/June 2020:
  - Maths 9709 P1 /11,/12,/13 and Mechanics P4 /41,/42,/43 (6 pairs).
  - Physics 9702 P1 /11,/12,/13; P2 /21,/22,/23; P3 /31,/32,/33,/34,/35 (11 pairs).
- Cambridge's matching June 2020 mark schemes state that students did not sit the series because of the COVID-19 pandemic and that the papers were published for teaching/learning. These 17 components must be clearly marked **practice-only — exam cancelled** in Paper Finder and Topical Navigator, never presented as an exam sitting.
- Verified question inventories: Maths P1 11 questions per variant; Mechanics /41 7, /42 6, /43 7; Physics P1 40 per variant; P2 /21 6, /22 7, /23 7; P3 two practical tasks per variant. Candidate set totals 203 question/task references.
- Important syllabus-model finding: the Cambridge 2019–2021 9702 syllabus explicitly includes **Electric fields** and **Particle and nuclear physics** in AS content. These topics are not represented in the current 2022–2027 AS Workload Manager chapter tree (where electric fields moved to A2 and particle physics is represented differently). Do not force-map these legacy AS questions into unrelated current chapters. Add a clearly labelled 2019–2021 legacy AS topic taxonomy or a separate legacy paper tree before mapping the 2020 cancelled papers.
- The source audit has been researched but not added to production catalogue/map. Branch as/2020-june-practice-only-all-variants was created from main for the next implementation, but has no commits yet.
- Main after PR #68 and ledger reconciliation: 41c2f5fb3c1e62528eaeb6b2bfdf9a8702e96fc5; map remains 2,973 (Physics 1,809; Maths 606; CS 558). Main regression run #47651017905 passed and Pages deployment run #47651048257 succeeded.


### 2021 February/March AS batch — branch validation

- Prepared all five catalogue-listed Pakistan-first AS variants: Maths 9709/12 P1 (11 questions) and /42 Mechanics (7); Physics 9702/12 P1 (40 MCQs), /22 P2 (7 structured questions) and /33 P3 (2 practical tasks).
- Exact QP/MS files were opened and checked for subject, component, session and maximum marks. Note: the 9702/22 mark-scheme PDF has a generic 9702/COMP cover designation; the exact /22 MS URL and seven-question Paper 2 content were independently cross-checked against Paperstreak's component record.
- Question topics mapped from the actual paper and question-level inventories. Maths P1 /12 topics were checked against the full question-by-question ExamPilot inventory; Mechanics /42 against Exam Science; Physics P1 /12 against Exam Science's full 40-row topic list; Physics P2 /22 against Paperstreak's per-question topic inventory; P3 both tasks inspected from the actual QP/MS.
- Corrected the Physics AS Workload Manager topic tree while doing historical mapping: added missing current AS topic 9.3 Resistance and resistivity, plus explicit legacy AS 2019–2021 topics 9.4 Electric fields and field lines and 9.5 Uniform electric fields. The 2019–2021 syllabus includes electric fields in AS; these are labelled legacy to avoid implying they are in the current syllabus.
- Added 67 references (Maths 18; Physics 49), sequential-question/topic-set/source assertions, Workload Manager structure assertions, and browser acceptance for all five components.
- Static branch validation: 3,040 unique references (Physics 1,858; Maths 624; CS 558), zero duplicate keys, zero invalid topic IDs, all four updated test files parse.
- Source audit: question-vault/2021-feb-march-as-audit.md. Branch as/2021-feb-march-all-variants; PR/CI/merge pending. Do not count these 67 references as live until CI passes and the PR merges.
- Next official series after this batch: 2021 May/June, then 2021 October/November; keep all listed variants and AS-only scope.


## Post-PR #69 AS checkpoint — 6 December 2026

- Main map: 3,040 references — Physics 1,858; Maths 624; Computer Science 558.
- PR #69 merged all five 2021 F/M AS components (Maths P1/P4 and Physics P1/P2/P3), adding 67 question/task references. Full regression/browser workflow passed (run #47652106463).
- Physics Workload Manager now has 45 topic entries: the missing current AS 9.3 Resistance and resistivity plus clearly labelled legacy-AS electric-field topics 9.4 and 9.5. This avoids forcing old-syllabus electric-field questions into unrelated current topics.
- Initial catalogue-to-map zero-component gaps: 67 initially; 27 are now closed by PRs #65–#69, leaving 40 in the original catalogue comparison. Cancelled June 2020 practice papers remain a separate 17-component candidate set, pending a visible practice-only label and legacy syllabus handling.
- Post-merge main regression run #47652193642 and Pages deployment #47652192754 were in progress/queued at checkpoint update; verify both before reporting deployment.
- Next official series: 2021 May/June, then 2021 October/November. Preserve all variants and AS-only scope; do not return to A2 papers.


### 2021 May/June Maths AS batch — branch validation

- Mapped all six catalogue-listed AS components: Maths 9709 P1 /11 (11 questions), /12 (12), /13 (11); Mechanics P4 /41, /42, /43 (7 questions each).
- Opened and checked all six exact QP/MS pairs for component, May/June 2021 session and maximum marks (P1 75; Mechanics 50).
- P1 /11 topics cross-checked against the complete ExamPilot question-by-question audit and actual QP; /12 and /13 against Exam Science question lists and QPs. Mechanics all three variants cross-checked against Exam Science question-level topic tables.
- Added 55 references (P1 34; Mechanics 21), sequential question-number and exact per-question topic-set assertions, direct QP URL checks, and browser acceptance for all six variants.
- Static validation pending final branch check; expected total after this batch: 3,095 references (Physics 1,858; Maths 679; CS 558), with no new Physics/CS records.
- Source audit: question-vault/2021-may-june-maths-audit.md. Branch as/2021-may-june-maths-all-variants; PR/CI/merge pending. Do not count these 55 references as live until CI passes and the PR merges.
- Next: 2021 May/June Physics P1/P2/P3, all variants; then 2021 October/November Maths and Physics.


## Post-PR #70 AS checkpoint — 6 December 2026

- Main map: 3,095 references — Physics 1,858; Maths 679; CS 558.
- PR #70 merged all six 2021 M/J Maths variants: P1 /11 (11), /12 (12), /13 (11); Mechanics /41,/42,/43 (7 each). Added 55 question references. Regression/browser workflow passed (run #47652494730).
- The 2021 M/J Physics set is the next batch: P1 /11,/12,/13; P2 /21,/22,/23; P3 /31,/32,/33,/34,/35. All 11 QP/MS pairs have been opened and checked for component/session identity; topic-level mapping is underway.
- 2020 M/J cancelled-series practice set remains separate and not mapped, pending practice-only labelling and legacy syllabus handling.


### 2021 May/June Physics AS batch — branch validation

- Mapped all 11 catalogue-listed components: Physics P1 /11,/12,/13 (40 MCQs each); P2 /21,/22,/23 (6 questions each); P3 /31,/32,/33,/34,/35 (2 practical tasks each). All 11 variants included.
- Opened and checked all 22 exact QP/MS PDFs for component and May/June 2021 session. P1 pairs are 40 marks each; P2 pairs are 60 marks each; P3 pairs are 40 marks each.
- P1 question-level topics cross-checked against Exam Science full 40-question inventories for /11,/12,/13. P2 /21 and /22 cross-checked against Exam Science; /22 and /23 also against Paperstreak's question-level topic lists. P3 tasks inspected in all five QP/MS pairs and mapped to the practical-skill taxonomy.
- Added 148 unique question/task references. The pre-existing /21 and /22 chapter-level placeholder records were upgraded in place to topic-level references with exact QP URLs (not duplicated). Static validation: 3,231 unique map records (Physics 1,994; Maths 679; CS 558), zero duplicate keys and zero invalid topic IDs.
- Corrected 2021 F/M Physics P1/P2 topic sets after reconciling legacy syllabus topics. Workload Manager now includes the missing current AS topics 5.3 Work and efficiency, 5.4 Power, 4.4 Types of force (legacy AS 2019–2021), and 1.5 Measurement techniques (legacy AS 2019–2021), alongside 9.3 resistance/resistivity and 9.4/9.5 legacy electric fields. Physics has 49 topic entries; total Workload Manager topic entries 92.
- Added exact count/topic/source assertions, browser acceptance for all 11 components, and Workload Manager/Topical Navigator selector-count tests. All changed test files parse; full CI pending.
- Source audit: question-vault/2021-may-june-physics-audit.md. Branch as/2021-may-june-physics-all-variants; PR/CI/merge pending. Do not count these 148 references as live until checks pass and the PR merges.
- Next official series: 2021 October/November Maths P1/P4 and Physics P1/P2/P3, all variants. Keep AS-only scope.


## Post-PR #71 AS checkpoint — 6 December 2026

- Main map: 3,231 references — Physics 1,994; Maths 679; Computer Science 558.
- PR #71 merged all 11 2021 M/J Physics components: P1 /11,/12,/13 (120 MCQs); P2 /21,/22,/23 (18 structured questions); P3 /31,/32,/33,/34,/35 (10 practical tasks). Added 136 new unique records and upgraded 12 existing P2 placeholders, for 148 fully mapped references in this series. Regression/browser workflow passed (run #47653286981).
- Physics Workload Manager now has 49 topics (including the missing current AS work/efficiency, power, resistance/resistivity and labelled legacy 2019–2021 measurements, types of force and electric-field topics). Total Workload Manager topics: 92.
- Initial catalogue-to-map zero-component gaps: 67 initially; 44 closed by PRs #65–#71, leaving 23 in the original catalogue comparison. Cancelled June 2020 practice papers remain a separate 17-component candidate set, not yet mapped or added to Paper Finder.
- Main regression run #47653391848 and Pages deployment #47653390668 were in progress at checkpoint; verify both before reporting deployment.
- Next official series: 2021 October/November Maths P1/P4 and Physics P1/P2/P3, all catalogue-listed variants. Keep AS-only scope.


## PR #71 merge confirmation — 6 December 2026

- PR #71 merged: `e62bb5cd52816ce4245bdcdf95dd951a0e52c9bb`.
- Main regression run #47653391848 completed successfully.
- Pages deployment run #47653390668 was cancelled; do not claim the Pages site is updated until a later deployment succeeds.
- Main map after merge: 3,231 references (Physics 1,994; Maths 679; CS 558).


## 2021 October/November AS batch — branch validation, PR pending

- Scope remains AS only: Maths 9709 P1/P4 and Physics 9702 P1/P2/P3. No A2 Maths P2/P3 or Physics P4/P5 was added.
- Added 183 question/task references: Maths P1 /11 (10), /12 (12), /13 (10); Mechanics /41 (7), /42 (7), /43 (6); Physics P1 /11,/12,/13 (40 each); Physics P2 /22 Q2 (the previously missing electric-field question); Physics P3 /31,/33,/34,/35,/36 (2 practical tasks each).
- Existing Physics P2 /21 and /23 (6 each) and /22 Q1,Q3–Q7 (6 records) were preserved; the missing /22 Q2 now completes that paper's 7-question sequence.
- All 15 relevant QP/MS pairs (6 Maths, 4 Physics theory, 5 Physics practical) were checked for exact component/session identity and paper structure. The /36 mark scheme was verified through a second official-paper mirror because the PapaCambridge PDF endpoint returned an access error in the web reader; the catalogue's direct file URL is retained.
- Found a catalogue presentation omission: 9702/36/O/N/21 was present in the manifest but absent from the Physics component-name lookup, so Paper Finder labelled it generically. Added the missing 36 → Advanced Practical Skills label and a regression assertion.
- Static branch validation: 3,414 unique references (Physics 2,125; Maths 731; CS 558); 201 references in the 2021 O/N scoped set, including the 18 pre-existing P2 questions plus 183 new records. Zero duplicate keys or invalid Workload Manager IDs. All changed JavaScript files parse.
- Data tests now assert exact question counts, sequential question numbers, chapter/topic assignments and direct QP URLs. Browser tests cover all 6 Maths components, 3 Physics P1 variants, the repaired P2 /22 Q2, and all 5 P3 variants including /36.
- Audit: question-vault/2021-oct-nov-as-audit.md. PR #72 passed full CI (run #47655393986) and merged to main as f75458851dabb8d578cacf8c0800832d940fcd72. All 183 new records are now in main.
- Next official series after this merge: 2022 February/March and May/June AS components, all catalogue-listed variants. Continue excluding A2 papers and keep the cancelled 2020 M/J practice set separate.


## PR #72 merge checkpoint — 6 December 2026

- PR #72 merged to main as f75458851dabb8d578cacf8c0800832d940fcd72 after the full regression/browser workflow passed (run #47655393986).
- Main map: 3,414 references — Physics 2,125; Maths 731; CS 558.
- 2021 O/N AS coverage: Maths 52 references; Physics 149 references (120 P1, 19 P2, 10 P3). All catalogue-listed variants for the scoped papers are included.
- Post-merge main regression and Pages deployment are running; verify before reporting the live site updated.


## 2022 February/March AS batch — branch validation, PR pending

- 2022 F/M inventory cross-check: the Physics session publishes P1 /12, P2 /22 and P3 /33 for AS, plus P4 /42 and P5 /52 for A2. Only the AS papers are in scope. The P2 /22 and P3 /33 records were already complete; Maths P1 /12 and Mechanics /42 were already complete.
- Added the one missing scoped component: Physics 9702/12/F/M/22, all 40 MCQs.
- Per-question chapter tags checked against Pastopic's 40-question inventory: Q1–4 physical quantities/units; Q5–6 kinematics; Q7–10 dynamics; Q11–14 forces/density/pressure; Q15–17 work/energy/power; Q18–19 deformation; Q20–23 waves; Q24–28 superposition; Q29–32 electricity; Q33–37 DC circuits; Q38–40 particle physics.
- Exact QP and matching MS covers verified: 9702/12/F/M/22, Paper 1 Multiple Choice, February/March 2022, 40 marks; MS lists all Q1–Q40.
- Static branch validation: 3,454 unique references (Physics 2,165; Maths 731; CS 558); all 40 new question numbers sequential and all Physics chapter IDs valid. Changed JavaScript files parse.
- Added data assertions for all 40 question numbers, exact chapter sequence and exact QP URL, plus browser acceptance for /12 Q1–Q40 and its direct QP link.
- Audit: question-vault/2022-feb-march-physics-p1-audit.md. Branch: as/2022-feb-march-physics-p1-12. PR/CI pending; do not count these 40 references as live until checks pass and the PR merges.
- Next: 2022 May/June AS variants for Maths P1/P4 and Physics P1/P2/P3. Do not include A2 papers or expand CS beyond its already completed 2022 new-syllabus set.


## PR #73 merge checkpoint — 6 December 2026

- PR #73 merged to main as 9c3be156fe65553f02a3cfbb75524dfd0432e898 after full regression/browser CI passed (run #47655943531).
- Main map: 3,454 references — Physics 2,165; Maths 731; CS 558.
- 2022 February/March AS scope is complete in the current catalogue: Maths P1 /12 and P4 /42; Physics P1 /12, P2 /22 and P3 /33. A2 Physics /42 and /52 remain excluded.
- Post-merge main regression and Pages deployment are running; verify before claiming production site is updated.


## 2023 October/November AS mapping batch — branch validation, PR pending

- Added all catalogue-listed variants for the requested AS papers: Maths 9709 P1 /11,/12,/13 (33 questions), Mechanics P4 /41,/42,/43 (21 questions), and Physics 9702 P1 /12 (40 MCQs). Total: 94 new question references.
- Exact QP/MS pairs checked for all seven components. All paper covers confirm the correct component and October/November 2023 session; Mechanics papers are 50 marks each, P1 papers 75 marks each, Physics MCQ 40 marks. The /43 Mechanics mark scheme notes that candidates received full marks for Q1 and Q2(a) because of a series-specific issue; the question map retains the published paper's question numbering and flags this in the audit.
- Maths P1 question topics cross-checked against question-level inventories for each variant; Mechanics topic assignments checked against the question text and topic inventories. Physics P1 /12 has all 40 MCQs mapped to the current AS chapter tree, including legacy-era Particle Physics content.
- Added data tests for exact question counts, sequential numbering, topic/chapter IDs, and exact direct QP source URLs. Added browser acceptance for all six Maths components and Physics /12; the navigator aggregates variants by session, so browser checks assert all expected component references and links in the combined results.
- Static validation: 3,548 unique references (Physics 2,205; Maths 785; CS 558); all 94 new references have valid syllabus IDs and exact question-paper sources. No duplicate keys. JavaScript syntax checks pass for the changed data and test files.
- Audit: `question-vault/2023-oct-nov-as-audit.md`. Branch `as/2023-oct-nov-maths-physics-gaps`; CI/PR/merge pending. Do not count these 94 references as live until CI passes and PR merges.
- Next catalogue zero gaps: 2023 F/M Maths P1 /12, Maths P4 /42, Physics P1 /12; then continue 2024 onward. 2023 O/N other variants are mapped. Continue all AS variants, exclude A2 papers, and keep 2020 cancelled-series practice-only set separate.


## PR #74 merge checkpoint — 6 December 2026

- PR #74 merged to main as `7eaad88d3c9e6eded52a5b67a48a2f4eac9e6014` after full regression/browser CI passed (run #47657934667).
- Added 94 2023 O/N references: Maths P1 /11,/12,/13 (33), Mechanics /41,/42,/43 (21), Physics P1 /12 (40). Existing Physics P1 /11 and /13 references were preserved; the browser test confirms all 120 questions across all three variants.
- Main map: 3,548 unique references — Physics 2,205; Maths 785; Computer Science 558. PR data tests validate exact question totals, sequential numbering, topic/chapter IDs and direct QP URLs; browser tests validate all six Maths variants and all three Physics P1 variants.
- PR #74 branch CI passed (run #47657934667). Post-merge main regression #47658025428 and Pages deployment #47658024371 were queued at checkpoint creation; verify before marking the production site updated.
- Next identified catalogue-to-map gaps: 2023 May/June Maths P1 /12 (11 questions), Mechanics P4 /42 (7), and Physics P1 /12 (40). These are the remaining zero-mapped components from the 2023 official-series comparison. Continue 2023 M/J next, then repeat a full catalogue-to-map gap audit for all 2020–2026 AS variants. Keep A2 out and 2020 cancelled-series papers practice-only.


## PR #74 follow-up: 2023 February/March gap batch — branch validation

- Corrected the session label in the previous checkpoint: the three remaining 2023 gaps are **February/March (F/M)**, not May/June. The session key `m` means February/March; `s` means May/June.
- Added all three missing F/M Pakistan variants: Maths 9709/12 P1 (11), Maths 9709/42 Mechanics (7), Physics 9702/12 P1 (40). Total 58 references.
- Verified exact direct QP/MS pairs and component/session identity. QP covers confirm 9709/12 P1, 9709/42 Mechanics and 9702/12 Physics P1, all February/March 2023. Max marks: 75, 50, 40 respectively.
- Maths P1 question-topic tags cross-checked against the per-question inventory. Mechanics tags cross-checked against both the paper question text and a per-question topic inventory; mixed-topic questions retain multiple topic IDs. Physics P1 all 40 MCQs classified against their question text and the AS chapter taxonomy.
- Data tests assert exact counts, sequential question numbers, topic/chapter IDs and direct QP URLs; browser tests verify all three F/M components and direct links.
- Static validation on branch: 3,606 unique records (Physics 2,245; Maths 803; CS 558), no duplicate question keys and no invalid syllabus IDs in the 58 new records. Syntax checks pass.
- Audit: `question-vault/2023-feb-march-as-audit.md`. Branch `as/2023-feb-march-three-gaps`; PR/CI/merge pending. Do not count the 58 as live until checks pass and merge.


## PR #75 merge checkpoint — 6 December 2026

- PR #75 merged to main as `555f4f6cd6db2edc8ff4b8013f7b99bafddbb2ec` after full regression/browser CI passed (run #47658363745).
- Added the final three 2023 F/M AS gaps: Maths P1 /12 (11), Mechanics /42 (7), Physics P1 /12 (40). 58 new references are now live in main.
- Main map: 3,606 unique references — Physics 2,245; Maths 803; CS 558. PR tests assert exact counts, sequential question numbering, valid topic/chapter IDs and direct QP sources; browser tests verify the three components and direct links.
- Post-merge main regression #47658507908 and Pages deployment #47658507031 were in progress at checkpoint creation. Verify before claiming production site updated.
- Next: run a fresh, exhaustive 2020–2026 catalogue-to-map audit for the requested AS scope (Maths P1/P4, Physics P1/P2/P3). Identify zero-mapped and partially mapped components, then close remaining gaps without adding A2. Computer Science remains 2022+ only. Treat 2020 M/J as cancelled-series practice-only, not a real exam sitting.


## 2020–2026 AS catalogue-wide structural audit — branch pending

- Compared the current topical map against every catalogue-listed component in the requested AS scope: Maths P1/P4 and Physics P1/P2/P3, years 2020–2026. 252 components total (Maths 90, Physics 162).
- Every one of the 252 components has at least one mapped question reference: zero zero-mapped components.
- These components contain 3,048 question references (Maths 803; Physics 2,245). Each component's mapped question numbers start at Q1 and are continuous through the highest mapped number; no duplicate question numbers or internal sequence gaps were found.
- Physics distribution: P1 all 40 questions for each variant; P3 both practical tasks for each variant; P2 components contain 5–8 mapped questions. Maths P1 components contain 10–12 references; Mechanics components contain 5–8 references. These are observed map counts, not yet an independent expected-question-count comparison for every paper.
- Added a regression guard to `topical-map-tests.js`: all 252 in-scope catalogue components must have references, no duplicate question numbers and continuous Q1..Qn numbering. CI/PR pending.
- Important limitation: a continuous Q1..Qn sequence does not by itself prove that the highest mapped question equals the final question in the source paper. Continue a separate per-QP expected-final-question check, prioritising any component where the paper's total is not independently confirmed. Existing new-batch audits already cross-check exact counts; older batches still need a systematic final-question inventory.
- 2020 May/June cancelled-series set remains separate and is not included in the 252 official sitting components. The 2026 October/November series is not yet in the available catalogue; add only after publication.


## PR #76 merge checkpoint — catalogue-wide AS structural guard

- PR #76 merged to main as `9d321310504df500ee380b00c933b01a987e4a97` after full regression/browser CI passed (run #47658764626).
- New regression guard covers all 252 catalogue-listed AS components in the 2020–2026 scope. It asserts every component has references, question numbers are unique, and numbering is continuous from Q1 through the highest mapped question.
- Audit results remain 3,048 AS question references: Maths 803, Physics 2,245; 252 components (Maths 90, Physics 162); zero unmapped components; zero internal numbering gaps or duplicates.
- Post-merge main regression #47658872611 and Pages deployment #47658871850 were queued; verify before claiming the production site is updated.
- Next quality gate is per-QP expected final-question verification for all 252 components. Current structural guard cannot detect a missing final question after the highest mapped reference. Keep this limitation explicit. 2020 M/J cancelled practice set (17 pairs, 203 references) remains separate and unimplemented; 2026 O/N is pending publication.


## 2022 AS source-count reconciliation — 6 December 2026

- Added `question-vault/2022-as-maths-physics-audit.md`, reconciling all 39 catalogue-listed 2022 AS components: Maths P1/P4 (14 components, 124 refs) and Physics P1/P2/P3 (25 components, 349 refs).
- Total 2022 AS question/task references: 473. Session totals reconcile: F/M 67, M/J 204, O/N 202.
- Cross-checked component counts and final mapped question/task numbers against the merged batch PRs: #55 Physics P1, #56 Physics P3, #57 Physics P2, #58 Maths P1/P4, and #73 F/M Physics P1. Every mapped row's source URL matches its Paper Finder catalogue QP URL.
- Post-merge regression after PR #76 passed (run #47658872611); the Pages deployment run #47658871850 was cancelled, so do not claim the current main checkpoint is live on GitHub Pages until a later deploy succeeds.


## 2026 May/June AS source-count reconciliation — 6 December 2026

- Added `question-vault/2026-as-audit.md` with all 23 released AS components: Maths P1/P4 (8 components, 69 refs) and Physics P1/P2/P3 (15 components, 197 refs).
- Total 2026 M/J AS references: 266. PR #60 verified 44 P1 + 25 Mechanics; PR #61 verified 160 Physics P1 MCQs; PR #62 verified 23 Physics P2 questions + 14 Physics P3 tasks. Exact catalogue QP/MS URLs and per-component final question/task numbers are listed.
- 2026 O/N remains pending publication as of 6 December 2026; do not invent or add unreleased papers.


## AS component review matrix created

- Added `question-vault/2020-2026-as-component-matrix.md` with all 252 catalogue-listed AS components, exact QP/MS links, mapped counts, last mapped question and sequence status.
- It is a review register, not a final-completeness certificate: each row still needs its last mapped question compared with the final question/task in the actual QP. Use it to complete the independent final-question audit without dropping regional variants.


## 2021 O/N Physics P2 completeness test — PR pending

- Revisited the 2021 O/N Physics P2 audit: /21 and /23 each have 6 questions; /22 has 7, including the legacy-AS electric-fields Q2 added in PR #72.
- Added explicit data assertions for all three component totals and complete sequential Q1..Q6/Q7 numbering. This closes a test-coverage gap: the previous suite asserted the special /22 Q2 but did not assert the full /21,/22,/23 P2 question sequences together.
- No map data changed; the component counts already exist. PR/CI pending.


## PR #77 merge checkpoint — 2021 O/N Physics P2 full-count assertions

- PR #77 merged as `d32e084012e1a8007e165744988e8c15fda80389` after full regression/browser CI passed (run #47659767444).
- Added explicit complete-count assertions for all 2021 O/N Physics P2 variants: /21 Q1–Q6, /22 Q1–Q7, /23 Q1–Q6. The special legacy electric-fields Q2 in /22 remains separately tested.
- No map data changed; the existing 19 references were already present. This closes a test-coverage gap in the independent final-question audit.
- Continue auditing older component counts and 2020 M/J cancelled practice-only papers; keep the latter separate from real exam sittings.


## Latest validation checkpoint — 6 December 2026

- PR #77 (2021 O/N Physics P2 complete-count assertions) merged as `d32e084012e1a8007e165744988e8c15fda80389`; full regression/browser CI passed (run #47659767444).
- Post-merge main regression run #47659888165 also passed. The corresponding Pages deployment #47659887415 was cancelled; GitHub Pages is not verified live at this checkpoint.
- The 252-component official AS scope now has a component matrix with direct QP/MS links and mapped counts. The data-test suite asserts full question counts/sequential numbering across the year/session batches; the 2021 O/N P2 variants were the last identified component-level count-test gap and now have explicit /21=6, /22=7, /23=6 assertions.
- Outstanding boundary items: 2020 M/J cancelled practice-only set (17 components / 203 references) is not yet in the catalogue/map; 2026 O/N is not yet released. Keep both separate from the 252 released official-sitting components.


## 2023 Physics P2 final-question verification and correction — 6 December 2026

- Independently fetched the seven exact 2023 Physics P2 QP/MS pairs listed in the component matrix. Visually checked the printed QP and matching MS covers and the last substantive page of every QP.
- Found that M/J 2023 9702/21 and /22 each end at Q8, while the map and prior regression assertion stopped at Q7. Added one chapter-level Q8 reference to each. /21 Q8 maps to dynamics and particle physics; /22 Q8 maps to particle physics.
- The other five variants match their mapped final question: F/M /22=Q7; M/J /23=Q7; O/N /21=Q7, /22=Q7, /23=Q8. All seven printed MS covers match the corresponding QP session/component and show 60 maximum marks.
- Updated the 2023 source audit, AS component matrix, structural totals and regression assertions. The matrix now records 3,050 AS references (Maths 803, Physics 2,247); 2023 M/J Physics P2 gains two references.
- Topical Navigator data tests passed with 3,608 references (Physics 2,247; Maths 803; CS 558). Both changed JavaScript files pass `node --check`. No commit, push, merge or Pages deployment was performed.
- Next: continue checking final QP endpoints against the remaining matrix rows, then validate and publish the accumulated branch changes. A continuous sequence still does not certify the final source question.


## 2024 Physics P2 final-question source verification — 6 December 2026

- Fetched all seven exact F/M, M/J and O/N 2024 Physics P2 QP/MS pairs. Visually checked each QP cover and last substantive page, and each matching MS cover for session, component and maximum marks.
- Source endpoints agree with the existing mappings: F/M /22=Q8; M/J /21=Q7, /22=Q7, /23=Q6; O/N /21=Q7, /22=Q6, /23=Q7. The existing per-component data assertions already test these exact counts and Q1..Qn sequences; no map or test code change was needed.
- Recorded the source verification in `question-vault/2024-maths-physics-audit.md`. This covers seven of 252 scoped AS components and does not certify the rest.
- No content code changed for the 2024 endpoint check. The earlier 2023 Q8 correction passed the topical-map data test (3,608 refs) and JavaScript syntax checks; `git diff --check` is clean. Browser acceptance and live Pages were not rechecked in this source-audit batch. Next: publish the accumulated branch for GitHub CI, then review its results before merging and checking Pages.


## 2023 Physics P1 final-question source verification — 6 December 2026

- Fetched all seven exact QP/MS pairs for the 2023 Physics P1 variants. Visually checked each QP cover and final substantive page and each matching MS cover.
- All seven QPs end at Q40 and all seven matching MS covers confirm the correct session/component and maximum 40 marks. Each existing 40-question map is complete at its source endpoint.
- Added `question-vault/2023-physics-p1-final-question-source-audit.md`. Existing regression assertions already check sequential Q1–Q40 numbering and exact direct QP sources; no map or test code changed.
- Together with the 2023 Physics P1/P2 and 2024 Physics P2 source audits, 21 of the 252 scoped AS components now have independent final-question endpoint confirmation. The other 231 still require this check.
- GitHub publishing remains blocked by the local credential-helper/connector errors below. The 2023 P1 audit is an uncommitted working-tree change; code and earlier documentation are committed locally as `7e38f555`. No new commit was created for this documentation-only batch.


## GitHub publish checkpoint — 6 December 2026

- The owner authorized pushing and merging this work. Local commit `7e38f555` is on `audit/as-source-completeness-crosswalk`.
- Branch push failed before authentication: Git's credential-helper process could not start because Windows denied creation of its MSYS named object. Direct GitHub/Composio tools also returned MCP transport errors; the credential manager could not read its saved credential store.
- No push, PR creation, merge or deployment succeeded. Retry the publish flow when the GitHub connection or local credential-helper path works; do not ask for owner re-approval.


## 2022 Physics P2 final-question source verification — 6 December 2026

- Fetched all seven exact 2022 Physics P2 QP/MS pairs. Visually checked every QP cover and final substantive page and the matching MS cover.
- All final questions match the mapped endpoints: F/M /22=Q7; M/J /21,/22,/23=Q7; O/N /21=Q6, /22=Q7, /23=Q6. Every MS cover confirms the same session/component and 60 maximum marks.
- Recorded the source endpoint check in `question-vault/2022-as-maths-physics-audit.md`. The seven count and sequence assertions were already present; no map/test code changed.
- The source endpoint audit now covers 28 of 252 components; 224 remain. Current AS map totals are unchanged at 3,050 (Maths 803, Physics 2,247).


## 2021 Physics P2 final-question source verification — 6 December 2026

- Fetched all seven exact 2021 Physics P2 QP/MS pairs. Visually checked each QP cover and last substantive page, and each matching MS cover.
- All seven QP endpoints match the current mapped counts: F/M /22=Q7; M/J /21,/22,/23=Q6; O/N /21=Q6, /22=Q7, /23=Q6. All MS covers state 60 maximum marks.
- Six MS covers identify the exact component. The F/M /22 MS is the catalogue-linked file but its printed cover says generic `9702/COMP`; its final Q7 section was checked against the /22 QP. This source-label nuance is recorded in `question-vault/2021-physics-p2-final-question-source-audit.md`.
- The source endpoint audit now covers 35 of 252 scoped components; 217 remain. No map changes were needed for this batch.


## 2026 Physics P2 final-question source verification — 6 December 2026

- Fetched all four M/J 2026 Physics P2 QP/MS pairs. Visually checked every QP cover and final substantive page and each matching MS cover; the covers identify the same component/session and 60-mark maximum.
- Source endpoints match the map: /21=Q5, /22=Q6, /23=Q5, /24=Q7. Existing data assertions already check exact per-component totals and sequential numbering; no code change was needed.
- Recorded results and direct source pairs in `question-vault/2026-as-audit.md`. The endpoint audit now covers 39 of 252 scoped components; 213 remain. The 3,050 AS map total is unchanged.


## 2025 Physics P2 final-question source verification - 6 December 2026

- Fetched all nine 2025 Physics P2 QP/MS pairs. Visually checked every QP cover and final substantive page and every matching MS cover; all covers confirm the component/session and 60-mark maximum.
- Endpoints match the current map: F/M /22=Q7; M/J /21=Q7, /22=Q7, /23=Q8, /24=Q7; O/N /21=Q6, /22=Q6, /23=Q6, /24=Q6. No map or test change was needed.
- Recorded results in `question-vault/2025-audit.md`. The source endpoint audit now covers 48 of 252 components; 204 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247).


## 2020 Physics P2 final-question source verification - 6 December 2026

- Fetched all four catalogue-listed 2020 Physics P2 QP/MS pairs, then visually checked every QP cover and final substantive page and every matching MS cover. Each paired mark scheme confirms a 60-mark maximum.
- Endpoints match the current map: F/M /22=Q7; O/N /21=Q8, /22=Q7, /23=Q7. No mapping or test changes were needed. This does not include the separate cancelled May/June 2020 practice-only collection.
- Recorded results in `question-vault/2020-physics-p2-final-question-source-audit.md`. The source endpoint audit now covers 52 of 252 components; 200 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247).


## 2020 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all four 2020 Mathematics P1 QP/MS pairs. Visually checked each QP cover and last numbered-question page, plus every matching MS cover and its 75-mark maximum. These QPs append unnumbered additional-answer pages, so the last question is on printed page 17, not the final physical PDF page.
- Endpoints match the map: F/M /12=Q12; O/N /11=Q11, /12=Q11, /13=Q11. No mapping or test changes were needed. The F/M sitting is February/March and is separate from the cancelled May/June practice-only collection.
- Recorded results in `question-vault/2020-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 56 of 252 components; 196 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247).


## 2021 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all seven 2021 Mathematics P1 QP/MS pairs. Visually checked every QP cover, its final numbered-question pages, and each paired MS cover. All mark schemes confirm the matching component/session and 75-mark maximum.
- Endpoints match the map: F/M /12=Q11; M/J /11=Q11, /12=Q12, /13=Q11; O/N /11=Q10, /12=Q12, /13=Q10. The PDFs may append unnumbered additional-answer sheets; those were excluded when identifying the final question.
- Recorded results in `question-vault/2021-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 63 of 252 components; 189 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No map or test changes were needed.


## 2022 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all seven 2022 Mathematics P1 QP/MS pairs. Visually checked each QP cover and final numbered-question pages and the matching MS cover. Every mark scheme confirms the component/session and 75-mark maximum.
- Endpoints match the map: F/M /12=Q11; M/J /11=Q10, /12=Q11, /13=Q11; O/N /11=Q11, /12=Q11, /13=Q11. Any unnumbered additional-answer pages were excluded when identifying the final question.
- Recorded results in `question-vault/2022-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 70 of 252 components; 182 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No map or test changes were needed.


## 2023 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all seven 2023 Mathematics P1 QP/MS pairs. Visually checked all QP covers and final numbered-question pages and each matching MS cover. All mark schemes match the component/session and confirm a 75-mark maximum.
- Endpoints match the map: F/M /12=Q11; M/J /11=Q12, /12=Q11, /13=Q10; O/N /11=Q11, /12=Q11, /13=Q11. QPs with unnumbered answer pages were checked at the final question-bearing pages.
- Recorded results in `question-vault/2023-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 77 of 252 components; 175 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No map or test changes were needed.


## 2024 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all seven 2024 Mathematics P1 QP/MS pairs. Visually checked every QP cover and final numbered-question pages and each paired MS cover; all identify the correct component/session and 75-mark maximum.
- Endpoints match the map: F/M /12=Q11; M/J /11=Q11, /12=Q10, /13=Q11; O/N /11=Q11, /12=Q10, /13=Q11. Extra unnumbered answer pages were not treated as question endpoints.
- Recorded results in `question-vault/2024-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 84 of 252 components; 168 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No map or test changes were needed.


## 2025 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all nine 2025 Mathematics P1 QP/MS pairs. Visually checked each QP cover and final numbered-question pages and each matching MS cover; all confirm the correct component/session and a 75-mark maximum. Extra unnumbered answer pages were excluded from the endpoint.
- Endpoints match the map: F/M /12=Q11; M/J /11=Q10, /12=Q11, /13=Q11, /15=Q10; O/N /11=Q11, /12=Q10, /13=Q11, /15=Q11.
- Recorded results in `question-vault/2025-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 93 of 252 components; 159 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No map or test changes were needed.


## 2026 Mathematics P1 final-question source verification - 6 December 2026

- Fetched all four M/J 2026 Mathematics P1 QP/MS pairs. Visually checked the QP covers, final question-bearing pages and matching MS covers; all confirm the same component/session and a 75-mark maximum.
- Endpoints match the map: /11=Q11, /12=Q10, /13=Q11, /15=Q12. The /12 PDF is a four-page condensed copy; its cover says 16 printed pages and the last PDF page visibly contains Q9 and Q10.
- Recorded the source-format note in `question-vault/2026-maths-p1-final-question-source-audit.md`. The source endpoint audit now covers 97 of 252 components; 155 remain. The AS map remains at 3,050 references (Maths 803, Physics 2,247). No mapping or test changes were needed.


## Source-audit publication and CI follow-up - 6 December 2026

- PR #78, `Audit/as source completeness crosswalk`, is merged into `main` at `a01bfb5282536fd1dd27b8230696b8179c7036ac`. This supersedes the earlier local publish-retry note below it.
- The source endpoint audit covers 97 of 252 scoped components; 155 remain. Current AS topical map totals remain 3,050 references (Maths 803, Physics 2,247).
- The PR's Useful Tools workflow run `47675317940` failed only in the Topical Navigator browser acceptance. The exact failure is the M/J 2023 Physics P2 result count: the browser test expected 21, while the merged, source-audited map now includes Q8 for /21 and /22 in addition to its previous 21 questions, for 23 total across /21–/23. Map data regression passed and already asserts those two added Q8 mappings.
- Follow-up PR #79 (`fix/2023-physics-p2-browser-count`) corrected the stale expected total to 23 and was merged at `86381661ba645be75909cd61cadbb1648510239e`. Its PR regression workflow `47676886131` passed; the post-merge `main` workflow `47677056635` also passed.
- Checked the live GitHub Pages site after merge. The deployed Topical Navigator `topical-map.js` includes both M/J 2023 Physics P2 Q8 mappings (/21 and /22), confirming the corrected map is live.


## 2020 Physics P1 final-question source verification - 6 December 2026

- Fetched all four catalogue-linked 2020 Physics P1 QP/MS pairs and visually checked each QP cover, final question-bearing page and matching MS cover.
- All four papers contain 40 questions and 40 marks; each final numbered question is Q40 and matches the map's 40 references: F/M /12; O/N /11, /12 and /13. The O/N /11 PDF places Q39–Q40 above copyright acknowledgements on printed page 20. The O/N /12 paper has a blank page after Q40. F/M means February/March; cancelled M/J 2020 remains separate.
- Recorded exact source links and final-page positions in `question-vault/2020-physics-p1-final-question-source-audit.md`. The source endpoint audit now covers 101 of 252 components; 151 remain. No map or regression-test changes were needed.


## 2020 Maths P4 and Physics P3 final-question source verification — 6 December 2026

- Fetched ten catalogue-linked QP/MS pairs for 2020 F/M and O/N Maths 9709 Paper 4 and Physics 9702 Paper 3. Visually checked each QP cover and final question-bearing page and each matching MS cover for component, session and maximum marks.
- Endpoints match the map: Maths P4 F/M /42=Q7; O/N /41=Q7, /42=Q8, /43=Q7. Physics P3 F/M /33 and O/N /31,/33,/34,/35,/36 each end at practical task Q2; each task paper totals 20 marks.
- Recorded direct QP/MS pairs and final PDF page numbers in `question-vault/2020-maths-p4-physics-p3-final-question-source-audit.md`. No mapping or regression-test change was needed.
- The independent source endpoint audit now covers 111/252 Maths/Physics components; 141 remain. The map tests passed with 3,608 references (Physics 2,247; Maths 803; CS 558), and catalogue tests passed for 1,081 direct PDF records.
- Next batch: 2021 Maths P4 and Physics P1/P3, then continue chronologically. Computer Science 9618 P1/P2 (2021–2026) remains part of the user's requested total and must be reported separately from this 252-component Maths/Physics audit.


## 2021 Maths P4 and Physics P1/P3 final-question source verification — 6 December 2026

- Fetched all 25 catalogue-listed QP/MS pairs for 2021 Maths 9709 Paper 4 and Physics 9702 Papers 1 and 3. Visually checked every QP cover and final question-bearing page and every matching MS cover for session/component identity and maximum marks.
- Physics P1 endpoints are Q40 for all seven components. Physics P3 endpoints are task Q2 for all eleven components. Maths P4 endpoints are F/M /42=Q7; M/J /41,/42,/43=Q7; O/N /41,/42=Q7 and /43=Q6. All match the map.
- Exact direct QP/MS pairs and PDF pages are recorded in `question-vault/2021-maths-p4-physics-p1-p3-final-question-source-audit.md`. No mapping change was needed.
- The independent Maths/Physics endpoint audit now covers 136/252 components; 116 remain. The topical map tests passed (3,608 references), and paper-catalogue tests passed (1,081 direct PDF records).
- Next: continue 2022 Maths P4 and Physics P1/P3. Separately reconcile and verify the requested 2021–2026 Computer Science 9618 Papers 1–2 against the current map; the existing CS source audits are not included in the 252-component Maths/Physics denominator.


## 2022 Maths P4 and Physics P1/P3 final-question source verification — 6 December 2026

- Fetched all 25 catalogue-listed QP/MS pairs for 2022 Maths 9709 Paper 4 and Physics 9702 Papers 1 and 3. Visually checked every QP cover, final question-bearing page and matching MS cover.
- Physics P1 endpoints are Q40 in all seven components. Physics P3 endpoints are practical task Q2 in all eleven components. Maths P4 endpoints match: F/M /42=Q7; M/J /41,/42,/43=Q7; O/N /41=Q6, /42=Q7 and /43=Q7.
- Exact direct source pairs and physical PDF page numbers are in `question-vault/2022-maths-p4-physics-p1-p3-final-question-source-audit.md`. The M/J /41 source has Q7 on p.12 followed by an unnumbered answer page on p.13; no mapping change was needed.
- Independent Maths/Physics endpoint coverage now stands at 161/252; 91 remain. Topical-map tests passed (3,608 references) and catalogue tests passed (1,081 direct PDF records).
- Next: verify 2023 Maths P4 and Physics P1/P3, then 2024–2026. The separate CS 9618 P1/P2 scope (2021–2026) still needs its own reconciled completion check.

## 2023 Maths P4 and Physics P3 final-question source verification — 6 December 2026

- Visually checked the final question-bearing pages in all 18 catalogue-listed 2023 QPs across Maths 9709 Paper 4 and Physics 9702 Paper 3. Direct QP/MS pairs and physical PDF page endpoints are recorded in `question-vault/2023-maths-p4-physics-p3-final-question-source-audit.md`.
- All seven Maths P4 and eleven Physics P3 endpoints agree with the current map; the latter end at practical task Q2. Matching MS covers had already been checked during prior mapping/source audits. No map or test change was needed.
- Independent Maths/Physics endpoint review advances from 161/252 to 179/252; 73 remain. Existing 2023 P1/P2 checks are not repeated.
- Next: verify 2024 Maths P4 and Physics P1/P3, then continue by year. Reconcile CS 9618 P1/P2 (2021–2026) separately from the 252-component Maths/Physics denominator.

## 2024 Maths P4 and Physics P3 final-question source verification — 7 December 2026

- Visually checked and reconciled the final question-bearing page in all 18 catalogue-listed 2024 QPs: seven Maths 9709 Paper 4 variants and eleven Physics 9702 Paper 3 practical variants. Direct QP/MS pairs, final question/task numbers and physical PDF pages are recorded in `question-vault/2024-maths-p4-physics-p3-final-question-source-audit.md`.
- All endpoints agree with the map: Maths P4 ends at Q7 except O/N /41, which ends at Q8; each Physics P3 paper ends at task Q2. The 2024 P1 and P2 endpoint checks already existed, so they were not repeated.
- No mapping or test change was needed. Cumulative Maths/Physics endpoint confirmation advances from 179/252 to 197/252, leaving 55 components.
- Next: verify 2025 Maths P4 and Physics P1/P3. Continue the separate 2021–2026 CS 9618 P1/P2 reconciliation.


## 2025 Maths P4 and Physics P1/P3 endpoint audit — 7 December 2026

- Visually checked the final question/task pages in all 33 catalogue-listed 2025 QPs: nine Maths 9709 Paper 4 components, nine Physics 9702 Paper 1 variants and fifteen Physics 9702 Paper 3 practical variants. Their exact QP/MS pairs, final item numbers and physical PDF pages are recorded in `question-vault/2025-maths-p4-physics-p1-p3-final-question-source-audit.md`.
- All endpoints match the current map: Mechanics ends at Q6–Q8 depending on component, Physics P1 at Q40 and Physics P3 at task Q2. The three P1 PDFs placing Q40 after copyright text and the O/N /45 Mechanics unnumbered answer page are called out in the audit.
- The 33 components contain 453 existing references. During the full catalogue crosswalk, five other in-scope component groups were found pointing to archive pages instead of the exact catalogue QP PDF: Physics P2 O/N/21 /21–/23 and CS M/J/25 P1 /12 and P2 /21. Their map sources are corrected to exact QP PDFs, and the regression suite now asserts exact catalogue-QP source equality across the complete requested scope.
- The M/P source-endpoint review advances from 197/252 to 230/252, leaving 22 for endpoint confirmation; the crosswalk confirms all 66 catalogue-listed 9618 P1/P2 components from 2021–2026 excluding O/N 2026 have sequential references and exact sources after those corrections.
- Topical-map data tests and past-paper catalogue tests pass after the source corrections. No question classifications or reference counts changed.


## 2024 Physics P1 final-question source verification — 7 December 2026

- Checked the cover and final numbered question in each of the seven 2024 Physics 9702 Paper 1 QPs. F/M /12, M/J /11–/13 and O/N /11–/13 all end at Q40, matching the existing 40-question map for each component.
- Recorded exact QP/MS pairs and physical PDF pages in `question-vault/2024-physics-p1-final-question-source-audit.md`. The audit notes blank/copyright pages that follow or share the Q40 page.
- No mapping or test changes were needed. Independent Maths/Physics source-endpoint confirmation advances from 230/252 to 237/252, leaving 15 components: 2026 M/J Maths P4 and Physics P1/P3.
- Paper-source crosswalk currently confirms 3,571 question references across all 318 in-scope catalogue components. CS 9618 P1/P2 remains complete for all 66 listed components from 2021–2026 M/J/O/N, excluding unreleased O/N 2026.


# Current takeover checkpoint — 7 December 2026 (authoritative AS audit scope)

This checkpoint supersedes older scope notes elsewhere in this historical ledger where they describe Computer Science as 2022+ only, or where they state that the 2020–2026 Maths/Physics endpoint audit is still pending. Historical entries are retained as provenance; do not treat them as the current task definition.

## User's current exact audit scope

- **Mathematics 9709:** Paper 1 Pure Mathematics 1 and Paper 4 Mechanics, every released session and every available variant from 2020 through 2026.
- **Physics 9702:** Paper 1 Multiple Choice, Paper 2 AS Structured Questions and Paper 3 Advanced Practical Skills, every released session and every available variant from 2020 through 2026.
- **Computer Science 9618:** Paper 1 and Paper 2 under the current 9618 syllabus, every released session and every available variant from 2021 through 2026.
- Exclude October/November 2026 until the actual papers and matching mark schemes are published and verified.
- June 2020 was cancelled. Any released June 2020 material must be visibly separated as practice-only and never counted as an examination sitting.
- The 2020 legacy 9608 CS material is a separate syllabus and is not part of the current-syllabus CS 2021–2026 target.
- Do not divert to A2 Maths P2/Statistics or Physics P4/P5. Do not add unrelated features during this audit.

## Verified baseline at takeover

Main branch when this handover began: `f6b3d226f86f45a9239e3d41dd6055d9f7e4ed27` (PR #87, 2024 Physics P1 endpoint audit). There were no open PRs at that point.

The repository contains substantial saved work from the previous Codex session. Do not repeat that work merely because Codex hit a usage limit. Its already committed changes remain in GitHub; any uncommitted/in-flight local changes were not assumed to be saved.

### Mathematics and Physics

- The catalogue-listed endpoint matrix contains **252 components**: Mathematics 90 and Physics 162.
- Before the final 2026 batch, the source-final-question audit was 237/252.
- The final 15 M/J 2026 components were checked on 7 December: four Maths P4, four Physics P1 and seven catalogue-listed Physics P3 variants.
- This revealed a real omission in 9709/45/M/J/26: the map and prior audit stopped at Q5, but the QP contains Q6 and Q7. Both are now mapped. Q6 uses all five Mechanics syllabus topics across its parts; Q7 is straight-line constant-acceleration kinematics (topic 4.2).
- The source audit is now **252/252 catalogue-listed Maths/Physics components**. Corrected current counts: Maths 805, Physics 2,247; total **3,052**.
- Detailed final batch: `question-vault/2026-maths-p4-physics-p1-p3-final-question-source-audit.md`.
- Corrected 2026 summary: `question-vault/2026-as-audit.md`.
- Updated matrix: `question-vault/2020-2026-as-component-matrix.md`.
- Updated structural audit: `question-vault/2020-2026-as-structural-audit.md`.

### Computer Science

- Current-syllabus 9618 P1/P2 catalogue scope for 2021–2026 contains **66 components and 521 question references**: 12 components/88 refs in 2021; 12/100 in 2022; 12/94 in 2023; 12/97 in 2024; 12/96 in 2025; 6/46 in 2026 M/J.
- The current map crosswalk found no zero-mapped components, no internal sequence gaps, no missing QP/MS catalogue fields and no non-catalogue QP sources in these 66 components.
- Existing year audits: `question-vault/2021-audit.md`, `question-vault/2022-audit.md`, `question-vault/2023-audit.md`, `question-vault/2024-audit.md`, `question-vault/2025-audit.md`. These document question-level work and should be read before any re-mapping.
- The global CS map count is 558 only because it also contains 37 legacy 9608 references from 2020. Do not confuse this with the 521 current-syllabus references in the user's requested scope.

### Combined counts

- Target-scope current-syllabus references after the 9709/45 correction: **3,573** (Maths/Physics 3,052 + current-syllabus CS 521).
- Global Topical Navigator records: **3,610** (Maths 805 + Physics 2,247 + CS 558); the difference is the 37 legacy 9608 references.
- These are map/reference totals, not yet proof that the catalogue has every possible released variant.

## Branch in progress

A focused branch has been created for the 2026/45 omission and endpoint reconciliation:

`audit/2026-maths-p4-45-question-gap`

Changes currently on this branch:
- `useful-tools/topical-navigator/topical-map.js`: added 9709/45 Q6 and Q7.
- `useful-tools/topical-navigator/topical-map-tests.js`: updated aggregate and per-component assertions (global 3,610; Maths 805; 2026 P4 total 27; /45 7).
- `question-vault/2026-maths-p4-physics-p1-p3-final-question-source-audit.md`: new source-page record for the final 15 components.
- `question-vault/2026-as-audit.md`: corrected the 2026 total from 266 to 268 and /45 from Q5 to Q7.
- `question-vault/2020-2026-as-component-matrix.md`: corrected /45 row and records 252/252 endpoint completion.
- `question-vault/2020-2026-as-structural-audit.md`: corrected Maths/Physics totals and recorded endpoint completion.

CI, PR and production deployment are **not yet confirmed** for this branch. Do not describe these changes as live until merge and GitHub Pages deployment are checked.

## Remaining work — do not mark the overall project complete yet

1. **Run CI on the current branch and review the exact diff.** Fix only genuine failures. Merge only after required checks pass.
2. **Audit CS 9618 2026 M/J P1 and P2 source endpoints** for the six catalogue-listed components (/11–/13 and /21–/23), checking exact QP final question, matching MS cover, last question/task and topic mapping. Existing sequence/source crosswalk alone is not independent endpoint proof.
3. **Audit catalogue variant completeness.** The 252/252 and 66-component denominators are based on catalogue-listed components; they do not independently prove that every released regional variant is present. Compare each target year/session/paper against reliable public exam inventories and actual released QP/MS files. Investigate any skipped component numbers rather than assuming a skipped number means a missing paper. One explicit item to investigate: 2026 Physics P3 catalogue lists /31,/32,/33,/34,/35,/37,/38; confirm whether /36 exists for that session or is legitimately unavailable.
4. Check the catalogue's session coverage for every year and subject, including F/M where available, M/J, and O/N. Treat cancelled M/J 2020 separately.
5. If catalogue gaps are found, add only exact, verified released QP/MS pairs, map every question, add regression tests, update the matrix, and update this ledger.
6. Perform a final independent pass for question omissions, duplicates, internal gaps, incorrect topic tags, wrong paper/session/variant pairings, and exact source URL mismatches.
7. Recheck whether October/November 2026 papers have since been publicly released before final sign-off; do not infer availability from the date alone.

## Rules for this audit

- Every available variant is required; never substitute a representative variant for all variants.
- Every mapped sequence must be compared against the actual final numbered question or practical task in its own QP.
- QP and MS must be the exact matching paper, series and component. Paper code, session, component, printed mark maximum and QP last question/task must agree.
- A structurally continuous Q1..Qn sequence does not prove the source paper ends at Qn.
- Topic tags must be validated against the actual question and the correct syllabus edition.
- Keep cancelled papers and legacy 9608 CS separate from official current-syllabus counts.
- Do not silently change totals. Update the master ledger and relevant audit/matrix together after each meaningful batch.
- Keep work in small reviewable batches. No long, unfocused coding session and no unnecessary feature work.


# Follow-up audit checkpoint — 7 December 2026 (PR #88 and 2022 CS reconciliation)

This checkpoint supersedes the earlier "Branch in progress" status for the 2026 M/J final-endpoint work. PR #88 has been merged.

## Latest confirmed main state

- Main commit: `fcb3d9a190507c8481e9c29cfb4fd8be220ffb12`.
- PR #88 merged: [2026 M/J Maths P4 /45 question mapping and endpoint audit](https://github.com/jalal2431/StudyHub/pull/88).
- PR regression CI passed after correcting an outdated browser assertion (the 2026 Mechanics results changed from 25 to 27).
- Post-merge Useful Tools regression and GitHub Pages deployment were queued at the last check; their final statuses must be polled before reporting live production status.

## PR #88 completed work

- Added the two omitted 9709/45 M/J/26 references: Q6 and Q7.
- Updated map, unit/regression assertions and browser acceptance expectations.
- Recorded source-endpoint checks for the final 15 M/J/26 Maths P4 / Physics P1 / Physics P3 components.
- Corrected the M/J/26 M/P reference total from 266 to **268**.
- Reconciled the 2020–2026 M/P matrix and structural audit.
- The 252/252 source endpoint count is for components already listed in the M/P catalogue. It is not proof that the catalogue includes every available released variant.

## 2022 Computer Science M/J reconciliation — completed, no duplicate mapping changes

The existing 2022 audit had a stale opening statement claiming that M/J/22 was absent from the catalogue. Actual main-branch code contradicted that claim: `past-papers/catalogue.js` already contained the six M/J/22 9618 P1/P2 components and their QP/MS/insert links; `topical-map.js` contained all 48 question references; and map/browser tests already exercised the session.

The six current map sequences have now been compared with the QP final questions:
- 9618/11 P1: 6 mapped; final Q6.
- 9618/12 P1: 9 mapped; final Q9.
- 9618/13 P1: 8 mapped; final Q8.
- 9618/21 P2: 8 mapped; final Q8.
- 9618/22 P2: 8 mapped; final Q8.
- 9618/23 P2: 9 mapped; final Q9.
- Total: **6 components, 48 references**, continuous from Q1 through the actual final question.
- Matching MS files and P2 inserts /21,/22,/23 are present in the catalogue. Cambridge's June 2022 threshold table lists all six components with maximum raw mark 75.
- No mapping changes were needed. Only audit documentation is being corrected.
- Detailed evidence: `question-vault/2022-mj22-cs-source-endpoint-audit.md`.
- Historical yearly record corrected: `question-vault/2022-audit.md`.
- 2022 overall current-syllabus P1/P2 totals: M/J 48 + O/N 52 = **100 references across 12 components**.

## Current global counts after PR #88 (unchanged by 2022 docs-only reconciliation)

- Global map: **3,610** references (Maths 805; Physics 2,247; CS 558).
- Requested current-syllabus scope: **3,573** references (Maths/Physics 3,052 + CS 9618 2021–2026 521).
- CS 9618 requested scope: **66 components / 521 references**. The 37 additional CS references in the global map are legacy 9608 2020 and are not included in the requested 9618 scope.

## Still open

1. Poll post-merge CI and GitHub Pages deployment for commit `fcb3d9a190507c8481e9c29cfb4fd8be220ffb12`; do not say live until deployment is green.
2. Continue the source-final-question audit for CS 9618 components in 2021, 2023, 2024 and 2025. The 2022 M/J and O/N batches are now documented; 2026 M/J endpoint checks are complete.
3. Independently verify that every available AS component variant/session is included for each target year. Do not assume the current catalogue manifest is a complete Cambridge inventory. Investigate missing-looking component numbers such as 2026 Physics P3 /36 rather than guessing.
4. Revisit 2026 O/N only when actual QP/MS files are released.
5. Continue to preserve the current exact scope: Maths P1/P4 and Physics P1/P2/P3 for 2020–2026; CS 9618 P1/P2 for 2021–2026. No A2 expansion or unrelated tool development during this audit.


# Follow-up checkpoint — 7 December 2026 (2021 CS source endpoints)

## Confirmed main and deployment state

- Main commit before this docs-only 2021 audit batch: `03b889c950cfb5c3f9f45488ef7ecde9d7baec14`.
- PR #88 is merged and its GitHub Pages deployment and post-merge regression run both succeeded.
- PR #89 is merged; GitHub Pages deployment run `47700922206` completed successfully for the PR #89 main commit.
- No topical-map records changed in the 2021 endpoint audit.

## 2021 CS 9618 P1/P2 source endpoint audit — completed

- All six expected M/J/21 components (/11,/12,/13,/21,/22,/23) and all six O/N/21 components are present in the catalogue and current map.
- All 12 QPs were checked through their final question-bearing page. The mapped last question matches each original paper.
- All 12 exact matching MS covers were opened and checked: correct 9618 paper/component/session; maximum mark 75.
- All six P2 insert files (M/J and O/N /21,/22,/23) were opened and their component/session identity checked.
- M/J question totals: P1 /11=8, /12=8, /13=8; P2 /21=7, /22=8, /23=7. Total 46.
- O/N question totals: P1 /11=8, /12=8, /13=8; P2 /21=6, /22=6, /23=6. Total 42.
- **2021 total: 12 components, 88 question references.**
- No mapping edits were necessary. Existing per-component tests already assert counts, sequential question numbers and QP source URLs for all 12 components.
- New detailed evidence: `question-vault/2021-cs-source-endpoint-audit.md`.
- `question-vault/2021-audit.md` has a new endpoint-reconciliation section.

## Updated CS endpoint progress

- 2021: 12/12 components source-endpoint checked; 88 references.
- 2022: 12/12 components source-endpoint checked; 100 references (M/J 48 + O/N 52).
- 2026 M/J: 6/6 components source-endpoint checked; 46 references.
- 2023, 2024 and 2025 still require the same independent endpoint pass.
- All-year external variant/session inventory check remains open. Existing component checks do not independently prove that catalogue inventory is exhaustive.

## Current requested scope and counts remain unchanged

- Mathematics 9709 P1/P4, 2020–2026; Physics 9702 P1/P2/P3, 2020–2026.
- Computer Science 9618 P1/P2, 2021–2026 (exclude unreleased O/N/26).
- Global map: 3,610 records (Maths 805; Physics 2,247; CS 558).
- Requested current-syllabus scope: 3,573 records (Maths/Physics 3,052 + CS 9618 521). Legacy 9608 CS 2020's 37 records remain outside that scope.
- Do not expand into A2 or unrelated features until this audit and inventory reconciliation are completed.

## Next batch

Continue CS 9618 2023 P1/P2 source-endpoint checks, but first verify the external component inventory for M/J and O/N and all available variants. Then compare each mapped last question with its exact QP and matching MS. Record source evidence before moving to 2024.


# Current audit checkpoint — 7 December 2026 (2023 CS endpoint correction in review)

This note records a focused, source-verified update in branch `audit/2023-cs-source-endpoint-reconciliation`. It must not be described as merged or live until PR checks, merge and deployment are confirmed.

## 2023 CS 9618 AS P1/P2 audit

- External component inventories show six current-syllabus AS components in each of M/J/23 and O/N/23: P1 /11,/12,/13 and P2 /21,/22,/23. The catalogue contains all twelve with matching QP/MS fields and six P2 inserts.
- All 12 source QPs were checked through their final numbered question; all 12 corresponding MS covers match the component/session and 75-mark maximum; all six P2 insert covers match their variants and sessions.
- M/J endpoints: P1 /11 Q6, /12 Q7, /13 Q7; P2 /21,/22,/23 all Q8. M/J references: 44.
- O/N endpoints: P1 /11 Q9, /12 Q9, /13 Q9; P2 /21,/22,/23 all Q8. O/N references after correction: 51.
- **A real omission was identified:** 9618/11/O/N/23 Q9 (feedback in control systems; embedded systems) was in the source QP and matching MS but absent from the topical map, which stopped at Q8.
- Added Q9 with `9618-p1-3.1`; updated aggregate map tests and browser acceptance test to expect all 27 O/N P1 results.
- Corrected 2023 totals: 12 components, 95 references (M/J44 + O/N51). Previously the map contained 94.
- Detailed evidence: `question-vault/2023-cs-source-endpoint-audit.md`.
- Historical report corrected: `question-vault/2023-audit.md`.

## Expected aggregate totals after this branch merges

- Global map: **3,611** records (Maths 805, Physics 2,247, CS 559).
- Requested current-syllabus scope: **3,574** (Maths/Physics 3,052 + CS 9618 2021–2026 522).
- The extra 37 global CS records remain legacy 9608 material and are outside the requested 9618 scope.

## Current branch files changed

- `useful-tools/topical-navigator/topical-map.js`: add O/N/23 9618/11 Q9.
- `useful-tools/topical-navigator/topical-map-tests.js`: update global and CS totals; assert Q1–Q9 and Q9's topic ID.
- `useful-tools/topical-navigator/topical-browser-tests.js`: update 2023 O/N P1 result total from 26 to 27 and assert Q9 on /11.
- `question-vault/2023-cs-source-endpoint-audit.md`: new 12-component QP/MS/insert endpoint crosswalk.
- `question-vault/2023-audit.md`: correct stale /11 count and record source-endpoint completion.
- This master progress ledger.

PR #91 merged as `f72028f76870187c0d448877409efc2906b20ba5`. PR regression run `47702037141` passed; post-merge regression run `47702148606` passed; GitHub Pages deployment `47702147768` succeeded. The corrected Q9 mapping is live. Continue from the next CS year only after checking the current main branch.

## Next audit work

1. Run all relevant CI/browser tests for this one-question addition. Fix real failures only.
2. Merge only after required checks pass; then verify the main-branch commit and Pages deployment.
3. Continue the endpoint pass for 2024 CS 9618 P1/P2, auditing external inventory, each exact QP endpoint, matching MS cover and P2 inserts.
4. After CS 2023–2025, perform a cross-year external component-inventory audit. Then return to any unresolved Maths/Physics catalogue-inventory questions, including the 2026 Physics P3 /36 investigation.
5. Keep the current paper scope unchanged; do not add A2 papers or unrelated features.


## Post-merge confirmation — PR #91 (7 December 2026)

- Main commit: `f72028f76870187c0d448877409efc2906b20ba5`.
- PR #91 merged successfully.
- PR regression run `47702037141`: success.
- Post-merge Useful Tools regression run `47702148606`: success.
- GitHub Pages deployment run `47702147768`: success.
- The 9618/11/O/N/23 Q9 mapping and updated tests are deployed.
- Current global map: 3,611 references (Maths 805, Physics 2,247, CS 559).
- Current requested-scope total: 3,574 (Maths/Physics 3,052 plus CS 9618 2021–2026 522).
- 2023 CS AS P1/P2 source-endpoint audit: 12/12 components, 95 references, with one missing question found and corrected.
- Next focused batch: 2024 CS 9618 P1/P2 source endpoints and variant/session cross-check. The full external component inventory audit is still open across the requested years.


# Current audit checkpoint — 7 December 2026 (2024 CS endpoint audit in review)

This checkpoint supersedes earlier notes saying 2024 CS still required endpoint verification. The changes below are on branch `audit/2024-cs-source-endpoint-reconciliation`; they are not merged or live until PR checks, merge and deployment are confirmed.

## 2024 CS 9618 AS P1/P2 endpoint audit — completed

- Independent Cambridge June 2024 and November 2024 grade-threshold tables list all six AS components in both sessions: P1 /11,/12,/13 and P2 /21,/22,/23. Each has a 75-mark maximum.
- All 12 exact QPs were checked through the final substantive question. All 12 matching MS covers and final question sections agree with component, session and endpoint.
- All six Paper 2 insert covers were checked and match the same component and session.
- May/June final questions: P1 /11 Q8, /12 Q8, /13 Q7; P2 /21,/22,/23 Q8.
- October/November final questions: P1 /11 Q8, /12 Q9, /13 Q9; P2 /21,/22,/23 Q8.
- M/J/24 contains 47 mapped references: P1 23 + P2 24.
- O/N/24 contains 50 mapped references: P1 26 + P2 24.
- **2024 total: 12 components, 97 question references.**
- All 97 existing question mappings agree with the original QP endpoints and exact QP URLs; no map-data correction was required.
- Existing per-component tests already assert all individual question counts, sequences and sources. A new year-level aggregate assertion checks 97 references across 12 components.
- Detailed evidence: `question-vault/2024-cs-source-endpoint-audit.md`.
- Historical year audit reconciled: `question-vault/2024-audit.md`.

## Expected aggregate totals are unchanged

- Global topical map: **3,611** references (Maths 805, Physics 2,247, CS 559).
- Requested current-syllabus scope: **3,574** (Maths/Physics 3,052 + CS 9618 2021–2026 522).
- 2024 CS is fully mapped and endpoint checked at 97 references; no additions/removals alter aggregate counts.

## Current branch files

- `question-vault/2024-cs-source-endpoint-audit.md`: new 12-component source crosswalk.
- `question-vault/2024-audit.md`: scope statement corrected, interim "remaining" paragraph marked historical, final completion added.
- `useful-tools/topical-navigator/topical-map-tests.js`: aggregate assertion for 97 2024 CS references across 12 components.
- This master progress ledger.

PR, CI and deployment are pending. Do not describe these docs/test changes as merged or live until they pass.

## Next focused batch

Continue with 2025 CS 9618 AS P1/P2:
1. Refresh the live catalogue and year-specific map.
2. Check external availability for all six components in each released session.
3. Open each exact QP, MS and P2 insert; check cover identities, 75-mark maximum, final numbered QP question and final MS section.
4. Compare each endpoint with the map; change question records only when the source proves a real omission or extra record.
5. Update tests, source audit and progress ledger in a reviewable PR.

The cross-year external inventory check remains open for all requested subjects/years. The 2020–2026 Maths/Physics result currently certifies endpoints for 252 catalogue-listed components only, not exhaustive variant inventory.


# Current audit checkpoint — 7 December 2026 (2025 CS source endpoints merged and deployed)

The 2025 CS endpoint work was developed on branch `audit/2025-cs-source-endpoint-reconciliation` and merged to main in PR #93 as commit `d96129306e9336bf8c3a4453679de8da31b51e9f`. PR checks, post-merge regression and GitHub Pages deployment all succeeded.

## 2025 Computer Science 9618 AS P1/P2 — source-endpoint audit complete

- Cambridge official June 2025 and November 2025 grade-threshold tables list P1 /11,/12,/13 and P2 /21,/22,/23 in each session; all six have a 75-mark maximum.
- All twelve catalogue QP/MS pairs were checked; their component and session identities match.
- All twelve QPs were inspected through their final numbered question, and all twelve matching MS endings reach the same final question.
- All six Paper 2 inserts were verified. Five were opened from their PapaCambridge PDF URLs. O/N/25 /23 was opened as a four-page alternate PDF copy because the direct PapaCambridge document viewer did not load it; its cover/footer identify 9618/23/INSERT/O/N/25. The catalogue URL has not been changed.
- May/June final questions and mapped counts: P1 /11 Q8 (8), /12 Q7 (7), /13 Q7 (7); P2 /21 Q7 (7), /22 Q7 (7), /23 Q7 (7). Total 43.
- October/November final questions and mapped counts: P1 /11 Q10 (10), /12 Q11 (11), /13 Q8 (8); P2 /21 Q8 (8), /22 Q8 (8), /23 Q8 (8). Total 53.
- **2025 total: 12 components, 96 references.** Each mapped sequence is continuous Q1–Qn, has topic-level IDs and points to the exact QP URL.
- No mapping data changes were required.
- Detailed evidence: `question-vault/2025-cs-source-endpoint-audit.md`.
- Historical year audit reconciled: `question-vault/2025-audit.md`.
- Added permanent tests for 96 references / 12 distinct components and session totals 43 + 53.

## Expected map totals (unchanged)

- Global topical map: **3,611** references (Maths 805, Physics 2,247, CS 559).
- Requested current-syllabus scope: **3,574** (Maths/Physics 3,052 + CS 9618 2021–2026 522).
- 2025 CS currently has 96 references; this audit changes no question data.

## Current branch files

- `question-vault/2025-cs-source-endpoint-audit.md`: new 12-component QP/MS/insert crosswalk.
- `question-vault/2025-audit.md`: final CS source-endpoint reconciliation appended.
- `useful-tools/topical-navigator/topical-map-tests.js`: 2025 aggregate/session/component assertions.
- This master progress ledger.

PR #93 merged. PR regression run `47707254457`, post-merge Useful Tools regression run `47707364304`, and GitHub Pages deployment `47707363106` all completed successfully. The 2025 CS audit and 96-reference regression assertion are merged and deployed.

## Next work after PR #93

1. The released 2026 M/J CS inventory is now reconciled as six AS components and 46 references; O/N/26 remains pending until Cambridge releases the actual QP/MS files on results day.
2. Proceed to the external component-inventory audit for Maths 9709 P1/P4 and Physics 9702 P1/P2/P3 across 2020–2026. The 252/252 endpoint claim only covers currently catalogued components, not every available released variant.
3. Investigate apparent identifier gaps, especially 2026 Physics P3 /36, against actual QP/MS availability before adding or excluding anything.
4. Keep A2 components and unrelated features out of scope until the AS inventory audit is complete.


# Follow-up inventory checkpoint — 7 December 2026 (2026 CS M/J inventory reconciled)

## 2025 completion confirmation

- PR #93 merged as `d96129306e9336bf8c3a4453679de8da31b51e9f`.
- PR regression run `47707254457`: success.
- Post-merge regression run `47707364304`: success.
- GitHub Pages deployment `47707363106`: success.
- 2025 CS 9618 AS P1/P2: 12 components, 96 references, all source endpoints matched.

## 2026 CS external inventory — May/June complete, October/November pending

- Two public inventories list the complete M/J/26 9618 paper set (12 QPs and 12 MSs across P1–P4, with three P2 inserts) and identify the six current AS components: P1 /11,/12,/13 and P2 /21,/22,/23.
- The exact six QP/MS pairs and three P2 insert URLs exist in the StudyHub catalogue.
- The topical map contains 46 references: /11 7, /12 8, /13 8, /21 9, /22 6, /23 8. Existing per-component tests check continuous Q1–Qn sequences, topic-level classifications, and exact QP sources. A new set assertion protects the exact six-component inventory.
- Dedicated evidence: `question-vault/2026-cs-inventory-audit.md`.
- 2026 M/J CS AS status: 6/6 components inventoried, 46 references present.
- 2026 O/N CS AS papers are not yet released as of 7 December 2026. Cambridge’s published AS/A Level results date is 7 January 2027; current-series question papers and mark schemes are made available on results day. Keep this session pending; do not add placeholders.

## Updated 9618 AS inventory/endpoint checkpoint

- 2021: 12 components, 88 refs, source endpoints verified.
- 2022: 12 components, 100 refs, source endpoints verified.
- 2023: 12 components, 95 refs, source endpoints verified; missing 9618/11 O/N/23 Q9 corrected.
- 2024: 12 components, 97 refs, source endpoints verified.
- 2025: 12 components, 96 refs, source endpoints verified; PR #93 merged and deployed.
- 2026 M/J: 6 AS components, 46 refs, map and per-component endpoint checks present.
- 2026 O/N: pending Cambridge release; scheduled results day 7 January 2027.
- Total currently released CS 9618 P1/P2 inventory for 2021–2026 M/J+O/N: 66 components and 522 references, with 2026 O/N six components not yet released.
- Global map remains 3,611 total references, of which 3,574 are in the user's requested current-syllabus scope (Maths/Physics 3,052 + CS 9618 522). Legacy 9608 2020 CS refs (37) remain outside the scope.

## Next task

Continue the independent external component-inventory audit for Mathematics 9709 P1/P4 and Physics 9702 P1/P2/P3, 2020–2026. The 252/252 endpoint checks only prove that every component currently listed in the catalogue reaches the final question/task of its source QP; they do not prove that the catalogue includes every released session and variant.

Investigate each examination year and session against independent public indexes and actual QP/MS file availability. Record a complete expected-vs-catalogued matrix, distinguish genuinely unavailable variants from skipped identifiers, and investigate the 2026 Physics P3 /36 question specifically. Do not change question-map data unless an exact released QP/MS source pair proves a catalogue omission.


# 2026 February/March AS gap closure — merged and deployed (7 December 2026)

This batch was developed on branch `audit/add-2026-fm-as-maths-physics` and merged to main in PR #95 as commit `2f3b219fbbeba14506c3fd2828039ba34ce6994b`. PR checks, both post-merge regression workflows and GitHub Pages deployment all succeeded.

## Five released AS components previously missing — added

The 2026 February/March papers were released and were absent from the catalogue before this batch. Exact QP/MS pairs were opened and checked through their last question/task. Added only the requested AS components:

| Subject/paper | Component | Questions/tasks | Final item | Maximum |
|---|---:|---:|---:|---:|
| Maths 9709 P1 | /12 | 11 | Q11 | 75 |
| Maths 9709 P4 | /42 | 7 | Q7 | 50 |
| Physics 9702 P1 | /12 | 40 | Q40 | 40 |
| Physics 9702 P2 | /22 | 7 | Q7 | 60 |
| Physics 9702 P3 | /33 | 2 | Task 2 | 40 |
| **Total** | **5 components** | **67 references** |  |  |

## Branch changes

- `past-papers/catalogue.js`: added the five exact F/M/26 QP/MS pairs; no A2 components added.
- `useful-tools/topical-navigator/topical-map.js`: mapped 18 Maths and 49 Physics questions/tasks using existing syllabus topic/chapter taxonomies.
- `useful-tools/topical-navigator/topical-map-tests.js`: updated totals and added exact source, count, sequential-number and component inventory assertions.
- `useful-tools/topical-navigator/topical-browser-tests.js`: default Maths P1 expectation raised from 491 to 502 and added direct-PDF/browser checks for all five F/M/26 components.
- `question-vault/2020-2026-as-component-matrix.md`: added the five components and updated component/reference/endpoint totals.
- `question-vault/2026-fm-maths-physics-source-inventory-audit.md`: source-pair/endpoint and topic coverage record.
- `question-vault/2026-as-audit.md`: links this F/M addition separately from the already audited M/J session.
- This master progress checkpoint.

## Corrected totals after these additions

- New references: 67 (Maths 18; Physics 49).
- New 2026 F/M components: 5.
- 2020–2026 Maths/Physics matrix: **257 components / 3,119 references**.
- Global Topical Navigator: **3,678 references** (Maths 823; Physics 2,296; CS 559).
- User's requested current-syllabus total: **3,641 references** (Maths/Physics 3,119 + CS 9618 522). The 37 legacy 9608 references remain outside this scope.
- 2026 M/J Maths/Physics remains 23 components / 268 refs.
- 2026 F/M Maths/Physics is now 5 components / 67 refs.
- Combined released 2026 Maths/Physics: **28 components / 335 refs**.
- O/N/26 remains pending release; do not add placeholders.

## CI and deployment status

PR #95 merged. PR regression run `47709735209`, post-merge Useful Tools regression run `47709859881`, StudyHub regression/exam-reference run `47709860138`, and GitHub Pages deployment `47709858935` all completed successfully. The five F/M/26 AS components and 67 references are live.

## Next step after this batch

Continue the independent external component-inventory comparison for all requested Maths 9709 P1/P4 and Physics 9702 P1/P2/P3 years/sessions. The 257/257 matrix endpoint status confirms endpoints only for currently catalogued papers; it is not proof that the catalogue inventory is globally exhaustive.


## Post-merge confirmation — PR #95 (7 December 2026)

- Main commit: `2f3b219fbbeba14506c3fd2828039ba34ce6994b`.
- PR #95 merged successfully.
- PR regression run `47709735209`: success.
- Post-merge Useful Tools regression run `47709859881`: success.
- StudyHub regression and exam-reference run `47709860138`: success.
- GitHub Pages deployment `47709858935`: success.
- Five new F/M/26 AS components are deployed; the 2026 F/M missing-session gap is closed.
- Current global map: **3,678 references** (Maths 823; Physics 2,296; CS 559).
- Current requested-scope total: **3,641 references** (Maths/Physics 3,119 + 9618 CS 522; the 37 legacy 9608 refs remain excluded).
- 2020–2026 Maths/Physics matrix: **257 catalogue-listed components / 3,119 refs**, with source endpoints checked for all 257.
- Combined released 2026 Maths/Physics: **28 components / 335 refs** (F/M 5/67 + M/J 23/268). O/N/26 remains pending Cambridge release.

## Next priority

Resume the independent external all-variant inventory audit for Maths 9709 P1/P4 and Physics 9702 P1/P2/P3 across 2020–2026. The 257/257 endpoint figure is not proof of an exhaustive external inventory: compare each year's released sessions and component identifiers against independent inventories, then exact QP/MS availability. Do not change data unless a real released component is proven missing. Keep the A2 expansion out of scope.


# 2026 external AS component inventory reconciled — 7 December 2026

This checkpoint is on branch `audit/2026-external-as-inventory-reconciliation`. It is not merged or deployed until PR checks, merge and post-merge deployment are verified.

## 2026 official inventory cross-check — complete

- Compared the live catalogue and topical map with Cambridge's official March and June 2026 grade-threshold tables for 9709 Mathematics and 9702 Physics.
- Expected requested-AS inventory: **5 February/March components + 23 May/June components = 28**.
- Catalogue: all **28/28** expected entries have QP and matching MS URLs; no expected component is absent and no extra in-scope component is present.
- Topical map: all **28/28** component keys exist, with continuous question/task numbering; no catalogue/map set differences.
- References: **67 F/M + 268 M/J = 335**.
- 9702/36/M/J/26 P3 is not a missing paper. Cambridge's official June table lists P3 /31,/32,/33,/34,/35,/37,/38 and omits /36. Do not add an /36 placeholder.
- 9709 June 2026 P1 official set is /11,/12,/13,/15 and P4 set is /41,/42,/43,/45; the unlisted /14 and /44 are not missing catalogue entries.
- Existing 2026 QP/MS endpoint reviews for all 28 catalogue-listed components remain valid. This batch adds an independent external expected-component comparison; no catalogue or map data was changed.
- Evidence: `question-vault/2026-external-component-inventory-audit.md`.
- 2026 year audit and 2020–2026 matrix cross-referenced; tests now assert the full 28-key inventory and explicit seven-component June Physics P3 set.

## Aggregate counts remain unchanged

- Global map: **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total: **3,641** (Maths/Physics 3,119 + CS 9618 522; 37 legacy 9608 references remain outside scope).
- 2026 released M/P: **28 components / 335 references**.
- O/N/26 remains pending official QP/MS release; no placeholders.

## Branch files changed

- `question-vault/2026-external-component-inventory-audit.md`: new official expected-inventory crosswalk.
- `question-vault/2026-as-audit.md`: records the external inventory result and /36 finding.
- `question-vault/2020-2026-as-component-matrix.md`: year-specific inventory status recorded; all-years inventory explicitly remains open.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2026 expected set, no-P3-/36 and catalogue/map set-equality assertions.
- This master progress ledger.

## Next focused work

Continue the external inventory comparison for 2025, then work backward through 2020–2024 for the requested 9709 P1/P4 and 9702 P1/P2/P3. Compare official component tables with actual QP/MS availability and catalogue entries; distinguish genuinely absent identifiers from missing catalogue records. The existing 257/257 endpoint result is not an all-years inventory certificate. Keep A2 additions out of scope.

PR #96 merged as `c503e0d6f62486679a60d6374d6e80870e051a53`. PR regression run `47827684887`, post-merge Useful Tools regression run `47827891205`, and GitHub Pages deployment `47827889511` all completed successfully. The 2026 exact-inventory regression checks and documentation are live.

# 2025 external AS component inventory reconciled — 7 December 2026

This checkpoint is on branch `audit/2025-external-as-inventory-reconciliation`. It is not merged or deployed until PR checks, merge and post-merge deployment are confirmed.

## 2025 official inventory cross-check — complete

- Compared the 2025 catalogue/map with Cambridge's official March, June and November grade-threshold tables for 9709 Mathematics and 9702 Physics.
- Expected requested-AS inventory: **5 F/M + 23 M/J + 23 O/N = 51 components**.
- Catalogue: all **51/51** expected entries have QP and matching MS URLs; no expected component is absent and no extra in-scope component is present.
- Topical map: all **51/51** expected component keys exist; no catalogue/map set differences.
- Mapped references: **67 F/M + 273 M/J + 269 O/N = 609**.
- Physics P3 session distinction: M/J /31,/32,/33,/34,/35,/37,/38; O/N /31,/33,/34,/35,/36,/37,/38. The catalogue and map reflect both exact lists. Do not add M/J /36 or omit O/N /36; do not carry M/J /32 into O/N.
- Existing 2025 QP/MS endpoint audits remain valid; no catalogue or map data was changed in this external-inventory pass.
- Dedicated evidence: `question-vault/2025-external-component-inventory-audit.md`.
- 2025 year audit and 2020–2026 matrix cross-referenced; tests now assert the exact 51-component set, 609 references, and session-specific P3 sets.

## Aggregate counts unchanged

- Global map remains **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total remains **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2025 M/P component inventory: **51 components / 609 references**.

## Branch files changed

- `question-vault/2025-external-component-inventory-audit.md`: new official expected-inventory crosswalk.
- `question-vault/2025-audit.md`: 2025 year audit cross-referenced with external inventory reconciliation.
- `question-vault/2020-2026-as-component-matrix.md`: reconciled 2025 section and clarified endpoint-vs-inventory boundary.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2025 expected set, 609-reference total, and distinct June/November P3 sets.
- This master progress ledger.

## Next focused work

Continue the independent external inventory comparison for 2024, then 2023 through 2020, across the requested 9709 P1/P4 and 9702 P1/P2/P3. Keep the official session-specific component sets separate. For every year/session, compare official component tables with catalogue QP/MS pairs and map keys; do not use sequential numbering as a proxy for availability. The existing 257/257 endpoint result covers catalogue-listed papers only; year-wide external inventory remains open for 2020–2024.

PR #97 merged as `03271908e768561fd4efa37797808aec083f4523`. PR regression run `47828762959` passed; GitHub Pages deployment `47829058023` succeeded. The 2025 external inventory reconciliation and its session-specific P3 regression assertions are live.

# 2024 external AS component inventory reconciled — 7 December 2026

This checkpoint is on branch `audit/2024-external-as-inventory-reconciliation`. It is not merged or deployed until PR checks, merge and post-merge Pages deployment are confirmed.

## 2024 official inventory cross-check — complete

- Compared the 2024 catalogue and topical map against Cambridge's official March, June and November 9709 Maths and 9702 Physics grade-threshold tables.
- Expected requested-AS inventory: **5 F/M + 17 M/J + 17 O/N = 39 components**.
- Catalogue: all **39/39** expected entries have QP and matching MS URLs; no expected component is missing and no extra in-scope component is present.
- Topical map: all **39/39** component keys exist; no catalogue/map set differences.
- Mapped references: **68 F/M + 203 M/J + 204 O/N = 475**.
- Physics P3 session sets: F/M /33; M/J /31,/32,/33,/34,/35; O/N /31,/33,/34,/35,/36. The catalogue and map match exactly. Do not add M/J /36 or O/N /32.
- Existing source endpoint evidence for catalogue-listed 2024 components remains recorded in the 257/257 endpoint audit. This batch independently checks the external expected-component inventory; no catalogue or question-map records were changed.
- Dedicated evidence: `question-vault/2024-external-component-inventory-audit.md`.
- 2024 year audit and component matrix cross-referenced; tests assert the exact 39-component inventory, 475 references and three session-specific Physics P3 sets.

## Aggregate project counts unchanged

- Global map remains **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total remains **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2024 M/P: **39 components / 475 references**.

## Files changed in this branch

- `question-vault/2024-external-component-inventory-audit.md`: new official component-set and QP/MS crosswalk.
- `question-vault/2024-audit.md`: external inventory result recorded.
- `question-vault/2020-2026-as-component-matrix.md`: 2024 external inventory result added.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2024 catalogue/map inventory, 475-reference total and P3 session sets.
- This master progress ledger.

## Next batch

Continue external inventory comparison for 2023, then 2022, 2021 and 2020 for 9709 P1/P4 and 9702 P1/P2/P3. Keep the exam-session sets separate and compare official Cambridge tables with actual catalogue QP/MS pairs and map keys. June 2020 was cancelled; do not add it as an official sitting. The 257/257 endpoint count applies to catalogue-listed components and does not imply the all-years external inventory audit is complete.

PR #98 merged as `769f2513066cb515562ac1b4ff0e6fd5775cc7e0`. PR regression run `47830086499`, post-merge Useful Tools regression run `47830265228`, and GitHub Pages deployment `47830262482` all succeeded. The 2024 external inventory reconciliation is live.

# 2023 external AS component inventory reconciled — 7 December 2026

This checkpoint is on branch `audit/2023-external-as-inventory-reconciliation`. It is not merged or deployed until PR checks, merge and post-merge Pages deployment are confirmed.

## 2023 official inventory cross-check — complete

- Compared the 2023 catalogue and topical map against Cambridge's official March, June and November 9709 Maths and 9702 Physics grade-threshold tables.
- Expected requested-AS inventory: **5 F/M + 17 M/J + 17 O/N = 39 components**.
- Catalogue: all **39/39** expected entries have QP and matching MS URLs; no expected component is missing and no extra in-scope component is present.
- Topical map: all **39/39** expected component keys exist; no catalogue/map set differences.
- Mapped references: **67 F/M + 207 M/J + 206 O/N = 480**.
- Physics P3 session sets: F/M /33; M/J /31,/32,/33,/34,/35; O/N /31,/33,/34,/35,/36. The catalogue and map match these official session-specific lists exactly.
- Existing QP/MS endpoint evidence for catalogue-listed 2023 components remains within the 257/257 catalogue endpoint audit. This batch independently checks the external expected-component inventory; no catalogue or map records were changed.
- Dedicated evidence: `question-vault/2023-external-component-inventory-audit.md`.
- 2023 year audit and component matrix cross-referenced; tests assert the exact 39-component inventory, 480 references and all three P3 session sets.

## Aggregate project counts unchanged

- Global map remains **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total remains **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2023 M/P: **39 components / 480 references**.

## Files changed in this branch

- `question-vault/2023-external-component-inventory-audit.md`: new official component list, mark maxima and 39-row QP/MS crosswalk.
- `question-vault/2023-audit.md`: external inventory result recorded.
- `question-vault/2020-2026-as-component-matrix.md`: 2023 inventory and remaining-year status added.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2023 catalogue/map inventory, 480-reference total and session-specific P3 sets.
- This master progress ledger.

## Next batch

Continue external inventory comparison for 2022, 2021 and 2020 for 9709 P1/P4 and 9702 P1/P2/P3. Keep each session's official component lists separate and compare actual catalogue QP/MS pairs and map keys. June 2020 was cancelled; do not add it as an official sitting. The 257/257 endpoint count applies to catalogue-listed components and does not imply external inventory completeness for older years.

PR #99 merged as `b463da1a1b965f32f8973331c84231efe16ff040`. PR regression run `47831159174`, post-merge Useful Tools regression run `47831418431`, and GitHub Pages deployment `47831416167` all succeeded. The 2023 external component inventory audit and its regression guards are live.

# Current audit checkpoint — 7 December 2026 (2022 Maths/Physics external inventory in review)

This checkpoint is on branch `audit/2022-external-as-inventory-reconciliation`. The branch is not merged or live until the PR, regression workflow, merge and Pages deployment are confirmed.

## 2022 Maths 9709 P1/P4 and Physics 9702 P1/P2/P3 external inventory — completed

- Compared Cambridge's official March, June and November 2022 grade-threshold tables with StudyHub's catalogue and topical map.
- Expected component sets: **5 F/M + 17 M/J + 17 O/N = 39 components**.
- The 2022 catalogue contains all **39/39** expected QP/MS pairs, with no extra in-scope component and no missing expected entry.
- The topical map contains the exact same **39/39** component keys; no map-only keys or catalogue/map differences were found.
- Mapped references: **67 F/M + 204 M/J + 202 O/N = 473** (Maths 124; Physics 349).
- Physics P3 component sets are session-specific: F/M /33; M/J /31,/32,/33,/34,/35; O/N /31,/33,/34,/35,/36. Do not carry /32 or /36 into the other session.
- All 39 catalogue rows have QP and matching MS URLs. The URL paths match their exact session and component.
- The prior QP/MS endpoint audit for catalogue-listed entries is separately recorded in the 257/257 status; this inventory audit establishes the independent official expected component sets and exact catalogue/map reconciliation.
- Dedicated evidence: `question-vault/2022-external-component-inventory-audit.md`.
- Component matrix updated: `question-vault/2020-2026-as-component-matrix.md`.
- Regression tests assert exact catalogue and map component sets, all three session-specific Physics P3 sets, 473 total references, 39 components, and per-session totals.

## Project totals remain unchanged

- Global map: **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total: **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2022 requested Maths/Physics inventory: **39 components / 473 references**.
- No catalogue or question-map data changes were required.

## Files changed in this branch

- `question-vault/2022-external-component-inventory-audit.md`: independent official source inventory and 39-row QP/MS crosswalk.
- `question-vault/2020-2026-as-component-matrix.md`: 2022 external inventory result added and remaining-year markers updated.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2022 inventory and session-total assertions.
- This master progress ledger.

## Next focused batch

Continue external inventory reconciliation for **2021**, then **2020**, for the same requested paper scope: 9709 P1/P4 and 9702 P1/P2/P3. Confirm each session-specific list from official Cambridge sources, compare exact catalogue and map keys, preserve session-specific Physics P3 variants, and keep June 2020 cancelled papers out of the official-sitting inventory.


# Current audit checkpoint — 7 December 2026 (2021 Maths/Physics external inventory in review)

This checkpoint is on branch `audit/2021-external-as-inventory-reconciliation`. The branch is not merged or live until PR checks, merge and post-merge Pages deployment are confirmed.

## 2021 Maths 9709 P1/P4 and Physics 9702 P1/P2/P3 external inventory — completed

- Compared Cambridge's official March, June and November 2021 grade-threshold tables with StudyHub's catalogue and topical map.
- Expected component sets: **5 F/M + 17 M/J + 17 O/N = 39 components**.
- The 2021 catalogue contains all **39/39** expected QP/MS pairs; no extra in-scope component, missing expected entry or duplicate was found.
- The topical map contains the exact same **39/39** component keys; no map-only keys or catalogue/map set differences were found.
- Mapped references: **67 F/M + 203 M/J + 201 O/N = 471** (Maths 125; Physics 346).
- Physics P3 component sets: F/M /33; M/J /31,/32,/33,/34,/35; O/N /31,/33,/34,/35,/36. Do not transfer /32 or /36 between sessions.
- All 39 catalogue entries have exact QP and matching MS URLs; URL paths match their session and component.
- The separate 257/257 QP endpoint audit applies to catalogue-listed components; this external inventory pass establishes the independent official expected sets and exact catalogue/map reconciliation.
- Dedicated evidence: `question-vault/2021-external-component-inventory-audit.md`.
- Year audit cross-reference: `question-vault/2021-audit.md`.
- Component matrix updated: `question-vault/2020-2026-as-component-matrix.md`.
- Regression tests assert exact catalogue/map component sets, all three Physics P3 sets, 471 total references, 39 components, and per-session totals.

## Project totals remain unchanged

- Global map: **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total: **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2021 requested Maths/Physics inventory: **39 components / 471 references**.
- No catalogue or question-map data changes were required.

## Files changed in this branch

- `question-vault/2021-external-component-inventory-audit.md`: official source inventory and 39-row QP/MS crosswalk.
- `question-vault/2021-audit.md`: external inventory result recorded.
- `question-vault/2020-2026-as-component-matrix.md`: 2021 result added and remaining-year status updated.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2021 inventory, P3 sets and reference totals.
- This master progress ledger.

## Next focused batch

Continue external inventory reconciliation for **2020** only, for 9709 P1/P4 and 9702 P1/P2/P3. June 2020 was cancelled; do not add it as an official sitting. Check any other official 2020 examination session from Cambridge's own grade-threshold tables before changing catalogue or map records, and keep any practice-only papers clearly separated from released examination material.


# 2020 external AS component inventory reconciled — 7 December 2026

## Official inventory cross-check — complete

- Compared Cambridge's February/March and October/November 2020 9709 Mathematics and 9702 Physics grade-threshold component tables with StudyHub's catalogue and topical map.
- Cambridge cancelled the May/June 2020 international examination series in every country. It is excluded from the official-paper inventory; no official M/J/20 components or placeholders are added.
- Expected requested-AS inventory: **5 F/M + 17 O/N = 22 components**.
- F/M/20: Maths 9709 /12 and /42; Physics 9702 /12, /22 and /33.
- O/N/20: Maths 9709 P1 /11,/12,/13 and P4 /41,/42,/43; Physics 9702 P1 /11,/12,/13, P2 /21,/22,/23 and P3 /31,/33,/34,/35,/36.
- Catalogue: all **22/22** expected entries have both QP and matching MS URLs; no extra or missing in-scope component.
- Topical map: exact same **22/22** component keys; no map-only keys or catalogue/map set differences.
- Mapped references: **68 F/M + 208 O/N = 276** (Maths 75; Physics 201).
- The O/N Physics P3 set is /31,/33,/34,/35,/36. Do not add /32; it is not listed in the November 2020 threshold table. The F/M practical is /33.
- Dedicated evidence: `question-vault/2020-external-component-inventory-audit.md`.
- Matrix updated: `question-vault/2020-2026-as-component-matrix.md`.
- Regression tests assert the exact 22-key catalogue and map inventories, both QP/MS URLs for every catalogue row, the 276 total, 68/208 session totals, no cancelled M/J references, and continuous question/task numbering.
- Existing year-specific mapping tests continue to verify the per-component question counts and direct QP sources. This inventory audit does not claim that sequential numbering alone proves endpoint correctness.

## Aggregate project totals unchanged

- Global map: **3,678** references (Maths 823; Physics 2,296; CS 559).
- Requested current-syllabus total: **3,641** (Maths/Physics 3,119 + CS 9618 522).
- 2020 requested Maths/Physics inventory: **22 components / 276 references**.
- No catalogue or question-map records were added or removed in this external-inventory pass.

## Files changed

- `question-vault/2020-external-component-inventory-audit.md`: official session/component crosswalk and QP/MS source-pair register.
- `question-vault/2020-2026-as-component-matrix.md`: final year inventory result and completion status.
- `useful-tools/topical-navigator/topical-map-tests.js`: exact 2020 catalogue/map inventory and session-total regression guards.
- This master progress ledger.

## Overall external inventory status

The requested 2020–2026 AS external component inventory comparison is now complete: 2020 (22), 2021 (39), 2022 (39), 2023 (39), 2024 (39), 2025 (51), and 2026 released F/M + M/J (28). These counts total **257 components**. The 2026 O/N/26 QP/MS files were not yet released at the time of this checkpoint and are not represented by placeholders. The all-years inventory result does not change the distinction between official component inventory, QP/MS endpoint checks, and question-level content verification.

## Next focused work

Perform one final cross-year audit of the 2020–2026 matrix and regression assumptions: independently sum the year/session counts, check the 257 component keys against catalogue and topical map, verify no cancelled or unreleased session has leaked into the official inventory, and reconcile the 2026 release boundary. Then record a single consolidated completion report and confirm CI, merge, post-merge regression and GitHub Pages deployment.


# Final cross-year inventory closure — 7 December 2026

The external expected-component audit for the requested AS Maths/Physics scope is now complete for all released 2020–2026 sessions. The year-by-year counts independently sum to **257 official components** and **3,119 mapped question/task references**.

| Year | Expected components | Mapped references | Session boundary |
|---|---:|---:|---|
| 2020 | 22 | 276 | F/M + O/N; M/J cancelled |
| 2021 | 39 | 471 | F/M + M/J + O/N |
| 2022 | 39 | 473 | F/M + M/J + O/N |
| 2023 | 39 | 480 | F/M + M/J + O/N |
| 2024 | 39 | 475 | F/M + M/J + O/N |
| 2025 | 51 | 609 | F/M + M/J + O/N |
| 2026 | 28 | 335 | Released F/M + M/J only |
| **Total** | **257** | **3,119** | **All released sessions in requested scope** |

## Cross-year conclusions

- Year-level audits compare the expected official component identifiers with catalogue QP/MS pairs and topical-map component keys. The expected, catalogue and map sets reconcile for every audited year.
- The regression suite retains the global **257-component** catalogue check and each year's session-specific exact-set checks. The 2020 addition also asserts the exact 22-key set, 276 mapped references, session totals and continuous numbering.
- The 2020 May/June series was cancelled and contributes no official entries. November 2020 Physics P3 excludes /32.
- 2026 October/November QP/MS papers were not released at this checkpoint. They remain pending rather than represented by placeholders.
- The current-syllabus Maths/Physics AS map total remains **3,119** (Maths 823 + Physics 2,296). With 9618 CS 522 references, the requested all-subject current-syllabus total remains **3,641**. The 37 legacy 9608 references are outside that scope.
- External inventory completeness, QP/MS endpoint verification and question-level classification are separate evidence layers. The separate catalogue endpoint audit remains recorded as 257/257; this cross-year inventory closeout does not substitute for question-level review.

## Merge and production verification

- PR #102 — [2020 AS Maths/Physics external inventory](https://github.com/jalal2431/StudyHub/pull/102) — merged.
- Merge commit: `d05dbe9b8e41dff67c6986317f1e446ffffdf0a7`.
- PR regression/browser workflow: run `47859708083` — passed.
- Post-merge Useful Tools regression/browser workflow: run `47859942632` — passed.
- GitHub Pages build and deployment: run `47859940699` — passed.
- The inventory PR merged at `d05dbe9`; the consolidated ledger and matrix closeout were then committed directly to main as `30cdad9` and `1db0103`. No catalogue or topical-map records were changed by the external-inventory batch; only the audit, matrix, ledger and regression assertions were updated.

## Next scope boundary

The 2020–2026 released AS component inventory is closed for the requested Maths P1/P4 and Physics P1/P2/P3 papers. Revisit 2026 O/N only after Cambridge releases its QP/MS files. Any later A2 expansion remains a separate, explicitly deferred scope.


# Question-level verification — 2020 first Physics batch — 7 December 2026

- Completed printed-paper review of 9702/12/F/M/20 (40 MCQs) and 9702/22/F/M/20 (7 structured questions), with the matching March 2020 MS PDFs opened for component/header confirmation.
- Corrected multiple Physics P1 chapter assignments and expanded P1/P2 multi-part questions to retain every relevant current AS chapter in the crosswalk. Exact question-order chapter arrays are now regression-tested.
- 9702/12/F/M/20 Q14 is mapped to StudyHub chapter 5 (Topic 6 Work, energy and power). Follow-up against the 2019–2021 syllabus confirms outcome 6.2(b) is A-Level-only despite W = pΔV appearing on the formula sheet and the question appearing in an AS paper; retain this as a syllabus-scope anomaly, not a provisional chapter mapping.
- Report: `question-vault/2020-question-level-verification.md`.
- Changed files: `useful-tools/topical-navigator/topical-map.js`, `useful-tools/topical-navigator/topical-map-tests.js`, the report, and this progress ledger. No catalogue records or PDF URLs changed.
- Remaining 2020 work: 9709/12 and /42 F/M; 9702/33 F/M; then all 17 O/N components. Do not mark 2020 complete until every question/task's classification has been checked against its own QP.
- Next batch: independently review 9709/12 and 9709/42 F/M/20, including any multi-topic question tags, then verify 9702/33 F/M/20 practical task skill mapping.
- Scope remains AS Pakistan: Maths P1/P4, Physics P1/P2/P3, all official variants, 2020–2026 released sessions; 2026 O/N pending release; A2 deferred.


## 2020 February/March question-level batch closure — 7 December 2026

- Reviewed all five official in-scope F/M/20 components against printed QPs and matching MSs: Maths 9709/12 and /42; Physics 9702/12, /22 and /33.
- Corrected 9709/12 Q9–Q12 topic sets; corrected 9702/12 F/M/20 question-level chapter crosswalk; expanded 9702/22 multi-part chapter sets.
- 9709/42 existing seven question tags match the paper; no data change required.
- 9702/33 existing practical skill arrays match the two task structures; no data change required.
- Resolved mapping: 9702/12 Q14 remains chapter 5 (Topic 6 Work, energy and power). Its specific outcome 6.2(b) is A-Level-only, so the AS-paper occurrence is flagged as a syllabus-scope anomaly.
- Report: `question-vault/2020-question-level-verification.md`.
- PR #104 merged successfully as `3fff19e`; its final pull-request regression run `47862208893` passed.
- Next: audit the 17 O/N/20 components question-by-question, starting with Maths P1/P4, then Physics P1/P2/P3; do not mark 2020 complete until every topic/task tag is independently checked.


## October/November 2020 Maths P1 first correction batch — 7 December 2026

- Reviewed all three printed O/N/20 Maths P1 papers (9709/11, /12, /13) and matching mark-scheme PDFs.
- Corrected two over-tags: 9709/12 Q11 is Functions + Trigonometry (not Coordinate Geometry); 9709/13 Q11 is Coordinate Geometry only (not Trigonometry).
- Updated exact expected topic arrays for all three variants; all other P1 tags in this first O/N Maths batch were reviewed and retained.
- Report: `question-vault/2020-question-level-verification.md`.
- PR #104 merged as `3fff19e` (CI run `47862208893` passed); PR #105 merged as `240bd76` (CI run `47863244690` passed).
- Next: question-level audit of O/N/20 Maths P4 variants /41, /42, /43; then Physics P1/P2/P3. O/N/20 is not complete until all 17 components are reviewed.


## October/November 2020 Maths P4 review — 7 December 2026

- Reviewed 9709/41, /42 and /43 Mechanics QPs with matching MS PDFs.
- Corrected three Newton's-laws over-tags: 9709/42 Q5 (vertical projection) and Q6 (static friction/limiting equilibrium), plus 9709/43 Q1 (vertical projection). These are kinematics-only or equilibrium-only questions.
- Updated the exact O/N/20 P4 variant topic arrays in the regression suite.
- The O/N/20 Maths P1 and P4 review is now complete for all six official variants (three P1 and three P4). Physics O/N/20 remains to be reviewed across P1/P2/P3 (11 components).
- Report: `question-vault/2020-question-level-verification.md`.


## October/November 2020 Physics P1 first review — 7 December 2026

- Reviewed the three O/N/20 Physics MCQ QPs 9702/11, /12 and /13 and matching mark schemes.
- Corrected chapter crosswalks for current electricity vs D.C. circuits in /11 Q32–34 and /13 Q33–36; corrected /12 Q10 (momentum + energy), Q24 (sound + stationary-wave resonance), Q33 (current), Q34–35 (electricity + circuit context) and Q36 (internal resistance).
- Updated exact 40-question expected chapter arrays for all three variants. The O/N/20 Physics P1 question-level batch is now covered by explicit regression assertions.
- Report: `question-vault/2020-question-level-verification.md`.
- PR #105 merged as `240bd76` (CI run `47863244690` passed); PR #106 merged as `2d84065` (CI run `47863890105` passed).
- Next: review the 3 O/N/20 Physics P2 structured variants, then all 5 Physics P3 practical variants. Do not close 2020 until all 17 O/N components have been reviewed.


## October/November 2020 Physics P2 question-level review — 7 December 2026

- Reviewed all three O/N/20 Physics P2 structured papers (9702/21, /22, /23) and matching MS PDFs.
- Corrected cross-chapter coverage in 9702/21 Q1, Q7–Q8; 9702/22 Q1–Q7; and 9702/23 Q2, Q5–Q6. Key corrections include momentum/energy, pressure/kinematics/dynamics, spring deformation/energy, wave interference, electric fields, current electricity and D.C. circuits.
- Updated exact ordered expected chapter arrays for all 22 structured questions across the three variants.
- Report: `question-vault/2020-question-level-verification.md`.
- PR #106 merged as `2d84065`; CI run `47863890105` passed.
- Next: review the five O/N/20 Physics P3 practical variants (31, 33, 34, 35, 36) against their individual task wording. Existing skill arrays are not assumed correct simply because they are shared.


## 2020 question-level audit closure — 7 December 2026

- All 22 official in-scope 2020 components have been inspected question-by-question: F/M (5 components) and O/N (17 components). M/J/20 was cancelled.
- O/N/20 Physics P3 variants 31, 33, 34, 35 and 36 were checked against their individual QP/MS. The existing common Q1/Q2 practical skill arrays were confirmed; no change required.
- Important validation: 9702/31 Q2's mark scheme confirms the limitations/improvements task, so P3.3.4 remains valid for all five O/N practical variants.
- PR #107 merged as `cf2fd98`; pull-request regression run `47864324789` passed.
- The report is `question-vault/2020-question-level-verification.md`.
- **One syllabus-scope anomaly remains flagged:** 9702/12/F/M/20 Q14 tests the A-Level-only Topic 6 outcome 6.2(b) in an AS paper. The topical mapping is resolved as chapter 5 (Work, energy and power); see the updated report for the syllabus-based rationale.
- Next year-level batch: 2021 AS Maths P1/P4 and Physics P1/P2/P3, all official variants. Keep the same source-first question-level review and exact ordered regression assertions.


## 2021 February/March question-level batch — 7 December 2026

- Reviewed all five F/M/21 AS components: 9709/12, 9709/42, 9702/12, 9702/22 and 9702/33, using their printed QPs and matching MS PDFs.
- 9709/12 Maths P1 mappings retained. 9709/42 Maths P4 corrected Q2, Q4, Q5 and Q7 to include Newton's laws, equilibrium, kinematics and energy where assessed.
- 9702/12 Physics P1 corrected Q11 (electric fields), Q23 (stationary waves) and Q26 (interference/superposition). Q14 work done on gas is mapped to chapter 5 and flagged as an A-Level-only syllabus outcome appearing in the AS paper.
- 9702/22 Physics P2 question sets were comprehensively corrected across all seven structured questions, replacing several unrelated topic assignments with the actual vector/kinematics/dynamics/energy/pressure/waves/electricity/particle topics tested.
- 9702/33 Physics P3 Q2 no longer carries P3.3.4 (limitations/improvements), because the task asks for uncertainty and relationship support but no evaluation; Q1/Q2 exact arrays are now independently asserted.
- Report: `question-vault/2021-question-level-verification.md`.
- Scope: F/M/21 five components reviewed; 34 M/J and O/N components remain for question-level review. Do not mark 2021 complete yet.
- Next: continue with 2021 May/June components, then October/November, preserving exact variant boundaries.


## May/June 2021 Physics P1 question-level review — 7 December 2026

- Reviewed all three M/J/21 Physics P1 papers (9702/11, /12, /13) and matching mark schemes.
- Corrected electric-field crosswalks, spring elastic-behaviour topic, stationary-wave classification, battery-energy mapping and alpha-particle/nuclear mapping. Exact 40-question arrays are asserted for all variants.
- Report: `question-vault/2021-question-level-verification.md`.
- PR #108 merged as `8182a4e`; its final regression/browser run `47865901110` passed.
- Remaining M/J/21 Physics work: P2 /21,/22,/23 and P3 /31–/35. M/J Maths and all O/N components also remain to be reviewed.


## May/June 2021 Physics P2/P3 question-level review — 7 December 2026

- Reviewed all three M/J/21 Physics P2 papers (9702/21, /22, /23) and matching mark schemes; corrected the topic sets for all 18 structured questions.
- The corrected sets now include the actual motion, force, momentum, energy, pressure, waves, circuit, electric-field and particle-physics content assessed in each question.
- Reviewed all five M/J/21 Physics P3 practical variants (9702/31–/35) and matching mark schemes. Existing common Q1/Q2 skill arrays were confirmed; each Q2 includes limitations/improvements, so P3.3.4 remains.
- Report: `question-vault/2021-question-level-verification.md`.
- PR #109 merged as `3cedc31`; its regression run passed.
- M/J/21 Physics P1, P2 and P3 question-level review is complete. M/J Maths P1/P4 and all O/N/21 components remain pending.


## M/J 2021 Physics P2/P3 source review

- All three structured P2 QP/MS pairs and all five practical P3 QP/MS pairs have been cross-checked. The report now links each source pair.
- P3 practical skill maps were retained only after verifying that every M/J Q2 includes an explicit limitations/improvements task.
- Next: 2021 M/J Maths P1/P4, then 2021 O/N all subjects/components.


## May/June 2021 Maths P4 question-level review — 7 December 2026

- Reviewed all three M/J/21 Mechanics papers (9709/41, /42, /43) and matching mark schemes.
- Corrected multi-topic under-tagging across 9709/41 Q1–Q2 and Q7; 9709/42 Q3, Q5 and Q6; and 9709/43 Q2, Q5 and Q7. Exact ordered arrays now cover all 21 questions.
- Report: `question-vault/2021-question-level-verification.md`.
- PR #110 merged as `75bbe75`; regression run `47867767285` passed.
- M/J/21 Physics P1/P2/P3 and Maths P4 are question-level reviewed. M/J Maths P1 and all O/N/21 components remain pending.


## May/June 2021 Maths P1/P4 closeout — 7 December 2026

- Reviewed all three M/J/21 Maths P1 variants (9709/11, /12, /13) and matching mark schemes; existing topic mappings were retained and exact 34-question regression arrays added.
- Reviewed all three M/J/21 Maths P4 variants (9709/41, /42, /43); corrected multi-topic force, kinematics, Newton's laws, momentum and energy tags across the 21 questions.
- PR #111 contains the P4 mapping corrections, exact P4 tests, exact P1 regression arrays, the 2021 audit report and progress/matrix updates.
- 2021 F/M and M/J sessions are now question-level reviewed (22 components total). O/N/21's 17 components remain pending.


## October/November 2021 Maths P1/P4 review — 7 December 2026

- Reviewed all three O/N/21 Maths P1 papers (9709/11, /12, /13) and matching mark schemes. Corrected /11 Q9/Q10 and /13 Q8 for integration coverage; /12 retained. Exact ordered arrays now cover all 32 P1 questions.
- Reviewed all three O/N/21 Mechanics papers (9709/41, /42, /43) and matching mark schemes. Corrected multi-topic force, kinematics, Newton's laws, momentum and energy assignments; exact arrays cover all 20 P4 questions.
- Report: `question-vault/2021-question-level-verification.md`.
- 2021 O/N Maths P1/P4 (6 components) now question-level reviewed. The 11 O/N Physics components remain pending.


## October/November 2021 Physics P2 review — 7 December 2026

- Reviewed O/N/21 Physics P2 components 9702/21, /22 and /23 against the direct QP/MS pairs and per-question topic inventory.
- Corrected 9702/23 Q4 to include both Kinematics (chapter 2) and Electric fields (chapter 9); the exact QP shows an alpha particle traversing a uniform electric field.
- Added exact chapter-array regression assertions for all 19 P2 questions and exact direct QP source URLs. Retained the 9702/22 Q2 legacy electric-field topic assertion (9.4 and 9.5).
- Report: `question-vault/2021-question-level-verification.md`.
- O/N/21 Physics P2 (3 components) is now reviewed. O/N Physics P1 (3 variants) and P3 (5 variants) remain pending; do not mark 2021 complete.


## October/November 2021 Physics P1/P2 review — 7 December 2026

- Checked all 120 O/N/21 Physics P1 questions across /11,/12,/13 against the direct QPs and Pastopic per-question topic inventories. All existing chapter arrays matched; no P1 mapping changes were needed.
- Checked all 19 O/N/21 Physics P2 questions across /21,/22,/23 against direct QP/MS pairs and the per-question topic inventory. Corrected /23 Q4 to include Electric fields (chapter 9) alongside Kinematics (chapter 2); exact chapter-array tests cover all 19 questions.
- Report: `question-vault/2021-question-level-verification.md`.
- O/N/21 Physics P1 and P2 (6 components) are now question-level checked. The five P3 variants (/31,/33,/34,/35,/36) remain pending. 2021 is not complete yet.


## 2021 question-level audit closeout — 7 December 2026

- All 39 catalogue-listed AS components across F/M, M/J and O/N are now question-level reviewed: 5 F/M + 17 M/J + 17 O/N.
- O/N/21 Maths P1/P4: all six components reviewed; the documented P1/P4 corrections and exact question arrays are in the audit report.
- O/N/21 Physics P1/P2/P3: all eleven components reviewed. P1's 120 MCQ chapter tags match the question inventories; P2's 19 questions have exact chapter-array tests, with /23 Q4 corrected to include Electric fields; all five P3 variants' two-task skill sets match the practical requirements.
- Regression coverage checks exact question sequences, chapter/topic assignments, practical skill arrays and direct QP sources.
- Report: `question-vault/2021-question-level-verification.md`.
- 2021 is closed at 39/39 components. The separate 2020–2026 external component inventory remains unchanged.


## 2022 February/March question-level review — 7 December 2026

- Reviewed all five in-scope AS components: Maths P1 /12 (11 questions), Maths P4 /42 (7), Physics P1 /12 (40), Physics P2 /22 (7), and Physics P3 /33 (2 tasks).
- Five question mappings were corrected:
  - 9709/12 Q2: Quadratics/discriminant (1.1), not Coordinate Geometry (1.3).
  - 9709/42 Q3: replace the incorrect Momentum tag with Newton's laws (4.4), retaining Work, energy and power (4.5).
  - 9709/42 Q4: add Newton's laws (4.4) alongside Work, energy and power (4.5).
  - 9709/42 Q7: add Kinematics (4.2), Momentum (4.3) and Work, energy and power (4.5), retaining Forces and equilibrium (4.1) and Newton's laws (4.4).
  - 9702/22 Q6: add D.C. circuits (chapter 10) alongside Electricity (chapter 9).
- Physics P1 /12's existing 40-question chapter array matches its question inventory. Physics P3 /33's existing two-task skill arrays match the printed task requirements.
- Added exact ordered regression assertions for all 11 Maths P1 questions, all 7 Mechanics questions and all 7 Physics P2 questions. Existing Physics P1/P3 assertions remain active.
- Report: `question-vault/2022-question-level-verification.md`.
- At this first 2022 checkpoint, F/M was 5/5; the subsequent M/J closeout is recorded in the next section below.


## 2022 May/June question-level review — 7 December 2026

- Completed all 17 M/J AS components: Maths P1 /11,/12,/13 and P4 /41,/42,/43; Physics P1 /11,/12,/13, P2 /21,/22,/23 and P3 /31–/35.
- Maths P1 /12 Q5 and Q11 now include Quadratics (1.1) alongside their existing topics.
- Mechanics corrections: /41 Q2,Q5,Q7; /42 Q1,Q3; /43 Q1,Q5,Q6. These now distinguish Newton's laws, Momentum, Kinematics, Forces/equilibrium and Work/energy/power according to the printed QPs and matching MS methods.
- Physics P1: rebuilt /11 from 39 to 40 question entries and corrected its topic sequence; corrected /12 Q4,Q13,Q26,Q33,Q34 and /13 Q10,Q16 against the per-question topic inventories.
- Physics P2: /21's seven existing assignments were confirmed; corrected /22 Q2,Q5 and /23 Q1,Q5 to remove unsupported chapter tags.
- Physics P3: all five variants /31–/35 were checked; the existing two-task practical-skill arrays match the printed tasks.
- Added exact ordered regression assertions for all six Maths P1/P4 components, all three 40-question Physics P1 components, and all three Physics P2 components. Existing P3 tests cover all five variants.
- Report: `question-vault/2022-question-level-verification.md`.
- At this earlier checkpoint, F/M and M/J were complete; the subsequent O/N closeout is recorded in the section below.


## 2022 October/November question-level review — 7 December 2026

- Completed all 17 O/N AS components: Maths P1 /11,/12,/13 and P4 /41,/42,/43; Physics P1 /11,/12,/13, P2 /21,/22,/23 and P3 /31,/33,/34,/35,/36.
- Maths P1's 33 question assignments match the printed papers. Mechanics corrections: /41 Q2,Q3,Q4,Q6; /42 Q2,Q4,Q5,Q6; /43 Q6,Q7.
- Physics P1 corrections: /11 Q2,Q16,Q34; /12 Q32; /13 Q1.
- Physics P2 corrections: /21 Q2,Q3,Q4; /22 Q1,Q3,Q4,Q5; /23 Q3,Q4.
- Physics P3: all five O/N variants were checked; exact Q1/Q2 practical-skill arrays are now asserted.
- Added exact ordered regression assertions for all six Maths P1/P4 components, all three 40-question Physics P1 components, all three Physics P2 components, and all five Physics P3 variants.
- Report: `question-vault/2022-question-level-verification.md`.
- Combined 2022 progress: F/M 5/5 + M/J 17/17 + O/N 17/17 = **39/39** components. The complete 2022 AS question-level review is closed.


## 2023 February/March question-level review — 7 December 2026

- Completed all five F/M AS components: Maths P1 /12 and P4 /42; Physics P1 /12, P2 /22 and P3 /33.
- Maths P1 /12 (11 questions) and Physics P1 /12 (40 questions) retain their existing topic/chapter mappings; exact ordered assertions added.
- Mechanics P4 /42 corrections: Q1 add Forces and equilibrium (4.1); Q2 remove unsupported Newton's laws (4.4); Q4 add Forces and equilibrium (4.1).
- Physics P2 /22 corrections: Q2 -> chapters 2,3,5,6; Q3 -> chapter 4; Q4 -> chapters 3,5; Q6 -> chapters 9,10.
- Physics P3 /33 Q1 wooden-rod graph investigation and Q2 sugar-solution uncertainty/evaluation task match the existing practical-skill arrays; exact assertions added.
- Report: `question-vault/2023-question-level-verification.md`.
- 2023 progress: F/M 5/5; M/J and O/N remain pending. **5/39** components have question-level review.


## 2023 May/June Physics P2 question-level review — 7 December 2026

- Completed all three M/J/23 Physics P2 variants: 9702/21 (8 questions), /22 (8) and /23 (7), covering 23 mapped references.
- Corrected /21 Q1,Q2,Q4,Q7; /22 Q1,Q2,Q3,Q7; /23 Q2,Q3,Q5. The other assignments in these components were retained after checking the printed QPs and matching mark schemes.
- Added exact ordered chapter-array regression assertions for all 23 questions, including complete numbering, exact chapter sets, chapter-level mapping and direct QP URLs.
- Full findings and all three QP/MS source pairs: `question-vault/2023-question-level-verification.md`.
- 2023 progress: F/M 5/5 + M/J Physics P2 3/17 = **8/39** components. M/J Maths P1/P4 (six), Physics P1 (three), Physics P3 (five), and all O/N components remain pending. External inventory and 480-reference totals are unchanged.


## 2023 May/June Physics P3 question-level review — 7 December 2026

- Completed all five M/J/23 Physics P3 variants: /31,/32,/33,/34,/35, covering 10 practical tasks.
- Reviewed the distinct experiment contexts in all five QPs. The shared Q1 measurement/table/graph/analysis skill array and Q2 measurement/uncertainty/conclusion/evaluation skill array correctly represent the task structure; no map-array change was needed.
- Added exact ordered practical-skill assertions for both tasks in every variant, including question numbering, skill arrays, mapping level and direct QP URL.
- Full task-by-task descriptions and all five QP/MS source pairs: `question-vault/2023-question-level-verification.md`.
- 2023 progress: F/M 5/5 + M/J Physics P2 3/17 + M/J Physics P3 5/17 = **13/39** components. M/J Maths P1/P4 (six), Physics P1 (three), and all O/N components remain pending. External inventory and 480-reference totals are unchanged.


## 2023 May/June Maths P1/P4 question-level review — 7 December 2026

- Completed all six M/J Maths components: 9709/11,/12,/13 (33 P1 questions) and /41,/42,/43 (21 Mechanics questions), 54 references total.
- Corrected 9709/12 Q4 to Quadratics only; the Cambridge QP/MS confirm Q1 and Q5 are Integration, contrary to a third-party topical index.
- Corrected Mechanics topic tags: /41 Q1,Q2,Q7; /42 Q2,Q4,Q5,Q7; /43 Q1,Q2,Q4,Q6,Q7. Full question-level findings and all six Cambridge QP/MS pairs are in `question-vault/2023-question-level-verification.md`.
- Added exact ordered topic-array regression assertions for all 54 questions, complete numbering, topic-level mapping and exact direct QP URLs.
- 2023 progress: F/M 5/5 + M/J Physics P2 3/17 + Physics P3 5/17 + Maths P1/P4 6/17 = **19/39** components. Only M/J Physics P1 (three components) and all O/N components remain pending. External inventory and 480-reference totals are unchanged.


## 2023 May/June Physics P1 question-level review — 7 December 2026

- Completed all three M/J/23 Physics P1 variants: 9702/11,/12,/13, covering **120 MCQs**.
- Corrected 9702/12 Q32 to Electricity (resistivity); corrected 9702/13 Q17 to Work, energy and power, and Q31/Q33 to Electricity.
- Added exact ordered chapter-array regression assertions for all 120 questions, including complete numbering, one chapter tag per question, chapter-level mapping and exact direct QP URL.
- Full findings, rationale, official QP/MS source pairs and secondary topic-index comparison: `question-vault/2023-question-level-verification.md`.
- **All May/June 2023 question-level review is now complete: 17/17 components** (Maths P1/P4 six; Physics P1/P2/P3 eleven). Combined 2023 progress is **22/39** components after F/M 5/5. Only O/N 2023 (17 components) remains. External inventory and 480-reference totals are unchanged.


## 2023 October/November Maths P1/P4 question-level review — 7 December 2026

- Completed all six O/N Maths components: 9709/11,/12,/13 (33 P1 questions) and /41,/42,/43 (21 Mechanics questions), 54 questions total.
- Corrected P1 /12 Q3 to Differentiation + Integration and /13 Q1 to Integration.
- Corrected Mechanics mappings: /41 Q2,Q4,Q6; /42 Q3,Q4,Q5; /43 Q2,Q3,Q7. These updates reflect the full Cambridge mark-scheme methods, including force resolution, kinematics, momentum, Newton's laws and work-energy alternatives.
- Added exact ordered topic-array regression assertions for all 54 questions, question numbering, mapping level and direct QP URLs.
- Full rationale and source links: `question-vault/2023-question-level-verification.md`. The /41 QP text was accessed through CIE Buddy's public rendering because the direct PDF reader could not render that file; the matching Cambridge MS was checked.
- 2023 progress: F/M 5/5 + M/J 17/17 + O/N Maths P1/P4 6/17 = **28/39** components. Remaining O/N: Physics P1 (3), Physics P2 (3), Physics P3 (5). External inventory and 480-reference totals are unchanged.


## 2023 October/November Physics P2 question-level review — 7 December 2026

- Completed all three O/N/23 Physics P2 components: 9702/21 (7 questions), /22 (7) and /23 (8), **22 questions total**.
- Rechecked each question against its Cambridge QP and matching MS. Corrected chapter coverage: /21 Q1,Q2,Q3,Q5,Q6; /22 Q1,Q2,Q3,Q6; /23 Q3,Q6,Q7.
- Added exact ordered chapter-array assertions for all 22 questions, complete sequential numbering, chapter-level mapping and exact direct QP URLs.
- Full chapter-by-chapter mapping rationale and all three official QP/MS source pairs: `question-vault/2023-question-level-verification.md`.
- 2023 progress: F/M 5/5 + M/J 17/17 + O/N Maths P1/P4 6/17 + O/N Physics P1 3/17 + O/N Physics P2 3/17 = **34/39** components. Only O/N Physics P3 (five variants) remains. External inventory remains 39 components / 480 mapped references.


## 2023 October/November Physics P3 question-level review — 7 December 2026

- Completed all five O/N/23 Physics P3 variants: 9702/31,/33,/34,/35,/36, covering **10 practical tasks**. Confirmed Cambridge's session inventory does not include /32.
- Reviewed the distinct Q1/Q2 experiment contexts against every Cambridge QP and matching MS: circuit/graph tasks, pendulum, water displacement and jet, resistivity, mass hanger and linked rubber bands.
- Retained the shared Q1 skill set (apparatus, measurement, data collection, data quality/range, table, graph, gradient/intercept) and Q2 skill set (apparatus, measurement, data recording, conclusion, uncertainty, evaluation). All Q2 papers explicitly assess limitations and improvements.
- Added exact ordered practical-skill assertions for both tasks in all five variants, complete task numbering, mapping level and exact direct QP source.
- Full task-by-task notes and all five Cambridge QP/MS source pairs: `question-vault/2023-question-level-verification.md`.
- **2023 question-level review is now closed at 39/39 components**: F/M 5/5, M/J 17/17, O/N 17/17. External inventory remains 39 components / 480 mapped references. Next chronological year for question-level review: 2024.


## F/M 2024 AS question-level review — 7 December 2026

- Completed the five F/M/24 Maths/Physics components: 9709/12 (11 questions), 9709/42 (7), 9702/12 (40 MCQs), 9702/22 (8 structured questions), and 9702/33 (2 practical tasks) = **68/68 references**.
- Corrected Physics P1 /12 Q34 to chapter 9; expanded Q35 to chapters 9+10. Rechecked Physics P2 /22 Q1 and retained chapters 1+5+7 for SI units, power/efficiency and light-wave intensity; corrected Q7 to chapters 9+10.
- Maths P1/P4 topic tags and Physics P3 /33 practical-skill tags were checked and retained.
- Added exact regression assertions for all five components, full sequential question/task coverage, classification levels and direct QP sources.
- Full mapping, rationale and Cambridge QP/MS pairs: `question-vault/2024-question-level-verification.md`.
- 2024 F/M question-level status: **5/5 components, 68/68 references**. M/J and O/N question-level reviews remain. Full external inventory remains 39 components / 475 references.


## M/J 2024 Physics P2 question-level review — 7 December 2026

- Completed all three M/J/24 Physics P2 variants: 9702/21 (7 questions), /22 (7), /23 (6) = **20/20 questions**.
- Corrected /21 Q1 and Q3; /22 Q3 and Q4; /23 Q3 and Q5. Rechecked F/M/24 /22 Q1 and restored chapter 7 alongside chapters 1 and 5 for light-wave intensity, SI units and power/efficiency.
- Added exact ordered chapter-array regression assertions for all 20 M/J questions, complete numbering, chapter-level mapping and exact direct QP sources.
- Full mapping and Cambridge QP/MS pairs: `question-vault/2024-question-level-verification.md`.
- 2024 question-level status: F/M 5/5 components (68 references), M/J Physics P2 3/17 components (20 questions). Remaining M/J Maths P1/P4 and Physics P1/P3 plus all O/N components are pending. External inventory remains 39 components / 475 references.


## M/J 2024 Physics P1 question-level review — 7 December 2026

- Completed all three M/J/24 Physics P1 variants: 9702/11,/12,/13 = **120/120 MCQs**.
- Corrected /12 Q10 to chapters 3+5 (inelastic collision followed by gravitational potential-energy gain); /13 Q3 to chapters 1+6 (uncertainty in Young modulus); /13 Q26 to chapter 7 (microwave polarisation).
- Added exact ordered chapter-array assertions for all 120 MCQs, complete numbering, chapter-level mapping and exact direct QP sources.
- Full ordered mappings and Cambridge QP/MS pairs: `question-vault/2024-question-level-verification.md`.
- 2024 question-level status: F/M 5/5 components (68 references), M/J Physics P1 3/17 (120 MCQs), Physics P2 3/17 (20 structured questions). Other M/J Maths/P3 and all O/N components remain. External inventory remains 39 components / 475 references.


## M/J 2024 Maths P1/P4 and Physics P3 closure — 7 December 2026

- Completed all three M/J/24 Maths P1 variants (32 questions) and all three Mechanics P4 variants (21 questions); exact ordered topic assertions cover every question.
- Corrected six Mechanics P4 topic mappings: /41 Q5 and Q7; /42 Q7; /43 Q5,Q6,Q7. Full rationale and final topic arrays are in `question-vault/2024-question-level-verification.md`.
- Completed all five M/J/24 Physics P3 variants (/31,/32,/33,/34,/35), covering 10 practical tasks. Confirmed shared Q1 graph-analysis and Q2 uncertainty/conclusion/evaluation skill sets against the QP/MS pairs; added exact assertions for both tasks in every variant.
- 2024 M/J question-level review is now **17/17 components and 203/203 references**. F/M remains 5/5 components and 68 references. Combined 2024 progress is **22/39 components and 271/475 references**. O/N/24 remains pending.
- Full report, mappings, rationale and all Cambridge QP/MS pairs: `question-vault/2024-question-level-verification.md`.


## O/N 2024 Physics P2 question-level review — 7 December 2026

- Completed all three O/N/24 Physics P2 variants: 9702/21 (7 questions), /22 (6), /23 (7) = **20/20 questions**.
- Corrected /21 Q3 to chapters 5+9, Q6 to 7+8, Q7 to 9+10; corrected /22 Q2 to 2+3+5 and Q6 to 3+5+11. /23 classifications were checked and retained.
- Added exact ordered chapter-array assertions for all 20 questions, complete numbering, chapter-level mapping and exact direct QP sources.
- Full mapping and Cambridge QP/MS pairs: `question-vault/2024-question-level-verification.md`.
- 2024 question-level progress: F/M 5/5 components (68 references), M/J 17/17 (203 references), O/N Physics P2 3/17 (20 questions). Combined **25/39 components and 291/475 references**. Remaining O/N Maths P1/P4 and Physics P1/P3 are pending.


## O/N 2024 Physics P1 /11 question-level review — 7 December 2026

- Reviewed all 40 MCQs in 9702/11 against the Cambridge QP and matching published MS.
- Existing chapter assignments were checked and retained; no map change was warranted.
- Added exact ordered chapter-array assertions for all 40 questions, complete sequential numbering, chapter-level mapping and exact direct QP URL.
- Ordered Q1–Q40 chapter mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **26/39 components and 331/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P2 3/17 (20) and Physics P1 /11 1/17 (40). Remaining O/N Maths P1/P4, Physics P1 /12,/13 and Physics P3 are pending.


## O/N 2024 Physics P1 /12 question-level review — 7 December 2026

- Reviewed all 40 MCQs in 9702/12 against the Cambridge QP and matching published MS.
- Expanded Q7 and Q10 to chapters 3+5 because each tests momentum conservation alongside kinetic-energy change/loss in an inelastic collision.
- Added exact ordered chapter-array assertions for all 40 questions, complete sequential numbering, chapter-level mapping and exact direct QP URL.
- Ordered Q1–Q40 chapter mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **27/39 components and 371/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P2 3/17 (20), Physics P1 /11 1/3 (40) and Physics P1 /12 1/3 (40). Remaining O/N Maths P1/P4, Physics P1 /13 and Physics P3 are pending.


## O/N 2024 Physics P1 /13 question-level review — 7 December 2026

- Reviewed all 40 MCQs in 9702/13 against the Cambridge QP and matching published MS.
- Refined Q7 to chapters 2+3 (motion with air resistance), Q11 to 3+5 (momentum and kinetic energy), Q12 to 3 (resultant force/drag), Q20 to 2+3+5 (deriving kinetic energy), and Q34 to chapter 10 (resistor power/p.d.).
- Added exact ordered chapter-array assertions for all 40 questions, complete sequential numbering, chapter-level mapping and exact direct QP URL.
- Ordered Q1–Q40 chapter mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- All O/N 2024 Physics P1 variants are now complete: **120/120 MCQs**. 2024 progress is **28/39 components and 411/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P2 3/17 (20) and Physics P1 3/17 (120). Remaining O/N Maths P1/P4 and Physics P3 are pending.


## O/N 2024 Maths P1 /11 question-level review — 7 December 2026

- Reviewed all 11 questions in 9709/11 against the Cambridge QP and matching published MS.
- Existing topic assignments were checked and retained; no correction was justified.
- Added exact ordered topic-array assertions for all 11 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q11 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **29/39 components and 422/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140) and Maths P1 /11 one component (11). Remaining O/N Maths P1 /12,/13, P4 /41,/42,/43 and Physics P3 are pending.


## O/N 2024 Maths P1 /12 question-level review — 7 December 2026

- Reviewed all 10 questions in 9709/12 against the Cambridge QP and matching published MS.
- Corrected Q1 to topic 1.5 only because it uses the supplied sine graph without differentiation; expanded Q10 to topics 1.7+1.8 because it requires differentiation for the normal and integration to recover the function.
- Added exact ordered topic-array assertions for all 10 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q10 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **30/39 components and 432/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140) and Maths P1 /11,/12 two components (21). Remaining O/N Maths P1 /13, P4 /41,/42,/43 and Physics P3 are pending.


## O/N 2024 Maths P1 /13 question-level review — 7 December 2026

- Reviewed all 11 questions in 9709/13 against the Cambridge QP and matching published MS.
- Expanded Q8 to topics 1.1+1.2 (quadratics and inverse/composite functions) and Q9 to topics 1.1+1.2+1.8 (quadratic factorisation, curve intersections and integration).
- Added exact ordered topic-array assertions for all 11 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q11 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- All O/N 2024 Maths P1 variants are now complete: **32/32 questions**. 2024 progress is **31/39 components and 443/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140) and Maths P1 three components (32). Remaining O/N Maths P4 /41,/42,/43 and Physics P3 are pending.
## O/N 2024 Maths P4 /41 question-level review — 7 December 2026

- Reviewed all 8 questions in 9709/41 against the Cambridge QP and matching published MS.
- Corrected Q1 to topic 4.3 (Newton's second law); refined Q5 to topics 4.2+4.4 (kinematics and momentum); corrected Q7 to topics 4.3+4.5 (Newton's laws and power).
- Added exact ordered topic-array assertions for all 8 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q8 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **31/39 components and 440/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140), Maths P1 /11,/12 two components (21) and Maths P4 /41 one component (8). Remaining O/N Maths P1 /13, P4 /42,/43 and Physics P3 are pending.


## O/N 2024 Maths P4 /42 question-level review — 7 December 2026

- Reviewed all 7 questions in 9709/42 against the Cambridge QP and matching published MS.
- Corrected Q3 to topics 4.1+4.3+4.5 (force resolution, Newton's second law and power), Q5 to 4.2+4.4 (kinematics and momentum), and Q7 to 4.1+4.3 (friction and Newton's second law).
- Added exact ordered topic-array assertions for all 7 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q7 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- 2024 progress is now **32/39 components and 447/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140), Maths P1 /11,/12 two components (21) and Maths P4 /41,/42 two components (15). Remaining O/N Maths P1 /13, P4 /43 and Physics P3 are pending.


## O/N 2024 Maths P4 /43 question-level review — 7 December 2026

- Reviewed all 7 questions in 9709/43 against the Cambridge QP and matching published MS.
- Corrected Q3 to topics 4.1+4.3+4.5, Q4 to 4.4+4.5, Q5 to 4.1+4.3, and Q7 to 4.2+4.3.
- Added exact ordered topic-array assertions for all 7 questions, complete sequential numbering, topic-level mapping and exact direct QP URL.
- Ordered Q1–Q7 topic mapping and official QP/MS source pair are recorded in `question-vault/2024-question-level-verification.md`.
- All O/N 2024 Maths P4 variants are now complete: **22/22 questions**. 2024 progress is **33/39 components and 454/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N Physics P1/P2 six components (140), Maths P1 /11,/12 two components (21) and Maths P4 /41,/42,/43 three components (22). Remaining O/N Maths P1 /13 and Physics P3 are pending.


## Reconciled 2024 checkpoint — after PR #130 — 7 December 2026

- Combined 2024 question-level progress: **34/39 components and 465/475 references**.
- O/N 2024: **12/17 components and 194/204 references**. Physics P1/P2 and Maths P1/P4 are complete across all their in-scope variants.
- Remaining 2024 question-level scope: Physics P3 variants /31,/33,/34,/35,/36 (5 components, 10 question/task references).
- PR #130 merged the Maths P1 /13 question review; the P4 /41,/42,/43 audit and exact assertions are being carried forward separately.
## O/N 2024 Physics P3 question-level closure — 7 December 2026

- Reviewed Q1 and Q2 in all five released O/N 2024 Physics P3 components (/31,/33,/34,/35,/36) against their Cambridge QPs and matching published MS.
- Confirmed the common skill structure: Q1 covers apparatus/measurement, data table/recording, graph plotting and graph interpretation; Q2 covers apparatus/measurement, recording/calculated values, conclusions, uncertainty, limitations and improvements.
- Existing practical-skill topic arrays were retained; no topical-map correction was required.
- Added exact regression assertions for both questions in all five variants, complete numbering, topic-level mapping and exact direct QP source URLs.
- The 2024 requested AS Maths/Physics question-level inventory is now **39/39 components and 475/475 references**: F/M 5/5 (68), M/J 17/17 (203), O/N 17/17 (204). The 2024 scope is closed.


## 2025 question-level audit started — 7 December 2026

- Created `question-vault/2025-question-level-verification.md` to track question-by-question classification separately from external inventory and endpoint reconciliation.
- Reviewed F/M 2025 Maths P1 /12 (9709/12) all 11 questions against its Cambridge QP and matching published MS.
- Existing topic assignments were checked and retained; exact ordered topic-array assertions now cover all 11 questions, sequential numbering, topic-level mapping and direct QP URL.
- 2025 progress: **1/51 components and 11/609 references**; F/M 1/5 components and 11/67 references. Remaining F/M components are Maths P4 /42, Physics P1 /12, Physics P2 /22 and Physics P3 /33.


## F/M 2025 Maths P4 /42 question-level review — 8 December 2026

- Reviewed all seven questions in 9709/42/F/M/25 against the Cambridge QP and matching published MS.
- Corrected Q4 to topics 4.2+4.3 (kinematics and Newton's laws); Q5 to 4.2+4.4 (kinematics and momentum); Q6 to 4.1+4.2+4.3 (forces/friction, kinematics and Newton's laws).
- Q1 (4.1), Q2 (4.2), Q3 (4.5) and Q7 (4.2) were checked and retained.
- Added exact ordered assertions for all seven question topic arrays, sequential numbering, topic-level classification and exact direct QP URL.
- Full QP/MS links and question-by-question rationale: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **2/51 components and 18/609 references**. F/M: **2/5 components and 18/67 references**. Remaining F/M components: Physics P1 /12, Physics P2 /22 and Physics P3 /33.


## F/M 2025 Physics P1 /12 question-level review — 8 December 2026

- Reviewed all 40 MCQs in 9702/12/F/M/25 against the Cambridge QP and matching published MS; checked chapter assignments against the official 2025–2027 9702 syllabus.
- Corrected Q1 from chapter 1 to chapter 5 (work is scalar); expanded Q18 to chapters 2+5 (projectile motion and kinetic energy); expanded Q38 to chapters 3+11 (momentum conservation in a particle-physics context).
- Retained Q26 in chapter 7 because polarisation/Malus's law is syllabus topic 7.5; Q27–Q29 remain chapter 8.
- Added exact ordered chapter-array assertions for all 40 questions, complete sequential numbering, chapter-level classification and direct QP source.
- Full question-by-question mapping and QP/MS/syllabus links: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **3/51 components and 58/609 references**. F/M: **3/5 components and 58/67 references**. Remaining F/M components: Physics P2 /22 and Physics P3 /33.


## F/M 2025 Physics P2 /22 question-level review — 8 December 2026

- Reviewed all seven structured questions in 9702/22/F/M/25 against the Cambridge QP and matching published MS.
- Corrected Q4 to chapters 7+8 (wave equation/wavelength and stationary-wave superposition); corrected Q7 to chapters 3+11 (momentum conservation and particle physics).
- Q1 (1+4), Q2 (4), Q3 (2+3+5), Q5 (7) and Q6 (9) were checked and retained.
- Added exact ordered chapter-array assertions for all seven questions, complete numbering, chapter-level classification and exact direct QP source.
- Full question-by-question mapping and QP/MS/syllabus links: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **4/51 components and 65/609 references**. F/M: **4/5 components and 65/67 references**. Only F/M Physics P3 /33 (two practical tasks) remains.


## F/M 2025 Physics P3 /33 closure — 8 December 2026

- Reviewed both practical tasks in 9702/33/F/M/25 against the Cambridge QP and matching published MS.
- Retained the existing skill arrays after review. Q1 covers apparatus, repeated measurements, table, graph plotting and gradient/intercept analysis; Q2 covers apparatus, measurement, calculated data, uncertainty, conclusion, limitations and improvements.
- Added exact ordered practical-skill assertions for both tasks, complete Q1/Q2 numbering, skill-level classification and exact direct QP source.
- Full question-by-question skill coverage and QP/MS links: `question-vault/2025-question-level-verification.md`.
- F/M 2025 is now **5/5 components and 67/67 references**. Overall 2025 progress is **5/51 components and 67/609 references**. The F/M session is closed; next batch is M/J 2025.


## M/J 2025 Maths P1 /11 review — 8 December 2026

- Reviewed all 10 questions in 9709/11/M/J/25 against the Cambridge QP and matching published MS.
- Checked and retained all current topic assignments: Q1 1.5; Q2 1.7+1.8; Q3 1.6; Q4 1.8; Q5 1.6; Q6 1.1+1.3; Q7 1.7; Q8 1.3; Q9 1.4; Q10 1.2.
- Added exact ordered topic-array assertions for all 10 questions, sequential numbering, topic-level classification and exact direct QP source.
- Full question-by-question mapping and QP/MS links: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **6/51 components and 78/609 references**. F/M remains 5/5 components and 67/67 references. M/J is 1/17 components and 11 references.


## M/J 2025 Maths P1 /12 and /13 review — 8 December 2026

- Reviewed all 11 questions in 9709/12/M/J/25 and all 11 in 9709/13/M/J/25 against their Cambridge QPs and published MS.
- Corrected /12 Q2 to 1.1+1.3 (quadratics and curve/line coordinate geometry).
- Corrected /13 Q7 to 1.7+1.8 (differentiate to determine decreasing intervals; integrate to recover the curve) and Q10 to 1.2+1.7 (transformations plus stationary-point calculus).
- Retained the other assignments after review. /12 Q6 remains 1.8 based on the printed integration/area question; the published MS notes that all candidates received full marks due to a series-specific issue and the MS was not used by examiners.
- Added exact ordered topic-array assertions for all 22 questions, sequential numbering, topic-level classification and exact direct QP sources.
- Full question-by-question mappings and source pairs: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **8/51 components and 99/609 references**. F/M is 5/5 and 67/67; M/J is 3/17 and 32 references.


## M/J 2025 Maths P4 /41,/42,/43 closure — 8 December 2026

- Reviewed all 21 Mechanics questions across 9709/41,/42,/43 against Cambridge QPs and matching published MS.
- Corrected /41 Q1,Q4,Q5,Q6; /42 Q2,Q5; /43 Q1,Q2,Q5,Q6. The main corrections distinguish Newton's laws (4.3) from momentum (4.4); /43 Q6 also adds force resolution (4.1).
- Retained other assignments after review: /41 Q2,Q3,Q7; /42 Q1,Q3,Q4,Q6,Q7; /43 Q3,Q4,Q7.
- Added exact ordered topic-array assertions for all 21 questions, complete numbering, topic-level classification and exact direct QP sources.
- Cambridge's /42 published MS notes that all candidates received full marks for Q4 and Q5 due to a series-specific issue and the MS was not used by examiners; the map follows the printed task requirements.
- Full question-by-question mapping and QP/MS links: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **11/51 components and 120/609 references**. F/M is 5/5 and 67/67; M/J is 6/17 and 53 references.


## M/J 2025 Physics P1 /11,/12,/13 closure — 8 December 2026

- Reviewed all 120 MCQs across 9702/11,/12,/13 against the Cambridge QPs and published MS.
- Corrections: /11 Q19 adds chapter 3 alongside chapter 5; /12 Q3 adds 1 alongside 4, Q7 adds 2 alongside 3, Q10 and Q13 add 5 alongside 3, Q24 adds 7 alongside 8; /13 Q11 adds 11 alongside 3.
- Checked and retained all other assignments, including /13 Q19 in chapter 5 for kinetic energy.
- Added exact ordered chapter-array assertions for all 120 questions, sequential numbering, chapter-level classification and exact direct QP sources.
- Full final chapter sequences and QP/MS links: `question-vault/2025-question-level-verification.md`.
- 2025 progress: **14/51 components and 240/609 references**. F/M remains 5/5 and 67/67; M/J is 9/17 and 173 references.


## M/J 2025 Physics P2/P3 closure — 8 December 2026

- Reviewed all 22 structured questions across 9702/21,/22,/23 against Cambridge QPs and published MS; retained existing chapter assignments and added exact ordered regression assertions.
- Reviewed all 10 practical tasks across 9702/31–/35 against Cambridge QPs and published MS.
- Corrected 9702/33 Q2 by adding practical skill 3.4: the printed question explicitly asks candidates to identify limitations/uncertainties and propose improvements. Other P3 skill arrays were checked and retained.
- Added exact ordered P2 chapter-array assertions for all 22 questions and P3 skill-array assertions for both tasks in each of five variants, including sequential numbering, mapping level and exact direct QP source.
- Full mapping rationale and all QP/MS links: `question-vault/2025-question-level-verification.md`.
- M/J 2025 is now **17/17 components and 205/205 references**. Overall 2025 progress is **22/51 components and 272/609 references**. Next session: O/N 2025.


## Regression follow-up — F/M 2025 Physics P3 /33 Q2

A post-merge regression run exposed that the F/M /33 Q2 skill array still omitted 3.4, even though the question explicitly asks for limitations/uncertainties and improvements. Reopened the exact QP/MS pair: Q2(f)(i) asks for four sources of uncertainty or limitations and Q2(f)(ii) asks for four improvements. The map now includes `9702-p3-3.4` alongside the existing measurement, data-processing, conclusion and uncertainty skills. The existing exact-array regression assertion is retained and should now pass. This is a mapping correction only; the component/reference totals are unchanged.


## O/N 2024 Mechanics P4 mapping-code correction — 8 December 2026

- Reopened the exact 9709/41,/42,/43 October/November 2024 question papers and matching published mark schemes.
- Corrected the syllabus code alignment: 4.3 is Momentum; 4.4 is Newton's laws. Earlier P4 audit notes had interchanged these codes in several question assignments.
- Final corrected arrays: /41 Q1 4.4, Q5 4.2+4.3, Q7 4.4+4.5; /42 Q3 4.1+4.4+4.5, Q5 4.2+4.3, Q7 4.1+4.2+4.4; /43 Q3 4.1+4.4+4.5, Q4 4.3+4.5, Q5 4.1+4.4, Q7 4.2+4.4.
- Added exact ordered regression assertions for all 22 questions and corrected the detailed 2024 verification report and audit notes.
- Mapping-only correction; 2024 totals remain **39/39 components and 475/475 references**. PR for this correction is audit/2024-on-maths-p4-review; CI must pass before merge.


## M/J 2025 Physics P1 /13 regression fixture correction — 8 December 2026

- Reopened the exact 9702/13/M/J/25 QP and matching published MS after the regression suite exposed a stale expected array.
- Confirmed Q27 = chapter 7 (electromagnetic spectrum), Q31 = chapter 8 (interference), and Q34 = chapter 9 (wire resistivity).
- The topical map already held those assignments; updated the older test expectation and corrected the printed sequence in the 2025 verification report. This was a test/documentation correction, not a mapping change.
- The same CI run had already validated the other Workload Manager, calculator and past-paper catalogue tests; the topical map assertion was the failing check.


## M/J 2025 Physics P3 /33 Q2 regression fixture correction — 8 December 2026

- Reopened 9702/33/M/J/25 QP and published MS after CI exposed an outdated expected skill array.
- Q2 uses 1.4 as well as 3.4: candidates measure and repeat observations, calculate two k values, then assess whether the proposed relationship is supported using the stated 15% uncertainty; they also identify limitations and improvements.
- The topical map already included 1.4 and 3.4. Updated the exact regression expectation and the 2025 verification report; no map change or inventory-total change.


## M/J 2025 Physics P3 /35 Q2 regression fixture correction — 8 December 2026

- Reopened the exact 9702/35/M/J/25 QP and published MS after CI exposed the old expected array.
- Q2 includes 1.4 (estimate uncertainty in y and assess whether two k values agree within the stated 20% uncertainty) and 3.4 (identify limitations and improvements).
- The topical map already contained both skills; corrected the exact regression expectation and updated the 2025 report so all five M/J P3 variants now list the same Q2 skill set. No mapping or inventory totals changed.


## M/J 2025 full-variant inventory reconciliation and closure — 8 December 2026

- Reconciled the 2025 question-level report against the complete official component inventory. The earlier 17-component M/J checkpoint omitted six additional variants.
- Completed 9709/15 P1 (10 questions) and 9709/45 P4 (7 questions); exact topic arrays checked and asserted.
- Completed 9702/14 P1 (40 MCQs); corrected Q24 to chapter 8 (polarisation/superposition) and confirmed Q32 resistivity is chapter 9.
- Completed 9702/24 P2 (7 structured questions); all chapter assignments retained.
- Completed 9702/37 and /38 P3 (four practical tasks); added skill 3.4 to /37 Q2 because the question explicitly requests limitations and improvements.
- Added exact ordered assertions for all 68 additional references, including sequential question/task numbering, mapping level and direct QP source.
- 2025 M/J is now **23/23 components and 273/273 references**. F/M remains 5/5 components and 67 references. Combined 2025 question-level progress is **28/51 components and 340/609 references**; O/N remains pending.
- Detailed QP/MS links and final mappings: `question-vault/2025-question-level-verification.md`.


## O/N 2025 Maths P1 — completed 8 December 2026

- Reviewed all four O/N/25 Maths P1 variants: 9709/11 (11), /12 (10), /13 (11), /15 (11) = **43/43 questions**.
- Corrected 9709/11 Q11 to include integration 1.8 alongside differentiation 1.7; the question gives the derivative and requires the curve equation through a point, and the MS integrates the derivative.
- Added exact ordered topic-array regression assertions for all 43 questions, sequential numbering, topic-level mapping and direct QP source.
- Cambridge QP/MS links and final arrays: `question-vault/2025-question-level-verification.md`.
- 2025 progress: F/M 5/5 (67 references), M/J 23/23 (273 references), O/N Maths P1 4/23 (43 references). Combined **32/51 components and 383/609 references**. Remaining O/N Maths P4 and Physics P1/P2/P3 are pending.


## Regression follow-up — M/J 2024 Maths P1 /11 Q11 — 8 December 2026

- Reopened the exact 9709/11/M/J/24 QP and published MS after the topical-map suite exposed a stale expected array.
- The map already tagged Q11 with differentiation 1.7 and integration 1.8. The MS explicitly permits a correct integral as an alternative for the area calculation in part (b).
- Updated the exact regression expectation from 1.7 to 1.7+1.8. No map change and no component/reference total change.


## O/N 2025 Maths P4 — completed 8 December 2026

- Reviewed all four O/N/25 Mechanics variants: 9709/41 (8), /42 (7), /43 (7), /45 (6) = **28/28 questions**.
- Corrected 9709/42 Q3 to include kinematics 4.2 alongside the recognized Newton's-law alternative and work-energy/power.
- Expanded 9709/42 Q5 to include force resolution 4.1, kinematics 4.2, Newton's laws 4.4 and the accepted work-energy alternative 4.5.
- Added exact ordered topic-array assertions for all 28 questions, complete sequential numbering, topic-level mapping and direct QP source.
- Cambridge QP/MS links and final arrays: `question-vault/2025-question-level-verification.md`.
- 2025 progress: F/M 5/5 (67 references), M/J 23/23 (273 references), O/N Maths P1 4/23 (43 references), O/N Maths P4 4/23 (28 references). Combined **36/51 components and 411/609 references**. O/N Physics P1/P2/P3 remain pending.


## O/N 2025 Physics P1 question-level review — 8 December 2026

- Completed all four O/N/25 Physics P1 variants: 9702/11,/12,/13,/14, 40 questions each = **160/160 MCQs**.
- Added exact ordered chapter-array assertions for all four variants, sequential question numbering, chapter-level mapping and exact direct QP sources.
- /11 and /13 share the same ordered chapter pattern. /12 and /14 were separately reviewed and retain their distinct assignments.
- Corrected the stale /12 Q34 regression expectation from chapter 9 to chapter 10: the question concerns energy transferred by an e.m.f. to charge, which is D.C. circuits. The map already contained chapter 10; no map correction was required.
- Full ordered arrays and Cambridge QP/MS pairs: `question-vault/2025-question-level-verification.md`.
- O/N 2025 question-level progress: Maths P1 4/4 (43), Maths P4 4/4 (28), Physics P1 4/4 (160) = **12/23 components and 231 references**. Physics P2/P3 remain pending.
- Combined 2025 progress: F/M 5/5 (67), M/J 23/23 (273), O/N 12/23 (231) = **40/51 components and 571/609 references**.


## O/N 2025 Physics P2 question-level review — 8 December 2026

- Completed all four O/N/25 Physics P2 variants: 9702/21,/22,/23,/24, six structured questions each = **24/24 questions**.
- Added exact ordered chapter-array assertions for all four variants, sequential numbering, chapter-level mapping and exact direct QP sources.
- Reviewed the QP/MS pairs. Existing assignments were retained; no chapter-map corrections were needed.
- Full ordered arrays and Cambridge QP/MS pairs: `question-vault/2025-question-level-verification.md`.
- O/N 2025 question-level progress: Maths P1 4/4 (43), Maths P4 4/4 (28), Physics P1 4/4 (160), Physics P2 4/4 (24) = **16/23 components and 255 references**. Physics P3 remains pending.
- Combined 2025 progress: F/M 5/5 (67), M/J 23/23 (273), O/N 16/23 (255) = **44/51 components and 595/609 references**.


## O/N 2025 Physics P3 question-level review — 8 December 2026

- Completed all seven available O/N/25 Physics P3 variants: 9702/31,/33,/34,/35,/36,/37,/38, two tasks each = **14/14 practical tasks**.
- Added exact ordered skill-array regression assertions for Q1 and Q2 across all seven components, including complete task numbering, topic-level mapping and exact direct QP sources.
- Corrected two real omissions: added evaluation skill `3.4` to /33 Q2 and /34 Q2. Both published mark schemes explicitly assess limitations and improvements in Q2(g). Updated the old tests that had incorrectly excluded this skill.
- The other five variants already included `3.4` for Q2; all Q1 mappings were retained.
- Full skill arrays and Cambridge QP/MS pairs: `question-vault/2025-question-level-verification.md`.
- O/N 2025 is now **23/23 components and 269 references**. Combined 2025 question-level progress: F/M 5/5 (67), M/J 23/23 (273), O/N 23/23 (269) = **51/51 components and 609/609 references**.


## F/M 2026 AS question-level review — 8 December 2026

- Completed all five released F/M/26 AS components: 9709/12 P1 (11 questions), 9709/42 P4 (7), 9702/12 P1 (40 MCQs), 9702/22 P2 (7 structured questions), 9702/33 P3 (2 practical tasks) = **67/67 references**.
- Corrected Maths P1 /12 Q3 (add Functions 1.2), Q7 (replace Differentiation 1.7 with Functions 1.2), Q11 (add Coordinate geometry 1.3).
- Corrected Maths P4 /42 Q6 to include Kinematics 4.2, Momentum 4.3 and Work/Energy 4.5.
- Corrected Physics P1 /12 Q27 to Superposition chapter 8 and Q37 to D.C. circuits chapter 10.
- Corrected Physics P2 /22 Q4 to chapters 2+4+6 (falling motion, forces/moments and deformation of solids).
- Physics P3 /33 Q1/Q2 skill mappings checked and retained.
- Exact ordered regression assertions now cover all five components, sequential question/task numbering, mapping levels and exact direct QP sources.
- Full arrays, rationale and Cambridge QP/MS pairs: `question-vault/2026-question-level-verification.md`.
- 2026 inventory status: F/M 5/5 (67 references) reviewed; M/J 23 components / 268 references pending question-level review; O/N pending release. Overall inventory: 28 components / 335 references.


## M/J 2026 AS Maths question-level review — 8 December 2026

- Completed all four M/J/26 Maths P1 variants (/11,/12,/13,/15) and all four Mechanics P4 variants (/41,/42,/43,/45): **8/8 components and 71/71 questions**.
- Added exact ordered topic-array regression assertions for every question, complete sequential numbering, topic-level mapping and exact direct QP sources.
- Corrected P1 cross-topic coverage: /11 Q9 quadratics+functions and Q10 differentiation+integration; /12 Q5/Q9 differentiation+integration and Q10 quadratics+functions; /13 Q6 functions+differentiation; /15 Q4 functions+differentiation, Q6 coordinate geometry, Q8 circular measure+trigonometry, Q9 functions+differentiation, Q11 coordinate geometry+circular measure.
- P4 mappings were reviewed and retained. Notably /43 Q7 covers Newton's laws and momentum in separate parts; /45 Q6 legitimately spans all five Mechanics topics.
- Full arrays and Cambridge QP/MS pairs: `question-vault/2026-question-level-verification.md`.
- 2026 progress: F/M 5/5 (67 refs) plus M/J Maths 8/8 (71 refs) = **13/28 components and 138/335 references**. Remaining M/J Physics 15 components / 197 references; O/N pending release.


## M/J 2026 AS Physics P1/P2 question-level review — 8 December 2026

- Completed all four M/J/26 Physics P1 variants (/11,/12,/13,/14) and all four P2 variants (/21,/22,/23,/24): **8/8 components and 183/183 questions**.
- Added exact ordered chapter-array regression assertions for all 160 P1 MCQs and 23 P2 structured questions, including complete numbering, chapter-level mapping and exact direct QP sources.
- Corrected /13 P1 Q19 from chapter 6 to chapter 5 (engine fuel-energy input and wasted power).
- Added chapter 3 to /21 P2 Q1 alongside kinematics (force definition, changing rocket mass, acceleration and thrust).
- Added chapter 1 to /24 P2 Q1 alongside kinematics, dynamics and energy (scalar/vector classification plus motion/energy parts).
- /11 P1 Q33 retains its chapter 9+10 cross-tag for power in a resistor network; remaining P1/P2 mappings were checked and retained.
- Full ordered arrays and Cambridge QP/MS pairs: `question-vault/2026-question-level-verification.md`.
- Combined 2026 progress: F/M 5/5 (67 refs), M/J Maths 8/8 (71), M/J Physics P1/P2 8/8 (183) = **21/28 components and 321/335 references**. Remaining M/J Physics P3: seven variants / 14 practical tasks; O/N pending publication.


## M/J 2026 Physics P3 question-level review — 8 December 2026

- Completed all seven released M/J/26 Physics P3 variants: 9702/31,/32,/33,/34,/35,/37,/38 = **14/14 practical tasks**.
- Added exact ordered skill-array assertions for both tasks in all seven variants, checking task numbering, mapping level and exact direct QP source.
- Q1 across all variants covers setup, repeated measurement, assessment of data quality/range, tabulation, calculated values, graph construction and graph interpretation.
- Q2 in /31,/33,/34,/35,/37,/38 covers measurement, data recording/calculation, conclusions, uncertainty and evaluation. /32 Q2 is distinct: it also uses a results table, curved H-against-n graph and graph read-off, so its exact assertion includes table, graph and graph-interpretation skills.
- Full task contexts, ordered arrays and Cambridge QP/MS pairs: `question-vault/2026-question-level-verification.md`.
- 2026 released inventory is now **28/28 components and 335/335 references reviewed**: F/M 5/5 (67); M/J Maths 8/8 (71); M/J Physics P1/P2 8/8 (183); M/J Physics P3 7/7 (14). O/N 2026 remains pending publication.


## 2020–2026 question-level audit closeout — 8 December 2026

- **257/257 components** across 2020–2026 have received question-level review against the QP and matching MS.
- **3,119/3,119 mapped question/task references** are covered by the completed year-level audits: 2020 (276), 2021 (471), 2022 (473), 2023 (480), 2024 (475), 2025 (609), 2026 released F/M + M/J (335).
- Year-level closure: 2020 22/22; 2021 39/39; 2022 39/39; 2023 39/39; 2024 39/39; 2025 51/51; 2026 28/28.
- 2020 M/J was cancelled; 2026 O/N had not yet been released and is not represented by placeholders.
- The only remaining content note is 9702/12/F/M/20 Q14: its chapter-5 mapping is resolved, but the paper uses the A-Level-only learning outcome 6.2(b) in an AS component. This is documented as a syllabus-scope anomaly, not a mapping uncertainty.
- All exact question/task arrays, QP/MS source pairs, corrections and regression checks are recorded in the year-specific verification files and question-vault/2020-2026-as-component-matrix.md.


## Useful Tools live reference-count correction — 8 December 2026

- Found a stale hardcoded value on `useful-tools/index.html`: the Topical Past Paper Navigator card displayed **1,259 mapped question references** even though the current topical map contains **3,678 records** (latest successful topical-map regression output on the current map: Physics 2,296; Maths 823; Computer Science 559).
- Replaced the hardcoded number with a live count sourced from `StudyHubTopicalQuestionMap.records.length`. The landing page now loads the topical map and `useful-tools/landing.js`, which formats the actual count with locale separators. If the map fails to load, the page displays an explicit unavailable state rather than a misleading number.
- Added browser regression assertions that compare the rendered landing-page count against the loaded map's actual record count. The assertion is data-driven and will continue to pass as new audited references are added.
- Updated `.github/workflows/useful-tools-tests.yml` so changes to `useful-tools/index.html` and `useful-tools/landing.js` trigger the Useful Tools test workflow; added a JavaScript syntax check for the new script.
- Current expected count at the point of this change: **3,678 mapped question references**. Do not hardcode this value in future; it must always derive from the map.
- Also replaced the stale `971 paper files` label with a live `indexed paper components` count sourced from `StudyHubPaperCatalogue.length` (1,086 at this checkpoint). This uses the catalogue's exact unit and avoids describing component records as individual PDF files.
