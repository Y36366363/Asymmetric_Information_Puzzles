# Which distinctions does an optimal strategy need?

This is a deterministic replication of exploratory calculations for the fully leaked game, with additional sizes and a joint minimum. It does not revise the original observation audit. The same public prefix can have different values under different starting information structures.

## Reproduce

Use Python 3.12 and the [verification environment](README.md). No API, random sampling or new solver dependency is needed.

```sh
PYTHONPATH=src python scripts/audit_goofspiel_necessity.py --output output/necessity
cmp output/necessity/report.json research/results/goofspiel_necessity_2026-12-19/report.json
cmp output/necessity/pairs4.csv research/results/goofspiel_necessity_2026-12-19/pairs4.csv
PYTHONPATH=src python -m pytest -q tests/test_goofspiel_necessity.py tests/test_goofspiel_compressed_br.py
```

[Design](../../../configs/goofspiel_information_necessity_2026-12-19.json) · [Results](../../results/goofspiel_necessity_2026-12-19/report.json) · [Pair table](../../results/goofspiel_necessity_2026-12-19/pairs4.csv) · [Resource sample](../../results/goofspiel_necessity_2026-12-19/resources.json) · [Tests](../../../tests/test_goofspiel_necessity.py)

The CSV encodes each completed round as `prize-bid0-bid1`, in time order. A blank history denotes the opening. The next three columns identify the current prize and the two distinct pending bids. The next two columns list all minimizing replies. Binary flags then record the three necessity tests, the three standard tie policies, the minimum-distinction profile, the intersection of the three standard policies and the fourth witness policy. All tests compare full behavioral distributions, including at zero-reach nodes. In this table the distributions are uniform on their listed or selected supports.

## Definitions

Each player starts with cards 1 through n. A uniformly random permutation of the same values supplies prizes. Each round consumes both bids. The higher bid scores the current prize and ties discard it. Payoffs are opposite score differences. The intended rule conceals the pending first bid. In the analyzed game player 1 observes it before replying. All earlier rounds are public. The latter game has perfect information.

Fix the entire public history and a newly revealed prize. Let M be player 0's payoff matrix including optimal continuation after the two bids. A constant past score can be subtracted. Its value with full disclosure is v = max over rows of the row minimum. For a pending bid a, write A(a) for all minimizing columns of that row. An edge e is one unordered pair of distinct pending bids a and a′ at this one context. A strategy distinguishes e if its two reply distributions differ.

