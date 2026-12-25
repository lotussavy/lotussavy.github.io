---
layout: optimization-lesson
title: "Enumeration, Search, and Complexity"
seo_title: "Enumeration, Search, and Complexity: Count, Search and Prove | Optimization Lab"
description: "Count binary assignments and permutations, step through an exact project search, distinguish an incumbent from a proven optimum, and explain complexity without confusing counts with runtime."
permalink: /optimization/learn/algorithms/enumeration-search-and-complexity/
lesson_id: OPT-009
lesson_status: published
level: algorithms
level_label: Optimization Algorithms
difficulty: Beginner
estimated_minutes: 25
subtitle: "Count the possibilities. Follow the search. Know when the answer is proved."
learning_objectives:
  - "Count binary assignments, independent multiway assignments and unrestricted permutations."
  - "Distinguish the candidate space, feasible set and evaluated search record."
  - "Explain why an incomplete incumbent is not a global optimality certificate."
  - "Compare search orders and preserve tied solutions and infeasibility correctly."
  - "Interpret combinatorial growth and algorithm complexity under an explicit work model."
prerequisites:
  - title: "OPT-004: What Does ‘Optimal’ Mean?"
    url: /optimization/learn/foundations/what-does-optimal-mean/
  - title: "OPT-007: Integer and Mixed-Integer Models"
    url: /optimization/learn/modeling/integer-and-mixed-integer-models/
  - title: "OPT-008: Model Assumptions and Validation"
    url: /optimization/learn/modeling/model-assumptions-and-validation/
previous_lesson:
  title: "Model Assumptions and Validation"
  url: /optimization/learn/modeling/model-assumptions-and-validation/
next_lesson:
  title: "LP Relaxations and Bounds"
  url: /optimization/learn/algorithms/lp-relaxations-and-bounds/
concepts: [enumeration, search-space, combinatorial-growth, time-complexity, big-o-notation, best-known-solution, optimality-certificate]
labs: [enumeration-explorer]
reviewed_on: 2026-12-10
last_modified_at: 2026-12-10
math_reviewed: true
accessibility_reviewed: true
code_verified: true
license: "© 2026 Kamal Acharya. All rights reserved."
robots: index,follow
sitemap: true
---

> **Teaching scope:** Project efforts and benefits are original synthetic integers. The activity searches at most 256 assignments. Large candidate counts are calculated without generating those candidates. Counts and coordinate inspections are not runtime benchmarks.

## In one minute

An optimization model describes which decisions are allowed and how they are scored. An algorithm must find those decisions and justify its answer.

For a small finite problem, you can list every possible assignment, reject those that break a rule, and keep the best feasible score. This is exhaustive enumeration. It gives a clear certificate when every assignment has been checked correctly.

The difficulty is growth. Ten yes/no decisions produce 1,024 assignments; twenty produce 1,048,576. More constraints may reduce the feasible set without reducing the number checked by a direct loop.

In this lesson, you control how far a search proceeds. An unfinished record reports the best feasible answer found so far. A complete record proves the best value and retains every tied optimizer. You will explain why changing search order changes intermediate discoveries, and why counting possibilities alone does not tell us the runtime of every algorithm.

**Your goal:** State what was searched, what was found, what remains unchecked and what supports a claim of optimality.

## Driving question

You can choose each project at most once. Projects consume effort and earn benefit; choosing none is allowed unless the nonempty rule is enabled.

| Project | Effort (units) | Benefit (points) |
|---|---:|---:|
| A | 2 | 3 |
| B | 3 | 4 |
| C | 4 | 5 |
| D | 5 | 8 |

The default capacity is **7 effort units**. Choosing A and D uses \\(2+5=7\\) units and earns \\(3+8=11\\) points. Choosing B and C uses \\(3+4=7\\) units and earns \\(4+5=9\\).

