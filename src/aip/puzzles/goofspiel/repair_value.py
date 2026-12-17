"""Exact value of restoring pending-bid equalities at one public decision."""
from dataclasses import dataclass
from fractions import Fraction
from functools import lru_cache

from .commitment_solver import _leaked_value
from .full_commitment import FullGoofspielCommitmentGame
from .solver import MatrixSolution, solve_zero_sum_matrix

History = tuple[tuple[int, int, int], ...]
Edge = tuple[int, int]
CARDS = FullGoofspielCommitmentGame.cards


def _without(cards, card):
    return tuple(c for c in cards if c != card)


def _hands(history):
    a = b = prizes = CARDS
    for prize, x, y in history:
        if x not in a or y not in b or prize not in prizes:
            raise ValueError("invalid public history")
        a, b, prizes = _without(a, x), _without(b, y), _without(prizes, prize)
    return a, b, prizes


def components(cards, edges):
    """Equality is transitive. Overlapping edges can imply a third restriction."""
    groups = [{i} for i in cards]
    for a, b in edges:
        if a == b or a not in cards or b not in cards:
            raise ValueError("invalid pending bids")
        joined = set().union(*(g for g in groups if a in g or b in g))
        groups = [g for g in groups if not joined.intersection(g)] + [joined]
    return tuple(sorted(tuple(sorted(g)) for g in groups))


@lru_cache(maxsize=None)
def _matrix(a, b, prizes, prize):
    if prize not in prizes:
        raise ValueError("invalid current prize")
    return tuple(tuple(
        prize * ((x > y) - (x < y))
        + _leaked_value(_without(a, x), _without(b, y), _without(prizes, prize))
        for y in b) for x in a)


@lru_cache(maxsize=8192)
def _solve(rows):
    if len(rows) > 1:
        return solve_zero_sum_matrix(rows)
    j = rows[0].index(min(rows[0]))
    return MatrixSolution(rows[0][j], (Fraction(1),),
                          tuple(Fraction(i == j) for i in range(len(rows[0]))))


@dataclass(frozen=True)
class Repair:
    value: Fraction
    local_gain: Fraction
    # At the repaired public history and its ancestors only.
    overrides: dict


def restore(history: History, prize: int, edges: tuple[Edge, ...]) -> Repair:
    """All other public histories retain the full leak, even at identical inventories."""
    overrides = {}
    delta = Fraction(0)
    for depth in range(len(history), -1, -1):
        prefix = history[:depth]
        a, b, prizes = _hands(prefix)
        target = depth == len(history)
        if target:
            current = prize
        else:
            current, x, y = history[depth]
        matrix = _matrix(a, b, prizes, current)
        before = max(map(min, matrix))
        if not target:
            # Exactly one cell reaches the modified continuation, and only
            # one of its equiprobable next prizes leads to that history.
            i, j = a.index(x), b.index(y)
            row = list(matrix[i])
            row[j] += delta / (len(prizes) - 1)
            matrix = matrix[:i] + (tuple(row),) + matrix[i+1:]

        options = []
        for group in components(a, edges if target else ()):
            # Player 1 observes the group, but not the row within it.
            result = _solve(tuple(matrix[a.index(card)] for card in group))
            overrides[1, (prefix, current, group[0])] = dict(
                zip(b, result.column_strategy, strict=True)
            )
            options.append((group, result))
        group, best = max(options, key=lambda item: item[1].value)
        strategy = dict.fromkeys(a, Fraction(0))
        strategy.update(zip(group, best.row_strategy, strict=True))
        overrides[0, (prefix, current)] = strategy
        delta = best.value - before
        if target:
            local_gain = delta

    return Repair(_leaked_value(CARDS, CARDS, CARDS) + delta / len(CARDS),
                  local_gain, overrides)


class RepairedGame(FullGoofspielCommitmentGame):
    """Full-tree adapter for independent best responses to a partial repair."""

    def __init__(self, history: History, prize: int, edges: tuple[Edge, ...]):
        super().__init__(leak_player_0_commitment=True)
        a, _, prizes = _hands(history)
        if prize not in prizes:
            raise ValueError("invalid current prize")
        self.context = (history, prize)
        self.labels = {x: g[0] for g in components(a, edges) for x in g}

    def information_set(self, state):
        key = super().information_set(state)
        if self.current_player(state) == 1 and key[:2] == self.context:
            return self.context + (self.labels[key[2]],)
        return key

    def profile(self, full_leak_profile, repair):
        result = dict(full_leak_profile)
        for x, label in self.labels.items():
            if x != label:
                del result[1, self.context + (x,)]
        result.update(repair.overrides)
        return result
