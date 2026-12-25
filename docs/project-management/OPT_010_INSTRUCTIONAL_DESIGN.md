# OPT-010 instructional design — LP Relaxations and Bounds

**Date:** December 25, 2026 (America/Chicago). Owner-authorized next milestone. M6 continues; branch-and-bound is the subsequent lesson.

| Objective | Experiment / evidence | Assessment |
|---|---|---|
| Explain why relaxation enlarges the feasible set | Overlay continuous polygon and feasible integer lattice | Q1 |
| Assign bound directions for either objective sense | Same constraints, switch max/min and observe incumbent and LP | Q2 |
| Distinguish integrality and certificate gaps | Compare selected feasible candidate, enumerated optimum and LP optimum | Q3 |
| Certify using integer-valued objective tightening | Floor upper / ceil lower bound; equality of valid bounds | Q4 |
| Interpret infeasible / zero-denominator cases | LP-only, both infeasible, invalid candidate, zero objective | Q5–6 |

## Exact synthetic family
Two nonnegative decisions x,y in indivisible blocks. Score f=3x+2y points; resource limits 2x+y<=B and x+2y<=B; delivery requirement x+y>=D. B integer 0–12, D half-integer 0–8. Change only integrality for relaxation, and only objective sense for max/min comparison. The region is bounded since x,y<=B. All LP vertices are on the 1/6 lattice (pairwise boundary determinants have magnitude 1, 2 or 3; half-integer RHS occurs only on x+y=D, whose intersections have determinant 1). Browser computes exact scaled-six vertices and enumerates all integer points, retains optimal vertices / integer ties; an optimal LP edge is represented by its endpoints. Python independently scans feasible sixth-lattice points by x and y-interval endpoints; independent tests compare against SciPy HiGHS LP/MILP. Node oracle independently scans every sixth-lattice point. A selected integer candidate supplies a bound only if feasible; it is not called an incumbent from a running solver. Exact enumeration is the teacher's reference, not a general-purpose solver.

Default B=7,D=3.5: max LP (7/3,7/3) =35/3, integer (3,1)=11; candidate (2,2)=10. Min LP (0,3.5)=7, integer (1,3)=9. For B=7,D=4.5, LP feasible but integer infeasible; D=5 makes both infeasible. B=6,D=4 gives singleton (2,2), both values 10; B=0,D=0 gives exact zero. For integer-valued objective, floor(max LP) or ceil(min LP) is valid even for negative values in general; raw gaps and tightened certificate intervals must remain distinct. Relative gap uses explicitly defined absolute raw bound difference divided by absolute selected feasible value, unavailable when denominator is zero. No gap is fabricated for an infeasible model/candidate.

## Release plan
Reusable include and standalone activity with text/table equivalent, default static state, disabled no-JS controls, native keyboard inputs, explicit status, narrow-screen scroll regions, and no animation. Add independent exact and HiGHS fixtures, displayed/downloaded Python identity, lesson/lab browser tests, catalog/search/metadata checks, existing site-wide build and accessibility gates. Keep dedicated AT-001 unexecuted until actual screen-reader compatibility testing. New public routes and review flags require verification; candidate workflows must pass before main promotion.
