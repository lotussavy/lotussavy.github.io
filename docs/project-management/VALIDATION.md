# Current Validation Checkpoint — OPT-014 / December 25, 2026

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


## 2026-12-25 — OPT-010 candidate

84 local Node checks and 3 new Python regressions pass, including 442 exact sixth-lattice settings and 884 HiGHS comparisons. Candidate/main build/browser/accessibility/Pages/public checks pending. See OPT_010_REVIEW.md.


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


## Historical Validation Checkpoint — BL-010 / December 9, 2026

**Published website source:** `59e96934b7638097e32eeab6d9e020b869206226`. **Verified closeout test checkpoint:** `ccb06d3d50e4a11dbd4829aae82eb098e26fa992`, branch `bl010-closeout-2026-12-09`. BL-010/M4 are accepted within the recorded review scope. This supersedes earlier pending MVP statements; the dated checkpoints below are historical.

- Fresh Node model/data/search execution: 40 passed, 0 failed. Four existing index/metadata checks also pass against production HTML, catalog and sitemap snapshots: 44 checks total.
- All four downloadable Python examples execute. All nine Python regressions pass; OPT-001 source/download copies match. Independent model certificates and geometry tests remain unchanged.
- HTTP 200 for all 13 public foundation routes. Eleven deployed optimization JavaScript files and four Python downloads match repository bytes. Public metadata, glossary/index consistency, aliases, stable anchors and preview/sitemap exclusions pass.
- Direct managed-cloud-browser observation covers the complete beginner path, Enter/slider-arrow use, profit optimum/reset, budget infeasibility, empty/line/singleton feasibility, local/global/tied/infeasible comparator cases, incumbent lookup, glossary anchors and the correction template. No email sent. OPT-004 has 54 rendered passages and 54 assistive-MathML alternatives, zero renderer errors and no desktop overflow.
- An automated production journey encountered an intermittent download-link count assertion. Direct inspection found the links and source-identical downloads. The existing test now explicitly waits for the attached link before its original assertions; nothing was removed. Initial local browser setup/proxy/TLS errors are environment failures, not a site-outage claim.
- [Closeout candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197163) and [closeout candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197195): success. Seven browser suites, 39 WCAG-tagged axe/reflow checks, Python/model/index checks and the strict Jekyll/link checks remain enabled.
- Original released source [main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192648807), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192648754) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192649324): success.
- Current candidate strict Jekyll build and same-site checker pass: 114 HTML pages and 4,833 link/asset references. Current mobile Lighthouse lab results: Start performance/accessibility/SEO 99/100/100, LCP 1.7 s, CLS 0, TBT 0 ms; OPT-004 92/100/100, LCP 2.0 s, CLS 0, TBT 300 ms. The original OPT-004 release baseline was 82/100/100, LCP 3.4 s and TBT 360 ms. Record variability without attributing it to a code change or claiming field-user performance.
- Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001. No independent external peer review or student learning-outcome study is claimed. The final gate-by-gate scope is in MVP_REVIEW_REPORT.md.
- Next owner-directed milestone: OPT-005 Variables and Domains instructional design; not started.

---

## Historical Validation Checkpoint — BL-009 / November 17, 2026

**Released source:** `e557de698779f0c8afa219ec1a1bc1d5f2ae5b8d`. Supersedes pending glossary/search statements; older checkpoints below are historical.

- 43 Node tests pass: 40 data/search/model regressions and three generated-index checks. Earlier Python checks pass. Thirty glossary records have valid related/lesson targets; every current concept chip resolves.
- Generated catalog contains 38 published entries: 30 terms, four lessons and four activities. Definitions and aliases match the same JSON source; draft/preview/legacy routes are excluded.
- Strict production Jekyll build and same-site link validation pass: 112 HTML pages and 4,689 references.
- All six browser suites pass, including shared-fragment/skip-link handling, query/alias/type matching, hidden-target reveal, empty/error/retry and no-JavaScript navigation. Thirty-three WCAG-tagged axe/reflow audits pass across eleven routes and three viewports with no violations, overflow, raw TeX or math errors.
- [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44187684114), [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44187684170), [main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188093671), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188093583) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44188091799): success. Public glossary/search and reference navigation were observed working.
- BL-009/M3 are complete in the documented scope. BL-010/M4 acceptance remains pending. AT-001 dedicated screen-reader compatibility remains unexecuted.