Finding B,C establishes a feasible score of 9. Does it establish that no better combination exists? What evidence would let you say that A,D is best?

## Interactive intuition

1. In the counting panel, compare sizes 10 and 20. Predict the binary count before moving the control. Set n=0: why is there one empty assignment?
2. In the search panel, use **Check next 4** twice. Read the eight checked assignments and the best-known benefit 9. Five feasible assignments have been found; eight candidates remain unchecked.
3. Use **Step one candidate** twice more. The incumbent reaches 11 after ten checks. Why does the status still say **Incomplete**?
4. Use **Complete search**. All 16 assignments have been checked, nine are feasible and the unique optimum is A,D (1001), benefit 11.
5. Choose **Reverse order** and step once. An infeasible first candidate leaves **None found**, not a fabricated zero incumbent or an infeasibility certificate.
6. Compare **Tied optimum: capacity 6**, **Require a project, capacity 0**, and **Empty choice allowed, capacity 0**. Complete each search and explain its status.
7. Try Play/Pause, then change a search input. The old record clears because it belongs to a different question. Counting controls leave the project search unchanged.

{% include optimization/labs/enumeration.html %}

## What you observed

For four binary decisions, the candidate space is \\(\lbrace 0,1\rbrace ^4\\) and contains \\(2^4=16\\) assignments. A bit string follows project order A,B,C,D: \\(1001\\) means choose A and D. Selection order does not matter in this model; A,D and D,A are the same subset.

The complete default feasible set has nine choices:

| Projects | Empty | D | C | B | B,C | A | A,D | A,C | A,B |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Benefit | 0 | 8 | 5 | 4 | 9 | 3 | **11** | 8 | 7 |

The other seven assignments exceed capacity. This complete list establishes that 11 is an upper bound on every feasible score and is attained by A,D.

Ascending search checks bit strings from 0000 to 1111; reverse search checks exactly the same strings in reverse. Their interim incumbents differ, but their complete feasible set and optimal assignments agree.

At capacity 6, D and A,C both earn 8. At capacity 0, the empty choice earns 0 if allowed. Requiring a project instead leaves no feasible choice. Before the search is complete, “none found” describes a discovery record; it does not prove the feasible set is empty.

## Formal definition

**Enumeration** generates the members of a specified finite candidate space. **Exhaustive search** checks the whole space. Here the **candidate space** is the Cartesian product of the individual binary domains, before the shared effort and nonempty rules are applied.

Let \\(S=\lbrace 0,1\rbrace ^n\\). The **feasible set** \\(F\subseteq S\\) contains assignments satisfying all rules. The **evaluated record** \\(E_k\subseteq S\\) contains the first k checked assignments under the chosen order.

If \\(E_k\cap F\\) is nonempty, an **incumbent** is a feasible assignment attaining

\\[
L_k=\max\lbrace f(x):x\in E_k\cap F\rbrace .
\\]

For maximization, \\(L_k\\) is a lower bound on the true optimal value. It may already equal that value, but the record alone need not prove equality. If no feasible candidate has been found, \\(L_k\\) is left undefined in this interface; it is not replaced by zero.

**Combinatorial growth** describes the rapid increase of combinations or orderings as a problem gains decisions. **Time complexity** describes an algorithm's work as input size grows under a stated computation model. **Big-O** gives an asymptotic upper bound, while **Theta** gives a matching upper and lower growth order for the specified algorithm.

## Mathematical formulation

The binary project model is

\\[
\max\ f(x)=\sum_{i=1}^{n}v_i x_i,
\qquad \sum_{i=1}^{n}w_i x_i\le B,
\qquad x_i\in\lbrace 0,1\rbrace .
\\]

When enabled, the nonempty requirement adds \\(\sum_{i=1}^{n}x_i\ge1\\). Here \\(w_i\\) is effort in units, \\(B\\) is effort capacity and \\(v_i\\) is benefit in points. Benefit and effort are different quantities; the constraint and objective have their own consistent units.

