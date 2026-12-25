---
layout: optimization-lesson
title: "Heuristics vs Exact Methods"
seo_title: "Heuristics vs Exact Methods: Solution Quality, Bounds and Search | Optimization Lab"
description: "Compare greedy selection, local search and exact enumeration on a binary project-selection problem; use LP bounds to distinguish a feasible solution from a certified optimum."
permalink: /optimization/learn/algorithms/heuristics-versus-exact-methods/
lesson_id: OPT-013
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Intermediate
estimated_minutes: 40
subtitle: "Find a good solution quickly — and know what evidence would prove it is optimal."
learning_objectives:
  - "Distinguish a feasible heuristic result, an exact algorithm, and an optimality certificate."
  - "Construct a feasible 0–1 selection with greedy ordering, and explain a counterexample."
  - "Apply a one-add or one-swap local improvement and distinguish local from global optimality."
  - "Derive and interpret a fractional LP upper bound, integer tightening and objective gap."
  - "Compare a limited search, complete enumeration and a warm start without confusing work counts with runtime."
prerequisites:
  - title: "OPT-009: Enumeration, Search, and Complexity"
    url: /optimization/learn/algorithms/enumeration-search-and-complexity/
  - title: "OPT-010: LP Relaxations and Bounds"
    url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
  - title: "OPT-012: Branch-and-Cut"
    url: /optimization/learn/algorithms/branch-and-cut/
previous_lesson:
  title: "Branch-and-Cut"
  url: /optimization/learn/algorithms/branch-and-cut/
concepts: [heuristic, exact-method, greedy-heuristic, local-search, neighborhood, warm-start, knapsack-problem, optimality-gap, optimality-certificate, lp-relaxation]
labs: [heuristics-explorer]
reviewed_on: 2026-12-25
last_modified_at: 2026-12-25
math_reviewed: true
accessibility_reviewed: false
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** This original six-project problem is a synthetic 0–1 knapsack model. Its exact enumeration and simple deterministic heuristics illustrate solution quality and certificates, not industrial solver runtimes or guarantees for arbitrary optimization problems.

## In one minute

An **exact method** is designed to solve a stated optimization model to proven optimality (or prove infeasibility or unboundedness when appropriate), when allowed to finish under its assumptions. Enumeration, branch-and-bound and branch-and-cut are examples. An exact algorithm stopped early may return a feasible incumbent and a bound without a proof of optimality.

A **heuristic** is a rule for finding a useful solution without requiring a general proof that it is best. Greedy construction selects promising decisions one at a time. Local search improves an existing solution within a defined neighborhood. Neither a sensible rule nor the absence of a better nearby solution alone proves global optimality.

These methods are complementary. An exact solver can use a feasible heuristic solution as a starting incumbent; an independent valid bound can prove that a heuristic result is optimal. What matters is the evidence, not the label of the method that produced the solution.

## Driving question

A planner has 10 units of a limited resource and six candidate projects. Each project is either selected in full or not selected. The resource requirements and benefits are known and additive.

| Project | Resource | Benefit | Benefit / resource |
| --- | ---: | ---: | ---: |
| A | 6 | 14 | 2.33 |
| B | 5 | 11 | 2.20 |
| C | 5 | 11 | 2.20 |
| D | 3 | 4 | 1.33 |
| E | 2 | 2 | 1.00 |
| F | 1 | 1 | 1.00 |

A greedy density rule ranks projects from highest benefit per resource to lowest, using alphabetical order to break ties. Start with A (resource 6, benefit 14). B and C cannot fit in the remaining four units. D fits (total resource 9, benefit 18), E does not fit, and F fits. The resulting set A, D, F uses all 10 units and achieves 19.

Can a different combination do better? B and C together use exactly 10 units and give 22. The greedy result is feasible but demonstrably suboptimal. Is 22 definitely the best possible benefit? We need more evidence than finding a better answer.

## Interactive intuition

{% include optimization/labs/heuristics.html %}