---

## Historical Validation Checkpoint — OPT-004 / November 17, 2026

**Released source:** `1a6a36102a71f65fbba7549b8fd6ba119e682fab`. Supersedes pending OPT-004 statements; older checkpoints below are historical.

- 33 Node tests pass. OPT-004 covers all 11 supported limits, 11,011 hundredth-step candidate/limit probes, independent one-sided derivative classification and all 22,528 integer-point subset/limit records. Continuous global claims rest on the analytic certificate, not grid sampling.
- Three new Python tests pass: exact independent piecewise arithmetic/certificates for every U, record edge cases and displayed/downloaded excerpt consistency. Earlier model/Python regressions pass.
- Strict production Jekyll build and same-site checks pass: 110 HTML pages and 4,375 references. All five browser suites pass, including no-JavaScript fallbacks and certificate/record/constraint-state regression checks.
- 27 WCAG-tagged axe/reflow audits pass: nine routes × 1280/375/320 px, with no violations, overflow, raw TeX or MathJax errors. All 54 OPT-004 passages render with assistive MathML. The observed primary-button hover contrast issue was fixed and receives a browser regression assertion.
- [Final candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44179772940), [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44179772751), [main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283470), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283444) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44180283070): all success. Direct public navigation and comparator states were verified.
- Initial CI Chromium setup failed after ubuntu-latest moved to unsupported Ubuntu 26.04. Both workflows now pin supported Ubuntu 24.04; final replacement checks pass with all gates retained.
- AT-001 dedicated screen-reader compatibility remains unexecuted. OPT-004/BL-007 are done; glossary/search and remaining MVP requirements are next.

---

## Historical Validation Checkpoint — OPT-003 / November 13, 2026

**Released source:** `ba76696b3caa7279957acadc974ea54005550a68`. This checkpoint supersedes earlier pending OPT-003/LAB-B statements; older records below are historical.

- 26 Node tests passed. All 109,368 LAB-B settings match an independent boundary-intersection oracle on vertices and dimension, with five candidate substitutions per setting. Previous OPT-002/LAB-A certificates still pass.
- Three new Python tests passed, including exact dimension checks for 2,688 representative settings against an analytic certificate. Earlier Python regressions pass; downloadable and displayed excerpts agree. Exhaustive LAB-B Python coverage is not claimed.
- Strict local production Jekyll build and same-site validation passed: 108 HTML pages and 4,297 references. All earlier browser suites and the new OPT-003/LAB-B suite passed, including no-JavaScript fallbacks.
- 21 open-disclosure WCAG-tagged axe/reflow audits passed: seven routes × 1280/375/320 px. No violations, page overflow, raw TeX or MathJax errors. Direct production inspection found 61 MathJax passages and 61 assistive-MathML alternatives.
- [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43498940635), [candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43498940862), [main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499389410), [main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499389515) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43499387957): all success.
- Direct live navigation and constraint/empty/line/reset interactions were verified. Dedicated screen-reader compatibility remains unexecuted AT-001 under ADR-029.
- OPT-003 and LAB-B are complete; OPT-004, glossary/search and full MVP review remain outstanding.

---

## Historical Validation Checkpoint — OPT-002 / November 13, 2026

**Released source:** `718c887e2cfa3a0eb48557c36a1c7c57b335f3a9`. This checkpoint supersedes earlier pending OPT-002 statements.

- Nineteen Node tests and three Python tests passed. Both implementations match independently derived capacity/vertex certificates over all 15,639 supported models. Downloadable and displayed Python code match exactly.
- Local production Jekyll build passed. Same-site validation passed on 106 HTML pages and 4,219 links/assets. Existing OPT-001/LAB-A regressions passed.
- OPT-002 browser checks passed on lesson and standalone routes: seven reference models, simultaneous constraint handling, invalid inputs, row values, keyboard, disclosures, math, 320 px layout and disabled-controls/no-JavaScript fallback.
- Fifteen WCAG-tagged axe/reflow checks passed: five routes × 1280/375/320 px. No renderer errors, raw TeX or page overflow. Direct browser inspection verified all 38 MathJax passages and assistive MathML alternatives.
- [Main Optimization validation: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824236); [site-wide workflow: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824295); [Pages deployment: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43484824146). Identical candidate runs 43484481890 / 43484481886 passed before promotion.
- Production navigation and budget interaction were observed directly. Dedicated screen-reader/device testing remains unexecuted AT-001, as defined by ADR-029.
- OPT-002 is complete; OPT-003 remains unstarted.

