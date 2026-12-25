# OPT-014 / Optimality Gap and Solver Logs review record

December 25, 2026 — candidate implementation, not yet deployed.

- Eleven sections, eight assessments, embedded and standalone log explorer; exact downloadable Python.
- Five Node tests pass: 1,488 preset configurations, 21,760 generated trace rows, 160,704 distinct termination-rule combinations; 200 generated instances with independent exhaustive enumeration and objective-transform invariance. Feasible plan validation, global bound invariant, monotonic absolute gaps, exact proof and termination precedence.
- Three Python tests pass: all 1,488 complete cross-language traces (21,760 rows), 186 independent HiGHS LP and 186 MILP solves with exhaustive combinations; zero/negative/missing objective and stop edge cases. Gurobi's log, MIPGap/MIPGapAbs, MIPGap model attribute sentinel and status definitions checked against vendor reference.
- Default proof 19→22 at row 9; bound-only proof 23→15 at row 11; both with unresolved nodes that cannot improve. Positive tolerances and finite node limits do not claim exact equality; no fabricated wall-clock data.
- Candidate accessibility flag remains false until browser/site-wide verification. Teaching model is synthetic, small and always feasible; no commercial solver execution, external peer review, general-purpose solver claim or dedicated AT-001 screen-reader verification.

## Candidate correction

Initial candidate ce5b3451ebd4494960e189da1e1a49451c9ba2cd passed model/Python, build, generated catalog, all prior browser suites, and the populated OPT-014 interaction/width/axe assertions. The new chapter's math container count and the full-route math audit failed because the TeX delimiters were single-escaped instead of the repository's required double-escaped Kramdown notation. Correct the source delimiters, explicitly typeset literal set braces, split the longest expression, and retain the full MathJax container/no-error/no-unrendered-TeX and responsive checks. Re-run both candidate workflows before promotion.
