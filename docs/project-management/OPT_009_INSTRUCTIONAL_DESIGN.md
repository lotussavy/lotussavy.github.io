# OPT-009 Instructional Design — Enumeration, Search, and Complexity

**Date:** December 10, 2026 (America/Chicago). **Scope:** owner-authorized complete lesson and live release. M5 remains accepted; this starts M6 without claiming the algorithms track is complete. OPT-010 is not started.

| Learner objective | Instruction / experiment | Assessment |
|---|---|---|
| Count candidate assignments before constraints | Exact BigInt counts 2^n, m^n and n!; n=0 and n+1 growth | Question 1 |
| Separate candidate space, feasible set and evaluated prefix | Binary project model, capacity and optional nonempty rule, visited ledger | Question 2 |
| Explain best-known versus certified optimal/infeasible | Step, play/pause, complete and restart; no premature certificate or fabricated zero incumbent | Question 3 |
| Explain search-order effects and preserve all ties | Ascending/reverse binary order; capacity 6 tie; capacity 0 infeasibility | Question 4 |
| Interpret complexity under an explicit work model | n coordinate checks per candidate, Theta(n 2^n) direct loop, hypothetical counts versus measured time | Question 5 |

## Original model and exact fixtures

Choose each of n=1–8 distinct projects at most once. Items A–H have (effort units, benefit points): (2,3), (3,4), (4,5), (5,8), (6,9), (7,10), (8,11), (9,12). Only the first n are active. Capacity B is integer 0–44. Maximize sum(v_i x_i), subject to sum(w_i x_i) <= B, x_i binary, with optional sum(x_i)>=1. All data are synthetic, additive and deterministic.

Default n=4/B=7 permits nine of sixteen assignments. The sole optimizer is 1001 (A,D), effort 7, benefit 11. Ascending prefix of eight checks has incumbent 0110 (B,C), value 9; completing changes it to 11. Reverse order first checks 1111 and finds no feasible incumbent. At B=6 the complete tied optimizers are 0001 (D) and 1010 (A,C), both value 8. At B=0 the empty choice is optimal if allowed; requiring at least one project makes the complete model infeasible. An incomplete run with no feasible discovery never declares infeasibility.

Each integer rank from 0 to 2^n−1 maps bijectively to one n-bit assignment; reverse order traverses the same space. A checked prefix contains no unseen solution or global optimum metadata. Complete coverage plus exact integer rule/objective evaluation certifies this finite model. All incumbent ties are retained; at completion these are all global optimizers. Search input/order changes invalidate the record and stop playback. Count-panel changes are independent and clearly labeled.

The count panel uses n=0–60, m=2–10, exact integer arithmetic and no enumeration at large sizes. It reports 2^n, m^n and n!, their n+1 multipliers, and an exact comparison table. There is one empty assignment/order at n=0. Permutations mean unrestricted orderings of distinct objects, not a tour count after symmetry reductions.

## Implementation and review plan

Shared lesson layout, reusable include, standalone Enumeration Explorer, scoped ol-en CSS, pure UMD engine and DOM controller. Native controls, text/table/chart agreement, named focusable horizontal scrollers, 44px actions, visible focus, atomic status, default worked result and disabled no-JavaScript controls. No autoplay; reduced-motion preference disables automatic play while keeping step/complete available. Leaving the page pauses playback.

Independent expected results precede UI implementation. Node uses Cartesian-product and capacity-DP oracles against the bit-rank engine, full ties, prefixes, coverage, reversed order, growth, invalid inputs and immutable results. Python uses itertools.product; tests independently use exact capacity dynamic programming and HiGHS. Displayed/downloaded source identity is required. Retain all earlier gates and add OPT-009 behavior, metadata, search, cross-page path, mobile accessibility, strict build/link and simulated mobile Lighthouse coverage. Review flags stay false until executed evidence exists. Candidate workflows must pass before main promotion; main workflows, Pages and direct public checks precede Done.

## Sources and scope

Opened December 10: NIST DADS entries for exhaustive search and big-O notation, and official Python itertools documentation. Numerical data, derivations and interfaces are original. Direct recomputation of both sums for all assignments takes Theta(n 2^n) elementary coordinate operations under fixed-size integer arithmetic; Big-O is an asymptotic upper bound, not equality or seconds. General bit costs and alternative algorithms can change the analysis. Full trace storage is an educational interface choice, not a requirement for exhaustive search. No universal exponential lower bound, P-versus-NP conclusion, measured speedup, field performance, empirical application validity or external peer review is claimed. AT-001 remains unexecuted under ADR-029.
