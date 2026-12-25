# Project Changelog

## 2026-12-25 — OPT-014 released and Level 3 complete

Teaching source de2650355687f137db7598e77ed27a4b455e7908; tested candidate 4cb96ed2c8d13ccd3cd74a4ef383d367e569d4f6.

- 107 Node checks (103 model/data/search and four generated catalog), fourteen teaching examples, 43 Python regression tests. New model: 1,488 preset configurations, 21,760 trace rows, 160,704 termination combinations and 200 generated-instance exhaustive references; all cross-language traces matched, 186 independent HiGHS LP and 186 MILP solves. Feasible plan, objective transforms, interval monotonicity, exact proof, zero/missing/negative gaps and stop precedence verified.
- 17 browser behavior suites and 99 axe-tagged accessibility/reflow audits for 33 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 134 HTML pages and 6,225 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691901), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691889), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312197), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312242), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826310964).
- Direct production inspection: Both public pages canonical and indexable; chapter 29 MathJax containers, zero math errors, no overflow or site-script console errors (unrelated browser extension messages excluded). On chapter: default 19/22 (15.79%), exact 22/22 after nine nodes, node-limit 4 with feasible 19/bound 22 and 20% target at row zero; cold run missing incumbent and gap (not infeasibility); opposite signs max −1/2 and min 1/−2 with 300%; bound-only scenario certified 15 after 11 nodes. Standalone: zero incumbent/positive bound yields infinite relative gap; zero benefits certified 0; default exact screenshot inspected. Public homepage marks Level 3 complete and 14 lessons/14 activities; live search loaded 102 entries and found OPT-014.
- Main simulated mobile Lighthouse (lab, not field measurements): Performance 85, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 260 ms; corrected candidate performance 82.
- No external peer review, operational-data validation, commercial solver execution, general runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-014 Done. M5 and LAB-D remain accepted; M6/Level 3 is complete (six of six chapters). Fourteen of thirty curriculum lessons are published. Next owner-directed chapter OPT-015 Graphs and Shortest Paths, Level 4 Routing & Scheduling, not started. Earlier entries remain historical evidence.

## 2026-12-25 — OPT-013 released and live verified

Teaching source 89eb1986987b57f54d35450584284f47ad263f11; tested candidate e4fcea9b5f615e61d560251aa710c8e0ed84f704.

- 102 Node checks (98 model/data/search and four generated catalog), thirteen teaching examples, 40 Python regression tests. New comparison engine checked over 13,020 preset/budget configurations, 340,380 subset checks, 548 local sweeps and 6,574 certified search prefixes plus 160 generated-instance DP cross-checks. Independent Python reproduces all 13,020 traces, combinations and HiGHS independently verify 155 LPs and 155 MILPs. Exact and heuristic feasibility, bound equality, local optimality, deterministic ties, zero objective and warm starts are tested.
- 16 browser behavior suites and 93 axe-tagged accessibility/reflow audits for 31 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 132 HTML pages and 6,074 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567065), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567012), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178773), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178859), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823177794).
- Direct production inspection: Both public routes canonical and indexable; chapter 37 MathJax containers, no math errors, overflow or site-script console errors. Default greedy trap 19, no improving feasible one-add/swap, bound 22, search achieves 22 with 8/64 inspected and loss 3. Local swap 23 to 25, certified by equality at 0/64 with warm start. Coincidental optimum 15 unproven with bound 23 at 0/64, then certified 15 after 64/64. Standalone zero benefit certified 0. Homepage and OPT-013 live search results verified (95-entry catalog).
- Main mobile Lighthouse (simulated lab, not field performance): Performance 78, accessibility 100, SEO 100, LCP 3.7 s, CLS 0, TBT 400 ms; retry candidate performance 90, reflecting lab-run variability.
- No external peer review, operational-data validation, general approximation factor, runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-013 done; M5 and LAB-D remain accepted and M6 continues. Next OPT-014 Optimality Gap and Solver Logs instructional design, not started. Earlier entries remain historical evidence.

## 2026-12-25 — OPT-012 released and live verified

Teaching source a0bfea115c0ed227ec10b75601cb38205003a9ba; tested candidate 9dd755c1c54e25058069d656fb4d536b907b2e08.