1. **Greedy trap:** The default instance produces benefit 19. Read the greedy ledger. Turn on one-add/one-swap improvement. It still gives 19: no strictly improving feasible move exists within that neighborhood.
2. **Budgeted exact search:** With no warm start, step through subsets. Advance eight at once. At mask 6 (the seventh subset, counting the empty set), the pair B,C is found with benefit 22. Since the integer upper bound is 22, it is certified even though 57 subsets have not been inspected at that moment. Finish the enumeration to confirm.
3. **Warm start:** Reset search and enable the heuristic seed. The initial search incumbent is now 19 instead of 0. Complete enumeration still checks all 64 subsets. Change the greedy rule and compare the different feasible starting plans.
4. **Local improvement:** Select the improvement scenario and turn off local improvement first. Density gives A,B with value 23 and used resource 9. Turn improvement on: replacing B with C yields 25, equal to the integer upper bound. The certificate comes from the bound.
5. **Coincidental optimum:** Choose this scenario. The density heuristic achieves 15 but the LP integer upper bound is 23. Before exact completion, equality with the optimum is not established. Examine all subsets: the exact optimum turns out to be 15.
6. **Edge cases:** Explore tied densities, zero benefits, capacity zero and large budgets. How does the proof behave when the optimal benefit is zero? Why is the empty selection always feasible in this model?

[Open the standalone Heuristic vs Exact Explorer]({{ '/optimization/labs/heuristics/' | relative_url }}).

## What you observed

| Scenario (capacity 10, density rule) | Greedy benefit | With local search | LP upper bound | Integer upper bound | Exact optimum |
| --- | ---: | ---: | ---: | ---: | ---: |
| Greedy trap | 19 | 19 | 114/5 | 22 | 22 |
| Local improvement | 23 | 25 | 101/4 | 25 | 25 |
| Coincidental optimum | 15 | 15 | 161/7 | 23 | 15 |

In the trap, the heuristic loses three benefit units relative to the global optimum, which is about 13.6% of 22. That percentage is known **after** establishing the optimum; a bound can give a maximum possible loss before exact completion.

One-add and one-swap local search cannot escape the first trap. A,D,F fills capacity. No unselected item fits directly. Removing only A frees six units, but replacing it with B or C lowers benefit; replacing D or F with B or C breaks capacity. The improving move would require a larger multi-project exchange. Local optimality is defined by the neighborhood, not by all feasible decisions.

In the improvement scenario, A has density 16/6, B has density 7/3, and C has density 9/4. Density selects A and B. The one-swap move removes B (three resource, seven benefit) and inserts C (four resource, nine benefit). It improves 23 to 25 while using the full budget. The fractional relaxation permits only a quarter of C after A,B, giving 25.25; since benefits are integers, 25 is a proven upper bound. The locally improved solution is consequently **globally optimal because of the separate bound**.

In the coincidental-optimum scenario, every positive project requires at least six units; no two fit. Project A has the greatest benefit among projects that fit. The heuristic is in fact optimal, but its greedy status alone is insufficient evidence. The complete search establishes the same objective and removes the remaining bound gap. A problem-specific argument about all pairs could also certify it.

## Formal definition

Let \\(F\\) be the feasible set and \\(z(x)\\) the objective. In a maximization problem, a feasible heuristic solution \\(x_h\\) satisfies

\\[
z(x_h)\le z^\star=\max_{x\in F}z(x).
\\]

A feasible incumbent \\(x_b\\) and independently valid upper bound \\(U\\) imply

\\[
z(x_b)\le z^\star\le U.
\\]

The actual loss \\(z^\star-z(x_b)\\) is unknown until the optimum is established, but the absolute certified gap obeys

\\[
0\le z^\star-z(x_b)\le U-z(x_b).
\\]

If \\(U=z(x_b)\\), then the incumbent is globally optimal. For minimization, the inequality reverses: a feasible incumbent provides an upper bound and a valid relaxation supplies a lower bound. A useful feasible solution can be returned without proof; do not report its relative gap as actual suboptimality unless the true optimum is known.

A neighborhood \\(N(x)\subseteq F\\) defines which feasible alternatives can be reached in a permitted move. A local maximum satisfies \\(z(x)\ge z(y)\\) for all \\(y\in N(x)\\); it need not maximize over all of \\(F\\). For example, the trap's one-add/one-swap local maximum is not a global maximum. A heuristic may also carry a proven approximation guarantee for a restricted problem class, but the three construction rules in this activity are not advertised as approximation algorithms.

## Mathematical formulation

The 0–1 knapsack model has \\(n\\) projects. Let \\(w_i>0\\) be integer resource requirements, \\(v_i\ge0\\) integer benefits, \\(B\\) a nonnegative capacity, and \\(x_i\\) a binary selection decision.

\\[
\max\ z=\sum_{i=1}^n v_i x_i
\\]
\\[
\sum_{i=1}^n w_i x_i\le B,\qquad x_i\in\{0,1\}.
\\]

The empty set is feasible. Enumerating all \\(2^n\\) subsets gives an exact baseline. For the six projects, \\(2^6=64\\). Each subset can be checked by summing its weights and benefits. The prefix of the enumeration is not a complete certificate unless a valid bound is attained.

