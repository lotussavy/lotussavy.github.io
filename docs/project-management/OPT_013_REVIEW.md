# OPT-013 / Heuristics vs Exact Methods review record

December 25, 2026 — candidate implementation.

- Eleven-section lesson, seven assessments, embedded and standalone explorer, exact downloadable standard-library Python.
- Five new Node tests pass. 13,020 preset/budget configurations, 340,380 subset events, 548 local sweeps, 6,574 certified search prefixes, 160 distinct generated-instance checks, independent DP and subset references. Every heuristic and seeded search incumbent is feasible, every prefix bound covers the exact optimum, local neighborhoods enumerated independently, all complete searches obtain the optimum, with deterministic tie selection.
- Three Python tests pass, comparing all 13,020 JS/Python prefix traces field by field. Independent combinations + SciPy HiGHS check 155 LPs and 155 MILPs. Default greedy trap 19 vs 22; local add/swap improvement 23 to 25; coincidental optimum 15 with loose upper bound 23. The certificate is separate from the heuristic; both objective loss and bound gap are explicitly distinguished; zero objective needs no relative division. 
- Candidate accessibility metadata remains false until complete browser/site-wide verification. Dedicated screen-reader compatibility testing AT-001 remains outstanding. Synthetic single-capacity teaching model, not externally peer-reviewed, a general-purpose solver or industrial runtime benchmark.

## Candidate iteration

Initial candidate 49e0216a935f11ff2ae555384e105c187b284ef6 passed the model, Python, catalog, strict site build and full learner journey; the new browser suite reached its final no-JavaScript assertion after both interactive routes, populated accessibility at all widths, math and source-identity checks passed. Playwright's isDisabled() on the fieldset itself returned false (not a form control); the no-JavaScript test now checks disabled attributes on both fieldsets and the actual disabled state of every select, input and button, plus the static fallback. No teaching source or computational change was needed. The 93 route accessibility/reflow audits also passed on the original candidate.

The corrected candidate's Optimization workflow 51822061800 stalled at repository checkout before executing tests. A retry branch was created at identical source; because the path-filtered workflow did not start for a ref-only push, the fallback test was extended to both released routes there. The teaching assets remain identical; the retry verifies both no-JavaScript surfaces.

Retry candidate e4fcea9b5f615e61d560251aa710c8e0ed84f704: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567065) and [site-wide verification](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567012) both completed successfully. The accessibility review flags are enabled only after both gates succeed. Main and Pages verification follows; AT-001 remains outstanding.

## Final production release

Teaching source 89eb1986987b57f54d35450584284f47ad263f11; tested candidate e4fcea9b5f615e61d560251aa710c8e0ed84f704.

- 102 Node checks (98 model/data/search and four generated catalog), thirteen teaching examples, 40 Python regression tests. New comparison engine checked over 13,020 preset/budget configurations, 340,380 subset checks, 548 local sweeps and 6,574 certified search prefixes plus 160 generated-instance DP cross-checks. Independent Python reproduces all 13,020 traces, combinations and HiGHS independently verify 155 LPs and 155 MILPs. Exact and heuristic feasibility, bound equality, local optimality, deterministic ties, zero objective and warm starts are tested.
- 16 browser behavior suites and 93 axe-tagged accessibility/reflow audits for 31 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 132 HTML pages and 6,074 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567065), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567012), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178773), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178859), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823177794).
- Direct production inspection: Both public routes canonical and indexable; chapter 37 MathJax containers, no math errors, overflow or site-script console errors. Default greedy trap 19, no improving feasible one-add/swap, bound 22, search achieves 22 with 8/64 inspected and loss 3. Local swap 23 to 25, certified by equality at 0/64 with warm start. Coincidental optimum 15 unproven with bound 23 at 0/64, then certified 15 after 64/64. Standalone zero benefit certified 0. Homepage and OPT-013 live search results verified (95-entry catalog).
- Main mobile Lighthouse (simulated lab, not field performance): Performance 78, accessibility 100, SEO 100, LCP 3.7 s, CLS 0, TBT 400 ms; retry candidate performance 90, reflecting lab-run variability.
- No external peer review, operational-data validation, general approximation factor, runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

OPT-013 done; M5 and LAB-D remain accepted and M6 continues. Next OPT-014 Optimality Gap and Solver Logs instructional design, not started. Earlier entries remain historical evidence.