- 97 Node checks (93 model/data/search and 4 generated catalog), twelve teaching examples, 37 Python regression tests. The new exact cut/search engine was checked over 5,304 configurations and 10,084 events, including 732 violated cuts (208 local), integer point preservation and exact terminal results. Independent Python reproduces all traces; 1,698 HiGHS LPs and 442 MILPs independently cross-check the results.
- 15 browser behavior suites and 87 axe-tagged accessibility/reflow audits for 29 routes at 1280/375/320px. Strict site check: 130 HTML pages and 5,923 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993898), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993954), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622500), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622443), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792620585).
- Direct production inspection: Chapter and standalone route canonical and indexable; chapter 75 MathJax containers, no math errors or horizontal overflow. Root global cut 35/3 to 11, 3 to 3 integer points, terminal 11 (1 node, 2 LP solves); local cut 15/2 to 8, certified cost 9 (5 nodes, 7 LP solves, 2 cuts); LP-only case certified integer infeasible; standalone zero scenario certified optimum 0. Lab home links and OPT-012 search results (87-entry catalog) verified. No site-script console errors observed; unrelated browser extension logged errors.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 82, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-012 done; M5 remains accepted, LAB-D remains accepted and M6 continues. Next OPT-013 Heuristics vs Exact Methods instructional design, not started. Earlier entries remain historical evidence.

## 2026-12-25 — OPT-011 and LAB-D released and live verified

Teaching source 06e26506bad9654e811bfd29c072bb0183b4aa94; corrected candidate a2404e4d4dbc9c86f8d200568fbb406d7471f9b4.

- 92 Node checks (88 model/data/search and 4 generated catalog), eleven teaching examples, 34 Python regression tests. The new exact tree was checked over 1,768 configurations and 3,964 processed nodes; the independent Python implementation was cross-checked using enumeration and HiGHS LP/MILP.
- 14 browser behavior suites and 81 axe-tagged accessibility/reflow audits for 27 routes at 1280/375/320px. Strict site check: 128 HTML pages and 5,773 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422959), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422997), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921283), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921287), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788919796).
- Direct production inspection: Lesson and standalone canonical/indexable routes loaded; 60 initially rendered math passages and zero renderer errors. Default root 35/3, incumbent 11, equality pruning and 3-node certificate; raw min lower bound to 9 with 9 nodes; LP-only and empty infeasibility, integral zero, integer-tightened bound 11, homepage latest link and live OPT011 search returned lesson and activity. Desktop layout inspected; code identity verified in CI.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 83, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-011 and LAB-D done; M5 remains accepted and M6 continues. Next OPT-012 Branch-and-Cut instructional design, not started. Earlier entries remain historical evidence.

## 2026-12-25 — OPT-010 released and live verified

Teaching source 2fdfcaa9e289f77962a638f1109d341615529789; corrected candidate e610501e43af9a8aeaae3cb0cb3756586a88db39.

- 88 Node checks: 84 model/data/search plus four generated-catalog checks; ten examples run; 31 Python regressions including 442 settings against exact independent oracles and 884 HiGHS LP/MILP comparisons.
- 13 browser behavior suites and 75 axe-tagged accessibility/reflow audits for 25 routes at 1280/375/320px; strict site check 126 HTML pages and 5,628 local link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784739999), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784740024), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212152), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212056), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785211174).
- Direct production inspection: published OPT-010 and standalone explorer loaded; canonical and indexable lesson; 51 math passages and zero renderer errors on the initial lesson view. Verified live max raw/tightened certificate, min bound reversal, LP-only and both-infeasible states, zero-denominator relative state, reset, review footer, desktop layout, homepage latest link and search OPT010 lesson/activity. Built-site Python source identity verified by CI. No manual dedicated screen-reader compatibility claim; AT-001 remains unexecuted.

- Main simulated mobile Lighthouse OPT-010: performance 96, accessibility 100, SEO 100, LCP 2.0 s, CLS 0, TBT 170 ms. These are lab measurements, not field performance. The report exists in the main browser-audit artifact; the closeout updates the summary reporter to include OPT-010 and was tested against those actual reports.

OPT-010 done; M5 remains accepted and M6 continues. Next OPT-011 Branch-and-Bound instructional design, not started. Earlier entries remain historical evidence.


## 2026-12-25 — OPT-010 candidate implemented

Original bounded model for both objective senses; exact relaxation and integer outcomes, integer-valued bound tightening and honest infeasibility/gap states. Lesson/activity/Python, discovery and added regression gates; local oracle comparisons pass. Release remains pending candidate/main/Pages/live evidence.


## 2026-12-10 — OPT-009 released; algorithms expansion started

Teaching source 333a19d6efa23dfb37e123dd0deb69cf36b587ce passed [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125820), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125793), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061459), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061602), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061402). OPT_009_REVIEW.md records exact release evidence and review limits.

Released the eleven-section lesson, five assessments, reusable/standalone Enumeration Explorer, exact Python and five glossary terms. Navigation connects nine lessons/activities, 48 terms and 66 entries. Full coverage certifies the finite model; incomplete discoveries, ties, no-incumbent states and complexity assumptions remain explicit.

