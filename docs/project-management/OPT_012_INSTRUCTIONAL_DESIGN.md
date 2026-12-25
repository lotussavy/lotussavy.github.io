# OPT-012 instructional design

December 25, 2026 — owner-authorized next chapter.

| Learning outcome | Interactive task | Evidence |
| --- | --- | --- |
| Distinguish validity and violation | Default global capacity cut | Checks 1–3; exact point preservation |
| Derive global and local rounding cuts | Switch policies, minimization local scenario | Checks 1, 4–5; cut proof and scope |
| Interpret before/after bounds | Compare plot, LP values and integer dots | Checks 3–4, 7 |
| Combine separation with branching | Local minimization scenario | Checks 5–6; tree and event ledger |
| Compare exact work honestly | Finish with and without cuts | Check 6; node and LP solve counts, not runtime claims |

Same resource family as OPT-010 and OPT-011. Capacity sum x+y≤floor(2B/3), delivery sum x+y≥ceil(D), rounded variable upper bounds using node lower bounds, node-derived delivery lower bounds using branch upper bounds. Only violated cuts applied; re-solve node; inherited by descendants. Global validity explicitly distinguished from subtree application, local inequalities never transmitted to siblings. Default max: LP 35/3 → 11, one node/two LPs versus three nodes/three LPs. Default local min: root 7, y≤3 yields local x≥1 (LP 7.5→8), descendant y≤2 yields local x≥2 (8.5→9), incumbent 9, five nodes/seven LPs versus nine/nine. Global optimal (1,3) is excluded by the second local cut if improperly globalized. LP-only default cut makes relaxation empty; no false finite bound.

Exact browser boundary intersections, independent Python column endpoints; compare traces, exhaustive feasible lattice, integer point preservation, global/local validity, partition, bounds, incumbents, terminal certificate, SciPy HiGHS LP and MILP. Real before/after region (polygon, segment, point, empty), preserved integer dots, proof and text equivalent, keyboard, mobile, static fallback, exact code identity and discovery. AT-001 remains open.
