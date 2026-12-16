# When Local Checks Pass

Research artifacts for *When Local Checks Pass: Auditing LLM-Generated Observation Models for Imperfect-Information Games*.

The repo provides two controlled observation-leakage experiments and an offline replay of language-model development diagnostics. The reproduction checks refer to the finite rules and frozen observation references described below.

## Reproduce the evidence

Run these commands from the root of the repository with Python 3.12.

```sh
python3.12 -m venv .venv
. .venv/bin/activate
python -m pip install -r requirements/verification.txt
mkdir -p output
PYTHONPATH=src python scripts/replay_workshop_evidence.py > output/workshop-replay.json
```

Expected output has `"passed": true`. Installing the [pinned dependencies](../../../requirements/verification.txt) can use a local wheelhouse or a package index. The [replay script](../../../scripts/replay_workshop_evidence.py) then runs without network access, a provider SDK, or model API credentials. It recomputes both game comparisons and rescores the archived replies. The [reference replay report](replay_report.json) records a run on the frozen evidence at `dac8dc5`. The source records stay in their original locations.

## Evidence index

| Experiment | Expected replay outcome | Frozen record |
|---|---|---|
| One-die Liar's Dice | Exposing both dice to the acting player changes player 0's value from 0.5 to 1.0. Violated observation pairs change from 0/5,220 to 5,220/5,220. | [Dice experiment](../../results/one_die_private_information_semantic_audit_2026-10-16.json) |
| Four-round Goofspiel | Showing player 0's pending bid to player 1 changes player 0's value from 0 to −2 prize points. Violated pairs change from 0/4,056 to 4,056/4,056. | [Goofspiel experiment](../../results/goofspiel_four_round_commitment_value_2026-12-08.json) |
| Local observation checking | Of 19 reference-incorrect generated tables, 12 survive local checks. The single-cell perturbations constitute a separate control population. | [Local-check results](../../results/gamespec_local_checker_audit_v9_2026-10-31.json) |
| Full-table repair | In the Luna semantic-excerpt condition, 17 of 24 replies have a correct proposal and a wrong table. | [Repair results](../../results/gamespec_feedback_repair_v11_2026-11-03/comparison.json) · [Cell-level audit](../../results/gamespec_cell_audit_v12_2026-11-05.json) |
| Luna patch diagnostic | The patch format repairs 0 of 18 assigned wrong tables. Full-table rewriting repairs 4 of 18. | [Patch results](../../results/gamespec_patch_diagnostic_v12_2026-11-06/comparison.json) |
| Matched Sol patch confirmation | The transport stopped on the first connection attempt, with 72 assignments and zero scorable replies. | [Stop record](../../results/gamespec_sol_patch_confirmation_2026-12-10/comparison.json) |

Both game experiments check equilibrium independently within each game adapter. The observation audit checks that histories with equal reference observations share one candidate information set. Its guarantee depends on the histories and observations declared in the reference. The language-model data describe the archived development cases, with technical repeats within rule pairs.

When citing these artifacts, use the commit-specific link to this directory for the version used in the paper. See the repository's [license](../../../LICENSE).

## What can a missed permission change?

Run `PYTHONPATH=src python scripts/probe_workshop_visibility.py` to trace all 12 missed development tables to their archived replies. This separate, post-hoc example holds other observations fixed. At the second decision, player 0 guesses a fair bit represented by the single field whose visibility to that player was wrong. A correct guess earns one point. The script enumerates all four deterministic action maps and checks the optimum by grouping indistinguishable worlds.

- Five tables hide a revealed label. A constant guess remains playable and earns 0.5. Using the permitted observation earns 1.
- Seven tables expose a private handbook. The modeled optimum earns 1 and requires an illegal distinction. The best legal guess earns 0.5.
- With a fixed target of zero, every version earns 1. The same permission errors can have no effect on value.

The two rules supply the visibility errors. The prior and payoff are illustrative. These repeats do not measure losses in the two full games. Only player 0 acts in this example. Two tables also remove player 1's handbook access, which the script records separately.
