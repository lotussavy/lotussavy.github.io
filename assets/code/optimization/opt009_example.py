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
