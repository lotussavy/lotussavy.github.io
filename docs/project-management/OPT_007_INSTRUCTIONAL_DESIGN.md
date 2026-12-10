# OPT-007 Instructional Design — Integer and Mixed-Integer Models

**Date:** December 9, 2026 (America/Chicago). **Scope:** owner-authorized complete lesson and live publication under ADR-039. Preserve all OPT-001–006/LAB-C regressions; do not begin OPT-008.

| Objective | Instruction / experiment | Assessment |
|---|---|---|
| Distinguish LP, MILP, ILP | Three policies share objective/resources/bounds; only domains change | Question1 |
| Assign domains by physical meaning | Whole one-hour blocks, divisible durations, binary activation with a justified bound | Questions1,5 |
| Explain relaxation bounds and gap meanings | Set inclusion, default 18/17.5/17, integral-relaxation equality preset | Question2 |
| Demonstrate rounding failures | Nearest(2,4) violates both resources; floor(1,4) is feasible but scores16<17 | Question3 |
| Verify restricted feasibility and optimality | Enumerate mixed slices and integer pairs; thin equality x+y=0.5 | Question4 |

## Original model and certificates

Maximize ax+by over 0≤x,y≤5, x+y≤T and 2x+y≤S; optional x+y≥M. x,y measure activity-hours. Whole-hour restrictions are scheduling policies, not an assertion that time is indivisible. T ranges0–10, S0–15 and M0–10 in half-hour steps; a,b range0–6 in integer points/hour.

Default a=4,b=3,T=5.5,S=7, minimum off. LP unique(1.5,4)/18, certified by 4x+3y=2(x+y)+(2x+y)≤18. Mixed x integer/y real has unique(1,4.5)/17.5; enumerate x0–5 and optimize y on every feasible interval. Integer x,y has unique(2,3)/17; enumerate all36 domain pairs and retain feasible ties.

LP relaxation is an upper bound for the same maximization instance. Absolute gaps0.5 and1 compare known optimal values; they are not MIP termination gaps. With T=5 all optima equal17 at(2,3). With T=M=0.5, LP and mixed remain feasible but integer is empty. T=0,M=0.5 makes all empty.

Zero objectives preserve the complete LP region, every mixed interval and every integer feasible point. Never join different integer-x slices or tied integer points into an allegedly feasible polygon. The selected point remains fixed when its domain changes, exposing domain and resource checks separately.

## Architecture and verification

Reusable include/standalone comparison; pure model and DOM controller; native labeled controls, full optimal-set/feasible-set text, comparison/rule tables, consistent SVG, reset, error recovery and static baseline. Named graph/table scrollers contain narrow overflow. All dependencies have build-versioned URLs. Candidate steps sample quarter-hours; real decisions are not discretized.

Reuse verified LAB-C geometry by scaling X=2x,Y=2y: the0–5 box and half-hour limits map to its0–10 box and integer parameters. Pure model enumerates mixed y intervals and integer pairs separately. Independent Node oracle uses boundary intersections without clipping/scaling or the production min/max slice formula.

Eight new Node groups include36,456 geometry/objective settings, all49 default coefficient pairs, bound/rounding/infeasibility semantics, off-grid y, complete ties and immutability. Four new Python groups verify exact fractions, input semantics, displayed/downloaded identity and1,854 independent HiGHS cases:10 fixtures×49 coefficient pairs×3 domains plus128 seeded scenarios×3 domains.

SciPy1.17.0 verification disables presolve after reproducing incorrect half-hour mixed-domain reductions, and tightens the forwarded HiGHS mip_feasibility_tolerance to1e-9 after observing default-integrality-tolerance drift. Exact-value/status/feasibility/integrality assertions remain enabled and unchanged. Only the expected forwarding warning is suppressed. The download itself uses no solver.

Extend discovery to38 terms,7 lessons,7 activities,52 entries and19 routes. Retain all earlier suites; expect68 Node checks,20 Python regressions,10 behavior suites and57 accessibility/reflow audits. Strict build/links, main/Pages and direct public checks precede Done. AT-001 dedicated screen-reader compatibility remains unexecuted under ADR-029; assisted inspection does not imply external human peer review or measured learning outcomes.
