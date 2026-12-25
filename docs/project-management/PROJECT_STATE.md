# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Current checkpoint:** OPT-012 Branch-and-Cut and reusable/standalone Branch-and-Cut Explorer are published and verified live. Foundation MVP and M5/Level 2 remain accepted; M6/Algorithms is in progress with four of six lessons released and LAB-D accepted.

**Published teaching source:** a0bfea115c0ed227ec10b75601cb38205003a9ba, promoted from tested candidate 9dd755c1c54e25058069d656fb4d536b907b2e08, branch opt012-branch-and-cut-20261225. The promotion enabled reviewed accessibility metadata after candidate checks; main workflows, Pages and live checks verified.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md |
| OPT-010 / lesson, LP Relaxation Explorer and Python | Done | OPT_010_REVIEW.md |
| OPT-011 / lesson, LAB-D and Python | Done | OPT_011_REVIEW.md |
| OPT-012 / lesson, Branch-and-Cut Explorer and Python | Done | OPT_012_REVIEW.md; global/local cut proofs, exact traces and independent oracles |
| M6 / algorithms expansion | In progress | OPT-009–012 and LAB-D released; OPT-013–014 remain |
| OPT-013 / Heuristics vs Exact Methods | Ready; not started | Next owner-directed instructional design; distinguish feasible heuristic results from exact certificates |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-012: Branch-and-Cut](https://lotussavy.github.io/optimization/learn/algorithms/branch-and-cut/)
- [Branch-and-Cut Explorer](https://lotussavy.github.io/optimization/labs/branch-and-cut/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt012_example.py)
- Homepage, start guide and OPT-011 next link connect twelve lessons and twelve activities; 63 glossary terms and 87 catalog entries. All 29 public routes are canonical/indexable/on the sitemap in generated checks; previews remain excluded.

## Evidence

- 97 Node checks (93 model/data/search and 4 generated catalog), twelve teaching examples, 37 Python regression tests. The new exact cut/search engine was checked over 5,304 configurations and 10,084 events, including 732 violated cuts (208 local), integer point preservation and exact terminal results. Independent Python reproduces all traces; 1,698 HiGHS LPs and 442 MILPs independently cross-check the results.
- 15 browser behavior suites and 87 axe-tagged accessibility/reflow audits for 29 routes at 1280/375/320px. Strict site check: 130 HTML pages and 5,923 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993898), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51791993954), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622500), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792622443), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51792620585).
- Direct production inspection: Chapter and standalone route canonical and indexable; chapter 75 MathJax containers, no math errors or horizontal overflow. Root global cut 35/3 to 11, 3 to 3 integer points, terminal 11 (1 node, 2 LP solves); local cut 15/2 to 8, certified cost 9 (5 nodes, 7 LP solves, 2 cuts); LP-only case certified integer infeasible; standalone zero scenario certified optimum 0. Lab home links and OPT-012 search results (87-entry catalog) verified. No site-script console errors observed; unrelated browser extension logged errors.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 82, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

## Next exact action

When the owner starts the next lesson, design **OPT-013: Heuristics vs Exact Methods**. Contrast heuristic feasible solutions and exact optimality certificates on the same model, compare quality and effort and avoid unsupported runtime or guarantee claims. Verify independently. Retain all earlier release gates. OPT-013 is not started; no background work is implied.
