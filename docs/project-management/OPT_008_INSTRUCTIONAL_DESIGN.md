# OPT-008 Instructional Design — Model Assumptions and Validation

**Date:** December 9, 2026 (America/Chicago). **Scope:** complete OPT-008 and publish under ADR-040. Complete M5 only after the release gates pass; do not begin OPT-009.

| Objective | Instruction / experiment | Assessment |
|---|---|---|
| Separate verification, policy audit and validation | Code/formulation/purpose distinctions; synthetic evidence boundary | Question1 |
| Trace requirements and units | Original kit policy, complete formulation and independent minute-based audit | Question2 |
| Detect omissions, unit mismatch and contradictions | Fault switches, matching-answer trap, hours/minutes invariance and conflict witnesses | Questions2–4 |
| Audit all optimizers | Zero/negative margins, complete ties and optimizer-by-optimizer policy checks | Question4 and zero-margin experiment |
| Interpret sensitivity conditionally | Fixed-rule scenarios, unchanged demand bottleneck and explicit validation evidence plan | Question5 |

## Original synthetic model

Choose integer n in0–12, kits completed and sold in one period. Each kit takes30 minutes. Time T is0–6 hours in half-hour steps; demand D and required minimum R are integers0–12; price P and variable cost C are integers0–20 dollars/kit. Complete policy: maximize(P−C)n,0.5n≤T,n≤D,n≥R. No inventory, salvage, setup effects or stochastic data are represented.

Defaults T3,D4,R2,P12,C7 give feasible2,3,4 and unique optimum4/profit20. Independent certificate uses U=min(12,D,floor2T) and margin sign: choose U if positive, R if negative, all R–U if zero; no feasible decision if R>U.

Omitting demand yields encoded optimum6/profit30, but count6 fails declared demand4. Omitting minimum with positive margin preserves optimum4 while admitting invalid counts0,1. With price5/cost7, an omitted minimum chooses0 while the declared optimum is2/profit−4. R5/D4 gives a direct contradiction. Hours0.5n≤T and minutes30n≤60T agree; comparing30n minutes directly to T hours is rejected before solving and does not produce an allegedly empty feasible set.

The declared audit always checks the original rules regardless of formulation switches. A rule can be implied at current inputs; explicit coverage, feasible-set equality and optimizer audit are reported separately. All tied decisions are retained and audited. The scenario table keeps every declared rule and uses listed actual T/D values within the supported range.

## Implementation and verification

Reusable include and standalone Model Audit Lab; pure model plus DOM controller, scoped styles and build-versioned dependencies. Native labels/controls,44px actions, reset/restore, error recovery, numerical comparison, complete ledger, SVG/text agreement and static fallback. Graph/table overflow stays in named focusable scrollers; reduced motion retained.

JavaScript enumerates13 counts; independent Python uses exact fractions and closed-form interval/sign certificates. Eight new Node groups cover79,092 sampled formulations across all time/demand/minimum settings, rule switches, unit modes and three margin signs, plus units, omissions, implied rules, conflicts, all ties, sensitivity, validation and immutability. Four new Python groups include640 independent SciPy1.17.0/HiGHS comparisons of typed encoded/reference models, policy checks and source identity.

Discovery expands to43 terms,8 lessons,8 activities,59 entries and21 routes. Retain all previous gates: expect76 Node checks,24 Python regressions,11 behavior suites and63 accessibility/reflow audits. Strict build/links, candidate/main checks, Pages and direct public source/interaction verification precede Done.

## Scientific review boundary

NASA-STD-7009B supplies primary background on intended use, assumptions, conceptual/empirical validation and verification. OR-Tools documents the mathematical scope of VerifySolution. The lesson's model, fault cases and proofs are original. No real-system data, empirical model validation, external human peer review or measured learning outcomes are claimed. AT-001 dedicated screen-reader compatibility remains unexecuted under ADR-029.