**Greedy construction.** Sort by decreasing density \\(v_i/w_i\\); take each positive-benefit item that fits, skipping others. Alternatively, rank by benefit or increasing resource requirement. Because a project is taken only if the total stays within capacity, the result is always feasible for this particular model. Nonnegative benefits also make dropping a project by itself unable to strictly improve the objective.

**Local improvement.** Given the selected set \\(S\\), consider adding an unselected project or swapping one selected project for one unselected project. Among all feasible neighbors with strictly greater benefit, adopt the best. Repeat. With a finite set and strict improvement, this process terminates; a tie alone is not accepted. It may stop before the global optimum. Ties between improving candidates are resolved by the smallest binary mask.

**Relaxation and certificate.** Replace binary selection with \\(0\le x_i\le1\\). In this single-capacity nonnegative LP, fractional density packing is optimal: if lower-density resource is used while higher-density resource is available, exchanging a small amount of resource from the former to the latter never reduces benefit. Pack whole projects in descending density until the next project cannot fit completely; use the remaining capacity as a fraction of that project. This exchange argument applies to this LP, not to indivisible items or general MILPs.

For the default model, take all of A and \\(4/5\\) of B (or C):

\\[
U_{LP}=14+\frac{4}{5}(11)=\frac{114}{5}=22.8.
\\]

Every feasible integer objective is itself an integer, so \\(U=\lfloor U_{LP}\rfloor=22\\). The initial heuristic's bound gap is \\(22-19=3\\), while the pair B,C achieves 22 and therefore proves optimality. The flooring is valid only because the objective is integer-valued. For the improvement scenario, \\(16+7+9/4=101/4\\), giving upper bound 25.

## Solution approach

Use the following workflow to compare methods fairly.

1. **Fix the model:** identical projects, capacity, domains and objective for both methods. Verify every returned plan against the original constraint.
2. **Construct:** rank by your chosen heuristic and record the accepted and skipped projects. Use exact density cross-products rather than relying on rounded labels.
3. **Improve:** optionally examine all one-add and one-swap neighbors; accept the best strictly improving feasible move until none exists.
4. **Bound:** compute the fractional LP objective and its integer floor. Compare it with the best known feasible objective. If equal, the bound supplies a global proof.
5. **Search:** enumerate masks from 0 through \\(2^n-1\\); retain the highest benefit and break ties by smaller mask. The cold search starts from the empty set. A warm start initializes the same exact algorithm with the heuristic plan, which has been checked for feasibility.
6. **Stop and report:** if the budget is exhausted but the upper bound exceeds the best feasible objective, report a feasible incumbent and the remaining absolute bound gap. After all subsets are checked, report the certified optimum (one representative in case of ties). Equality with the valid bound can certify earlier.

Construction sorts \\(n\\) projects in \\(O(n\log n)\\) comparisons and inspects each once. A local sweep has at most \\(n+n^2\\) add/swap candidates; the number of sweeps is problem-dependent. Full enumeration requires \\(2^n\\) subset checks; the direct implementation sums up to \\(n\\) entries for each one. These are operation counts and asymptotic descriptions, not measured wall-clock runtimes. The warm start here does not remove subset checks; in branch-and-bound, a strong incumbent can allow earlier valid pruning.

For advanced air mobility scheduling, a quick greedy dispatch plan might assign feasible aircraft to requests and a local search might exchange assignments. A MILP solver can use that plan as an incumbent and compute bounds. If the relaxation underestimates constraints or the feasibility check omits battery or time requirements, however, the reported plan may be inadmissible. This example is an analogy; real dispatch models require their own feasibility and bound validation.

## Python implementation

The standard-library Python example reproduces the browser's density construction, local neighborhood, fractional LP bound, and exact search prefix. The browser tests compare exact integer values and cross-language traces; independent numerical LP/MILP checks are used for validation, not as steps in the heuristic.

[Download the Python implementation]({{ '/assets/code/optimization/opt013_example.py' | relative_url }}).

