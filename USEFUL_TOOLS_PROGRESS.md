# Useful Tools — project progress and handover

Repository: jalal2431/StudyHub  
Live site: https://jalal2431.github.io/StudyHub/  
Useful Tools: https://jalal2431.github.io/StudyHub/useful-tools/  
Primary branch: main  
Last updated: 5 December 2026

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


## Question-bank expansion handover — 6 December 2026

This section preserves the work state supplied in the previous session handover. The details below are recorded as reported progress; they must be checked against the branch contents and latest GitHub Actions runs before being treated as independently verified. Do not replace or delete the earlier Useful Tools history above.

### Reported completed work
- Cambridge question-paper research, syllabus-topic mapping, source checks, audit records, test expectations and progress checkpoints were updated throughout the session.
- 2025 Mathematics 9709 Paper 1 mapping pass was reported complete for the listed sessions and variants. The pre-existing February/March 9709/12 mapping was audited rather than duplicated; the accidental duplicate was removed. May/June Mechanics variants were reported mapped.
- Physics 9702 Paper 1 February/March 2025 variant 12 was reported mapped for all 40 questions, with its QP and MS checked.
- Physics 9702 Paper 2 was reported complete across the listed 2025 variants.
- Physics Paper 3 work reuses the existing practical-skills syllabus topic IDs. Evaluation and improvements belong in Paper 3; independent experiment planning is not a Paper 3 skill.
- Multiple batches of Physics topical mappings, tests, audits, inventories, coverage metrics, browser assertions and CI checkpoints were reported updated.
- The earlier checkpoint reported 776 question-map records (Physics 552, Mathematics 187, Computer Science 37). Treat these as a historical snapshot only; recalculate from the current branch before relying on them.

### Reported outstanding work / next sequence
1. Resume at October/November Mechanics mapping; audit existing entries before adding anything.
2. Continue remaining Physics mapping and validation after checking current branch state.
3. Continue Computer Science only after the Physics batch is reconciled.
4. Resolve the browser-test failure involving an assertion for unverified Paper 3 matches. Do not weaken the test merely to obtain a green run; correct either the mapping data or the assertion based on intended product behaviour.
5. Check the newest workflow run for the relevant commit. Earlier failed/cancelled runs may be stale and must not be reported as current without checking.

### Branch / review status as reported
- Working branch: `feature/topical-question-bank-expansion`.
- A prior handover reported progress commit `f76d10d` and draft PR #34. These identifiers and the PR state must be confirmed against GitHub before further writes, review, merge or deployment.
- No merge or deployment was authorized by the supplied handover. Keep the work unmerged until the user explicitly approves.
- The previously mentioned CI failure was a browser-test failure; the next session must inspect the latest run and its job logs rather than infer status from an older run.

### Mandatory batch protocol
For every completed batch: (1) audit existing records before adding; (2) update mapping data; (3) update focused tests and audit/coverage records; (4) run relevant tests; (5) inspect the latest CI run and logs; (6) update this file with exact changed files, counts recalculated from repository data, commit SHA and remaining failures; then begin the next batch. Never duplicate an existing paper/component mapping. If the connection is interrupted, resume from this ledger and the actual branch diff, not from chat narration.
