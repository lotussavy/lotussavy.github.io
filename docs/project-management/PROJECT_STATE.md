# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Current checkpoint:** OPT-011 Branch-and-Bound and reusable/standalone LAB-D Branch-and-Bound Tree are published and verified live. Foundation MVP and M5/Level 2 remain accepted; M6/Algorithms is in progress with three of six lessons released and LAB-D accepted.

**Published teaching source:** 06e26506bad9654e811bfd29c072bb0183b4aa94, promoted from tested candidate a2404e4d4dbc9c86f8d200568fbb406d7471f9b4, branch opt011-branch-and-bound-20261225. The promotion enabled reviewed accessibility metadata after candidate checks; main workflows, Pages and live checks verified.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md |
| OPT-010 / lesson, LP Relaxation Explorer and Python | Done | OPT_010_REVIEW.md |
| OPT-011 / lesson, LAB-D and Python | Done | OPT_011_REVIEW.md; seven assessments, independent node/terminal oracles |
| M6 / algorithms expansion | In progress | OPT-009–011 and LAB-D released; OPT-012–014 remain |
| OPT-012 / Branch-and-Cut | Ready; not started | Next owner-directed instructional design; valid inequalities and tightened node bounds |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-011: Branch-and-Bound](https://lotussavy.github.io/optimization/learn/algorithms/branch-and-bound/)
- [LAB-D: Branch-and-Bound Tree](https://lotussavy.github.io/optimization/labs/branch-and-bound/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt011_example.py)
- Homepage, start guide and OPT-010 next link connect eleven lessons and eleven activities; 56 glossary terms and 78 catalog entries. All 27 public routes are canonical/indexable/on the sitemap in generated checks; previews remain excluded.

## Evidence

- 92 Node checks (88 model/data/search and 4 generated catalog), eleven teaching examples, 34 Python regression tests. The new exact tree was checked over 1,768 configurations and 3,964 processed nodes; the independent Python implementation was cross-checked using enumeration and HiGHS LP/MILP.
- 14 browser behavior suites and 81 axe-tagged accessibility/reflow audits for 27 routes at 1280/375/320px. Strict site check: 128 HTML pages and 5,773 link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422959), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788422997), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921283), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788921287), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51788919796).
- Direct production inspection: Lesson and standalone canonical/indexable routes loaded; 60 initially rendered math passages and zero renderer errors. Default root 35/3, incumbent 11, equality pruning and 3-node certificate; raw min lower bound to 9 with 9 nodes; LP-only and empty infeasibility, integral zero, integer-tightened bound 11, homepage latest link and live OPT011 search returned lesson and activity. Desktop layout inspected; code identity verified in CI.
- Main mobile Lighthouse (simulated lab, not field performance): Performance 83, accessibility 100, SEO 100, LCP 3.5 s, CLS 0, TBT 340 ms.
- No external peer review, operational-data validation, commercial solver speed claim or dedicated screen-reader compatibility claim; AT-001 remains open.

## Next exact action

When the owner starts the next lesson, design **OPT-012: Branch-and-Cut**. Demonstrate validity of cuts for integer feasible points, improved LP bounds, how a cut combines with the branch tree, and compare exact optima using independent oracles. Retain all earlier release gates. OPT-012 is not started; no background work is implied.
