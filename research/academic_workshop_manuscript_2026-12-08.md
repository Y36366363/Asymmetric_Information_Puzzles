# When Local Checks Pass: Auditing LLM-Generated Observation Models for Imperfect-Information Games

AAMAS Workshop working manuscript · 8 December 2026

> 公开工作稿。中文题目暂定为「局部正确为何不足以认证博弈模型」。正文用英文撰写，文末附中文写作备忘和可复现命令。待选定具体 workshop 后再按其征稿要求排版。

## Abstract

An equilibrium solver can accurately solve a game whose information structure violates its intended rules. We study this failure at the observation interface, where a model declares what each player may observe at a decision. Given a field vocabulary, a reference observation projection, and a finite set of states, we generate pairs whose observations must agree and check the candidate game representation on those pairs. In one-die Liar’s Dice, revealing both dice changes the first player’s value from 0.5 to 1.0. In four-round Goofspiel, revealing the first player’s pending bid only to the second player changes the first player’s value from 0 to −2 prize points. The original and modified models pass the structural and model-internal best-response checks, while the observation audit detects both controlled faults. In a separate development diagnostic of LLM-generated stage tables, reference-free local checks rejected 7 of 19 reference-incorrect tables among 240 emitted tables. In a repair diagnostic, 17 of 24 outputs in one model–feedback condition had a reference-correct proposal but an incorrect table. These cases show why structural consistency, agreement with a local witness, and agreement with reference observation semantics warrant separate judgments.

## 1. Introduction

For an imperfect-information game, the information partition constrains which decisions a strategy can condition on. A model can preserve chance probabilities, legal actions, and terminal payoffs while silently giving a player access to an opponent’s private state. The resulting game may still be structurally valid, and its equilibrium can be computed and independently checked. The certificate then concerns the game encoded by the adapter. If the adapter refines an information set using a prohibited observation, the certificate says nothing about that refinement’s legality under the intended rules.

We investigate three questions.

1. Can one declaration-driven audit find two different information-partition failures in small games?
2. Which reference-incorrect observation tables survive checks that inspect only the emitted data?
3. When a model repairs an observation table, how often do a correct proposal, a correct complete table, and preservation of correct input agree?

The contribution is a scoped audit of observation semantics, with controlled game mutations and empirical examples of local checks missing rule violations. The two game experiments concern specified game adapters. The language-model experiments concern separately authored staged visibility tasks. They provide complementary evidence about the same interface.

## 2. Observation audit

For each player \(i\), a declaration specifies a projection \(O_i(s)\) of state \(s\) onto the fields visible to that player. Public fields are shared, and private fields are restricted to their designated owners. The evaluator supplies the declaration and a finite set of decision records. Within each group of records for the same player with equal projected observations, the generator enumerates unordered state pairs. Each pair requires two nonterminal decision states with the same acting player, the same legal action tuple, and equal candidate information-set keys. The candidate’s information-set keys play no role in generating the obligations. For example, two states immediately before player 1 submits a bid can share the same prize and inventories while differing only in player 0’s pending card. Player 1’s information-set key must remain the same across the pair.

The implementation separates three judgments.

| Judgment | Evidence | Scope |
|---|---|---|
| Structural game audit | The adapter’s tree, chance, legal actions, and information-set consistency | Well-formedness under the adapter’s own representation |
| Local observation consistency | The declared fields, complete table shape, and agreement between the proposal and its own table when both are available | Detectable contradictions or interface violations |
| Reference agreement | A frozen evaluator-owned projection or complete stage table and an explicit comparison | Agreement for the enumerated states or cells |

A stage-table output receives one of `reject_local`, `locally_consistent_unverified`, or `verified`. Here `verified` records exact agreement with the frozen reference within the diagnostic scope. The observation-validation API raises on implicit truth-value conversion and prevents these records from authorizing strategy deployment or freezing. A checked table remains tied to the fingerprints of its subject and reference. The current projections cover declared fields on supplied records. They do not establish that the declaration is complete or verify every possible history abstraction.

## 3. Two controlled game cases

### 3.1 One-die Liar’s Dice

Two players roll independent fair six-sided dice. Player 0 opens with quantity one and a face. Subsequent players may challenge or advance exactly one step along the prescribed bid ladder. Ones are wild for claims about other faces. The utility is +1 for a player-0 win and −1 for a loss. In the intended adapter, a decision key contains the acting player’s die and the public bids. In the injected variant, each acting player’s decision key contains **both** dice and the same public bids. The mutation changes which histories are distinguishable while retaining the physical game tree and payoffs.

