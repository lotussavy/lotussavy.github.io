# OPT-008 Release Review — Model Assumptions and Validation

**Review date:** December 9, 2026 (America/Chicago). **Disposition: PASS within the documented review scope.** OPT-008 and the Model Audit Lab are published and verified live. M5/Level 2 modeling expansion is complete.

**Released teaching source:** a693042230b24ce0ad634e659299f5164d6460c6, branch opt008-model-assumptions-validation-2026-12-09, promoted after both final candidate workflows passed. Subsequent documentation-only closeout records verification without changing teaching code.

## Authorized package

The owner requested “Work on OPT -008 and make it live.” ADR-040 superseded the prior design-only handoff and authorized complete implementation and publication.

- [Complete lesson](https://lotussavy.github.io/optimization/learn/modeling/model-assumptions-and-validation/): eleven sections, five aligned objectives/questions, definitions, original certificates, validation-evidence plan and failure modes.
- [Model Audit Lab](https://lotussavy.github.io/optimization/labs/model-audit/): reusable/standalone model/policy comparison, rule switches, unit checks, complete candidate ledger, graph/text alternatives, sensitivity rows, presets, restore/reset, error recovery and static fallback.
- [Exact Python reproduction](https://lotussavy.github.io/assets/code/optimization/opt008_example.py): Python 3.10+, standard library, Fraction interval/sign certificates; displayed/downloaded code identical.
- Homepage, start guide, OPT-007 next link and five new glossary terms connect eight lessons, eight activities, 43 terms and 59 local catalog entries.

Prior releases remain accepted. OPT-009 has not been started.

## Content and mathematical review

The original synthetic policy chooses integer kits n in [0,12], completed and sold in one period. Maximize (P−C)n subject to 0.5n≤T, n≤D and n≥R. Each kit takes 30 minutes; price and cost are dollars per kit; the objective is a dollar amount for the modeled period. All assumptions and control ranges are explicit.

Defaults T=3 hours, D=4, R=2, P=12, C=7 yield feasible counts 2, 3, 4 and unique optimum 4/profit 20. The independent certificate uses U=min(12,D,floor2T): choose U for positive margin, R for negative margin, every integer R–U for zero margin, or report infeasibility when R>U.

Omitting demand gives encoded optimum 6/profit 30, which fails the declared sales rule. Omitting minimum can preserve optimum 4 while admitting invalid counts 0, 1. With negative margin an omitted minimum chooses0; the declared optimum remains feasible at 2/profit−4. Zero-margin ties are all retained and independently audited. A currently implied rule is distinguished from explicit coverage and current feasible-set equivalence.

Hours 0.5n≤T and minutes 30n≤60T give identical results. Mixing minutes directly with hours is rejected before assigning an encoded feasible set or optimum; this differs from valid infeasibility. Contradictions include R>D or 30R>60T and are displayed with direct witnesses. Repairing a formulation does not silently replace selected decisions or declared numerical inputs.

Implementation verification, declared-policy auditing, conceptual/empirical validation and hypothetical sensitivity are distinguished. The audit always checks every declared rule in physical minutes regardless of fault switches. Sensitivity keeps the remaining declared inputs and rules fixed and lists actual T/D values within bounds. The example supplies no real-system observations or empirical validation evidence.

NASA-STD-7009B and the primary OR-Tools VerifySolution documentation were opened December 9. Definitions and intended-use principles are paraphrased; numerical examples, proofs and graphics are original. See OPT_008_INSTRUCTIONAL_DESIGN.md for alignment.

## Executed acceptance

| Area | Result |
|---|---|
| Model/data/search |72 Node tests pass, including eight new groups over 79,092 sampled formulations with an independent interval/sign oracle, policy checks, omissions, units, conflicts, ties, sensitivity and immutability |
| Generated catalog/metadata |Four tests pass;59 entries and 21 canonical/indexable public routes on the sitemap; previews excluded |
| Python |Eight examples execute;24 regressions pass, including 640 independent SciPy 1.17.0/HiGHS comparisons, exact certificates and source identity |
| Build/links |Strict Jekyll build passes;122 HTML pages and 5,361 local link/asset references checked |
| Behavior |Eleven suites pass, retaining every earlier gate; new coverage includes matching-answer omissions, independent audit, unit invariance/rejection, contradictions, negative/zero margins, complete ties, scenarios, keyboard, restore/reset/error recovery, math, mobile and no-JavaScript |
| Accessibility/reflow |63 audits=21 routes×1280/375/320px; zero WCAG-tagged axe violations, document overflow, raw TeX or renderer errors after math/fonts/search/disclosures are ready |
| Direct production review |Lesson and standalone lab, demand/minimum omission, matching-answer trap, invalid units, contradictions, reset and assessment observed; 43 mathematical passages have 43 assistive-MathML alternatives and zero errors |
| Public delivery |All 21 public routes return HTTP200;19 JavaScript files and eight Python downloads match source; two versioned audit dependencies and compiled CSS load. Four metadata/catalog tests pass against production snapshots |

Review flags were set after the first complete Optimization validation passed; the final candidate and main reran the full gates. No earlier suite, assertion or threshold was disabled. The new solver harness uses typed one-variable integer models with explicit bounds; invalid unit expressions are not submitted to a solver. The public example has no solver dependency.

## Release evidence

| Stage | Result | Link |
|---|---|---|
| Final candidate Optimization |Success|[Candidate Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769543)|
| Final candidate site-wide |Success|[Candidate site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48474769547)|
| Main Optimization |Success|[Main Optimization](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475221002)|
| Main site-wide |Success|[Main site-wide](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475220997)|
| Pages |Success|[Pages](https://github.com/lotussavy/lotussavy.github.io/actions/runs/48475219989)|
| Public pages, controls, downloads and catalog |Verified|Direct checks above|

## M5 acceptance and handoff

M5 required OPT-005–008 and LAB-C, with independent model/solver checks. All four modeling lessons, their reusable/standalone activities, exact Python reproductions, assessments and discovery links are live. Earlier OPT_005/006/007 reports retain their original certificates and release evidence; the current full regression package passes.

OPT-008 and M5 are Done within the recorded review scope. M6 is Ready; the next owner-directed lesson is **OPT-009: Enumeration, Search, and Complexity**. No algorithm lesson was started in this release.

## Performance and review limits

Lighthouse 12.8.2 simulated mobile baselines against local CI builds:

| Run | Performance | Accessibility | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|
| Final candidate | 87 | 100 | 100 | 3.3 s | 0 | 230 ms |
| Main | 89 | 100 | 100 | 3.4 s | 0 | 140 ms |

These variable lab measurements do not establish field-user Core Web Vitals or INP, and no software performance improvement is inferred from run-to-run changes. Field performance and the aspirational field LCP target remain unmeasured.

Acceptance includes native keyboard controls, labels, mathematical/numerical alternatives, contrast, reduced motion, mobile reflow and WCAG-tagged axe. Dedicated NVDA/VoiceOver/Orca compatibility remains unexecuted AT-001 under ADR-029. Assisted/automated review does not claim full WCAG conformance, independent external human peer review, measured learning outcomes or empirical operational validation.