- 84 Node checks pass: 80 model/data/search and four generated catalog/metadata tests. New coverage includes 549 count settings, 720 full project models in both orders against independent capacity DP, and 8,288 independently checked prefix records.
- Nine Python examples execute; 28 regressions pass, including 720 new HiGHS comparisons, complete DP ties and displayed/downloaded source identity.
- Twelve behavior suites and 69 accessibility/reflow audits pass on 23 routes at 1280/375/320px. Strict build checks 124 HTML pages and 5,503 local references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125820), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125793), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061459), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061602), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061402).
- Direct production controls, prefixes, exact completion, ties, infeasibility, navigation and 46 mathematical passages with assistive-MathML alternatives verified, with zero renderer errors. All 23 public routes return HTTP200; 30 JS/Python files match source; deployed catalog/metadata tests pass.
- Main simulated mobile Lighthouse: performance 85, accessibility 100, SEO 100, LCP 3.4 s, CLS 0, TBT 270 ms. These are lab measurements, not field performance. AT-001 remains unexecuted.

OPT-009 is complete; M5 remains accepted and M6 is in progress. Blueprint v2.1 and current handoff identify OPT-010: LP Relaxations and Bounds as next, not started. Documentation-only closeout preserves tested teaching code. Earlier entries remain historical evidence.


## 2026-12-09 — OPT-008 released; modeling expansion complete

Teaching source a693042230b24ce0ad634e659299f5164d6460c6 passed [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769543), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769547), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475221002), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475220997), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475219989). OPT_008_REVIEW.md records exact evidence and the M5 acceptance scope.

- Released the eleven-section lesson, five assessments, reusable/standalone audit, exact Python and five glossary additions. Navigation connects eight lessons/activities, 43 terms and 59 catalog entries.
- 76 Node checks, eight executable examples and 24 Python regressions pass. New coverage includes 79,092 sampled formulations against independent certificates and 640 HiGHS comparisons.
- Eleven suites and 63 accessibility/reflow audits pass. Strict build checks 122 HTML pages and 5,361 local references; every earlier gate remains enabled.
- Direct public omissions, unit diagnostics, contradictions, reset and 43 math/assistive-MathML passages verified. All 21 routes return HTTP200;27 JS/Python files match source; deployed catalog/metadata checks pass.
- Main simulated mobile Lighthouse: 89 / 100 / 100 performance/accessibility/SEO, LCP 3.4 s, CLS 0, TBT 140 ms. Field performance remains unmeasured. No empirical validation, external peer review or measured learning outcomes are claimed; AT-001 remains unexecuted.
- Closed OPT-008/M5 (OPT-005–008 and LAB-C). Blueprint v2.0 and handoff identify M6/OPT-009: Enumeration, Search, and Complexity as next; that lesson was not started.

Documentation-only closeout preserves tested teaching code. Earlier entries remain historical evidence.


## 2026-12-09 — OPT-007 released and verified live

Teaching source 8c7657f70a4e1d9bb9901a27baed84631c8b3e01 passed [candidate_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875683), [candidate_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48470875649), [main_optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329126), [main_site](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471329180), [pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48471328518). OPT_007_REVIEW.md records exact evidence and review boundaries.

- Completed the eleven-section lesson, five assessments, reusable/standalone comparison, exact Python and four glossary additions. Navigation connects seven lessons/activities,38 terms and 52 entries.
- 68 Node checks, seven executable examples and 20 Python regressions pass. New coverage includes 36,456 independently checked models and 1,854 HiGHS comparisons; solver presolve/tolerance settings are documented without weakening assertions.
- Ten behavior suites and 57 accessibility/reflow audits pass. Strict build checks 120 HTML pages and 5,224 local references.
- Direct public comparison/rounding/infeasibility/reset and 51 math/assistive-MathML passages verified.19 public routes return HTTP200;24 JS/Python files match source; deployed catalog/metadata tests pass.
- Main simulated mobile Lighthouse: 90 / 100 / 100 performance/accessibility/SEO, LCP 2.0 s, CLS 0, TBT 360 ms. Field performance remains unmeasured; AT-001 remains unexecuted.
- Closed OPT-007, updated blueprint v1.9 and current handoff. OPT-008: Model Assumptions and Validation is next and remains unstarted.

Documentation-only closeout does not change tested teaching code. Earlier records remain historical evidence.


## 2026-12-09 — OPT-006 and LAB-C released and verified live

Teaching source `298e64ceb92ed22f47cb79c97f50a20445ff8d16` passed [candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465913) and [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465887) before promotion; [main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948200), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948166) and [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452945787) succeeded.

