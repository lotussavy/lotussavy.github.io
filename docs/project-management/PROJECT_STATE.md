# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Current checkpoint:** OPT-005 Variables and Domains and the reusable/standalone Domain Explorer are published and verified live. This is the first completed lesson of M5/Level 2. The four-lesson foundation MVP remains accepted; OPT-006–008 and LAB-C are planned.

**Published source:** `e27bb088ee13366ed59031c313a3b0aa566f5c16`, branch `opt005-variables-domains-2026-12-09`, promoted after candidate checks. The subsequent documentation-only closeout records the successful main/deployment/public checks without changing the teaching code.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–010 / foundation MVP | Done | Earlier release reports and retained regressions |
| OPT-005 / design, lesson, Domain Explorer and Python | Done | [OPT_005_REVIEW.md](OPT_005_REVIEW.md); five knowledge checks, independent certificates and live verification |
| M5 / modeling expansion | In Progress | OPT-005 released; OPT-006–008 and LAB-C remain planned |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | Existing ADR-029 review boundary retained |
| OPT-006 / Linear Programs and Geometry | Ready; not started | Next owner-directed milestone: instructional design and independent 2D LP geometry/optimum specification |

## Live learning path

- [OPT-005: Variables and Domains](https://lotussavy.github.io/optimization/learn/modeling/variables-and-domains/)
- [Domain Explorer](https://lotussavy.github.io/optimization/labs/domains/)
- [Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt005_example.py)
- Homepage Level 2, beginner guide and OPT-004's next link lead to OPT-005. Four glossary terms now link to the modeling lesson.
- Local search contains 40 entries: 30 terms, five lessons and five activities. Public preview/noindex exclusions remain intact. OPT-005 links back to OPT-004 and marks OPT-006 planned without a dead forward link.

## Mathematical and technical evidence

The original runtime model uses S(x)=10x−2x² points, x in [0,6], and time limit U. Continuous, integer and binary rules are compared with the same objective/limit. At U=4, the certified answers are continuous x=2.5 / value 12.5, integer x=2 and 3 / value 12 and binary x=1 / value 8. Continuous proof uses a completed square; finite domains use enumeration. The graph does not establish optimality. Binary means a one-hour optional block; a longer block is explicitly encoded with a separate indicator.

- 52 Node checks pass: 48 model/data/search tests and four generated-index/metadata tests. The eight new model tests cover 13 limits and 975 domain/candidate/control combinations, independent certificates, off-grid values, nesting, rounding, ties, errors and immutability.
- Five Python examples execute; twelve Python regressions pass, including exact-rational verification and displayed/downloaded-code identity.
- Eight browser suites and 45 accessibility/reflow audits pass across 15 routes × 1280/375/320 px. Controls, reset/error recovery, keyboard, ties, limits, mathematics, static fallbacks and discovery retain previous coverage.
- Strict production build and same-site checks pass: 116 HTML pages and 4,949 link/asset references.
- Candidate [Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769861) and [site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48443769817), main [Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277397) and [site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444277681), and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48444276217): success.
- Direct production review confirmed the lesson and standalone activity, three domain cases, sub-hour infeasibility, keyboard/reset, search/links and 45 rendered mathematical passages with 45 assistive-MathML alternatives and zero renderer errors. Fifteen routes return HTTP 200; all 18 optimization JavaScript/Python files match source. Four metadata checks pass against the deployed pages/catalog/sitemap.
- OPT-005 mobile Lighthouse lab baseline: 93/100 performance, 100/100 accessibility, 100/100 SEO; LCP 2.0 s, CLS 0, TBT 270 ms. This is a simulated local-CI baseline, not field-user performance. Dedicated screen-reader compatibility, independent external peer review and learning-outcome studies remain unperformed.

## Next exact action

When the owner begins the next lesson, design **OPT-006: Linear Programs and Geometry**. Define a small two-variable linear model, a feasible-region visualization, independent corner/binding-constraint checks and an optimizer cross-check. Preserve the released domain lesson and foundation path. OPT-006 has not been started; no background work is implied.
