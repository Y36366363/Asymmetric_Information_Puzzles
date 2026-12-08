"""Exact continuation values for the four-round commitment experiment."""

from __future__ import annotations

from collections.abc import Iterable
from fractions import Fraction
from functools import lru_cache

from .full_commitment import FullGoofspielCommitmentGame, FullGoofspielCommitmentState
from .solver import GoofspielSolver


@lru_cache(maxsize=None)
def _leaked_value(
    cards_0: tuple[int, ...], cards_1: tuple[int, ...], prizes: tuple[int, ...]
) -> Fraction:
    if not prizes:
        return Fraction(0)
    return sum(
        _leaked_round(cards_0, cards_1, prizes, prize)[0] for prize in prizes
    ) / len(prizes)


@lru_cache(maxsize=None)
def _leaked_round(
    cards_0: tuple[int, ...],
    cards_1: tuple[int, ...],
    prizes: tuple[int, ...],
    prize: int,
) -> tuple[Fraction, int, dict[int, int]]:
    """For each first bid find the minimizing reply, then maximize over bids."""
    remaining_prizes = tuple(card for card in prizes if card != prize)
    values: dict[int, Fraction] = {}
    replies: dict[int, int] = {}
    for bid_0 in cards_0:
        remaining_0 = tuple(card for card in cards_0 if card != bid_0)
        responses = []
        for bid_1 in cards_1:
            remaining_1 = tuple(card for card in cards_1 if card != bid_1)
            points = prize * ((bid_0 > bid_1) - (bid_0 < bid_1))
            continuation = _leaked_value(remaining_0, remaining_1, remaining_prizes)
            responses.append((points + continuation, bid_1))
        values[bid_0], replies[bid_0] = min(responses)
    bid_0 = max(cards_0, key=lambda card: (values[card], -card))
    return values[bid_0], bid_0, replies


def equilibrium_profile(
    game: FullGoofspielCommitmentGame,
    decision_states: Iterable[FullGoofspielCommitmentState],
) -> tuple[Fraction, dict[int, Fraction], dict[tuple[int, tuple], dict[int, Fraction]]]:
    """Lift compressed strategies to every perfect-recall information set."""
    solver = GoofspielSolver(4)
    cards = solver.cards
    if game.leak_player_0_commitment:
        opening_values = {prize: _leaked_round(cards, cards, cards, prize)[0] for prize in cards}
    else:
        opening_values = {
            prize: solver.round_solution(cards, cards, cards, prize).value for prize in cards
        }
    value = sum(opening_values.values()) / len(cards)

    profile: dict[tuple[int, tuple], dict[int, Fraction]] = {}
    for state in decision_states:
        player = game.current_player(state)
        prize = state.current_prize
        if player not in (0, 1) or prize is None:
            raise ValueError("expected a decision state with a revealed prize")
        key = (player, game.information_set(state))
        if key in profile:
            continue
        inputs = (state.player_0_cards, state.player_1_cards, state.remaining_prizes, prize)
        actions = game.legal_actions(state)
        if game.leak_player_0_commitment:
            _, bid, replies = _leaked_round(*inputs)
            if player == 1:
                pending = state.pending_player_0_card
                if pending is None:
                    raise ValueError("player 1 cannot respond before player 0 commits")
                bid = replies[pending]
            profile[key] = {action: Fraction(action == bid) for action in actions}
        else:
            solution = solver.round_solution(*inputs)
            probabilities = solution.row_strategy if player == 0 else solution.column_strategy
            profile[key] = dict(zip(actions, probabilities, strict=True))
    return value, opening_values, profile