- Released the eleven-section lesson, five knowledge checks, reusable/standalone LAB-C, exact Python and four new glossary terms. Homepage, start guide and OPT-005 next link connect six lessons/activities and the 46-entry catalog.
- All 60 Node checks, six executable examples and 16 Python regressions pass. New LP verification includes 40,656 independent geometry/objective comparisons, all 49 default objective pairs and 618 SciPy 1.17.0/HiGHS comparisons.
- Nine behavior suites and 51 accessibility/reflow audits pass across 17 routes × 1280/375/320 px; no WCAG-tagged axe violations, document overflow, raw TeX or renderer errors. All earlier gates remain enabled.
- Strict build checks 118 HTML pages and 5,087 local references. Public lesson and standalone interactions, edge/zero/empty cases, keyboard/reset and 52 math/assistive-MathML passages were observed. All 17 public routes return HTTP 200; 21 JS/Python files and three versioned LP scripts match source. Four metadata/catalog tests pass against production snapshots.
- Main simulated mobile Lighthouse: 81 performance, 100 accessibility, 100 SEO; LCP 3.6 s, CLS 0, TBT 340 ms. Field-user performance remains unmeasured; the aspirational field LCP target is not claimed met. Dedicated screen-reader compatibility remains AT-001.
- Closed OPT-006 and BL-011/LAB-C; M5 continues. Blueprint v1.8 and continuity records identify OPT-007: Integer and Mixed-Integer Models as the next owner-directed design milestone. OPT-007 was not started.

See OPT_006_REVIEW.md for exact evidence, model semantics and review boundaries. The documentation-only closeout does not change tested teaching code.


## 2026-12-09 — OPT-005 released and verified live

- Released `e27bb088ee13366ed59031c313a3b0aa566f5c16` after [candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769861) and [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769817) checks passed. [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277397), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277681) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444276217) succeeded.
- Added Variables and Domains, a reusable/standalone Domain Explorer, exact-rational Python reproduction, five knowledge checks and primary references. Model/domain/units, integer ties, rounding and binary-duration semantics are explicit.
- Integrated Level 2 on the homepage, start guide, OPT-004 next link, glossary and 40-entry search catalog. Retained the four-lesson foundation scope and all previous regressions.
- 52 Node checks, twelve Python regressions, eight browser suites, strict build, 4,949 references and 45 accessibility/reflow audits pass. Direct public controls, 45 equations/MathML alternatives, search/navigation and source-identical downloads were verified.
- Repaired the selector label, static fallback count and singular-hour result wording. Recorded an OPT-005 mobile Lighthouse baseline (93 performance, LCP 2.0 s) without claiming field-user performance.
- Updated blueprint v1.7 and continuity records. AT-001 remains unexecuted; OPT-006 instructional design is next. No OPT-006 or LAB-C implementation was started.


## 2026-12-09 — Foundation MVP release closeout completed

- Reconciled the incomplete November handoff with successful release candidate/main workflows and Pages deployment for `59e96934b7638097e32eeab6d9e020b869206226`.
- Verified the current public beginner journey, four activity outcomes, search/glossary/correction paths, all 13 foundation routes, source-identical JavaScript/Python delivery and canonical/indexing metadata.
- Fresh checks passed: 40 model/data/search tests, four deployed index/metadata checks, four executable Python examples and nine Python regressions.
- Added an attached-link wait to the existing download acceptance test after an intermittent production-navigation assertion; preserved every assertion. Candidate `ccb06d3d50e4a11dbd4829aae82eb098e26fa992` passes [Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197163) and [site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197195) workflows. Published lesson/model/UI content is unchanged.
- Recorded the final BL-010/M4 GO verdict and November Lighthouse baselines; aligned project state, tasks, blueprint v1.6, working targets, review plan, decisions and validation.
- Retained the AT-001 dedicated screen-reader compatibility follow-up. OPT-005 instructional design is next; no next-lesson content was created.


## 2026-11-17 — Glossary and local search released

- Released `e557de698779f0c8afa219ec1a1bc1d5f2ae5b8d` after [candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44187684114) and [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44187684170) passed. [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188093671), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188093583) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188091799) succeeded.
- Added 30 definition/example records, aliases, 90 related-term links, published-lesson links and stable anchors. Added generated local search over 38 entries, type filters, ranked all-word matching, shareable fragments, error/retry and static fallbacks.
- Added shared reference navigation and linked existing concept chips. All 43 Node tests, earlier Python checks, browser suites, strict build, 4,689 references and 33 accessibility/reflow audits pass. Public behavior verified.
- Recorded M3 completion and the concrete full MVP review plan. BL-010 has not been executed; start-guide/editorial and final package acceptance remain. AT-001 remains unexecuted; OPT-005 is not started.

## 2026-11-17 — OPT-004 released and verified live

