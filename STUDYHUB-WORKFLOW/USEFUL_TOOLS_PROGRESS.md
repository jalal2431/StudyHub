# StudyHub — Governing Development Plan & Live Progress

**Last updated:** 11 December 2026 (PKT)  
**Repository:** `jalal2431/StudyHub`  
**Production branch:** `main`  
**Production site:** https://jalal2431.github.io/StudyHub/  
**Current main code checkpoint:** `bae2c2e129e5cf7262d210989163c003e37b7908`

## 90. Current checkpoint — 11 December 2026, PR #227 merged; twelfth 2017 Maths component mapped on working branch

### PR #227 merged — 9709/13/O/N/17
- PR #227 added all eleven questions from 9709/13/O/N/17 and merged into `main` as `bae2c2e129e5cf7262d210989163c003e37b7908`.
- Full Useful Tools workflow **#48665652344** passed all required checks: data regressions, catalogue validation, syntax checks and all three browser acceptance suites.
- The browser suite verifies all 31 questions across O/N 2017 P1 /11, /12 and /13, including all three legacy-vector items and exact QP links.

### Completed source audit and working-branch mapping — 9709/41/O/N/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_41.pdf`. Cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, October/November 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_41.pdf`. Cover confirms 9709/41, October/November 2017, Published, maximum 50, seven printed pages. Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification: Q1 angled force, Newton's second law and displacement (4.2, 4.4); Q2 tractor power, uphill acceleration and constant speed (4.4, 4.5); Q3 work against resistance and work-energy (4.5); Q4 velocity-time graph and distance (4.2); Q5 piecewise velocity, acceleration and integration for distance (4.2); Q6 coplanar forces and equilibrium (4.1); Q7 connected particles on inclined planes, Newton's laws and limiting equilibrium with friction (4.1, 4.4).
- Added all seven question references, exact ordered Mechanics topic-array regression, continuous Q1–Q7 endpoint check and exact QP URL check. Browser acceptance checks all seven O/N 2017 P4 /41 questions and its exact direct QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p4-w17-41-v1`, based on merged main `bae2c2e129e5cf7262d210989163c003e37b7908`.
- Working totals: **4,729 references** (Physics **2,996**, Maths **1,174**, CS **559**). Main remains at 4,722 until this component merges.
- 2017 mapping: **12/39** (Maths **12/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/42/O/N/17**, Maths Paper 4 Mechanics, variant 2. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 89. Current checkpoint — 11 December 2026, PR #226 merged; eleventh 2017 Maths component mapped on working branch

### PR #226 merged — 9709/12/O/N/17
- PR #226 added all ten numbered questions from 9709/12/O/N/17 and merged into `main` as `4ea0461f3e1d116f4127260443d53005300e98f3`.
- Full Useful Tools workflow **#48664315792**, run attempt 2, passed all required checks. Attempt 1 was blocked by a temporary Microsoft Ubuntu package-repository 403 during Playwright dependency installation; rerunning the complete job succeeded.
- Q9 vector geometry remains explicitly marked legacy/off-syllabus. The paper endpoint is Q10(ii), not an eleventh question.

### Completed source audit and working-branch mapping — 9709/13/O/N/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_13.pdf`. Cover confirms Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_13.pdf`. Cover confirms 9709/13, October/November 2017, Published, maximum 75, 15 printed pages. Q1–Q11 marking entries were checked.
- Endpoint: **eleven numbered questions**, Q11(iii) is the final part; total 75 marks.
- Question classification: Q1 arithmetic progression sum (1.6); Q2 line/curve intersections and discriminant (1.1, 1.3); Q3 binomial expansion (1.6); Q4 increasing/decreasing function via differentiation (1.7); Q5 trigonometric identities/equations (1.5); Q6 inverse/composite functions (1.2); Q7 circular measure and sector areas (1.4); Q8 curve intersections and area by integration (1.1, 1.3, 1.8); Q9 three-dimensional vectors (legacy/off-syllabus); Q10 stationary points and integration of a derivative (1.7, 1.8); Q11 tangent parallel to a line and perpendicular distance (1.3, 1.7).
- Added all eleven question references, exact ordered topic-array regression, continuous Q1–Q11 endpoint check, exact QP URL check, and explicit legacy handling for Q9. Browser acceptance checks all 31 O/N 2017 P1 questions across /11, /12 and /13, all three legacy-vector questions and all three exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p1-w17-13-v1`, based on merged main `4ea0461f3e1d116f4127260443d53005300e98f3`.
- Working totals: **4,722 references** (Physics **2,996**, Maths **1,167**, CS **559**). Main remains at 4,711 until this component merges.
- 2017 mapping: **11/39** (Maths **11/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/41/O/N/17**, Maths Paper 4 Mechanics, variant 1. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 88. Current checkpoint — 11 December 2026, PR #225 merged; tenth 2017 Maths component mapped on working branch

### PR #225 merged — 9709/11/O/N/17
- PR #225 added all ten numbered questions from 9709/11/O/N/17 and merged into `main` as `0dc650fd58aa8fb243f9db9bcec2cbbee0814167`.
- Full Useful Tools workflow **#48663714356** passed all required checks: data regressions, catalogue validation, syntax checks and all three browser acceptance suites.
- Q8 three-dimensional vectors are explicitly marked legacy/off-syllabus. The paper endpoint is Q10(iii), not an eleventh question.

### Completed source audit and working-branch mapping — 9709/12/O/N/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_12.pdf`. Cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_12.pdf`. Cover confirms 9709/12, October/November 2017, Published, maximum 75, 15 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: **ten numbered questions**, Q10(ii) is the final part; total 75 marks.
- Question classification: Q1 binomial expansion (1.6); Q2 inverse functions and graph relationship (1.2); Q3 geometric progression growth and arithmetic progression sum (1.6); Q4 arc length and sector areas (1.4); Q5 trigonometric identity/equation (1.5); Q6 sine functions, range and composite function (1.2, 1.5); Q7 quadratic curve, midpoint and line/curve intersection conditions (1.1, 1.3); Q8 stationary points, second derivative and recovering a curve by integration (1.7, 1.8); Q9 vector geometry (legacy/off-syllabus); Q10 normal to a curve and integration for shaded area (1.7, 1.8).
- Added all ten question references, exact ordered topic-array regression, continuous Q1–Q10 endpoint check, exact QP URL check, and explicit legacy handling for Q9. Browser acceptance checks all 20 O/N 2017 P1 questions across /11 and /12, both legacy-vector questions, and both exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p1-w17-12-v1`, based on merged main `0dc650fd58aa8fb243f9db9bcec2cbbee0814167`.
- Working totals: **4,711 references** (Physics **2,996**, Maths **1,156**, CS **559**). Main remains at 4,701 until this component merges.
- 2017 mapping: **10/39** (Maths **10/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/13/O/N/17**, Maths Paper 1, variant 3. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 87. Current checkpoint — 11 December 2026, PR #224 merged; ninth 2017 Maths component mapped on working branch

### PR #224 merged — 9709/43/M/J/17
- PR #224 added all seven questions from 9709/43/M/J/17 and merged into `main` as `c78e68d626406988a95867c3b4e8dec8cbaf1a27`.
- Full Useful Tools workflow **#48662923104** passed all required checks: data regressions, catalogue validation, syntax checks and all three browser acceptance suites.
- The browser suite now checks all 20 questions across M/J 2017 P4 /41, /42 and /43, plus all three exact direct QP links.

### Completed source audit and working-branch mapping — 9709/11/O/N/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_qp_11.pdf`. Cover confirms Mathematics 9709/11, Paper 1 Pure Mathematics 1, October/November 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w17_ms_11.pdf`. Cover confirms 9709/11, October/November 2017, Published, maximum 75, 14 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: **ten numbered questions**, Q10(iii) is the final part; total 75 marks.
- Question classification: Q1 tangent/differentiation (1.7); Q2 increasing/decreasing functions via derivative sign (1.7); Q3 geometric progression and arithmetic progression sums (1.6); Q4 cone-volume optimisation and stationary maximum (1.7); Q5 circular measure and sector area (1.4); Q6 perpendicular bisector, line/curve intersections and distance (1.1, 1.3); Q7 sine graph and trigonometric identity/equation (1.5); Q8 three-dimensional vectors (legacy/off-syllabus); Q9 composite/inverse functions and domain (1.2); Q10 integration, area and volumes of revolution (1.8).
- Added all ten question references, exact ordered topic-array regression, continuous Q1–Q10 endpoint check, exact QP URL check, and explicit legacy handling for Q8. Browser acceptance checks all ten O/N 2017 P1 /11 questions, including the legacy-vector question and exact direct QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p1-w17-11-v1`, based on merged main `c78e68d626406988a95867c3b4e8dec8cbaf1a27`.
- Working totals: **4,701 references** (Physics **2,996**, Maths **1,146**, CS **559**). Main remains at 4,691 until this component merges.
- 2017 mapping: **9/39** (Maths **9/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/12/O/N/17**, Maths Paper 1, variant 2. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 86. Current checkpoint — 11 December 2026, PR #223 merged; eighth 2017 Maths component mapped on working branch

### PR #223 merged — 9709/42/M/J/17
- PR #223 added all six questions from 9709/42/M/J/17 and merged into `main` as `9ec4e64efd1b17d1f0f8988c1c10583c62d5d1f5`.
- Full Useful Tools workflow **#48662099252** passed all required checks: data regressions, catalogue validation, syntax checks and all three browser acceptance suites.
- The first browser run exposed an outdated /41-only count: the M/J 2017 P4 filter now includes both /41 and /42. Updated the test to expect all 13 questions and verify both paper links; the complete rerun passed.

### Completed source audit and working-branch mapping — 9709/43/M/J/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_43.pdf`. Cover confirms Mathematics 9709/43, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 12 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_43.pdf`. Cover confirms 9709/43, May/June 2017, Published, maximum 50, 12 printed pages. Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification: Q1 wheelbarrow work, resistance and speed (4.2, 4.4, 4.5); Q2 coplanar forces in equilibrium (4.1); Q3 train velocity-time graph and distance (4.2); Q4 variable-velocity kinematics, differentiation and integration (4.2); Q5 vertical projectile motion/collision (4.2); Q6 car power, resistance and acceleration (4.4, 4.5); Q7 connected particles, friction, equilibrium, Newton's laws, kinematics and work-energy (4.1, 4.2, 4.4, 4.5).
- Added all seven question references, exact ordered Mechanics topic-array regression, continuous Q1–Q7 endpoint check, exact QP URL check. Browser acceptance now checks all 20 M/J 2017 P4 questions across /41, /42 and /43 and all three exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p4-s17-43-v1`, based on merged main `9ec4e64efd1b17d1f0f8988c1c10583c62d5d1f5`.
- Working totals: **4,691 references** (Physics **2,996**, Maths **1,136**, CS **559**). Main remains at 4,684 until this component merges.
- 2017 mapping: **8/39** (Maths **8/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/11/O/N/17**, Maths Paper 1, variant 1. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 85. Current checkpoint — 11 December 2026, PR #222 merged; seventh 2017 Maths component mapped on working branch

### PR #222 merged — 9709/41/M/J/17
- PR #222 added all seven questions from 9709/41/M/J/17 and merged into `main` as `befc6827acb4dd5be269282ff95867bb2bf09bc5`.
- Full Useful Tools workflow **#48661302458** passed all required checks: data regressions, catalogue validation, syntax checks and all three browser acceptance suites.
- The initial browser run had a misplaced /41 test in the Physics sequence; moved it into the 2017 Maths P4 block and the complete rerun passed.

### Completed source audit and working-branch mapping — 9709/42/M/J/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_42.pdf`. Cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_42.pdf`. Cover confirms 9709/42, May/June 2017, Published, maximum 50, nine printed pages. Q1–Q6 marking entries were checked.
- Endpoint: **six numbered questions**, Q6(ii) is the final part; total 50 marks.
- Question classification: Q1 work done by tension/power (4.5); Q2 ring motion on rough/smooth wire, kinematics and energy (4.2, 4.5); Q3 relative motion and minimum separation (4.2); Q4 car power, Newton's second law and uphill motion (4.4, 4.5); Q5 force equilibrium and friction bounds (4.1); Q6 connected particles on smooth/rough surfaces, kinematics, Newton's laws, friction and work-energy alternative (4.1, 4.2, 4.4, 4.5).
- Added all six question references, exact ordered Mechanics topic-array regression, continuous Q1–Q6 endpoint check, exact QP URL check. Browser acceptance now checks all 13 M/J 2017 P4 questions across /41 and /42 and both exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p4-s17-42-v1`, based on merged main `befc6827acb4dd5be269282ff95867bb2bf09bc5`.
- Working totals: **4,684 references** (Physics **2,996**, Maths **1,129**, CS **559**). Main remains at 4,678 until this component merges.
- 2017 mapping: **7/39** (Maths **7/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/43/M/J/17**, Maths Paper 4 Mechanics, variant 3. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 84. Current checkpoint — 11 December 2026, PR #221 merged; sixth 2017 Maths component mapped on working branch

### PR #221 merged — 9709/13/M/J/17
- PR #221 added all eleven questions from 9709/13/M/J/17 and merged into `main` as `fa213b6756deab9488906f632fedab62b0c65f44`.
- Full Useful Tools workflow **#48660315948** (run attempt 1) passed all required checks: data regressions, catalogue validation, syntax checks and Workload Manager, Topical Navigator and Study Timer browser acceptance suites.
- The initial run #48660112072 caught a stale default Maths P1 browser total (682); updated it to **693** to include the eleven new /13 questions. The complete rerun passed.
- Q4 three-dimensional vectors remain explicitly marked legacy/off-syllabus. No question wording, diagrams or mark-scheme content is stored.

### Completed source audit and working-branch mapping — 9709/41/M/J/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_41.pdf`. Cover confirms Mathematics 9709/41, Paper 4 Mechanics 1, May/June 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_41.pdf`. Cover confirms 9709/41, May/June 2017, Published, maximum 50, 10 printed pages. The Q1–Q7 marking entries were checked.
- Endpoint: **seven numbered questions**, Q7(ii) is the final part; total 50 marks.
- Question classification: Q1 work-energy and resistance (4.5); Q2 friction/forces on an inclined plane, acceleration and stopping distance (4.1, 4.2, 4.4); Q3 coplanar forces and equilibrium (4.1); Q4 car motion, kinetic/potential energy, engine work and resistance (4.5); Q5 constant deceleration and distances (4.2); Q6 variable-velocity kinematics, differentiation and integration (4.2); Q7 connected particles on inclined planes, Newton's laws and limiting equilibrium (4.1, 4.4).
- Added all seven question references, exact ordered Mechanics topic-array regression, continuous Q1–Q7 endpoint check, exact QP URL check. Browser acceptance verifies all seven M/J 2017 P4 /41 questions and its exact direct QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p4-s17-41-v1`, based on merged main `fa213b6756deab9488906f632fedab62b0c65f44`.
- Working totals: **4,678 references** (Physics **2,996**, Maths **1,123**, CS **559**). Main remains at 4,671 until this component merges.
- 2017 mapping: **6/39** (Maths **6/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, catalogue validation, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/42/M/J/17**, Maths Paper 4 Mechanics, variant 2. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 83. Current checkpoint — 11 December 2026, PR #220 merged; fifth 2017 Maths component mapped on working branch

### Latest main checkpoint — PR #220 merged
- PR #220 added all ten questions from 9709/12/M/J/17 and merged into `main` as `6e391c70a867509419799c0ab7334a59b0d6b2c5`.
- The previous PR #219 and #220 both passed their complete Useful Tools validation workflows before merge.

### Completed source audit and working-branch mapping — 9709/13/M/J/17
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_13.pdf`. The cover identifies Mathematics 9709/13, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_13.pdf`. The cover identifies 9709/13, May/June 2017, Published, maximum 75, 14 printed pages. The Q1–Q11 marking entries were checked.
- Endpoint: **11 numbered questions**, Q11(iii) is the final part; 75 marks. The question paper and matching mark scheme were inspected via readable Dynamic Papers copies, with the exact direct Cambridge archive URLs retained in the map.
- Question classification: Q1 binomial expansion (1.6); Q2 geometric progression and sum to infinity (1.6); Q3 curve intersections solved using a quadratic substitution (1.1); Q4 three-dimensional vectors (legacy/off-syllabus); Q5 trigonometric identity/equation (1.5); Q6 tangent/normal and differentiation (1.7); Q7 radians, sectors and circular measure (1.4); Q8 straight-line geometry (1.3); Q9 completing the square and inverse functions/domain (1.1, 1.2); Q10 integration/area/volume of revolution and rate of change (1.7, 1.8); Q11 differentiation, arithmetic progression condition and recovering a curve from its gradient (1.6, 1.7, 1.8).
- Added all 11 question references, exact ordered topic-array regression, continuous Q1–Q11 endpoint check, exact QP URL check, and explicit legacy handling for Q4. Browser acceptance now checks all 31 questions across M/J P1 /11, /12 and /13, all three exact QP links, and all legacy-vector items.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch: `topical/2017-9709-p1-s17-13-v2`, based on main `6e391c70a867509419799c0ab7334a59b0d6b2c5`.
- Working totals: **4,671 references** (Physics **2,996**, Maths **1,116**, CS **559**). Main remains at 4,660 until this component merges.
- 2017 mapping: **5/39** (Maths **5/14**, Physics **0/25**); independent inventory verified 39/39.
- Full CI is triggered when PR is opened. Do not merge until all data regressions, syntax checks and all three browser acceptance suites pass.

### Resume point
- Next component: **9709/41/M/J/17**, Maths Paper 4 Mechanics, variant 1. Verify exact QP/MS identity and final question endpoint before mapping.
- Continue 2017 in the reconciled session/component order; then 2016 and 2015 source audit. Scope remains AS Maths P1/P4 and Physics P1/P2/P3 only.

## 82. Current checkpoint — 11 December 2026, PR #219 merged; fourth 2017 Maths component mapped

### PR #219 merged — 9709/11/M/J/17
- PR #219 added all ten questions from 9709/11/M/J/17 and merged as 80d9a93f99959f1d04d4652f9bfcc19625a389ac.
- Full Useful Tools workflow #48651203674 passed all 19 steps on final PR head 00515844568505ab806a5448874d163bfb6f8094, including data regressions, catalogue validation, syntax checks and all three browser suites.
- The first CI attempt exposed a stale browser aggregate: expected Maths P1 result count was corrected from 682 to 672; the rerun passed.
- Q2 three-dimensional vectors are explicitly marked legacy/off-syllabus. No question wording, diagrams or mark-scheme content is stored.

### Completed source audit and mapping — 9709/12/M/J/17
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_12.pdf. Cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_12.pdf. Cover confirms 9709/12, May/June 2017, Published, maximum 75, 11 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: ten numbered questions; Q10(iii) is the final part; total 75 marks.
- Topic assignments: Q1 binomial expansion (1.6); Q2 perpendicular bisector/coordinate geometry (1.3); Q3 trigonometry (1.5); Q4 circular measure (1.4); Q5 tangent/rate of change of gradient (1.7); Q6 volume of revolution (1.8); Q7 arithmetic/geometric progressions (1.6); Q8 three-dimensional vectors (legacy/off-syllabus); Q9 stationary point/second derivative and curve intersections (1.1, 1.7); Q10 tangent/inverse-tangent function, domain and graphs (1.2, 1.5).
- Added ten question references, exact topic-array assertions, sequential Q1–Q10 endpoint checks, explicit legacy handling for Q8 and browser acceptance for all ten result cards and exact QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and resume point
- Working branch: topical/2017-9709-p1-s17-12-v1, based on merged main 80d9a93f99959f1d04d4652f9bfcc19625a389ac.
- Working totals: **4,660 references** (Physics **2,996**, Maths **1,105**, CS **559**).
- 2017 mapping: **4/39** (Maths **4/14**, Physics **0/25**); independent inventory verified 39/39.
- Next component: **9709/13/M/J/17**, Maths Paper 1 variant 3. Verify exact QP/MS, identity, question count and final endpoint before mapping.
- Keep scope to Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; preserve exact variants and continue toward 2015.

## 81. Current checkpoint — 11 December 2026, PR #218 merged; third 2017 Maths component mapped

### PR #218 merged — 9709/42/F/M/17
- PR #218 added all six questions from 9709/42/F/M/17 and merged as 6418996ee8b7d4862e936f5efb276ae047bff162.
- Full Useful Tools workflow #48650062462 passed all 19 steps on final PR head 4e5e34d6d7bff96eb1eb78c441424eb2ca880899, including data regressions, catalogue validation, syntax checks and all three browser suites.
- The question-level map now includes the second 2017 F/M Maths component, with all six Mechanics questions classified and endpoint-tested.

### Completed source audit and mapping — 9709/11/M/J/17
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_qp_11.pdf. Cover confirms Mathematics 9709/11, Paper 1 Pure Mathematics 1, May/June 2017, 1 hour 45 minutes, 75 marks, 19 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s17_ms_11.pdf. Cover confirms 9709/11, May/June 2017, Published, maximum 75, 12 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: ten numbered questions; Q10(ii) is the final part; total 75 marks.
- Topic assignments: Q1 binomial expansion (1.6); Q2 three-dimensional vectors (legacy/off-syllabus); Q3 trigonometry (1.5); Q4 arithmetic/geometric progressions (1.6); Q5 trigonometry and coordinate geometry (1.3, 1.5); Q6 stationary-value optimization (1.7); Q7 integration and algebraic inequality (1.1, 1.8); Q8 circular measure (1.4); Q9 inverse/composite functions and equal roots (1.1, 1.2); Q10 normal and volume of revolution (1.7, 1.8).
- Added ten question references, exact topic-array assertions, sequential Q1–Q10 endpoint checks, explicit legacy handling for Q2 and browser acceptance for all ten result cards and exact QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and resume point
- Working branch: topical/2017-9709-p1-s17-11-v1, based on merged main 6418996ee8b7d4862e936f5efb276ae047bff162.
- Working totals: **4,650 references** (Physics **2,996**, Maths **1,095**, CS **559**).
- 2017 mapping: **3/39** (Maths **3/14**, Physics **0/25**); independent inventory verified 39/39.
- Next component: **9709/12/M/J/17**, Maths Paper 1 variant 2. Verify exact QP/MS, identity, question count and final endpoint before mapping.
- Keep scope to Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; preserve exact variants and continue toward 2015.

## 80. Current checkpoint — 11 December 2026, PR #217 merged; second 2017 Maths component mapped

### PR #217 merged — 9709/12/F/M/17
- PR #217 added all ten questions from 9709/12/F/M/17 and merged as e360551cca1be3bf1019b4196f4aafb68d660901.
- Full Useful Tools workflow #48649411190 passed all 19 steps on final PR head cefb0e53679298024708ec431a36671b6ad1c2d5, including data regressions, catalogue validation, syntax checks and all three browser suites.
- The initial workflow caught two stale assertions: the mapped-year list still started at 2018, and the default Maths P1 browser count was 652. Both were updated to include 2017; the final run passed.
- Q6 three-dimensional vectors are explicitly marked legacy/off-syllabus. No question wording, diagrams or mark-scheme content is stored.

### Completed source audit and mapping — 9709/42/F/M/17
- Exact QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_42.pdf. Cover confirms Mathematics 9709/42, Paper 4 Mechanics 1, February/March 2017, 1 hour 15 minutes, 50 marks, 11 printed pages plus one blank page.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_ms_42.pdf. Cover confirms 9709/42, March 2017, Published, maximum 50, seven printed pages. Q1–Q6 marking entries were checked.
- Endpoint: six numbered questions; Q6(ii) is the final part; total 50 marks.
- Topic assignments: Q1 energy/work/power (4.5); Q2 forces/equilibrium (4.1); Q3 friction and limiting equilibrium (4.1); Q4 kinematics, Newton’s laws, energy/work/power (4.2, 4.4, 4.5); Q5 velocity-time graph and distance (4.2); Q6 connected particles, Newton’s laws and motion (4.2, 4.4).
- Added six question references, exact topic-array assertions, Q1–Q6 endpoint coverage and browser acceptance for all six cards and the exact direct QP link.

### Working totals and resume point
- Working branch: topical/2017-9709-p4-m17-v1, based on merged main e360551cca1be3bf1019b4196f4aafb68d660901.
- Working totals: **4,640 references** (Physics **2,996**, Maths **1,085**, CS **559**).
- 2017 mapping: **2/39** (Maths **2/14**, Physics **0/25**); independent inventory verified 39/39.
- Next component: **9709/11/M/J/17**, Maths Paper 1 variant 1. Verify exact QP/MS, identity, question count and final endpoint before mapping.
- Keep scope to Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; preserve exact variants and continue toward 2015.

## 79. Current checkpoint — 11 December 2026, PR #216 merged; first 2017 Maths P1 mapped

### PR #216 merged — 2017 AS inventory regression
- PR #216 added exact 2017 catalogue inventory coverage and merged as 5bb09712355ed78d6c810cba2b32219a38986f20.
- Full Useful Tools workflow #48648126123 passed all 19 steps, including paper-catalogue tests, topical-map/catalogue validation, syntax checks and all three browser acceptance suites.
- The six 2017 expected component sets remain verified at **39/39** (Maths 14, Physics 25). No topical references were added by the inventory-only PR.

### Completed source audit and mapping — 9709/12/F/M/17
- Exact Cambridge QP: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_qp_12.pdf. Cover confirms Mathematics 9709/12, Paper 1 Pure Mathematics 1, February/March 2017, 1 hour 45 minutes, 75 marks and 20 printed pages.
- Matching published MS: https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m17_ms_12.pdf. Cover confirms 9709/12, March 2017, Published, maximum 75 and 13 printed pages. Q1–Q10 marking entries were checked.
- Endpoint: ten numbered questions; Q10(iv) is the final part. Total 75 marks.
- Topic assignments: Q1 quadratics (1.1); Q2 binomial expansion (1.6); Q3 related rates/differentiation (1.7); Q4 circular measure (1.4); Q5 trigonometry (1.5); Q6 three-dimensional vectors (legacy/off-syllabus); Q7 geometric progression and derivatives (1.6, 1.7); Q8 composite/inverse functions and domain (1.2); Q9 tangent/normal on a curve (1.2, 1.7); Q10 stationary point/integration/area (1.7, 1.8).
- Added ten records with the exact QP source, sequential Q1–Q10 endpoint regression, exact topic arrays and explicit legacy handling for Q6. Browser acceptance checks all ten result cards and the exact direct QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and resume point
- Working branch: topical/2017-9709-p1-m17-v1, based on merged main 5bb09712355ed78d6c810cba2b32219a38986f20.
- Working totals: **4,634 references** (Physics **2,996**, Maths **1,079**, CS **559**).
- 2017 mapping: **1/39** (Maths **1/14**, Physics **0/25**); the independent inventory is verified at 39/39.
- Next component: **9709/42/F/M/17**, Maths Paper 4 Mechanics. Verify exact QP/MS, paper identity, question count and final endpoint before mapping.
- Keep the scope to Cambridge AS Maths P1/P4 and Physics P1/P2/P3; preserve exact variants and continue toward 2015.

## 78. Current checkpoint — 11 December 2026, 2017 inventory reconciled

### Main-branch checkpoint and 2018 completion
- The latest main commit is 988877d4c62db4bc136aa5667ce8fdfc3b2114db, adding both practical tasks for 9702/35/M/J/18 and marking the 2018 inventory complete.
- The full Useful Tools workflow #48606655441 completed successfully on that exact main commit.
- The prior M/J /35 working branch and all six changed files are byte-for-byte identical to main; no duplicate PR is required. Main remains at **4,624 references** (Physics **2,996**, Maths **1,069**, CS **559**).

### 2017 independent inventory audit — complete
- Scope: 9709 Mathematics P1/P4 and 9702 Physics P1/P2/P3 only.
- Independently checked the F/M, M/J and O/N 2017 component-grade-threshold tables for both syllabuses. Expected sets:
  - Maths F/M: /12 and /42; M/J and O/N: /11–/13 and /41–/43.
  - Physics F/M: /12, /22 and /33; M/J: /11–/13, /21–/23 and /31–/35; O/N: /11–/13, /21–/23 and /31, /33, /34, /35 and /36.
- Total expected inventory: **39 components** (Maths **14**, Physics **25**). All six subject/session sets match the existing catalogue manifests exactly. Every in-scope record uses the expected syllabus code, PapaCambridge provider and matching direct QP/MS filename pattern.
- Added a catalogue regression for all 39 keys, including exact set membership and QP/MS filename correspondence. No catalogue records or topical question references were added because the manifest was already complete.
- Grade-threshold sources are recorded in the tracker under “2017 independent AS component inventory reconciliation”: 9709 F/M, M/J and O/N; 9702 F/M, M/J and O/N.
- **2017 inventory: verified 39/39. Topical mapping: 0/39.** Inventory verification is not being misreported as question-level mapping.

### Current branch and resume point
- Working branch: topical/2017-inventory-audit-v1, based on main 988877d4c62db4bc136aa5667ce8fdfc3b2114db.
- Working totals remain **4,624 references** (Physics 2,996; Maths 1,069; CS 559).
- Next component: **9709/12/F/M/17**, Maths Paper 1. Verify the exact Cambridge QP and matching published MS, cover identity, question count and final endpoint before mapping.
- Keep scope to Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only. Preserve exact session/variant suffixes, and continue year-by-year toward 2015.
- Do not copy question wording, diagrams or mark-scheme content.

## 77. Current checkpoint — 10 December 2026, PR #214 merged; 2018 inventory complete

### PR #214 merged — M/J 2018 Physics P3 /34
- PR #214 added both practical tasks from 9702/34/M/J/18; squash-merged as `2d9150d21ee3189ed01051b17300495718223065`.
- Full Useful Tools workflow **#48605343090**, on exact PR head `be6047a2f5ba7db5684d5877e7687c56a3442fc1`, passed all 19 steps including data regressions, catalogue validation, syntax checks and all three browser suites.

### M/J 2018 Physics P3 /35 — source audit and mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_35.pdf`; cover confirms Physics 9702/35, Paper 3 Advanced Practical Skills 1, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_35.pdf`; Published, maximum 40, seven printed pages; both task sections and final evaluation parts checked.
- Q1: equilibrium of a metre rule with two masses; six x/y readings, graph y against x, derive gradient/intercept constants and calculate the unknown mass.
- Q2: current induced in a coil by an oscillating magnet; measure period/frequency, coil turns and maximum current, estimate uncertainty, test I=knf and evaluate limitations/improvements.
- Both tasks use the established P3 practical-skill arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all ten M/J P3 tasks across /31–/35 and all five exact QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### 2018 completion and working totals
- 2018 inventory is now fully mapped: **39/39 components** (Maths **14/14**, Physics **25/25**). All catalogue-listed AS variants in the scoped components have been checked; no component is left pending.
- Branch `topical/2018-physics-mj-p3-35`, based on merged main `2d9150d21ee3189ed01051b17300495718223065`: **4,624 references** (Physics **2,996**, Maths **1,069**, CS **559**). 2018 progress: **39/39**.
- /35 is mapped on the active branch but not yet in a PR. Run the full Useful Tools workflow on the exact PR head and merge only after all data, syntax and three browser suites pass.

### Resume point — start 2017
- Active branch: `topical/2018-physics-mj-p3-35`.
- 2018 is complete. Next, independently reconcile the 2017 inventory against the session grade-threshold tables and paper catalogue before mapping any 2017 component. Preserve the same scope: Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only.
- After inventory reconciliation, continue component-by-component and year-by-year toward 2015.

## 76. Current checkpoint — 10 December 2026, PR #213 merged; 9702/34 M/J 2018 mapped

### PR #213 merged — M/J 2018 Physics P3 /33
- PR #213 added both practical tasks from 9702/33/M/J/18; squash-merged as `64947267ccf69556a2ef4f79f388cbad996f1a53`.
- Full Useful Tools workflow **#48604658453**, on exact PR head `2f155e2f81875f7ac200bb892af79aee7e7d1324`, passed all 19 steps including data regressions, catalogue validation, syntax checks and all three browser suites.

### M/J 2018 Physics P3 /34 — source audit and mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_34.pdf`; cover confirms Physics 9702/34, Paper 3 Advanced Practical Skills 2, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_34.pdf`; Published, maximum 40, seven printed pages; both task sections and final evaluation parts checked.
- Q1: parallel-component electrical circuit; six n/V readings, graph 1/V against n, derive gradient/intercept constants.
- Q2: plastic bottle floating vertically and oscillating in water; mass and period measurements, uncertainty, test M=kT², determine bottle cross-sectional area and infer water density, evaluate limitations/improvements.
- Both tasks use the established P3 practical-skill arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all eight M/J P3 tasks across /31, /32, /33 and /34 and all four exact QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Branch `topical/2018-physics-mj-p3-34`, based on merged main `64947267ccf69556a2ef4f79f388cbad996f1a53`: **4,622 references** (Physics **2,994**, Maths **1,069**, CS **559**). 2018 progress: **38/39** (Maths 14/14, Physics 24/25).
- /34 is mapped on the active branch but not yet in a PR. Run the full Useful Tools workflow on the exact PR head and merge only after all data, syntax and three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p3-34`.
- Next and final 2018 M/J component: **9702/35/M/J/18**, Physics P3. Verify exact Cambridge QP/MS, task count and endpoint before mapping; then reconcile all 39 components as complete.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only, year-by-year toward 2015.

## 75. Current checkpoint — 10 December 2026, PR #212 merged; 9702/33 M/J 2018 mapped

### PR #212 merged — M/J 2018 Physics P3 /32
- PR #212 added both practical tasks from 9702/32/M/J/18; squash-merged as `2839ca3da88e907b45bb7f12fd017c6ccb7f11cb`.
- Full Useful Tools workflow **#48603972598**, on exact PR head `d502bfe1d922037cb75ad3f9a3d24db6571b8309`, passed all 19 steps including data regressions, catalogue validation, syntax checks and all three browser suites.

### M/J 2018 Physics P3 /33 — source audit and mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_33.pdf`; cover confirms Physics 9702/33, Paper 3 Advanced Practical Skills 1, May/June 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_33.pdf`; Published, maximum 40, seven printed pages; both task sections and final evaluation parts checked.
- Q1: electrical circuit with a variable wire length; six sets of x, V1 and V2, graph (V2−V1) against V1/x, derive gradient/intercept constants.
- Q2: interrupted pendulum; measure length and angles, period, calculate the derived d value, test the suggested period relationship and evaluate limitations/improvements.
- Both tasks use the established P3 practical-skill arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both tasks, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all six M/J P3 tasks across /31, /32 and /33 and all three exact QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Branch `topical/2018-physics-mj-p3-33`, based on merged main `2839ca3da88e907b45bb7f12fd017c6ccb7f11cb`: **4,620 references** (Physics **2,992**, Maths **1,069**, CS **559**). 2018 progress: **37/39** (Maths 14/14, Physics 23/25).
- /33 is mapped on the active branch but not yet in a PR. Run the full Useful Tools workflow on the exact PR head and merge only after all data, syntax and three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p3-33`.
- Next component: **9702/34/M/J/18**, Physics P3. Verify exact Cambridge QP/MS, task count and endpoint before mapping; then finish /35.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only, year-by-year toward 2015.

## 74. Current checkpoint — 10 December 2026, PR #211 merged; 9702/32 M/J 2018 mapped

### PR #211 merged — M/J 2018 Physics P2 /23 and P3 /31
- PR #211 added all seven structured questions from 9702/23/M/J/18 and both practical tasks from 9702/31/M/J/18; squash-merged as `975431c9bb7163df2b71ef46e232c6f50c5298b6`.
- Full Useful Tools workflow **#48603055194**, on exact PR #211 head `231c015d05634e1a74db32ef406e3046bda7bf57`, passed all 19 steps: data regressions, catalogue validation, syntax checks, Playwright installation, Workload Manager, Topical Navigator and Study Timer browser suites, and cleanup.
- The initial PR #210 run exposed a stale initial Paper 3 browser-year allowlist that excluded 2018. Corrected it to include 2018 and opened PR #211 on a fresh branch to ensure full CI ran on the corrected exact head. PR #210 was closed unmerged; PR #211 is the merged source of truth.

### M/J 2018 Physics P3 /32 — source audit and mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_32.pdf`; cover confirms Physics 9702/32, Paper 3 Advanced Practical Skills 2, May/June 2018, two hours, two tasks, 40 marks, 12 printed pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_32.pdf`; Published, maximum 40, seven printed pages; both task sections and final evaluation parts checked.
- Q1: rolling sphere on a track; six height/time sets, calculate 1/t², graph 1/t² against h, derive gradient/intercept constants.
- Q2: stationary-wave patterns on strings of two diameters; measure string length and blade displacement, estimate uncertainty, calculate wavelength/frequency, test a relationship and evaluate limitations/improvements.
- Both tasks use the established P3 practical-skill arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all four M/J P3 tasks across /31 and /32 and both exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Branch `topical/2018-physics-mj-p3-32`, based on merged main `975431c9bb7163df2b71ef46e232c6f50c5298b6`: **4,618 references** (Physics **2,990**, Maths **1,069**, CS **559**). 2018 progress: **36/39** (Maths 14/14, Physics 22/25).
- /32 is mapped on the active branch but not yet in a PR. Run the full Useful Tools workflow on the exact PR head and merge only after all data, syntax and three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p3-32`.
- Next component: **9702/33/M/J/18**, Physics P3. Verify exact Cambridge QP/MS, task count and endpoint before mapping; then continue /34 and /35.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only, year-by-year toward 2015.

## 73. Current checkpoint — 10 December 2026, PR #210 Topical Navigator filter correction

- PR #210's first run failed on a stale year filter and was superseded by PR #211 on `topical/2018-physics-mj-p2-23-ci2` so the corrected exact head receives a fresh full workflow. PR #211: https://github.com/jalal2431/StudyHub/pull/211.
- First full workflow **#48602229485** passed all data regressions, catalogue validation, JavaScript syntax checks and Workload Manager browser acceptance. The Topical Navigator browser suite failed at its initial Paper 3 results assertion because the year allowlist only accepted 2019–2026 and omitted newly verified 2018 practical tasks.
- Corrected the initial P3 browser filter allowlist to include 2018 (`18|19|20|21|22|23|24|25|26`). This is a test expectation correction; no map records or production UI behavior changed in this fix.
- The correction is committed as `d6a0db244097416cfb3a4775d3d69878c11d8b12`. A fresh full workflow on PR #211's exact head is required; do not merge until all 19 steps and all three browser suites pass.
- Working totals remain **4,616 references** (Physics 2,988; Maths 1,069; CS 559), with 2018 at **35/39** (Maths 14/14, Physics 21/25). Next source component remains 9702/32/M/J/18 after PR #210 validation.

## 72. Current checkpoint — 10 December 2026, 9702/23 and 9702/31 M/J 2018 mapped

### M/J 2018 Physics P2 /23 and P3 /31 — source audit and mapping
- **9702/23/M/J/18 P2:** QP `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_23.pdf`; seven questions, 60 marks, 1h15, 15 printed pages plus one blank. Matching published MS `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_23.pdf`; ten printed pages. Question-topic arrays: Q1 `[1,9]`, Q2 `[3,4,5,7]`, Q3 `[2,3,5]`, Q4 `[5,6]`, Q5 `[7,8]`, Q6 `[9,10]`, Q7 `[11]`. Regression verifies all seven ordered questions, chapter arrays, mapping level and exact QP URL; browser acceptance covers 21 questions across /21, /22 and /23 and all three QP links.
- **9702/31/M/J/18 P3:** QP `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_31.pdf`; Paper 3 Advanced Practical Skills 1, two hours, two tasks, 40 marks, 12 printed pages. Matching published MS `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_31.pdf`; maximum 40, seven printed pages. Q1 investigates mass/spring oscillations with five sets of s and T, T² vs s graph, gradient/intercept and constants. Q2 investigates magnet oscillations with/without a metal plate, gap and displacement measurements, uncertainty, testing a relationship and evaluating limitations/improvements. Both tasks use the established practical-skills arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression verifies both task numbers, skill arrays, topic-level mapping and exact QP URL; browser acceptance checks both tasks and the direct link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Branch `topical/2018-physics-mj-p2-23-ci2`, based on current main `26a829080841b64cb877646acea15b18ddbd4bd2`: **4,616 references** (Physics **2,988**, Maths **1,069**, CS **559**). 2018 progress: **35/39** (Maths 14/14, Physics 21/25).
- Both components are mapped on the active branch. Full Useful Tools CI has not yet been run on this combined branch head; open a PR and require all data regressions, syntax checks and all three browser suites to pass before merge.

### Resume point
- Active branch: `topical/2018-physics-mj-p2-23-ci2`.
- Next component: **9702/32/M/J/18**, Physics P3. Verify its exact Cambridge QP/MS, task count and endpoint before mapping. Then continue /33–/35.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only, year-by-year toward 2015.

## 71. Current checkpoint — 10 December 2026, 9702/23/M/J/18 mapped

### Repository alignment and completed merges
- PR #203 (9702/34/O/N/18 Physics P3) passed the full rerun workflow **#48381564612**, all 19 steps including Workload Manager, Topical Navigator and Study Timer browser suites, and merged as `d2b60a6aa6e54e5eb5ea5adb25f33eead1010e3e`.
- The repository advanced beyond that checkpoint. Current `main` is `26a829080841b64cb877646acea15b18ddbd4bd2`; it includes the M/J 2018 Physics P2 /22 mapping in commit `e0e1615d0a94e78c1fdd887c65b5d384c3f9b036` and the latest Maths Chapter 8 integration. The prior branch `topical/2018-physics-mj-p2-v3` had the /22 work but was two commits behind main; do not continue from that stale branch.
- Full Useful Tools workflow **#48402980773** passed all 19 steps on the prior /22 branch, including all three browser suites. The current work is based directly on current main.

### M/J 2018 Physics P2 /23 — source audit and mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_23.pdf`; cover confirms 9702/23 Paper 2 AS Level Structured Questions, May/June 2018, 1 hour 15 minutes, seven questions, 60 marks, 15 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_23.pdf`; Published, maximum 60, ten printed pages. All seven question sections and the final Q7 section were checked.
- Question-topic audit: Q1 measurement errors/uncertainty and electrical power; Q2 work, density/upthrust, dynamics/drag and Doppler effect; Q3 vertical motion, energy, Newton's laws and momentum; Q4 Young modulus, Hooke's law and strain energy; Q5 wave intensity and interference; Q6 resistivity and DC circuit analysis; Q7 alpha/beta decay and fundamental particles.
- Chapter arrays (9702 AS chapters): Q1 `[1,9]`; Q2 `[3,4,5,7]`; Q3 `[2,3,5]`; Q4 `[5,6]`; Q5 `[7,8]`; Q6 `[9,10]`; Q7 `[11]`. Added seven chapter-level records, ordered Q1–Q7, with the exact direct QP URL. Regression checks all chapter arrays, endpoint, mapping level and source URL. Browser acceptance now expects 21 questions across M/J /21, /22 and /23 and all three exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Branch `topical/2018-physics-mj-p2-23-ci2`, based on current main `26a829080841b64cb877646acea15b18ddbd4bd2`: **4,614 references** (Physics **2,986**, Maths **1,069**, CS **559**). 2018 progress: **34/39** (Maths 14/14, Physics 20/25).
- /23 is mapped on the active branch but not yet merged. Run the full Useful Tools workflow on the exact PR head; merge only after all data regressions, syntax checks and all three browser acceptance suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p2-23-ci2`.
- Next component: **9702/31/M/J/18**, Physics P3. Verify its exact Cambridge QP/MS, task count and endpoint before mapping. Then continue /32–/35; preserve all component suffixes.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only, year-by-year toward 2015.

## 70. Current checkpoint — 10 December 2026, PR #208 merged; M/J Physics P2 /22 mapped

### PR #208 merged — M/J Physics P1 /11–/13 and P2 /21
- PR #208 added all 40 MCQs for each of 9702/11, /12 and /13 M/J 2018 plus seven structured questions for 9702/21/M/J/18; squash-merged into `main` as `5aeb7c50d6ebce8ff577cf55f4517c236c623fd9`.
- Initial Topical Navigator browser failure occurred because the M/J P1 filter displays all three variants together (120 MCQs), not 40 per variant. Replaced three separate checks with one combined 120-result check and restored the /21-specific check.
- Full Useful Tools workflow **#48402041259**, on exact corrected PR head `8cd20c18fa9eded0914896eca7e500edcf6b095e`, passed all 19 steps including all three browser suites and cleanup.

### M/J 2018 Physics P2 /22 — clean branch mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_22.pdf`; cover confirms Paper 2 AS Level Structured Questions, May/June 2018, 1h15, seven questions, 60 marks, 14 printed pages plus two blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_22.pdf`; Published, maximum 60, 11 printed pages, all seven question sections checked.
- Chapter mapping Q1 `[1]`, Q2 `[1,3,5]`, Q3 `[2,3,4,7]`, Q4 `[7,8]`, Q5 `[4,5]`, Q6 `[9,10]`, Q7 `[11]`. Regression verifies all seven questions, ordered chapter arrays, chapter-level mapping and exact QP URL. Browser acceptance checks fourteen questions across /21 and /22 and both exact direct QP links.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Active branch `topical/2018-physics-mj-p2-v3`: **4,607 references** (Physics **2,979**, Maths **1,069**, CS **559**). 2018 progress: **33/39** (Maths 14/14, Physics 19/25).
- /22 has been recreated cleanly on top of PR #208 merge commit `5aeb7c50d6ebce8ff577cf55f4517c236c623fd9`. It is not yet in a PR. Open a PR and run the full workflow on its exact head; merge only after all data, syntax and all three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p2-v3`, based on merged main commit `5aeb7c50d6ebce8ff577cf55f4517c236c623fd9`.
- Next component: **9702/23/M/J/18**, Physics P2. Verify exact Cambridge QP/MS and endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; continue year/component-by-component toward 2015.

## 69. Current checkpoint — 10 December 2026, PR #207 merged; M/J Physics P1 /11–/13 and P2 /21 mapped

### PR #207 merged — 9702/22/F/M/18 and 9702/33/F/M/18
- PR #207 added six structured questions for 9702/22/F/M/18 and both practical tasks for 9702/33/F/M/18; squash-merged into `main` as `76b877d063f11141691964d684c94f7ff021f6e7`.
- Full Useful Tools workflow **#48399345868**, on exact PR head `5d9c4b75a3812f382811bb270fa80e9541c4e71f`, passed all 19 steps: data regressions, catalogue, syntax, Playwright, Workload Manager browser, Topical Navigator browser, Study Timer browser and cleanup.
- The earlier apparent Playwright delay completed successfully; no required checks were skipped.

### M/J 2018 Physics P1 /11, /12 and /13 — clean branch mapping
- All three Cambridge QPs are Paper 1 Multiple Choice, May/June 2018, 1 hour 15 minutes, 40 questions/40 marks, 20 printed pages each. Matching published MS files are three printed pages each, maximum 40; all Q1–Q40 answer entries checked.
- Exact QP/MS pairs:
  - /11: `9702_s18_qp_11.pdf` / `9702_s18_ms_11.pdf`
  - /12: `9702_s18_qp_12.pdf` / `9702_s18_ms_12.pdf`
  - /13: `9702_s18_qp_13.pdf` / `9702_s18_ms_13.pdf`
- Each variant has 40 chapter-level question references. Regression verifies count, continuous Q1–Q40, ordered chapter arrays, mapping level and exact QP URL. Browser acceptance checks all 40 results and each exact direct QP link.
- Topic coverage across the three variants includes physical quantities, vectors, measurement and uncertainty, kinematics, dynamics and momentum, forces/pressure/density, work/energy/power, deformation and Young modulus, progressive waves/Doppler, superposition, electric fields, resistance and DC circuits, and particle physics.

### M/J 2018 Physics P2 /21 — clean branch mapping
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_qp_21.pdf`; cover confirms Paper 2 AS Level Structured Questions, May/June 2018, 1h15, seven questions, 60 marks, 16 printed pages plus four blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s18_ms_21.pdf`; maximum 60, nine printed pages, all seven question sections checked.
- Chapter mapping Q1 `[1]` (vectors), Q2 `[2,3,5,6]` (motion, dynamics, energy, deformation), Q3 `[3]` (momentum/collisions), Q4 `[7,8]` (progressive waves/superposition), Q5 `[8]` (diffraction/coherence), Q6 `[9,10]` (electricity/DC circuits), Q7 `[9,11]` (electric fields/particle physics).
- Regression verifies seven questions, ordered chapter arrays, chapter-level mapping and exact QP URL; browser acceptance checks Q1–Q7 and exact direct link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Active branch `topical/2018-physics-mj-p1-v3`: **4,600 references** (Physics **2,972**, Maths **1,069**, CS **559**). 2018 progress: **32/39** (Maths 14/14, Physics 18/25).
- Branch is cleanly based on PR #207 merge commit `76b877d063f11141691964d684c94f7ff021f6e7`. /11, /12, /13 and /21 are mapped on this branch; open a PR and run the full workflow on the exact head. Merge only after all data, syntax and all three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-mj-p1-v3`, based on merged main commit `76b877d063f11141691964d684c94f7ff021f6e7`.
- Next component: **9702/22/M/J/18**, Physics P2. Verify exact Cambridge QP/MS and endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; continue year/component-by-component toward 2015.

## 68. Current checkpoint — 10 December 2026, PR #206 merged; F/M Physics P2 /22 and P3 /33 cleanly mapped

### PR #206 merged — 9702/12/F/M/18
- PR #206 added all 40 MCQs for 9702/12/F/M/18 and was squash-merged into `main` as `6511c668b3d0aeb1846206d27f7868d35264ee64`.
- The first full browser run failed because the new Physics Paper 1 test selected invalid `p1-p2`; the UI uses `p1` for Paper 1 and `p2` for Paper 2. Corrected the selector and reran the full workflow.
- Full Useful Tools workflow **#48398717605**, on exact final PR head `cdaa83064ce5bf00ea8af9a9a5b8c15783078ba5`, passed all 19 steps including data regressions, syntax, Playwright and all three browser suites.

### Clean follow-up mapping — 9702/22/F/M/18 and 9702/33/F/M/18
- Both components have been recreated cleanly on `topical/2018-physics-fm-p2-v2`, based on the PR #206 merge commit. Browser tests use correct filter values (`p2` and `p3`).
- **9702/22/F/M/18:** QP confirms Paper 2 AS Structured Questions, 1h15, six questions, 60 marks, 14 printed pages plus two blanks. Matching published MS: 60 marks, eight pages. Chapter mapping Q1 `[1,2,3]`, Q2 `[3,5]`, Q3 `[1,6]`, Q4 `[7,8]`, Q5 `[9,10]`, Q6 `[11]`. Regression covers six questions, ordered chapter arrays, chapter mapping and exact QP URL; browser acceptance checks all six and exact link.
- **9702/33/F/M/18:** QP confirms Paper 3 Advanced Practical Skills 1, two hours, two tasks, 40 marks, 10 printed pages plus two blanks. Matching published MS: 40 marks, seven pages. Q1: parallel-resistor electrical circuit, n/L readings and reciprocal graph; Q2: water-drop measurement between plates, uncertainty, relationship test and evaluation. Both tasks use established P3 skill arrays: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4`. Regression and browser acceptance verify both tasks and exact QP URL.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Active branch `topical/2018-physics-fm-p2-v2`: **4,473 references** (Physics **2,845**, Maths **1,069**, CS **559**). 2018 progress: **28/39** (Maths 14/14, Physics 14/25).
- /22 and /33 are mapped on a clean main-based branch. Open a PR and run the full Useful Tools workflow on its exact head; merge only after all data, syntax and three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-fm-p2-v2`, based on merged main commit `6511c668b3d0aeb1846206d27f7868d35264ee64`.
- F/M Physics /12, /22 and /33 are all mapped. Next: **9702/11/M/J/18**, Physics P1. Verify exact QP/MS and endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only; continue year/component-by-component toward 2015.

## 67. Current checkpoint — 10 December 2026, PR #205 merged; F/M 2018 Physics P1 /12 mapped

### PR #205 merged — 9702/36/O/N/18
- PR #205 added both practical tasks for 9702/36/O/N/18 and was squash-merged into `main` as `5ed859a3a880fbc4ec4bb451702d76a388c7096c`.
- Full Useful Tools workflow **#48396449218**, on the exact final PR head `8a2e24a4878f8559f0243fedd26f912b420ae5d5`, passed all 19 steps: data/calculator regressions, workload checks, catalogue and topical-map checks, syntax, Playwright, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and cleanup.
- O/N 2018 Physics P3 inventory is now complete: /31, /33, /34, /35 and /36. The five variants contribute ten practical task references.

### Completed source audit and working-branch mapping — 9702/12/F/M/18
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_qp_12.pdf`; cover confirms Physics 9702/12, Paper 1 Multiple Choice, February/March 2018, 1 hour 15 minutes, 40 questions, 40 marks, 19 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m18_ms_12.pdf`; cover confirms 9702/12, March 2018, Published, maximum 40, three printed pages; all answer entries Q1–Q40 verified.
- All 40 numbered questions were inspected and mapped at chapter level. Topic groups include units/vectors/measurement, density, CRO and progressive waves, kinematics/dynamics/momentum, equilibrium and moments, work/energy/power, deformation/stress, superposition, electric fields, circuit behaviour/resistance/potential dividers and particle physics.
- Added all 40 question references with chapter assignments, continuous Q1–Q40 regression, exact ordered chapter-array regression and exact direct QP URL. Browser acceptance checks all 40 results and the exact direct QP link.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Active branch `topical/2018-physics-fm-p1-v1`: **4,465 references** (Physics **2,837**, Maths **1,069**, CS **559**). 2018 progress: **26/39** (Maths 14/14, Physics 12/25).
- F/M 2018 Physics progress: P1 /12 mapped; P2 /22 and P3 /33 remain. /12 is mapped on this branch but not yet in `main`. Run the full Useful Tools workflow on the current PR head before merge; all data, syntax and three browser suites must pass.

### Resume point
- Active branch: `topical/2018-physics-fm-p1-v1`, based on merged main commit `5ed859a3a880fbc4ec4bb451702d76a388c7096c`.
- Next component: **9702/22/F/M/18**, Physics P2. Verify the exact Cambridge QP/MS pair and final question endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only. Continue year/component-by-component toward 2015.

## 66. Current checkpoint — 10 December 2026, PR #204 merged; 9702/36/O/N/18 mapped

### PR #204 merged — 9702/35/O/N/18
- PR #204 added both practical tasks for 9702/35/O/N/18 and was squash-merged into `main` as `49437afedc7f4662649436bbea82f0a2b60e670a`.
- Full Useful Tools workflow **#48395415951** (run 904) passed all 19 steps: calculator/data regressions, workload checks, paper catalogue, topical-map regression, syntax checks, Playwright installation, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and cleanup.
- PR #204 was merged only after all required checks and all three browser suites passed.

### Completed source audit and working-branch mapping — 9702/36/O/N/18
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_36.pdf`; cover confirms Physics 9702/36, Paper 3 Advanced Practical Skills 2, October/November 2018, two hours, two questions, 40 marks, 10 printed pages plus two blank pages.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_36.pdf`; cover confirms 9702/36, O/N 2018, Published, maximum 40, eight printed pages. Q1/Q2 marking entries and final evaluation sections were checked.
- Q1: equilibrium system using a spring and wooden strip; six angle/length readings, extension and sin(theta)cos(theta), graph, gradient/intercept and constants.
- Q2: hacksaw-blade oscillation; initial/loaded heights, displacement, repeated timing for period, test T = c sqrt(y), calculate g, evaluate limitations and improvements.
- Added both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression asserts both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all ten tasks across /31, /33, /34, /35 and /36 and all five exact direct QP URLs.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Active branch `topical/2018-physics-p3-v7`: **4,425 references** (Physics **2,797**, Maths **1,069**, CS **559**). 2018 progress: **25/39** (Maths 14/14, Physics 11/25).
- /36 has been recreated cleanly on top of the PR #204 merge commit. It is not yet in a PR. Open a PR and run the full Useful Tools workflow on its exact head; do not merge until all data, syntax and all three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-p3-v7`, based on merged main commit `49437afedc7f4662649436bbea82f0a2b60e670a`.
- O/N 2018 Physics P3 inventory is now complete (/31, /33, /34, /35, /36). Reconcile the remaining 2018 component inventory and continue year/component expansion toward 2015.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only.

## 65. Current checkpoint — 10 December 2026, PR #203 merged; 2018 Physics P3 /35 mapped

### PR #203 merged — 9702/34/O/N/18
- PR #203 added both practical tasks for 9702/34/O/N/18 and was squash-merged into `main` as `d2b60a6aa6e54e5eb5ea5adb25f33eead1010e3e`.
- The final PR-head workflow **#48381564612**, attempt 2, passed all 19 steps: calculator/data regressions, workload checks, paper catalogue, topical-map regression, syntax checks, Playwright installation, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance and cleanup. The passing run head exactly matched PR #203 head `7501c85f25870d029d402200f5ac264f32b55d7d`.
- An earlier workflow on the same PR head had been cancelled during Playwright installation; the rerun completed successfully. The PR was merged only after that complete pass.

### Completed source audit and working-branch mapping — 9702/35/O/N/18
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_35.pdf`; cover confirms Physics 9702/35, Paper 3 Advanced Practical Skills 1, October/November 2018, two hours, two questions, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_35.pdf`; cover confirms 9702/35, O/N 2018, Published, maximum 40, eight printed pages. Q1/Q2 marking entries and final evaluation sections were checked.
- Q1: spring extension measured at different inclined-rod angles; six sets of x and theta, calculate extension and transformed quantities, graph e/cos(theta) against tan(theta), determine gradient/intercept and constants.
- Q2: friction between string and pulley; compare thicker and thinner strings using diameter/cross-sectional area and paper-clip loading thresholds, calculate two values of k for the proposed relationship, assess agreement, then identify limitations and improvements.
- Added both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression asserts both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all eight tasks across /31, /33, /34 and /35 and all four exact direct QP URLs.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch `topical/2018-physics-p3-v5`: **4,423 references** (Physics **2,795**, Maths **1,069**, CS **559**). 2018 progress: **24/39** (Maths 14/14, Physics 10/25).
- /35 is mapped on the active branch but not yet in `main`. Run the full Useful Tools workflow on the current branch head before opening a PR; do not merge until all data, syntax and three browser suites pass.

### Resume point
- Active branch: `topical/2018-physics-p3-v5`, based on merged main commit `d2b60a6aa6e54e5eb5ea5adb25f33eead1010e3e`.
- Next component: **9702/36/O/N/18**, Physics P3. Verify the exact Cambridge QP/MS pair, cover identity and two-task endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only. Keep exact variant suffixes and continue year-by-year to 2015.

## 64. Current checkpoint — 9 December 2026, PR #202 merged; 2018 Physics P3 /34 mapped

### PR #202 merged — 9702/33/O/N/18
- PR #202 added both practical tasks for 9702/33/O/N/18 and was squash-merged into `main` as `05dcb246e409cea58663681785964e265aa8d8c5`.
- Full Useful Tools workflow **#48380660904** (run 898) passed on final PR head `6a71fbe923e456d112f1f9d568b26e21a03b1e46`: all data regressions, syntax checks and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- The failed earlier run #897 was traced to a redundant /31 browser assertion that expected only two results even though the UI correctly displays all mapped variants for the selected year/session. Removed that duplicate variant-only assertion; the combined /31+/33 test remains and now passes.

### Completed source audit and working-branch mapping — 9702/34/O/N/18
- Exact Cambridge QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_34.pdf`; cover confirms Physics 9702/34, Paper 3 Advanced Practical Skills 2, October/November 2018, two hours, two tasks, 40 marks, 11 printed pages plus one blank page.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_34.pdf`; cover confirms 9702/34, O/N 2018, Published, maximum 40, eight printed pages. Both Q1/Q2 marking entries and final evaluation parts were checked.
- Q1: electrical circuit with groups of parallel resistors; collect six n/t sets, calculate 1/n, graph t against 1/n, determine gradient/intercept and derive constants.
- Q2: sphere rolling along tracks of different widths; measure sphere/track geometry and travel time, estimate percentage uncertainty, calculate speed, compare the suggested relationship and describe limitations/improvements.
- Added both tasks using the established P3 practical-skill taxonomy: Q1 `1.1–1.4, 2.1–2.3, 3.1`; Q2 `1.1–1.4, 2.2, 3.2–3.4` (prefix `9702-p3-`). Regression asserts both task numbers, ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance now checks all six tasks across /31, /33 and /34 and all three exact direct QP URLs.
- No question wording, diagrams, answers or mark-scheme content is stored.

### Working totals and validation status
- Working branch `topical/2018-physics-p3-v3`: **4,421 references** (Physics **2,793**, Maths **1,069**, CS **559**). 2018 progress: **23/39** (Maths 14/14, Physics 9/25).
- PR #203 is open: https://github.com/jalal2431/StudyHub/pull/203. Full Useful Tools workflow **#48381315095** is running on final head `858544b46170fcae1a3a96d67f5ed070daef26a7`. All data regressions and Workload Manager syntax checks have passed; Playwright installation is still in progress, so the three browser suites and final job conclusion remain pending. Do not merge until all checks pass.

### Resume point
- Active branch: `topical/2018-physics-p3-v3`, based on merged main commit `05dcb246e409cea58663681785964e265aa8d8c5`.
- Next component after /34 is **9702/35/O/N/18**, Physics P3. Verify the exact Cambridge QP/MS pair, cover identity and two-task endpoint before mapping.
- Scope remains Cambridge AS Maths P1/P4 and Physics P1/P2/P3 only. Keep exact variant suffixes and continue year-by-year to 2015.

> This document is the authoritative continuation checkpoint for the **Useful Tools** project. It incorporates the user's supplied “Useful Tools — complete development plan” and the accompanying agreement to develop the tools in sequence, publish each completed milestone to `main`, and keep this progress document updated. It supersedes the mistaken CS-focused direction in the previous continuation.

## 1. Non-negotiable project direction

StudyHub is extending its existing site with a unified **Useful Tools** section. We are not starting separate projects and trying to merge them at the end.

The development order is fixed:

1. Useful Tools shared interface and design foundation.
2. Grade & Component Calculator.
3. Workload Manager + Mistake Bank (one connected tool).
4. Topical Past Paper Navigator.
5. Study Timer.

**Current project status:** All four planned Useful Tools are implemented and merged to `main`. The current focus is accuracy, data-derived counts, topical-map quality and final acceptance—not restarting the earlier calculator milestone. The 8 December checkpoint at the end of this file supersedes older active-milestone instructions.

### Working rules

- Work in the existing `jalal2431/StudyHub` repository.
- Develop directly against the production project and publish each genuinely complete milestone to `main` before starting the next one. Use short-lived branches only where technically necessary; do not accumulate separate feature projects for a giant merge later.
- Do not merge unfinished work or describe a design preview as a working tool.
- Preserve the current Maths and Physics learning areas. Do not edit them unless an approved Useful Tools integration specifically requires it and the change is documented.
- Complete one feature fully, including source verification and automated tests, before moving on.
- Check desktop and mobile layouts, navigation, persistence, printing, calculations and accessibility as relevant to each feature.
- Keep the user informed with detailed, durable checkpoints in this file and in the ChatGPT handover. Update after meaningful work, before context becomes tight, and at every handoff.
- Avoid asking the user to review routine intermediate implementation details. Escalate only genuine decisions or blockers.
- The active collaboration workflow is ChatGPT + Claude independently. Cursor/AlphaCode automation is not part of the active workflow.

## 2. Roadmap and completion criteria

### Milestone 1 — Useful Tools interface and shared design foundation

**Status: Implemented on `main`; needs final acceptance/QA sign-off.**

Existing implementation discovered on main:
- `useful-tools/index.html`: dedicated landing page and navigation entry.
- `useful-tools/tools.css`: shared Useful Tools design system.
- Dedicated workspaces exist for Grade Calculator, Workload Manager + Mistake Bank, Topical Navigator and Study Timer.
- Each tool has its own visual identity while sharing navigation, typography and layout conventions.
- The landing page clearly states the intended implementation sequence.

Remaining acceptance checks:
- Verify navigation from the StudyHub home page and between all tool workspaces.
- Check responsive layouts on desktop and mobile.
- Ensure “Design foundation” labels remain on preview-only tools until their functionality is actually implemented.
- Confirm no placeholder/demo percentages, illustrative question references or sample timer values can be mistaken for live data.

### Milestone 2 — Grade & Component Calculator

**Status: Functional foundation exists; not complete. This is the active milestone.**

Existing files:
- `useful-tools/grade-calculator/index.html`
- `useful-tools/grade-calculator/grade-data.js`
- `useful-tools/grade-calculator/calculator.js`
- `useful-tools/grade-calculator/app.js`
- `useful-tools/grade-calculator/calculator-tests.js`

Implemented in the current main snapshot:
- Subject selection for Cambridge Mathematics 9709, Physics 9702 and Computer Science 9618.
- Examination-series and component-route selection.
- Raw component mark entry and component weighting.
- Weighted syllabus totals and grade-threshold comparison.
- Calculate-grade and target-grade modes.
- Validation of whole-number marks and component limits.
- Published threshold datasets for June 2026 and November 2025 across all three subjects, plus March 2026 Mathematics and Physics routes. March 2026 Computer Science is intentionally unavailable because the corresponding threshold table was not published.
- June 2026 A Level route data is present in the data file, but full A Level support is not yet validated.

Known validation blocker:
- Dedicated grade calculator workflow **47546232897** passed on main.
- Full regression workflow **47546232931** failed in the grade calculator test `all advertised series have valid maxima and descending thresholds`: the June 2026 Mathematics A Level route `a-9709-ax` has a 250 weighted-mark maximum, while the test incorrectly compares it with the subject's 125-mark AS maximum.
- A later attempted fix on a separate branch changed the maximum assertion to be route-specific, but the subsequent regression run **47547124644** still failed: the test assumes lowercase AS grade keys `a`–`e`, while A Level routes use the A* / A / B / C / D / E grade scale. Therefore the calculator is **not yet regression-clean**.
- The branch also received an unverified Mathematics component-69 metadata insertion during that attempt. Audit it against official component data before reusing it; do not assume it is correct.
- The calculator's engine currently uses lowercase `a`–`e` grade ordering. A Level support needs a deliberately modelled grade scale and target-grade UI, not just extra route rows.
- The standalone calculator workflow passing does not override the failing full regression workflow.

Next tasks, in order:
1. Audit every series/route schema: component list, raw maxima, weighting factors, route-specific weighted maximum, threshold keys and grade scale.
2. Separate AS and full A Level grade scales explicitly. Ensure A* is represented and ordered correctly for A Level only; do not silently map it to AS grades.
3. Make validation route-aware: each route must be checked against the maximum derived from its own components and factors.
4. Validate all advertised thresholds as finite integers, descending in the correct grade order, and sourced from the exact published Cambridge threshold table for that series/route.
5. Audit the added June 2026 component metadata (including component 69) against official evidence.
6. Test calculation, target-grade planning, missing marks, edge cases, rounding (.5 rounds up), and unavailable combinations.
7. Make the UI label raw marks, weighted marks, percentage of weighted maximum and PUM distinctly. Do not call weighted-total percentage “PUM”.
8. Add/verify historical series coverage only when the exact thresholds and component routes are grounded in official data. Clearly label estimates for future series; never present estimates as official.
9. Complete desktop/mobile and keyboard/accessibility checks.
10. Re-run both the dedicated calculator workflow and the full StudyHub regression workflow. Only mark complete when both pass.

Required user-facing calculator features from the plan:
- Subject, year and examination-series selection.
- Exact component-combination selection.
- Raw mark entry for each component.
- Weighted marks and grade calculation using the exact published thresholds.
- Clear grade-boundary visualisation.
- Distinguish raw marks, weighted marks and PUM.
- Target-grade mode showing required marks in remaining components.
- AS and full A Level combinations wherever official data supports them.
- Historical data with unavailable combinations clearly identified.
- Future estimates explicitly labelled as estimates.
- Playful, colourful and polished presentation without sacrificing accuracy.

### Milestone 3 — Workload Manager + Mistake Bank

**Status: Design preview only; not implemented as a live tracker.**

Existing page: `useful-tools/workload-manager/index.html`.

The Workload Manager and Mistake Bank are **one connected tool**, not separate applications.

Required structure:
- Subject → paper → chapter → individual syllabus topic/subtopic.
- Use the actual Cambridge syllabus structure. Do not stop at broad chapter names or invent arbitrary subdivisions.
- Expand/collapse chapters and topics.
- Cover the selected syllabuses/papers for Mathematics 9709, Physics 9702 and Computer Science 9618. The actual hierarchy and option/paper combinations must be checked against the relevant syllabus before implementation.
- Each individual topic must have four independent checkboxes:
  1. Syllabus coverage — learned and understood.
  2. Revision — revised the topic.
  3. Topicals — first attempt.
  4. Topicals — second attempt.
- These four states must remain independent. Completing one must not automatically complete another.

Progress dashboard:
- Syllabus coverage percentage.
- Revision completion percentage.
- First topical attempt percentage.
- Second topical attempt percentage.
- Overall preparation progress.
- Roll up from subtopics to chapters, papers and subjects.
- Weight/count individual syllabus subtopics, not just the number of broad chapters. Show transparent denominators and calculation logic.
- Do not use sample percentages as live progress.

Integrated Mistake Bank:
- Create a mistake from the topic it belongs to.
- Categories: **Silly mistake** (careless signs, calculations, units, misreading, skipped steps) and **Real mistake** (understanding gap, unable to start, wrong method or failed application).
- Store question reference, what went wrong, explanation/correct approach and retest status.
- Status flow: New → Reviewed → Successfully retested.
- Link each mistake to its topic.
- Repeated conceptual mistakes should flag the topic for revision.
- Integrate with topical question references later.

Persistence and export:
- Signed-in account persistence with safe local fallback and synchronisation.
- Progress must survive device changes and avoid sync data loss/conflicts.
- Print the complete hierarchy over as many A4 pages as needed, automatically expanded, with checkboxes, progress figures and space for handwritten notes.
- Validate print page breaks and ensure no topic is omitted.

### Milestone 4 — Topical Past Paper Navigator

**Status: Design preview only; no verified catalogue is claimed.**

Existing page: `useful-tools/topical-navigator/index.html`.

Required navigation:
- Subject → Paper → Chapter → Topic → Questions.
- Every result must show year/session, component/paper, question number and available subparts.
- Provide direct links to the original question paper PDF and corresponding marking-scheme PDF.
- Verify every question reference against the actual paper. Never invent a question number, session, component or PDF URL.
- Do not reproduce copyrighted Cambridge papers or marking schemes; link to legitimate source PDFs and keep original question content out of the site's own database unless permission allows it.
- Build and verify catalogue progressively by subject/paper/session. A large catalogue target is not permission to fabricate coverage.
- Integrate with Workload Manager so completed topical sets can update first/second attempt status.
- Allow a question-related mistake to be sent to the linked Mistake Bank topic.

### Milestone 5 — Study Timer

**Status: Design preview only; no working timer yet.**

Existing page: `useful-tools/study-timer/index.html`.

Required functionality:
- Custom countdown of any chosen duration.
- Stopwatch.
- Past-paper mode with subject/paper selection and verified examination duration.
- Year/session presets only where the paper format and duration have been verified.
- Pause, resume, reset and restart.
- Optional end notification.
- Cozy theme: warm lighting and soft colours.
- Cool theme: dark blue/purple gradients and minimal visuals.
- Responsive, readable and distraction-free during longer sessions.
- Session history may be a later enhancement, not a launch requirement.

## 3. Current repository state and release discipline

- Production branch: `main`.
- Current canonical Pages URL: https://jalal2431.github.io/StudyHub/
- Main snapshot checked for this checkpoint: `4e120dd8032c090015797d90329f7e06c845fcdd`.
- The Useful Tools landing page and all four tool areas are already present on main.
- The Workload Manager, Topical Navigator and Study Timer are explanatory design previews; their pages explicitly say their live functionality is not active.
- The Grade Calculator is the only functional tool in the roadmap at this point, and it is the active development priority.
- No production feature from the accidental CS Paper 2 checklist work was merged.
- Do not change or merge subject-learning areas as part of this roadmap without a clearly documented requirement.

### Quarantined accidental work — do not merge

A previous continuation mistakenly switched to Computer Science Paper 2 and created per-section learning outcome checklists. This was outside the user's active Useful Tools plan.

- The accidental branch was `gpt/studyhub-topic-progress-checkpoint`.
- It contains a mix of attempted grade-calculator changes, checkpoint documentation and unrelated CS Paper 2 files.
- Its pull request **#24** was closed unmerged on 5 December 2026: https://github.com/jalal2431/StudyHub/pull/24
- The branch is quarantined as a record of that attempt. Do not merge it, cherry-pick its CS work, or treat its grade-calculator fix as validated.
- The branch's attempted regression fix still failed the full regression run. Reimplement a clean, scoped fix from main after auditing the schema and official data.

## 4. Immediate next work session

Resume at **Milestone 2 — Grade & Component Calculator**.

1. Start from the current main branch, not the quarantined branch or PR #24.
2. Audit the current grade data and engine before editing.
3. Fix the A Level grade-scale and route-maximum model in a clean, focused change.
4. Verify the questionable component-69 insertion against official data before including it.
5. Run the calculator's dedicated tests and full StudyHub regression tests.
6. Finish the calculator UI and responsive/accessibility checks.
7. Update this document with exact files changed, commits, tests and remaining blockers.
8. Publish the completed calculator milestone to main before beginning the Workload Manager.

## 5. Checkpoint update template

Every meaningful checkpoint must record:
- Date/time and branch/commit.
- Active milestone and current subtask.
- Files changed and why.
- What is implemented versus design-only.
- Tests run, exact workflow IDs and pass/fail details.
- Manual desktop/mobile/account/print checks completed or still pending.
- Remaining blockers and next concrete action.
- Any work explicitly out of scope or quarantined.

**Never write “complete” without evidence. Never silently change the roadmap.**

## 6. Live checkpoint — 5 December 2026, late evening PKT

**Active milestone:** Milestone 2 — Grade & Component Calculator  
**Working branch:** `feature/grade-calculator-a-level-support`  
**Open PR:** #25 — https://github.com/jalal2431/StudyHub/pull/25  
**Latest branch commit:** `cc620cee083d6ff8db31a59327bd2982d677c32e`  
**Production main remains unchanged by calculator code.** The only main-branch changes in this continuation are the roadmap/handover documentation.

### Findings and implementation completed on the branch

1. Confirmed that the live calculator page previously loaded `grade-data.js` + `calculator.js` + `app.js`, but the separate Useful Tools workflow tested `data.json` + `engine.js` instead. A green test for the secondary path did not prove the live page worked.
2. Wired the live page to the shared `engine.js`, retaining the richer existing `grade-data.js` route catalogue through a compatibility adapter in `calculator.js`.
3. The live page now loads scripts in this order: `engine.js` → `grade-data.js` → `calculator.js` → `app.js`.
4. Added route-aware labels and target-grade choices: AS uses a–e; A Level uses A*–E. Result heading and result chip identify the selected level.
5. The target planner now uses the shared engine's exact remaining-component weighting logic and returns current raw/weighted subtotals plus component suggestions.
6. The shared engine's syllabus-total rounding follows Cambridge's guide: totals ending in .5 are rounded up; other fractional totals are preserved. Official guide: https://www.cambridgeinternational.org/Images/206374-guide-to-converting-component-marks-into-syllabus-grades.pdf
7. Added missing Mathematics component 69 metadata (maximum 75, factor 1), verified against the official June 2026 Mathematics 9709 table. Official source: https://www.cambridgeinternational.org/Images/761530-mathematics-9709-june-2026-grade-threshold-table.pdf
8. Added route-specific weighted maxima for the June 2026 A Level routes in Mathematics, Physics and Computer Science. This prevents the earlier test error that compared a 250/260/300-mark A Level route with the subject's AS maximum.
9. Added live-path tests for route component references, route maxima, threshold order, AS/A Level grade scales, fractional weighting, A* calculation, target planning and script-load order.
10. Updated `.github/workflows/useful-tools-tests.yml` so the dedicated workflow tests both the secondary data audit and the live calculator path.

### Validation observed

- Full StudyHub regression workflow **47548569243**: **passed**.
- Dedicated Useful Tools grade calculator workflow **47548569228**: **passed**.
- Live calculator integration suite: **20 checks completed**.
- Secondary `data.json` engine/data suite: **18/18 tests passed**.
- Existing wider regression checks, including the 343-check Paper 1 source audit, passed in the same full regression run.

### Official evidence reviewed in this continuation

- Cambridge June 2026 Mathematics 9709 threshold table: https://www.cambridgeinternational.org/Images/761530-mathematics-9709-june-2026-grade-threshold-table.pdf
- Cambridge June 2026 Physics 9702 threshold table: https://www.cambridgeinternational.org/Images/761526-physics-9702-june-2026-grade-threshold-table.pdf
- Cambridge June 2026 Computer Science 9618 threshold table: https://www.cambridgeinternational.org/Images/761508-computer-science-9618-june-2026-grade-threshold-table.pdf
- Cambridge component-mark conversion guide (rounding rule): https://www.cambridgeinternational.org/Images/206374-guide-to-converting-component-marks-into-syllabus-grades.pdf

### Remaining before PR #25 can be merged

- Audit the route catalogue against the official PDFs, especially all A Level linear/staged option rows and each component combination/threshold. The automated checks validate internal consistency, not every source-table transcription.
- Reconcile the secondary `data.json` + `tests.js` dataset with the live `grade-data.js` dataset. The page now uses the latter; `data.json` is still not loaded by the live page. Do not describe both as a single synchronized catalogue.
- Run a real browser acceptance pass on the PR code for desktop and mobile: subject/series/route changes, AS/A Level grade display, A* target dropdown, target suggestions, clearing marks, keyboard navigation and narrow-screen layout. GitHub Actions tests do not replace this.
- Verify all source links open the correct Cambridge PDF and that unavailable subject/series combinations are clearly disabled.
- Only merge PR #25 after the above checks. No calculator code has been merged or deployed yet.

### Next exact action

Continue Milestone 2 only: complete the official route/source audit and browser acceptance. Do not start Workload Manager implementation until the calculator is accepted and published to `main`.

## 7. Latest checkpoint — 5 December 2026, 22:xx PKT

**This section supersedes the working-branch and PR details in section 6.**

- **Active milestone:** Milestone 2 — Grade & Component Calculator.
- **Current feature branch:** `feature/grade-calculator-june-2026-final`.
- **Current PR:** #26 — https://github.com/jalal2431/StudyHub/pull/26
- **PR head:** `6c316717a940118003b26ad28941bb8563d4c508`.
- **PR base:** `main` at `5f7e6b4d31520b87933135c176db0fe42bce6287`.
- PR #26 is open and GitHub reports it as mergeable. It changes 7 files and contains no Computer Science learning-area changes.
- Superseded PR #25 was closed unmerged; its branch is not the active release branch.
- No calculator code has been merged or deployed to production.

### June 2026 official catalogue audit — completed

Compared the live `grade-data.js` route catalogue against Cambridge's official June 2026 threshold PDFs and the official component-weighting guide.

| Subject | AS routes | A Level linear | A Level staged | Total |
|---|---:|---:|---:|---:|
| Mathematics 9709 | 15 | 10 | 27 | 52 |
| Physics 9702 | 8 | 8 | 20 | 36 |
| Computer Science 9618 | 4 | 4 | 11 | 19 |

Added the missing published rows and component metadata, including:
- Mathematics standalone AS components 50, 58 and 59; missing staged A Level combinations; component metadata for 68, 80, 81, 92 and 93.
- Physics standalone AS component 50; missing staged combinations; component metadata for 62, 63, 72 and 73.
- Computer Science standalone AS component 50 and A Level linear 50 + 60 route.
- Confirmed A Level weighted maxima: Mathematics 250 (or 150 for two-component routes), Physics 260 (or 150), Computer Science 300 (or 150).

The A Level route rows and thresholds were checked against the official subject PDFs:
- Mathematics: https://www.cambridgeinternational.org/Images/761530-mathematics-9709-june-2026-grade-threshold-table.pdf
- Physics: https://www.cambridgeinternational.org/Images/761526-physics-9702-june-2026-grade-threshold-table.pdf
- Computer Science: https://www.cambridgeinternational.org/Images/761508-computer-science-9618-june-2026-grade-threshold-table.pdf
- Component maximums and factors: https://www.cambridgeinternational.org/images/206341-syllabus-component-weighting-factors.pdf

The calculation UI clearly distinguishes raw marks, weighted syllabus totals and weighted-total percentage; it labels the percentage as **not a PUM**. The shared calculation engine follows Cambridge's rounding instruction: round up syllabus totals ending in .5 to the nearest whole number, while preserving other fractional totals. Official guide: https://www.cambridgeinternational.org/Images/206374-guide-to-converting-component-marks-into-syllabus-grades.pdf

### Latest CI on PR #26

- Dedicated Useful Tools workflow **47549402355**: passed.
- Full StudyHub regression workflow **47549402341**: passed.
- Live calculator integration tests: **23 checks completed**.
- Secondary `data.json` / `engine.js` tests: **18/18 passed**.
- Full regression also passed the 343-check Paper 1 source audit and the wider existing regression suites.

### Remaining release blockers

1. **Browser acceptance is still pending.** The branch code has not been visually tested in a live browser at desktop and mobile widths. A browser preview attempt was unavailable in this session, so do not claim this QA is complete.
2. Reconcile the secondary `data.json` catalogue with the live `grade-data.js` source. `data.json` is still not loaded by the published page; it must not be described as synchronized with the live catalogue.
3. Finish checking the historical November 2025 and March 2026 route data against their exact official sources. June 2026 route coverage is the completed audit above.
4. Only merge PR #26 after browser acceptance and historical-source review. Then verify the GitHub Pages production site before starting Milestone 3.

### Next exact action

Continue Milestone 2 only. Resolve the browser-preview limitation or arrange an available preview, complete desktop/mobile acceptance, then finish the historical source audit. Do not begin Workload Manager + Mistake Bank until the calculator has passed these checks and is published on `main`.

## 8. Latest historical-route checkpoint — 5 December 2026

**Supersedes the historical-source review status in section 7.**

- **Active branch:** `feature/grade-calculator-june-2026-final`
- **Active PR:** #26 — https://github.com/jalal2431/StudyHub/pull/26
- **Latest head:** `64ebcfe72829a827c628cc9baf39e45750833bf2`
- **PR #26 remains open and mergeable.** PR #25 is closed unmerged.
- No calculator code has been merged or published.

### Historical A Level routes added and source-checked

The official November 2025 and March 2026 PDFs contain A Level routes, so the live catalogue now includes them instead of silently presenting those sessions as AS-only.

| Series | Subject | AS routes | A Level routes | Total |
|---|---|---:|---:|---:|
| June 2026 | Mathematics | 15 | 37 | 52 |
| June 2026 | Physics | 8 | 28 | 36 |
| June 2026 | Computer Science | 4 | 15 | 19 |
| March 2026 | Mathematics | 3 | 11 | 14 |
| March 2026 | Physics | 1 | 8 | 9 |
| March 2026 | Computer Science | — | — | No published session table in the current source set |
| November 2025 | Mathematics | 12 | 35 | 47 |
| November 2025 | Physics | 7 | 26 | 33 |
| November 2025 | Computer Science | 4 | 13 | 17 |

- Added the March 2026 Mathematics and Physics linear/staged combinations and November 2025 Mathematics, Physics and Computer Science linear/staged combinations.
- Added the missing November 2025 Computer Science AS 11 + 22 route.
- Corrected/confirmed Mathematics components 75 and 78 as 125 raw/weighted marks (factor 1), as shown in the official component-weighting guide. This matters for the March/November staged routes.
- Historical A Level route maxima are checked in tests: Mathematics 250, Physics 260, Computer Science 300 for the published routes in these series.
- All route component references are checked against the component metadata; route thresholds are checked for completeness and descending order.

### Official historical sources

- March 2026 Mathematics 9709: https://www.cambridgeinternational.org/Images/758531-mathematics-9709-march-2026-grade-threshold-table.pdf
- March 2026 Physics 9702: https://www.cambridgeinternational.org/Images/758533-physics-9702-march-2026-grade-threshold-table.pdf
- November 2025 Mathematics 9709: https://www.cambridgeinternational.org/Images/749725-mathematics-9709-november-2025-grade-threshold-table.pdf
- November 2025 Physics 9702: https://www.cambridgeinternational.org/Images/749728-physics-9702-november-2025-grade-threshold-table.pdf
- November 2025 Computer Science 9618: https://www.cambridgeinternational.org/Images/749702-computer-science-9618-november-2025-grade-threshold-table.pdf
- Component weighting factors: https://www.cambridgeinternational.org/images/206341-syllabus-component-weighting-factors.pdf

### Latest validation on PR #26

- Dedicated Useful Tools workflow **47550027019**: passed.
- Full StudyHub regression workflow **47550027017**: passed.
- The workflow configuration is now identical on `main` and the feature branch; the live integration test runs on pull requests, avoiding a false failure against the not-yet-updated production code on direct main pushes.
- Live calculator integration suite: **32 checks completed**.
- Secondary `data.json` / `engine.js` suite: **18/18 passed**.
- Wider regression checks, including the 343-check Paper 1 source audit, passed.

### Remaining before merge

1. Browser acceptance remains incomplete. A live preview could not be tested in this session; do not mark desktop/mobile QA as passed.
2. The secondary `data.json` dataset still contains June 2025 data but is not loaded by the live page. Reconcile or explicitly keep it as a separate audit fixture before claiming a unified catalogue.
3. Do not claim five years of grade-threshold coverage: the current live source catalogue covers June 2026, March 2026 and November 2025. June 2025 exists only in the secondary dataset.
4. After browser QA and the data-source decision, merge PR #26, verify the GitHub Pages production page, and only then begin Milestone 3.

### Next exact action

Complete browser acceptance of PR #26 and decide whether June 2025 should be merged into the live catalogue. Keep the project on Milestone 2; do not begin Workload Manager + Mistake Bank yet.


## 9. Release checkpoint — 5 December 2026, after PR #26 merge

**Calculator release:** PR #26 was explicitly approved by the user and squash-merged to `main`.

- PR: https://github.com/jalal2431/StudyHub/pull/26
- Merge commit: `0d9a5662cc9596a618b3435bca90aa14ef90c918`
- Merge result: GitHub confirmed `merged: true`.
- The PR contained the live calculator integration, AS/A Level route-aware grade handling, route catalogue additions, tests and workflow alignment. No CS learning-area files were part of the PR.
- Pre-merge PR checks passed: Useful Tools run `47550027019`; full StudyHub regression run `47550027017`.
- Post-merge `main` push checks also passed: Useful Tools run `47551683225`; full StudyHub regression run `47551683208`.
- The published Pages site is configured from `main`; the merge is therefore the production release commit. Direct browser verification of the deployed page is still outstanding.

### June 2025 secondary dataset decision

Keep `useful-tools/grade-calculator/data.json` as a **separate secondary audit/test fixture** for now. Do not describe it as the live catalogue or synchronized with `grade-data.js`. It contains June 2025 entries, but the live calculator loads `grade-data.js` through the compatibility adapter.

The June 2025 fixture was inspected and its stored route thresholds were checked against the official Cambridge PDFs:
- Mathematics 9709: https://www.cambridgeinternational.org/Images/740340-mathematics-9709-june-2025-grade-threshold-table.pdf — 18 stored routes (10 AS, 8 A Level).
- Physics 9702: https://www.cambridgeinternational.org/Images/740343-physics-9702-june-2025-grade-threshold-table.pdf — 13 stored routes (7 AS, 6 A Level).
- Computer Science 9618: https://www.cambridgeinternational.org/Images/740314-computer-science-9618-june-2025-grade-threshold-table.pdf — 6 stored routes (3 AS, 3 A Level).
- The fixture's route references exist, thresholds are complete and descending, and the stored route values correspond to the published route rows reviewed in those PDFs. This does not make June 2025 available in the live UI.

### Remaining acceptance gap

- Browser Use could not start a public-browser run because the connected browser project reported insufficient credits. This is an environment limitation, not a passed test.
- Do not claim desktop/mobile visual acceptance, interactive browser acceptance, keyboard/screen-reader acceptance or a live Pages smoke test.
- Existing automated suites passed, but they do not replace the missing browser checks.

### Next exact action

Stay on Milestone 2 until a real browser acceptance pass can be completed. Verify the published calculator at desktop and mobile widths, route/series changes, AS and A Level grade displays, target planning, clear/reset behavior, keyboard focus and PDF source links. Once that is accepted, begin Milestone 3 (Workload Manager + Mistake Bank). Do not drift into CS learning-area work.


## 10. Workload Manager + Mistake Bank — first implementation slice

The user instructed ChatGPT to merge the Grade Calculator to main and continue. Work has therefore started on the next Useful Tools workstream while preserving the browser-acceptance gap from the calculator as a documented follow-up.

- Draft PR: https://github.com/jalal2431/StudyHub/pull/27
- Branch: `feature/workload-manager-mistake-bank`
- Latest known branch head: `b9f23e08d03685214c3900bcdeeae2c90a827eab`
- PR is intentionally **draft** and must not be merged yet.

### Implemented on the draft branch
- Replaced the illustrative Workload Manager preview with an interactive topic tracker.
- Added a source-mapped AS syllabus hierarchy with **85 individual topics**:
  - Mathematics 9709, syllabus 2026–2027: Paper 1 Pure Mathematics 1 and Paper 4 Mechanics (13 topics).
  - Physics 9702, syllabus 2025–2027: shared AS theory topics for Papers 1 and 2, plus Paper 3 Advanced Practical Skills (42 topics).
  - Computer Science 9618, syllabus 2027–2029: AS Paper 1 sections 1–8 and Paper 2 sections 9–12; Graphics and Sound are separate Multimedia items (30 topics).
- Four independent progress stages per topic: learned, revised, first topical attempt, second topical attempt.
- Mistake Bank supports silly/execution vs conceptual/method mistakes, question references, issue/correction notes, reviewed/retested states, and a derived flag after repeated unresolved conceptual mistakes on a topic.
- Local browser storage, JSON backup export and print-friendly checklist.
- Useful Tools CI updated to test the syllabus data structure and JavaScript syntax.

### Validation and known gaps
- Initial PR CI run `47552227065` passed the grade calculator regression/integration suites, the workload hierarchy test at the earlier 84-topic revision, and syntax checks.
- After that run, the catalogue was refined to 85 topics and the overall dashboard was changed to aggregate all subjects. The latest head has **not** yet received a fresh CI run; do not claim current-head CI passed.
- No cloud sync is implemented yet. The page explicitly says progress is currently stored on this browser only.
- Mistake Bank is currently local-only as well.
- Browser acceptance remains outstanding. Browser Use could not launch due insufficient project credits; local Chromium also could not navigate to the public Pages URL because the environment returned `ERR_BLOCKED_BY_ADMINISTRATOR`.
- The initial syllabus topic map uses official Cambridge AS syllabus sources. A further pass is still needed to verify every nested learning outcome against the source documents and refine the practical-skill checklist.

### Next exact actions
1. Run fresh CI on the latest PR #27 head and resolve any failures.
2. Finish cloud persistence and guest-to-account import using a new owner-scoped schema; do not alter existing Physics, Maths, CS tables or shared auth/profile structures.
3. Add browser-level interaction tests for checkboxes, subject/paper filters, mistake creation/status transitions, backup export and print behavior.
4. Complete browser acceptance when a browser environment is available.
5. Only then mark PR #27 ready and merge it.


## 11. Workload Manager + Mistake Bank — merged to main

This section supersedes the earlier draft-only status in section 10.

- PR #27: https://github.com/jalal2431/StudyHub/pull/27
- Merged via squash on 5 December 2026.
- Merge commit: `ebf82cae0fd6e78a29757c03efcec918c72b2088`
- Source branch head at merge: `f359c7e3faba02cd023e863cd266f60483a11673`
- Main now contains the interactive Workload Manager + Mistake Bank.

### Delivered
- 85 AS syllabus topics:
  - Mathematics 9709 (2026–27): P1 and Mechanics, 13 topics.
  - Physics 9702 (2025–27): shared AS theory for P1/P2 plus P3 practical, 42 topics.
  - Computer Science 9618 (2027–29): AS P1 sections 1–8 and P2 sections 9–12, 30 topics.
- Four independent stages per topic: learned, revised, topical attempt 1, topical attempt 2.
- Roll-up progress dashboard; subject and paper filters.
- Mistake Bank with silly/execution vs conceptual/method categories, question references, issue/correction notes, reviewed/retested statuses, and deletion tombstones.
- Device-local guest saving, JSON backup export and print-friendly checklist.
- Existing StudyHub Supabase Auth login/create-account UI on the page.
- Cloud snapshot sync with guest-to-account merge, account switching isolation, per-stage timestamps, conflict-aware merge, and compare-and-swap updates.
- A render-time state mutation bug was found by browser tests and fixed: displaying topics no longer creates fake empty progress records.

### Supabase live project changes
- Project ref: `zdsxfiswxneufjhvpgug`.
- Applied migration `20261205182611_workload_snapshots`: dedicated `public.workload_snapshots` table with user_id PK/FK to auth.users, JSONB payload, object check, 1 MB payload size check, and updated_at.
- RLS enabled with separate owner-only SELECT/INSERT/UPDATE/DELETE policies using `auth.uid() = user_id`.
- Revoked all table privileges from `anon`; granted CRUD to `authenticated` subject to RLS.
- Applied migration `20261205183000_workload_snapshot_updated_at`: server-side `clock_timestamp()` trigger on updates for CAS concurrency tokens.
- Verified RLS enabled, anon SELECT false, authenticated CRUD true, and timestamp trigger exists.
- Existing Maths, Physics and CS tables and policies were not altered.
- Reproducible SQL files:
  - `source/useful-tools/supabase/migrations/20261205182611_workload_snapshots.sql`
  - `source/useful-tools/supabase/migrations/20261205183000_workload_snapshot_updated_at.sql`

### Validation
- PR CI run `47554725983` passed before merge.
- Grade calculator data regression suite passed; live calculator integration suite had 32 checks on PR.
- Workload syllabus structure test passed: 85 topics.
- Workload sync merge tests passed: 8 scenarios.
- Playwright browser suite passed: 23 checks, including topic rendering, no fake progress mutation, local save, filters, mistake lifecycle, export, print, guest import, preservation of pre-existing cloud progress, sign-out, and account isolation.
- Post-merge push workflow `47554821972` was still in progress at the last check; fetch its final status before calling post-merge CI complete.

### Remaining limitations / acceptance
- Playwright tests use a mocked Supabase client. They validate the UI and merge behavior but do not authenticate against a real user account.
- Browser Use project still reports insufficient credits. Web open could not access the GitHub Pages URL, and container network DNS is unavailable. Therefore public Pages visual smoke test and real-account sign-in remain unverified. Do not claim they passed.
- Supabase security advisor reports the existing project-level warning `auth_leaked_password_protection` (leaked-password protection disabled). This setting was not changed because it affects the shared Auth project.
- The full nested syllabus learning-outcome audit is still due; current list is a structured first-pass map, not a claim that every sub-bullet is separately tracked.

### Next
1. Verify post-merge CI run `47554821972`.
2. Verify GitHub Pages deployment when the environment can reach the published URL.
3. Then begin the next Useful Tools milestone: Topical Navigator. Keep any real-account sign-in acceptance gap documented.


## 12. Topical Navigator — phase 4 started

The Workload Manager is merged and its post-merge checks passed. The next Useful Tools milestone is now active.

- Active branch: `feature/topical-navigator` (created from current `main`).
- Existing page: `useful-tools/topical-navigator/index.html` is still a design preview; it has no working filters, question list or direct PDF actions yet.
- Existing paper source catalogue: `past-papers/catalogue.js` and `past-papers/catalogue-tests.js`.
- The existing catalogue already covers the 2016–2025 archive for Mathematics 9709, Physics 9702 and Computer Science (9618 from 2021 onward, legacy 9608 before 2021), across available May/June, October/November and February/March sessions. It provides direct PapaCambridge QP/MS PDF URLs and CS insert links for listed combinations. It has a tested single-source URL manifest.
- Do not rebuild or duplicate this catalogue. Reuse `StudyHubPaperCatalogue` and `StudyHubPaperSubjects`.
- The Workload Manager syllabus data at `useful-tools/workload-manager/workload-data.js` is the canonical current topic tree for the navigator filters. Reuse the topic IDs rather than inventing a parallel taxonomy.

### Core implementation goal
Build a working topic-first navigator: Subject → paper → chapter → individual syllabus topic → verified question references. Each question record should show the exact paper code, session, component, question number/subpart, and open the matching QP and MS PDFs. Link the selected topic back to Workload Manager progress and Mistake Bank where practical.

### Important accuracy/copyright rules
- Existing catalogue entries identify papers/components, not individual question-to-topic mappings. Do not pretend that a paper-level link is a verified topical question mapping.
- Only add a question reference after checking the actual paper content and syllabus objective. If a mapping is uncertain, label it as unverified or leave it out.
- Do not copy question wording, paper scans or marking-scheme content into StudyHub. Store only metadata (paper/session/component/question/subpart/topic IDs) and link to the source PDFs.
- Aim for the user's requested large archive by reusing the existing 10-year paper catalogue, then grow the verified topic map in clearly labelled batches. Start with one subject/paper slice and expand systematically.

### Current next actions
1. Audit the existing catalogue's available sessions/components and run its regression tests before integrating it.
2. Design a topic-map schema that joins workload topic IDs to catalogue records and exact question numbers.
3. Build working subject/paper/chapter/topic filters and verified QP/MS links.
4. Add tests for every mapping: topic ID exists, paper record exists, QP/MS are direct HTTPS PDFs, and question references are valid/non-empty.
5. Add browser tests for filters, results, direct QP/MS actions and Workload Manager links.
6. Keep the public Pages visual smoke test and real-account auth acceptance gaps documented until the browser environment can reach the deployed site.

### Workload Manager post-merge follow-up
- Main merge commit: `ebf82cae0fd6e78a29757c03efcec918c72b2088`.
- Post-merge run `47554821972` passed.
- Follow-up copy correction commit: `4a2de63b740d15102e449558b0ae76e7d18355a0` updated the Workload Manager footer to accurately say guest data is local and signed-in data syncs to the account. Its post-merge run `47554908755` passed.
- Landing-page status correction commit: `ed77fe8d64bd26c480f3127f6812932a455962d0` marks Workload Manager as Available and advertises 85 topics, cloud sync and backup. Its push run had not appeared at the last check.


## 13. Topical Navigator implementation checkpoint

This supersedes the initial preview-only status in section 12.

- Current release branch: `feature/topical-navigator-release`.
- Current PR: https://github.com/jalal2431/StudyHub/pull/29 (draft).
- Previous PR #28 was closed because its base branch had become dirty; PR #29 carries the same work on a fresh branch from current main.
- The Useful Tools landing card now marks Topical Navigator as Available within the PR branch; merge only after final CI passes.

### Implemented
- Working filters: subject, syllabus paper, component, chapter, individual topic, year, session and text search.
- Reuses `StudyHubPaperCatalogue` and the canonical Workload Manager topic tree; no duplicated paper archive.
- Existing catalogue regression checks 965 direct QP/MS PDF component records from the 2016–2025 archive.
- Adds **225 question references** with QP/MS links:
  - Physics 9702: 211 chapter-level question references across available 2021, 2024 and 2025 Paper 1/2 components.
  - Maths 9709: 7 topic-level references in May/June 2025 Paper 12 (Q1, Q2, Q3, Q8–Q11).
  - CS 9618: 7 topic-level references in May/June 2025 Paper 12 (Q1–Q7).
- Mapping source is stored on each record; QP/MS URLs come from the existing catalogue.
- Unmapped topics show an explicit no-verified-match state; full-paper archive links are kept separate from topic-specific question references.
- Pre-2021 CS 9608 is labelled legacy and never mapped to current 9618 topics.
- A question-result handoff opens Workload Manager at the selected topic and opens Mistake Bank with the exact paper/question reference prefilled.
- Shared catalogue JS now guards its finder-specific DOM initialization so it can also expose data to Topical Navigator.

### Validation in current branch
- Catalogue regression: 965 direct paper records.
- Topical map test: 225 references validated against the catalogue and Workload Manager taxonomy.
- Workload Manager browser suite: 22 checks.
- Topical Navigator browser suite: 36 checks.
- Workload cloud merge suite: 8 scenarios.
- PR #29 workflow run `47557027685` was still installing Playwright at the last check; fetch its final status before marking PR ready or merging.

### Coverage limitations
- 225 mapped question references do not mean all 965 paper records are topic-mapped. The archive is larger than the current verified map.
- Some Physics 2022–2023 component variants lack matching QP/MS records in the current catalogue; no question mappings were added for those variants.
- Physics references are chapter-level, not exact subtopic-level. Maths and CS use topic-level mapping for the small verified slices described above.
- Public Pages visual QA and real-account Supabase sign-in remain unverified due browser/network access limits. Workload browser tests use a mock Supabase client.
- Do not claim complete 10-year topic mapping. Continue expanding verified batches after this initial release.

### Next actions
1. Wait for PR #29 CI run `47557027685` to finish and fix any failure.
2. Mark PR #29 ready and merge only after all checks pass.
3. Verify the GitHub Pages deployment when reachable.
4. Then start Useful Tools Milestone 5: Study Timer.


## 14. Topical Navigator published; Study Timer phase started

### Topical Navigator publication
- PR #29 merged: https://github.com/jalal2431/StudyHub/pull/29
- Main merge commit: `b099ac46a82b096313890d167c0c0172acb314ed`
- Post-merge full regression workflow `47557202742` passed.
- Post-merge Useful Tools workflow `47557202824` passed, including the 225-reference topical data validation, 22 Workload Manager browser checks and 36 Topical Navigator browser checks.
- Topical Navigator is marked Available on the Useful Tools dashboard.
- Public Pages visual smoke test and real-account Supabase sign-in are still unverified due browser/network access restrictions.

### Study Timer — active implementation
- Branch: `feature/study-timer`
- Draft PR #30: https://github.com/jalal2431/StudyHub/pull/30
- Replaces the preview with three modes: Focus countdown, Past Paper countdown, Stopwatch.
- Focus presets 25/50/90 minutes plus custom duration 1 minute–12 hours.
- Seven official paper duration presets:
  - Maths 9709: P1 110 min, P4 Mechanics 75 min; syllabus 2026–27.
  - Physics 9702: P1 75 min, P2 75 min, P3 120 min; syllabus 2025–27.
  - CS 9618: P1 90 min, P2 120 min; syllabus 2027–29.
- Each paper mode links to the current official Cambridge syllabus PDF.
- Uses wall-clock deadlines for countdown accuracy when backgrounded; running state persists across refresh.
- Completed focus/paper sessions are stored locally with daily totals and recent history.
- Optional browser completion notifications; no audio.
- Cozy/Cool themes.
- Timer data tests validate all seven durations and their Workload Manager routes.
- Browser suite includes fake-clock tests for pause/resume, background time, refresh persistence, completion, notifications, official paper presets, stopwatch and theme/history.
- Timer and history remain device-local; no cloud sync is claimed.

### Current CI
- Timer PR run `47557609496` passed calculator, workload, cloud merge, paper catalogue, topical map and timer duration data checks. Playwright installation was still running at last check; wait for Workload Manager, Topical Navigator and Study Timer browser tests to finish.
- Do not merge PR #30 until all browser tests pass and any failures are fixed.

### Next
1. Finish PR #30 browser tests and resolve any failures.
2. Mark PR #30 ready and merge only after all checks pass.
3. Verify GitHub Pages when reachable.
4. Useful Tools roadmap is then complete for the four tool pages; audit the shared landing page and perform a final end-to-end review before adding new features.


## 15. Study Timer published; four-tool roadmap implementation complete

This supersedes the draft status in section 14.

- Study Timer PR #30 merged: https://github.com/jalal2431/StudyHub/pull/30
- Main merge commit: `2acdce982ad7ed65383ede5d3edf8c66c36047c7`
- Post-merge Useful Tools workflow `47557839214` passed.
- Study Timer is marked Available on the Useful Tools dashboard.
- All four Useful Tools cards now show Available:
  1. Grade & Component Calculator
  2. Workload Manager & Mistake Bank
  3. Topical Past Paper Navigator
  4. Study Timer

### Study Timer validation
- Seven official paper-duration presets validated.
- Workload Manager browser suite: 22 checks.
- Topical Navigator browser suite: 36 checks.
- Study Timer browser suite: 35 checks.
- Post-merge Useful Tools workflow also passed workload data/sync tests, 965-paper catalogue regression, 225-reference topical map validation and JavaScript syntax checks.

### Final audit status
- GitHub main contains all four tool pages and their script references.
- Useful Tools landing page shows all four as Available.
- Workload Manager cloud table/RLS and cloud merge logic are implemented; the test suite uses a mocked Supabase client. Real-user account sign-in and cross-device acceptance have not been completed.
- Timer settings and session history are local-only by design.
- Public GitHub Pages smoke test could not be completed: web open reports the published URLs are inaccessible, Browser Use previously lacked credits, and container networking is blocked. Do not claim that the live deployed UI has been visually checked.
- The Topical Navigator has 965 direct QP/MS catalogue component records and 225 verified question mappings; it does not claim all 965 papers are individually mapped.

### Next recommended work
1. Perform a final end-to-end review when the public Pages site is reachable, including real account sign-in and cross-device Workload Manager sync.
2. Continue expanding the topical question map in verified batches, especially Maths/CS and missing Physics variants.
3. Do not start another Useful Tools feature merely to extend the roadmap; the four planned tool pages are now implemented and published. Prioritize QA and mapping completeness.


## 16. Topical question bank expansion and syllabus-selector QA — active PR work

This section supersedes the 225-reference coverage figures in section 15 for the new branch only. Main/production remains at the 225-reference release until this work is merged.

- Active branch: `feature/topical-question-bank-expansion`.
- Latest branch commit at this checkpoint: `85fbd9ebd381fbaa3dd28ccc6c8c94ee3dc53107`.
- PR is to be opened as a draft after this checkpoint.
- No production deployment has been made from this branch.

### Question-map expansion

- Expanded StudyHub's own question-reference map from 225 to **284** entries, all with source URLs and matched to the existing QP/MS catalogue:
  - Physics 9702: **217** chapter-level references.
  - Mathematics 9709: **46** topic-level references.
  - Computer Science 9618: **21** topic-level references.
- Maths:
  - Paper 1 / component 12: M/J 2023, 2024 and 2025.
  - Mechanics / component 42: M/J 2024 and 2025.
- Physics:
  - Added 9702/24/O/N/25 chapter-level mappings after checking the published paper question/topic index.
  - Existing 2021, 2024 and 2025 chapter-level map retained; no subtopic precision is claimed.
- Computer Science:
  - Paper 1 / component 12: M/J 2023 and 2025.
  - Paper 2 / component 21: M/J 2025.
- StudyHub stores syllabus IDs, question numbers, component/session metadata and source links only. No question wording, paper scans or mark-scheme content is copied.
- Question-level mapping tests now expect 284 entries and validate each mapped topic/chapter against Workload Manager's syllabus data and each paper against the existing catalogue.

### Syllabus selector clarity and tests

The underlying Workload Manager syllabus data already contains all three AS subject trees. The branch adds a visible per-paper coverage line and browser assertions for the selectors:

- Maths P1: 1 chapter / 8 topics.
- Maths Mechanics: 1 chapter / 5 topics.
- Physics AS theory: 11 chapters / 31 topics.
- CS Paper 1: 8 chapters / 18 topics.
- CS Paper 2: 4 chapters / 12 topics.

This is intended to distinguish a missing syllabus selector from a syllabus that exists but does not yet have many StudyHub question mappings.

### Large external topical banks

Added a separate section labelled as external practice, distinct from StudyHub's verified question matches:

- Maths 9709: PrepWithTee reports 4,900 questions across 36 chapters (2010–2026).
- Physics 9702: Pastopic reports 2,372 questions overall, including 1,931 AS questions.
- CS 9618: PrepWithTee reports 2,385 questions across 20 chapters (2015–2026).

These are external independent sources, not StudyHub-owned or StudyHub-verified mappings. The page labels them accordingly and reminds users to check syllabus year and paper route.

### QA / browser tooling

- Added Playwright checks for all subject syllabus selectors, Maths P1 and Mechanics mappings, CS P1 and P2 mappings, and existing filter/QP/MS/Mistake Bank behaviour.
- Updated the Useful Tools workflow pull-request path filters so topical-navigator and paper-catalogue changes actually trigger CI. Previously the PR filter omitted these paths.
- Browser Use's hosted browser run currently reports insufficient project credits. Browserless public search was usable; direct Pastopic page reading hit its Vercel security checkpoint. Web-indexed paper pages were used only where the visible question-to-topic labels were explicit.
- CI has not yet been run for this branch at this checkpoint. Do not call the browser tests passed until the new PR workflow completes.
- Public GitHub Pages visual QA and real-account Supabase sign-in/cross-device sync remain unverified.

### Next actions

1. Open draft PR and wait for all Useful Tools regression jobs.
2. Fix all map/data/browser-test failures before marking the PR ready.
3. Check the live deployed page after merge; do not claim visual acceptance if the browser service cannot access it.
4. Continue growing the internal map with source-backed question lists, prioritising more Maths/Mechanics and CS components and additional Physics variants. Keep external banks clearly separate from StudyHub-verified mappings.


## 17. Latest checkpoint — expanded bank, browser QA and Supabase audit

This section supersedes section 16's 284-reference count and earlier CI status.

- Active draft PR: [#31 — Expand Topical Navigator question bank and syllabus coverage](https://github.com/jalal2431/StudyHub/pull/31).
- Branch: `feature/topical-question-bank-expansion`.
- Current branch head before this documentation-only checkpoint: `eaa0f7113b4fe0843a9e1befb6d5a386186811cb`.
- Production/main is unchanged; the current live page still has the prior 225-reference map. Do not describe this branch as published.

### Current internal mapping count

- **295** StudyHub-owned question references, with metadata/source URLs only:
  - Physics 9702: **217** chapter-level references.
  - Mathematics 9709: **57** topic-level references.
  - Computer Science 9618: **21** topic-level references.
- Maths P1 component 12 now includes M/J 2023–2025 and F/M 2025; Mechanics component 42 includes M/J 2024–2025.
- CS P1 component 12 includes M/J 2023 and 2025; CS P2 component 21 includes M/J 2025.
- Physics 9702/24 O/N 2025 was added at chapter-level.
- Every mapping is checked against the current Workload Manager taxonomy and the existing paper catalogue. Question text and scanned papers are not copied.

### Large external banks

The Navigator now links to clearly labelled independent external banks, separate from StudyHub's own 295 references:

- Maths 9709: PrepWithTee reports 4,900 questions across all 9709 papers and 36 chapters, including P1 and Mechanics.
- Physics 9702: Pastopic reports 2,372 questions overall, including 1,931 AS questions.
- CS 9618: PrepWithTee reports 2,385 questions across 20 chapters and AS/A Level papers.
- Paperstreak reports 14,890 questions across 928 papers (2016–2025), including Maths P1/Mechanics, Physics AS and CS AS. It is free without sign-up; its topic tags are automated and spot-checked, not manually verified one by one.

These counts belong to the external providers, not StudyHub's internal map. Check syllabus year and paper route before use.

### Syllabus-selector UX and browser tests

Underlying Workload Manager taxonomy includes all three subjects. The PR shows live chapter/topic counts for the selected paper and tests:

- Maths P1: 1 chapter / 8 topics.
- Maths Mechanics: 1 chapter / 5 topics.
- Physics AS theory: 11 chapters / 31 topics.
- CS P1: 8 chapters / 18 topics.
- CS P2: 4 chapters / 12 topics.

Run 107 at commit `a51f231716cd0f915617d4c2e8aa2b7fbcd397ee` passed all Useful Tools jobs, including map validation and all Playwright suites. A small follow-up edit added Paperstreak coverage details to the external-bank note; run 108 for the current code is still in progress at this checkpoint. Do not treat run 107 as validating the final HTML-only follow-up until run 108 completes.

Browserless successfully read the published GitHub Pages page. Browser Use interactive automation still reports insufficient project credits, so Playwright CI is the interaction test route. The published page is still the older main-branch version until PR #31 is merged.

### Supabase audit

Read-only audit of the connected StudyHub Supabase project:

- 26/26 public tables have Row Level Security enabled.
- No `anon` table grants were found.
- The `workload_snapshots` table has owner-scoped select/insert/update/delete policies, authenticated-role grants, a unique `user_id` key, and a before-update `updated_at` trigger.
- No database schema changes were made during this audit.
- Supabase Security Advisor reports one Auth warning: leaked-password protection is disabled. Supabase documentation says this feature is available on Pro and above. The connected Supabase tools do not expose the Auth setting itself, so it remains a dashboard follow-up; do not claim it is enabled.
- Real-user sign-in and cross-device sync still need a real browser/account acceptance test. CI's simulated auth tests are not proof of live Auth success.

### Next actions

1. Wait for run 108 on the current PR head and fix any failure.
2. Continue expanding internal mappings with source-backed paper question lists, especially more Maths/Mechanics and CS sessions and additional Physics variants.
3. Keep the external banks clearly separated from StudyHub-verified matches.
4. Only after the user-requested scope is complete and final checks pass, merge/publish and then move to the next Useful Tools milestone.


## 18. Latest checkpoint — component-filter removal and Maths syllabus hierarchy fix

- Date: 6 December 2026 (PKT); active draft PR #31, branch `feature/topical-question-bank-expansion`.
- Latest verified branch head: `739e14f8161ccbe2ccbe9ae061ab0e6e923bd81c`.
- Internal map remains **313 references**: Physics 217 chapter-level, Maths 67 topic-level, CS 29 topic-level. This branch is not yet merged; production remains at 225.
- User-requested UX corrections implemented on the PR branch:
  - Removed the Component selector entirely. Question and full-paper results now include every available component for the selected subject/paper; the year and session filters remain.
  - For Maths P1, the eight actual syllabus areas (Quadratics, Functions, Coordinate geometry, Circular measure, Trigonometry, Series, Differentiation and Integration) are presented directly in the main Chapter selector as syllabus-topic choices. The duplicate finer-topic selector is hidden because the current official taxonomy does not provide another subtopic level for these areas.
  - Maths Mechanics retains its chapter plus five individual topics. Physics and CS retain their chapter/topic hierarchy.
  - Maths P1 coverage text now reports eight syllabus topics available as chapter selections.
- Changed files: `useful-tools/topical-navigator/index.html`, `topical-navigator.js`, `topical-browser-tests.js`.
- Regression tests were updated to assert no component control, Maths P1's eight direct syllabus-area choices, and all-component question results. Current GitHub Actions run **47559910067** for head `739e14f` is pending; do not claim these changes passed CI until it completes.
- Earlier run **47559305884** passed for the previous PR head `d5443ce`; it does not validate the new UX edits.
- No merge, deployment, Supabase change, or production mutation. Browser Use remains credit-limited; real-account auth and public Pages visual QA remain unverified.

### Next actions

1. Inspect run 47559910067 and fix any failing browser assertions or syntax issues.
2. Reconcile PR description and checkpoint docs after the final tests pass.
3. Continue source-backed internal question mapping expansion, especially more Maths/Mechanics sessions, CS components and Physics variants. Keep external bank counts separate.
4. Keep PR #31 draft and wait for the owner's explicit approval before merging; do not deploy independently.


## 19. Current checkpoint — 8 December 2026, after PR #153

This section supersedes older “active milestone” and draft-PR instructions above where they conflict with the current mainline.

### Repository state
- Production branch: `main`.
- Production site: https://jalal2431.github.io/StudyHub/
- Code checkpoint: `c96b31d97cf5c02546ce7ce59ab385325119bd6d`.
- PR #31 (Topical Navigator expansion and filter/hierarchy fixes) is merged; its merged commit is `ca910394da9828faa0dcde4aaa3fd19cb60821b1`.
- PR #152 corrected the Useful Tools reference and indexed-paper counts; merge commit: `1983ea5ce88bdd1a464dd16074058fe3b8b2eec7`.
- PR #153 corrected the remaining stale topic-count and archive-year labels; merge commit: `c96b31d97cf5c02546ce7ce59ab385325119bd6d`.

### Verified data totals — keep the units distinct
- StudyHub topical map: **3,678 question references** — Physics 2,296; Mathematics 823; Computer Science 559.
- Paper Finder catalogue: **1,086 indexed paper components**. These are component records, not individual PDF files.
- Current Workload Manager AS syllabus tree: **92 topics** — Mathematics 13; Physics 49; Computer Science 30.
- The requested 2020–2026 AS Maths/Physics inventory is a separate subset: **257 components and 3,119 question/task references**. All 257 components have been externally reconciled against the expected released component inventory and reviewed question-by-question against their QPs and matching MSs. See `question-vault/2020-2026-as-component-matrix.md` and the year-specific reports.
- The Paper Finder catalogue currently spans indexed years **2016–2026**. This means available indexed sessions in that range, not that every possible session or unreleased 2026 O/N paper is present.
- May/June 2020 remains cancelled and excluded from official-sitting inventory; any separately listed material must be explicitly practice-only. October/November 2026 is not represented with placeholders because it was not released at this checkpoint.

### PR #153 — live metadata correction
- Removed stale “85 syllabus topics” and replaced it with a count derived from the current Workload Manager data.
- Removed stale “2016–2025” labels and the inaccurate “ten-year archive” wording. Both the Useful Tools card and Topical Navigator now derive the displayed year range from the actual Paper Finder catalogue.
- The Useful Tools landing page continues to derive topical question references and indexed paper-component totals from their source data.
- Added browser assertions that compare each displayed count/range with the loaded source data.
- PR #153 was merged after its full Useful Tools workflow passed: run **48129163468** (PR regression, including Workload Manager, Topical Navigator and Study Timer Playwright browser suites).
- Post-merge main push regression for `c96b31d` completed successfully: run **48129365674** (all job steps passed, including Workload Manager, Topical Navigator and Study Timer browser acceptance suites).

### Next actions
1. Verify the GitHub Pages deployment for `c96b31d` when a public-site browser check is available; it has not been independently confirmed in this session.
2. Continue auditing the site for stale hardcoded counts, years, paper/variant labels and mismatches between displayed figures and underlying data.
3. Keep source verification and all-variant coverage as the standard for any further topical-map expansion. Do not invent unreleased papers or missing variants.
4. Public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance remain unverified unless a working browser session completes them.


## 20. Current checkpoint — 9 December 2026, after PR #154

This is the newest continuation checkpoint. It supersedes earlier active-task notes and historical handovers where they conflict.

### Mainline and PR status
- Current production branch: `main`.
- Latest code merge: PR **#154**, commit `588208b4796476ba60f89103c38f54e1e092c222`.
- PR #154 removes stale provider-reported totals, chapter counts and the 2016–2025 range claim from the external topical-bank cards and Paperstreak note. All four provider links remain. The cards now describe the resources without presenting changeable third-party counts as StudyHub-verified facts.
- The PR also removes obsolete “ten-year” wording from the catalogue workflow/test messages, and replaces a hardcoded provider-count summary in the catalogue test with a breakdown calculated from the actual records.
- Full pre-merge Useful Tools workflow **48154773251** passed on the PR head. The Topical Navigator browser suite reported **305 checks passed**. Workload Manager, Study Timer, calculator, catalogue, topical-map and syntax steps also completed successfully.
- Post-merge Useful Tools regression **48154987579** and full StudyHub regression/exam-reference workflow **48154987318** both completed successfully for `588208b`. Public GitHub Pages visual deployment verification remains outstanding.

### Reconciled live data totals
- Topical map: **3,678 verified question references** — Physics 2,296; Mathematics 823; Computer Science 559.
- Paper Finder: **1,086 direct-PDF component records**. The latest test now derives provider totals from the actual catalogue instead of hardcoding them: **1,073 PapaCambridge, 6 AskZ and 7 Dynamic Papers** (sum = 1,086).
- Workload Manager: **92 AS syllabus topics** — Mathematics 13; Physics 49; Computer Science 30.
- Agreed 2020–2026 AS Maths P1/P4 + Physics P1/P2/P3 subset: **257/257 components and 3,119/3,119 question/task references** reviewed. O/N 2026 remains pending release and is not fabricated.

### Quality-control findings
- The old catalogue test log claimed 1,068 PapaCambridge + 7 Dynamic Papers + 6 AskZ records, which summed to 1,081 despite the actual 1,086-record catalogue. This was a stale hardcoded breakdown, not missing catalogue records. The test now computes the breakdown from the live catalogue data and checks that provider totals sum to the full component count.
- External bank figures are now deliberately not frozen into StudyHub UI. Provider catalogues, prices/access terms, question totals and syllabus coverage can change; users are directed to verify those on the provider site.
- Current Topical Navigator archive range is derived from the Paper Finder catalogue; it should not be replaced with a manually typed year range.
- No question mappings, paper catalogue entries, QP/MS URLs or user progress data were changed in PR #154.

### Next actions
1. Public Pages visual smoke testing remains the outstanding release check; perform it when a browser session is available.
2. Continue a targeted audit for stale hardcoded numbers, old archive-year claims, old syllabus labels and outdated component/variant descriptions in active UI and tests. Treat historical dated audit notes as history, not current product copy.
3. Maintain exact source-backed, all-variant verification for any new AS Maths/Physics additions. Do not invent unreleased papers or infer missing variants.
4. Keep public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance marked unverified until a working browser/account session completes them.
5. Keep ChatGPT and Claude as the only active AI contributors; Cursor/AlphaCode automation remains retired. Do not restart setup work or introduce extra agents.


## 21. Current checkpoint — 9 December 2026, after PR #155

### Latest merge and regression
- PR **#155 — Assert complete 2021–2026 AS Computer Science coverage** merged to `main` as `3edb240032b1831cd31223e023b1c95ce2eda447`.
- It adds aggregate assertions that current-syllabus 9618 AS Paper 1/Paper 2 has **66 catalogue-listed components and 522 mapped question references** across 2021 through the released M/J 2026 series. Legacy 9608 is excluded.
- Pre-merge Useful Tools workflow **48155537633** passed. This includes the topical-map validation step and all Workload Manager, Topical Navigator (305 browser checks), Study Timer, calculator, catalogue and syntax steps.
- Post-merge Useful Tools regression **48155783433** completed successfully for this commit (all steps passed, including Workload Manager, Topical Navigator and Study Timer browser suites).

### Reconciled AS coverage
- 9709 Maths P1/P4 + 9702 Physics P1/P2/P3, 2020–2026 released scope: **257 components / 3,119 question/task references**, all question-level reviewed.
- 9618 current-syllabus CS P1/P2, 2021–released M/J 2026: **66 components / 522 references**.
- Combined current-syllabus AS scope: **3,641 references**.
- Global Topical Navigator: **3,678 references** (Physics 2,296; Maths 823; CS 559), including 37 legacy 9608 references outside the current-syllabus CS total.
- O/N 2026 CS is not released at this checkpoint and remains excluded; no placeholders.

### Audit-document correction
- Added a 9 December superseding reconciliation to `question-vault/2020-2026-as-structural-audit.md`. Its 7 December snapshot remains preserved as historical evidence, but its 252/3,052 Maths/Physics and 521 CS totals are superseded by the final 257/3,119 and 66/522 totals.
- The new test prevents the old 521 CS figure from silently returning.

### Next
1. Public Pages visual deployment QA remains outstanding; perform it when a browser session is available.
2. Continue only the targeted audit of active UI/test metadata and source-backed paper coverage. Do not begin A2 expansion unless the user explicitly changes the AS-first scope.
3. Preserve the all-variant QP/MS verification standard; never infer missing or unreleased papers.


## 22. Current checkpoint — 9 December 2026, after PR #156

### Exact CS catalogue-to-map reconciliation guard
- PR **#156 — test: enforce exact CS AS catalogue variant coverage** merged to `main` as `9aa7867a9a596e71973182dc11b4055297ad9d7e`.
- Added a set-equality regression assertion in `useful-tools/topical-navigator/topical-map-tests.js`: every current-syllabus 9618 AS P1/P2 component mapped for 2021–2026 must match the corresponding component set in `past-papers/catalogue.js`, with no missing catalogue variants and no extra mapped variants.
- Existing assertions remain: **66 components / 522 question references** for current-syllabus 9618 AS P1/P2. The change is test-only; it does not alter any paper mappings, question references, QP/MS URLs or user progress.
- Useful Tools regression workflow **48157573585** completed successfully. The catalogue/map validation, Workload Manager browser suite, Topical Navigator browser suite and Study Timer browser suite all passed, along with calculator and syntax checks.
- PR #156 was merged only after the full workflow passed and GitHub reported the PR mergeable/clean.

### Active UI metadata audit
- Rechecked the current Topical Navigator external-bank cards: the old provider question totals, chapter counts and 2016–2025 archive claims are absent. The four provider links remain and the copy now tells users to confirm syllabus edition and paper coverage at the provider.
- Rechecked the active homepage and subject landing pages. Their chapter/coverage descriptions are scoped to the actual learning workspaces and retain caveats about partial or in-progress notes; no new unsupported provider totals were reintroduced.
- The Topical Navigator archive-year display remains data-derived from the Paper Finder catalogue.

### Current mainline
- Latest code checkpoint: `9aa7867a9a596e71973182dc11b4055297ad9d7e`.
- PR #154, #155 and #156 are merged.
- Verified totals remain unchanged: 3,678 global topical references; 1,086 Paper Finder component records; 92 Workload Manager AS topics; 257 Maths/Physics components with 3,119 references; 66 current-syllabus CS components with 522 references; 3,641 combined current-syllabus AS references.

### Next actions
1. Continue the targeted source-backed audit of paper variants and active UI metadata; do not start A2 expansion unless the user changes the AS-first scope.
2. Public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance remain unverified without an appropriate browser/account session.
3. Keep the all-variant QP/MS standard. Do not infer missing or unreleased papers.


## 23. Current checkpoint — 9 December 2026, after PR #157

### Complete CS AS question-sequence regression guard
- PR **#157 — test: assert complete CS AS question sequences** merged to `main` as `8b25658647cf9fcdaaa3b110615ecf616ab94eab`.
- Added an audited endpoint manifest for all **66** catalogue-listed current-syllabus 9618 AS P1/P2 components from 2021 through released M/J 2026.
- Each component is now asserted to contain the exact continuous question sequence Q1 through its independently audited final numbered question. This catches missing questions in the middle or at the end, not merely missing components or an incorrect aggregate count.
- Manifest total independently reconciles to **522 question references** across 66 components. The yearly totals are 2021: 88; 2022: 100; 2023: 95; 2024: 97; 2025: 96; released M/J 2026: 46.
- Endpoint expectations were transcribed from the corresponding 2021–2026 CS source-endpoint/inventory audit documents in `question-vault/`. O/N 2026 remains excluded because its papers are pending release.
- Full Useful Tools workflow **48158298019** passed, including catalogue/map regression, Workload Manager browser acceptance, Topical Navigator browser acceptance, Study Timer browser acceptance, calculator tests and syntax checks.
- Test-only change: no question/topic mappings, QP/MS URLs, or user progress were altered.

### Current safeguards for CS 9618
1. All 66 catalogue-listed 9618 AS P1/P2 components are present and set-equal to the catalogue component set.
2. All 522 mapped question references are counted.
3. Every component has a complete Q1…Qn sequence matching its audited final QP question.
4. Every in-scope mapping points to the exact catalogue QP URL; QP/MS resources and approved direct-PDF hosts are checked by the general topical-map regression.
5. Legacy 9608 remains separate; O/N 2026 9618 remains pending release.

### Current mainline
- Latest code checkpoint: `8b25658647cf9fcdaaa3b110615ecf616ab94eab`.
- PR #154, #155, #156 and #157 are merged.
- Verified global totals remain unchanged: 3,678 topical references; 1,086 Paper Finder component records; 92 Workload Manager AS topics; 257 Maths/Physics components with 3,119 references; 66 current-syllabus CS components with 522 references; 3,641 combined current-syllabus AS references.

### Next actions
1. Continue the independent external inventory audit for released regional/variant completeness; current equality only proves map-to-current-catalogue coverage, not that the catalogue itself contains every variant Cambridge released.
2. Keep the AS-first scope and do not add A2 papers unless the user changes the priority.
3. Public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance remain unverified without an appropriate browser/account session.


## 24. Current checkpoint — 9 December 2026, independent 9618 AS external inventory audit

### Cross-year released-session inventory
- Added `question-vault/2021-2026-9618-as-external-inventory-audit.md` on branch `audit/9618-as-external-inventory-2021-2026`.
- Cross-checked the six expected AS components (/11, /12, /13, /21, /22, /23) for both M/J and O/N sessions from 2021–2025, plus released M/J 2026.
- Used Cambridge official 9618 grade-threshold tables as independent evidence for 2021–2025 sessions; secondary session indexes corroborate file availability where useful. For M/J 2026, two independent paper indexes list the full session set.
- Reconciled the external inventory against the existing year-specific source audits and the merged catalogue/map safeguards: **66/66 released components** in the catalogue, **66/66 QP/MS pairs**, **33/33 Paper 2 inserts**, and **522** topical question references across **66** continuous Q1…Qn sequences.
- O/N 2026 remains pending release and is correctly excluded. The audit does not claim all variants were assigned to Pakistan; it covers the six published component numbers in each session.
- No catalogue records, topical mappings, source URLs, or code tests were changed. This is a documentation/evidence checkpoint only.
- Full audit: `question-vault/2021-2026-9618-as-external-inventory-audit.md`.

### Current mainline and next actions
- Latest production code merge remains `8b25658647cf9fcdaaa3b110615ecf616ab94eab` (PR #157).
- Cross-year 9618 inventory audit merged in PR #158 as `f12d596fb900891fd1bf435ab41ec50bd4348a46`; audit file: `question-vault/2021-2026-9618-as-external-inventory-audit.md`.
- Next: continue the separate AS Maths/Physics external inventory audit. Keep public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance marked unverified.
- Recheck 9618 O/N 2026 after the scheduled 7 January 2027 release; do not create placeholders before the QP/MS/insert files are actually available.


## 25. Current checkpoint — 9 December 2026, cross-year Maths/Physics AS inventory consolidation

### 9709 / 9702 released-session inventory
- Added `question-vault/2020-2026-9709-9702-as-external-inventory-audit.md` on branch `audit/9709-9702-as-cross-year-inventory`.
- Consolidated the existing year-specific Cambridge component-inventory audits for 9709 P1/P4 and 9702 P1/P2/P3.
- Reconciled year totals: 2020 **22/276**; 2021 **39/471**; 2022 **39/473**; 2023 **39/480**; 2024 **39/475**; 2025 **51/609**; released 2026 F/M + M/J **28/335** (components/references).
- Aggregate: **257/257** expected components in the catalogue and topical map, with **3,119** question/task references.
- The existing component matrix reports **257/257** continuous sequences and independently source-endpoint checked QP/MS pairs. 2026 is also recorded as 28/28 question-level reviewed.
- Preserved important boundaries: M/J 2020 was cancelled; its later practice material is not counted as an official exam sitting. O/N 2026 is pending release. Physics P3 component sets differ by session and numeric gaps are not treated as missing papers automatically.
- No catalogue entries, question mappings, or source URLs were changed. This is a documentation-only consolidation.

### Next actions
- Cross-year 9709/9702 inventory consolidation merged in PR #159 as `29c998c837115779f1ea9ca7f8c858bba675bc90`; audit file: `question-vault/2020-2026-9709-9702-as-external-inventory-audit.md`.
- The `0a87cd8a0e11c4523635ce48055ff7ed8555e655` documentation checkpoint triggered GitHub Pages workflow **48164664898**, which completed successfully across build, artifact upload and deploy. This confirms the Pages deployment pipeline for that checkpoint, not a visual/browser smoke test.
- Next: audit remaining quality gaps in topical classification or the active UI; do not start A2 expansion.
- Public Pages visual smoke testing and real-account Supabase sign-in/cross-device acceptance remain unverified.
- Recheck O/N 2026 after Cambridge releases the exact QP/MS files; do not create placeholders.


## 26. Current checkpoint — 9 December 2026, AS topical bank expansion to 2015

### Expansion plan and durable tracker
- Started dedicated branch: `topical/2019-9709-9702-as` (based on main).
- Added `question-vault/2019-2015-as-topical-expansion-tracker.md` as the authoritative component-by-component continuation register.
- Target scope: 9709 Maths P1/P4 and 9702 Physics P1/P2/P3, descending by year from 2019 through 2015. Keep A2 and CS out of this expansion.
- Catalogue manifests already contain 2019–2016 Maths/Physics sessions; no 2015 Maths/Physics manifest has yet been confirmed. The 2015 year therefore starts with source/inventory discovery, not guessed catalogue rows.
- 2019 catalogue component candidates are recorded in the tracker, but each year's expected set must still be independently checked against Cambridge session evidence. Catalogue records are not by themselves proof of release or regional relevance.

### Completed components on working branch
- Mapped all 11 questions in 9709/11/M/J/19, all 11 questions in 9709/12/M/J/19, and all 10 questions in 9709/12/F/M/19, Pure Mathematics 1.
- Exact QP/MS identities checked: 9709/11/M/J/19 (75 marks), 9709/12/M/J/19 (75 marks), and 9709/12/F/M/19 (75 marks, 10 questions). For the F/M paper, QP and published MS covers independently identify 9709/12 and February/March 2019; catalogue QP URL retained is `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m19_qp_12.pdf`.
- Question assignments reviewed from the printed QPs and corroborated against matching MS sources. In-syllabus questions have topic-level metadata; vector questions M/J /11 Q7, M/J /12 Q8 and F/M /12 Q5 are explicitly legacy/off-syllabus. No question wording or paper content copied.
- Added regression assertions for exact source URLs, continuous Q1–Q11 or Q1–Q10 coverage as appropriate, and explicit legacy/off-syllabus classification; extended exact-source enforcement to 2019 Maths P1/P4 records. The Topical Navigator labels historical off-syllabus records and keeps them visible in the unfiltered bank without including them in current-topic filters. Browser acceptance expectation now includes the new 2019 references.
- Working-branch totals after three components: **3,710** topical references; Maths **855**, Physics **2,296**, CS **559**. These are branch totals, not yet merged mainline totals.
- PR #160 is open. Earlier CI attempts exposed stale aggregate/year assertions, one unintended edit to a 2025 Q7 mapping (restored to the reviewed 1.3 tag), and a browser acceptance expected-count that was fixed from 502 to 512. A new map regression run and browser acceptance run are now in progress for the updated commits. Do not merge until both pass.

### Resume point
- First next component: 9709/13/M/J/19. Continue Maths P1 first, then Maths P4, then Physics P1/P2/P3, component by component.
- Read tracker first in a new chat. Check branch/PR status and fetch current files before editing. Do not overwrite or duplicate completed 9709/11/M/J/19.
- Update this file and the tracker after each completed component or meaningful batch. Keep the new-chat handover block synchronized.


## 27. Current checkpoint — 9 December 2026, fourth 2019 Maths P1 component

### Completed in this continuation
- Added 9709/13/M/J/19 to the dedicated branch `topical/2019-9709-9702-as`.
- Verified QP cover: Cambridge Mathematics 9709/13, Paper 1 P1, May/June 2019, maximum 75 marks, ten numbered questions. Verified matching published MS cover for 9709/13, May/June 2019, maximum 75; the MS includes Q1–Q10.
- Classified Q1 quadratics; Q2 series/binomial; Q3 circular measure; Q4 functions; Q5 series; Q6 legacy 3D vectors; Q7 coordinate geometry; Q8 differentiation/integration; Q9 trigonometry; Q10 differentiation/integration.
- Added map records for Q1–Q10, retaining Q6 as explicit legacy/off-syllabus with a reason.
- Added regression assertions for exact QP source URL, continuous Q1–Q10 coverage, and Q6 legacy classification.
- Updated aggregate tests to **3,720 total references** (Maths **865**, Physics 2,296, CS 559) and browser acceptance default Maths P1 expected count to **544**.
- Updated the authoritative tracker with source identities and per-question topic classifications. No question wording or paper content copied.

### Validation / merge status
- PR #160 remains open; do not merge until the latest full Useful Tools workflow succeeds.
- A previous browser run failed because the expected default Maths P1 result count was stale. It was corrected from 502 to 534 for the three earlier 2019 components, then updated to 544 after adding /13. This is a test expectation correction, not a change to the underlying map filtering.
- Latest PR workflow for the /13 code/test/browser commit: **48175944543**, still in progress at last check. Inspect the run and any failed job logs before considering merge.
- Branch totals are not production/main totals until PR #160 merges.

### Resume point
- Four 2019 Maths P1 components are mapped: 9709/11/M/J/19 (11), 9709/12/M/J/19 (11), 9709/12/F/M/19 (10), 9709/13/M/J/19 (10).
- Next: continue 2019 Maths P1 with O/N /11, /12, /13; verify each QP/MS identity and final question before mapping. Then finish 2019 Maths P4, then Physics P1/P2/P3.
- Keep year/session inventory verification separate from catalogue presence. Do not mark 2019 complete until the expected regional component set is independently reconciled.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`. Read it first in a new chat, then check PR #160 and latest CI state.


## 28. Current checkpoint — 9 December 2026, fifth 2019 Maths P1 component

### Completed in this continuation
- Added 9709/11/O/N/19 to the dedicated expansion branch.
- Verified the Cambridge QP cover: 9709/11, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks, 20 printed pages; Q1–Q11 are present.
- Verified the matching published MS cover: 9709/11, October/November 2019, maximum 75; its question tables include Q1–Q11.
- Mapped Q1 series; Q2 differentiation; Q3 coordinate geometry/differentiation; Q4 series; Q5 trigonometry; Q6 coordinate geometry/differentiation; Q7 functions; Q8 circular measure; Q9 differentiation/integration; Q10 legacy 3D vectors; Q11 quadratics/integration.
- Added Q1–Q11 map records and tests for exact QP source URL, continuous question sequence and explicit legacy classification of Q10.
- Updated aggregate tests to **3,731 total references** (Maths **876**, Physics 2,296, CS 559) and browser default Maths P1 expected count to **555**.
- Updated the tracker with exact paper identities and question-level topic classification. No paper wording copied.

### Validation / merge status
- PR #160 remains open and must not merge until the latest full Useful Tools workflow passes.
- Latest code/browser workflow: **48176187207**, triggered by commit `ed4b3ed28bfa9f7771da8eca0a59b3a1c8dfe21f`; it was still in progress at last check. Inspect this run and any failed job logs.
- Earlier workflow attempts were cancelled by subsequent branch commits; an older browser attempt failed on a stale expected count, which has since been updated as components were added. Do not treat cancelled runs as passes.
- Branch totals are not production totals until PR #160 merges.

### Resume point
- Five 2019 Maths P1 components are mapped: M/J /11 (11), /12 (11), /13 (10); F/M /12 (10); O/N /11 (11).
- Next component: 9709/12/O/N/19. Verify exact QP/MS identity and final numbered question before mapping.
- Continue Maths P1 through remaining O/N /12 and /13, then 2019 P4, then Physics P1/P2/P3. Do not mark 2019 complete before independent session inventory reconciliation.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`; use it as the authoritative resume point.


## 29. Current checkpoint — 9 December 2026, sixth 2019 Maths P1 component

### Completed in this continuation
- Added 9709/12/O/N/19 to the expansion branch.
- Verified the Cambridge QP cover: 9709/12, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks, 19 printed pages plus a blank page; ten numbered questions.
- Verified the matching published MS cover: 9709/12, October/November 2019, maximum 75; Q1–Q10 are present.
- Mapped Q1 series; Q2 coordinate geometry; Q3 integration; Q4 circular measure; Q5 differentiation/optimization; Q6 trigonometry; Q7 legacy 3D vectors; Q8 series; Q9 quadratics/functions/differentiation; Q10 differentiation/integration.
- Added Q1–Q10 map records and tests for exact QP URL, continuous question sequence and explicit legacy classification of Q7.
- Updated aggregate tests to **3,741 total references** (Maths **886**, Physics 2,296, CS 559) and browser default Maths P1 expected count to **565**.
- Updated tracker and handover with source identities and topic assignments. No paper wording copied.

### Validation / merge status
- PR #160 remains open and must not merge until the latest full Useful Tools workflow passes.
- Latest code/browser workflow: **48176388042**, triggered by commit `ce3acaac3fcc4d54341221e1f2beaec4f2eec687`; pending at last check. Inspect its final job result/logs.
- Earlier runs were cancelled by later branch commits, so none of those cancelled runs count as validation passes. An earlier browser test failure was a stale expected count; aggregate expectation has been updated after each added component.
- Branch totals are not production totals until PR #160 merges.

### Resume point
- Six 2019 Maths P1 components mapped: M/J /11 (11), /12 (11), /13 (10); F/M /12 (10); O/N /11 (11), /12 (10).
- Next component: 9709/13/O/N/19. Verify exact QP/MS identity and final numbered question before mapping.
- Continue Maths P1, then Maths P4, then Physics P1/P2/P3. Keep session inventory reconciliation separate from catalogue presence; do not mark 2019 complete prematurely.
- Authoritative tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 30. Current checkpoint — 9 December 2026, seventh 2019 Maths P1 component

### Completed in this continuation
- Added 9709/13/O/N/19 to the expansion branch.
- Verified Cambridge QP cover: Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2019, 75 marks, 20 printed pages; Q1–Q11 are present.
- Verified matching published MS cover: 9709/13, October/November 2019, maximum 75; the MS includes Q1–Q11.
- Mapped Q1 series; Q2 quadratics/functions; Q3 differentiation; Q4 circular measure; Q5 differentiation/related rates; Q6 quadratics/coordinate geometry; Q7 trigonometry; Q8 differentiation/integration; Q9 series; Q10 legacy 3D vectors; Q11 differentiation/integration.
- Added Q1–Q11 records and regression assertions for exact QP source URL, continuous question sequence and Q10 legacy classification.
- Updated aggregate tests to **3,752 total references** (Maths **897**, Physics 2,296, CS 559) and browser default Maths P1 expected count to **576**.
- Updated tracker and handover. No question wording or paper content copied.

### Validation / merge status
- PR #160 remains open; do not merge until the latest full Useful Tools workflow passes.
- The current workflow will be triggered by the latest tracker/progress/handover commits. Previous runs were repeatedly cancelled by subsequent commits, so cancelled runs are not passes. Check the newest branch run after these docs commits settle.
- A stale browser expected count was corrected incrementally as the 2019 components were added. Latest expected default Maths P1 count is 576.
- Branch totals are not production totals until PR #160 merges.

### Resume point
- Seven 2019 Maths P1 components mapped: M/J /11 (11), /12 (11), /13 (10); F/M /12 (10); O/N /11 (11), /12 (10), /13 (11).
- The catalogue's three O/N and three M/J P1 variants plus one F/M P1 component are now mapped. Independent session inventory reconciliation is still required before declaring all expected components complete.
- Next action: inspect the latest CI result; if it passes, merge PR #160. Then continue 2019 Maths P4 component-by-component, followed by Physics P1/P2/P3. Do not begin A2.
- Authoritative tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 31. Current checkpoint — 9 December 2026, 2019 Maths P1 merged and inventory closed

### Merge and validation
- PR #160 merged successfully by squash.
- Merge commit: `383ff0961823d31075348208b8b900350bbacffd`.
- PR workflow #48176705006 completed successfully on the final PR head. Passed grade calculation regression, calculator UI/integration, Workload Manager hierarchy/cloud merge/browser acceptance, Paper Finder catalogue tests, Topical Navigator map/catalogue validation and browser acceptance, Study Timer browser acceptance and JavaScript syntax checks.
- Verified merged `main` contains 9709/13/O/N/19 and the full seven-component 2019 P1 map.
- Post-merge main workflow #48176937557 was still running at last check; inspect its final status before any subsequent merge.

### 2019 Maths P1 inventory reconciliation
- Closed independent archive reconciliation: F/M /12 only; M/J /11, /12, /13; O/N /11, /12, /13.
- Cross-checked AskZ, Educate A Change, Pastlit and Papermunch archives. No F/M /11 or /13 P1 component is listed in these sources.
- Tracker contains the evidence URLs and component matrix.
- All seven P1 components mapped: 74 question references, with all legacy 3D-vector questions explicitly identified and not forced into current AS topic taxonomy.

### Current totals on main
- Topical map: **3,752 total references** — Maths **897**, Physics **2,296**, CS **559**.
- Maths P1 default browser result count in regression acceptance: **576**.
- 2019 Maths P1 inventory complete; other 2019 components/subjects remain pending.

### New work branch
- Created `topical/2019-9709-p4` from main.
- Next task: independently audit 2019 9709 Paper 4 Mechanics session/component inventory, then inspect exact QP/MS sources and map one variant at a time.
- Maintain AS-only scope and the same safeguards: exact source URL, complete continuous question sequence, question-level syllabus mapping, explicit legacy/off-syllabus classification, regression tests, progress/handover updates.
- After 2019 Maths P4, proceed with 2019 Physics P1/P2/P3; then 2018, 2017, 2016, 2015.


## 32. Current checkpoint — 9 December 2026, 2019 Maths P4 started

### 2019 Maths P1 closure
- PR #160 merged at `383ff0961823d31075348208b8b900350bbacffd`.
- Final PR workflow #48176705006 passed all regression and browser acceptance checks.
- The seven 2019 P1 components are independently inventory-reconciled: F/M /12; M/J /11–/13; O/N /11–/13. Tracker contains archive evidence.
- 2019 P1 adds 74 references; combined main topical map is **3,752 references** (Maths 897, Physics 2,296, CS 559).

### 2019 Maths P4 inventory and first component
- New branch: `topical/2019-9709-p4`, based on main.
- Independent archives agree on seven Paper 4 Mechanics components: F/M /42; M/J /41, /42, /43; O/N /41, /42, /43.
- Added 9709/42/F/M/19: seven questions, all tagged to existing P4 topics.
  - Q1 Forces and equilibrium (4.1)
  - Q2 Kinematics (4.2)
  - Q3 Forces and equilibrium (4.1)
  - Q4 Newton's laws (4.4) + Energy/work/power (4.5)
  - Q5 Kinematics (4.2)
  - Q6 Kinematics (4.2)
  - Q7 Forces/equilibrium (4.1) + Newton's laws (4.4) + Energy/work/power (4.5)
- Exact QP and matching published MS verified. QP confirms 9709/42, F/M 2019, 50 marks, Q1–Q7; MS cover confirms same component and 50 marks.
- Added endpoint/source/topic regression assertions and browser acceptance verifying all seven questions and exact QP URL.
- Working branch totals: **3,759 references** (Maths **904**, Physics 2,296, CS 559).

### Validation / merge status
- The 2019 P4 branch has not yet been submitted as a PR. Its tests will run on the next workflow triggered by the current branch head.
- Post-merge main workflow #48176937557 was in progress at last check; inspect final status separately.
- Do not merge the 2019 P4 branch until the full Useful Tools workflow passes.

### Resume point
- Next: continue 2019 Maths P4 with M/J /41, then /42, /43, followed by O/N /41–/43. F/M /42 is complete.
- Then complete 2019 Physics P1/P2/P3, then descend to 2018, 2017, 2016, 2015.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`. Read it first in a new chat.


## 33. Current checkpoint — 9 December 2026, second 2019 Maths P4 component

### Completed
- Added 9709/41/M/J/19 to `topical/2019-9709-p4`.
- QP cover confirms 9709/41, Paper 4 Mechanics 1, May/June 2019, 50 marks and six numbered questions.
- Matching published MS cover confirms the same component/session and maximum 50; MS contains Q1–Q6.
- Mapped Q1 equilibrium; Q2 projectile kinematics; Q3 forces/power; Q4 friction/Newton's law/work; Q5 velocity and distance; Q6 connected particles, kinematics, Newton's laws and energy.
- Added exact QP source, Q1–Q6 endpoint and current-topic assertions, plus browser acceptance for all six questions and exact QP link.
- Working-branch totals: **3,765 references** (Maths **910**, Physics 2,296, CS 559).

### Current P4 status
- Completed: F/M /42 (7 questions), M/J /41 (6 questions).
- Remaining: M/J /42, /43; O/N /41, /42, /43.
- Independent inventory evidence continues to show seven P4 components in 2019: F/M /42, M/J /41–/43, O/N /41–/43.

### Validation / merge status
- No PR has been opened yet for `topical/2019-9709-p4`; wait until a coherent batch is ready, then run the full Useful Tools workflow and merge only after all checks pass.
- Branch totals are not production totals until merge.

### Resume point
- Next: 9709/42/M/J/19. Inspect exact QP/MS and final question, then map all numbered questions.
- Continue M/J /43, then O/N /41–/43. After P4, complete 2019 Physics P1/P2/P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 34. Current checkpoint — 9 December 2026, third 2019 Maths P4 component

### Completed
- Added 9709/42/M/J/19 to the 2019 P4 expansion branch.
- QP cover confirms 9709/42, Paper 4 Mechanics 1, May/June 2019, 50 marks, seven numbered questions.
- Matching published MS cover confirms the same component/session and maximum 50; MS covers Q1–Q7.
- Mapped Q1 equilibrium; Q2 kinematics; Q3 friction/forces/work; Q4 Newton's laws and work/energy; Q5 connected-particle kinematics/Newton's laws; Q6 engine power and resistance; Q7 relative-motion kinematics.
- Added exact QP URL, continuous Q1–Q7 regression checks and browser acceptance for the M/J 2019 Mechanics selection.
- Working-branch totals: **3,772 references** (Maths **917**, Physics 2,296, CS 559).

### Current P4 status
- Completed: F/M /42 (7 questions), M/J /41 (6), M/J /42 (7).
- Remaining: M/J /43; O/N /41, /42, /43.
- Inventory remains seven components: F/M /42; M/J /41–/43; O/N /41–/43.

### Validation / merge status
- No PR yet for this branch; full workflow will run when a PR is opened. Keep adding exact-source, endpoint, topic and browser checks for each component before opening it.
- Do not merge until all Useful Tools workflow jobs pass.

### Resume point
- Next component: 9709/43/M/J/19. Verify exact QP/MS and final question before mapping.
- Then finish O/N /41–/43. After Maths P4, complete 2019 Physics P1/P2/P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 35. Current checkpoint — 9 December 2026, fourth 2019 Maths P4 component

### Completed
- Added 9709/43/M/J/19 to `topical/2019-9709-p4`.
- QP cover confirms 9709/43, Paper 4 Mechanics 1, May/June 2019, 50 marks, 12 printed pages and Q1–Q6.
- Matching published MS cover confirms 9709/43, May/June 2019, maximum 50, 11 printed pages and Q1–Q6.
- Mapped Q1 velocity-time kinematics; Q2 coplanar resultant forces; Q3 Newton's laws and engine power; Q4 connected particles and kinematics; Q5 inclined-plane energy/friction; Q6 variable-acceleration kinematics.
- Added exact QP URL, continuous Q1–Q6 regression assertions and browser acceptance for all 19 M/J Mechanics questions across /41, /42 and /43, including exact /43 QP link.
- Working-branch totals: **3,778 references** (Maths **923**, Physics 2,296, CS 559).

### Current P4 status
- Completed: F/M /42 (7 questions); M/J /41 (6), /42 (7), /43 (6).
- Remaining: O/N /41, /42, /43.
- Inventory: F/M /42; M/J /41–/43; O/N /41–/43.

### Validation / merge status
- No PR yet for this branch. Open after the seven-component 2019 P4 batch is complete or after a stable sub-batch, then run the full Useful Tools workflow.
- Do not merge until all regression and browser acceptance jobs pass.

### Resume point
- Next component: 9709/41/O/N/19. Verify exact QP/MS and final question before mapping.
- Then O/N /42 and /43. After Maths P4, complete 2019 Physics P1/P2/P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 36. Current checkpoint — 9 December 2026, fifth 2019 Maths P4 component

### Completed
- Added 9709/41/O/N/19 to `topical/2019-9709-p4`.
- QP cover confirms 9709/41, Paper 4 Mechanics 1, October/November 2019, 50 marks, 14 printed pages plus two blank pages; Q1–Q7.
- Matching published MS cover confirms same component/session, maximum 50 and Q1–Q7.
- Mapped Q1 crane power; Q2 work/energy; Q3 rough-plane equilibrium; Q4 connected-block Newton's laws and kinematics; Q5 force equilibrium and acceleration; Q6 falling particle/entry energy/Newton's laws/velocity-time; Q7 variable velocity/displacement kinematics.
- Added exact QP URL, continuous Q1–Q7 map assertions and browser acceptance for O/N 2019 /41.
- Working-branch totals: **3,785 references** (Maths **930**, Physics 2,296, CS 559).

### Current P4 status
- Completed: F/M /42; M/J /41, /42, /43; O/N /41.
- Remaining: O/N /42, /43.
- Seven-component inventory remains F/M /42; M/J /41–/43; O/N /41–/43.

### Validation / merge status
- No PR yet for this branch. Keep building the 2019 P4 batch; run full Useful Tools CI before merge.
- Do not merge without all regression/browser acceptance jobs passing.

### Resume point
- Next component: 9709/42/O/N/19. Verify exact QP/MS and final question before mapping.
- Then 9709/43/O/N/19. After Maths P4, complete 2019 Physics P1/P2/P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 37. Current checkpoint — 9 December 2026, sixth 2019 Maths P4 component

### Completed
- Added 9709/42/O/N/19 to `topical/2019-9709-p4`.
- QP cover confirms 9709/42, Paper 4 Mechanics 1, October/November 2019, 50 marks, 13 printed pages plus three blank pages; Q1–Q7.
- Matching published MS cover confirms the same component/session, maximum 50 and Q1–Q7.
- Mapped Q1 displacement/acceleration kinematics; Q2 velocity-time kinematics; Q3 string-force equilibrium; Q4 lorry power/work-energy; Q5 vertical-particle kinematics; Q6 friction/Newton/kinematics; Q7 connected particles/Newton/kinematics.
- Added exact QP URL, continuous Q1–Q7 assertions and browser acceptance for all 14 O/N Mechanics questions across /41 and /42, including exact /42 QP link.
- Working-branch totals: **3,792 references** (Maths **937**, Physics 2,296, CS 559).

### Current P4 status
- Completed: F/M /42; M/J /41, /42, /43; O/N /41, /42.
- Remaining: O/N /43.
- Inventory: F/M /42; M/J /41–/43; O/N /41–/43.

### Validation / merge status
- No PR yet for this branch. Complete the final O/N /43 component, then open PR and run full Useful Tools regression/browser workflow.
- Do not merge until every required job passes.

### Resume point
- Next component: 9709/43/O/N/19. Verify exact QP/MS and final question before mapping.
- After Maths P4, complete 2019 Physics P1/P2/P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 38. Current checkpoint — 9 December 2026, 2019 Maths P4 mapping complete

### Completed
- Added 9709/43/O/N/19 to `topical/2019-9709-p4`.
- QP cover confirms 9709/43, Paper 4 Mechanics 1, October/November 2019, 50 marks, 13 printed pages plus three blank pages; Q1–Q7.
- Matching published MS cover confirms the same component/session, maximum 50, 11 printed pages and Q1–Q7.
- Mapped Q1 rough-ground friction; Q2 train work-energy; Q3 coplanar resultant forces; Q4 constant-acceleration kinematics; Q5 cyclist power/Newton's laws; Q6 variable-velocity kinematics; Q7 connected-particle Newton's laws and kinematics.
- Added exact QP URL, continuous Q1–Q7 assertions and browser acceptance for all 21 O/N Mechanics questions across /41, /42 and /43, including exact /43 QP link.
- Working-branch totals: **3,799 references** (Maths **944**, Physics 2,296, CS 559).

### 2019 Maths P4 status
- All seven inventory components mapped: F/M /42; M/J /41, /42, /43; O/N /41, /42, /43.
- All seven components have exact QP/MS identity checks, complete continuous question sequences and current P4 topic assignments.
- Combined 2019 Maths P1/P4 coverage is complete at the component-inventory level.

### Validation / merge status
- PR not yet opened. Open PR #161 from `topical/2019-9709-p4` after verifying the latest branch files and totals.
- Run the full Useful Tools workflow; merge only after all map, catalogue, browser and syntax checks pass.
- Branch totals are not production totals until merge.

### Resume point
- Next action: open PR #161, validate all jobs, merge if clean.
- Then begin 2019 Physics P1/P2/P3 with independent component inventory audit and exact QP/MS source checks.
- After 2019 Physics, descend to 2018, 2017, 2016, 2015.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 39. Current checkpoint — 9 December 2026, 2019 Maths complete and Physics started

### Merge / validation
- PR #161 merged successfully.
- Merge commit: `1d1d7b0ec77426fcd41f9c86bb110ad26cb30e1d`.
- Final PR workflow #48178743361 passed all Useful Tools regression and browser checks.
- Initial browser run #48178489486 failed only because the older M/J /41 assertion still expected six results after /42 and /43 were added. Consolidated the test to validate all 19 M/J questions and all three exact QP links; rerun passed.
- Confirmed merged main contains all seven 2019 Maths P4 components.

### 2019 Maths completion
- P1: seven components, 74 question references, independently inventory-reconciled.
- P4: seven components, 47 question references, independently inventory-reconciled.
- Combined 2019 Maths P1/P4 additions: 121 references.
- Main totals after merge: **3,799 topical references** (Maths **944**, Physics **2,296**, CS **559**).

### New work branch
- Created `topical/2019-9702-as` from main.
- Next: independently audit 2019 Physics 9702 AS component inventory, then map P1, P2 and P3 year/session/component by component.
- Maintain exact QP/MS identities, complete question/task endpoints, topic assignments, source URL assertions, browser acceptance, and progress/handover updates.
- Do not start A2 or add unreleased components.

### Resume point
- First task: audit 2019 Physics P1/P2/P3 component inventory across F/M, M/J and O/N, using independent archives.
- Then start the first chronological released component with exact QP/MS verification.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 40. Current checkpoint — 9 December 2026, 2019 Physics inventory and first P1 component

### 2019 Maths completion retained
- Maths P1 and P4 are merged and validated (PR #160 and PR #161).
- Main totals before current Physics additions: 3,799 references (Maths 944, Physics 2,296, CS 559).

### 2019 Physics inventory
- Independent archives reconciled to 25 AS components:
  - F/M: P1 /12, P2 /22, P3 /33.
  - M/J: P1 /11–/13, P2 /21–/23, P3 /31–/35.
  - O/N: P1 /11–/13, P2 /21–/23, P3 /31 and /33–/36.
- Evidence URLs are recorded in the tracker. Keep P4/P5 and other outside-scope files excluded.
- The exact P3 variant suffixes are preserved; do not normalize missing numeric variants.

### First Physics component
- Added 9702/12/F/M/19, Paper 1 Multiple Choice, to `topical/2019-9702-as`.
- QP cover confirms 40 questions and 20 printed pages; matching published MS cover confirms maximum 40 and Q1–Q40.
- Added all 40 MCQs with chapter-level mapping to the 11 AS Physics chapters.
- Added exact-source, Q1–Q40 sequence and chapter-array regression checks; added browser acceptance for all 40 MCQs and exact direct QP link.
- Working branch totals: **3,839 references** (Physics **2,336**, Maths 944, CS 559).

### Validation / merge status
- No PR yet. Continue building the Physics 2019 batch, then run the full Useful Tools workflow and merge only when all jobs pass.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: 9702/22/F/M/19 (Physics P2, variant /22), after verifying exact QP/MS and final structured question.
- Continue Physics P1 across M/J and O/N, then P2, then P3; component-by-component.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 41. Current checkpoint — 9 December 2026, second 2019 Physics component

### Completed
- Added 9702/22/F/M/19, Paper 2, to `topical/2019-9702-as`.
- QP cover confirms Physics 9702/22, Paper 2 AS Structured Questions, February/March 2019, seven questions, 60 marks, 15 printed pages plus one blank page.
- Matching published MS identity confirms 9702/22, March 2019, maximum 60 and seven questions.
- Mapped Q1 physical quantities/units; Q2 kinematics/dynamics/forces/energy; Q3 momentum and energy; Q4 electric fields and force moments; Q5 waves/superposition; Q6 electricity/D.C. circuits; Q7 particle physics.
- Added exact-source, Q1–Q7 sequence and chapter-array regression checks; added browser acceptance for all seven questions and exact direct QP link.
- Branch totals: **3,846 references** (Physics **2,343**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N, independently reconciled.
- Mapped: F/M P1 /12 (40 MCQs), F/M P2 /22 (7 structured questions).
- The P2 /22 component was completed early while confirming the F/M session source set. Continue P1 first across M/J and O/N before expanding the remaining P2 variants, then P3.

### Validation / merge status
- No PR yet. Continue mapping the 2019 Physics batch, then run the full Useful Tools workflow and merge only when every required job passes.
- Do not treat cancelled or partial CI runs as successful.

### Resume point
- Next component: 9702/11/M/J/19, Paper 1, after exact QP/MS and 40-question endpoint verification.
- Then finish Physics P1 M/J /12 and /13, followed by O/N /11–/13; then P2 M/J and O/N; finally P3 variants.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 42. Current checkpoint — 9 December 2026, third 2019 Physics component

### Completed
- Added 9702/11/M/J/19, Paper 1, to `topical/2019-9702-as`.
- QP cover confirms 9702/11, May/June 2019, 40 MCQs, 40 marks, 19 printed pages plus one blank page.
- Matching published MS cover confirms 9702/11, May/June 2019, maximum 40, three printed pages and Q1–Q40 answers.
- Mapped all 40 MCQs to the AS Physics chapter taxonomy. The chapter array is recorded in the tracker.
- Added exact-source, continuous Q1–Q40 and chapter-array regression assertions; added browser acceptance for all 40 MCQs and exact QP link.
- Working-branch totals: **3,886 references** (Physics **2,383**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N, independently reconciled.
- Mapped: F/M P1 /12 (40 MCQs), M/J P1 /11 (40 MCQs), F/M P2 /22 (7 structured questions).
- P2 /22 was mapped early while confirming the F/M session source set. Continue P1 first before mapping the remaining P2 variants, then P3.

### Validation / merge status
- No PR yet. Continue the Physics 2019 batch, then run full Useful Tools CI; merge only when every required job passes.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: 9702/12/M/J/19, Paper 1, with exact QP/MS and Q1–Q40 endpoint verification.
- Then M/J /13 and O/N /11–/13; complete remaining P2 variants, then P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 43. Current checkpoint — 9 December 2026, fourth 2019 Physics component

### Completed
- Added 9702/12/M/J/19, Paper 1, to `topical/2019-9702-as`.
- QP cover confirms 9702/12, May/June 2019, 40 MCQs, 40 marks, 20 printed pages plus four blank pages.
- Matching published MS cover confirms 9702/12, May/June 2019, maximum 40 and three printed pages; Q1–Q40 answer entries are present.
- Mapped all 40 MCQs to AS Physics chapters 1–11. Chapter assignments are recorded in the tracker and regression test.
- Added exact-source, continuous Q1–Q40 and chapter-array assertions; extended browser acceptance to check all 80 M/J P1 MCQs across /11 and /12 and both exact QP links.
- Working-branch totals: **3,926 references** (Physics **2,423**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N, independently reconciled.
- Mapped: F/M P1 /12 (40 MCQs), M/J P1 /11 (40), M/J P1 /12 (40), F/M P2 /22 (7 structured questions).
- Continue P1 first: M/J /13, then O/N /11–/13. Complete P2 after P1, then P3.

### Validation / merge status
- No PR yet. Continue the 2019 Physics batch, then run full Useful Tools CI; merge only after every required job passes.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: 9702/13/M/J/19, Paper 1, with exact QP/MS and Q1–Q40 endpoint verification.
- Then O/N /11–/13; finish remaining P2 variants, then P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 44. Current checkpoint — 9 December 2026, fifth 2019 Physics component

### Completed
- Added 9702/13/M/J/19, Paper 1, to `topical/2019-9702-as`.
- QP cover confirms 9702/13, May/June 2019, 40 MCQs, 40 marks, 17 printed pages plus three blank pages.
- Matching published MS cover confirms 9702/13, May/June 2019, maximum 40, three printed pages and Q1–Q40 answers.
- Mapped all 40 MCQs to AS Physics chapters 1–11; exact chapter array recorded in tracker.
- Added exact-source, continuous Q1–Q40 and chapter-array regression checks; browser acceptance now checks all 120 M/J P1 MCQs across /11–/13 and exact QP links for all three variants.
- Working-branch totals: **3,966 references** (Physics **2,463**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N.
- Mapped: F/M P1 /12 (40), M/J P1 /11 (40), /12 (40), /13 (40), and F/M P2 /22 (7).
- Continue P1 with O/N /11–/13; complete remaining P2 variants, then P3.

### Validation / merge status
- No PR yet. Continue the 2019 Physics batch, then run full Useful Tools CI; merge only after all required jobs pass.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: 9702/11/O/N/19, Paper 1, with exact QP/MS and Q1–Q40 endpoint verification.
- Then O/N /12 and /13; complete P2, then P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 45. Current checkpoint — 9 December 2026, sixth 2019 Physics component

### Completed
- Added 9702/11/O/N/19, Paper 1, to `topical/2019-9702-as`.
- QP cover confirms 9702/11, October/November 2019, 40 MCQs, 40 marks and 20 printed pages.
- Matching published MS cover confirms 9702/11, October/November 2019, maximum 40 and three printed pages; Q1–Q40 answers are present.
- Mapped all 40 MCQs to AS Physics chapters 1–11. Exact chapter array is recorded in the tracker.
- Added exact-source, continuous Q1–Q40 and chapter-array regression assertions; added browser acceptance for all 40 MCQs and exact direct QP link.
- Working-branch totals: **4,006 references** (Physics **2,503**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N.
- Mapped: F/M P1 /12 (40), M/J P1 /11 (40), /12 (40), /13 (40), O/N P1 /11 (40), F/M P2 /22 (7).
- Continue P1 O/N /12 and /13; then complete P2 and P3.

### Validation / merge status
- No PR yet. Continue the 2019 Physics batch, then run full Useful Tools CI; merge only after every required job passes.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: 9702/12/O/N/19, Paper 1, with exact QP/MS and Q1–Q40 endpoint verification.
- Then O/N /13; complete P2, then P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.


## 46. Current checkpoint — 9 December 2026, seventh 2019 Physics component

### Completed
- Finished validation of the existing 9702/12/O/N/19 Paper 1 map on `topical/2019-9702-as`.
- QP cover confirms 9702/12, October/November 2019, 40 MCQs, 40 marks, 18 printed pages plus two blank pages.
- Matching published MS cover confirms 9702/12, October/November 2019, maximum 40, Published; answer table includes Q1–Q40.
- All 40 MCQs map to AS Physics chapters 1–11. The exact chapter array is recorded in `question-vault/2019-2015-as-topical-expansion-tracker.md`.
- Added component-specific regression assertions for exact QP URL, continuous Q1–Q40 sequence, nonempty chapter IDs and exact per-question chapter assignments.
- Expanded browser acceptance from the single O/N /11 component to both /11 and /12: 80 results, both Q1/Q40 endpoints and both exact direct QP URLs.
- Code commits: regression test `074d353ad248be147790bca3c925c73f3806d6fa`; browser acceptance `3608c8448f4189ea18745b610759493d174a1ce2`.
- Working-branch totals remain **4,046 references** (Physics **2,543**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N.
- Seven mapped: F/M P1 /12 (40), F/M P2 /22 (7), M/J P1 /11–/13 (120), O/N P1 /11–/12 (80).
- O/N /12 was already present in the map and aggregate counts when this checkpoint was resumed; this section records completion of its dedicated endpoint/chapter-array regression and browser acceptance, not a second addition of its 40 records.

### Validation / merge status
- The branch has not yet been submitted as a PR. Run the full Useful Tools workflow and verify all jobs pass before opening/merging.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: **9702/13/O/N/19, Paper 1**, with exact QP/MS and Q1–Q40 endpoint verification.
- Exact QP and matching published MS covers have been independently checked; QP contains 40 MCQs and MS answer table covers Q1–Q40.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 47. Current checkpoint — 9 December 2026, eighth 2019 Physics component

### Completed
- Added 9702/13/O/N/19 Paper 1 to `topical/2019-9702-as`.
- QP cover confirms 9702/13, October/November 2019, 40 MCQs, 40 marks, 19 printed pages plus one blank page.
- Matching published MS cover confirms 9702/13, October/November 2019, maximum 40, Published; answer table includes Q1–Q40.
- Mapped all 40 MCQs to AS Physics chapters 1–11; exact chapter array is in the topical expansion tracker.
- Added exact-source, Q1–Q40 continuity, nonempty chapter metadata and exact per-question chapter-array regression assertions.
- Browser acceptance now checks all three O/N 2019 P1 variants together: 120 results, both endpoints for each variant, and all three exact direct QP URLs.
- Commits: map `f31de52543ead4bf0ebb9d75b1578420a4f98583`; map regression `9a00f0408441bd3676841e560dc5f1ab498f86af`; browser acceptance `831f1339edb54a5cda1394292fc28476c3035b18`.
- Working-branch totals: **4,086 references** (Physics **2,583**, Maths 944, CS 559).

### Physics progress
- Inventory: 25 AS components across F/M, M/J and O/N.
- Eight mapped: F/M P1 /12 (40) and P2 /22 (7); M/J P1 /11–/13 (120); O/N P1 /11–/13 (120).
- All 2019 Physics P1 regional variants are now mapped and have explicit endpoint/chapter-array tests.
- 17 Physics AS components remain in the 2019 inventory.

### Validation / merge status
- PR #162 is open: https://github.com/jalal2431/StudyHub/pull/162. After correcting the tracker count to eight mapped components, latest head is `37d211f23041ab6e0cbed4bbb7fe8c0d5ce34a46`; Useful Tools workflow #48183381903 (run 798) is in progress. Merge only after every required job passes.
- Do not treat cancelled or partial runs as successful.

### Resume point
- Next component: **9702/21/M/J/19, Paper 2 AS structured questions**. Confirm the exact QP/MS, printed question count and last task before mapping.
- Continue remaining P2 variants after the already-mapped F/M /22, then complete P3.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 48. Current checkpoint — 9 December 2026, ninth 2019 Physics component

### Completed — 9702/21/M/J/19
- Verified the exact QP and matching published MS identities for Cambridge Physics 9702/21, Paper 2, May/June 2019.
- QP cover: seven numbered questions, 60 marks, 15 printed pages plus one blank page. Matching MS cover: 10 printed pages, Published, maximum 60; Q1–Q7 marking entries confirmed.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_21.pdf` (independent readable copy inspected at Dynamic Papers: https://dynamicpapers.com/wp-content/uploads/2015/09/9702_s19_qp_21.pdf).
- MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_21.pdf` (independent readable copy inspected at Dynamic Papers: https://dynamicpapers.com/wp-content/uploads/2015/09/9702_s19_ms_21.pdf?dl=1).
- Mapped all seven questions to AS chapters: Q1 [1], Q2 [3], Q3 [5,6], Q4 [4,9], Q5 [7,8], Q6 [9,10], Q7 [11]. The Q4 assignment follows the same chapter split used for the corresponding F/M 2019 Paper 2 component.
- Added exact-source, continuous Q1–Q7 and exact chapter-array regression assertions; browser acceptance checks all seven results and the direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

### Physics progress and totals
- 2019 Physics inventory remains 25 independently reconciled AS components.
- Nine mapped: F/M P1 /12 (40), P2 /22 (7); M/J P1 /11–/13 (120), P2 /21 (7); O/N P1 /11–/13 (120).
- 16 Physics components remain. All 2019 P1 variants are complete; P2 mapping is now underway.
- Working-branch totals: **4,093 references** (Physics **2,590**, Maths **944**, CS **559**).

### Validation / merge status
- PR #162 remains open: https://github.com/jalal2431/StudyHub/pull/162. Useful Tools workflow #48183799097 (run 800) caught a stale Physics-total assertion (expected 2,583 instead of 2,590); the assertion and its description are corrected in this commit. Await a fresh full workflow on the final head and do not merge until every regression and browser suite passes.
- Main remains unchanged; the expansion is isolated on `topical/2019-9702-as`.

### Resume point
- Next component: **9702/22/M/J/19**, Paper 2. Verify its exact QP/MS pair and printed question endpoint before mapping.
- Continue remaining 2019 Physics P2 variants, then P3. Keep the exact session/component suffixes and AS-only scope.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.















































## 100. Current checkpoint — 9 December 2026, 2018 O/N Physics P3 /33 mapped

### PR #201 closed successfully — 9702/31/O/N/18
- The stale `bySubject.physics` aggregate assertion was corrected from 2,787 to 2,789.
- Final workflow **#48375262885** (run 895) passed all 19 steps, including calculator, workload data/sync, paper catalogue, topical-map regression, syntax checks, Playwright installation and all three browser suites.
- PR #201 was squash-merged into `main` as `652d76224873fab270be50fb03edfce5db86b4`.

### Next component mapped on continuation branch — 9702/33/O/N/18
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_33.pdf`. Cambridge cover confirms Physics 9702/33, Paper 3 Advanced Practical Skills 1, October/November 2018, two hours, 12 printed pages, both questions required; Q1 and Q2 each carry 20 marks, total 40.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_33.pdf`. Cover confirms 9702/33, O/N 2018, Published, maximum 40, seven printed pages; Q1 and Q2 marking entries checked through final evaluation parts.
- Q1 practical focus: electrical circuit/resistor measurements, repeated data, graph and gradient/intercept analysis, deriving constants and e.m.f.
- Q2 practical focus: equilibrium of three springs, extension/angle measurements, uncertainty, testing a relationship, deriving a spring constant and evaluating limitations/improvements.
- Both tasks use the established P3 practical-skills taxonomy: Q1 `9702-p3-1.1`–`1.4`, `2.1`–`2.3`, `3.1`; Q2 `1.1`–`1.4`, `2.2`, `3.2`–`3.4`.
- Added two task records with exact QP source; regression asserts both tasks, ordered skill arrays and topic-level mapping. Browser acceptance checks all four O/N 2018 P3 tasks across /31 and /33 and both exact QP links.
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Branch, totals and resume point
- Latest main merge: PR #201, commit `652d76224873fab270be50fb03edfce5db86b4`.
- Active branch: `topical/2018-physics-p3-v2`.
- Working totals: **4,419 references** (Physics **2,791**, Maths **1,069**, CS **559**).
- 2018 progress: **22/39 components mapped** (Maths 14/14, Physics 8/25); 17 remain.
- Data and browser tests have been updated. Open PR and require the complete Useful Tools workflow to pass before merging.
- Next component: **9702/34/O/N/18**, Physics P3. Continue only with catalogue-listed variants; preserve exact suffixes and AS-only scope.

## 99. Current checkpoint — 9 December 2026, 2018 O/N Physics P3 /31 mapped

### Source verification — 9702/31/O/N/18
- Exact QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_31.pdf`. Cambridge cover confirms Physics 9702/31, Paper 3 Advanced Practical Skills 1, October/November 2018, two hours, both questions required, 11 printed pages plus one blank page (12 PDF pages). Q1 and Q2 each carry 20 marks; total 40.
- Matching published MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_31.pdf`. Cover confirms 9702/31, October/November 2018, Published, maximum 40, seven printed pages. Marking entries for both Q1 and Q2 were checked through the final evaluation subparts.
- Q1 practical focus: motion/oscillation of a wooden strip; repeated measurements, transformed quantities, graph, best-fit line, gradient/intercept and constants.
- Q2 practical focus: paper-clip chain and slipping/friction; mass measurements, repeated readings, uncertainty, testing a proposed relationship, limitations and improvements.
- Practical-skill taxonomy: Q1 uses `9702-p3-1.1`–`1.4`, `2.1`–`2.3`, `3.1`; Q2 uses `1.1`–`1.4`, `2.2`, `3.2`–`3.4`. This follows the established audited P3 skill arrays, rather than forcing practical tasks into the P1/P2 chapter taxonomy.
- Added exactly two task records, Q1 and Q2; regression checks assert complete numbering, exact ordered skill arrays, topic-level mapping and exact QP URL. Browser acceptance checks both result cards and the exact direct QP link.
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Branch and totals
- Latest main merge: PR #200, commit `91dfcdaaf221af2d996743818b6d288c9f8c6181` (2018 O/N Physics P2 /23).
- Active branch: `topical/2018-physics-p3-v1`, based on that main commit.
- Working totals: **4,417 references** (Physics **2,789**, Maths **1,069**, CS **559**).
- 2018 progress: **21/39 components mapped** (Maths 14/14, Physics 7/25); 18 remain.

### Validation and resume point
- Data regression and browser acceptance have been updated; run the complete Useful Tools workflow on the final branch head and require all checks to pass before merge.
- Next component: **9702/33/O/N/18**, Physics P3. /32 is not listed in the independently checked O/N 2018 component inventory; do not invent it. Continue with the next catalogue-listed variant.
- Continue 2018 Physics components, preserving exact session/component variants and the AS-only scope.

## 98. Current checkpoint — 9 December 2026, 2018 O/N Physics P2 /23 mapped

### Completed source audit — 9702/23/O/N/18
- Exact QP and matching published MS verified from readable Cambridge reproductions. QP cover identifies Physics 9702/23, Paper 2 AS Level Structured Questions, October/November 2018; seven questions, 60 marks, 15 printed pages plus one blank page. Matching MS identifies 9702/23, maximum 60, Published, nine printed pages; Q1–Q7 entries checked.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_23.pdf` (readable source: https://dynamicpapers.com/paper/2015/09/9702_w18_qp_23/).
- MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_23.pdf` (readable source: https://dynamicpapers.com/paper/2015/09/9702_w18_ms_23/).
- Chapter assignments: Q1 [1,4,6]; Q2 [4,5]; Q3 [3,4]; Q4 [7,8]; Q5 [9,11]; Q6 [10]; Q7 [10].
- Added seven chapter-level records, exact QP URL, continuous Q1–Q7 and exact chapter-array regression assertions. Browser acceptance now checks all 21 O/N 2018 P2 questions across /21–/23 and all three exact direct QP links.
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Branch status and totals
- Active branch: `topical/2018-physics-p2-v3`, based on main `c3dfeb9b5e68753c1b21724a27fca0e35e7e5123` plus the synchronized Section 97 documentation checkpoint.
- Working totals after this component: **4,415 references** (Physics **2,787**, Maths **1,069**, CS **559**). 2018 progress: **20/39** (Maths 14/14, Physics 6/25); 19 components remain.
- Regression and browser coverage are prepared. Open a PR for the final branch head and require the complete Useful Tools workflow to pass before merging.

### Resume point
- Next component: **9702/31/O/N/18**, Physics Paper 3 practical. Verify exact QP/MS and practical-task endpoint before mapping.
- Continue 2018 Physics components, preserving exact session/component variants and the AS-only scope.

## 97. Current checkpoint — 9 December 2026, PR #199 merged; 2018 O/N Physics P2 /22 complete

### PR #199 merged — 9702/22/O/N/18
- PR #199 passed full Useful Tools workflow **#48372520730** (run 889) on the final PR head `e6daf282a98971529f3f59a9419f8d4f465ee3e5`.
- All 19 workflow steps passed: grade-calculator data/UI, Workload Manager hierarchy and cloud-sync tests, paper catalogue, topical-map regression, Study Timer presets, JavaScript syntax, Playwright installation, and Workload Manager, Topical Navigator and Study Timer browser acceptance.
- PR #199 was squash-merged into `main` as `c3dfeb9b5e68753c1b21724a27fca0e35e7e5123`.

### Completed — 9702/22/O/N/18
- Eight structured questions mapped, Q1–Q8, with exact QP/MS source pair verified.
- Regression checks confirm eight records, continuous question numbering, exact chapter assignments and exact QP URL.
- Browser acceptance confirms all fourteen O/N 2018 P2 questions across /21 and /22 and both exact direct QP links.
- Tracker, progress file and handover are synchronized. No question wording, diagrams, answer keys or mark-scheme content is stored.

### Current totals and next component
- Main totals: **4,408 references** (Physics **2,780**, Maths **1,069**, CS **559**).
- 2018 progress: **19/39 components mapped** (Maths 14/14, Physics 5/25).
- New continuation branch: `topical/2018-physics-p2-v3`, based on the merged main commit above.
- Next component: **9702/23/O/N/18**, Physics P2. Verify the exact QP/MS pair and final numbered question before mapping.
- Continue the 2018 Physics component sequence, then proceed to 2017. Preserve the year → subject → component organization and AS-only scope.

## 96. Current checkpoint — 9 December 2026, PR #198 merged; 2018 O/N Physics P2 /22 mapped

### PR #198 merged — 9702/21/O/N/18
- PR #198 passed the full Useful Tools regression workflow **#48369663771** (run 885): all 16 job steps completed successfully, including grade-calculator, workload, paper-catalogue, topical-map, syntax and all three browser acceptance suites.
- PR #198 was squash-merged into `main` as `1efb805eb25a1a10a3cf5a3115db24b803032893`.

### Completed source audit — 9702/22/O/N/18
- Exact QP and matching published MS verified from readable Cambridge reproductions. QP cover identifies Physics 9702/22, Paper 2 AS Level Structured Questions, October/November 2018; eight questions, 60 marks, 15 printed pages plus one blank page. Matching MS identifies 9702/22, maximum 60, Published, nine printed pages; Q1–Q8 entries checked.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_22.pdf` (readable source: https://dynamicpapers.com/paper/2015/09/9702_w18_qp_22/).
- MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_22.pdf` (readable source: https://dynamicpapers.com/paper/2015/09/9702_w18_ms_22/).
- Chapter assignments: Q1 [2,5]; Q2 [1,4]; Q3 [3]; Q4 [7,8]; Q5 [8]; Q6 [9,10]; Q7 [10]; Q8 [11].
- Added eight chapter-level records, exact QP URL, continuous Q1–Q8 and exact chapter-array regression assertions. Browser acceptance now checks all 14 O/N 2018 P2 questions across /21 and /22 and both exact direct QP links.
- No question wording, diagrams, answer keys or mark-scheme content is stored.

### Branch status and totals
- Active branch: `topical/2018-physics-p2-v2`, based on `main` at `1efb805eb25a1a10a3cf5a3115db24b803032893`.
- Working totals after this component: **4,408 references** (Physics **2,780**, Maths **1,069**, CS **559**). 2018 progress: **19/39** (Maths 14/14, Physics 5/25); 20 components remain.
- PR #199 is open: https://github.com/jalal2431/StudyHub/pull/199. Useful Tools workflow **#48372194070** (run 887) is running on the exact PR head. Grade-calculator, workload, catalogue, topical-map data regressions and JavaScript syntax checks have passed; Playwright installation is still in progress and the three browser acceptance suites are pending. Do not merge until the complete workflow passes.

### Resume point
- Next component: **9702/23/O/N/18**, Physics P2. Verify the exact QP/MS pair and final numbered question, then map it and extend the O/N P2 browser check to /21–/23.
- Continue 2018 Physics components before moving to 2017. Preserve the year → subject → component sequence and the AS-only scope.

## 95. Current checkpoint — 9 December 2026, PR #197 merged; 2018 O/N Physics P2 /21 mapped

### PR #197 merged — 9702/13/O/N/18
- PR #197 passed full Useful Tools workflow **#48368976394** (run 883): all data regressions, syntax checks and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #197 was squash-merged into `main` as `bfe7f1314d7576e11327bc83b87bd76c63343d86`.

### Completed — 9702/21/O/N/18
- Exact Cambridge QP and matching published MS verified. QP cover identifies Physics 9702/21, Paper 2 AS Level Structured Questions, October/November 2018; six questions, 60 marks, 14 printed pages plus two blank pages. Matching MS identifies 9702/21, maximum 60, Published, 10 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_21.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_21.pdf`.
- Chapter assignments: Q1 projectile motion/kinematics and kinetic energy [2,5]; Q2 momentum, collisions and Newton's laws [3]; Q3 equilibrium, power, work and energy [4,5]; Q4 superposition, coherence, interference and double slit [7,8]; Q5 electric fields and radioactive decay [9,11]; Q6 Kirchhoff's laws, series/parallel resistors, potential difference/power and drift speed [9,10].
- Added six chapter-level records, exact QP URL, continuous Q1–Q6 and exact chapter-array regressions. Browser acceptance verifies all six tasks and the exact direct QP link.
- No question wording, diagrams or mark-scheme content is stored.

### Branch status and totals
- Active branch: `topical/2018-physics-p2-v1`, based on main `bfe7f1314d7576e11327bc83b87bd76c63343d86`.
- Working-branch totals: **4,400 references** (Physics **2,772**, Maths **1,069**, CS **559**). 2018 progress: **18/39** (Maths 14/14, Physics 4/25); 21 components remain.
- PR not yet opened; run full Useful Tools CI on the final branch head before opening/merging.
- Next component: **9702/22/O/N/18**, Physics P2 variant 2. Verify exact QP/MS, all structured questions and final endpoint before mapping.

## 94. Current checkpoint — 9 December 2026, PR #196 merged; 2018 O/N Physics P1 /13 mapped

### PR #196 merged — 9702/11/O/N/18
- PR #196 passed full Useful Tools workflow **#48368239887** (run 881): all data regressions, syntax checks and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #196 was squash-merged into `main` as `a8cfba410a4daf355755777339f0eb888abe82ed`.

### Completed — 9702/13/O/N/18
- Exact Cambridge QP and matching published MS verified. QP cover identifies Physics 9702/13, Paper 1 Multiple Choice, October/November 2018; 40 questions, 40 marks, 19 printed pages plus one blank page. Matching MS cover confirms maximum 40, Published, three printed pages and Q1–Q40 answer entries.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_13.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_13.pdf`.
- Chapter assignments reviewed question-by-question: Q1–Q5 [1]; Q6 [2]; Q7–Q11 [3]; Q12–Q13 [4]; Q14 [1]; Q15–Q18 [5]; Q19–Q20 [6]; Q21–Q22 [7]; Q23–Q29 [8]; Q30–Q31 [9]; Q32–Q34 [10]; Q35 [9]; Q36–Q37 [10]; Q38–Q40 [11].
- Added 40 chapter-level records, exact QP URL, continuous Q1–Q40 and exact chapter-array regressions. Browser acceptance now verifies all 120 O/N 2018 P1 MCQs across /11, /12 and /13 and all three exact direct QP links.
- No question wording, answer keys, diagrams or mark-scheme content is stored.

### Branch status and totals
- Active branch: `topical/2018-physics-p1-v4`, based on main `a8cfba410a4daf355755777339f0eb888abe82ed`.
- Working-branch totals: **4,394 references** (Physics **2,766**, Maths **1,069**, CS **559**). 2018 progress: **17/39** (Maths 14/14, Physics 3/25); 22 components remain.
- PR not yet opened; run full Useful Tools CI on the final branch head before opening/merging.
- Next component: **9702/21/O/N/18**, Physics P2 variant 1. Verify exact QP/MS, all structured questions and final endpoint before mapping.

## 93. Current checkpoint — 9 December 2026, PR #196 browser assertion correction

- PR #196 adds 9702/11/O/N/18 and all 40 MCQs on `topical/2018-physics-p1-v3`.
- Workflow #48367639088 (run 880) passed all data regressions, calculator integration, workload checks, paper catalogue validation, topical-map validation, Study Timer presets, JavaScript syntax and Workload Manager browser acceptance.
- Topical Navigator browser acceptance then failed at the pre-existing /12-only O/N 2018 assertion: after /11 was added, the correct session result count became 80, but the old assertion still expected 40.
- Updated that assertion to expect all 80 results and verify /11 Q1/Q40 plus /12 Q1/Q20/Q40. The same assertion now checks both exact direct QP links; removed the redundant second combined-session browser block.
- No map or mapping data changed. Totals remain **4,354 references** (Physics 2,726, Maths 1,069, CS 559); 2018 progress remains **16/39** (Maths 14/14, Physics 2/25).
- Correction is committed to the same PR branch. A fresh full Useful Tools workflow is required; do not merge until all three browser suites and every other required check pass.
- Next component source audit: **9702/13/O/N/18**, Physics P1 variant 3. Exact QP/MS identities and all 40 questions are independently confirmed; topic sequence has been reviewed against the readable QP and Paperstreak index. Do not add it until PR #196 is validated and merged.

## 92. Current checkpoint — 9 December 2026, 2018 O/N Physics P1 /11 mapped

### Completed — 9702/11/O/N/18
- Verified exact QP and matching published MS. QP cover identifies Cambridge Physics 9702/11, Paper 1 Multiple Choice, October/November 2018, 40 questions, 40 marks, 21 printed pages plus three blank pages. Matching MS cover identifies 9702/11, O/N 2018, maximum 40, Published, three printed pages, with answers for Q1–Q40.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_11.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_ms_11.pdf`.
- Independently reviewed the 40-question topic sequence against the readable QP and Paperstreak index. Chapter assignments Q1–Q5 [1]; Q6–Q9 [3]; Q10 [9]; Q11–Q13 [4]; Q14–Q17 [5]; Q18–Q20 [6]; Q21–Q22 [7]; Q23–Q29 [8]; Q30–Q34 [9]; Q35–Q38 [10]; Q39–Q40 [11].
- Added 40 chapter-level records, exact QP URL, continuous Q1–Q40 and exact chapter-array regression checks. Browser acceptance now verifies both 2018 O/N P1 variants /11 and /12 together (80 MCQs) and both direct QP links.
- No question wording, answer keys, diagrams or mark-scheme content is stored.

### Branch status and totals
- Active branch: `topical/2018-physics-p1-v3`, based on main `f4a94ada4da0a5ebd1662fcaec80b45bd08d7b84`.
- Working-branch totals: **4,354 references** (Physics **2,726**, Maths **1,069**, CS **559**). 2018 progress: **16/39** (Maths 14/14, Physics 2/25); 23 components remain.
- PR not yet opened; run full Useful Tools CI on the final branch head before opening/merging.
- Next component: **9702/13/O/N/18**, Physics P1 variant 3. Verify exact QP/MS, all 40 MCQs and endpoint before mapping.

## 91. Current checkpoint — 9 December 2026, PR #194 merged; fifteenth 2018 component mapped

### PR #194 merged — 9709/43/O/N/18
- PR #194 added all seven questions from 9709/43/O/N/18.
- Full Useful Tools workflow **#48356605738** (run 876) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #194 was squash-merged into `main` as `1e7d7a3c6a03510cc94891b9fc9361af663e661a`.
- 2018 Maths P1/P4 is now complete: **14/14 components**.

### Completed mapping — 9702/12/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Physics 9702/12, Paper 1 Multiple Choice, October/November 2018, 40 questions, 40 marks, 19 printed pages plus one blank page. Matching MS is Published, maximum 40, three printed pages, with Q1–Q40 entries.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w18_qp_12.pdf`; MS: `https://dynamicpapers.com/wp-content/uploads/2015/09/9702_w18_ms_12.pdf?dl=1`.
- Added all 40 chapter-level references on `topical/2018-physics-p1-v1`. Assignments: Q1–Q5 [1]; Q6 [2]; Q7–Q10 [3]; Q11 [9]; Q12–Q14 [4]; Q15 [6]; Q16–Q19 [5]; Q20–Q21 [6]; Q22–Q23 [7]; Q24 [8]; Q25–Q26 [7]; Q27–Q30 [8]; Q31–Q33 [9]; Q34 [10]; Q35 [9]; Q36–Q38 [10]; Q39–Q40 [11].
- Added exact-source, continuous Q1–Q40, exact chapter-array regressions and browser acceptance for all 40 MCQs and the direct QP.
- Working-branch totals: **4,314 references** (Physics **2,686**, Maths **1,069**, CS **559**). 2018 progress: **15/39** (Maths 14/14, Physics 1/25).

### Validation / merge status
- The /12 mapping is committed on `topical/2018-physics-p1-v1` and is not yet PR-tested. Run full Useful Tools CI, including all browser suites, before opening/merging.
- The Useful Tools workflow remains pinned to `ubuntu-24.04`; PR #194 run #876 passed all suites.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next Physics component: **9702/11/O/N/18**, Paper 1. Verify the exact QP/MS pair and all 40 MCQs; preserve variant completeness. Then finish 2018 Physics P1 /11 and /13 before moving to P2/P3.

## 90. Current checkpoint — 9 December 2026, PR #193 merged; all 2018 Maths P1/P4 components mapped

### PR #193 merged — 9709/42/O/N/18
- PR #193 added all seven questions from 9709/42/O/N/18.
- Full Useful Tools workflow **#48355751964** (run 874) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #193 was squash-merged into `main` as `13311f55c2f97086ba3fb001414db7b4cf347486`.

### Completed mapping — 9709/43/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/43, Paper 4 Mechanics 1, October/November 2018, 50 marks, 13 printed pages plus three blank pages; all seven questions Q1–Q7 inspected. Matching MS is Published, maximum 50, 11 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_43.pdf`; MS: `https://dynamicpapers.com/wp-content/uploads/2015/09/9709_w18_ms_43.pdf?dl=1`.
- Topic assignments: Q1 [4.1]; Q2 [4.1]; Q3 [4.5]; Q4 [4.2]; Q5 [4.2,4.4]; Q6 [4.2,4.4,4.5]; Q7 [4.2].
- Added exact-source, continuous Q1–Q7 and exact topic-array regressions; browser acceptance verifies all 21 O/N P4 tasks across /41–/43 and all three direct QP links.
- Working-branch totals after /43 addition: **4,274 references** (Physics **2,646**, Maths **1,069**, CS **559**). 2018 progress: **14/39** (Maths 14/14, Physics 0/25). All 2018 Maths P1/P4 components are now complete.

### Validation / merge status
- The /43 mapping is committed on `topical/2018-maths-p4-v3` and is not yet PR-tested. Run full Useful Tools CI, including all browser suites, before opening/merging.
- The Useful Tools workflow is pinned to `ubuntu-24.04`; run #874 passed all suites.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/12/O/N/18**, Physics Paper 1 variant 2. Verify the exact QP/MS pair, all 40 MCQs and variant completeness before mapping. Then proceed through 2018 Physics P1/P2/P3 variants.

## 89. Current checkpoint — 9 December 2026, PR #192 merged; thirteenth 2018 component mapped

### PR #192 merged — 9709/41/O/N/18
- PR #192 added all seven questions from 9709/41/O/N/18.
- Full Useful Tools workflow **#48355006212** (run 872) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #192 was squash-merged into `main` as `3c69f02cd1ba5abacbb1c3582381267b4510092e`.

### Completed mapping — 9709/42/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/42, Paper 4 Mechanics 1, October/November 2018, 50 marks, 14 printed pages plus two blank pages; all seven questions Q1–Q7 inspected. Matching MS is Published, maximum 50, 16 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_42.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_42.pdf`.
- Topic assignments: Q1 [4.1]; Q2 [4.1]; Q3 [4.2]; Q4 [4.1,4.2,4.4]; Q5 [4.2]; Q6 [4.2,4.4,4.5]; Q7 [4.2,4.4,4.5].
- Added exact-source, continuous Q1–Q7, exact topic-array regressions; browser acceptance verifies all 14 O/N P4 tasks across /41 and /42 and both direct QP links.
- Working-branch totals after /42 addition: **4,267 references** (Physics **2,646**, Maths **1,062**, CS **559**). 2018 progress: **13/39** (Maths 13/14, Physics 0/25).

### Validation / merge status
- The /42 mapping is committed on `topical/2018-maths-p4-v2` and is not yet PR-tested. Run full Useful Tools CI, including all browser suites, before opening/merging.
- The Useful Tools workflow is pinned to `ubuntu-24.04`; run #872 passed all suites.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9709/43/O/N/18**, Maths Mechanics Paper 4 variant 3. Verify exact QP/MS pair and all seven questions before mapping. Then complete 2018 Physics P1/P2/P3 variants, followed by 2017–2015.

## 88. Current checkpoint — 9 December 2026, twelfth 2018 component mapped

### Completed — 9709/41/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/41, Paper 4 Mechanics 1, October/November 2018, 50 marks, 12 printed pages; seven questions Q1–Q7 inspected. Matching MS is Published, maximum 50, 11 printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_41.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_41.pdf`.
- Added all seven question references on `topical/2018-maths-p4-v1` using existing Mechanics taxonomy. Topic arrays: Q1 [4.2,4.4]; Q2 [4.4,4.5]; Q3 [4.5]; Q4 [4.1,4.2,4.4]; Q5 [4.1]; Q6 [4.1,4.2,4.4]; Q7 [4.2].
- Added exact-source, continuous Q1–Q7, exact topic-array regressions and browser acceptance for all seven questions plus the exact QP link.
- Working-branch totals: **4,260 references** (Physics **2,646**, Maths **1,055**, CS **559**). 2018 progress: **12/39** (Maths 12/14, Physics 0/25).

### Validation / merge status
- The /41 mapping is committed on `topical/2018-maths-p4-v1` and is not yet PR-tested. Run full Useful Tools CI, including all browser suites, before opening/merging.
- The Useful Tools workflow is pinned to `ubuntu-24.04` following the Playwright dependency installation failure on the moving `ubuntu-latest` image; run #870 passed with the pin.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9709/42/O/N/18**, Maths Mechanics Paper 4 variant 2. Verify exact QP/MS pair and all seven questions before mapping. Then complete O/N /43 and proceed to remaining 2018 Physics P1/P2/P3 variants.

## 87. Current checkpoint — 9 December 2026, PR #191 merged; eleventh 2018 Maths component mapped

### PR #191 merged — 9709/13/O/N/18
- PR #191 added all eleven questions from 9709/13/O/N/18. Q6's three-dimensional vectors are explicitly marked legacy/off-syllabus; Q10 maps to current P1 integration and differentiation.
- The first workflow #868 corrected the overall Maths P1 browser total from 641 to 652. A subsequent Playwright dependency setup failure on the moving `ubuntu-latest` runner was resolved by pinning the Useful Tools workflow to `ubuntu-24.04`.
- Full Useful Tools workflow **#48353735665** (run 870) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #191 was squash-merged into `main` as `89a0d77a28013c2b62a28df48232403142dab8c6`.

### 2018 Maths progress
- 2018 inventory: 14 Maths + 25 Physics AS components (39 total).
- Mapped: **11/39** (Maths 11/14; Physics 0/25). The 2018 Maths P1 set is now complete across F/M, M/J and O/N variants. Four P4 components are mapped; remaining O/N P4 /41–/43 are next.
- Main totals after PR #191: **4,253 references** (Physics 2,646, Maths 1,048, CS 559).

### Resume point
- Next component: **9709/41/O/N/18**, Maths Mechanics Paper 4. Verify exact QP/MS pair and all seven questions, then map against the existing Mechanics taxonomy. Do not expand Maths P2; the agreed Maths scope is P1/P4 only.
- Active branch: `topical/2018-maths-on-p2-v1` (rename/recreate if needed; no P2 work has been committed).
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 86. Current checkpoint — 9 December 2026, PR #191 CI runner pin

- PR #191's first run #868 exposed a stale default Maths P1 browser total (641 → 652); that test was corrected.
- Retry #869 then passed all data regressions and syntax checks but failed before browser execution during `npx playwright install --with-deps chromium`: the moving `ubuntu-latest` runner resolved to a newer Ubuntu image whose apt repositories no longer supplied several font package names expected by Playwright's dependency installer.
- Pinned the Useful Tools workflow runner from `ubuntu-latest` to `ubuntu-24.04` to keep the browser-test environment stable and compatible with the existing Playwright dependency setup. This is a CI environment reliability adjustment, not an application-code change.
- Rerun full CI on the updated PR head. Do not merge until the three browser suites and final syntax checks pass.
- PR #191 remains open; branch totals **4,253 references** (Physics 2,646, Maths 1,048, CS 559); 2018 progress **11/39** (Maths 11/14, Physics 0/25).

## 85. Current checkpoint — 9 December 2026, PR #191 browser total correction

- PR #191 adds 9709/13/O/N/18 on `topical/2018-maths-on-p1-v13`.
- Workflow #868 (`48353037094`) passed grade/calculator, workload, paper catalogue, topical-map data regression, Study Timer data and Workload Manager browser acceptance. Topical Navigator browser acceptance then exposed one stale aggregate browser count: default Maths P1 expected 641 mapped questions, but the newly added eleven /13 questions make the correct count **652**.
- Updated the browser assertion from 641 to 652 and its description to include O/N 2018 /13. The year-specific O/N 2018 assertion already checks all 33 questions across /11–/13 and exact QP links.
- Rerun full Useful Tools CI on the new PR head; do not merge until all three browser suites and final syntax checks pass.
- Branch totals remain **4,253 references** (Physics 2,646, Maths 1,048, CS 559); 2018 progress remains **11/39** (Maths 11/14, Physics 0/25).

## 84. Current checkpoint — 9 December 2026, PR #190 merged; eleventh 2018 Maths component mapped

### PR #190 merged — 9709/12/O/N/18
- PR #190 added all eleven questions from 9709/12/O/N/18. Q7's three-dimensional vectors are explicitly marked legacy/off-syllabus.
- Full Useful Tools workflow **#48329038544** (run 866) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #190 was squash-merged into `main` as `379900ba83017b0af6ee3f8ccd9e52bb55858f24`.

### Completed mapping — 9709/13/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/13, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages; all eleven questions Q1–Q11 inspected. Matching MS cover identifies 9709/13, October/November 2018, maximum 75, Published, 15 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_13.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_13.pdf`.
- Topic assignments: Q1 [1.6]; Q2 [1.7]; Q3 [1.4]; Q4 [1.3]; Q5 [1.6]; Q6 legacy 3D vectors; Q7 [1.5]; Q8 [1.7,1.8]; Q9 [1.1,1.3]; Q10 [1.7,1.8]; Q11 [1.1,1.2].
- Q6 is legacy/off-syllabus. Q10's volume of revolution is explicitly within current 2026–2027 P1 Integration (1.8); its normal-to-curve part maps to Differentiation (1.7).
- Added exact-source, continuous Q1–Q11, ordered topic-array and legacy-reason regression checks; browser acceptance now checks all 33 O/N P1 questions across /11–/13 and all three exact direct QP links.
- Working-branch totals after /13 addition: **4,253 references** (Physics **2,646**, Maths **1,048**, CS **559**). 2018 progress: **11/39** (Maths 11/14; Physics 0/25).

### Validation / merge status
- The /13 mapping is committed on `topical/2018-maths-on-p1-v13` and is not yet PR-tested. Run full Useful Tools CI, including all browser suites, before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9709/21/O/N/18**, Maths Paper 2. Verify its exact QP/MS pair, complete printed endpoint and AS topic coverage before mapping.
- After O/N P2 /21–/23, continue remaining 2018 components, then 2017, 2016 and the 2015 source audit. Keep AS-only scope.

## 83. Current checkpoint — 9 December 2026, PR #189 merged; tenth 2018 Maths component mapped

### PR #189 merged — 9709/11/O/N/18
- PR #189 added all eleven questions from 9709/11/O/N/18. Q8's three-dimensional vectors are explicitly marked legacy/off-syllabus.
- Full Useful Tools workflow **#48328288160** (run 864) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #189 was squash-merged into `main` as `36777ba0bcdc5e840a792b85108ed0333f54239f`.

### Completed mapping — 9709/12/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/12, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages; all eleven questions Q1–Q11 inspected. Matching MS cover identifies 9709/12, October/November 2018, maximum 75, Published, 18 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_12.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_12.pdf`.
- Mapped Q1 [1.6], Q2 [1.8], Q3 [1.3,1.7], Q4 [1.5], Q5 [1.6], Q6 [1.5], Q7 legacy/off-syllabus 3D vectors, Q8 [1.4], Q9 [1.1,1.2], Q10 [1.3], Q11 [1.7,1.8].
- Q7 is deliberately not forced into a current topic because the 2026–2027 P1 tree has no 3D vector topic.
- Added exact-source, continuous Q1–Q11, exact ordered topic-array and legacy-reason regression assertions. Browser acceptance checks all 22 O/N 2018 P1 questions across /11 and /12 and both direct QP links.
- Working-branch totals: **4,242 references** (Physics **2,646**, Maths **1,037**, CS **559**). 2018 progress: **10/39 mapped** (Maths 10/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-on-p1-v12`. PR #190 is to be opened for 9709/12/O/N/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/13/O/N/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 82. Current checkpoint — 9 December 2026, PR #188 merged; ninth 2018 Maths component mapped

### PR #188 merged — 9709/43/M/J/18
- PR #188 added all seven questions from 9709/43/M/J/18 and mapped them to the Mechanics taxonomy.
- Full Useful Tools workflow **#48327515986** (run 862) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #188 was squash-merged into `main` as `7a3bea08c61668b9876b272fdac8b4271a0a0665`.

### Completed mapping — 9709/11/O/N/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/11, Paper 1 Pure Mathematics 1, October/November 2018, 75 marks, 20 printed pages; all eleven questions Q1–Q11 inspected. Matching MS cover identifies 9709/11, October/November 2018, maximum 75, Published, 14 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_qp_11.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_w18_ms_11.pdf`.
- Mapped Q1 [1.1], Q2 [1.1,1.3], Q3 [1.3], Q4 [1.6], Q5 [1.5], Q6 [1.7,1.8], Q7 [1.3,1.8], Q8 legacy/off-syllabus 3D vectors, Q9 [1.4], Q10 [1.7], Q11 [1.2].
- Q8 is deliberately not forced into a current topic because the 2026–2027 P1 tree has no 3D vector topic.
- Added exact-source, continuous Q1–Q11, exact ordered topic-array and legacy-reason regression assertions. Browser acceptance checks all eleven O/N 2018 P1 questions and the direct /11 QP link.
- Working-branch totals: **4,231 references** (Physics **2,646**, Maths **1,026**, CS **559**). 2018 progress: **9/39 mapped** (Maths 9/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-on-p1-v11`. PR #189 is to be opened for 9709/11/O/N/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/12/O/N/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 81. Current checkpoint — 9 December 2026, PR #186 merged; eighth 2018 Maths component mapped

### PR #186 merged — 9709/42/M/J/18
- PR #186 added all seven questions from 9709/42/M/J/18 and mapped them to the Mechanics taxonomy.
- Full Useful Tools workflow **#48326667452** (run 858) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #186 was squash-merged into `main` as `b3339887862db7bd6069489b1fa6c416c78244dd`.

### Completed mapping — 9709/43/M/J/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/43, Paper 4 Mechanics 1, May/June 2018, 50 marks, 14 printed pages plus two blank pages; all seven questions Q1–Q7 inspected. Matching MS cover identifies 9709/43, May/June 2018, maximum 50, Published, 12 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_43.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_43.pdf`.
- Mapped Q1 [4.2], Q2 [4.2], Q3 [4.1], Q4 [4.5], Q5 [4.1], Q6 [4.4,4.5], Q7 [4.2].
- Added exact-source, continuous Q1–Q7 and exact ordered Mechanics-topic regression assertions. Browser acceptance checks all 21 M/J 2018 P4 questions across /41, /42 and /43 and all three direct QP links.
- Working-branch totals: **4,220 references** (Physics **2,646**, Maths **1,015**, CS **559**). 2018 progress: **8/39 mapped** (Maths 8/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p4-v43`. PR #187 is to be opened for 9709/43/M/J/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/11/O/N/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 80. Current checkpoint — 9 December 2026, PR #185 merged; seventh 2018 Maths component mapped

### PR #185 merged — 9709/41/M/J/18
- PR #185 added all seven questions from 9709/41/M/J/18 and mapped them to the Mechanics taxonomy.
- Full Useful Tools workflow **#48325944862** (run 856) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #185 was squash-merged into `main` as `23b4b814b681548e94c8d580f1c2f055bdb269a0`.

### Completed mapping — 9709/42/M/J/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/42, Paper 4 Mechanics 1, May/June 2018, 50 marks, 13 printed pages plus three blank pages; all seven questions Q1–Q7 inspected. Matching MS cover identifies 9709/42, May/June 2018, maximum 50, Published, 14 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_42.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_42.pdf`.
- Mapped Q1 [4.5], Q2 [4.4,4.5], Q3 [4.1], Q4 [4.2], Q5 [4.1], Q6 [4.2], Q7 [4.1,4.2,4.4,4.5].
- Added exact-source, continuous Q1–Q7 and exact ordered Mechanics-topic regression assertions. Browser acceptance checks all 14 M/J 2018 P4 questions across /41 and /42 and both direct QP links.
- Working-branch totals: **4,213 references** (Physics **2,646**, Maths **1,008**, CS **559**). 2018 progress: **7/39 mapped** (Maths 7/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p4-v42`. PR #186 is to be opened for 9709/42/M/J/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/43/M/J/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 79. Current checkpoint — 9 December 2026, PR #184 merged; sixth 2018 Maths component mapped

### PR #184 merged — 9709/13/M/J/18
- PR #184 added all eleven questions from 9709/13/M/J/18. Q9's three-dimensional vectors are explicitly marked legacy/off-syllabus.
- Full Useful Tools workflow **#48325027831** (run 854) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #184 was squash-merged into `main` as `fe6179bee80a7fc729b3270730d3001c45e64e14`.

### Completed mapping — 9709/41/M/J/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/41, Paper 4 Mechanics 1, May/June 2018, 50 marks, 14 printed pages plus two blank pages; all seven questions Q1–Q7 inspected. Matching MS cover identifies 9709/41, May/June 2018, maximum 50, Published, 10 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_41.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_41.pdf`.
- Mapped Q1 [4.2], Q2 [4.1], Q3 [4.1,4.4], Q4 [4.2], Q5 [4.2], Q6 [4.5], Q7 [4.1,4.4].
- Added exact-source, continuous Q1–Q7 and exact ordered Mechanics-topic regression assertions. Browser acceptance verifies all seven questions and the direct /41 QP link.
- Working-branch totals: **4,206 references** (Physics **2,646**, Maths **1,001**, CS **559**). 2018 progress: **6/39 mapped** (Maths 6/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p4-v41`. PR #185 is to be opened for 9709/41/M/J/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/42/M/J/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 78. Current checkpoint — 9 December 2026, PR #183 merged; fifth 2018 Maths component mapped

### PR #183 merged — 9709/12/M/J/18
- PR #183 added all eleven questions from 9709/12/M/J/18. Q5's three-dimensional vectors are explicitly marked legacy/off-syllabus.
- Full Useful Tools workflow **#48324251656** (run 852) passed all data regressions, syntax checks and all three browser acceptance suites.
- PR #183 was squash-merged into `main` as `c6ba6e8ef60eb844b92d76f20c603c11febb8815`.

### Completed mapping — 9709/13/M/J/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/13, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks, 20 printed pages; all 11 questions Q1–Q11 inspected. Matching MS cover identifies 9709/13, May/June 2018, maximum 75, Published, 17 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_13.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_13.pdf`.
- Mapped Q1 [1.1], Q2 [1.6], Q3 [1.6], Q4 [1.8], Q5 [1.4], Q6 [1.3], Q7 [1.5], Q8 [1.7], Q9 legacy/off-syllabus 3D vectors, Q10 [1.1,1.2], Q11 [1.7,1.8].
- Q9 is deliberately not forced into a current topic because the 2026–2027 P1 tree has no 3D vector topic.
- Added exact-source, continuous Q1–Q11, exact ordered topic-array and legacy-reason regression assertions. Browser acceptance checks all 32 M/J 2018 P1 questions across /11, /12 and /13 and all three direct QP links.
- Working-branch totals: **4,199 references** (Physics **2,646**, Maths **994**, CS **559**). 2018 progress: **5/39 mapped** (Maths 5/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p1-v13`. PR #184 is to be opened for 9709/13/M/J/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: continue 2018 M/J Maths P4 variants /41–/43 after closing M/J P1 /13.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 77. Current checkpoint — 9 December 2026, PR #182 merged; fourth 2018 Maths component mapped

### PR #182 merged — 9709/11/M/J/18
- PR #182 added all ten questions from 9709/11/M/J/18, with Q7 three-dimensional vectors explicitly marked legacy/off-syllabus.
- Full Useful Tools workflow **#48281565374** (run 850) passed all data regressions, JavaScript syntax checks and all three browser acceptance suites.
- PR #182 was squash-merged into `main` as `74b9fc051fc77dfd112247eac3011690b04c834b`.

### Completed mapping — 9709/12/M/J/18
- Exact Cambridge QP/MS pair verified. QP cover identifies Mathematics 9709/12, Paper 1 Pure Mathematics 1, May/June 2018, 75 marks, 20 printed pages; all 11 questions Q1–Q11 inspected. Matching MS cover identifies 9709/12, May/June 2018, maximum 75, Published, 18 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_12.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_12.pdf`.
- Mapped Q1 [1.6], Q2 [1.1,1.3], Q3 [1.6], Q4 [1.2,1.5], Q5 legacy/off-syllabus 3D vectors, Q6 [1.4], Q7 [1.1,1.2], Q8 [1.3], Q9 [1.7,1.8], Q10 [1.5], Q11 [1.7,1.8].
- Q5 is deliberately not forced into a current topic because the 2026–2027 P1 tree has no 3D vector topic.
- Added exact-source, continuous Q1–Q11, exact ordered topic-array and legacy-reason regression assertions. Browser acceptance checks all 21 M/J 2018 P1 questions across /11 and /12 and both direct QP links.
- Working-branch totals: **4,188 references** (Physics **2,646**, Maths **983**, CS **559**). 2018 progress: **4/39 mapped** (Maths 4/14; Physics 0/25). 2019 remains complete.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p1-v12`. PR #183 is to be opened for 9709/12/M/J/18; require the full Useful Tools workflow, including all three browser suites, before merging.
- Next component: **9709/13/M/J/18**.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

## 76. Current checkpoint — 9 December 2026, PR #181 merged; third 2018 Maths component mapped

### PR #181 merged — 9709/42/F/M/18
- PR #181 added all seven questions from 9709/42/F/M/18, mapped to the Mechanics taxonomy.
- Full Useful Tools workflow **#48280940004** (run 848) passed: catalogue/map regressions, syntax and all three browser suites.
- PR #181 was squash-merged into `main` as `aeab4692901522f8e83602017a24591697ae5728`.

### Completed mapping — 9709/11/M/J/18
- Exact Cambridge QP/MS pair verified: 9709/11, Paper 1 Pure Mathematics 1, May/June 2018; QP 75 marks, 19 printed pages plus one blank page, Q1–Q10; matching MS maximum 75, Published, 15 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_qp_11.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_s18_ms_11.pdf`.
- Mapped all ten questions. Q7 is three-dimensional vector geometry, explicitly tagged legacy/off-syllabus; the other nine questions have topic-level mappings.
- Added exact-source, Q1–Q10 sequence, exact topic-array and legacy regression checks; browser acceptance verifies all ten questions and the exact direct QP link.
- 2018 progress: **3/39 mapped** (Maths 3/14; Physics 0/25). Next: 9709/12/M/J/18.

### Current branch / validation
- Active branch: `topical/2018-maths-mj-p1-v11`; PR #182 is open for the third 2018 component. Require full Useful Tools CI before merging.
- Current branch totals: **4,177 references** (Physics 2,646; Maths 972; CS 559). 2019 remains complete.


## 75. Current checkpoint — 9 December 2026, PR #180 merged; second 2018 Maths component mapped

### PR #180 merged — 9709/12/F/M/18
- PR #180 added all 11 questions from 9709/12/F/M/18. Q7's three-dimensional vectors are explicitly marked legacy/off-syllabus because the current 2026–2027 P1 topic tree has no vector topic.
- Full Useful Tools workflow **#48280398707** (run 846) passed: data regressions, syntax and all three browser suites.
- PR #180 was squash-merged into `main` as `87878196398655d329e9a91566951200cbace2cd`.

### Completed mapping — 9709/42/F/M/18
- Exact Cambridge QP/MS pair verified: 9709/42, Paper 4 Mechanics 1, February/March 2018; QP 50 marks, 12 printed pages, Q1–Q7; matching MS maximum 50, Published, nine printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_42.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_42.pdf`.
- Mapped all seven questions to Mechanics topics: Newton's laws, forces/equilibrium, energy/work/power and straight-line kinematics.
- Added exact-source, Q1–Q7 sequence and topic-array regression checks; browser acceptance verifies all seven questions and exact direct QP link.
- 2018 progress: **2/39 mapped** (Maths 2/14; Physics 0/25). Next: 9709/11/M/J/18.

### Current branch / validation
- Active branch: `topical/2018-maths-p4-fm`; PR #181 is open for the second 2018 Maths component. Require full Useful Tools CI before merging.
- Current branch totals: **4,167 references** (Physics 2,646; Maths 962; CS 559). 2019 remains complete.


## 74. Current checkpoint — 9 December 2026, PR #179 merged; first 2018 Maths component mapped

### PR #179 merged — 2018 inventory regression
- PR #179 added the 2018 external inventory audit and exact catalogue assertions for all 39 in-scope component keys.
- Full Useful Tools workflow **#48278709918** (run 842) passed: catalogue regressions, topical-map validation, syntax and all three browser suites.
- PR #179 was squash-merged into `main` as `a7cf5324bf373e152e549d43df122a22d552da0a`.

### Completed mapping — 9709/12/F/M/18
- Exact Cambridge QP/MS pair verified: 9709/12, Paper 1 Pure Mathematics 1, February/March 2018; QP 75 marks, 20 printed pages, Q1–Q11; matching MS maximum 75, Published, 13 printed pages.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_qp_12.pdf`; MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9709_m18_ms_12.pdf`.
- Mapped all 11 questions. Q7 is a three-dimensional vector problem outside the current 2026–2027 P1 topic tree and is marked legacy/off-syllabus with an explicit reason. Other questions have topic-level mappings.
- Added exact-source, Q1–Q11 sequence, exact topic-array and Q7 legacy regression checks; browser acceptance verifies all 11 questions and exact direct QP link.
- 2018 progress: **1/39 mapped** (Maths 1/14; Physics 0/25). Next: 9709/42/F/M/18.


### PR #180 CI correction — 2018 year coverage assertion
- Initial workflow #844 (run `48279891235`) passed the catalogue inventory regression and earlier data checks, then failed at the generic topical-map year-set assertion.
- The new 9709/12/F/M/18 mapping correctly introduces year `18`; the expected year list still began at `19`. Updated the assertion to include `18`. No question mapping or catalogue data was changed.
- Rerun the full workflow on the updated PR head; do not merge until data, syntax and all browser suites pass.


### PR #180 browser-count correction — include 2018 P1 questions
- Workflow #845 (run `48280115202`) passed all data and syntax checks plus Workload Manager browser acceptance. Topical Navigator browser acceptance then failed at its default Maths P1 total.
- The existing browser assertion expected 576 references for the 2019–2026 mapped variants. Adding all 11 questions from 9709/12/F/M/18 correctly raises that total to **587**. Updated the assertion and description to include 2018.
- Rerun the complete workflow on the updated PR head; do not merge until all browser suites pass.

### Current branch / validation
- Active branch: `topical/2018-maths-p1-fm-v2`; PR #180 is open for the first 2018 mapping. Require full Useful Tools CI before merging.
- 2019 remains complete: 4,149 references (Physics 2,646; Maths 944; CS 559). The 2018 component adds 11 references on the PR branch.


## 73. Current checkpoint — 9 December 2026, PR #178 merged; 2019 complete and 2018 inventory reconciled

### PR #178 merged — final 2019 Physics component
- PR #178 (9702/36/O/N/19) passed full Useful Tools workflow **#48277572144** (run 840): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #178 was squash-merged into `main` as `088532f8c6177e9394d7d2de9bd7266bf3744a9b`.
- 2019 is now complete: 14 Maths P1/P4 components and 25 Physics P1/P2/P3 components mapped and endpoint-tested. Total topical references: **4,149** (Physics 2,646; Maths 944; CS 559).

### 2018 external inventory audit
- Reconciled the 2018 Cambridge AS component inventory using the F/M, M/J and O/N 9709 Mathematics and 9702 Physics grade-threshold tables.
- Expected scope: **14 Maths components** (F/M /12 and /42; M/J and O/N /11–/13 and /41–/43) plus **25 Physics components** (F/M /12, /22, /33; M/J /11–/13, /21–/23, /31–/35; O/N /11–/13, /21–/23, /31, /33–/36). Total **39**.
- All 39 expected component keys are present in the existing 2018 catalogue manifests. Added regression coverage to `past-papers/catalogue-tests.js` to assert the exact session-specific AS component sets and matching direct QP/MS filename patterns.
- The catalogue manifests include out-of-scope A2 components; those are explicitly excluded from AS totals.
- No 2018 topical-map groups are present yet: **0/39 mapped**. This audit does not claim QP/MS content or final endpoints have been inspected.

### Current branch / validation
- Active branch: `topical/2018-inventory-audit`. Documentation and catalogue-inventory regression changes are committed; open the documentation/test PR and require full CI before merge.
- Audit: `question-vault/2018-external-component-inventory-audit.md`.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Begin 2018 mapping with **9709/12/F/M/18** (Maths P1). Verify exact QP/MS pair, cover identity, final question and matching endpoint before classifying questions.
- Then continue Maths P4 and Physics P1/P2/P3 component-by-component. Preserve the verified session-specific gaps: O/N Physics P3 has no /32; M/J Physics P3 has no /36.
- Keep the 2020–2015 scope AS-only and require full data, syntax and browser CI before every merge.

## 72. Current checkpoint — 9 December 2026, PR #177 merged; twenty-fifth 2019 Physics component

### PR #177 merged
- PR #177 (9702/35/O/N/19) passed full Useful Tools workflow **#48276856716** (run 838): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #177 was squash-merged into `main` as `100e1366ff15fe239f9a97e693c71bc36634e51a`.

### Completed source audit and mapping — 9702/36/O/N/19
- Exact Cambridge QP identity verified: Physics 9702/36, Paper 3 Advanced Practical Skills 2, October/November 2019; two practical questions, 40 marks, 11 printed pages plus one blank page.
- Matching published MS verified: Physics 9702/36, October/November 2019, maximum 40, Published, eight printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_36.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_36.pdf`.
- Readable QP/MS independently inspected at Dynamic Papers. Q1 loaded wooden-strip equilibrium with a modelling-clay cylinder, repeated x/L readings, squared-variable table/graph and gradient/intercept; Q2 wire expansion under electric current with current/voltage/height/temperature measurements, uncertainty, relationship testing, limitations and improvements.
- Added both Q1–Q2 task references using the existing Paper 3 practical-skills taxonomy. Added exact-source, sequential endpoint and exact skill-array data assertions. Updated the O/N P3 browser check to cover all ten tasks across /31 and /33–/36 and all five direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Current totals and 2019 Physics progress
- **2019 Physics inventory: 25 of 25 AS components mapped.** All expected F/M, M/J and O/N P1/P2/P3 components are now covered.
- Working branch totals after /36 O/N addition: **4,149 references** (Physics **2,646**, Maths **944**, CS **559**).

### Validation / merge status
- Active branch: `topical/2019-on-p3-finish`. The /36 change is committed to this branch; open/update its PR and require the complete Useful Tools workflow before merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Once the /36 PR passes and merges, 2019 is complete. Next task is an independent 2018 inventory reconciliation for 9709 Maths P1/P4 and 9702 Physics P1/P2/P3; confirm the expected released component sets from authoritative session sources before mapping.
- Keep exact session/component suffixes, the Pakistan AS scope, and the requirement for complete data, syntax and browser CI before every merge.

## 71. Current checkpoint — 9 December 2026, PR #176 merged; twenty-fourth 2019 Physics component

### PR #176 merged
- PR #176 (9702/34/O/N/19) passed full Useful Tools workflow **#48276415034** (run 836): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #176 was squash-merged into `main` as `b810278ca840498296d964e89b7f09acfb8124a8`.

### Completed source audit and mapping — 9702/35/O/N/19
- Exact Cambridge QP identity verified: Physics 9702/35, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 12 printed pages.
- Matching published MS verified: Physics 9702/35, October/November 2019, maximum 40, Published, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_35.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_35.pdf`.
- Readable QP/MS independently inspected at Dynamic Papers. Q1 paper-clip chain and modelling-clay pendulum, period readings, T² table/graph and line analysis; Q2 attraction between two bar magnets, incline-angle and separation measurements, uncertainty, relationship testing, limitations and improvements.
- Added both Q1–Q2 task references using the existing Paper 3 practical-skills taxonomy. Added exact-source, sequential endpoint and exact skill-array data assertions. Updated the O/N P3 browser check to cover all eight tasks across /31, /33, /34 and /35 and all four direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Current totals and 2019 Physics progress
- 2019 Physics inventory remains 25 independently reconciled AS components.
- **24 of 25 mapped; 1 remains.** All 2019 P1/P2 variants are complete. Paper 3 mapped: F/M /33; M/J /31–/35; O/N /31, /33, /34 and /35.
- Working branch totals after /35 O/N addition: **4,147 references** (Physics **2,644**, Maths **944**, CS **559**).

### Validation / merge status
- Active branch: `topical/2019-on-p3-final`. The /35 change is committed to this branch; open/update its PR and require the complete Useful Tools workflow before merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Final 2019 Physics component: **9702/36/O/N/19**. Verify its exact QP/MS pair, paper identity and two-task endpoint independently before mapping.
- After completing all 25 2019 Physics components, reconcile the year-level audit and begin 2018. Preserve exact variant/session suffixes and the AS-only P1/P2/P3 scope.

## 70. Current checkpoint — 9 December 2026, PR #175 merged; twenty-third 2019 Physics component

### PR #175 merged
- PR #175 (9702/33/O/N/19) passed full Useful Tools workflow **#48275943749** (run 834): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #175 was squash-merged into `main` as `834f1ecacd6dc13f665e33da812d87f7908f181c`.

### Completed source audit and mapping — 9702/34/O/N/19
- Exact Cambridge QP identity verified: Physics 9702/34, Paper 3 Advanced Practical Skills 2, October/November 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages.
- Matching published MS verified: Physics 9702/34, October/November 2019, maximum 40, Published, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_34.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_34.pdf`.
- Readable QP/MS independently inspected at Dynamic Papers. Q1 investigates oscillations of a wooden strip balanced on a curved beaker, using x and period measurements, squared-value table and graph, gradient/intercept and an estimate of g. Q2 investigates the force needed to pull a cylinder over a step, measuring board thickness, cylinder dimensions, weight, angle and force; uncertainty, relationship testing, limitations and improvements.
- Added both Q1–Q2 task references using the existing Paper 3 practical-skills taxonomy. Added exact-source, sequential endpoint and exact skill-array data assertions. Updated the O/N P3 browser check to cover all six tasks across /31, /33 and /34 and all three direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Current totals and 2019 Physics progress
- 2019 Physics inventory remains 25 independently reconciled AS components.
- **23 of 25 mapped; 2 remain.** All 2019 P1/P2 variants are complete. Paper 3 mapped: F/M /33; M/J /31–/35; O/N /31, /33 and /34.
- Working branch totals after /34 O/N addition: **4,145 references** (Physics **2,642**, Maths **944**, CS **559**).

### Validation / merge status
- Active branch: `topical/2019-on-p3-last`. The /34 change is committed to this branch; open/update its PR and require the complete Useful Tools workflow before merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next components: **9702/35/O/N/19 and 9702/36/O/N/19**. Verify each exact QP/MS pair, paper identity and two-task endpoint independently before mapping.
- After completing all 25 2019 Physics components, reconcile the year-level audit and begin 2018. Preserve exact variant/session suffixes and the AS-only P1/P2/P3 scope.

## 69. Current checkpoint — 9 December 2026, PR #174 merged; twenty-second 2019 Physics component

### PR #174 merged
- PR #174 (9702/31/O/N/19) passed full Useful Tools workflow **#48275535273** (run 832): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #174 was squash-merged into `main` as `0450d86a55587076d0cd29716af788d7148873cf`.

### Completed source audit and mapping — 9702/33/O/N/19
- Exact Cambridge QP identity verified: Physics 9702/33, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages.
- Matching published MS verified: Physics 9702/33, October/November 2019, maximum 40, Published, eight printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_33.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_33.pdf`.
- Readable QP/MS independently inspected at Dynamic Papers. Q1 is metre-rule equilibrium with repeated x/y measurements, table, graph, gradient/intercept and a derived mass. Q2 investigates oscillations of a magnet attached to springs with different magnetic interactions: period measurements, separation, uncertainty, relationship testing, limitations and improvements.
- Added both Q1–Q2 task references using the existing Paper 3 practical-skills taxonomy. Added exact-source, sequential endpoint and exact skill-array data assertions. Updated the O/N P3 browser check to cover all four tasks across /31 and /33 and both direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Current totals and 2019 Physics progress
- 2019 Physics inventory remains 25 independently reconciled AS components.
- **22 of 25 mapped; 3 remain.** All 2019 P1/P2 variants are complete. Paper 3 mapped: F/M /33; M/J /31–/35; O/N /31 and /33.
- Working branch totals after /33 O/N addition: **4,143 references** (Physics **2,640**, Maths **944**, CS **559**).

### Validation / merge status
- Active branch: `topical/2019-on-p3-next`. The /33 change is committed to this branch; open/update its PR and require the complete Useful Tools workflow before merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next components: **9702/34/O/N/19, /35/O/N/19 and /36/O/N/19**. Verify each exact QP/MS pair, paper identity and two-task endpoint independently before mapping.
- After completing all 25 2019 Physics components, reconcile the year-level audit and begin 2018. Preserve exact variant/session suffixes and the AS-only P1/P2/P3 scope.

## 68. Current checkpoint — 9 December 2026, PR #173 merged; twenty-first 2019 Physics component

### PR #173 merged
- PR #173 (9702/35/M/J/19) passed full Useful Tools workflow **#48194496569** (run 830): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #173 was squash-merged into `main` as `f165f2d35c1f769cb5b51322566b356d515018a1`. PR #172 (/34 M/J) was already merged in `0916d1d1bb3300531b04126302004f67a79de1e9`.

### Completed source audit and mapping — 9702/31/O/N/19
- Exact Cambridge QP identity verified: Physics 9702/31, Paper 3 Advanced Practical Skills 1, October/November 2019; two practical questions, 40 marks, 12 printed pages.
- Matching published MS verified: Physics 9702/31, October/November 2019, maximum 40, Published, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_31.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_31.pdf`.
- Readable QP/MS independently inspected at Dynamic Papers. Q1 is a resistor/wire circuit investigation: repeated resistance and distance readings, table and graph, gradient/intercept and constants. Q2 investigates two pendulums: lengths, phase matching, uncertainty, relationship testing, period and free-fall acceleration, limitations and improvements.
- Added both Q1–Q2 task references using the existing Paper 3 practical-skills taxonomy (measurement, repeated readings, tabulation, graphing, uncertainty, evaluation, limitations and improvements). No question wording, diagrams or mark-scheme content is stored.
- Added exact-source, sequential Q1–Q2 and exact skill-array data assertions; browser acceptance checks both tasks and the exact direct QP link.

### Current totals and 2019 Physics progress
- 2019 Physics inventory remains 25 independently reconciled AS components.
- **21 of 25 mapped; 4 remain.** All 2019 P1/P2 variants are complete. Paper 3 mapped: F/M /33; M/J /31–/35; O/N /31.
- Working branch totals after /31 O/N addition: **4,141 references** (Physics **2,638**, Maths **944**, CS **559**).

### Validation / merge status
- Active branch: `topical/2019-on-p3`. The /31 change is committed to this branch; open/update its PR and require the complete Useful Tools workflow before merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next components: **9702/33/O/N/19, /34/O/N/19, /35/O/N/19 and /36/O/N/19**. Verify each exact QP/MS pair, paper identity and two-task endpoint independently before mapping.
- After completing all 25 2019 Physics components, reconcile the year-level audit and begin 2018. Preserve exact variant/session suffixes and the AS-only P1/P2/P3 scope.

## 67. Current checkpoint — 9 December 2026, PR #172 merged; twentieth 2019 Physics component

### PR #172 merged
- PR #172 (9702/34/M/J/19) passed full Useful Tools workflow **#48193963880** (run 828): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #172 was squash-merged into `main` as `0916d1d1bb3300531b04126302004f67a79de1e9`.

### Completed — 9702/35/M/J/19
- Exact Cambridge QP/MS pair verified: QP cover identifies Physics 9702/35, Paper 3 Advanced Practical Skills 1, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Matching MS is Published, maximum 40, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_35.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_35.pdf`.
- On branch `topical/2019-mj-p3-35`, added both task references using the established P3 practical-skills taxonomy.
- Q1 electrical circuit and meter-rule measurements, data table, graph and constants; Q2 pendulum with wooden strip and bob, period/length measurements, uncertainty, relationship testing, limitations and improvements.
- Added exact-source, sequential Q1–Q2 and exact skill-array regression assertions; browser acceptance verifies all ten M/J P3 tasks across /31–/35 and the /35 direct QP link.
- Current branch totals after /35 addition: **4,139 references** (Physics **2,636**, Maths **944**, CS **559**). 2019 Physics progress: **20 of 25 components mapped; 5 remain**.

### Validation / merge status
- This /35 change is not yet PR-tested. Run the full Useful Tools workflow on the final branch head before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- M/J P3 /31–/35 is complete. Next component: **9702/31/O/N/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete O/N P3 /33–/36. Preserve exact variants and AS-only scope.

## 66. Current checkpoint — 9 December 2026, PR #172 merged; M/J P3 /31–/34 complete

### PR #172 merged
- PR #172 (9702/34/M/J/19) passed full Useful Tools workflow **#48193963880** (run 828): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #172 was squash-merged into `main` as `0916d1d1bb3300531b04126302004f67a79de1e9`.

### Current mapped inventory
- All 2019 AS Physics P1 and P2 variants are complete.
- F/M P3 /33 is mapped; M/J P3 /31–/34 are mapped (two practical tasks each).
- Current main totals: **4,137 references** (Physics **2,634**, Maths **944**, CS **559**). 2019 Physics progress: **19 of 25 components mapped; 6 remain**.

### Next execution branch
- Created `topical/2019-mj-p3-35` from latest main.
- Next component: **9702/35/M/J/19**, Paper 3 Advanced Practical Skills. Verify exact QP/MS pair and two task endpoints before mapping.
- Then complete O/N P3 /31 and /33–/36.
- Keep the tracker and handover updated with every completed component and CI result.

## 65. Current checkpoint — 9 December 2026, PR #171 merged; nineteenth 2019 Physics component

### PR #171 merged
- PR #171 (9702/33/M/J/19) passed full Useful Tools workflow **#48193094329** (run 826): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #171 was squash-merged into `main` as `bd778f4f1fed08c8ecc5020a0159f705b5ccd3dd`.

### Completed — 9702/34/M/J/19
- Exact Cambridge QP/MS pair verified: QP cover identifies Physics 9702/34, Paper 3 Advanced Practical Skills 2, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Matching MS is Published, maximum 40, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_34.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_34.pdf`.
- On branch `topical/2019-mj-p3-34-35`, added both task references using the established P3 practical-skills taxonomy.
- Q1 cardboard-triangle equilibrium, angle/distance measurements, table, graph and constants; Q2 irregular-object force equilibrium with submerged rocks, buoyancy, uncertainty, density, relationship testing, limitations and improvements.
- Added exact-source, sequential Q1–Q2 and exact skill-array regression assertions; browser acceptance verifies all eight M/J P3 tasks across /31–/34 and the /34 direct QP link.
- Current branch totals after /34 addition: **4,137 references** (Physics **2,634**, Maths **944**, CS **559**). 2019 Physics progress: **19 of 25 components mapped; 6 remain**.

### Validation / merge status
- This /34 change is not yet PR-tested. Run the full Useful Tools workflow on the final branch head before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/35/M/J/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete O/N P3 /31 and /33–/36. Preserve exact variants and AS-only scope.

## 64. Current checkpoint — 9 December 2026, PR #171 merged; M/J P3 /31–/33 complete

### PR #171 merged
- PR #171 (9702/33/M/J/19) passed full Useful Tools workflow **#48193094329** (run 826): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #171 was squash-merged into `main` as `bd778f4f1fed08c8ecc5020a0159f705b5ccd3dd`.

### Current mapped inventory
- All 2019 AS Physics P1 and P2 variants are complete.
- M/J P3 now has /31, /32 and /33 mapped (two practical tasks each); F/M P3 /33 is also complete.
- Current main totals: **4,135 references** (Physics **2,632**, Maths **944**, CS **559**). 2019 Physics progress: **18 of 25 components mapped; 7 remain**.

### Next execution branch
- Created `topical/2019-mj-p3-34-35` from latest main.
- Next component: **9702/34/M/J/19**, Paper 3 Advanced Practical Skills. Verify exact QP/MS pair and two task endpoints before mapping.
- Then complete M/J P3 /35 and O/N P3 /31 and /33–/36.
- Keep the tracker and handover updated with every completed component and CI result.

## 63. Current checkpoint — 9 December 2026, PR #170 merged; eighteenth 2019 Physics component

### PR #170 merged
- PR #170 (9702/32/M/J/19) passed full Useful Tools workflow **#48192685765** (run 824): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #170 was squash-merged into `main` as `7d5cd0d5025c6a276cc735610b9e771515191f78`.

### Completed — 9702/33/M/J/19
- Exact Cambridge QP/MS pair verified: QP cover identifies Physics 9702/33, Paper 3 Advanced Practical Skills 1, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Matching MS is Published, maximum 40, eight printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_33.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_33.pdf`.
- On branch `topical/2019-mj-p3-last`, added both task references using the established P3 practical-skills taxonomy.
- Q1 metre-rule oscillations with end masses, period measurements, table/graph and derived constants; Q2 bouncing-ball trajectory on an inclined board, angle/distance/height measurements, uncertainty, relationship testing, limitations and improvements.
- Added exact-source, sequential Q1–Q2 and exact skill-array regression assertions; browser acceptance verifies all six M/J P3 tasks across /31, /32 and /33, including the /33 direct QP link.
- Current branch totals after /33 addition: **4,135 references** (Physics **2,632**, Maths **944**, CS **559**). 2019 Physics progress: **18 of 25 components mapped; 7 remain**.

### Validation / merge status
- This /33 change is not yet PR-tested. Run the full Useful Tools workflow on the final branch head before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/34/M/J/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete M/J P3 /35 and O/N P3 /31 and /33–/36. Preserve exact variants and AS-only scope.

## 62. Current checkpoint — 9 December 2026, PR #170 combined-session browser assertion fix

- PR #170 is open for 9702/32/M/J/19: https://github.com/jalal2431/StudyHub/pull/170.
- Initial Useful Tools workflow **#48192348852** (run 823) passed all data regressions, syntax checks and Workload Manager browser acceptance. The Topical Navigator browser suite failed only at the older M/J 2019 /31 browser check, which still expected two results.
- The same M/J 2019 P3 session now contains four tasks because both /31 and /32 are mapped. Updated the /31 browser assertion to expect four session results while checking that both /31 tasks are still present; the following /31+/32 combined check also asserts all four task codes and the /32 direct QP link.
- Fix is committed to `topical/2019-mj-p3-next`; wait for a fresh full CI run, including all three browser suites, before merge.
- Totals remain **4,133 references** (Physics 2,630, Maths 944, CS 559); 2019 Physics remains **17/25 mapped** with 8 components remaining. Next component: 9702/33/M/J/19.

## 61. Current checkpoint — 9 December 2026, PR #169 merged; seventeenth 2019 Physics component

### PR #169 merged
- PR #169 (9702/31/M/J/19) passed full Useful Tools workflow **#48191989856** (run 821): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #169 was squash-merged into `main` as `4fac0319ea4f668ca64d7c8abc6311adab24feff`.

### Completed — 9702/32/M/J/19
- Exact Cambridge QP/MS pair verified: QP cover identifies Physics 9702/32, Paper 3 Advanced Practical Skills 2, May/June 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Matching MS is Published, maximum 40, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_32.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_32.pdf`.
- On branch `topical/2019-mj-p3-next`, added both task references using the established P3 practical-skills taxonomy.
- Q1 electrical circuit/meter bridge, repeated x/y readings, reciprocal table, graph and constants; Q2 friction on an inclined board, force/angle measurements, uncertainty, coefficient, relationship testing, limitations and improvements.
- Added exact-source, sequential Q1–Q2 and exact skill-array regression assertions; browser acceptance verifies both M/J P3 /31 and /32 tasks and the /32 direct QP link.
- Current branch totals after /32 addition: **4,133 references** (Physics **2,630**, Maths **944**, CS **559**). 2019 Physics progress: **17 of 25 components mapped; 8 remain**.

### Validation / merge status
- PR #170 is open. Initial workflow **#48192348852** (run 823) passed all data regressions, syntax checks and Workload Manager browser acceptance, then failed in the Topical Navigator browser suite because the older M/J /31 check still expected two results. With /32 now mapped, the same M/J 2019 P3 filter correctly returns four tasks across /31 and /32. Updated the /31 check to expect the combined four results while asserting both /31 tasks remain present; rerun the full workflow on the new PR head before merge.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/33/M/J/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete M/J P3 /34–/35 and O/N P3 /31 and /33–/36. Preserve exact variants and AS-only scope.

## 60. Current checkpoint — 9 December 2026, PR #169 Paper 3 browser-year filter fix

- PR #169 remains open for 9702/31/M/J/19: https://github.com/jalal2431/StudyHub/pull/169.
- Run 819 (#48191585388) identified and corrected the per-subject Physics count (2,626 → 2,628) after adding two practical tasks.
- Run 820 (#48191723071) passed all data regressions, syntax checks and Workload Manager browser acceptance. Topical Navigator browser acceptance then failed at its general initial Paper 3 result filter, which only admitted years 2021–2026.
- The new 2019 practical references are intentional and verified. Updated the initial Paper 3 result-year assertion to admit 2019–2026; component-specific /33 F/M and /31 M/J browser checks remain.
- Fix is committed to `topical/2019-mj-p3-v2`; wait for a fresh full run, including all three browser suites, before merge.
- Totals remain **4,131 references** (Physics 2,628, Maths 944, CS 559); 2019 Physics remains **16/25 mapped** with 9 components remaining. Next component: 9702/32/M/J/19.

## 59. Current checkpoint — 9 December 2026, PR #169 subject-total correction

- PR #169 is open for 9702/31/M/J/19: https://github.com/jalal2431/StudyHub/pull/169.
- Initial Useful Tools workflow **#48191585388** (run 819) passed grade-calculator, workload, paper-catalogue and overall topical-map count checks. It failed only at the per-subject total: the new two-task component correctly raised Physics from 2,626 to **2,628**, while the expected subject total remained 2,626.
- Updated the subject-total assertion and its component description to include 2019 M/J P3 /31. The overall total assertion (4,131) and Physics-specific total assertion (2,628) already matched.
- Fix is committed to `topical/2019-mj-p3-v2`; wait for a fresh full CI run, including all browser suites, before merging.
- Totals remain **4,131 references** (Physics 2,628, Maths 944, CS 559); 2019 Physics remains **16/25 mapped** with 9 components remaining. Next component: 9702/32/M/J/19.

## 58. Current checkpoint — 9 December 2026, PR #168 merged; sixteenth 2019 Physics component

### PR #168 merged
- PR #168 (9702/33/F/M/19) passed full Useful Tools workflow **#48191201912** (run 817): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #168 was squash-merged into `main` as `cbe86277d870b8813b902865d552b3e4e8f88e21`.

### Completed — 9702/31/M/J/19
- Exact Cambridge QP/MS pair verified: QP cover identifies Physics 9702/31, Paper 3 Advanced Practical Skills, May/June 2019; two practical questions, 40 marks, 11 printed pages plus one blank page. Matching MS is Published, maximum 40, seven printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_31.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_31.pdf`.
- On branch `topical/2019-mj-p3-v2`, added both task references using the established P3 practical-skills taxonomy.
- Q1 metre-rule equilibrium with spring and mass hanger, repeated readings, graph and derived mass; Q2 upthrust on floating lids, dimensions/volume, uncertainty, coin loading, relationship testing, limitations and improvements.
- Added exact-source, sequential Q1–Q2 and exact skill-array regression assertions; browser acceptance verifies both tasks and the exact direct QP link.
- Current branch totals after /31 addition: **4,131 references** (Physics **2,628**, Maths **944**, CS **559**). 2019 Physics progress: **16 of 25 components mapped; 9 remain**.

### Validation / merge status
- PR #169 is open. Run 819 (#48191585388) exposed a stale subject-total assertion (corrected from Physics 2,626 to 2,628). Run 820 (#48191723071) then passed all data and syntax checks plus Workload Manager browser acceptance, but the Topical Navigator browser suite found a hard-coded initial Paper 3 result-year filter that only allowed 2021–2026. The map now includes verified 2019 P3 records, so the filter is updated to allow 2019–2026; rerun the full workflow on the new PR head before merge.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/32/M/J/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete M/J P3 /33–/35 and O/N P3 /31 and /33–/36. Preserve exact variants and AS-only scope.

## 57. Current checkpoint — 9 December 2026, PR #168 regression-order fix

- PR #168 is open for 9702/33/F/M/19: https://github.com/jalal2431/StudyHub/pull/168.
- Initial Useful Tools workflow **#48191073217** (run 816) passed grade calculator, workload, paper catalogue and topical-map aggregate assertions, then failed at the new /33 test with a JavaScript temporal-dead-zone error: the inserted assertion referenced `p3SkillsQ1` and `p3SkillsQ2` before their later declarations.
- Corrected the test to use the exact practical-skill arrays inline, avoiding declaration-order dependence. The P3 mapping and totals were not the source of failure.
- Fix is committed to `topical/2019-9702-fm-p3`; wait for a fresh full CI run, including all browser suites, before merging.
- Totals remain **4,129 references** (Physics 2,626, Maths 944, CS 559); 2019 Physics remains **15/25 mapped** with 10 components remaining. Next component after PR #168: 9702/31/M/J/19.

## 56. Current checkpoint — 9 December 2026, PR #167 merged; fifteenth 2019 Physics component

### PR #167 merged
- PR #167 (9702/23/O/N/19) passed full Useful Tools workflow **#48190489179** (run 814): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #167 was squash-merged into `main` as `2d4c26157de5d3ae8317c60ee91d55c9bdb2c812`. All 2019 AS Physics Paper 2 variants are now mapped: F/M /22, M/J /21–/23, O/N /21–/23.

### Completed source audit — 9702/33/F/M/19
- Exact Cambridge QP and matching published MS verified. QP cover: Physics 9702/33, Paper 3 Advanced Practical Skills, February/March 2019; two practical questions, 40 marks, 10 printed pages plus two blank pages. Matching MS cover: maximum 40, Published, seven printed pages.
- Exact direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_qp_33.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_m19_ms_33.pdf`.
- Practical-skill mapping follows the established P3 taxonomy used for other verified practical papers: Q1 covers measurement/table/graph/analysis and constants; Q2 covers measurement, uncertainty, calculation, testing a relationship, limitations and improvements.
- On branch `topical/2019-9702-fm-p3`, added both task references, exact source/task-array regression assertions and browser acceptance for Q1–Q2.

### Current branch totals and validation
- Current branch totals after /33 addition: **4,129 references** (Physics **2,626**, Maths **944**, CS **559**). 2019 Physics progress: **15 of 25 components mapped; 10 remain**.
- PR #168 is open. Initial workflow **#48191073217** (run 816) passed the aggregate/data setup and paper catalogue checks, then failed at the new /33 regression because it referenced the later-declared `p3SkillsQ1`/`p3SkillsQ2` constants. The mapping itself and aggregate totals passed; the regression now uses explicit local expected arrays. Rerun the full workflow on the new PR head before merge.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/31/M/J/19**, Paper 3 Advanced Practical Skills. Verify its exact QP/MS pair and two task endpoints before mapping.
- Then complete M/J P3 /32–/35 and O/N P3 /31 and /33–/36. Preserve exact variants and AS-only scope.

## 55. Current checkpoint — 9 December 2026, PR #166 merged; fourteenth 2019 Physics component

### PR #166 merged
- PR #166 (9702/22/O/N/19) passed full Useful Tools workflow **#48190153404** (run 812): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #166 was squash-merged into `main` as `04d40de2bc4c7784d9fd2261475067725fe1140f`.

### Completed — 9702/23/O/N/19
- On branch `topical/2019-9702-on-p2-v3`, added all seven 9702/23/O/N/19 Physics Paper 2 questions.
- Exact Cambridge QP/MS pair verified: QP cover identifies 9702/23, Paper 2 AS structured, October/November 2019, seven questions, 60 marks, 17 printed pages plus three blank pages; matching MS is Published, maximum 60, 10 printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_23.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_23.pdf`.
- Chapter assignments reviewed question-by-question: Q1 [1,4]; Q2 [2,3,5]; Q3 [2,3,9]; Q4 [3,5,6]; Q5 [7,8]; Q6 [9,10]; Q7 [9,11].
- Added exact-source, continuous Q1–Q7 and exact chapter-array regression assertions; browser acceptance now verifies all 21 O/N P2 questions across /21, /22 and /23 and all three direct QP links.
- Current branch totals after /23 addition: **4,127 references** (Physics **2,624**, Maths **944**, CS **559**). 2019 Physics progress: **14 of 25 components mapped; 11 remain**.

### Validation / merge status
- This /23 change is not yet PR-tested. Run the full Useful Tools workflow on the final branch head before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- 2019 Physics Paper 2 is now complete across F/M, M/J and O/N variants. Next: **9702/31/F/M/19**, Paper 3 practical component. Verify the exact QP/MS pair and practical task endpoints before mapping.
- Continue remaining 2019 P3 components, preserving exact variants and AS-only scope.

## 54. Current checkpoint — 9 December 2026, PR #165 merged; thirteenth 2019 Physics component

### PR #165 merged
- PR #165 (9702/21/O/N/19) passed full Useful Tools workflow **#48189791459** (run 810): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #165 was squash-merged into `main` as `00bcce9e05b5c59045082dd12fe28c08d8f6cad3`.

### Completed — 9702/22/O/N/19
- On new branch `topical/2019-9702-on-p2-remaining`, added all seven 9702/22/O/N/19 Physics Paper 2 questions.
- Exact Cambridge QP/MS pair verified: QP cover identifies 9702/22, Paper 2 AS structured, October/November 2019, seven questions, 60 marks, 15 printed pages plus one blank page; matching MS is Published, maximum 60, 10 printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_22.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_22.pdf`.
- Chapter assignments reviewed question-by-question: Q1 [1,9]; Q2 [2,3,4]; Q3 [3,5]; Q4 [3,4]; Q5 [7,8]; Q6 [9,10]; Q7 [11].
- Added exact-source, continuous Q1–Q7 and exact chapter-array regression assertions; browser acceptance now verifies all 14 O/N P2 questions across /21 and /22 and both direct QP links.
- Current branch totals after /22 addition: **4,120 references** (Physics **2,617**, Maths **944**, CS **559**). 2019 Physics progress: **13 of 25 components mapped; 12 remain**.

### Validation / merge status
- This /22 change is not yet PR-tested. Run the full Useful Tools workflow on the final branch head before opening/merging.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/23/O/N/19**, Paper 2 AS structured questions. Verify its exact QP/MS pair and final numbered question before mapping.
- After O/N P2 /23, complete the remaining 2019 P3 components. Preserve exact variants and AS-only scope.

## 53. Current checkpoint — 9 December 2026, twelfth 2019 Physics component

### Completed — 9702/21/O/N/19
- PR #164's /23 M/J mapping is merged in main as `c2fdb308cc4219ec5ddff0600515b4b67e5109ae`; full Useful Tools workflow **#48189239998** (run 808) passed all data, syntax and browser suites.
- On branch `topical/2019-9702-on-p2`, added all seven 9702/21/O/N/19 Physics Paper 2 questions.
- Exact Cambridge QP/MS pair verified: QP cover identifies 9702/21, Paper 2 AS structured, October/November 2019, seven questions, 60 marks, 15 printed pages plus one blank page; matching MS is Published, maximum 60, 11 printed pages.
- Direct QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_21.pdf`; direct MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_21.pdf`.
- Chapter assignments reviewed question-by-question: Q1 [1,6,7]; Q2 [2,3,9]; Q3 [3,4,7]; Q4 [5,6]; Q5 [7,8]; Q6 [9,10]; Q7 [11].
- Added exact-source, continuous Q1–Q7 and exact chapter-array regression assertions; browser acceptance verifies all seven O/N P2 /21 questions and its exact direct QP link.
- Current branch totals after /21 addition: **4,113 references** (Physics **2,610**, Maths **944**, CS **559**). 2019 Physics progress: **12 of 25 components mapped; 13 remain**.

### Validation / merge status
- PR not yet opened for this /21 change. Run the full Useful Tools workflow on the final branch head before opening/merging. The code and updated tracker/progress/handover are on `topical/2019-9702-on-p2`.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/22/O/N/19**, Paper 2 AS structured questions. Verify its exact QP/MS pair and final numbered question before mapping.
- Complete O/N P2 /22 and /23, then proceed through the remaining 2019 P3 components. Keep exact variants and AS-only scope.

## 52. Current checkpoint — 9 December 2026, PR #164 merged; O/N 2019 P2 audit

### PR #164 merged
- PR #164 (9702/23/M/J/19) passed the full Useful Tools workflow **#48189239998** (run 808): all data regressions, syntax checks, and Workload Manager, Topical Navigator and Study Timer browser acceptance suites passed.
- PR #164 was squash-merged into `main` as `c2fdb308cc4219ec5ddff0600515b4b67e5109ae`.
- The aggregate assertion correction is included: **4,106 total references** (Physics **2,603**, Maths **944**, CS **559**).

### Next component source audit — 9702/21/O/N/19
- Exact Cambridge QP and matching published MS verified. QP cover: Physics 9702/21, Paper 2 AS Level Structured Questions, October/November 2019; 15 printed pages plus one blank page. Seven questions total 60 marks. Matching MS cover: 9702/21, O/N 2019, maximum 60, Published, 11 printed pages.
- Exact direct catalogue URLs: QP `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_qp_21.pdf`; MS `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_w19_ms_21.pdf`.
- Readable QP/MS copies were independently inspected at Dynamic Papers. Topic review: Q1 physical quantities/estimates, wavelength and spring constant/uncertainty; Q2 charged particle motion in a uniform electric field; Q3 air density/mass flow, momentum, Newton's third law and Doppler effect; Q4 spring force-extension and elastic/gravitational/kinetic energy; Q5 water-wave interference; Q6 diode characteristics and series circuit/power; Q7 beta-plus decay, neutrino and quark charge.
- Preliminary chapter mapping for review before implementation: Q1 [1,6,7]; Q2 [2,3,9]; Q3 [3,4,7]; Q4 [5,6]; Q5 [7,8]; Q6 [9,10]; Q7 [11].
- Created isolated branch `topical/2019-9702-on-p2` from the latest main commit. The /21 component is source-verified but not yet added to the map.

### Resume point
- Continue with 9702/21/O/N/19 on `topical/2019-9702-on-p2`: finalize chapter assignments, add Q1–Q7 references, exact-source and per-question regression tests, and extend the O/N P2 browser acceptance across /21–/23 as components are added.
- Current mapped Physics count remains **11 of 25**; 14 remain. Next after O/N P2 /21–/23 is the 2019 P3 inventory.

## 51. Current checkpoint — 9 December 2026, PR #164 regression correction

- PR #164 is open for 9702/23/M/J/19: https://github.com/jalal2431/StudyHub/pull/164.
- Initial full workflow **#48189090156** (run 807) passed grade-calculator, workload hierarchy/sync and paper catalogue checks, then stopped at the topical-map aggregate assertion. The map correctly contained **4,106** references after adding seven /23 questions, but three older aggregate assertions still expected **4,099 / Physics 2,596**.
- Updated all three aggregate checks to **4,106 total / Physics 2,603 / Maths 944 / CS 559**, with the component description now including M/J P2 /23. The /23 per-question assertions and browser test remain intact.
- Fix is being committed to the same PR branch; rerun the full workflow on the new PR head. No merge until all required checks and all browser suites pass.
- Current component status remains **11/25 Physics components mapped**; 14 remain. Next after PR #164 is 9702/21/O/N/19.

## 50. Current checkpoint — 9 December 2026, eleventh 2019 Physics component

### PR #163 merged; next component in progress
- PR #163 (9702/22/M/J/19) passed the full Useful Tools workflow **#48185917434** (run 805), including all data regressions, JavaScript syntax checks and Workload Manager, Topical Navigator and Study Timer browser acceptance suites.
- PR #163 was squash-merged into `main` as `af96dcf570a20f7ce9eaee2a7269656558bcfa8a`. The /22 mapping and regression/browser coverage are now production-branch code.
- Created the next isolated branch: `topical/2019-9702-as-p2-v3`, based on the merged main commit.

### Completed source audit — 9702/23/M/J/19
- Independently inspected the Cambridge QP and matching published MS via readable copies at Dynamic Papers. QP identity: 9702/23, Paper 2 AS Level Structured Questions, May/June 2019; seven numbered questions, 60 marks, 14 printed pages plus two blank pages. Matching MS: maximum 60, Published, 10 printed pages.
- Exact direct catalogue URLs: QP `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_23.pdf`; MS `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_23.pdf`.
- Chapter assignments reviewed question-by-question: Q1 [1,9]; Q2 [2,5]; Q3 [3,4,5]; Q4 [2,3,9]; Q5 [7,8]; Q6 [9,10]; Q7 [11].
- Added all seven question references, exact source/continuous endpoint/chapter-array regression assertions, and browser acceptance expanding the M/J P2 session check to all 20 questions across /21, /22 and /23.
- Current branch totals after /23 addition: **4,106 references** (Physics **2,603**, Maths **944**, CS **559**). 2019 Physics progress: **11 of 25 components mapped; 14 remain**.

### Validation / merge status
- PR #164 is open on `topical/2019-9702-as-p2-v3`. Run the full Useful Tools workflow on the final branch head; run 807 exposed stale aggregate counts, now corrected in the latest branch commit.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.

### Resume point
- Next component: **9702/21/O/N/19, Paper 2 AS structured questions**. Verify its exact QP/MS pair and printed endpoint before mapping.
- After O/N P2 /21–/23, complete the remaining 2019 P3 components. Preserve exact variants and AS-only scope.

## 49. Current checkpoint — 9 December 2026, tenth 2019 Physics component

### PR #162 merged
- PR #162 was successfully merged into `main` as squash commit `6cb5d08a9b16652ddaaba9374fd506625a46122c` after Useful Tools workflow #48183900002 (run 801) completed successfully. All data regressions, syntax checks and all three browser suites passed.
- New continuation branch: `topical/2019-9702-as-p2`, based on the merged main commit. The earlier PR #162 branch is no longer the active unmerged work.

### Completed — 9702/22/M/J/19
- Verified the exact QP and matching published MS identities for Cambridge Physics 9702/22, Paper 2, May/June 2019.
- QP cover: six numbered questions, 60 marks, 14 printed pages plus two blank pages. Matching MS cover: 10 printed pages, Published, maximum 60; Q1–Q6 marking entries confirmed.
- QP: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_qp_22.pdf` (readable copy: https://dynamicpapers.com/paper/2015/09/9702_s19_qp_22/).
- MS: `https://pastpapers.papacambridge.com/directories/CAIE/CAIE-pastpapers/upload/9702_s19_ms_22.pdf` (readable copy: https://dynamicpapers.com/paper/2015/09/9702_s19_ms_22/).
- Chapter assignments: Q1 [1,4], Q2 [3,6,7], Q3 [4,5], Q4 [7,8], Q5 [9,10], Q6 [9,11]. These reflect the question's combined syllabus content: uncertainty/pressure; dynamics/deformation/Doppler; moments/equilibrium/GPE; waves/diffraction; circuit laws/internal resistance; electric fields/quarks.
- Added exact-source, continuous Q1–Q6 and exact chapter-array regression assertions; browser acceptance verifies all 13 M/J P2 questions across /21 and /22 and both direct QP links.
- No question wording, diagrams or mark-scheme content is stored.

### Updated totals and 2019 Physics progress
- 2019 Physics inventory remains 25 independently reconciled AS components.
- Ten mapped: F/M P1 /12 (40), P2 /22 (7); M/J P1 /11–/13 (120), P2 /21 (7), /22 (6); O/N P1 /11–/13 (120).
- 15 Physics components remain. All 2019 P1 variants are complete; Paper 2 variants are in progress.
- Working branch after /22: **4,099 references** (Physics **2,596**, Maths **944**, CS **559**).

### Next
- Next component: **9702/23/M/J/19**, Paper 2. Verify its exact QP/MS and printed question endpoint before mapping.
- Continue remaining 2019 Physics P2 variants, then P3. Keep exact session/component suffixes and AS-only scope.
- Tracker: `question-vault/2019-2015-as-topical-expansion-tracker.md`.
- PR #163: https://github.com/jalal2431/StudyHub/pull/163. Useful Tools workflow #48185552445 (run 803) passed all data regressions but failed syntax validation because the new /22 browser test reused `mj19PhysicsP2Text` and `mj19PhysicsP2Links` already declared for /21. Renamed the /22 variables to `mj19PhysicsP2V22Text` and `mj19PhysicsP2V22Links`; wait for a fresh full workflow before merge. The next run #804 passed syntax and all data checks but exposed an obsolete browser expectation: the older /21-only test still expected seven results after /22 was added to the same session. Consolidated the browser check to expect all 13 questions and both exact QP links, removing the duplicate /22 block. Await the next full run.
