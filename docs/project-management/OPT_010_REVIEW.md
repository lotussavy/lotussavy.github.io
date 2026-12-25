# OPT-010 review and release record

**December 25, 2026 (America/Chicago).** Release verified: main teaching source 2fdfcaa9e289f77962a638f1109d341615529789. Initial candidate failures are documented below; corrected candidate and main gates passed.

## Scope and locally executed evidence

- Eleven-section OPT-010 lesson; six aligned knowledge checks; reusable and standalone LP Relaxation Explorer; standard-library Python reproduction.
- Exact scaled-six boundary intersections; independent exhaustive sixth-lattice scan in Node covers 13 capacities × 17 delivery thresholds × 2 objective senses = 442 settings. Four new Node tests pass, and the complete available model/data/search suite has 84 passing tests.
- Python independent interval scan, exact Fraction results, source identity and SciPy 1.17.0 HiGHS LP/MILP oracle comparisons for all 442 settings and both model classes (884 solver comparisons); three new Python tests pass.
- Default max LP 35/3, integer 11, candidate 10; raw candidate gap 5/3, integrality gap 2/3. Selecting 11 closes the integer-tightened gap. Default min LP 7, integer 9, candidate 10. Both senses, LP-only feasibility, empty relaxation and zero denominator reviewed.
- Local Jekyll/Ruby and Chrome binary unavailable; full rendered browser, build, accessibility and deployment evidence must come from the existing GitHub workflows and production check. Accessibility flags remain false pending evidence. Dedicated AT-001 screen-reader compatibility remains unexecuted.

## Release gates

See completed release evidence and direct production inspection below. The new teaching artifacts are original synthetic material, not empirical operational validation, field measurements or external peer review.

## Candidate iteration

First candidate 2d357260b1d1d3bf250b7a623716d2777e605fdf: Optimization workflow 51784167467 passed local model, Python, Jekyll, generated catalog, asset and all older behavior gates; OPT-010 no-JS assertion targeted the fieldset rather than its disabled inputs, and accessibility audit caught Kramdown interpreting asterisks, vertical bars and aligned breaks in TeX. Corrected notation to MathJax-safe separate equations and explicit absolute-value delimiters; added rendered-text regression and corrected disabled-control checks. Re-running complete candidate gates before promotion.

## Corrected candidate gates — passed

Source e610501e43af9a8aeaae3cb0cb3756586a88db39: [Optimization Lab validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784739999) and [Verify Jekyll build](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784740024) succeeded. 88 Node checks (84 model/data/search and 4 generated catalog tests), ten Python examples and 31 independent Python regression tests; 13 browser behavior suites; 75 axe-tagged accessibility/reflow audits across 25 public routes at 1280/375/320px with no violations, overflow or raw TeX. Site-wide strict check: 126 HTML pages and 5,628 local link/asset references. The reviewed accessibility flag is enabled in the promotion commit; teaching content and interactive source remain exactly as tested. Main workflows, Pages and direct live verification were then completed as recorded below. AT-001 remains unexecuted.

## Final production release

- 88 Node checks: 84 model/data/search plus four generated-catalog checks; ten examples run; 31 Python regressions including 442 settings against exact independent oracles and 884 HiGHS LP/MILP comparisons.
- 13 browser behavior suites and 75 axe-tagged accessibility/reflow audits for 25 routes at 1280/375/320px; strict site check 126 HTML pages and 5,628 local link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784739999), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784740024), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212152), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212056), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785211174).
- Direct production inspection: published OPT-010 and standalone explorer loaded; canonical and indexable lesson; 51 math passages and zero renderer errors on the initial lesson view. Verified live max raw/tightened certificate, min bound reversal, LP-only and both-infeasible states, zero-denominator relative state, reset, review footer, desktop layout, homepage latest link and search OPT010 lesson/activity. Built-site Python source identity verified by CI. No manual dedicated screen-reader compatibility claim; AT-001 remains unexecuted.

- Main simulated mobile Lighthouse OPT-010: performance 96, accessibility 100, SEO 100, LCP 2.0 s, CLS 0, TBT 170 ms. These are lab measurements, not field performance. The report exists in the main browser-audit artifact; the closeout updates the summary reporter to include OPT-010 and was tested against those actual reports.

This is a synthetic educational model and verified software release, not operational or empirical validation. The next milestone is OPT-011 Branch-and-Bound.