---

## Historical Validation Checkpoint — November 13, 2026

**Released source:** `f732ad071dfcdc0f9f02c3e35ab72492b494c775`. Earlier pending statements below describe historical checkpoints and are superseded for this release by the following evidence.

- Exact earlier failure recovered from job `130775351326`: two robots tags caused the strict-mode browser exception. Removed the duplicate; subsequent testing exposed and repaired mobile equation overflow.
- Twelve Node model/UI tests passed with zero failures. Python printed fleet 8 / profit $220; the public download matches the tested file. Independently compared all 13 generated table rows with the fixed fixture.
- Local `JEKYLL_ENV=production bundle exec jekyll build --strict_front_matter` passed under Ruby 3.3.8. The same-site checker passed on 104 HTML pages and 4,138 references. Local Node was v24.22.1 and Python was 3.12.14; CI uses its recorded versions.
- Browser review and the release workflow verified the simulator, 11 lesson sections, disclosures, all 23 rendered math passages, keyboard, mobile reflow, published metadata and sitemap/template status.
- Nine open-disclosure axe audits (three routes at 1280/375/320 px) passed. No WCAG-tagged violations, page overflow, raw TeX or MathJax errors were reported.
- [Optimization validation run 43479191871: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479191871); job `132069495761` belongs to the also-passing identical candidate run `43478771860`.
- [Site-wide validation run 43479192207: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479192207).
- [Pages deployment run 43479191240: success](https://github.com/lotussavy/lotussavy.github.io/actions/runs/43479191240). Direct production browser observation confirmed homepage lesson navigation, single indexable robots metadata, 23 MathML alternatives, the legacy redirect and the optimum result.
- **Not executed:** dedicated NVDA/VoiceOver/Orca compatibility. This remains AT-001 under ADR-029, not a passed test or a universal accessibility certificate.
- **Handoff:** BL-001–006 complete in the recorded scope; OPT-002 not started.

---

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

## BL-006C — OPT-001 release review (2026-11-11)

**Detailed results:** [OPT_001_REVIEW.md](OPT_001_REVIEW.md). **Decision: NO PUBLICATION YET.**

- **Mathematics:** Recomputed all 13 feasible integers; unique profit optimizer n=8/P=220; independent certificate P(n)=220−5(n−8)². Revenue at n=10 is 500 versus 480 at n=8 while profit is lower (200 versus 220). Synthetic assumptions accurately distinguished from actual fleet economics.
- **Instructional:** Eleven sections, five learning objectives, 158-word introduction, four explanatory knowledge checks and optional proof. No premature OPT-002 navigation.
- **Citation audit:** MIT OCW 15.053 2013 Lecture 1 PDF and Stanford Boyd/Vandenberghe official book page found/reviewed; appropriate scope. No evidence the synthetic coefficients were sourced from real data.
- **Markup fix:** Stylesheet link formerly nested in LAB-A section moved to document head, conditional on `page.labs contains 'profit-playground'`; removed nested link.
- **Added browser gate:** `scripts/optimization/opt001-browser.test.cjs` executed by `.github/workflows/optimization-lab-validation.yml` after build. Asserts 200/noindex/11 headings/LAB-A/quiz disclosures/MathJax/keyboard/375px/low-motion and absence of JS errors.
- **Source confirmation:** GitHub readback checks verified new files, conditional CSS and script wiring; new test JS parsed without syntax errors. No claim that Chromium test executed.
- **Unverified:** Latest GitHub Actions run and generated Jekyll/MathJax output; manual NVDA/VoiceOver, WCAG contrast measurements, cross-browser QA and explicit release approval. Web verifier could not retrieve public lesson URL, which is not proof of a broken route.
- **Status:** BL-006C **In Review** and OPT-001 remains draft/noindex/unlisted. No publication.

## BL-006B — OPT-001 full non-indexed draft (2026-11-11)

**Changes committed:**
- `optimization/learn/foundations/what-is-optimization.md` — complete draft, eleven learning sections, synthetic case, exact proof, LAB-A include and four answer-feedback disclosures.
- `scripts/optimization/opt001_example.py` — runnable Python 3.10+ standard-library example.
- `_layouts/default.html` — output `<meta name="robots" ...>` when front matter provides `page.robots`; conditionally include MathJax for optimization lesson layouts.
- `.github/workflows/optimization-lab-validation.yml` — run Python example; assert generated draft HTML, noindex and embedded LAB-A.

**Verified:**
- Ten checks against GitHub readback passed: lesson ID/layout, draft/noindex/sitemap flags, existing LAB-A include, eleven sections in expected order, disclosure Q&A structure, research references, no premature next-lesson link, robots meta instruction, lesson-scoped MathJax instruction and updated CI checks.
- Standalone Python script executed locally and passed all assertions; printed `Optimal fleet: 8 vehicles` and `Maximum profit: $220`. Exact script local Git blob `8919283fb9ea5bac793910395c2fad2ea694cf4c` matches connected GitHub's blob SHA.
- Mathematical cases in the draft are consistent with the already verified LAB-A formulas and exact algebraic identity.
- Introductory references were looked up at official MIT OpenCourseWare and Stanford author-hosted sites.

**Not verified:** Latest GitHub Actions green result after the new CI checks; actual generated HTML and CSS; real rendered MathJax formulas; collapsible details rendering; mobile/keyboard/screen-reader, human academic copy review and release link. These belong to **BL-006C**.

**Status:** BL-006B **Done as draft implementation only**. Article is committed on `main` at a stable direct URL but intentionally not indexed or linked as a released lesson. `math_reviewed`, `code_verified`, `accessibility_reviewed` remain false pending editorial acceptance even though isolated code was executed.

## BL-006A — OPT-001 instructional design verification (2026-11-11)

- **Artifact:** `docs/project-management/OPT_001_INSTRUCTIONAL_DESIGN.md`; committed `be1e62086cd59defdc02d31b7e228b32d74b083e`.
- **GitHub readback:** Passed; 15,287-character Markdown design artifact available on `main`.
- **Nine content checks:** Passed: OPT-001 ID, five learning objectives, required article sections, correct n=8/n=10 teaching contrast, analytical certificate, noindex future draft, explicit out-of-scope full article, accessibility and synthetic-data integrity.
- **Numerical alignment:** design uses the existing LAB-A reference values; no new computational model or numerical tests introduced.
- **Out of scope / unverified:** Full OPT-001 Markdown lesson, Jekyll build of that future page, interactive quiz, external bibliography verification, human editorial review and publication.
- **Status:** BL-006A **Done** as an instructional design milestone, **not** a published or reviewed lesson.

# Validation Ledger — Optimization Learning Lab

Record **what was tested**, its expected/actual output, and evidence. Never report an unexecuted test as passed.

## BL-000 — Documentation infrastructure (2026-11-11)
- Confirmed Jekyll configuration, Gemfile, navigation file and public repository through connected GitHub reads.
- Created repository-level project-management docs from the original blueprint.
- Documentation readback and updated Jekyll exclusion are the acceptance checks.
- **Not run:** full Jekyll build, GitHub Pages deployment, browser regression, solver tests.

## BL-001 — Core source architecture inspection (2026-11-11)
- Direct GitHub reads: `_config.yml`, `Gemfile`, `_layouts/default.html`, `_data/navigation.yml`, `index.md`, `research.md`, `blog.md`, `_includes/home-merged.html`, `_includes/research-interactive-hub.html`, `_includes/head-custom.html`, and `assets/css/style.scss`.
- Verified: Jekyll theme/SEO configuration, shared layout, navigation loop, static front-matter routing patterns, source interaction styles and scripts, scoped responsiveness and motion support, exclusion of continuity documents.
- **Not tested:** clean build, actual GitHub Pages deployment, precise publishing workflow, entire repository tree, keyboard/browser QA or production route.
- Evidence: [ARCHITECTURE_AUDIT.md](ARCHITECTURE_AUDIT.md).
- Status: Source audit **passed**; full BL-001 acceptance **pending**.

## BL-002 — Landing page source validation (2026-11-11)
- **Committed file:** `optimization/index.md` at `07d85b68154f2a6ce12fc39f4bdb5980e824f66b`.
- **Source readback:** Passed; file present on `main`, front matter declares `layout: default` and `permalink: /optimization/`, with meaningful title and description.
- **Static source inspection:** Passed for scoped `ol-` CSS, 560px/850px responsive breakpoints, reduced-motion handling, native button/ARIA pressed state, five content sections, and JavaScript path-selection listener. No unpublished lesson links; first lab is labeled a static preview.
- **Navigation:** Main navigation and shared footer now link to `/optimization/`; source readback pending in this session. Live rendered link and production routing not yet verified.
- **GitHub commit combined statuses:** Returned empty statuses; **not evidence of CI success**.
- **Commit workflow lookup:** Returned empty PR-triggered workflow runs; **not evidence of Pages deployment status**.
- **Public URL check:** Request via available browser could not access `https://lotussavy.github.io/optimization/`. Thus the route is **not verified live**.
- **Local build:** Not run; container has Ruby but no available `bundle` or `jekyll` command, and network access to fetch repository/dependencies was unavailable.
- **UI/browser QA:** Not run; keyboard, mobile, JavaScript behavior and production render remain pending.
- **Status:** BL-002 **In Review**, not Done; finish build/deploy checks before navigation change.

## BL-003 — Reusable lesson template source verification (2026-11-11)
- **Source committed:** `_layouts/optimization-lesson.html`, `_includes/optimization/lesson-header.html`, `_includes/optimization/lesson-footer.html`, `assets/css/optimization-lesson.scss`, `optimization/learn/template-preview.md`, `docs/project-management/LESSON_AUTHORING.md`. Also updated `_layouts/default.html` for conditional CSS.
- **GitHub readback:** Confirmed all seven source files.
- **13 source assertions:** Passed: expected lesson layout/front matter, stable preview permalink, noindex, sitemap false, section headings, nested layout, common includes, parent layout stylesheet conditional, SCSS front matter, responsive breakpoints, reduced-motion CSS and review flags.
- **Jekyll execution:** NOT RUN. Bundler/Jekyll binaries unavailable in current environment; repository cloning from GitHub blocked by network DNS.
- **Live browser:** NOT VERIFIED. Public `/optimization/` and `/optimization/learn/template-preview/` URLs returned inaccessible in web verifier; no claim that deployment failed or succeeded.
- **Outstanding acceptance:** Clean `bundle exec jekyll build`, preview HTML/CSS generated, browser/keyboard/mobile and review metadata tests. BL-003 remains **In Review**.
- **Note:** This only creates a reusable editorial preview, not OPT-001 or LAB-A. Neither algorithm nor numerical outputs are claimed.

## BL-004 — Mathematical core and independent verification (2026-11-11)

**Sources:**
- `assets/js/optimization/profit-model.js`
- `scripts/optimization/profit-fixtures.json`
- `scripts/optimization/profit-model.test.cjs`
- [LAB_A_MODEL.md](LAB_A_MODEL.md)

**Exact test execution:** `node --test /mnt/data/bl004/scripts/optimization/profit-model.test.cjs` on Node.js `v22.16.0`; result **7 tests passed, 0 failed**. The local files were then compared with the GitHub readback by byte length and FNV-1a hash; all three matched (below). The suite is reproducible from repository root with `node --test scripts/optimization/profit-model.test.cjs`.

| GitHub path | Bytes / chars | FNV-1a 32-bit | Match |
|---|---:|---|---|
| `assets/js/optimization/profit-model.js` | 2931 | `a164a192` | Yes |
| `scripts/optimization/profit-fixtures.json` | 433 | `da7d3fcd` | Yes |
| `scripts/optimization/profit-model.test.cjs` | 3522 | `9cc3acbc` | Yes |

**Coverage and results:**
1. All **13** feasible integer decisions independently checked against fixed revenue/cost/profit tuples.
2. Endpoints `0` and `12`, out-of-bounds integers, noninteger, string, null, NaN, infinities and other wrong types rejected appropriately.
3. Exhaustive sorted set without duplicate candidates.
4. Unique reported optimizer `n=8`, `P=220`, candidate count 13, exact-enumeration status.
5. Independent algebraic certificate: `P(n)=220−5(n−8)²`.
6. Revenue minus cost = profit for all feasible integers.
7. Immutability/determinism; separate browser-like VM smoke test of `OptimizationProfitModel.solveExact()` passed.

**Task disposition:** BL-004 **Done** (source and mathematical tests complete). This does **not** constitute a browser GUI, a verified Jekyll build, or a published lesson. BL-002/003 browser and build acceptance remain open.

## BL-005 — Interactive profit simulator source and runtime (2026-11-11)
- **Committed:** `_includes/optimization/labs/profit.html`, `assets/css/optimization-profit.scss`, `assets/js/optimization/profit-ui.js`, `optimization/labs/profit-preview.md`, `scripts/optimization/profit-ui.test.cjs`, and [LAB_A_UI.md](LAB_A_UI.md).
- **Actual runtime:** Executed committed BL-004 model and BL-005 UI JavaScript via V8 with a simulated DOM, passing **78 assertions** for initialization, all 13 fleet settings, SVG highlighted selection, updated accessible descriptions, profit/cost/revenue, Find optimum, Reset, invalid-input alerts, recovery and missing-control errors.
- **Numerical oracle:** All values came from the verified BL-004 model; optimum = 8 vehicles, $220 profit.
- **Additional test-file execution:** Executed the five committed `profit-ui.test.cjs` test cases in V8 with compatible `node:test` / `assert` shims against the committed model and UI: **5 passed, 98 test assertions**, without invoking the native Node test runner.
- **Reproducible Node test:** Added `scripts/optimization/profit-ui.test.cjs`, but that file's Node command was **not executed** during this turn. Run with `node --test scripts/optimization/profit-ui.test.cjs`.
- **Source-level accessibility:** Native range/label/buttons, live region, SVG title/description, alert semantics, reduced motion and responsive CSS.
- **Outstanding:** Real browser and screen-reader behavior, 375px QA, Jekyll build/asset deployment, page status; external web check returned both `/optimization/` and preview route inaccessible.
- **Disposition:** **BL-005 In Review** until remaining verification passes. A simulator component exists in source, but OPT-001 remains unpublished.

## November 11 daily validation-infrastructure milestone (BL-005 remains In Review)

- **Committed workflow:** `.github/workflows/optimization-lab-validation.yml`, commit `d3654ce3f163f86e284d6a9de291323d48c614cb`.
- Workflow configured to run `node --test scripts/optimization/profit-model.test.cjs scripts/optimization/profit-ui.test.cjs`, a Jekyll production build, generated page/asset checks, and preview noindex and documentation-exclusion checks.
- Workflow file confirmed readable from GitHub. Combined statuses for its initial commit were **empty**, not a passing result. Workflow logs/execution outcome **unverified**.
- **Web verifier:** Couldn't access `https://lotussavy.github.io/optimization/` or `https://lotussavy.github.io/optimization/labs/profit-preview/`; the verifier did not establish a live-site success or failure.
- **Local machine:** Ruby exists, Bundler/Jekyll binaries missing; GitHub remote resolution failed; no local build was executed.
- **Outstanding:** Confirm actual Actions run and log output, live browser keyboard/mobile/screen-reader QA, production routing and asset delivery.
- **Daily scope:** Created `DAILY_TARGETS.md` and deferred OPT-001 editorial drafting to a later daily milestone. BL-005 remains **In Review**.


## BL-005 release-gate follow-up (2026-11-11)

**Implemented and committed:** `scripts/optimization/profit-browser.test.cjs` (Playwright Chromium regression) and extended `.github/workflows/optimization-lab-validation.yml` to install Chromium, serve the generated Jekyll `_site` locally, and run that regression after Node tests, Jekyll build and artifact checks.

**Browser suite design:** HTTP 200 route; robots `noindex,nofollow`; initial values; all 13 independently listed revenue/cost/profit fixtures; selected SVG point; Find optimum; Reset; arrow-key interaction; 375px viewport and unexpected overflow; reduced motion; uncaught page errors.

**Verified during this turn:** GitHub readback of test/workflow; JavaScript syntax validation of committed browser test passed; Playwright package version `1.56.1` exists; input-range interaction uses explicit `input` event dispatch.

**Not verified:** Successful GitHub Actions workflow run or Jekyll artifact, actual Chromium execution, production GitHub Pages HTML/CSS/JS and accessibility with assistive technology. Public site could not be accessed through available web verifier; GitHub Actions status not observable as a completed run via available connector.

**Release decision:** BL-005 **In Review**, not Done. The automation is a test specification, not test-execution evidence. No OPT-001 publication work has been started.

**Next action:** Inspect the <https://github.com/lotussavy/lotussavy.github.io/actions/workflows/optimization-lab-validation.yml> run and exact logs; if successful, capture evidence and perform real-screen-reader QA. Otherwise repair the concrete failure and rerun. Mark BL-005 Done only after the acceptance criteria have evidence.

## 2026-11-11 — CI Ruby setup failure diagnosis and compatibility fix
- User-provided GitHub Actions screenshot: all four workflow runs failed; latest `verify-lab` job passed checkout, Node setup and Node mathematical/UI tests, then failed at **Set up Ruby and Bundler**. Jekyll/build/Chromium steps were skipped.
- GitHub source check: workflow used `ruby-version: '3.1'` while `Gemfile.lock` resolves `activesupport (8.1.3)`, which requires Ruby >= 3.2 according to RubyGems. **This is a verified incompatibility**, though the exact step log was not provided, so additional errors remain possible.
- Changed Ruby version to `3.3` in `.github/workflows/optimization-lab-validation.yml`; commit `690972daa6d5fc92c042eb19a1ad79c5fbe0fe87`.
- Node test step verified passed via screenshot. **New workflow execution and downstream Jekyll/Chromium tests are not yet verified**. BL-005 remains In Review.
- Next: inspect the new GitHub Actions run; if setup passes, review build and browser results, address failures one at a time.

## Required test categories for future features
## 2026-11-11 — Homepage navigation to interactive LAB-A

- `optimization/index.md` source committed at `74ea98a2538c2b5ca4724eea1ab7675b810386e3`.
- GitHub source readback verified **two** links resolving through `relative_url` to `/optimization/labs/profit-preview/`.
- Verified distinct CTAs in the hero and the interactive-labs section, with explicit development-preview status and unpublished OPT-001 disclosure.
- No real-browser click-through or deployed Jekyll build was observed for this latest commit. Keep that acceptance requirement open.
- **Status:** Source discoverability defect fixed; production verification pending.


1. **Mathematical unit and property tests:** objective, constraints, boundary cases.
2. **Independent oracle:** exhaustive enumeration or trusted solver on tiny instances.
3. **UI integration:** controls, plots, numbers and narrative agree.
4. **Accessibility:** keyboard, readable labels, contrast, motion preferences.
5. **Responsive/performance:** desktop, narrow mobile, dependency weight.
6. **Publishing:** links, metadata, citations, site build, deployed route.
7. **Regression:** retained results after changes to UI or libraries.

## First lab oracle (illustrative teaching model)
- n integer in [0,12]; revenue = 100n - 5n²; cost = 20n + 100; profit = 80n - 5n² -100.
- n=0 => -100; n=4 => 140; n=8 => 220; n=12 => 140.
- Exhaustive enumeration confirms maximum at n=8 and profit=220.
- **Status:** Reference expected results only; automated test implementation not yet written.

## Test log format
| Date | Task | Type | Command or method | Expected | Actual | Status | Evidence |
|---|---|---|---|---|---|---|---|
| 2026-11-11 | BL-000 | Repository inspection | GitHub read `_config.yml`, `Gemfile`, `_data/navigation.yml` | Recognize baseline stack | Jekyll/GitHub Pages | Passed | GitHub source reads |

A passing repository read is not evidence of a successful production site deployment.
