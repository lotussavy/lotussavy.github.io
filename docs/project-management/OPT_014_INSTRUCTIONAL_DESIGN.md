# OPT-014 instructional design

December 25, 2026 — owner-authorized final Level 3 chapter.

| Learning outcome | Interactive experiment | Evidence |
| --- | --- | --- |
| Distinguish feasible objective, node bound, global bound and objective direction | Compare max/min transformed objectives and annotated current-node events | Checks 1–2 |
| Compute absolute and relative uncertainty correctly | Shift benefit by −19, −20, −22; compare finite, infinite, zero and opposite-sign cases | Checks 3, 7 |
| Read search progression and proof | Compare warm-start plan improvement (19→22) with bound improvement (23→15) | Checks 5–6 |
| Distinguish resource limits, gap target, and exact proof | Select node limit and two tolerances; cold start has no recorded solution | Checks 4, 8 |
| Write defensible research results | Interpret Gurobi documentation; hypothetical schedule report with objective, status, achieved gap and limits | Reporting checklist |

Original synthetic 0–1 project selection: three six-item instances; positive integer resource needs, nonnegative integer benefits, fixed capacity 10. Empty selection feasible. Best-bound search chooses node with largest raw integer-tightened fractional knapsack bound, ties by creation order; branch in item order, include then exclude, discard overweight branches; feasible full assignments update best plan. Warm start uses greedy density; no exact reference used by solver. Global bound combines feasible score with frontier bounds; equality certifies before all nodes processed. Transform objective using sign and constant; proof invariant. Relative normalization by absolute feasible objective, zero equality=0, zero denominator with unequal bounds=infinity, missing feasible objective or bound unavailable. Stop exactly on equality first, then inclusive absolute/relative targets (either), then processed-node limit. Integer arithmetic compares basis points without display rounding. Explorer precomputes exact deterministic trace, replays only permitted prefix; root bound computed before node counts; no fake wall-clock measurements. Commercial status and gap conventions distinguished from teaching statuses; actual Gurobi MIP log and parameter/attribute/status documentation checked December 25. Real model validation remains essential.

Independent exhaustive enumeration, generated instances, rational Python vs JavaScript trace equivalence, and HiGHS LP/MILP checks cover proof, gap conventions and stop precedence. Browser and no-JS behavior, code identity, knowledge checks, canonical routes, search entries, all prior page accessibility/reflow, and site CI/Pages/live verification required. Dedicated screen-reader testing AT-001 remains open.
