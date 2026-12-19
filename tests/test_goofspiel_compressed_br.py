"""Evaluate the history-independent continuation plans against both best responses."""
from fractions import Fraction
from functools import lru_cache

from aip.puzzles.goofspiel.necessity import POLICIES, round_data


def test_exact_inventory_best_responses_all_sizes():
    # With a fixed inventory-based opponent and additive scores, earlier
    # public triples affect the payoff only through a constant. Maximizing
    # over all legal moves here gives an unrestricted best response.
    def remove(cards, card):
        return tuple(x for x in cards if x != card)

    @lru_cache(maxsize=None)
    def evaluate(a, b, prizes):
        # Three scores, all in player 0 units: profile, BR0 and BR1.
        totals = {name: [Fraction(0)] * 3 for name in POLICIES}
        for prize in prizes:
            plan = round_data(a, b, prizes, prize)
            children = {
                (x, y): evaluate(remove(a, x), remove(b, y), remove(prizes, prize))
                for x in a for y in b
            }
            for name in POLICIES:
                def payoff(x, y, index):
                    return prize * ((x > y) - (x < y)) + children[x, y][name][index]

                def mean_payoff(x, index):
                    support = plan.plans[name][a.index(x)]
                    return sum(payoff(x, y, index) for y in support) / len(support)

                profile = mean_payoff(plan.first, 0)
                br0 = max(mean_payoff(x, 1) for x in a)
                br1 = min(payoff(plan.first, y, 2) for y in b)
                assert profile == br0 == br1
                for x in a:
                    assert mean_payoff(x, 0) == min(payoff(x, y, 2) for y in b)
                for i, score in enumerate((profile, br0, br1)):
                    totals[name][i] += score / len(prizes)
        return totals

    for n, expected in [(3, 0), (4, -2), (5, -5)]:
        cards = tuple(range(1, n + 1))
        assert evaluate(cards, cards, cards) == {name: [expected] * 3 for name in POLICIES}
    evaluate.cache_clear()
