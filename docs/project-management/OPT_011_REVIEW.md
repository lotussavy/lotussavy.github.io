# OPT-011 / LAB-D review record

December 25, 2026 — candidate implementation.

- Eleven-section lesson, seven knowledge checks, embedded and standalone Branch-and-Bound Tree, exact standard-library Python example.
- Four new Node tests passed, including independent exhaustive scaled lattice node LP and bounded integer oracle checks of 3,964 processed nodes across 1,768 settings. Verified child partition, all fathoming cases, monotone feasible incumbent, inherited and global bounds and terminal certificates.
- Three new Python tests passed using independent column endpoints, integer enumeration and SciPy HiGHS LP and MILP comparisons across all 442 model/sense settings, both traversal orders and bound modes. Download matches inline source.
- Accessibility flag remains false until candidate browser and site-wide gates pass. Dedicated assistive-technology test AT-001 remains outstanding. No claim of commercial solver performance or external peer review.

## Candidate iteration

Initial candidate f14fd092d9cac6ba23f28cb5d649678fdf5cba9f passed the independent tests, generated catalog and OPT-011 behavior suite. The older reference-browser fallback assertion expected 20 links instead of the new 22. The check was corrected (both error and JavaScript-disabled fallbacks), and proof notation, zero-gap explanation and further reading were refined. Initial runs were superseded/cancelled after the corrected candidate was pushed.

Corrected candidate a2404e4d4dbc9c86f8d200568fbb406d7471f9b4: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422959) and [site-wide verification](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422997). The promotion enables the accessibility review flags only after both corrected candidate gates succeed. AT-001 remains unexecuted.

## Final production release

Teaching source 06e26506bad9654e811bfd29c072bb0183b4aa94; corrected candidate a2404e4d4dbc9c86f8d200568fbb406d7471f9b4.

- 92 Node checks (88 model/data/search and 4 generated catalog), eleven teaching examples, 34 Python regression tests. The new exact tree was checked over 1,768 configurations and 3,964 processed nodes; the independent Python implementation was cross-checked using enumeration and HiGHS LP/MILP.
- 14 browser behavior suites and 81 axe-tagged accessibility/reflow audits for 27 routes at 1280/375/320px. Strict site check: 128 HTML pages and 5,773 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422959), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422997), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921283), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921287), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788919796).
- Direct production inspection: Lesson and standalone canonical/indexable routes loaded; 60 initially rendered math passages and zero renderer errors. Default root 35/3, incumbent 11, equality pruning and 3-node certificate; raw min lower bound to 9 with 9 nodes; LP-only and empty infeasibility, integral zero, integer-tightened bound 11, homepage latest link and live OPT011 search returned lesson and activity. Desktop layout inspected; code identity verified in CI.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 83, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-011 and LAB-D done; M5 remains accepted and M6 continues. Next OPT-012 Branch-and-Cut instructional design, not started. Earlier entries remain historical evidence.
