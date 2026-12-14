# AIP development log

Historical updates from July to October 2026. For the current project and verification entry points, see the [README](../README.md).

## Updates 10/15/2026

- **Average-policy observations now have an independent stratified path** —
  Extra opponent-policy passes use exact private-histogram marginals and a
  separate RNG, while regret updates and training visits remain unchanged.
- **The four-replica bounded confirmation passed** — On a new seed, raw
  observation coverage increased from 26.61% to 32.67%; fallback fell from
  73.39% to 67.33%. Independent exploitability changed from `0.10059` to
  `0.10363`, within the frozen noninferiority margin.
- **This is mechanism validation, not GTO certification** — A full 16-epoch
  paired study is preregistered but untrained. Runtime ε-GTO stays disabled.
  [Read the observation-stratification report](five_die_observation_stratification_update_2026-10-15.md).

## Updates 10/14/2026

- **The frozen five-die candidate passed exploitability but failed coverage** —
  At 124,416 iterations, independent exploitability reached `0.040003`, below
  the `0.05` gate and better than the retained `0.063834` result. Positive visit
  coverage was only 59.63% and fallback use remained 70.51%, missing the frozen
  65% and 40% gates.
- **Fallback remains evidence-neutral** — The exported fallback set exactly
  matches zero-observation-weight information sets. Complete policy output is
  not relabeled as actual training coverage.
- **Runtime ε-GTO remains disabled** — The candidate failed overall and the
  independent complete-tree audit is still unfinished. No post-hoc budget was
  added. [Read the five-die report](five_die_coverage_aware_joint_update_2026-10-14.md).

## Updates 10/13/2026

- **A standard-sampling fallback passed five-seed confirmation** — Observed
  nodes retain the standard external-sampling average; only zero-weight nodes
  use current regret matching. Kuhn mean exploitability was `0.003060`; one-die
  Liar's Dice mean exploitability was `0.000652`. Every absolute, paired
  noninferiority, reproducibility and structural gate passed.
- **Pilot and confirmation remain separated** — Three exploratory seeds were
  excluded before five new confirmation seeds were frozen. Thresholds were
  anchored to the existing `0.01` gate rather than fitted to pilot results.
- **Five-die has only been preregistered** — A new 16-epoch joint-stratified
  protocol is frozen, but training and runtime ε-GTO remain disabled.
  [Read the confirmation](standard_sampling_fallback_confirmation_2026-10-13.md).

## Updates 10/12/2026

- **Zero-weight fallback was separately preregistered and audited** — The new
  estimator uses the reach-weighted average when cumulative weight is positive
  and current regret matching only at zero-weight information sets. It preserves
  regret, visit and observation traces and exports fallback use per information
  set without relabeling it as observation evidence.
- **Absolute exact-BR gates passed, but the frozen experiment failed** — Kuhn
  and one-die Liar's Dice reached exploitability `0.005751` and `0.003746`.
  Both exceeded the preregistered allowed degradation versus the legacy
  estimator, so the negative result is retained.
- **Five-die remains closed** — No five-die preregistration or training was
  started. [Read the fallback validation](coverage_aware_fallback_validation_2026-10-12.md).

## Updates 10/11/2026

- **Average-strategy evidence is now independently observable** — CFR results
  separate traversal visits, average-strategy observation counts and cumulative
  observation weights. Existing external-sampling semantics remain unchanged.
- **Reach-weighted averaging passed exact BR but failed its coverage gate** — At
  fixed budgets, Kuhn reached exploitability `0.002889` with 100% weighted
  observation coverage. One-die Liar's Dice reached `0.001414`, but only 189 of
  348 information sets had positive observation weight, below the frozen 90%
  threshold.
- **No post-hoc five-die run was opened** — Since all small-game gates did not
  pass, no new five-die preregistration or training was performed. A separately
  preregistered coverage-aware fallback must pass small controls first.
  [Read the estimator validation](average_strategy_estimator_validation_2026-10-11.md).

## Updates 10/10/2026

- **Both five-die chance marginals are now stratified exactly** — Each 7,776-run
  epoch independently permutes all ordered five-die microstates for both hands,
  preserving true multinomial histogram probabilities without falsely treating
  the 252 histograms as equiprobable.
- **The frozen 62,208-run candidate improves but still fails** — Independent
  exploitability fell from the retained `0.146501` baseline to `0.063834`, while
  real visit coverage reached 54.447%. Both remain outside the preregistered
  `0.05` and 60% gates, so runtime ε-GTO remains disabled.
- **Incomplete games remain fail-closed** — Five-die structural auditing reached
  200,000 histories; full Love Letter reached 1,581,622. Neither tree is closed,
  and neither runtime label changed.
  [Read the joint-stratification report](five_die_joint_stratification_update_2026-10-10.md).

## Updates 10/09/2026

- **Five-die coverage improved without weakening certification** — A frozen
  25,200-iteration stratified-private-hand MCCFR experiment explicitly
  initialized all 87,192 information sets while counting only positive visits
  as coverage. Real coverage reached 44,140 sets (50.624%).
- **The independent gate still rejects the candidate** — Exact histogram best
  response at 5,000, 12,600 and 25,200 iterations measured exploitability
  `0.441748`, `0.245807` and `0.146501`. The final point improves on the retained
  failed baseline (`0.391510`) but remains above the unchanged `0.05` ceiling;
  ε-GTO stays disabled.
- **Failure evidence and structural work remain separate** — The old failed
  artifact is preserved, and the resumable full-tree audit advanced to 140,000
  histories and 35,425 information sets without detected failures, but is not
  complete.
  [Read the coverage experiment](five_die_stepwise_coverage_update_2026-10-09.md).

## Updates 09/19/2026

- **Love Letter and one-die Liar's Dice now have a focused cross-algorithm
  audit** — Exact sequence-form, Vanilla CFR, CFR+, DCFR, root-chance sampling,
  external-sampling MCCFR and independent best response are compared without
  treating training regret as exploitability. Both exact policies have zero
  exploitability; all deterministic traces improve from 10 to 300 iterations.
- **A deeper DCFR order-dependence bug was found and fixed** — Full-tree
  traversal now canonicalizes chance and action enumeration while separately
  rejecting inconsistent action declarations. Reversing either enumeration now
  produces zero policy difference on both focus games and existing Kuhn tests.
- **Incomplete sampled policies fail closed before best response** — At 20,000
  iterations, the tested one-die external-sampling run covered only 324 of 348
  information sets. The independent evaluator now rejects this explicitly;
  exact sequence-form remains the preferred release method. Full Love Letter
  remains uncertified at 1,012,965 audited histories and no browser strategy
  was changed.
  [Read the focused algorithm report](love_letter_liar_algorithm_validation_2026-09-19.md).

## Updates 09/18/2026

- **Full Love Letter validation is substantially farther, but still fails
  closed** — The resumable structural audit now caches information-set metadata
  and batches SQLite writes. Its current checkpoint covers 796,904 histories and
  114,711 information sets at depth 26 with no detected failures; the frontier is
  still open, so neither structural certification nor an ε-GTO label is granted.