The activity supports the first \\(n=1,\ldots,8\\) projects from the displayed data and integer capacity \\(B\in[0,44]\\). All benefits and efforts are known positive integers; there are no interactions, repeated projects, uncertain outcomes or scheduling effects.

Count candidate assignments using the multiplication rule:

\\[
|S|=\underbrace{2\times\cdots\times2}_{n\text{ binary choices}}=2^n.
\\]

If each of n independent coordinates has m possible values, the Cartesian product has \\(m^n\\) assignments. If each coordinate is an integer from 0 through q, that is \\((q+1)^n\\), because zero is also a choice.

For unrestricted orderings of n **distinct objects**, the first position has n choices, the next has \\(n-1\\), and so on:

\\[
n!=n(n-1)\cdots1,\qquad 0!=1.
\\]

This factorial is not the number of project subsets, and it is not automatically a routing count after fixing a start or identifying equivalent tours. The counting panel supports n=0–60 and m=2–10; its limits are independent of the small search model.

## Solution approach

The exact direct search proceeds as follows:

1. Visit each n-bit assignment once, in the chosen order.
2. Compute its effort and benefit by inspecting all n coordinates.
3. Apply capacity and, when enabled, the nonempty rule.
4. Replace the incumbent when a feasible score improves; retain a new tie when it equals the incumbent.
5. After all \\(2^n\\) candidates are checked, report all optimal assignments, or infeasibility if none passed the rules.

The rank-to-bit-string map is one-to-one and covers every member of \\(\lbrace 0,1\rbrace ^n\\). Therefore, complete coverage plus correct rule and score calculations proves this finite model's answer. Rejecting an infeasible assignment still counts as checking it; this implementation does not prune ungenerated subspaces.

For a generalized version with n projects, this direct evaluation inspects n coordinates for each of \\(2^n\\) assignments. Under unit-cost integer arithmetic, its evaluation work is

\\[
W(n)=n2^n,\qquad T(n)=\Theta(n2^n).
\\]

The lab reports \\(k n\\) coordinate inspections after k checks. This deliberately counts the direct evaluation loop; it excludes browser rendering, timer delays and wall-clock measurement. General large-integer arithmetic has additional bit costs.

Saying \\(T(n)=O(g(n))\\) means fixed positive constants c and \\(n_0\\) exist with \\(T(n)\le c g(n)\\) for all \\(n\ge n_0\\). Big-O does not mean an exact equality, a number of seconds or a lower bound on every possible algorithm.

Doubling capacity can change how many candidates are feasible without changing \\(2^n\\) or this loop's \\(n2^n\\) coordinate count. Doubling the number of binary decisions changes the candidate count from \\(2^n\\) to \\(2^{2n}\\), a multiplier of \\(2^n\\). Adding just one decision doubles the candidate count.

A generator can avoid storing every candidate at once; it still generates all of them in an exhaustive traversal. This interface retains a full teaching trace and all ties. A streaming implementation retaining one incumbent can use much less memory, while preserving many tied assignments can itself require substantial storage.

Other exact methods can prove that whole regions need no further search using valid bounds. A large candidate space does not prove that every algorithm must enumerate it. This lesson establishes the direct baseline that later bounds and branching methods will improve on appropriate problems.

## Python implementation

[Download the complete Python example]({{ '/assets/code/optimization/opt009_example.py' | relative_url }}), save it as opt009_example.py and run it with **Python 3.10 or newer**. It uses only the standard library. Python's Cartesian-product iterator is independent of the browser's integer-rank generation; both use the same stated model and search order.

