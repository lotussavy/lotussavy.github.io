# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Current checkpoint:** OPT-006 Linear Programs and Geometry and reusable/standalone LAB-C are published and verified live. OPT-005 and the foundation MVP remain accepted. M5 continues with OPT-007–008 still planned.

**Published teaching source:** `298e64ceb92ed22f47cb79c97f50a20445ff8d16`, branch `opt006-linear-programs-geometry-2026-12-09`, promoted after both final candidate workflows passed. A documentation-only closeout records successful main/deployment/public checks without changing tested teaching code.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–010 / foundation MVP | Done | Earlier release reports; regressions retained |
| OPT-005 / Variables and Domains | Done | OPT_005_REVIEW.md |
| OPT-006 / lesson, LAB-C and Python | Done | OPT_006_REVIEW.md; five knowledge checks, independent certificates and live verification |
| BL-011 / LAB-C LP region explorer | Done | Reusable/standalone UI; 40,656 independent LP comparisons and 618 HiGHS cross-checks |
| M5 / modeling expansion | In Progress | OPT-005–006 and LAB-C complete; OPT-007–008 planned |
| OPT-007 / Integer and Mixed-Integer Models | Ready; not started | Next owner-directed instructional design |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | ADR-029 boundary retained |

## Live learning path

- [OPT-006: Linear Programs and Geometry](https://lotussavy.github.io/optimization/learn/modeling/linear-programs-and-geometry/)
- [LAB-C: Linear Programming Explorer](https://lotussavy.github.io/optimization/labs/linear-programming/)
- [Exact Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt006_example.py)
- Homepage Level 2, start guide and OPT-005's next link connect the release. The catalog has 46 entries: 34 terms, six lessons and six activities. All 17 public routes are canonical/indexable/on the sitemap; previews stay excluded.

## Mathematical and technical evidence

Default maximize 3x+2y over x+y≤8, 2x+y≤10 and 0≤x,y≤10 has unique optimizer (2,6), value 18, certified by summing the two resource bounds. Tight selected (3,4) scores only 17. Objective 2x+y has an entire optimal segment; a zero objective makes every feasible point optimal. Empty, line and singleton sets remain distinct. All controls represent a bounded continuous model, not a sampled grid or integer program.

- 60 Node checks pass: 56 model/data/search and four generated metadata/catalog checks. LP tests cover 40,656 independent models and all 49 default coefficient pairs; older exhaustive geometry/model gates remain enabled.
- Six Python examples execute; 16 regressions pass, including 618 SciPy 1.17.0/HiGHS comparisons and displayed/downloaded-source identity.
- Nine browser suites and 51 accessibility/reflow audits pass: 17 routes × 1280/375/320 px. Strict Jekyll build checks 118 HTML pages and 5,087 local link/asset references.
- Candidate [Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465913) and [site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452465887), main [Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948200) and [site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452948166), and [Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48452945787): success.
- Direct public review confirms lesson/activity controls, edge/zero/empty cases, keyboard/reset and 52 mathematical passages with 52 assistive-MathML alternatives and zero errors. All 17 public routes return HTTP 200; all 21 optimization JS/Python files match source; deployed metadata/catalog tests pass.
- Main mobile Lighthouse: 81/100 performance, 100/100 accessibility, 100/100 SEO; LCP 3.6 s, CLS 0, TBT 340 ms. This is a variable local simulated baseline, not field-user performance. The aspirational field LCP target remains unmeasured; AT-001 and independent external peer/learner studies remain unperformed.

## Next exact action

When the owner begins the next lesson, design **OPT-007: Integer and Mixed-Integer Models**. Define a small LP relaxation versus integer/mixed-integer comparison, explain integrality requirements and independently verify all feasible/optimal decisions. Preserve OPT-005/006 and the foundation regressions. OPT-007 is not started; no background work is implied.
