# StudyHub — Project Progress Checkpoint

**Checkpoint:** 5 December 2026, 22:xx PKT  
**Repository:** `jalal2431/StudyHub`  
**Working branch:** `gpt/studyhub-topic-progress-checkpoint`  
**Base:** `main` at `4e120dd8032c090015797d90329f7e06c845fcdd`  
**Canonical website:** https://jalal2431.github.io/StudyHub/

## Current user direction

- Continue the existing StudyHub project; do not restart or redesign good areas unnecessarily.
- Every subject and paper should have its own coherent workspace.
- Expand progress tracking below the main chapter/section level so learners can tick individual syllabus topics/outcomes, not only whole chapters.
- Preserve the polished Maths/Physics visual language and the separate Computer Science Paper 1/Paper 2 entry.
- Keep durable checkpoints in the repository and verify tests before reporting completion.
- Do not modify Claude-owned Maths Chapter 4 work. Keep the ChatGPT + Claude workflow independent; Cursor is not part of the active workflow.
- GitHub Pages publishes from `main`; this branch is isolated and must not be merged or published without explicit owner approval.

## Tracker inventory discovered on main

The current repository already has syllabus-outcome tracking in all four subject workspaces. This is the baseline to extend, not replace:

| Workspace | Current tracked outcomes | Existing structure |
|---|---:|---|
| AS Mathematics P1 | 34 | Eight syllabus chapters; chapter cards and per-chapter checklists reuse the syllabus tracker states |
| AS Physics P1/P2 | 58 | Five AS syllabus topics; objective tracker, chapter checklist links, revision and worksheet mapping |
| AS Computer Science Paper 1 | 62 | Four Paper 1 chapters; dashboard progress and chapter-level objective checklists |
| AS Computer Science Paper 2 | 41 | Four Sections 9–12; dedicated Paper 2 tracker and revision queue |

Important: these are StudyHub's own learning-outcome IDs/paraphrases, not Cambridge-issued sub-objective numbering. Do not label them as official Cambridge numbering. Preserve the existing objective IDs because local/cloud progress depends on stable identifiers.

## Work performed in this continuation

### Grade calculator CI regression

The latest main commit `4e120dd8032c090015797d90329f7e06c845fcdd` added verified June 2026 full A Level routes. The main regression workflow run `47546232931` failed only in the grade-calculator maximum check:

- Existing test assumed every route for a subject must have the AS maximum (e.g. 125 for Mathematics).
- Newly added A Level Mathematics routes correctly total 250 weighted marks; the assertion was not route-aware.
- The other regression steps passed, including CS checks, Paper 2 navigation/workshop, storage/sync, and the 343-check Paper 1 audit.
- Grade calculator's dedicated workflow `47546232897` passed.

On this branch:
- Added a route-specific `maxWeightedMark` to each June 2026 A Level route based on its selected component maxima and weighting factors.
- Updated the regression assertion to compare against the route-specific maximum when present, falling back to the series AS maximum for existing AS routes.
- Changes are in commits `fd2965464d4336aab359e7bc7559e407cfba098b` and `081efee074035d3d45bd5cc534150abdb0d807fc`.
- No successful CI run for the branch changes has been observed yet. Do not claim the regression is fixed until a fresh workflow run passes.

## Immediate next tasks

1. Verify the route-specific maximum change with a fresh complete regression run. Check that all AS routes retain their previous maxima and all A Level routes use their own component sum.
2. Continue the topic-level progress UX audit across all four workspaces:
   - confirm every objective appears in its intended chapter/section checklist;
   - ensure each checkbox updates the same stable objective state as the global syllabus tracker;
   - verify progress percentages, chapter completion and revision queue counts agree;
   - identify any Cambridge subtopic that is not represented and add only evidence-based outcomes;
   - do not duplicate existing objectives or silently rename IDs.
3. Review the Mathematics P1 eight chapter cards against the 34 existing outcomes. Keep each chapter as a distinct area with its own topic checklist, not a single undifferentiated tracker.
4. Review Physics's five topic areas and 58 outcomes; keep practical and theory outcomes clearly distinguished where the syllabus does so.
5. Review Computer Science Paper 1's four chapters / 62 outcomes and Paper 2's four sections / 41 outcomes. Preserve separate P1/P2 workspaces and the Paper 2 pseudocode workshop.
6. Add automated tests for objective identity, checklist/global tracker synchronization, and progress aggregation where current tests do not cover them.
7. Update this file and `CHATGPT_HANDOVER.md` after each meaningful milestone. Keep the working branch separate until the owner approves integration.

## Explicitly not done

- No merge to `main`, Pages publication, Vercel deployment, Supabase mutation, migration, branch deletion or force update.
- No browser/mobile acceptance test was performed in this continuation.
- No live account sync test was performed.
- No claim that the latest grade calculator regression workflow has passed.