```python
"""OPT-009: count spaces and exhaustively search a synthetic project model.

Python 3.10+; standard library only. No runtime benchmark or pruning.
Bits are in project order A, B, ...; the rightmost bit changes fastest.
"""
from itertools import islice, product
from math import factorial

ITEMS = ((2, 3), (3, 4), (4, 5), (5, 8), (6, 9), (7, 10), (8, 11), (9, 12))


def integer(value, lo, hi):
    if type(value) is not int or not lo <= value <= hi:
        raise ValueError("Unsupported integer range.")


def counts(n, m=3):
    integer(n, 0, 60)
    integer(m, 2, 10)
    return 2**n, m**n, factorial(n)


def search(n=4, capacity=7, required=False, order="ascending", checked=None):
    integer(n, 1, 8)
    integer(capacity, 0, 44)
    if type(required) is not bool or order not in ("ascending", "descending"):
        raise ValueError("Unsupported selection rule or search order.")
    total = 2**n
    checked = total if checked is None else checked
    integer(checked, 0, total)
    # product gives each complete assignment once; reverse each bit alphabet
    # to traverse exactly the same space in the opposite order.
    alphabet = (0, 1) if order == "ascending" else (1, 0)
    value, ties, feasible = None, [], 0
    for bits in islice(product(alphabet, repeat=n), checked):
        effort = sum(b*w for b, (w, _) in zip(bits, ITEMS))
        benefit = sum(b*v for b, (_, v) in zip(bits, ITEMS))
        if effort > capacity or (required and not any(bits)):
            continue
        feasible += 1
        text = "".join(map(str, bits))
        if value is None or benefit > value:
            value, ties = benefit, [text]
        elif benefit == value:
            ties.append(text)
    complete = checked == total
    status = ("infeasible" if value is None else "optimal") if complete else "incomplete"
    return dict(total=total, checked=checked, feasible=feasible, value=value,
                ties=tuple(ties), complete=complete, status=status)


if __name__ == "__main__":
    assert counts(0) == (1, 1, 1)
    assert counts(10) == (1024, 59049, 3628800)
    default = search()
    assert (default["feasible"], default["value"], default["ties"]) == (9, 11, ("1001",))
    prefix = search(checked=8)
    assert prefix["status"] == "incomplete" and prefix["value"] == 9
    assert search(order="descending", checked=1)["value"] is None
    assert set(search(capacity=6)["ties"]) == {"0001", "1010"}
    assert search(capacity=0)["value"] == 0
    assert search(capacity=0, required=True)["status"] == "infeasible"
    assert search(capacity=0, required=True, checked=8)["status"] == "incomplete"
    print("Default: 16 candidates, 9 feasible; A,D (1001), effort 7, benefit 11.")
    print("After 8 checks: best-known benefit 9; complete coverage certifies 11.")
    print("PASS: counts, both orders, complete ties, empty choice and infeasibility.")
```

The default output states **16 candidates, 9 feasible, A,D with benefit 11**. After eight ascending checks, the value is 9 and status is incomplete. A complete search retains both capacity-6 ties. The last checks distinguish a feasible empty choice from a nonempty requirement that cannot be met.

Separate project tests check every supported project-count/capacity/rule combination against exact capacity dynamic programming and an independent HiGHS integer formulation. These are verification methods for this synthetic model, not operational validation evidence. The public example requires no solver installation.

## Failure modes and assumptions

- **Counting feasible choices as the whole search space.** Default capacity leaves nine feasible assignments, but this direct loop checks all sixteen candidates.
- **Using n! for every combinatorial decision.** Subset choices here have \\(2^n\\) assignments; orderings of distinct objects have \\(n!\\). Derive the count from the representation.
- **Announcing optimality from a good incumbent.** After ten default checks, benefit 11 is found but six assignments remain unchecked. This explorer has no early bounding certificate.
- **Announcing infeasibility after a failed trial.** Reverse-order search starts with an over-capacity choice. An incomplete record with no feasible discovery does not prove that none exists.
- **Treating no incumbent as score zero.** Zero is a valid benefit for an allowed empty choice only after that choice is evaluated. It is not the value of an undefined solution.
- **Losing tied optimizers.** Capacity 6 has both D and A,C at benefit 8. The search keeps every tie found, and reports all global ties only after completion.
- **Reusing results after changing the model.** Changing capacity, project count, nonempty rule or search order clears the old search record.
- **Equating a count with runtime.** Arithmetic, implementation, hardware, representation, pruning and input bit lengths matter. The 500 ms playback interval is a teaching pace, not solver speed.
- **Overstating a complexity result.** An exponential enumeration baseline is not a proof that every algorithm takes exponential time, or a resolution of P versus NP.

