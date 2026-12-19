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

## Bidirectional controls and the value of one repair

This [separate offline extension](../../../configs/observation_partition_2026-12-17.json) leaves the original forward-only replay unchanged.

```sh
mkdir -p output
PYTHONPATH=src python scripts/audit_observation_partitions.py --singles output/singles.jsonl > output/partitions.json
PYTHONPATH=src python -m pytest -q tests/test_observation_partitions.py tests/test_goofspiel_opening_repairs.py
```

The [reference report](../../results/observation_partition_2026-12-17.json) includes witnesses, the digest of the exact 4,056-row export and full-tree best responses for selected repairs. The tests independently recompute every single repair from terminal scores. A separate normal-form LP checks all 24 single and 60 double opening repairs by enumerating complete reply plans. The full-game controls count unordered pairs of decision histories for the same actor, including histories of zero equilibrium reach. A split separates histories that should be indistinguishable. A merge erases a permitted distinction.

| Control | Dice splits / merges | Four-round splits / merges |
|---|---:|---:|
| Original or injectively renamed | 0 / 0 | 0 / 0 |
| Hide a legal observation | 0 / 31,320 | 0 / 96 |
| Exchange observations at fixed class count | 5,220 / 5,220 | 24 / 24 |
| Reveal an independent bit to player 1 | 6,480 / 0 | 29,440 / 0 |

The bit is drawn in both arms of a separate, doubled domain. Lifting the original policies and checking both best responses preserves values 0.5 and 0 within numerical tolerance. Agreement of both relations establishes the same partition on the supplied histories. It cannot establish that the reference rules are correct, that an external domain is exhaustive, or that field names and meanings agree.

In four-round Goofspiel start with every pending bid visible, worth −2 to player 0. Force player 1 to use one distribution for a single pair of bids at one precise public history and prize. Reoptimize both players with all other leaks retained. Of 4,056 such repairs, 97 increase the initial value. In 1,605 of the 3,959 zero-gain cases the conditional value still improves. The largest gain is 3/8 at opening prize 3 for bids 1 and 3. The previously studied opening prize 1, bids 1 and 2, gains 3/16.

The 60 two-edge comparisons cover pairs within one opening prize. Overlapping equalities imply a third equality by transitivity. At prize 1, joining bids 1 and 4 or 2 and 4 individually gains zero, but joining all three gains 3/16. Disjoint equalities can also have subadditive effects because player 0 can select the best block. Single-repair values depend on the starting partition and cannot be summed to recover the full two-point gap.

## Which distinctions are necessary?

The [information necessity replication](information_necessity.md) compares root minimax, current-prize minimax and subgame perfection on three through five rounds. It includes [the 4,056 pair IDs](../../results/goofspiel_necessity_2026-12-19/pairs4.csv), a fourth equilibrium that eliminates a misleading shared distinction, and the minimum number of distinctions achievable by one SPE. In four rounds the latter is 2,409, while only 2,386 specific pairs are distinguished by every SPE.