* **Root necessity** asks whether every player 1 strategy minimizing the best achievable payoff of player 0 from the start distinguishes e.
* **Local necessity** asks the same question starting immediately after this prize is revealed, before the first bid. This is a continuation game with all subsequent rounds. It is not the immediate prize payoff.
* **SPE necessity** asks whether every subgame perfect equilibrium of the original fully leaked game distinguishes e, including after either pending bid. The equilibrium concept and backward induction are standard, see [MIT 14.126, Lecture 2, slide 9](https://live.ocw.mit.edu/courses/14.126-game-theory-spring-2024/mit14_126_s24_lecture_2_refinements.pdf#page=9).

## Proposition 1. Single equality and optimal replies

In this finite two-player zero-sum game, imposing equality of the two reply distributions strictly raises player 0's root value exactly for root-necessary pairs. The analogous statement holds at the prize-local root. Furthermore,

**e is SPE-necessary if and only if A(a) and A(a′) are disjoint.**

**Proof.** The behavioral strategy spaces are compact, the equality constraint is closed and the best-response payoff is continuous. Minimizing the latter over a restricted set attains the old value exactly when some old minimizer satisfies the restriction. This argument applies at either root. The remaining moves after a pair of bids can always be optimized separately because past bids become public.

In the original game every pending bid starts its own subgame. Backward induction fixes continuation values even when optimal actions tie. At a response node any optimal distribution must be supported on its row's minimizing replies. A common distribution must therefore have nonempty support in the intersection. Conversely, choose the same point mass on a common minimizer at both nodes, optimize all other responses and choose maximizing first bids by backward induction. This gives an SPE with equal responses on the pair. This last step uses independent response nodes in the original game. Applying it after information sets have been merged would generally be invalid.

## Proposition 2. Nesting

The root-necessary set is contained in the local-necessary set, which is contained in the SPE-necessary set, which lies within the reference split pairs.

**Proof.** If equality is compatible with a local minimizer, replace the continuation in a backward-induction profile by such a minimizer and a local equilibrium counterpart. The value at this prize is unchanged. Earlier nodes can preserve their values, so a root-optimal player 1 strategy can also obey equality. If an SPE obeys equality, its restriction to the prize subgame is a local equilibrium and obeys it too. These two contrapositives give the inclusions. Only pending-bid pairs were tested. The argument uses one equality at one exact public prefix, with no coupled restrictions elsewhere.

For example, with opening prize 1 the four rows of M are

```text
-1 -2  1  3
-1 -1 -2  1
-4 -1 -1 -2
-8 -4 -2 -1
```

Reply 2 against both 1 and 4 leaves those rows at −2 and −4. The other rows can use their minimizing replies. The maximum remains −2. After bid 4, reply 1 would instead yield −8 to player 0. Equal replies are compatible with the local and root values but violate sequential optimality in that response subgame.

## Proposition 3. The minimum for one complete SPE

Let D(s) be the set of distinguished pairs for a particular SPE s. Then

```text
size(intersection over s of D(s)) <= minimum over s of size(D(s)).
```

The inequality can be strict. For this count, a minimizing SPE may always be chosen pure.

**Proof.** Every D(s) contains the intersection. In any SPE replace each player 1 distribution by the smallest element of its support, using the same selection rule everywhere. Equal distributions remain equal. Each selected action is still a minimizer, so values and backward optimality are preserved. Player 0 may choose a pure maximizing bid. Thus the replacement cannot increase the count. Choices at separate public contexts are independent, and each unordered pair belongs to exactly one context. Minimizing the count separately at each context and summing attains the global minimum.

For an independent computation, group rows into blocks on which a common minimizing reply exists. Maximize the sum of within-block pair counts, or equivalently minimize the number of cross-block pairs. If two chosen blocks use the same reply they can be combined, so the best partition and best pure plan have the same optimum. The second algorithm recursively chooses a feasible block containing the first remaining row, then solves the remainder.

After the completed round (prize 1, bids 1 and 4) and current prize 2, the minimizing sets for pending bids 2, 3 and 4 are {2}, {1,2} and {1}. Only the outer pair is individually necessary. The middle distribution cannot equal both distinct point masses. Every single strategy distinguishes at least two pairs here. Four rounds have 23 contexts with this one-pair gap, all in round two.

## Results

| Rounds | All pairs | Root | Local | Every SPE | Minimum in one SPE | Smallest | Largest | Uniform |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 3 | 63 | 0 | 20 | 32 | 32 | 35 | 37 | 40 |
| 4 | 4,056 | 97 | 1,702 | 2,386 | 2,409 | 2,556 | 2,585 | 2,754 |
| 5 | 507,050 | 2,275 | 231,418 | 300,508 | 302,867 | 314,944 | 314,296 | 328,503 |

At four rounds the three standard policies jointly distinguish 2,387 pairs. After the completed round (prize 3, bids 1 and 2) and current prize 2, pending bids 2 and 3 allow replies {3} and {1,3,4}. All three policies distinguish them. The fourth policy replies 3 to both and otherwise follows the smallest minimizer. It distinguishes 2,556 pairs, changing which pairs are distinguished. Intersecting all four returns exactly the 2,386 forced pairs. The set equality follows from the exhaustive support test here. Finite samples of equilibria alone give only an upper bound on the intersection over all SPEs.

The generic full-tree best-response evaluator checks the three standard policies, the fourth witness and the minimum-count strategy at four rounds. All yield −2 with zero exploitability. Three rounds yield 0 for the four applicable profiles. Best responses at the root alone cannot certify subgame perfection. The action-support checks supply the off-path evidence. Five rounds use the exact terminal oracle and separate minimum-count calculation, without materializing profiles for the generic best-response evaluator. An [additional exact best-response recursion](../../../tests/test_goofspiel_compressed_br.py) checks the four inventory-based profiles at every size. Against such an opponent the past score is an additive constant, so conditioning on earlier triples cannot improve the best response at a given inventory and prize. At five rounds all four profiles yield −5 with zero exploitability. The history-specific fourth witness is checked by the generic evaluator only.

## Independent computation and scope

The [inventory algorithm](../../../src/aip/puzzles/goofspiel/necessity.py) retains ordered public histories. With m cards left the expected count is (n!/m!)³ × m × C(m,2). Merging two bids gives the value of the two-row simultaneous matrix for their block. Player 0 chooses the best block. The algorithm maximizes the lower envelope of column payoffs over the first player's binary mixture.

For propagation, let t be the threshold a conditional improvement must strictly exceed to affect the root. It is zero at any opening prize. At an ancestor with value v, if another cell in the same row is at most v+t, changing the target cell cannot raise that row above the threshold. Otherwise the new threshold for the next revealed prize is (v+t−Mᵢⱼ)(m−1), because only one next prize changes. Equality at the threshold gives no root improvement.

The [second implementation](../../../src/aip/puzzles/goofspiel/necessity_oracle.py) traverses the uncompressed tree to terminal score differences. It sums over prize permutations, minimizes the larger of the two row payoffs by checking pure columns and mixtures of two columns where the payoffs cross, and recomputes ancestor minima for positive changes. It checks every ordered pair ID, both minimizing sets, root, local and SPE flags, and the minimum via feasible blocks. It visits 1,066, 68,245 and 8,530,656 histories. The two computations share game rules, so agreement cannot resolve a misread rule. The four-round root and local results also reproduce the December 17 single-repair digest.

Resource samples use separate Python processes. The common census and terminal-check phase excludes generic profile evaluation but includes the archived single-repair replay at four rounds. Peak RSS includes interpreter overhead. Timings vary by machine and are excluded from the deterministic comparison.

## Secondary budget check

Reusing the archived 60 opening comparisons, two mergers of four bids induce seven distinct two-block partitions per prize. At prize 3 static single-gain ranking gives 3/8 while conditional greedy and exhaustive search give 7/18. The gap of 1/72 persists under all relevant tie choices. Both rankings match the optimum at the three other prizes. The four examples establish a counterexample to static ranking. They do not establish a general approximation guarantee for greedy search.

These are counts of unordered history pairs, not reach-weighted frequencies, information in bits or numbers of observation fields. The three sizes are related instances of the same rules. Their percentages are descriptive, with no inferred asymptotic trend.
