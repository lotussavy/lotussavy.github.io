# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Current checkpoint:** OPT-010 LP Relaxations and Bounds and reusable/standalone LP Relaxation Explorer are published and verified live. Foundation MVP and M5/Level 2 remain accepted; M6/Algorithms is in progress with two of six lessons released and LAB-D planned.

**Published teaching source:** 2fdfcaa9e289f77962a638f1109d341615529789, promoted from tested candidate e610501e43af9a8aeaae3cb0cb3756586a88db39, branch opt010-lp-relaxations-bounds-2026-12-25. The promotion changed only review metadata and review documentation after candidate checks; main workflows, Pages and live checks verified.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md |
| OPT-010 / lesson, LP Relaxation Explorer and Python | Done | OPT_010_REVIEW.md; six assessments, independent LP/IP oracles |
| M6 / algorithms expansion | In progress | OPT-009–010 released; OPT-011–014 and LAB-D remain |
| OPT-011 / Branch-and-Bound | Ready; not started | Next owner-directed instructional design; verified node/branch/pruning trace |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-010: LP Relaxations and Bounds](https://lotussavy.github.io/optimization/learn/algorithms/lp-relaxations-and-bounds/)
- [LP Relaxation Explorer](https://lotussavy.github.io/optimization/labs/relaxation/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt010_example.py)
- Homepage, start guide and OPT-009 next link connect ten lessons and ten activities; 50 glossary terms and 70 catalog entries. All 25 public routes are canonical/indexable/on the sitemap in generated checks; previews remain excluded.

## Evidence

- 88 Node checks: 84 model/data/search plus four generated-catalog checks; ten examples run; 31 Python regressions including 442 settings against exact independent oracles and 884 HiGHS LP/MILP comparisons.
- 13 browser behavior suites and 75 axe-tagged accessibility/reflow audits for 25 routes at 1280/375/320px; strict site check 126 HTML pages and 5,628 local link/asset references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784739999), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51784740024), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212152), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785212056), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/51785211174).
- Direct production inspection: published OPT-010 and standalone explorer loaded; canonical and indexable lesson; 51 math passages and zero renderer errors on the initial lesson view. Verified live max raw/tightened certificate, min bound reversal, LP-only and both-infeasible states, zero-denominator relative state, reset, review footer, desktop layout, homepage latest link and search OPT010 lesson/activity. Built-site Python source identity verified by CI. No manual dedicated screen-reader compatibility claim; AT-001 remains unexecuted.

- Main simulated mobile Lighthouse OPT-010: performance 96, accessibility 100, SEO 100, LCP 2.0 s, CLS 0, TBT 170 ms. These are lab measurements, not field performance. The report exists in the main browser-audit artifact; the closeout updates the summary reporter to include OPT-010 and was tested against those actual reports.

## Next exact action

When the owner starts the next lesson, design **OPT-011: Branch-and-Bound**. Connect the relaxation bound and feasible candidate concepts to explicit branching, node bounds for either sense, incumbent updates, rigorous pruning/status and a reproducible small tree. Verify tree traces independently and retain all earlier release gates. LAB-D remains planned. OPT-011 is not started; no background work is implied.
