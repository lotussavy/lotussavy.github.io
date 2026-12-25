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