Both adapters pass the structural audit, each with 4,141 histories. The information-set count grows from 348 to 2,088. Sequence-form LP and best-response checks give first-player values of 0.5 and 1.0, respectively, and internal exploitability (NashConv divided by two) of zero in both games at the reported numerical precision. The best responses are evaluated independently of LP optimization, using the rules of their respective models. For the intended adapter, the generated contract reproduces the 5,220 manually enumerated observation pairs exactly. The same pairs yield zero violations in the intended model and 5,220 in the injected variant.

### 3.2 Four-card Goofspiel

Two players start with bid cards numbered 1 through 4. The prizes are revealed in a uniformly random order. Each player secretly spends one remaining bid card in each round. The higher bid wins the revealed prize, equal bids discard the prize, and the utility is final score difference. The adapter represents simultaneous bidding as two successive commitments, with the first hidden until the second is made. The sole mutation gives player 1 the pending commitment during that decision in every round. All previous bids are revealed in both games, and neither public inventory changes mid-round. A lockstep traversal checks identical chance, legal actions, state transitions, and terminal payoffs across the two versions.

The preregistered dynamic program uses rational arithmetic. At each public inventory and prize, it forms the payoff matrix from immediate score difference plus continuation value. The hidden version takes the simultaneous matrix-game value. The leaked version takes the minimum response in each row, then the maximum over rows, because player 1 can condition its reply on the committed row. Player 1 can also reproduce any hidden-game strategy by ignoring the disclosure, so the player-0 value is weakly lower. Strategies are expanded to every information set, including those of zero equilibrium reach. The separate best-response evaluator traverses the full ordered public history, uses one deviation per information set, and recomputes values from terminal scores with a frozen absolute tolerance of \(10^{-10}\).

The hidden and leaked games return exact player-0 values of **0 and −2**, respectively, for each of the four possible opening prizes and before the opening prize is drawn. Both structures pass perfect recall on 68,245 histories each, including 13,824 terminal histories. Player 0 has 17,476 information sets in both versions. Player 1’s information-set count rises from 17,476 to 21,328. Evaluated within each model, the profiles’ independent exploitabilities are \(3.82\times10^{-17}\) for the hidden game and zero for the leaked game. The reference groups produce 4,056 observation obligations over the full ordered histories. The hidden version satisfies all of them, and the leaked version violates all of them through its information-set key. An earlier one-round slice with inventory-based positions is archived separately and gives 0 versus 1,032 violations.

