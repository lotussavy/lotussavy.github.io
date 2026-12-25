# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Current checkpoint:** OPT-014 Optimality Gap and Solver Logs and reusable/standalone Annotated Solver Log Explorer are published and verified live. Foundation MVP, M5/Level 2 and M6/Level 3 are accepted; all six algorithm chapters and LAB-D are released.

**Published teaching source:** de2650355687f137db7598e77ed27a4b455e7908, promoted from tested candidate 4cb96ed2c8d13ccd3cd74a4ef383d367e569d4f6, branch opt014-solver-logs-20261225. The promotion enabled reviewed accessibility metadata after candidate checks; main workflows, Pages and live checks verified.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md |
| OPT-010 / lesson, LP Relaxation Explorer and Python | Done | OPT_010_REVIEW.md |
| OPT-011 / lesson, LAB-D and Python | Done | OPT_011_REVIEW.md |
| OPT-012 / lesson, Branch-and-Cut Explorer and Python | Done | OPT_012_REVIEW.md |
| OPT-013 / lesson, Heuristic vs Exact Explorer and Python | Done | OPT_013_REVIEW.md |
| OPT-014 / lesson, Annotated Solver Log Explorer and Python | Done | OPT_014_REVIEW.md; generated trace, exact/gap/limit certificates |
| M6 / algorithms expansion | Done | OPT-009–014 and LAB-D released, independent proof and full regression gates |
| M7 / routing expansion | Ready; not started | OPT-015–020 and LAB-E–G |
| OPT-015 / Graphs and Shortest Paths | Ready; not started | Next owner-directed instructional design |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-014: Optimality Gap and Solver Logs](https://lotussavy.github.io/optimization/learn/algorithms/optimality-gap-and-solver-logs/)
- [Annotated Solver Log Explorer](https://lotussavy.github.io/optimization/labs/solver-logs/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt014_example.py)
- Homepage, start guide and OPT-013 next link connect fourteen lessons and fourteen activities; 74 glossary terms and 102 catalog entries. All 33 public routes are canonical/indexable/on the sitemap in generated checks; previews remain excluded.

## Evidence

- 107 Node checks (103 model/data/search and four generated catalog), fourteen teaching examples, 43 Python regression tests. New model: 1,488 preset configurations, 21,760 trace rows, 160,704 termination combinations and 200 generated-instance exhaustive references; all cross-language traces matched, 186 independent HiGHS LP and 186 MILP solves. Feasible plan, objective transforms, interval monotonicity, exact proof, zero/missing/negative gaps and stop precedence verified.
- 17 browser behavior suites and 99 axe-tagged accessibility/reflow audits for 33 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 134 HTML pages and 6,225 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691901), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51825691889), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312197), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826312242), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51826310964).
- Direct production inspection: Both public pages canonical and indexable; chapter 29 MathJax containers, zero math errors, no overflow or site-script console errors (unrelated browser extension messages excluded). On chapter: default 19/22 (15.79%), exact 22/22 after nine nodes, node-limit 4 with feasible 19/bound 22 and 20% target at row zero; cold run missing incumbent and gap (not infeasibility); opposite signs max −1/2 and min 1/−2 with 300%; bound-only scenario certified 15 after 11 nodes. Standalone: zero incumbent/positive bound yields infinite relative gap; zero benefits certified 0; default exact screenshot inspected. Public homepage marks Level 3 complete and 14 lessons/14 activities; live search loaded 102 entries and found OPT-014.
- Main simulated mobile Lighthouse (lab, not field measurements): Performance 85, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 260 ms; corrected candidate performance 82.
- No external peer review, operational-data validation, commercial solver execution, general runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

## Next exact action

When the owner starts Level 4, design **OPT-015: Graphs and Shortest Paths**. Explain vertices, directed/undirected weighted edges, adjacency, path length, connectivity, unreachable vertices and the difference between paths and tours. Design a deterministic interactive path finder with nonnegative weights and a verified shortest-path algorithm; identify assumptions and limitations before implementation. Retain all earlier release gates and AT-001. OPT-015 is not started; no background work is implied.
