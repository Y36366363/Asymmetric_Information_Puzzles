"""Four-round commitment model and its rule-declared observation contract."""

from __future__ import annotations

from dataclasses import dataclass, replace
from fractions import Fraction

from aip.core.game_spec import (
    GameSpecObservationSlice,
    GeneratedObservationContract,
    ObservationStateRecord,
    generate_observation_invariance_contract,
)


@dataclass(frozen=True, slots=True)
class FullGoofspielCommitmentState:
    """Inventories change only once both bids are revealed."""

    history: tuple[tuple[int, int, int], ...]
    player_0_cards: tuple[int, ...]
    player_1_cards: tuple[int, ...]
    remaining_prizes: tuple[int, ...]
    current_prize: int | None = None
    pending_player_0_card: int | None = None


class FullGoofspielCommitmentGame:
    """Hidden simultaneous bids, with an optional player-1 observation fault."""

    cards = (1, 2, 3, 4)

    def __init__(self, *, leak_player_0_commitment: bool = False) -> None:
        self.leak_player_0_commitment = leak_player_0_commitment

    def initial_state(self) -> FullGoofspielCommitmentState:
        return FullGoofspielCommitmentState((), self.cards, self.cards, self.cards)

    def is_terminal(self, state: FullGoofspielCommitmentState) -> bool:
        return not state.remaining_prizes

    def utility_player_zero(self, state: FullGoofspielCommitmentState) -> int:
        if not self.is_terminal(state):
            raise ValueError("utility is defined only at terminal states")
        player_0_score = sum(prize for prize, bid0, bid1 in state.history if bid0 > bid1)
        player_1_score = sum(prize for prize, bid0, bid1 in state.history if bid1 > bid0)
        return player_0_score - player_1_score

    def current_player(self, state: FullGoofspielCommitmentState) -> int | None:
        if state.current_prize is None:
            return None
        return 0 if state.pending_player_0_card is None else 1

    def chance_outcomes(
        self, state: FullGoofspielCommitmentState
    ) -> tuple[tuple[int, Fraction], ...]:
        if self.is_terminal(state) or state.current_prize is not None:
            return ()
        probability = Fraction(1, len(state.remaining_prizes))
        return tuple((prize, probability) for prize in state.remaining_prizes)

    def legal_actions(self, state: FullGoofspielCommitmentState) -> tuple[int, ...]:
        player = self.current_player(state)
        if player == 0:
            return state.player_0_cards
        if player == 1:
            return state.player_1_cards
        return ()

    def information_set(self, state: FullGoofspielCommitmentState) -> tuple:
        player = self.current_player(state)
        if player is None:
            raise ValueError("information sets exist only at decision states")
        # The entire public history determines both inventories and preserves recall.
        public_observation = (state.history, state.current_prize)
        if player == 1 and self.leak_player_0_commitment:
            return public_observation + (state.pending_player_0_card,)
        return public_observation

    def next_state(
        self, state: FullGoofspielCommitmentState, action: int
    ) -> FullGoofspielCommitmentState:
        if self.is_terminal(state):
            raise ValueError("terminal states have no successors")
        if state.current_prize is None:
            if action not in state.remaining_prizes:
                raise ValueError("invalid prize outcome")
            return replace(state, current_prize=action)
        if state.pending_player_0_card is None:
            if action not in state.player_0_cards:
                raise ValueError("invalid player 0 bid")
            return replace(state, pending_player_0_card=action)
        if action not in state.player_1_cards:
            raise ValueError("invalid player 1 bid")
        prize = state.current_prize
        bid0 = state.pending_player_0_card
        return FullGoofspielCommitmentState(
            history=state.history + ((prize, bid0, action),),
            player_0_cards=tuple(card for card in state.player_0_cards if card != bid0),
            player_1_cards=tuple(card for card in state.player_1_cards if card != action),
            remaining_prizes=tuple(card for card in state.remaining_prizes if card != prize),
        )


def paired_decision_states(
    hidden: FullGoofspielCommitmentGame,
    leaked: FullGoofspielCommitmentGame,
    *,
    maximum_histories: int,
) -> tuple[FullGoofspielCommitmentState, ...]:
    """Traverse in lockstep and return shared decision histories in tree order."""
    if maximum_histories <= 0:
        raise ValueError("maximum histories must be positive")

    def require_equal(
        component: str, state: FullGoofspielCommitmentState, left: object, right: object
    ) -> None:
        if left != right:
            raise ValueError(f"{component} differs at {state!r}: {left!r} != {right!r}")

    root = hidden.initial_state()
    require_equal("initial state", root, root, leaked.initial_state())
    decisions: list[FullGoofspielCommitmentState] = []
    histories = 0

    def traverse(state: FullGoofspielCommitmentState) -> None:
        nonlocal histories
        histories += 1
        if histories > maximum_histories:
            raise OverflowError(f"tree exceeds {maximum_histories} histories at {state!r}")
        terminal = hidden.is_terminal(state)
        player = hidden.current_player(state)
        actions = hidden.legal_actions(state)
        outcomes = hidden.chance_outcomes(state)
        require_equal("terminal status", state, terminal, leaked.is_terminal(state))
        require_equal("actor", state, player, leaked.current_player(state))
        require_equal("legal actions", state, actions, leaked.legal_actions(state))
        require_equal("chance outcomes", state, outcomes, leaked.chance_outcomes(state))
        if terminal:
            require_equal(
                "terminal payoff", state, hidden.utility_player_zero(state),
                leaked.utility_player_zero(state),
            )
            return
        if player is None:
            actions = tuple(action for action, _ in outcomes)
        else:
            if player == 0:
                require_equal(
                    "player 0 observation", state, hidden.information_set(state),
                    leaked.information_set(state),
                )
            decisions.append(state)
        for action in actions:
            next_hidden = hidden.next_state(state, action)
            require_equal(
                f"transition for action {action}", state, next_hidden,
                leaked.next_state(state, action),
            )
            traverse(next_hidden)

    traverse(root)
    return tuple(decisions)


_OBSERVATION_SPEC = GameSpecObservationSlice(
    spec_id="four_round_four_card_goofspiel_hidden_commitment_v1",
    player_count=2,
    public_fields=("history", "player_0_cards", "player_1_cards", "remaining_prizes", "current_prize"),
    private_fields_by_player=(("pending_player_0_card",), ()),
)


def full_commitment_observation_contract(
    decision_states: tuple[FullGoofspielCommitmentState, ...],
    *,
    maximum_pairs: int,
) -> GeneratedObservationContract[FullGoofspielCommitmentState]:
    """Group player 1 decisions by the declared public projection, not adapter keys."""
    records = (
        ObservationStateRecord.from_mapping(
            state,
            1,
            {
                "history": state.history,
                "player_0_cards": state.player_0_cards,
                "player_1_cards": state.player_1_cards,
                "remaining_prizes": state.remaining_prizes,
                "current_prize": state.current_prize,
                "pending_player_0_card": state.pending_player_0_card,
            },
        )
        for state in decision_states
        if state.pending_player_0_card is not None
    )
    return generate_observation_invariance_contract(
        _OBSERVATION_SPEC, records, maximum_cases=maximum_pairs
    )
