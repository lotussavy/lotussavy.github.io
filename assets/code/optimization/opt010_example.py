"""OPT-010: exact LP relaxation and integer bounds (standard library).
Model: min/max 3x+2y, 2x+y<=B, x+2y<=B, x+y>=D, x,y>=0.
D=D2/2. Scaled coordinates X=6x, Y=6y include all LP vertices.
"""
from fractions import Fraction


def solve(B=7, D2=7, sense="max", x=2, y=2):
    for n, hi in ((B, 12), (D2, 16), (x, 12), (y, 12)):
        if type(n) is not int or not 0 <= n <= hi:
            raise ValueError("Unsupported integer setting.")
    if sense not in ("max", "min"):
        raise ValueError("Unsupported objective sense.")
    choose = max if sense == "max" else min

    def scan(step):
        # For each X the feasible Y interval is
        # [max(0,3D2-X), min(6B-2X,(6B-X)/2)].
        # All LP vertices lie on the sixth-lattice; restricting
        # the scan to its X values preserves a continuous optimum.
        values = []
        for X in range(0, 6*B+1, step):
            low = max(0, 3*D2-X)
            high = min(6*B-2*X, (6*B-X)//2)
            first = -(-low//step)*step
            last = high//step*step
            if first <= last:
                Y = last if sense == "max" else first
                values.append(3*X+2*Y)
        return Fraction(choose(values), 6) if values else None

    lp, ip = scan(1), scan(6)
    valid = 2*x+y <= B and x+2*y <= B and 2*(x+y) >= D2
    candidate = Fraction(3*x+2*y) if valid else None
    if lp is None:
        tight = None
    elif sense == "max":
        tight = lp.numerator//lp.denominator
    else:
        tight = -(-lp.numerator//lp.denominator)
    gap = abs(lp-ip) if lp is not None and ip is not None else None
    raw = abs(lp-candidate) if lp is not None and candidate is not None else None
    certificate = abs(tight-candidate) if raw is not None else None
    relative = raw/abs(candidate) if raw is not None and candidate else None
    return lp, ip, candidate, tight, gap, raw, certificate, relative


if __name__ == "__main__":
    maximum = solve()
    minimum = solve(sense="min")
    assert maximum[:7] == (Fraction(35, 3), 11, 10, 11, Fraction(2, 3), Fraction(5, 3), 1)
    assert minimum[:7] == (7, 9, 10, 7, 2, 3, 3)
    assert solve(x=3, y=1)[6] == 0  # integer-valued upper bound certifies
    assert solve(D2=9)[:2] == (Fraction(35, 3), None)
    assert solve(D2=10)[:2] == (None, None)
    assert solve(B=6, D2=8)[:2] == (10, 10)
    assert solve(B=0, D2=0, x=0, y=0)[7] is None
    print("Maximum: LP=35/3, integer=11, selected=10, tightened upper=11.")
    print("Minimum: LP=7, integer=9, selected=10, tightened lower=7.")
    print("PASS: both senses, tightened certificate, LP-only, infeasible, zero.")