```python
"""OPT-013: greedy, local improvement and exact 0–1 selection.
Six projects, one capacity; all arithmetic and LP bounds are exact.
No third-party package is required.
"""
from fractions import Fraction
import json
import sys

PRESETS = {
    "trap": [(6, 14), (5, 11), (5, 11), (3, 4), (2, 2), (1, 1)],
    "improve": [(6, 16), (3, 7), (4, 9), (5, 10), (5, 10), (7, 15)],
    "coincide": [(6, 15), (7, 14), (8, 13), (9, 12), (10, 10), (11, 9)],
    "ties": [(2, 4), (2, 4), (4, 8), (4, 8), (6, 12), (6, 12)],
    "zero": [(1, 0), (2, 0), (3, 0), (4, 0), (5, 0), (6, 0)],
}


def plan(items, mask):
    chosen = [i for i in range(len(items)) if mask & (1 << i)]
    return dict(mask=mask, weight=sum(items[i][0] for i in chosen),
                value=sum(items[i][1] for i in chosen))


def rank(items, policy):
    def key(i):
        w, v = items[i]
        return {"density": -Fraction(v, w), "benefit": -v,
                "lightest": w}[policy], i
    return sorted(range(len(items)), key=key)


def lp_bound(items, capacity):
    """Fractional packing is the exact LP optimum for this model."""
    remaining, whole, parts = capacity, 0, []
    for i in rank(items, "density"):
        w, v = items[i]
        if not remaining or not v:
            break
        take = min(w, remaining)
        parts.append(dict(i=i, take=take, w=w, value=v))
        remaining -= take
        if take < w:
            num, den = whole * w + take * v, w
            return dict(num=num, den=den, floor=num // den, parts=parts)
        whole += v
    return dict(num=whole, den=1, floor=whole, parts=parts)


def heuristic(items, capacity, policy="density", improve=False):
    current, greedy, local = plan(items, 0), [], []
    for i in rank(items, policy):
        trial = plan(items, current["mask"] | (1 << i))
        accepted = trial["weight"] <= capacity and items[i][1] > 0
        if accepted:
            current = trial
        reason = ("zero benefit" if not items[i][1]
                  else "fits" if accepted else "exceeds capacity")
        greedy.append(dict(i=i, accepted=accepted, reason=reason, plan=current))
    constructed, checks = current, 0
    if improve:
        while True:
            # Generate neighbors independently by symmetric difference.
            # Add one, or remove one and add one. All have a new member.
            moves = []
            for mask in range(1 << len(items)):
                added = (mask & ~current["mask"]).bit_count()
                removed = (current["mask"] & ~mask).bit_count()
                if added == 1 and removed <= 1:
                    moves.append(plan(items, mask))
            feasible = [p for p in moves if p["weight"] <= capacity
                        and p["value"] > current["value"]]
            nxt = min(feasible, key=lambda p: (-p["value"], p["mask"])) if feasible else current
            changed = nxt["mask"] != current["mask"]
            local.append({"from": current, "to": nxt, "checks": len(moves),
                          "changed": changed})
            checks += len(moves)
            current = nxt
            if not changed:
                break
    return dict(constructed=constructed, final=current, greedy=greedy,
                local=local, itemChecks=len(greedy), neighborChecks=checks)


def enumerate_prefix(items, capacity, budget, seed=0):
    total = 1 << len(items)
    if not 0 <= budget <= total or not 0 <= seed < total:
        raise ValueError("invalid budget or seed")
    best = initial = plan(items, seed)
    if best["weight"] > capacity:
        raise ValueError("infeasible seed")
    events = []
    for mask in range(budget):
        candidate = plan(items, mask)
        feasible = candidate["weight"] <= capacity
        changed = feasible and (-candidate["value"], mask) < (-best["value"], best["mask"])
        if changed:
            best = candidate
        events.append(dict(candidate=candidate, feasible=feasible,
                           changed=changed, best=best))
    lp = lp_bound(items, capacity)
    complete = budget == total
    upper = best["value"] if complete else lp["floor"]
    return dict(initial=initial, best=best, events=events, budget=budget,
                total=total, lp=lp, upper=upper, gap=upper-best["value"],
                complete=complete, certified=upper == best["value"])


def main():
    if "--json" in sys.argv:
        cases = json.load(sys.stdin)
        results = []
        for case in cases:
            items, B = case["items"], case["B"]
            h = heuristic(items, B, case["policy"], case["improve"])
            seed = h["final"]["mask"] if case["seed"] else 0
            results.append([h, enumerate_prefix(items, B, case["budget"], seed)])
        json.dump(results, sys.stdout, separators=(",", ":"))
        return
    for name in ("trap", "improve", "coincide"):
        items = PRESETS[name]
        h = heuristic(items, 10, improve=True)
        result = enumerate_prefix(items, 10, 64, h["final"]["mask"])
        lp = result["lp"]
        print(name, "greedy", h["constructed"]["value"],
              "local", h["final"]["value"],
              "LP bound", Fraction(lp["num"], lp["den"]),
              "exact optimum", result["best"]["value"],
              "subsets", result["budget"])


if __name__ == "__main__":
    main()
```

