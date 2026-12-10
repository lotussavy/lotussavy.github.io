# Project State — Optimization Learning Lab

**Updated:** December 9, 2026 (America/Chicago).

**Active work:** Owner-authorized complete OPT-005 release, branch opt005-variables-domains-2026-12-09. Implementation and local mathematical/Python checks are complete; candidate build/browser/accessibility checks and publication remain pending. OPT_005_REVIEW.md records the exact current boundary. The foundation checkpoint below remains the latest released baseline until OPT-005 is verified live.

**Current checkpoint:** BL-010/full foundation MVP review is complete. M4 is accepted within the recorded review scope. OPT-001–004, four activities, the beginner guide, 30-term glossary, local search, concept relationships and editorial/corrections page are live. The release report reconciles the previously unfinished November handoff with successful release workflows and fresh production verification.

**Published website source:** `59e96934b7638097e32eeab6d9e020b869206226`, deployed November 17, 2026. **Verified closeout test checkpoint:** `ccb06d3d50e4a11dbd4829aae82eb098e26fa992` on `bl010-closeout-2026-12-09`. Its only code change waits for each lesson's download link before the existing assertions; published lesson content and computational models are unchanged. The subsequent documentation closeout records acceptance.

| Work item | State | Evidence / next action |
|---|---|---|
| BL-001–009 / foundation components | Done | Prior reviews retained; current model, Python and deployed metadata checks pass |
| BL-010 / full MVP review | Done | [Final acceptance report](MVP_REVIEW_REPORT.md); release workflows and direct live learner journey verified |
| M4 / foundation MVP launch | Complete in stated scope | Thirteen public routes, four activities, four source-identical Python downloads and editorial/reference paths |
| AT-001 / dedicated screen-reader compatibility | Ready; unexecuted | Preserve ADR-029; no universal compatibility or full WCAG claim |
| OPT-005 / Variables and Domains | Ready; not started | Next owner-directed milestone: instructional design for continuous, integer and binary domains |

## Live learning journey

[Homepage](https://lotussavy.github.io/optimization/) → [Start](https://lotussavy.github.io/optimization/start/) → OPT-001 → OPT-002 → OPT-003 → OPT-004 → [Search](https://lotussavy.github.io/optimization/search/) → [Glossary](https://lotussavy.github.io/optimization/concepts/) → [About/corrections](https://lotussavy.github.io/optimization/about/).

The start guide connects decision, domain, constraints, feasible set, objective and optimality evidence. Thirty glossary terms provide 90 related-term links. The search catalog contains 38 entries: four lessons, four activities and 30 terms. Query matching remains local; drafts/previews and later levels remain excluded. A separate concept-graph route is outside the accepted P0 requirement.

## Verification and release evidence

- Original published source: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192648807), [site-wide checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192648754) and [Pages deployment](https://github.com/lotussavy/lotussavy.github.io/actions/runs/44192649324) all succeeded.
- December closeout candidate: [Optimization validation](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197163) and [site-wide checks](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48436197195) succeeded before promotion. The full seven-suite browser acceptance and 39 accessibility/reflow audits remain enabled.
- Fresh December checks: 40 Node model/data/search tests plus four existing index/metadata tests against downloaded production HTML, search catalog and sitemap: 44 passed. All four Python examples execute; nine Python regression tests pass.
- All 13 public foundation routes returned HTTP 200. The 11 published optimization JavaScript files and four Python downloads are byte-identical to repository source. Preview/noindex and sitemap exclusions pass.
- Direct production browser review followed the entire lesson path and checked profit optimum/keyboard/reset, budget infeasibility, area/empty/line/singleton cases, global certificate/tied optima/infeasible candidates, incumbent lookup, glossary anchors and the correction template. OPT-004 renders 54 mathematical passages and 54 assistive-MathML alternatives without renderer errors.
- Mobile, no-JavaScript, reduced-motion and automated contrast/accessibility evidence comes from the recorded CI suites. Dedicated screen-reader compatibility and learner-outcome studies were not performed. See the report for exact scope, historical local checks and Lighthouse baselines.

## Next exact action

When the owner begins the next lesson, design **OPT-005: Variables and Domains**, the first lesson in M5/Level 2. Define the learning objectives and prerequisites, the continuous/integer/binary comparison, independent expected outcomes and knowledge checks before implementation. Keep existing foundation examples and review limits explicit. OPT-005 has not been drafted or published in this wrap-up; no background work is implied.
