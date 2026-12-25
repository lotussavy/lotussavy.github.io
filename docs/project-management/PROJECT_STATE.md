# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Current checkpoint:** OPT-013 Heuristics vs Exact Methods and reusable/standalone Heuristic vs Exact Explorer are published and verified live. Foundation MVP and M5/Level 2 remain accepted; M6/Algorithms is in progress with five of six lessons released and LAB-D accepted.

**Published teaching source:** 89eb1986987b57f54d35450584284f47ad263f11, promoted from tested candidate e4fcea9b5f615e61d560251aa710c8e0ed84f704, branch opt013-heuristics-exact-ci-retry-20261225. The promotion enabled reviewed accessibility metadata after candidate checks; main workflows, Pages and live checks verified.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md |
| OPT-010 / lesson, LP Relaxation Explorer and Python | Done | OPT_010_REVIEW.md |
| OPT-011 / lesson, LAB-D and Python | Done | OPT_011_REVIEW.md |
| OPT-012 / lesson, Branch-and-Cut Explorer and Python | Done | OPT_012_REVIEW.md |
| OPT-013 / lesson, Heuristic vs Exact Explorer and Python | Done | OPT_013_REVIEW.md; greedy, local improvement, exact prefixes, bound and proof |
| M6 / algorithms expansion | In progress | OPT-009–013 and LAB-D released; OPT-014 remains |
| OPT-014 / Optimality Gap and Solver Logs | Ready; not started | Next owner-directed instructional design; distinguish incumbent, global bound, gap and solver status |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-013: Heuristics vs Exact Methods](https://lotussavy.github.io/optimization/learn/algorithms/heuristics-versus-exact-methods/)
- [Heuristic vs Exact Explorer](https://lotussavy.github.io/optimization/labs/heuristics/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt013_example.py)
- Homepage, start guide and OPT-012 next link connect thirteen lessons and thirteen activities; 69 glossary terms and 95 catalog entries. All 31 public routes are canonical/indexable/on the sitemap in generated checks; previews remain excluded.

## Evidence

- 102 Node checks (98 model/data/search and four generated catalog), thirteen teaching examples, 40 Python regression tests. New comparison engine checked over 13,020 preset/budget configurations, 340,380 subset checks, 548 local sweeps and 6,574 certified search prefixes plus 160 generated-instance DP cross-checks. Independent Python reproduces all 13,020 traces, combinations and HiGHS independently verify 155 LPs and 155 MILPs. Exact and heuristic feasibility, bound equality, local optimality, deterministic ties, zero objective and warm starts are tested.
- 16 browser behavior suites and 93 axe-tagged accessibility/reflow audits for 31 routes at 1280/375/320px; populated explorer tested at all three widths on both routes. Strict site check: 132 HTML pages and 6,074 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567065), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51822567012), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178773), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823178859), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51823177794).
- Direct production inspection: Both public routes canonical and indexable; chapter 37 MathJax containers, no math errors, overflow or site-script console errors. Default greedy trap 19, no improving feasible one-add/swap, bound 22, search achieves 22 with 8/64 inspected and loss 3. Local swap 23 to 25, certified by equality at 0/64 with warm start. Coincidental optimum 15 unproven with bound 23 at 0/64, then certified 15 after 64/64. Standalone zero benefit certified 0. Homepage and OPT-013 live search results verified (95-entry catalog).
- Main mobile Lighthouse (simulated lab, not field performance): Performance 78, accessibility 100, SEO 100, LCP 3.7 s, CLS 0, TBT 400 ms; retry candidate performance 90, reflecting lab-run variability.
- No external peer review, operational-data validation, general approximation factor, runtime guarantee or dedicated screen-reader compatibility claim; AT-001 remains open.

## Next exact action

When the owner starts the next lesson, design **OPT-014: Optimality Gap and Solver Logs**. Show valid incumbent/bound and absolute/relative gap semantics in each objective sense, termination statuses and defensible time/budget-limited certificates. Use a clearly labeled original synthetic log or reproducible actual solver output without conflating the two. Retain all earlier release gates. OPT-014 is not started; no background work is implied.