## Knowledge check

Try each question before opening the explanation.

<details markdown="1"><summary><strong>1. How many candidates do ten yes/no decisions have? What changes if every decision has values 0, 1 or 2?</strong></summary>

There are \\(2^{10}=1,024\\) binary assignments. Three values per coordinate give \\(3^{10}=59,049\\). These are counts before additional constraints. At zero coordinates there is one empty assignment, not zero possibilities.

</details>

<details markdown="1"><summary><strong>2. Does a default feasible set of nine assignments mean the direct loop needs only nine checks?</strong></summary>

No. It generates all \\(2^4=16\\) assignments and checks their rules. Nine pass and seven fail. Avoiding groups of candidates would require a different algorithm and a justified rule for skipping them.

</details>

<details markdown="1"><summary><strong>3. After ten default checks, the incumbent is already 11. What has and has not been proved?</strong></summary>

A feasible benefit of 11 has been found, giving a lower bound for this maximization problem. This record still leaves six candidates unchecked, so it supplies no global certificate. Completing all sixteen checks proves no feasible benefit exceeds 11. Other methods could certify earlier with additional valid bounds, but this explorer does not use them.

</details>

<details markdown="1"><summary><strong>4. What should complete searches report at capacity 6, and at capacity 0 with a nonempty requirement?</strong></summary>

Capacity 6 has two optimal assignments: 0001 (D) and 1010 (A,C), each with benefit 8. Capacity 0 with at least one project required is infeasible because every project consumes positive effort. Without that requirement, the empty assignment is feasible and optimal at zero. A partial search finding no feasible choice must retain an incomplete status.

</details>

<details markdown="1"><summary><strong>5. Why is this direct evaluation Theta(n 2ⁿ), and why does that not establish the runtime of every solver?</strong></summary>

It inspects all n coordinates for each of \\(2^n\\) candidates under the stated elementary-operation model. Candidate count alone omits the per-candidate factor. This describes the specified direct loop; alternative representations, valid pruning, structural algorithms and computation models can change the work. Big-O is an asymptotic upper bound, not a stopwatch result or a universal lower bound.

</details>

## Recap and next step

Count the space from the representation, distinguish candidates from feasible decisions, and read a search result together with its coverage. A best-known feasible score can improve before a certificate exists. Complete enumeration supplies a transparent proof for a small finite model and a useful verification baseline.

Return to the [standalone Enumeration Explorer]({{ '/optimization/labs/enumeration/' | relative_url }}) or review [model assumptions and validation]({{ '/optimization/learn/modeling/model-assumptions-and-validation/' | relative_url }}). Continue with [OPT-010: LP Relaxations and Bounds]({{ '/optimization/learn/algorithms/lp-relaxations-and-bounds/' | relative_url }}) to connect feasible solutions with bounds that can certify progress.

**Primary references checked December 10, 2026:**

- NIST Dictionary of Algorithms and Data Structures: [exhaustive search](https://xlinux.nist.gov/dads/HTML/exhaustiveSearch.html) and [big-O notation](https://xlinux.nist.gov/dads/HTML/bigOnotation.html). Definitions are paraphrased; model, fixtures and calculations are original.
- Python Software Foundation: [itertools.product and permutations](https://docs.python.org/3/library/itertools.html). The official documentation explains the iterators and their ordering conventions.