- Released `1a6a36102a71f65fbba7549b8fd6ba119e682fab` after final [candidate Optimization checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44179772940) and [candidate site checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44179772751) passed. [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283470), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283444) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283070) succeeded.
- Added What Does ‘Optimal’ Mean?, reusable/standalone Optimality Comparator, an explicit comparison record and analytic certificate, local/global/tied/infeasible cases, five knowledge checks and independent downloadable Python.
- All 33 Node tests and Python checks pass. New checks cover every supported limit, independent piecewise/derivative arithmetic and all 22,528 integer-point subset/limit records. Strict build, 4,375 local references, all browser suites and 27 accessibility/reflow audits pass.
- Fixed observed primary-button hover contrast and pinned both validation workflows to Ubuntu 24.04 after ubuntu-latest/Playwright incompatibility. All tests and thresholds remain enabled.
- Public lesson/activity, navigation, certificate/tie/infeasible/state changes and all 54 rendered passages/MathML alternatives were verified. Homepage now shows four lessons. Updated blueprint and task/release records.
- BL-007G/H/I and BL-007 complete in the stated scope. AT-001 remains a follow-up. BL-009 glossary/search is next; the full MVP and OPT-005 are not declared complete.

## 2026-11-13 — OPT-003 and LAB-B released and verified live

- Released `ba76696b3caa7279957acadc974ea54005550a68` after [candidate Optimization checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43498940635) and [candidate site checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43498940862) passed. [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499389410), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499389515) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499387957) all succeeded.
- Added the complete Feasibility and Trade-offs lesson, reusable/standalone two-dimensional LAB-B, resource/minimum switches, candidate checks, slack, coordinate alternatives and explicit area/line/point/empty cases. Included five knowledge checks and an independent downloadable Python example.
- All 109,368 supported settings match the independent JS geometric oracle; 26 Node tests pass. Three new Python tests include 2,688 exact dimension certificates; previous regressions pass. Strict build, 4,297 local references, all browser suites and 21 accessibility/reflow audits pass.
- Observed the public lesson/lab and navigation, live constraint behavior and all 61 equations/MathML alternatives. Updated homepage, OPT-002 next link, blueprint, tasks and release records.
- BL-007D/E/F and BL-008 complete in the stated scope. AT-001 remains the compatibility follow-up; OPT-004 is next and has not been started. M3/MVP remain in progress.

## 2026-11-13 — OPT-002 released and verified live

- Released `718c887e2cfa3a0eb48557c36a1c7c57b335f3a9` after candidate checks passed; main-branch [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824236), [site-wide checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824295) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824146) all succeeded.
- Published the complete lesson, standalone Decision Model Builder and Python example. Updated homepage and OPT-001/002 previous/next navigation.
- Verified both implementations against independent certificates for 15,639 models each; 19 Node and three Python tests passed. All browser suites and 15 accessibility/reflow audits passed.
- Direct live-browser review confirmed learning links, all 38 rendered mathematical passages/MathML alternatives and budget $220 → n=6/profit $200. AT-001 remains the documented compatibility follow-up. OPT-003 is not started.


## 2026-11-13 — OPT-002 release candidate

- Added the complete lesson, Decision Model Builder, parameter/goal controls, exact feasibility/optimization statuses, explicit constraint violations, downloadable Python, five knowledge checks and linked lesson navigation.
- Both implementations match independent certificates across all 15,639 supported models; 19 Node and 3 Python tests passed locally. Production build and 4,219 local references passed.
- Repaired Markdown-sensitive set braces, new code-token contrast and keyboard table scrolling. Release CI and live verification are pending this checkpoint.
- Dedicated screen-reader compatibility remains the existing documented follow-up. OPT-003 is not started.

## 2026-11-13 — OPT-001 and LAB-A live release completed

- Released `f732ad071dfcdc0f9f02c3e35ab72492b494c775` after candidate build/browser checks passed, then observed successful main-branch validation and Pages deployment.
- Published the completed OPT-001 lesson, canonical profit playground, legacy redirect and homepage entry points. Added downloadable Python, the full 13-choice reference table, accessible code scrolling, improved contrast and repaired equation markup/layout.
- Release evidence: [Optimization checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479191871), [site-wide checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479192207), [deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479191240) — all success. Production navigation, lesson status, equations and optimum result verified directly.
- Updated blueprint, task register, release review, validation and session handoff. BL-001–006 are complete within the explicit review boundary; dedicated screen-reader compatibility remains AT-001. OPT-002 has not been started.


## 2026-11-13 — OPT-001 release candidate and verified repairs

