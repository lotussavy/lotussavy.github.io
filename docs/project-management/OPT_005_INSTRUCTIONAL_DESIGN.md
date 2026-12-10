# OPT-005 — Variables and Domains

**Date:** December 9, 2026 (America/Chicago). **Scope:** Owner requested full implementation, verification and live publication, superseding the earlier design-only next-session target.

## Audience and learning objectives

First Level 2 lesson; prerequisites are OPT-002's model components and OPT-004's optimizer/value/certificate distinction. No calculus or solver installation is required.

| Objective | Activity evidence | Assessment |
|---|---|---|
| Distinguish continuous, integer and binary values | Three number lines and exact feasible-value table | Choose a domain for fuel, vehicles and yes/no choices |
| Check a domain together with an ordinary constraint | Independent membership/time status for the same candidate | x=2.5 with integer domain; x=1 with binary U=0.5 |
| Explain why domain changes can change the optimum | Same objective and U; three certified answers | Compare continuous 2.5, integer 2/3 and binary 1 |
| Preserve ties and reject automatic rounding | All integer optimizers shown; U=2.5 excludes rounded x=3 | Explain why rounding can violate a constraint |
| State binary meaning and control/model scope | Binary is exactly 0/1 hour; sliders sample real times | Encode a four-hour on/off block with x=4y |

## Teaching model and certificates

Choose runtime x (hours) in one period; U is a supplied time allowance. Original synthetic net score S(x)=10x−2x² points. Domains are [0,6], {0,1,...,6} or {0,1}; all also require x≤U.

At U=4: continuous x=2.5/value12.5; integer x=2 and3/value12; binary x=1/value8. Completing the square gives S(x)=12.5−2(x−2.5)². The continuous optimizer is min(U,2.5); finite domains are enumerated exhaustively. Independent verification uses closed-form cases and rational arithmetic, not the UI's graph.

The example is nonlinear and one-dimensional. It does not anticipate an LP/MILP solver tutorial, equate a slider's samples with all real values, call a fractional vehicle feasible, or reinterpret binary x as arbitrary-duration operation. Integers may be negative in other models; this model separately imposes nonnegative bounds.

## Interaction and accessibility

Default continuous/U4/x2.5. Domain changes preserve the candidate; time changes recompute all comparisons. Select an optimal x chooses the smallest tied optimizer while preserving every optimizer in the table. Reset restores all defaults. U0 leaves one feasible point in every domain; binary U0.5 leaves only0. Invalid settings report an error without replacing prior valid results.

Shared lesson/layout and reusable standalone activity; pure model separated from DOM rendering. Native labeled controls and visible focus, live result summary, domain/time checks, circle/cross encoding, an exact table, reduced motion and static no-JavaScript values. Large table/diagram regions scroll internally with keyboard access at 320/375px. Dedicated screen-reader compatibility retains AT-001.

## Verification and publication

Eight independent Node tests cover all 13 supported U settings, all 975 domain/U/candidate combinations, off-grid membership, nesting, rounding, ties, degeneracy, errors and immutability. Three Python regressions cover rational certificates/membership and displayed/downloaded code identity. Browser acceptance covers the lesson and standalone activity, controls, mathematics, keyboard, mobile, fallbacks and navigation. Existing tests and all accessibility gates remain enabled.

Publish only after candidate CI passes; then verify main, Pages and the public lesson/activity/search/downloads. Record the exact source and workflow references in OPT_005_REVIEW.md. OPT-006 remains planned.
