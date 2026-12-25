# OPT-011 / LAB-D instructional design

**Owner-directed scope, December 25, 2026:** complete and publish Branch-and-Bound. Retain the established lesson template, exact synthetic family from OPT-010, independent verification, site navigation and release gates.

## Alignment

| Outcome | Interactive action | Assessment evidence |
| --- | --- | --- |
| Explain a complete split | Visit fractional root and inspect left/right restrictions | Check 1: disjoint integer partition |
| Distinguish node and global bounds | Toggle max/min; inspect inherited and solved bounds | Checks 2, 3 and 5 |
| Update the best feasible solution | Step into an integral node | Check 6 |
| Explain all fathoming reasons | Compare default, min, LP-only, empty root, integral root | Checks 2–4, 6 |
| Certify termination and explain ordering | Compare DFS child order; inspect open nodes | Check 7 |

Default max B=7, D=3.5: raw root value 35/3, branch x ≤ 2 and x ≥ 3. Right-first node 3 produces (3,1), objective 11. Node 2 yields fractional (2,2.5), bound 11, prune by equality. Default min visits nine nodes, optimum 9. LP-only B=7, D=4.5; empty B=7, D=5; integral root B=6, D=4; zero B=D=0. Use node IDs assigned left to right, first fractional x then y, lexicographic LP tie handling, DFS and optional safe integer-objective bound tightening. No enumeration inside the engine; exact independent integer and LP checks remain test-only. Open-node bounds inherited until solved; global bound uses frontier plus feasible score, with explicit missing bounds and terminal status.

Browser exact vertex oracle; independent Python column endpoint search; exhaustive lattice and integer references and SciPy HiGHS node LP and integer cross-check. Validate both senses, every input, both traversal orders, tightening, partition correctness, admissible pruning, incumbent feasibility and final certificate. Keyboard, no-JS static trace, readable nested node cards, scrollable labeled ledger, MathJax and responsive review. Mark accessibility reviewed only after candidate browser gates. AT-001 remains outstanding.