- Recovered the prior exact CI failure: two robots tags, rather than the previously suspected network timing, stopped the LAB-A browser test. Fixed at `2156fd213ed82386c1d201926e8a72d2ae5b439c`; deployment succeeded and the simulator browser test passed.
- That run exposed a separate 375 px OPT-001 equation overflow. Added contained equation scrolling, keyboard-accessible code scrollers, higher-contrast links/code/focus, and repaired a superscript that Markdown had parsed as emphasis.
- Prepared the completed lesson, canonical public lab, legacy redirect, homepage learning entry points, 13-row accessible reference table and downloadable Python reproduction.
- Local Jekyll production build, 12 Node tests, Python reproduction, same-site link validation and nine browser-based accessibility/reflow checks passed. All 23 mathematical passages have assistive MathML.
- Added repeatable CI accessibility audits. Final release CI and production verification remain pending at this checkpoint.
- Recorded the dedicated screen-reader compatibility test limitation and release review method in ADR-029. OPT-002 remains untouched.


## 2026-11-11 — Direct GitHub run diagnosis and isolated Chromium checks

- **Direct GitHub Actions evidence, obtained without user intervention:** workflow run [#21](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43093220722), ID `43093220722`, was completed with conclusion `failure`. Its job `verify-lab` passed Node model/UI tests, Python script, Ruby/Bundler, Jekyll build, output/asset checks and Chromium installation; only combined `Browser-test rendered profit simulator` step failed.
- **Original job log retrieval:** GitHub's job-logs connector returned `ReadTimeout`; artifact 146 MB also timed out. Therefore no exact exception text from #21 was recovered.
- **Action taken:** split combined Chromium test into separately reported `Browser-test LAB-A simulator` and `Browser-test OPT-001 lesson` steps, preserving nonzero exit codes. Commit `264d3226c51f8a51f292eccc5f1d0dc2457080d9`.
- **Diagnostics:** capture each test's complete stdout/stderr with `tee` and upload a small `optimization-browser-diagnostics` artifact including logs and rendered OPT-001/LAB-A HTML. Commit `e9fe2b57a6ddb0cc097a2193eb7d4a90c6f7b187`.
- **Reliability fix:** change LAB-A Playwright `page.goto` waiting condition from `networkidle` to `domcontentloaded`, avoiding dependency on all third-party HTTP requests falling idle; synchronous scripts are loaded before DOMContentLoaded. Commit `3b6ef1ed7380d6a97e8643d59ec704d1125c079d`.
- **Fresh GitHub API observation:** runs #22 (`43095585577`), #23 (`43095774023`) and #24 (`43095830880`) were still **queued** when last checked; they were **not successful** and no new browser-test result was available.
- **Publication remains blocked:** OPT-001 stays `draft`, `noindex,nofollow`, unlisted; BL-006C remains `In Review`. No OPT-002 work.
- **Next action when a queued run completes:** inspect job step conclusions directly through GitHub API, fetch small browser diagnostics artifact to identify exact failure, apply targeted fix and verify on a subsequent CI run. If an automated step passes, manual screen-reader/color-contrast acceptance still remains.


## 2026-11-11 — GitHub Actions repeated failures and deterministic browser-test repair

- User screenshot shows optimization-lab-validation workflow runs **#16–#20 failed**, including #20 after the accessibility/stylesheet assertions were added. Screenshot shows only run summaries, **not the failing job step or exception**; exact shared root cause remains unconfirmed.
- Independent source audit revealed a guaranteed mismatch in `scripts/optimization/opt001-browser.test.cjs`: previous selector `.ol-lesson-body details` selected **six** disclosures (five in the OPT-001 article plus one inside the reused LAB-A simulator) but asserted there were **five**. The browser test would fail when reaching this check even with correct HTML.
- Corrected the selector to restrict to lesson-originated disclosures containing a bold `summary`:
  `page.locator('.ol-lesson-body details').filter({ has: page.locator('summary strong') })`.
- Fix commit: `1cb1186bf593bb76614ea16d944dc737ed09a77e`.
- Verification: GitHub readback, JavaScript parse check passed; counted five lesson-source `<details markdown="1">` and one lab-source `<details>` independently. This supports the specific repair; **does not establish that it caused all five CI failures**.
- Outstanding: Let GitHub Actions complete new run, inspect exact failing step and error if red; confirm OPT-001 MathJax/browser outputs, keyboard, mobile and human accessibility before changing its draft/noindex status.
- Status: BL-006C **In Review**, no release, no OPT-002.


## 2026-11-11 — BL-006C OPT-001 technical and academic review
- **Reviewed:** Exact mathematical model, teaching sequence, official citations, draft metadata, quiz explanations and accessibility structure.
- **Fixed:** LAB-A stylesheet moved from nested section to shared page head for applicable lesson pages.
- **Added:** OPT-001 Playwright rendered-page regression and CI invocation (equations, disclosures, keyboard, mobile and robot meta checks).
- **Verified:** All relevant GitHub source readback checks and JavaScript syntax; independently recomputed model outcomes and exact optimizer; MIT/Stanford links reviewed.
- **Not verified:** Updated CI/Chromium run, Jekyll rendered route, MathJax output and manual screen-reader/contrast.
- **Decision:** **No publication**; BL-006C remains In Review. Next: capture CI/browser logs and manual accessibility evidence. OPT-002 not started.


## 2026-11-11 — BL-006B complete OPT-001 draft
- **Created:** `optimization/learn/foundations/what-is-optimization.md` as a draft lesson (noindex/nofollow, sitemap false) with all required conceptual, experiment, mathematical, Python and review sections.
- **Reused:** LAB-A profit include unchanged, avoiding duplicate solver or UI formulas.
- **Added:** Versioned Python reproduction under `scripts/optimization/opt001_example.py`, executed with output n=8/P=220.
- **Fixed:** Shared layout now honors `page.robots`; lesson-specific MathJax load; Markdown inside knowledge-check disclosures.
- **Extended CI:** Python reproduction and Jekyll output/noindex checks for the draft.
- **Verified:** GitHub source readback and ten structural checks; exact Python file locally executed, matching GitHub blob.
- **Not verified:** New CI run, browser-rendered equations and accessibility. BL-006C remains the release gate.
- **No publication:** No homepage OPT-001 link, no `published` status, no OPT-002 work.


## 2026-11-11 — BL-006A OPT-001 instructional design
- **Added:** `docs/project-management/OPT_001_INSTRUCTIONAL_DESIGN.md` with target audience, five aligned objectives, timed storyboard, activity sequence, rigorous mathematics, misconceptions and four planned knowledge checks.
- **Verified:** GitHub readback and nine structural/content checks.
- **Scope limit:** No lesson page, new UI or publication created.
- **Status:** BL-006A Done (instructional design only). BL-006B complete lesson drafting is a future daily milestone.
- **Commit:** `be1e62086cd59defdc02d31b7e228b32d74b083e`.


## 2026-11-11 — LAB-A link added to Optimization homepage

- **Fixed:** Visitors can navigate to the existing interactive LAB-A development preview from the Optimization homepage instead of typing the URL manually.
- **Changed:** Added top-of-page and lab-section call-to-action links in `optimization/index.md`; corrected outdated "not yet active simulator" copy.
- **Verified:** GitHub readback confirms both URLs use Jekyll `relative_url`; preview disclosure retained.
- **Pending:** Live deployment and click-through confirmation.
- **Commit:** `74ea98a2538c2b5ca4724eea1ab7675b810386e3`.


## 2026-11-11 — CI Ruby setup failure diagnosis and compatibility fix
- User-provided GitHub Actions screenshot: all four workflow runs failed; latest `verify-lab` job passed checkout, Node setup and Node mathematical/UI tests, then failed at **Set up Ruby and Bundler**. Jekyll/build/Chromium steps were skipped.
- GitHub source check: workflow used `ruby-version: '3.1'` while `Gemfile.lock` resolves `activesupport (8.1.3)`, which requires Ruby >= 3.2 according to RubyGems. **This is a verified incompatibility**, though the exact step log was not provided, so additional errors remain possible.
- Changed Ruby version to `3.3` in `.github/workflows/optimization-lab-validation.yml`; commit `690972daa6d5fc92c042eb19a1ad79c5fbe0fe87`.
- Node test step verified passed via screenshot. **New workflow execution and downstream Jekyll/Chromium tests are not yet verified**. BL-005 remains In Review.
- Next: inspect the new GitHub Actions run; if setup passes, review build and browser results, address failures one at a time.


## 2026-11-11 — BL-005 Chromium acceptance-test gate
- **Added:** `scripts/optimization/profit-browser.test.cjs`, testing the generated preview in Playwright Chromium.
- **Updated:** GitHub Actions to install browser tooling, serve generated Jekyll site and run Chromium tests.
- **Source verification:** GitHub readback and browser-test JavaScript syntax passed.
- **Still open:** Successful CI run, Jekyll-generated files, actual Chromium results, production route, screen-reader manual QA.
- **Decision:** Retain BL-005 **In Review**; do not advance to OPT-001 publication.


## 2026-11-11 — BL-005 daily verification infrastructure
- **Added:** GitHub Actions workflow to run Node profit model/UI tests, build Jekyll, and smoke-check generated Lab assets.
- **Added:** `DAILY_TARGETS.md` to enforce one primary working milestone per day and prevent rushing into full OPT-001.
- **Verified:** Workflow and daily plan committed and readable; no combined commit statuses available.
- **Unverified:** Actual workflow run/result, live Lab routes, browser/keyboard/screen-reader QA; local Bundler/Jekyll and GitHub network unavailable.
- **Status:** BL-005 still In Review; BL-006 deliberately not started.
- **Next day:** Check Actions outcome and actual page/interaction behavior, repair only concrete failures.


## 2026-11-11 — BL-005 profit optimization interactive simulator
- **Implemented:** Reusable profit lab Jekyll include, scoped stylesheet, source-of-truth-driven DOM controller, and noindexed lab preview page.
- **Tested:** 78 runtime assertions against actual GitHub JS in simulated DOM; full range of feasible inputs, chart values, Find optimum, Reset and invalid input.
- **Pending:** Node command for new test file, Jekyll rendering, live deployment, real browser/mobile/keyboard/screen-reader checks.
- **Status:** In Review; LAB-A not publicly released and OPT-001 is not yet published.
- **Documentation:** Added LAB_A_UI.md and updated project state, validations, decisions and backlog.

## 2026-11-11 — BL-004 profit optimization mathematical core
- **Added:** `assets/js/optimization/profit-model.js` (browser/Node deterministic engine), `scripts/optimization/profit-fixtures.json` (13 independently fixed candidates), `scripts/optimization/profit-model.test.cjs` (seven test suites), and `docs/project-management/LAB_A_MODEL.md` (API and reproducibility contract).
- **Validated:** `node --test scripts/optimization/profit-model.test.cjs` locally with 7/7 passes; matched committed GitHub file lengths/hashes; passed browser-global smoke test.
- **Mathematics:** Unique exact optimum at `n=8`, `P=220` illustrative USD; separate completing-the-square certificate.
- **Status:** BL-004 **Done**. No LAB-A UI or published OPT-001 lesson.
- **Next:** BL-005 UI implementation; pending BL-002/003 Jekyll and browser verifications stay open.

## 2026-11-11 — BL-003 reusable lesson framework
- **Implemented:** Jekyll `optimization-lesson` layout, shared header/footer includes, scoped stylesheet, non-indexed lesson preview and authoring guide.
- **Shared layout:** Conditionally loads `optimization-lesson.css` for lesson pages only.
- **Source verification:** Seven file readbacks and 13 source-level assertions passed.
- **Not verified:** Jekyll build, generated CSS, rendered preview, accessibility/browser QA and live deployment.
- **Status:** BL-003 In Review pending build and browser verification.
- **Next:** Validate generated preview; then BL-004 computational model and oracle.

## 2026-11-11 — Optimization Lab navigation discoverability
- **Changed:** Added `Optimization Lab` in `_data/navigation.yml` between Research and Publications, and in shared footer of `_layouts/default.html`.
- **Rationale:** Visitors should discover the Lab from existing website navigation, not only by typing its URL.
- **Source commits:** `5dce6aaf4535dbb7f76e702d62beebc8fb4516ca` and `af85c0d4c63da2cff234cd44db13438f09e0c0f2`.
- **Pending:** Verify published navigation and `/optimization/` HTTP route; full Jekyll build and browser QA remain unverified.

## 2026-11-11 — Optimization Lab landing page (BL-002)
- **Changed:** Added `optimization/index.md` Jekyll landing page with existing design identity, six curriculum paths, interactive experience-level recommender, foundational learning philosophy and static lab preview.
- **Commit:** `07d85b68154f2a6ce12fc39f4bdb5980e824f66b` (page source).
- **Verified:** File exists on `main`; source front matter, responsive CSS, ARIA controls and links checked.
- **Not verified:** Jekyll production build, GitHub Pages deployment, browser behavior, mobile rendering.
- **Navigation:** Initially left unchanged; navigation was subsequently added in a separate commit (see entry above).
- **Status:** BL-002 In Review.
- **Next:** Verify Pages deployment/build and route, then add nav link and finalize acceptance.

## 2026-11-11 — Core website architecture audit (BL-001)
- **Changed:** Added `ARCHITECTURE_AUDIT.md`; updated project status, tasks, decisions and validation ledger.
- **Verified:** Jekyll theme, layout, navigation, SCSS and existing client-side interactive patterns by direct GitHub reads.
- **Not verified:** clean build, workflow and deployment, browser regression, complete file tree.
- **Public site:** No Lab pages or public navigation changes.
- **Next:** BL-002 public route prototype with Jekyll build and deploy checks.

## 2026-11-11 — Continuity infrastructure (BL-000)
- Added the complete Optimization Lab Blueprint v1.0 as the canonical Markdown master.
- Added project-state handoff, task register, decisions, validation ledger, and continuation instructions.
- Documented repository/public-visibility policy and excluded project documentation from Jekyll build.
- No public Optimization Lab page or simulator was created.
- Next: BL-001 architecture audit.

## Changelog entry template
### YYYY-MM-DD — [task / milestone]
- **Changed:**
- **Verified:**
- **Not verified / blockers:**
- **Commit or reference:**
- **Next action:**
