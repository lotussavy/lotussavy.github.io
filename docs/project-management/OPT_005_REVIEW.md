# OPT-005 Release Review — Variables and Domains

**Review date:** December 9, 2026 (America/Chicago). **Disposition:** In Review; local mathematics/Python checks pass. The corrected candidate passes the Domain Explorer and retained browser suites plus 45 accessibility/reflow audits. Final publication metadata, site-wide performance checks, promotion, deployment and public verification remain pending.

## Authorized scope and package

The owner requested completing OPT-005, pushing it and making it live. This supersedes the earlier design-only next-session allocation. Deliver the complete Level 2 lesson, reusable/standalone Domain Explorer, executable independent Python, five knowledge checks, references, navigation/discovery integration and verification. OPT-006 remains planned.

New canonical paths:

- /optimization/learn/modeling/variables-and-domains/
- /optimization/labs/domains/
- /assets/code/optimization/opt005_example.py

The four-lesson foundation release remains accepted under MVP_REVIEW_REPORT.md. This extension has its own synthetic nonlinear runtime model; it is not LAB-C or an LP/MILP implementation.

## Content and mathematical inspection

- Objectives, prerequisites and five knowledge checks align with OPT_005_INSTRUCTIONAL_DESIGN.md.
- x is numerical runtime in hours, U a supplied allowance in hours. Score 10x−2x² is in synthetic points; coefficient units and non-empirical scope are explicit.
- Bounds and domains are separate: continuous [0,6], integer {0,...,6}, binary {0,1}, all intersected with x≤U. General integer variables are not automatically nonnegative. Slider grids do not define all real choices.
- Completing the square gives 12.5−2(x−2.5)². The continuous optimizer is min(U,2.5). Independent piecewise certificates verify finite-domain enumeration and every optimizer.
- At U4, continuous2.5/value12.5, integer2and3/value12 and binary1/value8. At U2.5, rounding upward to3 violates the unchanged time limit; integer2 is optimal.
- Binary U0.5 leaves only0; U0 leaves one point in every domain. An infeasible candidate's arithmetic score is not ranked as a feasible objective value. The binary four-hour-block example explicitly uses t=4y and 4y≤U.
- Gurobi variable documentation, Google's integer-model example and Python Fraction documentation were opened on the review date. They support domain/implementation background; custom score data and proofs are original.

## Executed local checks

- 48 Node model/data/search tests pass, including eight new tests over all 13 U controls and 975 domain/U/candidate combinations, off-grid membership, nested feasible sets, rounding, ties, zero/sub-hour bounds, invalid inputs and immutable outputs.
- All five Python downloads execute. Twelve Python regression tests pass, including three new exact-rational certificate, membership and displayed/downloaded-source checks.
- New UI/browser JavaScript parses and git diff whitespace checks pass.

## Pending release gates

The first candidate's production build, 52 Node checks (48 model/data/search and four generated-index checks), all Python checks, the complete five-lesson journey and 45 accessibility/reflow audits pass. The new activity suite exposed a selector-label mismatch caused by wrapping option text inside the label; use an explicit separate label. The retained reference suite correctly exposed a stale fallback count of eight rather than ten lesson/activity links. Correct both and rerun the complete candidate gates; an incomplete browser suite is not a release pass.

Run both candidate workflows with all prior gates retained. New acceptance covers the lesson and standalone activity, domain/time checks, optimizer selection/ties, rounding, zero/sub-hour cases, keyboard, error/recovery, mathematics, mobile, reduced motion and static fallback. Expand reference/index counts to 40 entries and accessibility/reflow to 15 routes × three widths. Promote only after all gates pass, then record exact source/run/deployment/public evidence here and in the continuity files.

## Review boundary

Use ADR-029's explicit accessibility scope: native controls, labels/status, keyboard, contrast, mathematical alternatives, reflow and automated audits. Dedicated NVDA/VoiceOver/Orca compatibility remains AT-001. No independent external peer review, student outcome study or empirical machine validation is claimed.

**Corrected candidate:** 366396025f4f2b638e1fcd856fee90f14ad342e1; Optimization workflow 48440893905. The selector label and fallback count are corrected; all browser and accessibility steps succeed. Accessibility flags are now set from executed evidence under ADR-029. Recheck the final source before promotion.
