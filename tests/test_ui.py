import io
import unittest
import json
import threading
from importlib.resources import files
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch

from aip.ui.registry import (
    BlackjackSession,
    CaseGameSession,
    ECardSession,
    GameDescriptor,
    GameRegistry,
    GoofspielGameSession,
    LiarDiceSession,
    LocalGameService,
    RestrictedRPSSession,
    build_default_registry,
)
from aip.ui.server import API_VERSION, AIPRequestHandler, MAX_REQUEST_BYTES, SECURITY_HEADERS


class LocalGameUITests(unittest.TestCase):
    def setUp(self) -> None:
        self.service = LocalGameService(build_default_registry())

    def test_lobby_lists_one_playable_game_and_future_games(self) -> None:
        games = self.service.games()
        playable = [game["id"] for game in games if game["available"]]
        self.assertEqual(
            playable,
            [
                "cases",
                "blackjack",
                "restricted-rps",
                "mastermind",
                "guess-who",
                "hidden-pursuit",
                "battleship",
                "e-card",
                "pirates",
                "love-letter",
                "investment",
                "kuhn-poker",
                "liars-dice",
                "goofspiel",
                "worm",
            ],
        )
        self.assertIn("liars-dice", [game["id"] for game in games])

    def test_every_playable_session_exposes_the_shared_state_contract(self) -> None:
        for game in self.service.games():
            if not game["available"]:
                continue
            with self.subTest(game_id=game["id"]):
                state = self.service.create_session(game["id"])["state"]
                self.assertEqual(state["gameId"], game["id"])
                self.assertIsInstance(state["phase"], str)
                self.assertIsInstance(state["legalActions"], list)
                self.assertEqual(
                    len(state["legalActions"]), len(set(state["legalActions"]))
                )

    def test_service_rejects_a_plugin_that_breaks_the_state_contract(self) -> None:
        class BrokenSession:
            def snapshot(self):
                return {"gameId": "wrong", "phase": "playing", "legalActions": []}

            def act(self, action, payload):
                return self.snapshot()

        registry = GameRegistry()
        registry.register(
            GameDescriptor("broken", "Broken", "Broken", "Test"),
            lambda _options: BrokenSession(),
        )
        service = LocalGameService(registry)
        with self.assertRaisesRegex(ValueError, "expected 'broken'"):
            service.create_session("broken")

    def test_guess_who_hides_identity_and_exposes_exact_information_set(self) -> None:
        created = self.service.create_session("guess-who", {"seed": 19})
        state = created["state"]
        self.assertEqual(state["informationSet"]["possibleCount"], 24)
        self.assertFalse(any(character["secret"] for character in state["characters"]))
        self.assertIsNone(state["result"])
        self.assertEqual(state["suggestion"]["modelScope"], "exact_fixed_roster_question_bank")
        self.assertEqual(state["suggestion"]["yesCount"], 12)
        self.assertEqual(state["suggestion"]["noCount"], 12)

    def test_guess_who_exact_advisor_completes_within_proven_bound(self) -> None:
        created = self.service.create_session("guess-who", {"seed": 23})
        state = created["state"]
        while state["phase"] == "playing":
            suggestion = state["suggestion"]
            if suggestion["type"] == "question":
                state = self.service.act(
                    created["sessionId"],
                    "ask_question",
                    {"questionId": suggestion["questionId"]},
                )
            else:
                state = self.service.act(
                    created["sessionId"],
                    "guess_character",
                    {"name": suggestion["character"]},
                )
        self.assertTrue(state["result"]["won"])
        self.assertLessEqual(state["turnsUsed"], 6)
        self.assertEqual(state["informationSet"]["possibleCount"], 1)

    def test_guess_who_rejects_repeated_questions(self) -> None:
        created = self.service.create_session("guess-who", {"seed": 29})
        question_id = created["state"]["suggestion"]["questionId"]
        self.service.act(
            created["sessionId"], "ask_question", {"questionId": question_id}
        )
        with self.assertRaisesRegex(ValueError, "already been asked"):
            self.service.act(
                created["sessionId"], "ask_question", {"questionId": question_id}
            )

    def test_hidden_pursuit_exposes_only_public_information(self) -> None:
        created = self.service.create_session("hidden-pursuit", {"seed": 11})
        with self.assertRaises(ValueError):
            self.service.act(created["sessionId"], "new_game")
        state = created["state"]
        self.assertIsNone(state["fugitivePosition"])
        self.assertEqual(len(state["belief"]), 16)
        destination = state["legalMoves"][0]
        state = self.service.act(
            created["sessionId"], "move_detective", {"node": destination}
        )
        self.assertIsNone(state["fugitivePosition"])
        self.assertEqual(state["currentDetective"], 1)

    def test_hidden_pursuit_completes_with_legal_player_moves(self) -> None:
        created = self.service.create_session("hidden-pursuit", {"seed": 31})
        state = created["state"]
        while state["phase"] != "finished":
            state = self.service.act(
                created["sessionId"],
                "move_detective",
                {"node": state["legalMoves"][0]},
            )
        self.assertIn(state["winner"], {"detectives", "fugitive"})
        self.assertIsNotNone(state["fugitivePosition"])
        self.assertLessEqual(state["round"], state["maxRounds"])

    def test_love_letter_hides_ai_hand_and_completes_a_match(self) -> None:
        with self.assertRaisesRegex(ValueError, "not independently certified"):
            self.service.create_session("love-letter", {"mode": "epsilon-gto"})
        created = self.service.create_session("love-letter", {"seed": 37})
        state = created["state"]
        self.assertFalse(state["epsilonGtoRuntimeAllowed"])
        self.assertEqual(state["strategyEvidence"], "heuristic")
        self.assertIsNone(state["opponentHand"])
        for _step in range(100):
            if state["phase"] == "match_finished":
                break
            if state["phase"] == "round_finished":
                state = self.service.act(created["sessionId"], "next_round")
            else:
                state = self.service.act(
                    created["sessionId"], "play_card", state["suggestedPlay"]
                )
        self.assertEqual(state["phase"], "match_finished")
        self.assertIn(4, state["scores"].values())
        self.assertIsNotNone(state["opponentHand"])

    def test_love_letter_prince_cannot_target_a_protected_opponent(self) -> None:
        created = self.service.create_session("love-letter", {"seed": 0})
        session_id = created["sessionId"]
        state = created["state"]
        for _step in range(40):
            if (
                state["phase"] == "player_turn"
                and 5 in state["playerHand"]
                and state["protected"]["ai"]
            ):
                break
            if state["phase"] == "player_turn":
                state = self.service.act(session_id, "play_card", state["suggestedPlay"])
            elif state["phase"] == "round_finished":
                state = self.service.act(session_id, "next_round")
            else:
                self.fail("seeded match ended before the protected-target case")
        else:
            self.fail("seeded match did not reach the protected-target case")

        self.assertEqual(state["suggestedPlay"]["target"], "player")
        with self.assertRaises(ValueError):
            self.service.act(
                session_id,
                "play_card",
                {"card": 5, "target": "ai", "guess": None},
            )

    def test_love_letter_remembers_the_priest_card_after_an_unrelated_play(self) -> None:
        created = self.service.create_session("love-letter", {"seed": 3})
        state = self.service.act(created["sessionId"], "play_card", {"card": 2, "target": "ai"})
        self.assertEqual(state["history"][0]["effect"], "priest_seen")
        self.assertEqual(state["history"][1]["card"], 1)
        self.assertEqual(state["informationSet"]["knownOpponentCard"], 7)
        self.assertIsNone(state["opponentHand"])

    def test_investment_tournament_exposes_tradeoffs_and_completes(self) -> None:
        created = self.service.create_session("investment", {"seed": 43})
        state = created["state"]
        with self.assertRaises(ValueError):
            self.service.act(created["sessionId"], "new_game")
        with self.assertRaises(ValueError):
            self.service.act(created["sessionId"], "invest", {"offerId": "A"})
        self.assertEqual(len(state["offers"]), 3)
        self.assertTrue(all("kellyFraction" in offer for offer in state["offers"]))
        while state["phase"] == "decision":
            state = self.service.act(
                created["sessionId"], "invest",
                {"offerId": state["suggestion"]["offerId"], "fraction": 0.25},
            )
        self.assertTrue(state["winner"] is not None or not next(item for item in state["rankings"] if item["id"] == "player")["alive"])
        self.assertTrue(any(not item["alive"] for item in state["rankings"]))

    def test_session_store_evicts_the_oldest_temporary_game(self) -> None:
        service = LocalGameService(build_default_registry(), max_sessions=2)
        first = service.create_session("worm")
        second = service.create_session("worm")
        third = service.create_session("worm")
        with self.assertRaisesRegex(ValueError, "expired"):
            service.snapshot(first["sessionId"])
        self.assertEqual(service.snapshot(second["sessionId"])["gameId"], "worm")
        self.assertEqual(service.snapshot(third["sessionId"])["gameId"], "worm")

    def test_session_store_keeps_recently_active_games(self) -> None:
        service = LocalGameService(build_default_registry(), max_sessions=2)
        first = service.create_session("worm")
        second = service.create_session("worm")
        service.snapshot(first["sessionId"])
        service.create_session("worm")
        self.assertEqual(service.snapshot(first["sessionId"])["gameId"], "worm")
        with self.assertRaisesRegex(ValueError, "expired"):
            service.snapshot(second["sessionId"])

    def test_battleship_hides_enemy_fleet_and_completes_against_ai(self) -> None:
        created = self.service.create_session("battleship", {"seed": 41})
        state = created["state"]
        self.assertEqual(state["phase"], "placement")
        self.assertEqual(sum(cell["ship"] for cell in state["playerBoard"]), 17)
        self.assertFalse(any(cell["ship"] for cell in state["enemyBoard"]))
        state = self.service.act(created["sessionId"], "start_battle")
        while state["phase"] == "player_turn":
            row, column = state["suggestedShot"]
            state = self.service.act(
                created["sessionId"], "fire", {"row": row, "column": column}
            )
        self.assertEqual(state["phase"], "finished")
        self.assertIn(state["winner"], {"player", "ai"})
        self.assertLessEqual(state["turn"], 100)
        self.assertTrue(any(cell["ship"] for cell in state["enemyBoard"]))

    def test_battleship_declares_the_scope_of_its_strategy(self) -> None:
        state = self.service.create_session("battleship", {"seed": 83})["state"]
        self.assertIn("cluster-consistent", state["strategyScope"])
        self.assertIn("not a full-fleet posterior optimum", state["strategyScope"])

    def test_mastermind_uses_decimal_candidates_and_tracks_elimination(self) -> None:
        created = self.service.create_session("mastermind", {"seed": 23})
        state = created["state"]
        self.assertEqual(state["candidateCount"], 5040)
        self.assertEqual(state["suggestedGuess"], [0, 1, 2, 3])
        state = self.service.act(
            created["sessionId"],
            "submit_guess",
            {"guess": state["suggestedGuess"]},
        )
        attempt = state["attempts"][0]
        self.assertEqual(attempt["beforeCandidates"], 5040)
        self.assertEqual(
            attempt["eliminated"],
            attempt["beforeCandidates"] - attempt["afterCandidates"],
        )
        self.assertGreater(attempt["eliminated"], 0)

    def test_battleship_rejects_repeat_shots(self) -> None:
        created = self.service.create_session("battleship", {"seed": 17})
        self.service.act(created["sessionId"], "start_battle")
        self.service.act(created["sessionId"], "fire", {"row": 0, "column": 0})
        with self.assertRaisesRegex(ValueError, "same cell"):
            self.service.act(
                created["sessionId"], "fire", {"row": 0, "column": 0}
            )

    def test_battleship_supports_large_boards_and_ship_rotation(self) -> None:
        created = self.service.create_session("battleship", {"seed": 29})
        state = self.service.act(
            created["sessionId"], "set_board_size", {"boardSize": 12}
        )
        self.assertEqual(state["boardSize"], 12)
        self.assertEqual(len(state["playerBoard"]), 144)
        self.assertEqual(len(state["fleet"]), 6)
        self.assertEqual(sum(cell["ship"] for cell in state["playerBoard"]), 23)
        before = state["fleet"][0]["orientation"]
        state = self.service.act(
            created["sessionId"], "rotate_ship", {"shipId": 0}
        )
        self.assertNotEqual(state["fleet"][0]["orientation"], before)
        occupied = [cell for cell in state["playerBoard"] if cell["ship"]]
        self.assertEqual(len(occupied), 23)
        self.assertEqual(len({(cell["row"], cell["column"]) for cell in occupied}), 23)

    def test_blackjack_ace_totals_are_soft_until_ace_must_shrink(self) -> None:
        self.assertEqual(BlackjackSession._hand_value(["A", "6"]), (17, True))
        self.assertEqual(BlackjackSession._hand_value(["A", "6", "K"]), (17, False))
        self.assertEqual(BlackjackSession._hand_value(["A", "A", "9"]), (21, True))

    def test_blackjack_basic_strategy_is_rule_scoped_and_deterministic(self) -> None:
        session = BlackjackSession({"seed": 1})
        session.player_hand = ["10", "6"]
        session.dealer_hand = ["6", "K"]
        self.assertEqual(session._recommendation(), "stand")
        session.dealer_hand = ["10", "6"]
        self.assertEqual(session._recommendation(), "hit")
        session.player_hand = ["5", "6"]
        session.dealer_hand = ["6", "10"]
        self.assertEqual(session._recommendation(), "double")
        session.player_hand = ["A", "7"]
        self.assertEqual(session._recommendation(), "double")
        session.player_hand = ["A", "2", "5"]
        self.assertEqual(session._recommendation(), "stand")

    def test_blackjack_hides_dealer_hole_card_until_settlement(self) -> None:
        created = self.service.create_session("blackjack", {"seed": 6})
        state = created["state"]
        self.assertTrue(state["dealerHoleHidden"])
        self.assertEqual(len(state["dealerHand"]), 1)
        self.assertEqual(state["strategyScope"], "six_deck_s17_no_split_no_surrender_no_counting")
        self.assertIn("ai_play", state["legalActions"])
        state = self.service.act(created["sessionId"], "stand")
        self.assertFalse(state["dealerHoleHidden"])
        self.assertGreaterEqual(len(state["dealerHand"]), 2)

    def test_blackjack_ai_action_always_matches_basic_strategy(self) -> None:
        created = self.service.create_session("blackjack", {"seed": 1})
        state = self.service.act(created["sessionId"], "ai_play")
        self.assertTrue(state["history"][0]["matched"])
        self.assertEqual(state["history"][0]["actor"], "ai")
        self.assertEqual(state["strategyAccuracy"], 1.0)
        self.assertIsNone(state["practiceAccuracy"])
        self.assertEqual(state["practiceDecisions"], 0)
        self.assertFalse(state["history"][0]["practiceAssessed"])

    def test_blackjack_manual_deviation_is_audited(self) -> None:
        created = self.service.create_session("blackjack", {"seed": 6})
        state = created["state"]
        self.assertEqual(state["recommendation"], "stand")
        state = self.service.act(created["sessionId"], "hit")
        self.assertFalse(state["history"][0]["matched"])
        self.assertEqual(state["strategyAccuracy"], 0.0)

    def test_blackjack_practice_accuracy_excludes_normal_mode_actions(self) -> None:
        created = self.service.create_session("blackjack", {"seed": 6})
        state = self.service.act(created["sessionId"], "hit", {"practice": False})
        self.assertEqual(state["practiceDecisions"], 0)
        self.assertIsNone(state["practiceAccuracy"])
        self.assertFalse(state["history"][0]["practiceAssessed"])

    def test_blackjack_practice_action_is_scored_separately(self) -> None:
        created = self.service.create_session("blackjack", {"seed": 1})
        recommendation = created["state"]["recommendation"]
        state = self.service.act(
            created["sessionId"], recommendation, {"practice": True}
        )
        self.assertEqual(state["practiceDecisions"], 1)
        self.assertEqual(state["practiceAccuracy"], 1.0)
        self.assertTrue(state["history"][0]["practiceAssessed"])

    def test_restricted_rps_dominance_cycle_is_zero_sum(self) -> None:
        self.assertEqual(RestrictedRPSSession._payoff("rock", "scissors"), 1)
        self.assertEqual(RestrictedRPSSession._payoff("paper", "rock"), 1)
        self.assertEqual(RestrictedRPSSession._payoff("scissors", "paper"), 1)
        self.assertEqual(RestrictedRPSSession._payoff("rock", "paper"), -1)
        self.assertEqual(RestrictedRPSSession._payoff("rock", "rock"), 0)

    def test_restricted_rps_consumes_public_inventory(self) -> None:
        created = self.service.create_session("restricted-rps", {"seed": 5})
        state = self.service.act(
            created["sessionId"], "play_move", {"move": "rock"}
        )
        self.assertEqual(state["playerInventory"]["rock"], 2)
        self.assertEqual(sum(state["aiInventory"].values()), 8)
        self.assertEqual(state["roundNumber"], 1)

    def test_restricted_rps_strategy_probabilities_normalize(self) -> None:
        created = self.service.create_session("restricted-rps", {"seed": 11})
        state = self.service.act(
            created["sessionId"], "play_move", {"move": "paper"}
        )
        analysis = state["lastAnalysis"]
        self.assertAlmostEqual(sum(analysis["equilibriumDistribution"].values()), 1)
        self.assertAlmostEqual(sum(analysis["finalDistribution"].values()), 1)
        self.assertEqual(
            analysis["finalDistribution"], analysis["equilibriumDistribution"]
        )
        self.assertEqual(analysis["exploitWeight"], 0)
        self.assertEqual(analysis["policy"], "subgame_perfect_minimax")
        self.assertEqual(state["strategyEvidence"], "equilibrium_backed")
        self.assertEqual(state["aiExploitability"], 0)

    def test_restricted_rps_exact_minimax_has_zero_symmetric_value(self) -> None:
        session = RestrictedRPSSession({"seed": 13})
        value, ai_mix, player_mix = session._solve_minimax(
            (3, 3, 3), (3, 3, 3)
        )
        self.assertAlmostEqual(value, 0.0)
        self.assertAlmostEqual(sum(ai_mix), 1.0)
        self.assertAlmostEqual(sum(player_mix), 1.0)

    def test_restricted_rps_solves_continuations_not_inventory_proportions(self) -> None:
        session = RestrictedRPSSession({"seed": 17})
        value, ai_mix, player_mix = session._solve_minimax(
            (0, 1, 1), (0, 0, 2)
        )
        self.assertAlmostEqual(value, -1.0)
        self.assertEqual(ai_mix, (0.0, 1.0, 0.0))
        self.assertEqual(player_mix, (0.0, 0.0, 1.0))
        self.assertNotEqual(ai_mix, (0.0, 0.5, 0.5))

    def test_restricted_rps_match_uses_every_card_once(self) -> None:
        created = self.service.create_session(
            "restricted-rps", {"seed": 19, "copies": 1}
        )
        session_id = created["sessionId"]
        state = created["state"]
        for move in ("rock", "paper", "scissors"):
            state = self.service.act(session_id, "play_move", {"move": move})
        self.assertEqual(state["phase"], "finished")
        self.assertEqual(state["roundNumber"], 3)
        self.assertEqual(sum(state["playerInventory"].values()), 0)
        self.assertEqual(state["playerScore"] + state["aiScore"] + state["draws"], 3)
        review = state["postMatchReview"]
        self.assertGreaterEqual(review["equilibriumSupportedRounds"], 0)
        self.assertLessEqual(review["equilibriumSupportedRounds"], 3)
        self.assertAlmostEqual(sum(review["moveCounts"].values()), 3)
        self.assertGreater(review["averageChosenProbability"], 0)

    def test_e_card_uses_the_asymmetric_dominance_cycle(self) -> None:
        self.assertEqual(ECardSession._outcome("emperor", "citizen"), "player")
        self.assertEqual(ECardSession._outcome("citizen", "slave"), "player")
        self.assertEqual(ECardSession._outcome("slave", "emperor"), "player")
        self.assertEqual(ECardSession._outcome("citizen", "citizen"), "draw")

    def test_e_card_hides_ai_choice_until_player_commits(self) -> None:
        created = self.service.create_session("e-card", {"seed": 7})
        state = created["state"]
        self.assertNotIn("aiHand", state)
        self.assertIsNone(state["lastReveal"])
        self.assertIsNone(state["aiCommittedDuel"])
        self.assertEqual(state["strategyEvidence"], "strong_heuristic")
        self.assertAlmostEqual(
            sum(item["probability"] for item in state["aiTimingForecast"]), 1.0
        )
        self.assertEqual(state["informationSet"]["opponentCardsLeft"], 5)
        state = self.service.act(
            created["sessionId"], "play_card", {"card": "citizen"}
        )
        self.assertIn(state["lastReveal"]["aiCard"], {"citizen", "slave"})

    def test_e_card_commits_before_play_and_adapts_only_across_rounds(self) -> None:
        session = ECardSession({"seed": 3})
        session.ai_committed_duel = 3
        state = session.snapshot()
        self.assertIsNone(state["aiCommittedDuel"])
        session.act("play_card", {"card": "citizen"})
        self.assertEqual(session.last_reveal["aiCard"], "citizen")
        self.assertAlmostEqual(session.last_reveal["aiSpecialProbability"], 0.2)
        session.act("play_card", {"card": "citizen"})
        self.assertAlmostEqual(session.last_reveal["aiSpecialProbability"], 0.25)
        finished = session.act("play_card", {"card": "citizen"})
        self.assertEqual(finished["result"]["aiCommittedDuel"], 3)
        self.assertEqual(finished["roundHistory"][0]["aiCommittedDuel"], 3)

        session.player_special_timings["emperor"] = [2, 2, 2]
        session._start_round()  # Player is slave: Emperor-timing data must not leak across roles.
        self.assertEqual(session.ai_policy_mode, "uniform")
        session._start_round()  # Player is emperor again; AI slave now chases that timing.
        self.assertEqual(session.ai_policy_mode, "chase_player_timing")
        self.assertGreater(session.ai_timing_distribution[1], session.ai_timing_distribution[0])

    def test_e_card_scores_by_winning_role_and_swaps_sides(self) -> None:
        created = self.service.create_session("e-card", {"seed": 17})
        session_id = created["sessionId"]
        state = created["state"]
        while state["phase"] == "playing":
            card = state["playerHand"][0]["card"]
            state = self.service.act(session_id, "play_card", {"card": card})
        expected_points = 5 if state["result"]["winnerRole"] == "slave" else 1
        self.assertEqual(state["result"]["points"], expected_points)
        state = self.service.act(session_id, "next_round")
        self.assertEqual(state["roundNumber"], 2)
        self.assertEqual(state["playerRole"], "slave")
        self.assertEqual(state["aiRole"], "emperor")

    def test_e_card_rejects_a_card_not_in_the_current_hand(self) -> None:
        created = self.service.create_session("e-card", {"seed": 29})
        with self.assertRaises(ValueError):
            self.service.act(
                created["sessionId"], "play_card", {"card": "not-a-card"}
            )

    def test_kuhn_poker_keeps_ai_card_private_until_hand_finishes(self) -> None:
        created = self.service.create_session("kuhn-poker", {"seed": 23})
        state = created["state"]
        self.assertIsNone(state["aiCard"])
        self.assertEqual(len(state["informationSet"]["possibleOpponentCards"]), 2)
        self.assertNotIn(
            state["playerCard"], state["informationSet"]["possibleOpponentCards"]
        )
        self.assertEqual(state["mode"], "basic")
        self.assertEqual(state["strategyEvidence"], "strong_heuristic")
        self.assertEqual(state["playerSeat"], "second")
        self.assertFalse(state["playerIsFirst"])
        self.assertAlmostEqual(state["aiExploitability"], 1 / 9)

        while state["phase"] == "playing":
            action = state["legalActions"][0]
            state = self.service.act(created["sessionId"], action)
        self.assertIn(state["aiCard"], {"J", "Q", "K"})
        self.assertEqual(state["playerScore"] + state["aiScore"], 0)

    def test_kuhn_poker_continues_as_a_scored_multi_hand_match(self) -> None:
        created = self.service.create_session("kuhn-poker", {"seed": 31})
        session_id = created["sessionId"]
        state = created["state"]
        while state["phase"] == "playing":
            state = self.service.act(session_id, state["legalActions"][-1])
        score = state["playerScore"]
        state = self.service.act(session_id, "next_hand")
        self.assertEqual(state["handNumber"], 2)
        self.assertEqual(state["playerScore"], score)
        self.assertFalse(state["playerIsFirst"])
        self.assertIsNone(state["aiCard"])

    def test_kuhn_poker_advanced_mode_uses_exact_gto_from_first_seat(self) -> None:
        created = self.service.create_session(
            "kuhn-poker", {"seed": 37, "mode": "advanced"}
        )
        state = created["state"]
        self.assertEqual(state["mode"], "advanced")
        self.assertEqual(state["strategyEvidence"], "equilibrium_backed")
        self.assertEqual(
            state["strategyScope"],
            "exact_three_card_kuhn_equilibrium_alpha_one_third",
        )
        self.assertEqual(state["aiExploitability"], 0)
        self.assertFalse(state["playerIsFirst"])

    def test_kuhn_poker_rejects_unknown_mode(self) -> None:
        with self.assertRaises(ValueError):
            self.service.create_session("kuhn-poker", {"mode": "impossible"})

    def test_kuhn_poker_rejects_actions_outside_the_information_set(self) -> None:
        created = self.service.create_session("kuhn-poker", {"seed": 41})
        legal = set(created["state"]["legalActions"])
        illegal = next(action for action in ("bet", "call", "fold") if action not in legal)
        with self.assertRaises(ValueError):
            self.service.act(created["sessionId"], illegal)

    def test_goofspiel_completes_thirteen_rounds_without_live_advice(self) -> None:
        ranks = list(range(1, 14))
        for mode in ("basic", "advanced"):
            with self.subTest(mode=mode):
                created = self.service.create_session("goofspiel", {"seed": 47, "mode": mode})
                state = created["state"]
                self.assertEqual(state["mode"], mode)
                self.assertEqual(state["strategyEvidence"], "heuristic")
                self.assertEqual(state["roundsTotal"], 13)
                self.assertEqual(state["playerCards"], ranks)
                self.assertEqual(state["aiCards"], ranks)
                self.assertTrue(state["informationSet"]["aiCurrentBidHidden"])
                self.assertNotIn("recommendedBid", state)
                self.assertNotIn("advisorDistribution", state)
                self.assertNotIn("aiExploitability", state)
                self.assertNotIn("prizeOrder", state)
                self.assertIsNone(state["lastRound"])
                for card in ranks:
                    previous = state
                    state = self.service.act(created["sessionId"], "bid", {"card": card})
                    last = state["lastRound"]
                    self.assertEqual(last["pointsAtStake"], previous["pointsAtStake"])
                    self.assertNotIn(card, state["playerCards"])
                    self.assertIn(last["aiBid"], previous["aiCards"])
                    self.assertNotIn(last["aiBid"], state["aiCards"])
                    self.assertEqual(
                        state["playerScore"] + state["aiScore"]
                        + state["carriedPoints"] + state["unclaimedPoints"],
                        sum(row["prize"] for row in state["history"]),
                    )
                    if state["phase"] == "bidding":
                        self.assertEqual(state["pointsAtStake"], state["currentPrize"] + last["carriedPoints"])
                self.assertEqual(state["phase"], "finished")
                self.assertEqual(len(state["history"]), 13)
                self.assertEqual(sorted(row["prize"] for row in state["history"]), ranks)
                self.assertEqual(sorted(row["aiBid"] for row in state["history"]), ranks)
                self.assertIn(state["winner"], {"player", "ai", "tie"})
                self.assertFalse(state["informationSet"]["aiCurrentBidHidden"])
                restarted = self.service.act(created["sessionId"], "new_match")
                self.assertEqual(restarted["playerCards"], ranks)
                self.assertEqual(restarted["history"], [])
                self.assertEqual(restarted["unclaimedPoints"], 0)

    def test_goofspiel_carries_ties_and_locks_the_bid_before_player_acts(self) -> None:
        with patch.object(GoofspielGameSession, "_choose_ai_bid", lambda session: session.ai_cards[0]):
            created = self.service.create_session("goofspiel", {"seed": 53})
            session_id, initial = created["sessionId"], created["state"]
            with self.assertRaises(ValueError):
                self.service.act(session_id, "bid", {"card": 14})
            state = self.service.act(session_id, "bid", {"card": 1})
            self.assertEqual(state["lastRound"]["outcome"], "tie")
            self.assertEqual(state["carriedPoints"], initial["currentPrize"])
            self.assertEqual(state["pointsAtStake"], initial["currentPrize"] + state["currentPrize"])
            with self.assertRaises(ValueError):
                self.service.act(session_id, "bid", {"card": 1})
            after_win = self.service.act(session_id, "bid", {"card": 3})
            self.assertEqual(after_win["lastRound"]["aiBid"], 2)
            self.assertEqual(after_win["playerScore"], state["pointsAtStake"])
            self.assertEqual(after_win["carriedPoints"], 0)
            for card in [2, *range(4, 14)]:
                after_win = self.service.act(session_id, "bid", {"card": card})
            self.assertEqual(after_win["lastRound"]["outcome"], "tie")
            self.assertGreater(after_win["unclaimedPoints"], after_win["lastRound"]["prize"])
            self.assertEqual(after_win["carriedPoints"], 0)

        first = self.service.create_session("goofspiel", {"seed": 59, "mode": "advanced"})
        second = self.service.create_session("goofspiel", {"seed": 59, "mode": "advanced"})
        bid_a = self.service.act(first["sessionId"], "bid", {"card": 1})["lastRound"]["aiBid"]
        bid_b = self.service.act(second["sessionId"], "bid", {"card": 13})["lastRound"]["aiBid"]
        self.assertEqual(bid_a, bid_b)

    def test_goofspiel_rejects_unknown_mode(self) -> None:
        with self.assertRaises(ValueError):
            self.service.create_session("goofspiel", {"mode": "impossible"})

    def test_large_battleship_uses_symmetric_two_shot_salvos(self) -> None:
        created = self.service.create_session("battleship", {"seed": 101})
        session_id = created["sessionId"]
        state = self.service.act(
            session_id, "set_board_size", {"boardSize": 15}
        )
        self.assertEqual(state["salvoSize"], 2)
        state = self.service.act(session_id, "start_battle")
        first = state["suggestedShot"]
        state = self.service.act(
            session_id, "fire", {"row": first[0], "column": first[1]}
        )
        self.assertEqual(state["shotsRemainingInVolley"], 1)
        self.assertEqual(state["history"][-1]["aiShots"], [])
        second = state["suggestedShot"]
        state = self.service.act(
            session_id, "fire", {"row": second[0], "column": second[1]}
        )
        self.assertEqual(len(state["history"][-1]["aiShots"]), 2)
        self.assertEqual(state["volleyNumber"], 2)
        self.assertIn(state["lastAiAnalysis"]["searchMode"], {"hunt", "target"})
        self.assertEqual(len(state["lastAiAnalysis"]["volleyShots"]), 2)

    def test_case_value_stays_hidden_until_opened_or_finished(self) -> None:
        created = self.service.create_session("cases", {"seed": 7})
        session_id = created["sessionId"]
        state = self.service.act(session_id, "choose_case", {"caseId": 4})
        chosen = next(case for case in state["cases"] if case["id"] == 4)
        self.assertNotIn("value", chosen)
        self.assertNotIn("seed", state)

    def test_six_reveals_trigger_first_banker_offer(self) -> None:
        created = self.service.create_session(
            "cases", {"seed": 11, "riskTolerance": 100_000}
        )
        session_id = created["sessionId"]
        self.service.act(session_id, "choose_case", {"caseId": 1})
        for case_id in range(2, 8):
            state = self.service.act(session_id, "open_case", {"caseId": case_id})
        self.assertEqual(state["phase"], "offer")
        self.assertEqual(state["legalActions"], ["deal", "no_deal", "counter_offer"])
        self.assertIsNotNone(state["offer"])
        self.assertIsNotNone(state["metrics"])
        self.assertLess(state["offer"], state["metrics"]["expectedValue"])
        self.assertGreaterEqual(state["metrics"]["riskAdjustedValue"], 0)
        self.assertEqual(
            len([case for case in state["cases"] if case["status"] == "opened"]), 6
        )

    def test_accepting_offer_finishes_game(self) -> None:
        created = self.service.create_session("cases", {"seed": 13})
        session_id = created["sessionId"]
        self.service.act(session_id, "choose_case", {"caseId": 1})
        for case_id in range(2, 8):
            state = self.service.act(session_id, "open_case", {"caseId": case_id})
        offer = state["offer"]
        finished = self.service.act(session_id, "deal")
        self.assertEqual(finished["phase"], "finished")
        self.assertEqual(finished["legalActions"], [])
        self.assertEqual(finished["payout"], offer)

    def test_case_game_allows_only_one_counter_offer_and_continues_after_rejection(self) -> None:
        session = CaseGameSession({"seed": 13, "riskTolerance": 100_000})
        session.act("choose_case", {"caseId": 1})
        for case_id in range(2, 8):
            state = session.act("open_case", {"caseId": case_id})
        session._counter_ceiling = state["offer"]
        state = session.act("counter_offer", {"amount": state["offer"] + 1})
        self.assertEqual(state["phase"], "opening")
        self.assertTrue(state["counterOfferUsed"])
        self.assertFalse(state["counterOfferAvailable"])
        self.assertEqual(state["history"][-1]["kind"], "counter_rejected")

    def test_rejecting_every_offer_reaches_chosen_case_payout(self) -> None:
        created = self.service.create_session("cases", {"seed": 17})
        session_id = created["sessionId"]
        state = self.service.act(session_id, "choose_case", {"caseId": 26})
        while state["phase"] != "finished":
            if state["phase"] == "opening":
                case_id = next(
                    case["id"] for case in state["cases"] if case["status"] == "closed"
                )
                state = self.service.act(session_id, "open_case", {"caseId": case_id})
            else:
                self.assertGreater(sum(prize["remaining"] for prize in state["prizeBoard"]), 1)
                state = self.service.act(session_id, "no_deal")
        chosen = next(case for case in state["cases"] if case["id"] == 26)
        self.assertEqual(state["payout"], chosen["value"])
        self.assertEqual(state["result"]["kind"], "kept_case")
        self.assertIsNotNone(state["payout"])
        self.assertEqual(
            len([case for case in state["cases"] if case["status"] == "opened"]), 25
        )

    def test_illegal_action_is_rejected(self) -> None:
        created = self.service.create_session("cases", {"seed": 19})
        with self.assertRaises(ValueError):
            self.service.act(created["sessionId"], "deal")

    def test_pirate_accepts_equivalent_optimum_but_does_not_credit_rejected_plan(self) -> None:
        equivalent = self.service.create_session("pirates", {"pirates": 4, "gold": 1})
        state = self.service.act(equivalent["sessionId"], "submit_proposal", {"allocation": [0, 0, 1, 0]})
        self.assertTrue(state["passed"])
        self.assertTrue(state["matchesOptimal"])
        impossible = self.service.create_session("pirates", {"pirates": 3, "gold": 0})
        state = self.service.act(impossible["sessionId"], "submit_proposal", {"allocation": [0, 0, 0]})
        self.assertFalse(state["passed"])
        self.assertFalse(state["matchesOptimal"])
        self.assertIsNone(state["optimalAllocation"])

    def test_pirate_allocations_reject_fractional_coins(self) -> None:
        created = self.service.create_session("pirates", {"pirates": 5, "gold": 100})
        with self.assertRaisesRegex(ValueError, "whole coins"):
            self.service.act(
                created["sessionId"],
                "submit_proposal",
                {"allocation": [97.5, 1.5, 1, 0, 0]},
            )

    def test_discrete_game_inputs_reject_fractional_values(self) -> None:
        with self.assertRaisesRegex(ValueError, "whole number"):
            self.service.create_session("worm", {"holes": 5.5})
        worm = self.service.create_session("worm", {"holes": 5})
        with self.assertRaisesRegex(ValueError, "whole number"):
            self.service.act(worm["sessionId"], "check_hole", {"holeId": 2.5})
        liar = self.service.create_session("liars-dice", {"dice": 5})
        with self.assertRaisesRegex(ValueError, "whole number"):
            self.service.act(
                liar["sessionId"], "raise_bid", {"quantity": 1.5, "face": 2}
            )

    def test_liars_dice_ai_uses_its_own_private_hand(self) -> None:
        session = LiarDiceSession({"seed": 7, "dice": 5})
        session.player_dice = [1, 2, 3, 6, 6]
        session.ai_dice = [2, 3, 4, 5, 5]
        session.current_bid = (3, 6)
        session.history = []
        session.phase = "bidding"
        session.turn = "ai"
        session._ai_response()
        self.assertEqual(session.history[0]["action"], "challenge")

    def test_liars_dice_maximum_bid_has_only_challenge(self) -> None:
        session = LiarDiceSession({"seed": 4, "dice": 2})
        state = session.act("raise_bid", {"quantity": 3, "face": 6})
        self.assertEqual(state["currentBid"], [4, 6])
        self.assertEqual(state["legalActions"], ["challenge"])
        self.assertIsNone(state["minimumBid"])
        self.assertEqual(session.act("challenge", {})["phase"], "finished")

    def test_one_die_liars_dice_activates_only_certified_cfr_policy(self) -> None:
        created = self.service.create_session(
            "liars-dice", {"mode": "epsilon-gto", "dice": 1, "seed": 7}
        )
        state = created["state"]
        self.assertEqual(state["dicePerPlayer"], 1)
        self.assertEqual(state["strategyEvidence"], "epsilon_equilibrium_backed")
        self.assertTrue(state["cfrCertification"]["passed"])
        self.assertLess(state["aiExploitability"], 0.01)
        self.assertTrue(state["independentEvaluation"]["passed"])
        self.assertEqual(state["promotion"]["level"], "independently_checked")
        self.assertTrue(state["promotion"]["epsilon_gto_runtime_allowed"])
        self.assertEqual(
            set(state["cfrCertification"]["evaluation"]),
            {
                "nash_conv",
                "exploitability",
                "player_0_deviation_gain",
                "player_1_deviation_gain",
                "maximum_unilateral_deviation_gain",
            },
        )
        state = self.service.act(
            created["sessionId"], "raise_bid", {"quantity": 1, "face": 2}
        )
        self.assertTrue(
            all("cfrDistribution" not in item for item in state["history"])
        )
        if state["phase"] == "bidding":
            self.assertEqual(state["currentBid"], [1, 3])

    def test_one_die_liars_dice_enforces_the_certified_raise_tree(self) -> None:
        created = self.service.create_session(
            "liars-dice", {"mode": "epsilon-gto", "dice": 1, "seed": 9}
        )
        with self.assertRaises(ValueError):
            self.service.act(
                created["sessionId"], "raise_bid", {"quantity": 2, "face": 1}
            )
        with self.assertRaises(ValueError):
            self.service.create_session(
                "liars-dice", {"mode": "epsilon-gto", "dice": 5}
            )

    def test_liars_dice_keeps_ai_private_confidence_hidden_until_settlement(self) -> None:
        session = LiarDiceSession({"seed": 23, "dice": 5})
        session.ai_dice = [1, 1, 2, 3, 4]
        session.current_bid = (1, 2)
        session.history = []
        session.turn = "ai"
        session._ai_response()
        active = session.snapshot()
        self.assertEqual(active["phase"], "bidding")
        self.assertNotIn("confidence", active["history"][0])
        self.assertNotIn("evaluatedBid", active["history"][0])
        self.assertNotIn("confidence", active["informationSet"]["publicHistory"][0])
        self.assertIsNone(active["postRoundDecisionAudit"])

        finished = session.act("challenge", {})
        self.assertEqual(finished["phase"], "finished")
        self.assertNotIn("confidence", finished["history"][0])
        self.assertEqual(len(finished["postRoundDecisionAudit"]), 1)
        self.assertEqual(finished["postRoundDecisionAudit"][0]["bid"], [1, 2])
        self.assertGreaterEqual(
            finished["postRoundDecisionAudit"][0]["privateConfidence"], 0
        )
        self.assertLessEqual(
            finished["postRoundDecisionAudit"][0]["privateConfidence"], 1
        )

    def test_liars_dice_reveals_ai_dice_then_continues_with_scores(self) -> None:
        session = LiarDiceSession({"seed": 17, "dice": 5})
        self.assertIsNone(session.snapshot()["aiDice"])
        finished = session.act("raise_bid", {"quantity": 10, "face": 6})
        self.assertEqual(finished["phase"], "finished")
        self.assertEqual(finished["aiDice"], sorted(session.ai_dice))
        self.assertEqual(finished["legalActions"], ["new_round"])
        score = (finished["playerScore"], finished["aiScore"])

        continued = session.act("new_round", {})
        self.assertEqual(continued["phase"], "bidding")
        self.assertEqual(continued["roundNumber"], 2)
        self.assertIsNone(continued["aiDice"])
        self.assertEqual(
            (continued["playerScore"], continued["aiScore"]), score
        )

    def test_health_endpoint_identifies_running_aip_server(self) -> None:
        server = ThreadingHTTPServer(("127.0.0.1", 0), AIPRequestHandler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            connection = HTTPConnection("127.0.0.1", server.server_port, timeout=2)
            connection.request("GET", "/api/health")
            response = connection.getresponse()
            self.assertEqual(response.getheader("X-Content-Type-Options"), "nosniff")
            self.assertEqual(response.getheader("Referrer-Policy"), "no-referrer")
            self.assertIn(
                "frame-ancestors 'none'",
                response.getheader("Content-Security-Policy"),
            )
            self.assertNotIn(
                "unsafe-inline", response.getheader("Content-Security-Policy")
            )
            payload = json.loads(response.read())
            connection.close()
            self.assertEqual(payload["status"], "ok")
            self.assertEqual(payload["application"], "aip-game-lobby")
            self.assertEqual(payload["apiVersion"], API_VERSION)
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)

    def test_request_reader_accepts_a_small_json_object(self) -> None:
        body = b'{"gameId":"worm"}'
        handler = object.__new__(AIPRequestHandler)
        handler.headers = {"Content-Length": str(len(body))}
        handler.rfile = io.BytesIO(body)
        self.assertEqual(handler._read_json(), {"gameId": "worm"})

    def test_request_reader_rejects_invalid_body_sizes_before_reading(self) -> None:
        for length in (-1, MAX_REQUEST_BYTES + 1):
            with self.subTest(length=length):
                handler = object.__new__(AIPRequestHandler)
                handler.headers = {"Content-Length": str(length)}
                handler.rfile = io.BytesIO(b"{}")
                with self.assertRaisesRegex(ValueError, "between 0"):
                    handler._read_json()

    def test_local_static_assets_are_always_revalidated(self) -> None:
        headers = []
        handler = object.__new__(AIPRequestHandler)
        handler.send_response = lambda status: None
        handler.send_header = lambda name, value: headers.append((name, value))
        handler.end_headers = lambda: None
        handler.wfile = io.BytesIO()
        handler._static("app.js")
        self.assertIn(("Cache-Control", "no-cache"), headers)
        for item in SECURITY_HEADERS.items():
            self.assertIn(item, headers)

    def test_lobby_assets_include_language_and_github_navigation(self) -> None:
        html = files("aip.ui").joinpath("static/index.html").read_text()
        script = files("aip.ui").joinpath("static/app.js").read_text()
        self.assertIn("https://github.com/Y36366363/Asymmetric_Information_Puzzles", html)
        self.assertIn('id="languageEn"', html)
        self.assertIn('class="language-switch" role="group"', html)
        self.assertIn('id="languageZh" class="active" aria-pressed="true"', html)
        self.assertIn('id="languageEn" aria-pressed="false"', html)
        self.assertIn('en: {', script)
        self.assertIn('writePreference("aip-language"', script)
        self.assertIn('$("#languageZh").setAttribute("aria-pressed"', script)
        self.assertIn("try { return window.localStorage.getItem(key); }", script)
        self.assertIn("new AbortController()", script)
        self.assertIn('window.addEventListener("hashchange"', script)
        self.assertIn('window.history.replaceState(null, "", "#lobby")', script)
        self.assertIn('window.requestAnimationFrame(() => $("#rulesClose").focus())', script)
        self.assertIn('event.key !== "Tab"', script)
        self.assertIn("function syncModalState()", script)
        self.assertIn('document.body.classList.toggle("modal-open", hasModal)', script)
        self.assertIn('document.querySelector("main").inert = hasModal', script)
        self.assertIn('http-equiv="Content-Security-Policy"', html)
        self.assertNotIn("unsafe-inline", html)
        self.assertNotIn("style=", script)
        self.assertNotIn(".style.", script)
        self.assertIn('id="pursuitRoutes"', script)
        self.assertIn("<progress", script)
        self.assertIn("setOperationPending", script)
        self.assertIn('id="operationStatus"', html)
        self.assertIn('id="pokerBasicMode"', html)
        self.assertIn('id="pokerAdvancedMode"', html)
        self.assertIn('class="difficulty-control active" id="blackjackNormalMode" aria-pressed="true"', html)
        self.assertIn('class="difficulty-control" id="blackjackPracticeMode" aria-pressed="false"', html)
        self.assertIn('id="blackjackModeDescription"', html)
        self.assertEqual(html.count('class="mode-contract'), 4)
        self.assertIn('aria-describedby="blackjackModeDescription"', html)
        self.assertIn('aria-describedby="pokerModeDescription"', html)
        self.assertIn('aria-describedby="goofModeDescription"', html)
        self.assertIn('writePreference("aip-kuhn-poker-mode"', script)
        self.assertIn('button.disabled = pending', script)
        self.assertIn('$("#pokerModeSwitch").setAttribute("aria-label"', script)
        self.assertIn('$("#goofModeSwitch").setAttribute("aria-label"', script)
        self.assertIn('pokerMode = currentState.mode;\n      writePreference', script)
        self.assertIn('goofspielMode = currentState.mode;\n      writePreference', script)
        self.assertNotIn('pokerMode = "advanced";', script)
        self.assertNotIn('goofspielMode = "advanced";', script)
        self.assertIn('$("#blackjackNormalMode").setAttribute("aria-pressed"', script)
        self.assertIn("Decide first; the correct play appears afterward", script)
        self.assertIn('const audit = blackjackPracticeMode && item.practiceAssessed', script)
        self.assertIn('state.practiceAccuracy', script)
        self.assertIn('{ practice: blackjackPracticeMode }', script)
        self.assertIn('function renderModeContract(selector, details)', script)
        self.assertIn('changes: "改变内容"', script)
        self.assertIn('applies: "生效时机"', script)
        self.assertIn('score: "成绩处理"', script)
        self.assertIn('Selecting it immediately starts a new match', script)
        self.assertIn('Normal decisions do not enter Practice accuracy', script)
        self.assertIn("最佳回应可达 +1/6 筹码/局", script)

    def test_pages_workflow_verifies_docs_before_fast_forward_publish(self) -> None:
        workflow = (
            Path(__file__).parents[1] / ".github/workflows/sync-pages.yml"
        ).read_text()
        self.assertIn("branches: [main]", workflow)
        self.assertNotIn("    paths:", workflow)
        self.assertIn("git diff --exit-code -- docs", workflow)
        self.assertIn(
            'published_tree="$(git rev-parse origin/gh-pages^{tree})"', workflow
        )
        self.assertIn('git commit-tree "$docs_tree" -p origin/gh-pages', workflow)
        self.assertIn('git push origin "$deploy_sha:gh-pages"', workflow)
        self.assertIn("cancel-in-progress: false", workflow)
        self.assertNotIn("--force", workflow)

    def test_kuhn_poker_prompt_respects_the_players_private_card(self) -> None:
        script = files("aip.ui").joinpath("static/app.js").read_text()
        self.assertIn("this AI bet can only come from K", script)
        self.assertIn("this AI bet can only be a J bluff", script)

    def test_detail_case_numbers_follow_the_difficulty_order(self) -> None:
        html = files("aip.ui").joinpath("static/index.html").read_text()
        script = files("aip.ui").joinpath("static/app.js").read_text()
        case_keys = [
            "caseEyebrow",
            "blackjackEyebrow",
            "rpsEyebrow",
            "mastermindEyebrow",
            "guessWhoEyebrow",
            "pursuitEyebrow",
            "battleshipEyebrow",
            "eCardEyebrow",
            "pirateEyebrow",
            "loveLetterEyebrow",
            "investmentEyebrow",
            "pokerEyebrow",
            "liarEyebrow",
            "goofspielEyebrow",
            "wormEyebrow",
        ]
        for number, key in enumerate(case_keys, start=1):
            with self.subTest(key=key):
                case_number = f"CASE {number:02d}"
                self.assertIn(f'data-i18n="{key}">{case_number}', html)
                self.assertEqual(script.count(f'{key}: "{case_number}'), 2)

    def test_worm_position_is_hidden_while_playing(self) -> None:
        created = self.service.create_session("worm", {"seed": 5})
        state = created["state"]
        self.assertEqual(state["phase"], "playing")
        self.assertEqual(state["mode"], "adversarial")
        self.assertFalse(any(hole["worm"] for hole in state["holes"]))
        self.assertNotIn("seed", state)

    def test_guaranteed_sequence_beats_adversarial_worm_on_last_check(self) -> None:
        created = self.service.create_session("worm", {"mode": "adversarial"})
        session_id = created["sessionId"]
        state = created["state"]
        strategy = state["strategy"]
        for index, hole_id in enumerate(strategy):
            state = self.service.act(session_id, "check_hole", {"holeId": hole_id})
            if index < len(strategy) - 1:
                self.assertEqual(state["phase"], "playing")
        self.assertEqual(state["phase"], "finished")
        self.assertEqual(state["turn"], len(strategy))
        self.assertTrue(any(hole["worm"] for hole in state["holes"]))
        self.assertTrue(state["history"][-1]["guaranteed"])
        self.assertIsNone(state["suggestedHole"])
        self.assertEqual(state["legalActions"], [])

    def test_repeated_wrong_check_never_catches_smart_worm(self) -> None:
        created = self.service.create_session("worm")
        state = created["state"]
        for _ in range(20):
            state = self.service.act(
                created["sessionId"], "check_hole", {"holeId": 1}
            )
        self.assertEqual(state["phase"], "playing")
        self.assertEqual(state["turn"], 20)
        self.assertFalse(state["followedStrategy"])

    def test_optimal_pirate_proposal_passes_and_is_recognized(self) -> None:
        created = self.service.create_session("pirates")
        session_id = created["sessionId"]
        self.assertIsNone(created["state"]["optimalAllocation"])
        result = self.service.act(
            session_id, "submit_proposal", {"allocation": [98, 0, 1, 0, 1]}
        )
        self.assertTrue(result["passed"])
        self.assertEqual(result["yesVotes"], 3)
        self.assertTrue(result["matchesOptimal"])
        self.assertEqual(result["legalActions"], [])

    def test_greedy_pirate_proposal_is_rejected_and_proposer_dies(self) -> None:
        created = self.service.create_session("pirates")
        result = self.service.act(
            created["sessionId"],
            "submit_proposal",
            {"allocation": [100, 0, 0, 0, 0]},
        )
        self.assertFalse(result["passed"])
        self.assertFalse(result["realizedAlive"][0])
        self.assertEqual(sum(result["realizedAllocation"]), 100)

    def test_pirate_proposal_must_allocate_every_coin(self) -> None:
        created = self.service.create_session("pirates")
        with self.assertRaises(ValueError):
            self.service.act(
                created["sessionId"],
                "submit_proposal",
                {"allocation": [90, 0, 1, 0, 1]},
            )

    def test_worm_miss_updates_public_information_set(self) -> None:
        created = self.service.create_session("worm", {"seed": 0})
        state = self.service.act(created["sessionId"], "check_hole", {"holeId": 2})
        if state["phase"] == "playing":
            self.assertNotIn(1, state["possiblePositions"])
            self.assertEqual(state["turn"], 1)


if __name__ == "__main__":
    unittest.main()
