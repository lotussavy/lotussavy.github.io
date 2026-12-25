# Project State — Optimization Learning Lab

**Updated:** December 25, 2026 (America/Chicago).

**Active candidate:** OPT-010 implemented and local mathematical/model tests passed; candidate validation is pending. Last verified production checkpoint is still OPT-009.

**Previous checkpoint:** OPT-009 Enumeration, Search, and Complexity and reusable/standalone Enumeration Explorer are published and verified live. The foundation MVP and M5/Level 2 remain accepted. M6/Algorithms is in progress, with one of six lessons released; LAB-D remains planned.

**Published teaching source:** 333a19d6efa23dfb37e123dd0deb69cf36b587ce, branch opt009-enumeration-search-complexity-2026-12-10. Final candidate/main workflows, Pages and direct production verification passed. Documentation-only closeout preserves the tested teaching code.

| Work item | State | Evidence / next action |
|---|---|---|
| Foundation MVP, OPT-005–008 and LAB-C / M5 | Done | Original release reports and retained regressions |
| OPT-009 / lesson, explorer and Python | Done | OPT_009_REVIEW.md; five assessments and independent exact checks |
| M6 / algorithms expansion | In progress | OPT-009 released; OPT-010–014 and LAB-D remain |
| OPT-010 / LP Relaxations and Bounds | Candidate | OPT_010_REVIEW.md; candidate CI, main release and live verification pending |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-009: Enumeration, Search, and Complexity](https://lotussavy.github.io/optimization/learn/algorithms/enumeration-search-and-complexity/)
- [Enumeration Explorer](https://lotussavy.github.io/optimization/labs/enumeration/)
- [Exact Python](https://lotussavy.github.io/assets/code/optimization/opt009_example.py)
- Homepage, start guide and OPT-008 next link connect nine lessons, nine activities, 48 terms and 66 entries. All 23 public routes are canonical/indexable/on the sitemap; previews remain excluded.

## Evidence

- 84 Node checks pass: 80 model/data/search and four generated catalog/metadata tests. New coverage includes 549 count settings, 720 full project models in both orders against independent capacity DP, and 8,288 independently checked prefix records.
- Nine Python examples execute; 28 regressions pass, including 720 new HiGHS comparisons, complete DP ties and displayed/downloaded source identity.
- Twelve behavior suites and 69 accessibility/reflow audits pass on 23 routes at 1280/375/320px. Strict build checks 124 HTML pages and 5,503 local references.
- Successful release gates: [Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125820), [Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48585125793), [Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061459), [Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061602), [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48586061402).
- Direct production controls, prefixes, exact completion, ties, infeasibility, navigation and 46 mathematical passages with assistive-MathML alternatives verified, with zero renderer errors. All 23 public routes return HTTP200; 30 JS/Python files match source; deployed catalog/metadata tests pass.
- Main simulated mobile Lighthouse: performance 85, accessibility 100, SEO 100, LCP 3.4 s, CLS 0, TBT 270 ms. These are lab measurements, not field performance. AT-001 remains unexecuted.

## Next exact action

Validate the OPT-010 candidate (all earlier regression gates, new browser tests and site-wide checks). Promote only after green candidate gates; check main workflows, Pages and live lesson/activity. Update review flags and release records using actual evidence. Subsequent milestone after OPT-010 is OPT-011 Branch-and-Bound.
