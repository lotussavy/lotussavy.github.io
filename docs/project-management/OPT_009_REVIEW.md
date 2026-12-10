# OPT-009 Release Review — Enumeration, Search, and Complexity

**Review date:** December 10, 2026 (America/Chicago). **Disposition: PASS within the documented review scope.** OPT-009 and the Enumeration Explorer are published and verified live. M5 remains accepted; M6 is in progress, with one of six algorithm lessons released and LAB-D still planned.

**Released teaching source:** 333a19d6efa23dfb37e123dd0deb69cf36b587ce, branch opt009-enumeration-search-complexity-2026-12-10, promoted only after both final candidate workflows passed. Subsequent documentation-only closeout preserves the tested teaching code.

## Authorized package

The owner requested “Complete OPT-009 now and make it live.” ADR-041 authorizes full implementation and publication beyond the prior design-only handoff.

- [Complete lesson](https://lotussavy.github.io/optimization/learn/algorithms/enumeration-search-and-complexity/): eleven sections, five aligned objectives/questions, original model, complete finite certificate, counting rules and explicit complexity assumptions.
- [Enumeration Explorer](https://lotussavy.github.io/optimization/labs/enumeration/): reusable/standalone exact count panel and project search, step/batch/play/pause/complete/restart/reset, input invalidation, honest states, full ties, numerical trace, chart/text alternatives and static worked result.
- [Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt009_example.py): Python 3.10+, standard library, independent Cartesian-product generation; displayed/downloaded source identical.
- Five glossary terms and discovery connect nine lessons, nine activities, 48 terms and 66 local catalog entries across 23 public routes. Homepage Level 3, beginner guide and OPT-008 next link work.

Prior releases remain accepted. OPT-010 has not been started.

## Content and mathematical review

The original binary project model selects each of the first n=1–8 distinct projects once, with integer effort capacity B=0–44 and optional nonempty selection. Effort/benefit pairs A–H are (2,3), (3,4), (4,5), (5,8), (6,9), (7,10), (8,11), (9,12). Objective and constraints have distinct consistent units; coefficients are synthetic, additive and deterministic.

Default n=4/B=7 has sixteen candidates and nine feasible assignments. After eight ascending checks, five feasible candidates have been found and the best-known value is 9. After ten, benefit 11 has been found but six candidates remain unchecked; status stays incomplete. Complete coverage certifies the unique optimizer 1001 (A,D), effort 7 and benefit 11. Capacity 6 has both 0001 (D) and 1010 (A,C) optimal at 8. Capacity 0 permits an optimal empty choice if allowed, or is infeasible under the nonempty requirement. No feasible discovery in a partial record leaves the value undefined, rather than inventing a zero incumbent or an infeasibility certificate.

Binary rank generation covers the whole candidate space once; reversed order changes discoveries but preserves the final set/value/ties. Candidate, feasible and visited sets are distinguished. No unvisited solution or global optimum metadata is disclosed as a computed partial result. All incumbent ties are retained; full coverage with exact rule/objective checks supplies the finite certificate. All earlier regression assertions and thresholds remain enabled.

The independent counting panel supports n=0–60 and m=2–10. Exact BigInt counts 2^n, m^n and n! include one empty assignment/order at zero and explicit n+1 multipliers. Unrestricted permutations are not conflated with subsets or symmetry-reduced tours. The project search never enumerates the large counting spaces.

For the generalized direct evaluation loop, n coordinate inspections per candidate give n×2^n work and Theta(n×2^n) growth under unit-cost arithmetic. The interface reports coordinate inspections, not complete operation counts or seconds. Timer pacing, UI rendering, general integer bit costs and alternative algorithms are distinguished. Big-O is an asymptotic upper bound, not exact equality, a measured runtime or a universal exponential lower bound. Lazy generation, teaching trace storage and tie-storage costs are explained without claiming that every exact method must enumerate the space.

Primary NIST DADS exhaustive-search/big-O entries and official Python itertools documentation were opened December 10. Definitions are paraphrased; all numerical examples, proofs and graphics are original. See OPT_009_INSTRUCTIONAL_DESIGN.md for alignment.

## Executed acceptance

- 84 Node checks pass: 80 model/data/search and four generated catalog/metadata tests. New coverage includes 549 count settings, 720 full project models in both orders against independent capacity DP, and 8,288 independently checked prefix records.
- Nine Python examples execute; 28 regressions pass, including 720 new HiGHS comparisons, complete DP ties and displayed/downloaded source identity.
- Twelve behavior suites and 69 accessibility/reflow audits pass on 23 routes at 1280/375/320px. Strict build checks 124 HTML pages and 5,503 local references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125820), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125793), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061459), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061602), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061402).
- Direct production controls, prefixes, exact completion, ties, infeasibility, navigation and 46 mathematical passages with assistive-MathML alternatives verified, with zero renderer errors. All 23 public routes return HTTP200; 30 JS/Python files match source; deployed catalog/metadata tests pass.
- Main simulated mobile Lighthouse: performance 85, accessibility 100, SEO 100, LCP 3.4 s, CLS 0, TBT 270 ms. These are lab measurements, not field performance. AT-001 remains unexecuted.

The first candidate caught an immediate assertion before the asynchronous media-query change event was delivered. The test now waits for the observable preference/control response and still requires disabled automatic playback; no assertion was removed. Explicit TeX brace commands preserve set notation through Markdown. Review flags were set after the corrected complete Optimization run passed; the final candidate and main reran the full gates.

The independent JavaScript oracle uses capacity-state dynamic programming and separately generated Cartesian prefixes. Python uses Cartesian-product generation and separate exact capacity DP; 720 typed binary HiGHS formulations verify objective values, feasibility and infeasibility. The OPT-009 solver harness uses explicit binary bounds/integrality and zero relative MIP gap; no solver workaround is needed. Prior OPT-007 numerical settings remain unchanged and documented in its report. The public download has no solver dependency.

## Release evidence

| Stage | Result | Evidence |
|---|---|---|
| Final candidate Optimization | Success | [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125820) |
| Final candidate site-wide | Success | [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125793) |
| Main Optimization | Success | [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061459) |
| Main site-wide | Success | [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061602) |
| Pages | Success | [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061402) |
| Public controls, metadata, catalog and source delivery | Verified | Direct checks above |

## Performance and review limits

Lighthouse 12.8.2 simulated mobile baselines against local CI builds:

| Run | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| Final candidate | 80 | 100 | 100 | 3.5 s | 0 | 410 ms |
| Main | 85 | 100 | 100 | 3.4 s | 0 | 270 ms |

These variable lab measurements do not establish field-user Core Web Vitals or INP. No run-to-run speedup or attainment of an aspirational field LCP target is claimed. Review includes native keyboard controls, labels, numerical/math alternatives, contrast, reduced motion and automated WCAG-tagged axe checks. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001 under ADR-029. Assisted/automated review does not claim full WCAG conformance, independent external human peer review, measured learning outcomes or empirical operational validation.

## Handoff

OPT-009 is Done within the recorded scope. M5 and prior releases remain accepted. M6 continues with **OPT-010: LP Relaxations and Bounds** when requested; that lesson is not started. M6 completion also requires OPT-011–014 and LAB-D; this release does not close that milestone.
