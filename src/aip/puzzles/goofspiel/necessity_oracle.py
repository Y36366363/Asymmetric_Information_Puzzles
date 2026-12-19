"""Terminal-score oracle for a fully observed tree, independent of inventory DP."""
from fractions import Fraction
from functools import lru_cache
from itertools import combinations
from math import factorial

from .full_commitment import FullGoofspielCommitmentGame


@lru_cache(maxsize=8192)
def _dual(first, second):
    """Mix at most two reply columns on the lower convex hull of two payoffs."""
    best = min(max(x, y) for x, y in zip(first, second, strict=True))
    for (x, y), (u, v) in combinations(zip(first, second, strict=True), 2):
        if (x - y) * (u - v) < 0:
            # The segment meets the diagonal. Its coordinates are equal.
            best = min(best, Fraction(x*v - y*u, x - y - u + v))
    return best


def verify_tree(n, predicted):
    """Check every pair ID and return the full-tree value and history count.

    All child scores are sums over future prize permutations. At chance nodes
    sum, then divide once at the root. Carry only strictly positive repair
    effects upward, recomputing the affected max-min instead of using cutoffs.
    """
    if n not in (3, 4, 5):
        raise ValueError("unsupported size")
    game = FullGoofspielCommitmentGame(leak_player_0_commitment=True)
    game.cards = tuple(range(1, n + 1))
    rows = iter(predicted)
    roots = set()
    checked = histories = terminals = lower_bound = conflicts = 0

    def visit(state):
        nonlocal checked, histories, terminals, lower_bound, conflicts
        histories += 1
        if game.is_terminal(state):
            terminals += 1
            return game.utility_player_zero(state), {}
        total, gains = 0, {}
        for prize, prob in game.chance_outcomes(state):
            if prob != Fraction(1, len(state.remaining_prizes)):
                raise ValueError("nonuniform prize")
            start = game.next_state(state, prize)
            histories += 1
            a = game.legal_actions(start)
            # Bind stream IDs before descending. No predicted action, value or
            # classification participates in computing the oracle's answer.
            bound = []
            for i, j in combinations(range(len(a)), 2):
                row = next(rows, None)
                key = state.history, prize, (a[i], a[j])
                if row is None or row[:3] != key:
                    raise ValueError(f"history mismatch: {key}")
                bound.append((i, j, key, row))
                if row[5]:
                    roots.add(key)
            matrix, children = [], []
            for i, x in enumerate(a):
                pending = game.next_state(start, x)
                histories += 1
                b = game.legal_actions(pending)
                payoffs = []
                for j, y in enumerate(b):
                    v, effects = visit(game.next_state(pending, y))
                    payoffs.append(v)
                    if effects:
                        children.append((i, j, effects))
                matrix.append(tuple(payoffs))
            best = max(map(min, matrix))
            total += best
            supports = tuple(tuple(y for y, v in zip(b, line, strict=True) if v == min(line))
                             for line in matrix)
            floor = minimum_distinctions(supports)
            lower_bound += floor
            conflicts += floor > sum(row[7] for _, _, _, row in bound)
            if floor != sum(row[8][-1] for _, _, _, row in bound):
                raise ValueError("joint minimum disagrees with partition oracle")
            for i, j, key, row in bound:
                left, right = matrix[i], matrix[j]
                opts = supports[i], supports[j]
                spe = not any(x in opts[1] for x in opts[0])
                gain = _dual(left, right) - best
                if opts != row[3:5] or (gain > 0, spe) != row[6:8]:
                    raise ValueError(f"optimal support or necessity mismatch: {key}")
                checked += 1
                if gain > 0:
                    gains[key] = gain
            for i, j, effects in children:
                line = matrix[i]
                for key, delta in effects.items():
                    changed = line[:j] + (line[j] + delta,) + line[j+1:]
                    change = min(changed) - best
                    if change > 0:
                        gains[key] = change
        return total, gains

    total, positive = visit(game.initial_state())
    if next(rows, None) is not None or roots != positive.keys() or terminals != factorial(n)**3:
        raise ValueError("root set, terminal count or pair coverage mismatch")
    return dict(value=str(Fraction(total, factorial(n))), histories=histories,
                terminal_histories=terminals, matched_pair_ids=checked, root_ids=len(positive),
                minimum_via_partition=lower_bound, conflicting_contexts=conflicts)


@lru_cache(maxsize=None)
def minimum_distinctions(sets):
    """Independent lower bound attained by partitioning into common-reply blocks."""
    if not sets:
        return 0
    best = len(sets)**2
    for mask in range(1, 1 << len(sets), 2):
        common = set(sets[0])
        rest = []
        for i, options in enumerate(sets):
            if mask & (1 << i):
                common.intersection_update(options)
            else:
                rest.append(options)
        if common:
            cross = mask.bit_count() * len(rest)
            best = min(best, cross + minimum_distinctions(tuple(rest)))
    return best
