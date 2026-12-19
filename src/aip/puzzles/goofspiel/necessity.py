"""Information needed by player 1 in fully observed sequential Goofspiel."""
from dataclasses import dataclass
from fractions import Fraction
from functools import lru_cache
from itertools import combinations, product

from .repair_value import _matrix, _without

POLICIES = ("smallest", "largest", "uniform", "sparsest")


def deck(n):
    if type(n) is not int or n not in (3, 4, 5):
        raise ValueError("supported sizes are 3, 4 and 5")
    return tuple(range(1, n + 1))


def _distinctions(plan):
    return sum(a != b for a, b in combinations(plan, 2))


@lru_cache(maxsize=None)
def _plans(sets):
    # Rounding each distinct mixed distribution to its smallest support
    # element preserves every equality. A pure minimizer therefore suffices.
    sparse = min(product(*sets), key=lambda p: (_distinctions(p), p))
    return {
        "smallest": tuple((s[0],) for s in sets),
        "largest": tuple((s[-1],) for s in sets),
        "uniform": sets,
        "sparsest": tuple((b,) for b in sparse),
    }


@dataclass(frozen=True)
class Round:
    matrix: tuple
    value: Fraction
    first: int
    minimizers: tuple
    plans: dict


@lru_cache(maxsize=None)
def round_data(a, b, prizes, prize):
    matrix = _matrix(a, b, prizes, prize)
    minima = tuple(map(min, matrix))
    value = max(minima)
    sets = tuple(tuple(y for y, v in zip(b, row, strict=True) if v == low)
                 for row, low in zip(matrix, minima, strict=True))
    return Round(matrix, value, a[minima.index(value)], sets, _plans(sets))


@lru_cache(maxsize=None)
def _pair_value(row, other):
    """Maximize the lower envelope of affine payoffs of a two-row mixture."""
    lines = [(x - y, y) for x, y in zip(row, other, strict=True)]
    points = {Fraction(0), Fraction(1)}
    for (a, b), (c, d) in combinations(lines, 2):
        if a != c:
            points.add((d - b) / (a - c))
    return max(min(a*p + b for a, b in lines) for p in points if 0 <= p <= 1)


@lru_cache(maxsize=None)
def _pairs(a, b, prizes, prize):
    data = round_data(a, b, prizes, prize)
    out = []
    for i, j in combinations(range(len(a)), 2):
        left, right = data.minimizers[i], data.minimizers[j]
        spe = set(left).isdisjoint(right)
        gain = max(Fraction(0), _pair_value(data.matrix[i], data.matrix[j]) - data.value)
        uses = tuple(data.plans[k][i] != data.plans[k][j] for k in POLICIES)
        if (gain and not spe) or (spe and not all(uses)):
            raise ArithmeticError("local necessity or optimal support violated")
        out.append(((a[i], a[j]), left, right, gain, spe, uses))
    return tuple(out)


def child_threshold(matrix, value, i, j, threshold):
    """Minimum conditional gain to exceed (strictly) at a given child.

    None means that an unchanged alternative reply already caps this row.
    A gain in the child is averaged over the next prize before entering the cell.
    """
    if threshold is None:
        return None
    bound = value + threshold
    row = matrix[i]
    if any(x <= bound for k, x in enumerate(row) if k != j):
        return None
    return (bound - row[j]) * (len(row) - 1)


def pair_rows(n):
    """Yield every ordered public prefix exactly once, including off-path ones."""
    cards = deck(n)

    def walk(history, a, b, prizes, threshold):
        for prize in prizes:
            data = round_data(a, b, prizes, prize)
            for edge, left, right, gain, spe, uses in _pairs(a, b, prizes, prize):
                root = threshold is not None and gain > threshold
                yield history, prize, edge, left, right, root, gain > 0, spe, uses
            if len(a) > 2:
                remaining = _without(prizes, prize)
                for i, x in enumerate(a):
                    for j, y in enumerate(b):
                        limit = child_threshold(data.matrix, data.value, i, j, threshold)
                        yield from walk(history + ((prize, x, y),), _without(a, x),
                                        _without(b, y), remaining, limit)

    yield from walk((), cards, cards, cards, Fraction(0))


def response_plan(data, name, history, prize, a, exception=None):
    """Each tuple is the support of a uniform distribution, including point masses."""
    if name != "witness":
        return data.plans[name]
    if exception is None:
        raise ValueError("missing optional-pair witness")
    h, p, edge = exception
    support = data.plans["smallest"]
    if (history, prize) != (h, p):
        return support
    i, j = map(a.index, edge)
    common = set(data.minimizers[i]).intersection(data.minimizers[j])
    if not common:
        raise ValueError("no common optimal reply")
    return tuple((min(common),) if k in (i, j) else s for k, s in enumerate(support))