Run the script to reproduce three scenario comparisons. Use `enumerate_prefix(items, 10, 7, 0)` on the trap to examine the first seven masks and observe the certified objective 22, even without finishing all 64 masks. Try `heuristic(items, 10, "lightest", True)` to compare a different construction rule with optional local improvement. The program reports benefit and work units, not a timing benchmark.

## Failure modes and assumptions

- **Infeasible shortcut:** A heuristic must obey the original model. Independently check capacity and integrality before using a result as an incumbent. A heuristic failing to find a feasible point is not an infeasibility proof.
- **Greedy fallacy:** An optimal density ordering for fractional knapsack is not an exact rule for 0–1 knapsack. The trap explicitly disproves the assumption.
- **Local versus global:** A neighborhood stop proves no strictly improving move of that specified type; larger moves or different paths may improve the solution.
- **Wrong bound:** A heuristic value by itself does not upper-bound a maximization optimum. Rounding an LP bound down is justified here by integer objective values, not by the mere presence of a binary variable.
- **Partial exact search:** A feasible result from a time-limited exact solver is not necessarily globally optimal. Check solver status, the appropriate global bound, and the gap.
- **Misleading comparison:** Same constraints, objective, resources, stopping criteria and data matter. Candidate checks from different methods are not equivalent units of computation. This small experiment does not establish general speed or quality guarantees.
- **Missing model structure:** The empty set is feasible here. Adding mandatory projects, time windows, multiple capacities or continuous decisions changes both feasibility and bound arguments. Fractional greedy packing will not in general solve those LPs.

Further reading: [OPT-009: Enumeration, Search, and Complexity]({{ '/optimization/learn/algorithms/enumeration-search-and-complexity/' | relative_url }}) and [OPT-010: LP Relaxations and Bounds]({{ '/optimization/learn/algorithms/lp-relaxations-and-bounds/' | relative_url }}).

## Knowledge check

<details><summary><strong>1. Why is the density result 19 feasible but not optimal?</strong></summary><p>A,D,F uses exactly 10 resource units, but B,C also fits and yields 22. A better feasible point is enough to disprove optimality.</p></details>

<details><summary><strong>2. Is a result from an exact method always optimal?</strong></summary><p>No. If it stops before proving optimum, the reported incumbent is only a feasible result. A valid bound equal to the incumbent or completed exact search supplies the proof.</p></details>

<details><summary><strong>3. Why cannot the one-add/one-swap neighborhood improve the default density solution?</strong></summary><p>The budget is full. Swapping A for B or C decreases benefit. Swapping D or F for B or C exceeds capacity. The improvement needs a larger exchange that the chosen neighborhood does not allow.</p></details>

<details><summary><strong>4. In the improvement scenario, why does exchanging B for C help?</strong></summary><p>A,B has resource 9 and benefit 23. A,C has resource 10 and benefit 25. It is feasible and strictly better. Equality with the integer LP bound 25 independently proves optimality.</p></details>

<details><summary><strong>5. How is an upper bound of 22 derived from a fractional objective of 22.8?</strong></summary><p>The LP feasible set contains the binary feasible set. Every binary objective is an integer, so any integer optimum no greater than 22.8 is at most 22. A feasible value 22 is then certified optimal.</p></details>

<details><summary><strong>6. In the coincidental-optimum scenario, what can you conclude before complete search if the heuristic gives 15 and the upper bound is 23?</strong></summary><p>The heuristic is feasible and its actual loss is between 0 and 8 benefit units. You cannot conclude that it loses exactly 8 or that it is optimal without more proof.</p></details>

<details><summary><strong>7. Does using a warm start reduce this exact algorithm's full enumeration count?</strong></summary><p>No. It begins with a stronger feasible incumbent but still inspects 64 subsets on a full run. A branch-and-bound algorithm could use that improved incumbent to prune nodes; this baseline does not use pruning.</p></details>

## Recap and next step

Heuristics construct or improve feasible plans but need independent evidence to make global claims. Exact methods can produce bounds and proof, although a stopped search may provide only an incumbent and a gap. Combining them is often useful, as long as feasibility and bound validity are preserved.

The next chapter, **OPT-014: Optimality Gap and Solver Logs**, will extend our optimization algorithm toolkit by interpreting solver bounds, incumbents, stopping criteria and logs. Until it is published, use the [standalone comparison explorer]({{ '/optimization/labs/heuristics/' | relative_url }}) and explain which of your results are feasible, suboptimal, or certified optimal.
