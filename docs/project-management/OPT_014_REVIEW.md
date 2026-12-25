# OPT-014 / Optimality Gap and Solver Logs review record

December 25, 2026 — candidate implementation, not yet deployed.

- Eleven sections, eight assessments, embedded and standalone log explorer; exact downloadable Python.
- Five Node tests pass: 1,488 preset configurations, 21,760 generated trace rows, 160,704 distinct termination-rule combinations; 200 generated instances with independent exhaustive enumeration and objective-transform invariance. Feasible plan validation, global bound invariant, monotonic absolute gaps, exact proof and termination precedence.
- Three Python tests pass: all 1,488 complete cross-language traces (21,760 rows), 186 independent HiGHS LP and 186 MILP solves with exhaustive combinations; zero/negative/missing objective and stop edge cases. Gurobi's log, MIPGap/MIPGapAbs, MIPGap model attribute sentinel and status definitions checked against vendor reference.
- Default proof 19→22 at row 9; bound-only proof 23→15 at row 11; both with unresolved nodes that cannot improve. Positive tolerances and finite node limits do not claim exact equality; no fabricated wall-clock data.
- Candidate accessibility flag remains false until browser/site-wide verification. Teaching model is synthetic, small and always feasible; no commercial solver execution, external peer review, general-purpose solver claim or dedicated AT-001 screen-reader verification.

## Candidate correction

Initial candidate ce5b3451ebd4494960e189da1e1a49451c9ba2cd passed model/Python, build, generated catalog, all prior browser suites, and the populated OPT-014 interaction/width/axe assertions. The new chapter's math container count and the full-route math audit failed because the TeX delimiters were single-escaped instead of the repository's required double-escaped Kramdown notation. Correct the source delimiters, explicitly typeset literal set braces, split the longest expression, and retain the full MathJax container/no-error/no-unrendered-TeX and responsive checks. Re-run both candidate workflows before promotion.

Corrected candidate 4cb96ed2c8d13ccd3cd74a4ef383d367e569d4f6: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691901) and [site-wide verification](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691889) completed successfully. 107 Node checks, 43 Python regressions, 17 browser behavior suites and 99 release-page audits passed; strict build checked 134 HTML pages and 6,225 link/asset references. Candidate simulated mobile Lighthouse performance 82, accessibility 100 and SEO 100. Accessibility review metadata enabled only after these gates; dedicated AT-001 remains outstanding. Main and Pages verification follows.

## Final production release

Teaching source de2650355687f137db7598e77ed27a4b455e7908; tested candidate 4cb96ed2c8d13ccd3cd74a4ef383d367e569d4f6.

- 107 Node checks (103 model/data/search and four generated catalog), fourteen teaching examples, 43 Python regression tests. New model: 1,488 preset configurations, 21,760 trace rows, 160,704 termination combinations and 200 generated-instance exhaustive references; all cross-language traces matched, 186 independent HiGHS LP and 186 MILP solves. Feasible plan, objective transforms, interval monotonicity, exact proof, zero/missing/negative gaps and stop precedence verified.
- 17 browser behavior suites and 99 axe-tagged accessibility/reflow audits for 33 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 134 HTML pages and 6,225 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691901), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691889), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312197), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312242), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826310964).
- Direct production inspection: Both public pages canonical and indexable; chapter 29 MathJax containers, zero math errors, no overflow or site-script console errors (unrelated browser extension messages excluded). On chapter: default 19/22 (15.79%), exact 22/22 after nine nodes, node-limit 4 with feasible 19/bound 22 and 20% target at row zero; cold run missing incumbent and gap (not infeasibility); opposite signs max −1/2 and min 1/−2 with 300%; bound-only scenario certified 15 after 11 nodes. Standalone: zero incumbent/positive bound yields infinite relative gap; zero benefits certified 0; default exact screenshot inspected. Public homepage marks Level 3 complete and 14 lessons/14 activities; live search loaded 102 entries and found OPT-014.
- Main simulated mobile Lighthouse (lab, not field measurements): Performance 85, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 260 ms; corrected candidate performance 82.
- No external peer review, operational-data validation, commercial solver execution, general runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-014 Done. M5 and LAB-D remain accepted; M6/Level 3 is complete (six of six chapters). Fourteen of thirty curriculum lessons are published. Next owner-directed chapter OPT-015 Graphs and Shortest Paths, Level 4 Routing & Scheduling, not started. Earlier entries remain historical evidence.
