# AIP — Asymmetric Information Puzzles

AIP is an open-source research framework and bilingual game lab for imperfect-information games. It checks what each player is allowed to observe, then uses exact or independently evaluated strategies to study how those information rules affect play.

[Play online / 在线游玩](https://y36366363.github.io/Asymmetric_Information_Puzzles/) · [Research evidence](research/claim_evidence_index.json) · [Game and CLI guide](research/GAME_AND_CLI_GUIDE.md) · [Development log](research/DEVELOPMENT_LOG.md)

## Research highlights

- **Observation audits.** GameSpec declares public and private fields and generates pairs of histories that a player should observe identically. The check detects forbidden distinctions relative to the declared reference and covered histories. [Cross-game audit](research/results/game_spec_observation_slice_2026-10-17.json)
- **Equilibrium verification.** Exact methods include sequence-form linear programming and dynamic programming. A shared training framework supports Vanilla CFR, CFR+, DCFR, and external-sampling MCCFR. Independent best-response evaluations measure exploitability within the specified game. [Evaluator](research/independent_sequence_form_certification_2026-09-13.md) · [Trainer](research/composable_regret_minimization_2026-09-13.md)
- **LLM model diagnostics.** In an archived development panel, local checks missed 12 of 19 incorrect observation tables. Separate reference checks compare the full table and individual witnesses, so a valid witness carries evidence about the change it describes. [Diagnostic report](research/results/gamespec_local_checker_audit_v9_2026-10-31.json)

## Two controlled information leaks

Both versions of each game pass their model-internal best-response checks. The declared observation audit detects the injected leaks.

| Research game | Injected disclosure | Player 0 equilibrium value | Observation violations |
| --- | --- | ---: | ---: |
| [One-die Liar’s Dice](research/results/one_die_private_information_semantic_audit_2026-10-16.json) | The acting player sees both dice | 0.5 → 1.0 | 0 → 5,220 |
| [Four-card Goofspiel](research/results/goofspiel_four_round_commitment_value_2026-12-08.json) | Player 1 sees player 0’s pending bid | 0 → −2 points | 0 → 4,056 |

The four-card benchmark discards tied prizes. The playable 13-card Secret Bidding mode carries tied prizes forward and uses heuristic opponents.

## Run locally

From the repository root with Python 3.10 or later.

```sh
PYTHONPATH=src python -m aip play
```

## Verify the project

The pinned verification environment uses Python 3.12 and Node.js 22. It checks solvers, the browser runtime, and archived evidence consistency without model API credentials.

```sh
python -m pip install -r requirements/verification.txt
python scripts/verify.py
```

[MIT License](LICENSE) · [License and trademark notice](research/GAME_AND_CLI_GUIDE.md#license-and-trademark-notice)