- **One-die Liar's Dice now has an exact local reference solution** — The generic
  sparse sequence-form compiler plus SciPy/HiGHS solves 4,141 histories and 343
  sequences per player at value `0.5`. Independent best response reports zero
  exploitability, improving on the live CFR artifact's `0.002353864`; the runtime
  remains unchanged while this research evidence is tested.
  [Read today's local certification report](love_letter_and_exact_liar_2026-09-18.md).

## Updates 09/17/2026

- **Full Love Letter auditing can now resume locally** — Transactional SQLite
  checkpoints persist compact information-set/recall IDs and a replay frontier.
  Real close/reopen runs reached 18,998 histories; partial progress cannot certify
  a game and complete small-game statistics match the prior oracle.
- **Local certified strategies now have a browser-format export path** — The
  exact four-card subgame policy roundtrips through portable JSON and Node tests.
  Scope guards remain explicit: this is not full-round GTO or a new browser AI.
  [Read the checkpoint and export milestone](love_letter_local_checkpoint_2026-09-17.md).


## Updates 09/16/2026

- **Sequence-form compilation and solving can now stay sparse internally** —
  Coordinate storage and optional SciPy/HiGHS CSR LPs avoid dense Cartesian
  payoff allocation. The base install retains its dependency-free simplex.
- **Full Love Letter runtime now fails closed explicitly** — Local and browser
  sessions expose heuristic/uncertified status and reject epsilon-GTO requests.
  A complete-round audit exceeded one million histories in 44.38 seconds;
  full-game certification remains unfinished rather than falsely promoted.
  The sparse four-card subgame LP passes independent exploitability at zero.
  [Read the sparse LP and full-round boundary report](sparse_love_letter_2026-09-16.md).

## Updates 09/15/2026

- **Generic sequence-form compilation now works from audited adapters** — One
  core compiler creates realization sequences, flow constraints and chance-
  weighted payoffs for Kuhn, E-Card and the four-card Love Letter subgame.
- **Exact LP results pass independent best response** — Values match `-1/18`,
  `-1/5` and `1/6` respectively; Love Letter's small subgame now has an exact
  equilibrium instead of only a sampled candidate. Scope and runtime labels
  are unchanged. No CFR variant or third-party dependency was added.
  [Read the generic sequence-form audit](generic_sequence_form_2026-09-15.md).

## Updates 09/14/2026

- **One full-tree evaluator now works across genuinely different games** — The
  same independent oracle evaluates E-Card (no chance), Kuhn Poker (root private
  chance), and the four-card Love Letter subgame (later private chance), without
  reading trainer regrets or visit counts.
- **Perfect recall is now an executable adapter gate** — Complete-tree auditing
  rejects forgotten-action information sets, invalid chance distributions,
  inconsistent actions, non-finite utilities, malformed policy coverage, cycles,
  and trees beyond the declared resource budget before certification.
- **Cross-method checks preserve scope** — E-Card's exact single-round core is
  `frozen`, while its adaptive repeated runtime remains `strong_heuristic`.
  Kuhn's shared-tree result matches its sequence-form and specialized oracle.
  Love Letter's 20,000-iteration four-card policy is `verified` at exploitability
  `0.000484423`, but the full 16-card round remains explicitly uncertified.
  [Read today's compatibility audit](full_tree_game_compatibility_2026-09-14.md).

## Updates 09/13/2026

- **Independent sequence-form certification is now operational** — Canonical
  Kuhn is represented by 13 sequences and 7 flow constraints per player and
  solved by a dependency-free two-phase LP. Its value is `-1/18`, primal-dual
  gap is `5.27e-16`, and exhaustive best-response exploitability is zero.
- **One common evaluator and promotion ladder now guard ε-GTO labels** — Reports
  contain expected value, both best responses, NashConv, exploitability, and
  action values. Policies progress through candidate, labeled, independently
  checked, verified, and frozen; runtime ε-GTO requires the independent gate.
  The one-die Liar's Dice runtime now performs that check across all 348
  information sets before activating its certified mode.
- **No LP dependency was added** — The small-game oracle uses an internal simplex
  implementation. SciPy/HiGHS (BSD-3-Clause, compiled-wheel cost) remains the
  documented optional scaling path; CVXOPT (GPLv3) was not added.
  [Read the independent certification audit](independent_sequence_form_certification_2026-09-13.md).
- **One composable regret-minimization trainer now supports four algorithms** —
  Vanilla CFR, CFR+ (RM+ with linear averaging), parameterized DCFR (default
  `1.5, 0, 2`), and existing external-sampling MCCFR share the same game adapter,
  node store, policy interfaces, validation, checkpoint, and artifact contract.
- **Kuhn algorithm traces match the frozen poker reference** — All three
  deterministic full-tree methods match PokerCapabilityLab's exact-BR checkpoints
  at 10, 100, 1,000, and 10,000 iterations within `5e-8`. Leduc values are saved
  only as future adapter acceptance targets, not presented as AIP solver output.
- **Later chance is now a cost-aware routing input** — A known full tree that fits
  the declared node budget routes to DCFR; an over-budget tree routes to MCCFR;
  an unknown estimate remains explicitly unresolved. Later private draws alone
  no longer imply that full-tree solving is impossible.
  [Read the composable-trainer audit](composable_regret_minimization_2026-09-13.md).
- **Full-tree vanilla CFR now uses batched alternating updates** — Each player's
  complete tree traversal reads one fixed policy, accumulates regret and average-
  strategy deltas, and commits only after all chance outcomes have been visited.
  Reversing Kuhn's chance or action enumeration now changes no policy probability
  (`0.0`, previously about `0.011457449` for reversed chance order).
- **Cross-project Kuhn parity passes** — At 10,000 iterations AIP reports value
  `-0.055563518262`, NashConv `0.000226648922`, and exploitability
  `0.000113324461`. These agree with PokerCapabilityLab to numerical precision;
  the largest policy-frequency difference is `6.78e-14` across 12 information sets.
- **Equilibrium reports now separate five metrics** — `nash_conv`,
  `exploitability = nash_conv / 2`, both player deviation gains, and maximum
  unilateral deviation gain are distinct fields. Existing thresholds were not
  weakened, negative controls still fail, and multiplayer general-sum games remain
  outside this certification route.
  [Read today's batched-CFR audit](batched_full_tree_cfr_2026-09-13.md).

## Updates 09/12/2026

- **Love Letter extensive-form layer added** — Added an immutable two-player,
  16-card round model with explicit setup/draw chance nodes, all eight card
  effects, public observations, private observation memory, and terminal utility.
- **Information sets and tree structure are now executable audits** — A complete
  four-card river benchmark contains 1,081 histories, 624 terminal histories,
  and 60 action-consistent information sets. All 60 merge multiple hidden worlds,
  proving that opponent hands, draw order, and the burn card are not leaked.
- **Independent best-response certification works end to end** — Uniform play is
  correctly exposed at exploitability `0.375`; 20,000 iterations of seeded
  external-sampling MCCFR reduce independently measured exploitability to
  `0.000484423` and pass the scoped ε=`0.001` gate.
- **The full-round boundary remains fail-closed** — The complete 16-card model
  exceeds one million histories before enumeration finishes. It is implemented,
  but neither exhaustively audited nor promoted to live GTO. The certificate is
  explicitly restricted to the four-card benchmark.
  [Read today's subgame audit](love_letter_extensive_subgame_2026-09-12.md).

## Updates 09/11/2026

- **Stopping-time compression is now an executable gate** — A game must have a
  finite horizon, fixed initial private information, no later private signals,
  no strategic action before stopping, and a payoff determined only by the two
  stopping times. Single-round E-Card passes as a complete 5×5 matrix; Love
  Letter fails for four explicit structural reasons.
- **General external-sampling MCCFR added** — The shared engine now samples
  chance events anywhere in the tree and opponent actions while traversing all
  actions of the updating player. A seeded 50,000-iteration Kuhn calibration
  reaches independently measured exploitability `0.003770074`.
- **A unified GTO routing layer now fails closed** — Finite two-player
  zero/constant-sum perfect-recall games are routed to exact stopping-time
  matrices, sequence-form LP, vanilla CFR, or external-sampling MCCFR according
  to structure. Unsupported games are rejected rather than given a misleading
  GTO label. Love Letter is method-ready, not solved: its full extensive-form
  adapter and independent best-response oracle remain the next milestone.
  [Read today's validation](stopping_time_and_gto_pipeline_2026-09-11.md).

## Updates 09/10/2026

- **Single-round E-Card solved exactly** — Reduced hidden special-card timing to
  its complete 5×5 zero-sum matrix/sequence-form equivalent. Both roles use a
  uniform timing equilibrium; the Emperor-seat value is exactly `-1/5` and exact
  exploitability is zero.
- **CFR cross-check added** — The shared trainer independently recovers the
  uniform policy within ε=`0.006` at 10,000 iterations. The exact matrix remains
  the primary solver because vanilla CFR converges much more slowly on a game
  this small.
- **Scope kept honest** — A fresh local round already uses the exact uniform AI
  timing, but cross-round opponent adaptation deliberately departs from it. The
  existing repeated mode therefore remains a `strong_heuristic`, not a falsely
  promoted GTO match.
  [Read today's comparison](e_card_exact_cfr_comparison_2026-09-10.md).

## Updates 09/09/2026

- **CFR eligibility is now fail-closed** — Certification requires an explicit
  declaration of a finite, two-player, zero/constant-sum, perfect-recall game.
  Extra information sets, mismatched visit tables, duplicate actions, and
  non-finite terminal utilities are rejected.
- **Liar's Dice stability retest** — A four-seed audit found that 10,000
  iterations could miss the auxiliary regret threshold despite passing exact
  exploitability. The default was raised to 20,000 without weakening the gate;
  the reissued policy has exploitability `0.00235386`.
- **Method-selection audit** — Compared every local game with CFR, sequence-form
  LP, backward induction, belief-state dynamic programming, and MCCFR. E-Card and
  a fully specified single-round Love Letter are the next reasonable CFR targets;
  exact small games retain their stronger existing solvers.
  [Read today's audit](cfr_method_audit_2026-09-09.md).

## Updates 09/08/2026

- **One-die Liar's Dice ε-GTO is live** — Added a separately labelled reduced
  ruleset with one die per player and stepwise bids. The AI samples a frozen CFR
  policy only after its certificate passes; the existing five-die mode remains
  an honestly labelled heuristic.
- **Independent best-response certification** — Exhaustive traversal covers all
  hidden opponent dice and every reachable public history. The current 20,000-
  iteration profile covers all 348 information sets and has exploitability
  `0.00235386`, below the declared `0.01` ceiling.
- **Reusable CFR framework hardened** — Added seeded root chance-sampling CFR,
  rejected non-finite regret diagnostics, negative exploitability, duplicate
  artifact information sets, and stale browser-policy caches.
- **No private-policy leakage** — Live state hides the AI's CFR distribution;
  the distribution becomes available only in the post-round audit.
  [Read the validation note](cfr_one_die_liars_dice_2026-09-08.md).

## Updates 09/07/2026

- **Shared CFR foundation** — Added a game-independent two-player zero-sum CFR
  trainer with explicit chance nodes, information-set action validation, regret
  matching, and reach-weighted average policies. A uniform certification gate
  blocks activation without sufficient training, coverage, numerical validity,
  low regret, and an independent exploitability result.
- **Kuhn calibration adapter** — The first adapter reconstructs all 12 Kuhn
  information sets and checks the learned policy with the existing exhaustive
  best-response oracle. The default 50,000-iteration profile passes the declared
  `0.01` exploitability ceiling; deliberately undertrained policies fail with
  machine-readable reasons.
- **Restricted RPS now executes GTO** — Removed the bounded exploitative overlay:
  the AI's sampled distribution is now exactly the minimax distribution solved
  by backward induction at every public remaining-inventory state.
- **Public/runtime parity repaired** — Replaced the zero-backend browser's
  inventory-proportion approximation with the same continuation-aware matrix-game
  recursion used by the Python service.
- **Executable evidence** — Added assertions that the displayed equilibrium and
  actually sampled policy are identical, exploitative deviation is zero, and an
  asymmetric continuation state is solved differently from naive inventory ratios.

## Updates 09/06/2026

- **Liar's Dice private-information repair** — Removed the AI's private-dice
  confidence from live action history and the public information set. The
  hidden calculation now appears only in a clearly labelled post-round audit,
  after both hands have been revealed.
- **Engagement audit across the current lobby** — Reviewed all 15 games against
  agency, informative feedback, counterplay, and end-of-round audit criteria.
  The next priorities are opponent-shift experiments for Liar's Dice and
  counterfactual decision review for the investment tournament—not another
  unrelated game. [Read today's audit](gameplay_engagement_audit_2026-09-06.md).
- **Cross-runtime leakage regression** — Added Python and zero-backend browser
  assertions proving that private AI confidence is absent during play, remains
  absent from public history after settlement, and is exposed only through the
  post-round audit contract.

## Updates 09/05/2026

- **E-Card is now a learnable timing match** — The AI commits its special-card
  position before the player acts, keeps it hidden until settlement, exposes a
  public conditional timing forecast, and adapts only between rounds from the
  player's role-specific revealed timing. This is explicitly a transparent
  **strong heuristic**, not a false equilibrium claim.
- **Honest engagement boundary** — Added a compact design standard separating
  repeated strategic matches from one-shot puzzle laboratories, so deterministic
  puzzles are not padded with fake AI psychology. [Read the E-Card design note](ecard_engagement_redesign_2026-09-05.md).
- **Playable continuation paths** — Added explicit, in-context continuation
  buttons to Liar's Dice, Guess Who, and Hidden Pursuit. Each starts another
  round inside the same session, preserving the score or accumulated record
  instead of forcing a full restart.
- **Liar's Dice showdown reveal** — The AI's exact dice now replace the hidden
  placeholders after a challenge, alongside the final bid, matching count,
  winner, and a clearly labelled “keep score and play next round” action. The
  next round hides the newly rolled AI dice again.
- **Second-round input repair** — Reset the Liar's Dice quantity and face fields
  when a round begins and derive the maximum quantity from the selected dice
  count. A completed round can no longer leave an impossible stale minimum in
  the next round's form.
- **Cross-runtime regression coverage** — Verified reveal timing, legal
  continuation, round-number advancement, score retention, and re-hiding in
  both the Python service and zero-backend browser engine, then replayed the
  complete flow in the real bilingual page.

## Updates 09/04/2026

- **Smoke reliability resolved** — A frozen single-variable diagnostic retained
  both models, prompts, memory, secret, reasoning effort, and retries while raising
  only `max_output_tokens` from 2,048 to 8,192. All four cells completed without
  retries, parse failures, validation failures, or incomplete responses.
- **First-class incomplete telemetry** — Completion traces now record provider
  response status and `incomplete_details.reason`; output-ceiling failures no
  longer need to be inferred solely from empty text and token totals.
- **Exact Kuhn equilibrium scoring** — Added seat-specific policy regret, opponent
  best-response exploitability, mean information-set TV distance, and support
  violations. The legacy policy illustrates zero regret against one equilibrium
  opponent but nonzero `1/9` exploitability.
- **Exact Goofspiel equilibrium scoring** — Added recursive value against the
  equilibrium and adaptive best response for equilibrium, random, match-prize,
  and high-card policies. Match-prize has zero regret against the selected
  equilibrium yet exact exploitability `2`.
- **Evidence order preserved** — These results are exact only inside the declared
  small finite games. No Kuhn/Goofspiel LLM result, Liar's Dice robustness result,
  or formal ablation is claimed; Liar's Dice opponent shift remains the next
  research slice. [Read today's report](ceiling_and_equilibrium_update_2026-09-04.md).

## Updates 09/03/2026

- **Frozen two-model smoke protocol** — Fixed `gpt-5.6-luna` and
  `gpt-5.6-terra`, two repeats, generic/cross-game conditions, `low` reasoning,
  two attempts per decision, and explicit call/token stop rules before any API
  request. The plan and held-out material are protected by reproducible hashes.
- **Real-model result, honestly gated** — All eight planned Mastermind slots were
  attempted: six completed and solved, while two generic episodes failed. The
  cross-game condition completed 4/4 versus generic 2/4, but this tiny smoke test
  does **not** establish transfer gain or a model ranking.
- **Actionable failure signal** — Five parse failures returned no text after
  consuming exactly the 2,048 output-token allowance, indicating a likely output-
  ceiling problem. Reliability did not pass, so the formal ablation remains gated.
- **Crash-safe experiment accounting** — Provider calls are now charged to the
  budget before dispatch, usage journals update atomically, interrupted calls can
  be conservatively reserved, completed trials are never silently rerun, and
  later failures retain attempt-level error/token/latency telemetry.
- **Budget and replay audit** — The ledger records 53 calls (52 trial attempts plus
  one reserved interruption), 80,834 reported tokens, and a `$0.3478114`
  uncached-price estimate excluding the interrupted request. All six stored traces
  replay and solve successfully. [Read the smoke report](mastermind_two_model_smoke_2026-09-03.md).

## Updates 09/02/2026

- **Held-out Mastermind adapter** — Added spoiler-safe parameterized guesses,
  exact candidate filtering, public feedback traces, and exact predictive-belief
  truth for Brier, log-loss, and calibration-distance scoring.
- **Strict evidence boundary** — Mastermind action quality is labelled only as a
  bounded one-step strong heuristic. The evaluator exposes heuristic agreement
  and information gain, never fabricated exact regret, optimality, or
  exploitability.
- **Executable leakage gate** — Frozen the generic prompt, reusable cross-game
  memory, and source-environment list with SHA-256 hashes; target examples,
  recipes, source contamination, or later material drift now fail the audit.
- **Parameterized completion actions** — Extended the shared structured-output
  contract with validated `payload_json`, so a real model can submit Mastermind
  guesses without a game-specific completion parser.
- **Offline readiness panel** — Four secrets were all solved by the declared
  reference within ten guesses (mean `4.0`, worst `5`), with true-secret retention
  at every step and exact predictive TV distance `0.0`. This is adapter validation,
  not held-out model evidence; the two-model/two-repeat smoke remains the next
  controlled stage. [Read the audit](mastermind_holdout_adapter_2026-09-02.md).

## Updates 09/01/2026

- **Preregistered experiment grid** — Added deterministic trial identities across
  model, environment, seed, repeat, opponent shift, and agent condition. The v1
  plan keeps Mastermind held out and separates training environments explicitly.
- **Full strategic-agent ablation** — Encoded the complete 2×2×2 matrix for
  game-specific prompt, memory, and cross-game experience. Target-game prompting
  is marked as a supervised ceiling and cannot count as primary transfer evidence.
- **Evidence-aware scoring** — Exact regret, equilibrium exploitability, and
  heuristic agreement now have distinct eligibility rules. Missing belief or
  unavailable metrics remain `null`; they are never interpreted as zero.
- **Repeated exact-ground-truth pilot** — Ran four disjoint repeats with eight
  random seeds each over all 24 Guess Who secrets. Across repeats, the prompted
  proxy improved exact-policy agreement by `0.3028 ± 0.0231 SD` and reduced exact
  regret by `0.04983 ± 0.00296 SD` versus the generic weak control.
- **Honest scope and next step** — Today's offline pilot validates repeat and
  metric plumbing; it is not held-out or multi-model evidence. The next milestone
  is a spoiler-safe Mastermind adapter plus leakage audit before a small two-model
  held-out smoke test. [Read the experiment report](benchmark_protocol_2026-09-01.md).

## Updates 08/31/2026

- **Complete novice path** — All 15 playable environments now explain the goal,
  first meaningful action, feedback to inspect, and how play progresses without
  exposing hidden information or requiring outside help.
- **Default-on guidance mode** — Added a persistent bilingual header control for
  compact first-turn guidance. It is enabled for new players, disappears after
  the first meaningful action, and can be disabled globally without changing a
  game, score, or difficulty.
- **Clear rules handoff** — Renamed the entry to “Rules & controls” and added an
  explicit “Got it — start playing” action after the full role, sequence, example,
  finish-condition, and terminology explanation.
- **Context-aware instructions** — Battleship now distinguishes one-shot standard
  boards from the 15×15 two-shot salvo; Practice Blackjack makes its decide-first,
  review-afterward behavior clear; the worm solution remains opt-in.
- **Scope discipline** — No new game, opponent policy, payoff, or optimality claim
  was added. [Read the novice-onboarding audit](novice_onboarding_audit_2026-08-31.md).

## Updates 08/30/2026

- **Transactional difficulty settings** — Kuhn Poker and Goofspiel now save a
  requested AI difficulty only after the replacement match is created. A failed
  connection can no longer leave the visible match and refresh preference out
  of sync.
- **Pending-state protection** — Difficulty controls temporarily lock during a
  session transition, preventing duplicate or conflicting mode requests, then
  reliably recover after success or failure.
- **Localized control identity** — Added Chinese and English accessible names to
  all three mode groups while preserving their shared change/effect/score
  explanation contract.
- **Failure-path verification** — Deliberately stopped the local service during
  an Advanced → Basic request: Advanced remained selected, the controls recovered,
  a connection message appeared, and refresh still restored Advanced.
- **Responsive regression** — At 390 px, the mode contract remains within the
  viewport with no horizontal overflow. Successful Kuhn and Goofspiel resets and
  Blackjack's no-redeal switch were also rechecked in a real browser.
- **Scope discipline** — No game, opponent policy, payoff, optimality claim, or
  benchmark condition changed. [Read the settings audit](transactional_settings_audit_2026-08-30.md).

## Updates 08/29/2026

- **Unified difficulty explanations** — Blackjack, Kuhn Poker, and Goofspiel
  now use the same three-row contract: what changes, when it takes effect, and
  what happens to the current score or learning record.
- **Reset behavior made explicit** — Kuhn Poker and Goofspiel state that a mode
  change starts a fresh match and clears match results; Blackjack states that a
  mode change affects the current hand without redealing or clearing bankroll.
- **Mode-specific evidence preserved** — Basic heuristics, exact equilibrium
  opponents, and Practice coaching remain clearly distinguished instead of
  being flattened into a generic easy/hard label.
- **Bilingual and accessible state** — Both languages share the same label order;
  selector groups now reference live descriptions that announce the selected
  contract while keyboard focus stays on the control.
- **Scope discipline** — Battleship board size remains a rules configuration,
  not an AI-difficulty selector. No new game, policy, or optimality claim was
  added. [Read the selector-contract audit](difficulty_selector_contracts_2026-08-29.md).

## Updates 08/28/2026

- **Settings-contract audit** — Reviewed every current setting by when it takes
  effect, whether it resets play, whether it persists, and whether its UI promise
  matches the underlying engine behavior.
- **Blackjack mode isolation** — Normal decisions, Practice decisions, and AI
  demonstrations are now accounted for separately. Switching modes cannot reveal
  or retroactively grade a Normal-mode action, and AI play cannot inflate the
  player's Practice score.
- **Decide-then-review learning flow** — Practice mode withholds the correct play
  until the player acts, then explains the previous decision. Normal mode keeps a
  clean public action log without strategy answers or grading.
- **Clear, accessible mode state** — Added concise bilingual mode descriptions
  and machine-readable pressed states to Blackjack and language controls.
- **Runtime compatibility** — Raised the local/public API marker to prevent a
  stale background process from silently serving the older scoring contract.
- **Regression verification** — All 209 Python tests and all 12 public
  engine/static-build tests pass. Real-browser testing confirmed delayed feedback,
  Practice-only scoring, persistent mode/language selection, and an empty browser
  warning/error log. [Read the interaction-settings audit](interaction_settings_audit_2026-08-28.md).

## Updates 08/27/2026

- **Audited Goofspiel difficulty modes** — Basic uses a transparent
  match-the-prize heuristic with exactly `2` points/match of exploitability;
  Advanced samples the exact four-card zero-sum equilibrium and has zero
  exploitability inside the implemented ruleset.
- **Mode-aware learning flow** — Added persistent bilingual Basic/Advanced
  controls, fresh-match resets on difficulty changes, clear AI identity, and an
  equilibrium reference that remains explicitly separate from Basic AI's actual
  behavior.
- **Cross-game mode review** — Checked Blackjack, Mastermind, Battleship, Love
  Letter, and Restricted RPS against the Kuhn Poker evidence standard. No
  unsupported “perfect AI” modes were added where an exact policy or
  exploitability calculation is absent.
- **Web-game interaction comparison** — Applied the useful separation between
  opponent strength, optional learning feedback, and restart flow seen in
  established browser games while preserving AIP's account-free local sessions.
- **Runtime compatibility** — Raised the local/public API compatibility marker
  so an old background server cannot silently serve the new Goofspiel UI with
  stale game logic. [Read the mode and UI audit](goofspiel_modes_2026-08-27.md).
- **Regression verification** — All 207 Python tests and all 12 public
  engine/static-build tests pass. Real-browser testing confirmed Basic play,
  Advanced reset and persistence, bilingual labels, scroll-to-top behavior, and
  an empty warning/error console.

## Updates 08/26/2026

- **Two verified Kuhn Poker modes** — Basic keeps coherent value betting and
  randomized bluffing but exposes exactly `1/9` chip/hand of exploitability;
  Advanced uses the zero-exploitability alpha-`1/3` equilibrium.
- **Fair seat comparison** — The player now remains second to act in every hand.
  That seat is worth exactly `+1/18` chip/hand under equilibrium play; the UI
  explicitly distinguishes long-run expectation from a guaranteed short-run win.
- **Mode-aware teaching UI** — Added bilingual Basic/Advanced controls, mode
  evidence, precise payoff explanations, fixed-seat first-turn guidance, and a
  score reset when difficulty changes.
- **Mechanism and rules audit** — Rechecked exact/equilibrium/heuristic claims
  across the existing games. No unsupported optimality label was found; Kuhn's
  obsolete alternating-seat text was removed. Local startup now detects an old
  API process instead of silently pairing new assets with stale game logic.
- **Publish trigger hardened** — A live push exposed that GitHub did not create
  a run for the path-filtered sync workflow. It now verifies every `main` push;
  exact tree comparison still exits without a deployment when `docs` is unchanged.
- **Regression verification** — All 204 Python tests and all 12 public
  engine/static-build tests pass. Real-browser testing confirmed both modes,
  persistent second-seat play, hidden AI cards, score reset, zero inline styles,
  and an empty warning/error console. [Read the strategy and rules audit](kuhn_poker_modes_2026-08-26.md).

## Updates 08/25/2026

- **Automatic Pages synchronization** — Added a guarded workflow that rebuilds
  and verifies committed `docs`, compares exact trees, and fast-forwards
  `gh-pages` from `main/docs`. It never force-pushes or triggers from its own
  deployment branch.
- **Strict style CSP** — Removed the remaining `unsafe-inline` allowance from
  local, Worker, and zero-backend policies. Generated application assets now
  contain no inline `style=` markup or JavaScript `.style.*` mutation.
- **CSP-safe dynamic visuals** — Replaced probability bars with accessible
  `<progress>` elements, board dimensions and allocation warnings with classes,
  and Hidden Pursuit's dynamic route spans with a Canvas plus fixed node classes.
- **Real-browser regression** — Verified the 18-node pursuit map, RPS probability
  bars, 10-column Battleship board, zero AIP inline styles, and an empty browser
  warning/error console under the strict policy.
- **Regression verification** — All 200 Python tests and all 12 public
  engine/static-build tests pass. No new game, benchmark condition, strategy
  claim, or paid model call was added. [Read the deployment and CSP audit](deployment_csp_audit_2026-08-25.md).

## Updates 08/24/2026

- **Modal interaction repaired** — Rules and banker-offer dialogs now isolate
  background content, lock page scrolling, keep keyboard focus inside the active
  decision surface, and place focus on the first meaningful control. Rules still
  restore focus to their launcher after closing.
- **Denser mobile lobby** — Reduced card height and spacing at the 390 px
  breakpoint while preserving readable descriptions. The audited first-row card
  heights fell from 353–387 px to 242–267 px, both language controls are now
  44 px wide, and the page has no horizontal overflow.
- **Browser boundary hardening** — Added CSP, MIME-sniffing protection,
  no-referrer behavior, permissions restrictions, and opener isolation to local
  and Worker responses. The zero-backend static page now carries its own CSP.
- **Real-page verification** — Confirmed scroll-to-top game entry, rules focus
  restoration, forward/reverse offer focus wrapping, responsive layout, and an
  empty browser warning/error console. All 15 games still complete through the
  public decision-loop test.
- **Regression verification** — All 199 Python tests and all 12 public
  engine/static-build tests pass. No new game, strategy claim, or paid model
  call was added. [Read the UI and security audit](ui_security_accessibility_audit_2026-08-24.md).

## Updates 08/23/2026

- **Mastermind mechanism audit** — Compared the bounded adviser with complete
  one-step enumeration across all 13 nonterminal feedback branches after the
  fixed opening. The previous 360-point global sample matched 10/13 branches;
  a 361-point phase correction matches 13/13.
- **Measured local-policy improvement** — On the same 200 deterministic secrets,
  the corrected policy solved 200/200, lowered mean attempts from 5.295 to 5.245,
  and reduced seven-attempt games from 10 to 6. This is a fixed-sample heuristic
  result, not a proof of globally optimal play.
- **Exact audit boundary** — Added an explicit exact one-step adviser and a
  reproducible experiment script. Candidate beliefs are exact; full multi-step
  play remains clearly labeled a strong heuristic.
- **Python/browser policy parity** — Applied the same evidence-backed sampling
  correction to the local solver and zero-backend public game, with regression
  coverage to prevent them drifting apart.
- **Regression verification** — All 199 Python tests and all 12 public
  engine/static-build tests pass. No new game and no paid model call were added
  today. [Read the mechanism and theory audit](mastermind_sampling_audit_2026-08-23.md).

## Updates 08/22/2026

- **Declared actions are now authoritative** — The shared API boundary rejects
  any action not present in the current state's `legalActions` before a game can
  mutate. The same rule now protects both the server worker and zero-backend
  public browser build.
- **Cross-game contract regression** — Added a table-driven check across all 15
  playable games plus a targeted hidden-restart case. Undeclared actions return
  a clear 400 error, while existing complete decision-loop tests confirm legal
  actions still reach valid terminal states.
- **Runner-side legality enforcement** — Benchmark `run_episode` now validates
  every agent choice before an environment transition. An illegal agent can no
  longer rely on each adapter independently remembering this boundary.
- **Semantic trace validation** — Reconstructed traces now verify matching
  environment and episode IDs, contiguous step numbers, and legal recorded
  decisions. Corrupted but structurally valid traces are rejected.
- **Round-trip defect found and fixed** — A new direct
  `from_dict(trace.as_dict())` test exposed tuple/list incompatibility that JSON
  loading had hidden. Both in-memory and JSON sequence representations now load
  strictly, and all 16 historical completion traces round-trip offline.
- **Regression verification** — All 196 Python tests and all 12 worker/static
  browser tests pass. No new game or paid model call was added today. [Read the
  contract audit](contract_consistency_audit_2026-08-22.md).

## Updates 08/21/2026

- **Independent prompt replication** — Repeated the same four-secret paired
  Guess Who experiment with the same resolved `gpt-5.6-luna` model. All eight
  new episodes completed. Generic repeated 5.75 mean turns, 89.47% exact-policy
  agreement, and 0.01754 regret; single-game recorded 6.00 turns, 75.00%
  agreement, and 0.03611 regret. [Read the replication](completion_replication_2026-08-21.md).
- **Pooled difference remains visible** — Across two stochastic runs and eight
  episodes per condition, generic reached 89.47% optimal-question agreement
  versus 79.49% for single-game, with lower regret and better confidence
  calibration. This is a narrow one-game result, not a cross-game transfer claim.
- **Policy stability is now measured** — Exact aligned action agreement across
  repeats was 75.00% for generic and 45.24% for single-game. Equal terminal
  success therefore does not imply a stable or equivalent policy.
- **Bounded live usage** — Today's eight-episode run consumed 56,548 tokens. At
  the official price observed today, estimated token cost was $0.02527. One
  single-game belief required a validation retry; no generic retry was needed.
- **Historical traces are executable data** — `EpisodeTrace` now supports strict
  `from_dict`, `from_json`, and `read_json` reconstruction. Saved traces can be
  rescored offline without another API call, while unknown schema versions and
  malformed shapes are rejected.
- **Regression verification** — All 195 Python tests and all 11 public
  engine/static-build tests pass, including trace round trips, malformed-trace
  rejection, and the localhost health check.

## Updates 08/20/2026

- **First real-model paired experiment** — Ran the same resolved
  `gpt-5.6-luna` model on generic and single-game prompts across four fixed
  Guess Who secrets. Both completed panels solved 4/4 with 5.75 mean turns, but
  generic had 89.47% exact optimal-question agreement versus 84.21% for the
  single-game prompt. This small one-environment panel is operational evidence,
  not a cross-game transfer claim. [Read the experiment](completion_real_model_experiment_2026-08-20.md).
- **Trace differences are measurable** — Generic recorded 0.01754 mean action
  regret and 0.63920 belief Brier; single-game recorded 0.02339 and 0.65700.
  Their aligned action sequences agreed only 45.83% of the time despite equal
  mean turns, confirming that the trace and scoring layer reveals differences
  hidden by terminal success.
- **Operational reliability is explicit** — First-run completion was 3/4 for
  generic and 4/4 for single-game. A targeted generic recovery completed, and
  each successful panel used 24 provider attempts for 23 strategic decisions.
  Report v1 now separates those counts and retains full failure telemetry.
- **Belief contract hardened** — Guess Who now declares the exact belief target
  and allowed state labels. Small probability-rounding deviations up to 2% are
  normalized with the raw sum and event recorded; larger deviations, unknown
  states, and wrong targets are rejected and retried. The live runs exercised
  both normalization and strict rejection paths.
- **Credential handling secured** — `.env` and `.env.*` are ignored (except a
  future `.env.example`), and the runner reads `OPENAI_API_KEY` literally without
  shell evaluation. Keys and raw completion text are never written to traces.
- **Reproducible live runner** — Added selective `--condition` recovery, safe
  terminal-error capture, input/output token totals, belief-normalization counts,
  low-reasoning backend metadata, and `store=false` requests. Sanitized raw
  traces and a machine-readable panel report are retained under
  `research/results/completion_gpt-5.6-luna_2026-08-20/`.
- **Regression verification** — All 194 Python tests and all 11 public
  engine/static-build tests pass. The Python suite includes the localhost health
  check under an environment that permits a temporary loopback socket.

## Updates 08/19/2026

- **Completion-backed agent boundary** — Added a provider-neutral request and
  response contract, strict decision parser, bounded retry loop, and shared-model
  pair for generic versus single-game Guess Who prompts. Both conditions must
  use the same backend instance and requested model.
- **Operational telemetry in every trace** — Decision steps now record parse,
  validation, and transport failures; retries; per-attempt and total latency;
  input/output/total tokens; response IDs; requested and resolved models; output
  fingerprints; and final self-reported confidence. Failed raw text is not
  retained.
- **Optional real OpenAI adapter** — Added a `store=false` Responses API backend
  with strict JSON-schema output and an optional `llm` dependency group. The
  guarded runner requires `OPENAI_API_KEY`, accepts an explicit model or snapshot,
  runs both prompt conditions, and rejects resolved-model drift. No real-model
  result is claimed today because this host has no API credential. [Read the
  boundary and run protocol](completion_agent_boundary_2026-08-19.md).
- **Failure-path regression coverage** — Added deterministic tests for malformed
  JSON, illegal actions, transport failures, successful and exhausted retries,
  usage aggregation, latency, confidence, trace serialization, and the official
  Responses request shape. All 191 Python tests and 11 public-engine/build tests
  pass.
- **Generic weak control** — Added a game-agnostic, stateless baseline that uses
  a stable seeded hash to choose among legal actions. It reads no rules,
  observations, history, beliefs, or game-specific state, emits no invented
  belief, and is reproducible across processes.
- **Single-game prompted control** — Versioned a Guess Who prompt and a local
  deterministic proxy that follows its one-step balanced-split instruction
  using only public `AgentInput`. It is explicitly recorded as a strong
  heuristic with `isLlm=false`, not presented as either a real LLM result or a
  proof of optimality.
- **Trace provenance and fairer metrics** — Added structured agent-condition
  metadata to every trace. Policy agreement and action regret now exclude the
  forced final identity guess, preventing a trivial action from inflating weak
  policies' scores.
- **Hidden-state channel closed** — Removed secret character names from default
  episode IDs and excluded episode IDs from the generic policy hash, so tracing
  identifiers cannot accidentally influence actions through hidden state.
- **Baseline discrimination confirmed** — Across 100 weak seeds and all 24
  secrets, the generic control averaged 5.9033 turns, 70.29% exact-policy
  agreement, and 0.0483 regret. The prompted proxy averaged 5.6667 turns, 100%
  agreement, and zero regret; this equality with the oracle is an exhaustive
  result for the fixed roster, not a general proof. [Read the baseline study](guess_who_baseline_discrimination_2026-08-19.md).
- **Regression coverage** — All 185 Python tests and 11 public-engine/build tests
  pass. No game, web feature, or deployment artifact was added.

## Updates 08/18/2026

- **First executable benchmark slice** — Connected Guess Who to the unified
  agent contract through a small reusable episode runner, a proved-optimal
  algorithmic oracle, and an auditable `aip-benchmark-trace-v0` JSON export.
  Traces contain observations, information states, legal actions, beliefs,
  choices, confidence, public outcomes, and scores without private reasoning
  text or pre-decision secret leakage.
- **Exact policy and belief scoring** — Every decision now reports tied-optimum
  policy agreement, exact continuation regret, multiclass Brier score, log
  loss, true-state probability, candidate-support mass, and realized
  information gain, plus resolved prior bits per question as information
  efficiency. Missing belief outputs remain explicitly unscored.
- **Proof boundary made explicit** — Benchmark guesses become legal only after
  one candidate remains. This matches the dynamic-programming proof model and
  avoids incorrectly calling the web variant's early-guess action space proved
  optimal.
- **Exhaustive oracle baseline** — Across all 24 secrets, the oracle solved 100%
  in 5.6667 mean turns (worst case 6), with 100% exact-policy agreement and zero
  action regret. [Read the executable-slice analysis](guess_who_benchmark_slice_2026-08-18.md).
- **Cross-game benchmark direction** — Reframed AIP around one research
  question: whether a general strategic-reasoning agent can transfer reusable
  principles across heterogeneous imperfect-information games. Environment
  count is no longer a primary progress metric, and a universal OpenSpiel-style
  engine is explicitly out of scope.
- **Capability and evidence taxonomy** — Classified the existing environments
  across hidden-state reasoning, belief updating, mixed strategy, opponent
  modelling, information acquisition, deception, adversarial search, and
  risk-sensitive decisions. Policy references are now separated into proved
  optimality, equilibrium-backed behavior, strong heuristics, and exploratory
  LLM behavior.
- **Six-environment v1 design** — Selected Kuhn Poker, Goofspiel, Guess Who,
  Moving Worm, Liar's Dice, and held-out Mastermind, with an explicit matrix for
  exact policy, equilibrium, regret/exploitability, belief truth, and heuristic
  truth. [Read the benchmark design](cross_game_benchmark_v1.md).
- **Benchmark Contract v0** — Implemented the only milestone in this update: a
  dependency-free agent input/output contract, legal-action and belief
  validation, capability/evidence enums, and a version-controlled environment
  catalog. No new game or unrelated web feature was added.
- **Regression coverage** — All 180 Python tests and 11 public-engine/build tests
  pass, including six new contract, calibration, evidence-level, and holdout
  checks.

## Updates 08/17/2026

- **Spoiler-safe worm challenge** — The minimax hint and guaranteed capture
  sequence are now hidden behind separate Hint and Answer controls; the opening
  guide no longer leaks the solution, and long search histories scroll inside
  their panel instead of overflowing the page.
- **Sharper case-game negotiation** — Banker offers are now deliberately below
  the remaining prize expectation, the offer screen preserves the latest
  reveals and every remaining value, and the negative reservation-price label
  has been replaced with a clear nonnegative risk reference. Players also get
  one counter-offer per game, with acceptance ending the game and rejection
  automatically continuing it.
- **Two-mode Blackjack learning** — Added Normal and Practice modes, clearer
  dealer/player seat framing, and per-decision basic-strategy feedback. The UI
  now states the exact implemented action set: Hit, Stand, and Double are live;
  Split, Surrender, and Insurance remain intentionally unavailable.
- **Readable code entry** — Bulls & Cows input now uses high-contrast dark,
  heavier digits on a brighter field, including clearer placeholder and caret
  treatment.
- **First-turn guidance for harder games** — Added bilingual, action-specific
  opening briefings to Kuhn Poker, Liar's Dice, Love Letter, Kelly Survival,
  Goofspiel, and the adversarial worm puzzle; the guide disappears after the
  player commits the first meaningful action. A dedicated 15×15 Battleship
  briefing explains its large-board cadence before combat.
- **Probability-based post-match reviews** — Restricted RPS and Goofspiel now
  separate score variance from policy quality, reporting equilibrium-support
  coverage, the average probability assigned to chosen actions, repeated-move
  exposure, and any zero- or low-frequency bidding rounds.
- **Faster, auditable large-board Battleship** — The 15×15 board now uses fair
  two-shot salvos for both sides, shows shots remaining before the AI responds,
  and reports search-versus-target mode, density coverage, tied best cells,
  explored-board progress, and confirmed enemy segments.
- **Protected-target bug fixed** — Love Letter now disables the AI as a Prince
  target while Handmaid protection is active and automatically selects the only
  legal self-target instead of letting a visible action fail after submission.
- **Honest mixed-strategy guidance** — Goofspiel now calls the highlighted bid
  the highest-frequency equilibrium action and explicitly tells players to
  randomize by the full distribution, rather than implying one fixed card is
  always optimal.
- **Mobile and keyboard usability** — Enlarged lobby, GitHub, language, and home
  controls to 44 px touch targets on phones and added visible focus treatment to
  native select menus without introducing horizontal overflow.
- **Full player-route audit** — Traversed all 15 public detail pages and ran
  complete game loops in both runtimes; checked rules/restart/back controls,
  translations, duplicate IDs, unnamed controls, busy states, 390 px overflow,
  and browser logs. [Read the
  audit and next priorities](player_experience_audit_2026-08-17.md).
- **Daily stability pass** — All 167 Python tests plus 11 public-engine and
  static-build tests pass, including a deterministic regression for the
  protected Prince edge case.

## Updates 08/16/2026

- **Secret Bidding is playable** — Added a bilingual four-round Goofspiel game
  to the public lobby, with hidden simultaneous bids, public finite inventories,
  reveal history, clear beginner-facing rules, and responsive controls.
- **Exact equilibrium AI** — Solved every four-card public state with rational
  zero-sum dynamic programming and primal/dual LP checks, then exported 692
  policies so the zero-backend browser can respond instantly without seeing the
  player's current bid. [Read the strategy audit](goofspiel_ai_2026-08-16.md).
- **Strategy stress test** — Across 2,000 fixed-seed games, equilibrium play
  stayed near the symmetric value of zero while uniform random and always-high
  play lost 1.644 and 2.093 points per match on average, respectively.
- **Adversarial Manor Mystery** — Opponents can now choose the legal reveal that
  preserves the most ambiguity, while the advisor minimizes worst-case remaining
  solutions. It solved all 50 adversarial seeded cases within eight suggestions,
  but remains local-only pending opponent turns, accusation risk, and notebook UI.
- **Daily stability pass** — Expanded Python and public-engine decision-loop
  coverage for the new game, rebuilt the static deployment, and checked the
  bilingual player journey and mobile layout; all 163 Python plus 10
  public-engine tests pass.

## Updates 08/15/2026

- **Next-game shortlist** — Compared a Clue-like original mystery, Goofspiel,
  Leduc Hold'em, and Micro Stratego across familiarity, player agency, AI
  feasibility, browser fit, and overlap with the current lobby. [Read the ranked analysis](next_game_candidates_2026-08-15.md).
- **Local Manor Mystery prototype** — Added an exact hidden-deal information
  set, ordered passes, private card reveals, posterior filtering, and a
  one-step information advisor without exposing the game in the web lobby.
- **Early strategy evidence** — Across 200 seeded cases, the information
  advisor solved 100% in 3.995 suggestions on average (worst 6), versus 81.5%
  within the limit and 9.595 suggestions for non-repeating random play.
- **Exact Kuhn Poker equilibrium** — Corrected the AI's first-seat Q call
  frequency from `1/3` to `2/3` after check-bet while retaining `1/3` for the
  distinct second-seat information set.
- **Exhaustive exploitability oracle** — Added an exact rational evaluator that
  checks all 64 pure best responses from each seat. It proves zero
  exploitability for the corrected policy and reproduces the old policy's
  `1/9`-chip-per-hand weakness. [Read the full audit](kuhn_poker_ai_2026-08-15.md).
- **Private-card-aware guidance** — Expanded the bilingual rules and made the
  live bet prompt respect the player's known card: a J holder can rule out a J
  bluff, while a K holder can identify the equilibrium bet as a J bluff.
- **Cross-runtime consistency** — Published strategy-scope metadata and the
  position-aware policy in both the Python service and zero-backend browser
  engine, then rebuilt both deployable targets.
- **Daily stability pass** — Verified complete single-player loops, the local
  health endpoint, 390px responsive layout, first-screen navigation, language
  switching, and clean browser logs; all 156 Python plus 10 public-engine tests
  pass.

## Updates 08/14/2026

- **Strategy optimality audit** — Classified every playable game as exact,
  rule-scoped optimal, equilibrium-backed, strong heuristic, or
  objective-dependent instead of using “optimal” as a generic quality label.
  [Read the comparisons and limitations](strategy_audit_2026-08-14.md).
- **Smarter Battleship hit pursuit** — On 10×10 and 12×12 boards, density AI
  now requires candidate ships to explain a full connected hit line, removing
  misleading perpendicular targets after consecutive hits.
- **Evidence-gated large-board behavior** — Kept the legacy 15×15 focus rule
  after the first generalized prototype worsened tail risk; paired same-seed
  tests now protect both mean performance and P90 before accepting an AI change.
- **Reproducible cross-policy tooling** — Added a Love Letter match simulator,
  legacy-versus-enhanced Battleship audits, strategy-scope metadata, and fresh
  2,000-match / 3,000-tournament / 1,000-chase comparisons.
- **Daily stability pass** — Completed the local player journey on a 12×12
  board through a two-hit information update, verified 390px layout and clean
  browser logs, and passed all 146 Python plus 10 public-engine tests.

## Updates 08/13/2026

- **Player-journey hierarchy cleanup** — Restored the lobby's beginner-to-
  challenge progression, moved the two medium games ahead of the hard tier,
  and synchronized every bilingual detail page to unique CASE 01–14 labels.
- **Case-order regression guard** — Added an asset-level test that fails when
  the lobby order, Chinese detail label, or English detail label drifts again.
- **Honest multi-target verification** — Fixed the one-command verifier so it
  rebuilds both the deployable Worker bundle and the zero-backend GitHub Pages
  lobby before testing them, eliminating stale-build false failures.
- **Full player-facing regression pass** — Rechecked first-entry rules, top-of-
  page entry, visible lobby return, console output, all complete single-player
  decision loops, and the shared service contract; all 143 Python and 10 web
  tests pass.
- **Kelly survival tournament** — Added a virtual-capital single-player game
  with a permanent 1:1 / 50% baseline, dynamic odds-probability tradeoffs,
  five skill-based AI rivals, periodic eliminations, and a 12-round title race.
- **Growth versus survival audit** — A repeatable 3,000-game comparison found
  Kelly won 22.93% with 54.03% survival, while double Kelly raised title rate
  to 28.73% but cut survival to 46.70%. [Read the model and results](investment_tournament_ai.md).
- **Risk-literate interface** — Added bilingual beginner rules, expected-return
  and Kelly calculations, selectable 0–75% virtual positions, hidden rival
  decisions, responsive rankings, and explicit no-real-money framing.
- **Daily regression expansion** — Added deterministic mathematics, checkpoint
  elimination, seeded tournament, service, full browser-engine match, and
  shared-state contract coverage before rebuilding the public lobby; all 142
  Python and 10 web tests pass.

## Updates 08/12/2026

- **Love Letter duel shipped locally** — Added a complete two-player 16-card
  deduction match with all eight role effects, bilingual rules, responsive UI,
  public discard beliefs, and first-to-four scoring.
- **Belief-aware opponent** — The new AI estimates the player's card only from
  information it is legally allowed to observe; a 2,000-match seeded audit found
  a 92.00% win rate against random play. [Read the strategy scope and results](love_letter_ai.md).
- **Full-match regression coverage** — Python and browser tests now play entire
  Love Letter matches, verify hidden-hand boundaries, forced Countess play, and
  repeatable advice before rebuilding the zero-backend lobby; all 137 Python
  and 10 web tests pass.
- **Cross-project architecture audit** — Compared AIP with OpenSpiel,
  PettingZoo, and Gambit, then [recorded which ideas fit this lightweight lobby](platform_comparison_2026-08-12.md)
  and which would add unnecessary research-framework complexity.
- **Enforced playable-state contract** — Every game now publishes `gameId`,
  `phase`, and unique `legalActions`; the Python service and both JavaScript
  runtimes reject malformed future game plugins at their shared boundary.
- **Dynamic conformance coverage and parity fix** — Registry-wide tests now
  audit every playable game automatically, and the public Moving Worm engine
  now matches Python's valid 2–12-hole range instead of rejecting two holes.
- **Clear cross-game operation feedback** — Added one bilingual, accessible
  processing indicator shared by session creation, restarts, and every game
  action, so clicks never appear to be silently ignored while the UI is locked.
- **Safer local-service boundaries** — Prevented oversized or invalid-length
  JSON bodies from being read, disabled stale caching for local UI assets, and
  added regression coverage around the request boundary.
- **One-command architecture verification** — Added `scripts/verify.py` to run
  the Python suite, rebuild the zero-backend public mirror, and test the browser
  engine with an explicit Node fallback for environments without global `npm`.
- **History-aware game navigation** — Added stable `#lobby` and `#game/<id>`
  routes so browser Back and Forward move between the lobby and an active game
  instead of unexpectedly leaving the site. Direct game routes also recover
  safely, while invalid routes return to the lobby.
- **Keyboard-safe rule dialogs** — Rules now receive focus when opened, keep
  keyboard focus inside the modal, close with Escape, and return focus to the
  control that opened them (or the visible Rules button after an automatic
  first-visit tutorial).
- **Daily cross-runtime verification** — Rebuilt the zero-backend public mirror,
  exercised the local lobby and Pirate Council in a real browser, checked clean
  browser logs and route/focus behavior, and passed all 131 Python plus 10 web
  engine/build tests.

## Updates 08/10/2026

- **Playable Guess Who identity lab** — Promoted the researched 24-character
  model into the public bilingual lobby with eight public yes/no questions,
  clickable character guesses, live eliminations, explicit information sets,
  session scores, and complete beginner rules.
- **Exact strategy adviser** — Added a one-click dynamic-programming adviser
  that minimizes expected questions for the fixed roster and question bank. It
  averages 5.667 turns including the final guess and has a proven six-turn
  worst case; the UI labels this model-specific scope instead of claiming a
  universal Guess Who optimum.
- **Cross-runtime and user-journey verification** — Kept the Python server and
  zero-backend public engine behavior aligned, completed a browser-played optimal
  round, exercised wrong guesses and bilingual state retention, checked 390px
  mobile overflow, and passed all 126 Python plus 10 web tests.

## Updates 08/09/2026

- **Eleven-game user journey audit** — Tested every playable game as a new
  desktop and 390px mobile user, including rules, first decisions, feedback,
  lobby returns, responsive overflow, and browser error logs.
- **Clarity and mobile fixes** — Removed Blackjack's narrow-screen overflow,
  synchronized Liar's Dice inputs with each new legal bid floor, and made the
  Pirate Council explain exactly why Submit is locked.
- **Guess Who optimal-policy laboratory** — Added a local-only 24-character
  information-set model and compared random, fixed-order, entropy, minimax, and
  exact dynamic-programming agents. The proven model-scoped optimum averages
  5.667 turns including the final guess and needs at most 6.

## Updates 08/08/2026

- **Playable Hidden Pursuit** — Added an 18-node, two-detective hidden-movement
  game with Taxi/Bus signals, scheduled reveals, live belief-set elimination,
  an evasive-information AI, bilingual rules, responsive map controls, match
  history, and ephemeral browser-only sessions.
- **AI exploration before integration** — Built the Python model first and ran
  1,000-game policy comparisons. Random detectives captured the information-aware
  fugitive in 38.2% of games, while belief-pursuit captured it consistently,
  confirming that public-signal reasoning materially changes results.
- **Cross-runtime parity** — Added equivalent Python, local-service, public-worker,
  complete-game-loop, hidden-information, and static-build tests so the new game
  follows the same modular session boundary as the existing lobby.

## Updates 08/07/2026

- **Daily reliability audit** — Re-ran the complete Python and zero-backend
  browser-engine suites, repeated full game loops, and checked build and public
  entry behavior before release.
- **Bounded AI memory** — Converted the Bulls and Cows adviser cache to a
  256-state least-recently-used window, preventing one long-running local
  session or research process from accumulating information sets without limit.
- **Backend Battleship strategy audit** — Added a repeatable Python-only
  experiment across 10×10, 12×12, and 15×15 fleets, including paired tail-risk
  comparisons so probability density is measured as a strong heuristic rather
  than incorrectly presented as a per-game optimum.

## Updates 08/06/2026

- **Stability and flow hardening** — Bounded temporary sessions to prevent
  long-running memory growth, made preferences safe when browser storage is
  unavailable, cancelled stale game requests when returning to the lobby,
  stabilized consecutive toast messages, localized network/session failures,
  and added full 15×15 Battleship and session-expiry regression coverage.
- **Cross-game usability audit** — Repeated every playable game entry/exit flow,
  verified language switching preserves active input, confirmed 390px mobile
  layouts have no page-wide overflow, and completed ten repeated browser-engine
  stress rounds without console warnings or errors.
- **Bulls and Cows strategy lab** — Upgraded the small Mastermind prototype into
  a standard 0–9 four-digit deduction game with 5,040 hidden worlds, explicit
  candidate elimination, leading-zero support, optional minimax AI suggestions,
  worst/expected partition analysis, per-guess information gain, and session averages.
- **AI benchmark and next-game review** — Added a repeatable browser-engine
  simulation and documented the bounded minimax strategy, its non-optimality caveat,
  a 100-game 5.29-attempt benchmark, and Scotland Yard as the leading next solo game.
- **Regression review** — Expanded Python and public-browser tests around hidden-code
  feedback, malformed input, candidate accounting, complete AI play, and static UI wiring.

## Updates 08/05/2026

- **Scalable, colored Battleship fleets** — Enlarged the desktop boards, added
  10×10, 12×12, and 15×15 seas with density-matched fleets, assigned every ship
  a distinct color, added collision-safe 90° rotation controls, and preserved
  usable cell sizes on mobile with board-local scrolling.
- **Playable solo Battleship** — Promoted the Battleship research prototype into
  the bilingual web lobby with fleet randomization, hidden enemy deployment,
  alternating fire, sink detection, probability-density AI, decision explanations,
  responsive 10×10 boards, complete rules, and future multiplayer-ready sessions.
- **First-play guidance and Battleship research** — Added explicit lobby action
  labels and one-time automatic rule tutorials, plus a local Battleship simulator
  comparing random, hunt/target, and probability-density AI before future UI integration.
- **Hardening and mobile usability pass** — Fixed a Liar's Dice AI private-hand
  information leak, rejected malformed and fractional game inputs, corrected
  double-digit lobby numbering, improved compact-screen controls and rule panels,
  added keyboard/focus accessibility, and expanded randomized regression tests.

## Updates 08/04/2026

- **End-state hardening and difficulty order** — Fixed the browser case game's
  missing final opening round, added explicit final-offer and kept-case results,
  sorted the lobby from beginner to challenge, and added complete multi-game
  decision-loop regression coverage.
- **Full beginner rulebooks** — Expanded every playable game's help panel into
  a six-part tutorial covering the player's role, objective, click-by-click
  flow, a concrete example, end conditions, and plain-language terminology.
- **Beginner-friendly game guidance** — Rewrote every rules panel as an actionable
  tutorial with goals, exact clicks, feedback interpretation, end conditions,
  and strategy tips; entering a game now jumps to the top and the lobby return
  control is a prominent button.
- **Playable Mastermind information-set lab** — Added a solo hidden-code game with
  exact/partial feedback, candidate-world elimination, a worst-case partition
  suggestion, ten-attempt pressure, bilingual controls, and a visible solve log.
- **Playable Liar’s Dice** — Added a two-player hidden-dice match with wild ones,
  public lexicographic raises, explicit challenge decisions, exact binomial odds,
  an adaptive AI, round history, and a bilingual information-set panel.
- **Backend-free public mirror** — Published all nine playable games at
  [y36366363.github.io/Asymmetric_Information_Puzzles](https://y36366363.github.io/Asymmetric_Information_Puzzles/).
  Game state and AI now run entirely inside the visitor's browser, with no
  ChatGPT request, account, server session, or saved data; refreshing starts over.

## Updates 08/03/2026

- **Public production deployment** — Published the bilingual lobby and all
  seven playable games at
  [aip-asymmetric-games.jyao27254718.chatgpt.site](https://aip-asymmetric-games.jyao27254718.chatgpt.site),
  with dependency-free edge execution, ephemeral sessions, and live health checks.
- **Playable blackjack strategy lab** — Added a six-deck S17 table, hidden
  dealer hole card, hit/stand/double decisions, rule-scoped basic-strategy AI,
  autoplay, bankroll tracking, and per-decision strategy auditing.
- **Playable restricted RPS lab** — Added finite public move inventories,
  simultaneous hidden choices, an exact finite-state minimax baseline,
  bounded adaptive exploitation, probability diagnostics, and match simulation.
- **Playable E-Card asymmetric duel** — Added alternating Emperor and Slave
  roles, simultaneous hidden card selection, five-times underdog rewards,
  adaptive mixed-strategy AI, public duel history, and bilingual round analysis.
- **Playable Kuhn Poker** — Added a repeatable three-card poker match against
  a mixed-strategy AI, with alternating first position, bluffing, live chip
  scores, private-card information sets, bilingual play, and post-hand analysis.

## Updates 08/02/2026

- **Bilingual navigation and project links** — Added a persistent Chinese/English
  switch across all playable games, a GitHub mark linking to the repository,
  and direct local-lobby and GitHub links at the very top of this README.
- **Deterministic smart-worm opponent** — Removed random capture entirely,
  made every miss preserve a worst-case legal escape trajectory, emphasized the
  live check counter, and added a regression proving repeated wrong checks never win.
- **Playable pirate council** — Added a human-authored gold proposal screen,
  rational continuation-aware voters, individual vote explanations, survival
  consequences, and comparison with the backward-induction equilibrium.
- **Adversarial task-4 game mode** — Upgraded the moving-worm game from a
  random simulation to a true worst-case opponent driven by its public belief state.
- **Playable moving-worm search** — Added a second lobby game with a hidden
  moving target, interactive hole checks, public belief-state tracking, random
  legal movement, and the shortest minimax capture sequence as an optional hint.
- **Reliable local preview launch** — Added a double-click macOS launcher,
  health endpoint, existing-server detection, automatic occupied-port fallback,
  and verified the complete first-round flow in a real browser.
- **Local playable game lobby** — Added a dependency-free local browser UI,
  pluggable game registry, private in-memory sessions, and a fully playable
  26-case banker game with live risk metrics and decision history.
- **Liar's Dice belief and challenge engine** — Added private-hand information
  sets, exact binomial claim odds, cost-sensitive challenge thresholds, legal
  raise ranking, Bayesian bluff-type inference, and Monte Carlo verification.
- **Sequential case-and-banker lab** — Added the standard 26-case prize board,
  configurable opening and offer schedules, expected value and CARA certainty
  equivalents, exact next-offer projection, reproducible simulation, and Bayesian
  learning over hidden banker types.

## Updates 08/01/2026

- **Public leadership and convention selection** — Separated raw high-bid
  dominance from majority legitimacy, added competing 101+ leadership signals,
  pairwise public-price runoffs, and median selection among 1/5/25 conventions.
- **Costly leadership and majority enforcement** — Added a 101-price leadership
  signal, symmetric all-bid-1 norm, majority expulsion of attributable defectors,
  social-deviation simulation, and the finite-horizon enforcement boundary.
- **Price-only tacit auction coordination** — Added anonymous public-price
  signals, a low-price convention with collective punishment, deviation-noise
  simulation, and patience thresholds for indefinite repeated auctions.
- **Repeated all-pay auction lab** — Added a formal 100-value auction model,
  symmetric mixed-equilibrium benchmark, finite-budget multi-round simulation,
  and comparisons of naive, cautious, rational-benchmark, and cooperative play.
- **Prisoner timing and risk analysis** — Added exact coupon-collector and
  single-counter completion distributions, closed-form expectations, Monte Carlo
  validation, confidence deadlines, and a configurable false-declaration trade-off.
- **Prisoners-and-light coordination** — Added safe designated-counter plans
  for known-off and unknown initial light states, reproducible random simulation,
  execution traces, and an explicit distinction between safety and finite-time completion.
- **Village eye-colour induction** — Added a configurable common-knowledge
  solver that identifies the simultaneous action night, exposes the day-by-day
  counterfactual reasoning, and demonstrates why a public announcement is essential.

## Updates 07/31/2026

- **Guaranteed moving-worm capture** — Added shortest-path search over evolving
  hole information sets, a six-check guarantee for five holes, and a stepwise
  explanation of the forced parity change after every miss.
- **Robust bean-taking analysis** — Added five-player minimax solving over an
  uncertain pile-size interval, exact-count safe-action ranges, zero-risk action
  intersection, and a conservative recommendation when no action is universally safe.
- **Public-knowledge hat solver** — Added finite-world information sets,
  simultaneous public announcements, repeated world elimination, and explicit
  discovery-delay traces for arbitrary two-colour hat configurations.