Like Tian Ji’s horse-racing strategy, the strategy negative control concedes one contest to assign stronger resources elsewhere. Against fixed prize matching, spending bids `(2, 3, 4, 1)` on prizes `(1, 2, 3, 4)` wins 6 to 4 in every draw order. The independent evaluator confirms the two-point best-response gain. A second allocation, `(3, 4, 1, 2)`, then beats that first shift 7 to 3, while prize matching beats the second shift 7 to 3. Enumerating the 24 prize-to-bid assignments confirms the respective best-response margins of +2 against matching and +4 against the first shift. Even an adaptive response against either fixed mapping induces one such assignment on every realized path, so it cannot exceed the corresponding bound. These controls assume knowledge of a fixed opponent rule. The disclosure experiment changes observation of the opponent’s selected bid, including a bid sampled from a mixed policy. [Leng and Parlar, game-theoretic analysis of Tian Ji’s horse race](https://commons.ln.edu.hk/sw_master/1616/)

| Game and mutation | Structural audit, intended / injected | Observation violations, intended / injected | Model-internal solver result |
|---|---|---|---|
| One-die Liar’s Dice, both dice exposed to the acting player | Pass / pass | 0 / 5,220 of 5,220 obligations | Player-0 value 0.5 / 1.0, exploitability 0 / 0 |
| Four-round Goofspiel, player 0’s pending commitment exposed to player 1 | Pass / pass | 0 / 4,056 of 4,056 obligations | Player-0 value 0 / −2 prize points, exploitability approximately 0 / 0 |

## 4. LLM development diagnostics

### 4.1 Which errors survive local checks?

The staged tasks ask for fields visible to each of two players at two stages and, where applicable, a proposal or a witness of a visibility change. The evaluator scores all table cells against a frozen reference. Proposal correctness and consistency with the model’s own table are separate measurements. The local checker receives the field vocabulary and the model output, without the reference table or the rule text. The audit replays 360 development responses, of which 240 were generated under conditions that requested a stage table. Luna denotes the frozen `gpt-6-luna` configuration (temperature 0, reasoning effort none). Sol denotes `gpt-6.1-sol` (reasoning effort low, temperature omitted).

The responses cover six paired static/dynamic rules, two model configurations, three output conditions, and five repeats per cell. The conditions request a direct proposal, a stage table from which a program derives a proposal, or one reply with both components. The last two contribute the table denominator. The direct-proposal condition cannot show how a hidden intermediate table was formed.

| Input population | Incorrect tables according to reference | Locally rejected incorrect tables | Incorrect tables that survive local checking |
|---|---:|---:|---:|
| Model-emitted tables | 19 of 240 | 7 of 19 | 12 of 19 |
| Single-cell perturbations of 12 correct reference tables | 192 of 192 | 41 of 192 | 151 of 192 |

No reference-correct model-emitted table was rejected by the local checker in this replay (0 of 221). The emitted wrong tables were all from the Luna configuration in this panel. The single-cell perturbations are controlled faults and have their own denominator. The residual wrong tables in either population remained unverified, so these counts describe the residual risk of relying on local checks alone.

### 4.2 When a correct proposal hides a wrong table

In one diagnostic, each condition received the full rules and the starting table. Local feedback reported consistency information, and the semantic-excerpt condition highlighted a rule passage. In the Luna semantic-excerpt arm, all 12 proposals from wrong starting tables matched the reference, but only one full table was repaired. Six additional full tables became incorrect among the 12 initially correct controls, despite correct proposals. Across those two input types, 17 of 24 outputs had a reference-correct proposal and an incorrect table. In ten of those outputs the proposal captured a genuine change while a different field remained wrong. In seven, the proposal contradicted the output’s own table.

For example, a response correctly reports that player 0 loses access to `assay` at the second stage while its table also gives player 0 access to the `handbook` that the specification reserves for player 1 in that stage. Scoring only the witness misses this second field. A different response correctly reports that `public_label` becomes visible to player 0, while its own table omits the field at that stage. Comparing the two components detects this contradiction without requiring the reference truth of every cell.

### 4.3 Repair results

| One-round repair configuration | Joint success on wrong inputs, no / local / semantic-excerpt feedback | Joint preservation on correct controls, same order |
|---|---|---|
| Luna, full-table rewrite | 5/12, 5/12, 1/12 | 7/12, 6/12, 6/12 |
| Sol, full-table rewrite | 12/12, 12/12, 12/12 | 12/12, 12/12, 12/12 |

Joint success requires a correct table and a correct proposal consistent with the table. The 12 wrong seeds come from two rule instances and three error patterns. The observed negative difference for Luna and the Sol ceiling are conditional on this design and these configurations.

A separate Luna diagnostic compared complete rewrites with a constrained list of edits to stage/player/field cells. With neither arm receiving semantic excerpts, patches repaired 0 of 18 assigned incorrect inputs and rewrites repaired 4 of 18. Correct input tables were preserved in 2 of 18 patch assignments and 12 of 18 rewrite assignments. All 72 replies were parseable and schema-shaped, but 20 of 36 patch replies attempted redundant additions or deletions that failed the frozen application contract. On correct patch controls, ten outputs yielded no applicable result table and six yielded valid but incorrect tables. This distinction separates failure to apply an edit from corruption of previously correct cells.

We preregistered a same-task Sol confirmation and froze all 72 matched requests before dispatch. Its first attempt ended in a connection error without an HTTP response, and the run stopped under the preregistered rule. No Sol output was available to score. The repair and preservation results in this comparison therefore concern the completed Luna diagnostic. The aborted Sol execution is preserved with all 72 assigned trials and is excluded from model-performance comparisons. [Sol execution record](results/gamespec_sol_patch_confirmation_2026-12-10/comparison.json)

## 5. Related work and limitations

GameInterpreter identifies information sets, generates extensive-form games for Gambit, and uses tool feedback to debug generated representations. Our study focuses on the information a decision is legally allowed to depend on, and traces the consequences of a violation through the solver and the auditing interface. [Deng, Wang, and Savani, AAMAS 2025](https://www.ifaamas.org/Proceedings/aamas2025/pdfs/p593.pdf)

Wang and colleagues describe an automated consistency assessment using a reference game, reduced strategy comparison, and additional constraints. The overlap in reference-based verification is substantial. Our more specific empirical questions are which visibility faults survive local consistency, how to produce field-level witnesses, and whether repair preserves correct cells. The comparison in this draft is based on the authors’ seminar abstract and requires a full-text check before the submission makes a novelty claim. [Wang et al., seminar abstract](https://www.csc.liv.ac.uk/research/seminars/abstract.php?id=1501)

The Goofspiel baseline uses its explicit four-card, discard-on-tie rules. Exact dynamic solving of Goofspiel has substantial precedent. The bid-matching example illustrates the baseline and sets no priority claim. [Rhoads and Bartholdi, *Computer Solution to the Game of Pure Strategy*](https://www.mdpi.com/2073-4336/3/4/150)

The game variants inject faults by construction. These measurements do not estimate error rates for LLMs generating full games. The LLM outputs are clustered within a small number of developer-authored rule instances, with technical repetitions and shared frozen references. We use descriptive counts. The reference is independent of the model output, but was not produced by external adjudicators. Common reference errors can survive both scoring paths. The current experiments do not identify a model’s internal reasoning, establish superiority of one feedback method across game families, or certify end-to-end translation.

## 6. Conclusion

An observation model can pass local or structural checks while representing the wrong game. In two controlled cases, a finite, explicitly declared observation contract detects forbidden distinctions. In model-generated outputs, complete tables, isolated proposals, and repaired outputs carry different evidence. Reporting their correctness separately exposes both missed violations and repair-induced regressions before the results are considered for policy certification.

---

## 复现与作者备忘

### 为什么先保留四牌版

四牌保留了田忌赛马式的取舍。每张竞价牌只用一次，把小牌用在哪一轮，会影响其余奖牌还能用什么去赢。这里争的是奖牌总分，因此要放弃哪一轮也取决于奖牌值。下表每行的出牌顺序按奖牌 1、2、3、4 排列，翻出的先后顺序可变。

| 已知对手的固定出价 | 回应的固定出价 | 回应者得分 |
|---|---|---:|
| `(1, 2, 3, 4)` | `(2, 3, 4, 1)` | 6∶4 |
| `(2, 3, 4, 1)` | `(3, 4, 1, 2)` | 7∶3 |
| `(3, 4, 1, 2)` | `(1, 2, 3, 4)` | 7∶3 |

如果提前知道对手的任意固定排列，按对手的牌值 1、2、3、4 分别用 2、3、4、1 来回应。设对手的 4 用在价值为 `p` 的奖牌，你丢掉这张、赢下其余三张，分差就是 `10 − 2p ≥ 2`。这个构造给出了至少能赢的分差。

Workshop 可以把第一、二行用作策略校准。给出固定对手规则，检查回应是否每张牌只用一次、终局分差是否达到精确最佳回应。主实验继续检验谁可以在提交前看到当轮实际出价，并用完整树核对价值从 0 到 −2 的变化。四牌的两个任务都能穷举，指标和假设可以各自交代清楚。公开十三牌版采用同价奖池滚存和启发式对手，本文的数值只适用于四牌弃置平局奖牌规则。

### 证据与代码位置

| 本文结果 | 当前仓库内的程序与冻结产物 |
|---|---|
| 一骰价值和私骰泄露 | [审计脚本](../scripts/audit_one_die_private_information_semantics.py) · [冻结结果](results/one_die_private_information_semantic_audit_2026-10-16.json) |
| 观察义务及早期秘密提交切片 | [义务生成](../src/aip/core/game_spec.py) · [跨游戏脚本](../scripts/audit_game_spec_observation_slice.py) · [冻结结果](results/game_spec_observation_slice_2026-10-17.json) |
| 完整四轮秘密提交的价值差 | [预注册](../configs/goofspiel_four_round_commitment_preregistration_2026-12-08.json) · [审计脚本](../scripts/audit_goofspiel_full_commitment.py) · [冻结结果](results/goofspiel_four_round_commitment_value_2026-12-08.json) · [回归测试](../tests/test_goofspiel_full_commitment.py) |
| 四牌均衡与匹配出价 | [精确求解器](../src/aip/puzzles/goofspiel/solver.py) · [最佳回应回归测试](../tests/test_goofspiel.py) |
| 局部检查的覆盖边界 | [局部检查器](../src/aip/benchmark/gamespec_local_checks.py) · [冻结结果](results/gamespec_local_checker_audit_v9_2026-10-31.json) · [三状态防护](../src/aip/core/observation_validation.py) |
| 摘句反馈与表—提案错配 | [修复对照](results/gamespec_feedback_repair_v11_2026-11-03/comparison.json) · [逐格复核](results/gamespec_cell_audit_v12_2026-11-05.json) |
| Luna 整表重写与补丁 | [离线重评分](../scripts/replay_gamespec_patch_portable.py) · [冻结结果](results/gamespec_patch_diagnostic_v12_2026-11-06/comparison.json) · [计数口径](results/gamespec_patch_diagnostic_v12_2026-11-06/measurement_notes.json) |
| Sol 同任务确认的连接中止 | [预注册](../configs/gamespec_sol_patch_confirmation_2026-12-10.json) · [请求锁](../configs/gamespec_sol_patch_confirmation_lock_2026-12-10.json) · [尝试日志](results/gamespec_sol_patch_confirmation_2026-12-10/sol61.json) · [只读连通检查](results/gamespec_sol_patch_confirmation_2026-12-10/connectivity_check.json) |

从 AIP 仓库根目录运行。游戏脚本把本次输出写到临时目录，保留冻结报告。一骰的序列式 LP 重跑需要项目的可选 `sparse-lp` 依赖（SciPy/HiGHS）。以下命令均不发起模型调用。

```sh
aip_replay_dir=$(mktemp -d)
PYTHONPATH=src python scripts/audit_one_die_private_information_semantics.py --output "$aip_replay_dir/one-die.json"
PYTHONPATH=src python scripts/audit_game_spec_observation_slice.py --output "$aip_replay_dir/observation-slice.json"
PYTHONPATH=src python scripts/audit_goofspiel_full_commitment.py --output "$aip_replay_dir/goofspiel-four-round.json"
PYTHONPATH=src python scripts/replay_gamespec_patch_portable.py
PYTHONPATH=src python scripts/run_gamespec_sol_patch_confirmation.py compare
PYTHONPATH=src python scripts/audit_research_claims.py
PYTHONPATH=src python -m pytest -q \
  tests/test_goofspiel.py tests/test_goofspiel_benchmark.py tests/test_goofspiel_full_commitment.py \
  tests/test_game_spec_observation.py tests/test_exact_one_die_liar.py \
  tests/test_gamespec_attribution.py tests/test_gamespec_local_checks.py \
  tests/test_gamespec_feedback_repair.py tests/test_gamespec_cell_audit.py \
  tests/test_gamespec_patch_diagnostic.py tests/test_gamespec_patch_results.py \
  tests/test_gamespec_sol_patch_confirmation.py
```

四轮实验先在提交 `4243547` 冻结设计，再实现并运行。独立最佳回应使用完整状态树和终局分数。每版各使用自己的信息集重新计算偏离收益。完整四轮和旧切片的计数分别报告。

Sol 的预注册与请求锁分别提交为 `0e56bce`、`7728c57`。72 项分配中实际尝试 1 项，收到了 0 份可评分回复。只读检查解析到 DNS 地址，直连在 TLS 建立前被重置，模型元数据请求也未收到 HTTP 响应。服务端用量未知，记账中的 0.045 美元是该尝试的预算预留。稿件保留 Luna 的修复与退化结果，并单独记录这次连接中止。

### 月底前稿件的补齐顺序

1. 冻结本文的定义、两游戏证据表和 LLM 分母，完成一张“可见信息相同、隐藏状态不同”的示意图。将全文控制在选定 CFP 的范围内。
2. Sol 同任务确认因连接中止。待有可用连接时，再登记一次独立运行并复用同一任务，保留本次尝试记录。
3. 时间允许时，先预注册再一次性评估新规则确认面板。现稿结论的成立不依赖新面板给出正结果。规则实例为分析单位，同一实例的重复调用不当作额外独立样本。
4. 补完最接近论文的全文比较、复现材料及目标 workshop 的匿名和归档检查。本工作稿、程序、测试和冻结结果都保存在此仓库。

以 **2026 年 12 月底**作为内部完稿目标。AAMAS 2027 官方给出的 workshop 作者论文**推荐**截止为 **2027 年 1 月 24 日（AoE）**。具体 workshop 的截止、模板、页数、匿名及归档规则由该场征稿确定，目前稿件还未绑定具体场次。[AAMAS 2027 官方日程](https://warwick.ac.uk/fac/sci/dcs/aamas2027/calls/call-for-workshops/)
