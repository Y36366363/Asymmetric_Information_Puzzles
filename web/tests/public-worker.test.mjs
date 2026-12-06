import assert from "node:assert/strict";
import test from "node:test";

const worker = (await import("../dist/server/index.js")).default;
const call = (path, init) => worker.fetch(new Request(`https://aip.test${path}`, init));

test("seeded blackjack, Liar's Dice and Love Letter use the corrected public rules", async () => {
  const originalRandom = Math.random;
  const post = (path, body) => call(path, {method: "POST", body: JSON.stringify(body)});
  const start = async (gameId, seed, options = {}) => {
    Math.random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 2 ** 32);
    const response = await post("/api/sessions", {gameId, options});
    assert.equal(response.status, 201);
    const {sessionId} = await response.json();
    return async (action, payload) => {
      const played = await post(`/api/sessions/${sessionId}/actions`, {action, payload});
      assert.equal(played.status, 200);
      return (await played.json()).state;
    };
  };
  try {
    const blackjack = await start("blackjack", 2390);
    const soft18 = await blackjack("hit");
    assert.equal(soft18.playerTotal, 18);
    assert.equal(soft18.playerSoft, true);
    assert.deepEqual(soft18.dealerHand, ["4"]);
    assert.equal(soft18.recommendation, "stand");
    assert.equal((await blackjack("ai_play")).history[1].action, "stand");

    const liar = await start("liars-dice", 6, {dice: 2});
    const maximum = await liar("raise_bid", {quantity: 3, face: 6});
    assert.deepEqual(maximum.currentBid, [4, 6]);
    assert.deepEqual(maximum.legalActions, ["challenge"]);
    assert.equal(maximum.minimumBid, null);

    const love = await start("love-letter", 47);
    const afterPriest = await love("play_card", {card: 2, target: "ai"});
    assert.equal(afterPriest.history[0].effect, "priest_seen");
    assert.equal(afterPriest.history[1].card, 4);
    assert.equal(afterPriest.informationSet.knownOpponentCard, 5);
    assert.equal(afterPriest.opponentHand, null);
  } finally {
    Math.random = originalRandom;
  }
});

test("Goofspiel carries consecutive ties and leaves the tied final pot unclaimed", async () => {
  const originalRandom = Math.random;
  const post = (path, body) => call(path, {method: "POST", body: JSON.stringify(body)});
  try {
    Math.random = () => 0; // Always sample the lowest remaining AI card.
    const created = await post("/api/sessions", {gameId: "goofspiel"});
    assert.equal(created.status, 201);
    const {sessionId, state: initial} = await created.json();
    let stake = initial.pointsAtStake;
    for (let card = 1; card <= 13; card += 1) {
      const response = await post(`/api/sessions/${sessionId}/actions`, {action: "bid", payload: {card}});
      assert.equal(response.status, 200);
      const {state} = await response.json();
      assert.equal(state.lastRound.outcome, "tie");
      assert.equal(state.lastRound.pointsAtStake, stake);
      if (card < 13) {
        assert.equal(state.carriedPoints, stake);
        stake += state.currentPrize;
        assert.equal(state.pointsAtStake, stake);
      } else {
        assert.equal(state.unclaimedPoints, 91);
        assert.equal(state.carriedPoints, 0);
        assert.equal(state.winner, "tie");
      }
    }
  } finally {
    Math.random = originalRandom;
  }
});

test("full Love Letter refuses uncertified epsilon-GTO and labels heuristic scope", async () => {
  const create = (options) => call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"love-letter",options})});
  const rejected = await create({mode:"epsilon-gto"});
  assert.equal(rejected.status, 400);
  const created = await create({mode:"heuristic"});
  const {state} = await created.json();
  assert.equal(state.strategyEvidence, "heuristic");
  assert.equal(state.epsilonGtoRuntimeAllowed, false);
  assert.equal(state.certificationStatus, "full_round_not_independently_certified");
});

test("serves the bilingual lobby and all playable descriptors", async () => {
  const health = await call("/api/health");
  assert.equal((await health.json()).apiVersion, 6);
  const page = await call("/");
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-security-policy"), /frame-ancestors 'none'/);
  assert.doesNotMatch(page.headers.get("content-security-policy"), /unsafe-inline/);
  assert.equal(page.headers.get("x-content-type-options"), "nosniff");
  assert.equal(page.headers.get("referrer-policy"), "no-referrer");
  assert.match(await page.text(), /ASYMMETRIC INFORMATION PUZZLES/);
  const response = await call("/api/games");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  const { games } = await response.json();
  assert.equal(games.filter((game) => game.available).length, 15);
  assert.deepEqual(games.filter((game) => game.available).map((game) => game.id), ["cases", "blackjack", "restricted-rps", "mastermind", "guess-who", "hidden-pursuit", "battleship", "e-card", "pirates", "love-letter", "investment", "kuhn-poker", "liars-dice", "goofspiel", "worm"]);
});

test("case game reaches a clear non-null final reveal", async () => {
  const created = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"cases"})});
  let session = await created.json();
  const sessionId = session.sessionId;
  const act = async (action, payload={}) => {
    const response = await call(`/api/sessions/${sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,payload})});
    assert.equal(response.status, 200, action);
    session.state = (await response.json()).state;
  };
  await act("choose_case", {caseId:1});
  for (let guard=0; session.state.phase !== "finished" && guard < 50; guard += 1) {
    if (session.state.phase === "opening") {
      const next = session.state.cases.find((item) => item.status === "closed");
      assert.ok(next, "opening phase must always expose a legal case");
      await act("open_case", {caseId:next.id});
    } else {
      assert.ok(session.state.prizeBoard.filter((item) => item.remaining).length > 1);
      await act("no_deal");
    }
  }
  assert.equal(session.state.phase, "finished");
  assert.equal(session.state.result.kind, "kept_case");
  assert.equal(typeof session.state.payout, "number");
  assert.equal(session.state.cases.find((item) => item.id === 1).value, session.state.payout);
});

test("case offers stay below expectation and expose one counter-offer", async () => {
  const created = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"cases"})});
  let session = await created.json();
  const id = session.sessionId;
  const actCase = async (action,payload={}) => { session = await (await call(`/api/sessions/${id}/actions`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,payload})})).json(); return session.state; };
  await actCase("choose_case",{caseId:1});
  for(let caseId=2;caseId<=7;caseId+=1) await actCase("open_case",{caseId});
  const offered=session.state;
  assert.ok(offered.offer < offered.metrics.expectedValue);
  assert.ok(offered.metrics.riskAdjustedValue >= 0);
  assert.equal(offered.counterOfferAvailable,true);
  const after=await actCase("counter_offer",{amount:offered.suggestedCounterOffer});
  assert.equal(after.counterOfferUsed,true);
  assert.equal(after.counterOfferAvailable,false);
  assert.ok(["opening","finished"].includes(after.phase));
});

test("creates a pirate session and completes a rational vote", async () => {
  const created = await call("/api/sessions", {
    method: "POST", headers: {"content-type":"application/json"},
    body: JSON.stringify({gameId:"pirates", options:{pirates:5,gold:100}}),
  });
  const session = await created.json();
  assert.equal(session.state.gameId, "pirates");
  const allocation = session.state.pirates.map((_, index) => index === 0 ? 98 : [2,4].includes(index) ? 1 : 0);
  const voted = await call(`/api/sessions/${session.sessionId}/actions`, {
    method:"POST", headers:{"content-type":"application/json"},
    body:JSON.stringify({action:"submit_proposal",payload:{allocation}}),
  });
  const result = await voted.json();
  assert.equal(result.state.passed, true);
  assert.equal(result.state.yesVotes, 3);
});

test("rejects malformed options and fractional pirate coins", async () => {
  const invalidWorm = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm",options:{holes:"not-a-number"}})});
  assert.equal(invalidWorm.status, 400);
  const twoHoleWorm = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm",options:{holes:2}})});
  assert.equal(twoHoleWorm.status, 201);
  assert.deepEqual((await twoHoleWorm.json()).state.strategy, [1,1]);
  const created = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"pirates",options:{pirates:5,gold:100}})});
  const session = await created.json();
  const fractional = await call(`/api/sessions/${session.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"submit_proposal",payload:{allocation:[97.5,1.5,1,0,0]}})});
  assert.equal(fractional.status, 400);
  const worm = await (await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm",options:{holes:5}})})).json();
  const fractionalHole = await call(`/api/sessions/${worm.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"check_hole",payload:{holeId:2.5}})});
  assert.equal(fractionalHole.status, 400);
  const liar = await (await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"liars-dice",options:{dice:5}})})).json();
  const fractionalBid = await call(`/api/sessions/${liar.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"raise_bid",payload:{quantity:1.5,face:2}})});
  assert.equal(fractionalBid.status, 400);
  const mastermind = await (await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"mastermind"})})).json();
  const repeatedCode = await call(`/api/sessions/${mastermind.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"submit_guess",payload:{guess:[0,1,1,2]}})});
  assert.equal(repeatedCode.status, 400);
});

test("worm capture stays adversarial until the belief state is a singleton", async () => {
  const created = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm"})});
  let session = await created.json();
  for (const holeId of session.state.strategy) {
    const response = await call(`/api/sessions/${session.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"check_hole",payload:{holeId}})});
    session.state = (await response.json()).state;
    if (session.state.phase === "finished") break;
  }
  assert.equal(session.state.phase, "finished");
});

test("temporary session storage stays bounded and expires the oldest game", async () => {
  const first = await (await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm"})})).json();
  let refreshed;
  for (let index=0; index<256; index+=1) {
    const response = await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm"})});
    assert.equal(response.status, 201);
    const created = await response.json();
    if (index===0) refreshed=created;
  }
  const expired = await call(`/api/sessions/${first.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"check_hole",payload:{holeId:2}})});
  assert.equal(expired.status, 400);
  assert.match((await expired.json()).error, /expired/);
  const keepActive = await call(`/api/sessions/${refreshed.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"check_hole",payload:{holeId:2}})});
  assert.equal(keepActive.status, 200);
  await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId:"worm"})});
  const stillActive = await call(`/api/sessions/${refreshed.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"check_hole",payload:{holeId:3}})});
  assert.equal(stillActive.status, 200);
});

test("every public game creates a playable state", async () => {
  const listed = await (await call("/api/games")).json();
  for (const gameId of listed.games.filter((game) => game.available).map((game) => game.id)) {
    const response = await call("/api/sessions", {
      method:"POST", headers:{"content-type":"application/json"},
      body:JSON.stringify({gameId}),
    });
    assert.equal(response.status, 201, gameId);
    const created = await response.json();
    assert.equal(created.state.gameId, gameId);
    assert.equal(typeof created.state.phase, "string");
    assert.ok(Array.isArray(created.state.legalActions));
    assert.equal(new Set(created.state.legalActions).size, created.state.legalActions.length);
    assert.ok(created.sessionId);
  }
});

test("every public game rejects actions outside its declared legal set", async () => {
  const listed = await (await call("/api/games")).json();
  for (const gameId of listed.games.filter((game) => game.available).map((game) => game.id)) {
    const created = await (await call("/api/sessions", {
      method:"POST", headers:{"content-type":"application/json"},
      body:JSON.stringify({gameId}),
    })).json();
    const rejected = await call(`/api/sessions/${created.sessionId}/actions`, {
      method:"POST", headers:{"content-type":"application/json"},
      body:JSON.stringify({action:"__undeclared_action__",payload:{}}),
    });
    assert.equal(rejected.status, 400, gameId);
    assert.match((await rejected.json()).error, /not legal/, gameId);
  }

  const investment = await (await call("/api/sessions", {
    method:"POST", headers:{"content-type":"application/json"},
    body:JSON.stringify({gameId:"investment"}),
  })).json();
  assert.equal(investment.state.phase, "decision");
  assert.equal(investment.state.legalActions.includes("new_game"), false);
  const hiddenRestart = await call(`/api/sessions/${investment.sessionId}/actions`, {
    method:"POST", headers:{"content-type":"application/json"},
    body:JSON.stringify({action:"new_game",payload:{}}),
  });
  assert.equal(hiddenRestart.status, 400);
});

test("single-player games survive complete decision loops", async () => {
  const create = async (gameId, options={}) => (await (await call("/api/sessions", {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({gameId,options})})).json());
  const act = async (session, action, payload={}) => {
    const response = await call(`/api/sessions/${session.sessionId}/actions`, {method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action,payload})});
    assert.equal(response.status, 200, `${session.state.gameId}:${action}`);
    session.state = (await response.json()).state;
  };

  const blackjack = await create("blackjack");
  if (blackjack.state.phase === "player_turn") {
    const recommendation = blackjack.state.recommendation;
    await act(blackjack, recommendation, {practice:true});
    assert.equal(blackjack.state.practiceDecisions, 1);
    assert.equal(blackjack.state.practiceAccuracy, 1);
    assert.equal(blackjack.state.history[0].practiceAssessed, true);
    while (blackjack.state.phase === "player_turn") await act(blackjack, "stand");
  }
  assert.equal(blackjack.state.phase, "finished");

  const rps = await create("restricted-rps");
  assert.equal(rps.state.strategyEvidence, "equilibrium_backed");
  assert.equal(rps.state.aiExploitability, 0);
  while (rps.state.phase === "playing") {
    const move = Object.keys(rps.state.playerInventory).find((key) => rps.state.playerInventory[key] > 0);
    await act(rps, "play_move", {move});
    assert.equal(rps.state.lastAnalysis.policy, "subgame_perfect_minimax");
    assert.deepEqual(
      rps.state.lastAnalysis.finalDistribution,
      rps.state.lastAnalysis.equilibriumDistribution,
    );
  }
  assert.equal(rps.state.roundNumber, rps.state.roundsTotal);
  assert.ok(rps.state.postMatchReview.equilibriumSupportedRounds <= rps.state.roundsTotal);

  const mastermind = await create("mastermind");
  assert.equal(mastermind.state.candidateCount, 5040);
  assert.deepEqual(mastermind.state.suggestedGuess, [0,1,2,3]);
  while (mastermind.state.phase === "playing") await act(mastermind, "submit_guess", {guess:mastermind.state.suggestedGuess});
  assert.equal(mastermind.state.result.won, true);
  assert.ok(mastermind.state.attempts.every((item) => item.beforeCandidates-item.afterCandidates===item.eliminated));
  const solvedAttempts = mastermind.state.result.attempts;
  await act(mastermind, "new_game");
  assert.equal(mastermind.state.candidateCount, 5040);
  assert.equal(mastermind.state.sessionStats.averageSolvedAttempts, solvedAttempts);

  const guessWho = await create("guess-who");
  assert.equal(guessWho.state.informationSet.possibleCount, 24);
  assert.equal(guessWho.state.characters.some((character) => character.secret), false);
  assert.deepEqual([guessWho.state.suggestion.yesCount, guessWho.state.suggestion.noCount], [12,12]);
  while (guessWho.state.phase === "playing") {
    if (guessWho.state.suggestion.type === "question") {
      await act(guessWho, "ask_question", {questionId:guessWho.state.suggestion.questionId});
    } else {
      await act(guessWho, "guess_character", {name:guessWho.state.suggestion.character});
    }
  }
  assert.equal(guessWho.state.result.won, true);
  assert.ok(guessWho.state.turnsUsed <= 6);
  assert.equal(guessWho.state.informationSet.possibleCount, 1);

  const ecard = await create("e-card");
  assert.equal(ecard.state.aiCommittedDuel, null);

  const liarAudit = await create("liars-dice");
  await act(liarAudit, "raise_bid", {quantity:1, face:2});
  if (liarAudit.state.phase === "bidding") {
    assert.equal(liarAudit.state.history.some((item) => "confidence" in item), false);
    assert.equal(liarAudit.state.informationSet.publicHistory.some((item) => "confidence" in item), false);
    assert.equal(liarAudit.state.postRoundDecisionAudit, null);
    await act(liarAudit, "challenge");
  }
  assert.equal(liarAudit.state.phase, "finished");
  assert.ok(Array.isArray(liarAudit.state.postRoundDecisionAudit));
  assert.equal(liarAudit.state.history.some((item) => "confidence" in item), false);

  const liarGto = await create("liars-dice", {mode:"epsilon-gto",dice:1});
  assert.equal(liarGto.state.cfrCertification.passed, true);
  assert.ok(liarGto.state.aiExploitability < .01);
  await act(liarGto, "raise_bid", {quantity:1,face:2});
  assert.equal(liarGto.state.history.some((item) => "cfrDistribution" in item), false);
  if (liarGto.state.phase === "bidding") {
    assert.deepEqual(liarGto.state.currentBid, [1,3]);
    await act(liarGto, "challenge");
  }
  assert.equal(liarGto.state.phase, "finished");
  assert.equal(ecard.state.strategyEvidence, "strong_heuristic");
  assert.equal(ecard.state.aiTimingForecast.reduce((sum, item) => sum + item.probability, 0), 1);
  while (ecard.state.phase === "playing") await act(ecard, "play_card", {card:ecard.state.playerHand[0].card});
  assert.ok(ecard.state.result);
  assert.ok(Number.isInteger(ecard.state.result.aiCommittedDuel));
  assert.equal(ecard.state.aiCommittedDuel, ecard.state.result.aiCommittedDuel);
  assert.equal(ecard.state.roundHistory.length, 1);
  await act(ecard, "next_round");
  assert.equal(ecard.state.roundNumber, 2);
  assert.equal(ecard.state.aiCommittedDuel, null);

  const poker = await create("kuhn-poker");
  assert.equal(poker.state.mode, "basic");
  assert.equal(poker.state.strategyEvidence, "strong_heuristic");
  assert.equal(poker.state.playerIsFirst, false);
  assert.equal(poker.state.aiExploitability, 1/9);
  for (let guard=0; poker.state.phase === "playing" && guard < 4; guard += 1) {
    const action = poker.state.legalActions.includes("check") ? "check" : poker.state.legalActions.includes("call") ? "call" : poker.state.legalActions[0];
    await act(poker, action);
  }
  assert.equal(poker.state.phase, "finished");

  const advancedPoker = await create("kuhn-poker", {mode:"advanced"});
  assert.equal(advancedPoker.state.strategyScope, "exact_three_card_kuhn_equilibrium_alpha_one_third");
  assert.equal(advancedPoker.state.strategyEvidence, "equilibrium_backed");
  assert.equal(advancedPoker.state.playerIsFirst, false);
  assert.equal(advancedPoker.state.aiExploitability, 0);

  const liar = await create("liars-dice");
  assert.equal(liar.state.aiDice, null);
  await act(liar, "raise_bid", {quantity:1,face:1});
  if (liar.state.phase === "bidding") await act(liar, "challenge");
  assert.equal(liar.state.phase, "finished");
  assert.equal(liar.state.aiDice.length, liar.state.dicePerPlayer);
  assert.deepEqual(liar.state.legalActions, ["new_round"]);
  const liarScore = [liar.state.playerScore, liar.state.aiScore];
  await act(liar, "new_round");
  assert.equal(liar.state.phase, "bidding");
  assert.equal(liar.state.roundNumber, 2);
  assert.equal(liar.state.aiDice, null);
  assert.deepEqual([liar.state.playerScore, liar.state.aiScore], liarScore);

  const battleship = await create("battleship");
  assert.equal(battleship.state.enemyBoard.some((cell) => cell.ship), false);
  await act(battleship, "start_battle");
  while (battleship.state.phase === "player_turn") {
    const [row, column] = battleship.state.suggestedShot;
    await act(battleship, "fire", {row, column});
  }
  assert.ok(["player", "ai"].includes(battleship.state.winner));
  assert.ok(battleship.state.enemyBoard.some((cell) => cell.ship));

  const pursuit = await create("hidden-pursuit");
  assert.equal(pursuit.state.fugitivePosition, null);
  assert.equal(pursuit.state.belief.length, 16);
  while (pursuit.state.phase !== "finished") {
    await act(pursuit, "move_detective", {node:pursuit.state.legalMoves[0]});
  }
  assert.ok(["detectives", "fugitive"].includes(pursuit.state.winner));
  assert.ok(Number.isInteger(pursuit.state.fugitivePosition));

  const love = await create("love-letter");
  assert.equal(love.state.opponentHand, null);
  assert.equal(love.state.informationSet.knownOpponentCard, null);
  for (let guard=0; love.state.phase !== "match_finished" && guard < 100; guard += 1) {
    if (love.state.phase === "round_finished") await act(love, "next_round");
    else await act(love, "play_card", love.state.suggestedPlay);
  }
  assert.equal(love.state.phase, "match_finished");
  assert.ok([love.state.scores.player, love.state.scores.ai].includes(4));
  assert.ok(Array.isArray(love.state.opponentHand));

  const investment = await create("investment");
  while (investment.state.phase === "decision") {
    await act(investment, "invest", {offerId:investment.state.suggestion.offerId,fraction:.25});
  }
  assert.ok(investment.state.winner || !investment.state.rankings.find((item) => item.id === "player").alive);
  assert.ok(investment.state.rankings.some((item) => !item.alive));

  for (const mode of ["basic", "advanced"]) {
    const goofspiel = await create("goofspiel", {mode});
    assert.equal(goofspiel.state.roundsTotal, 13);
    assert.equal(goofspiel.state.playerCards.length, 13);
    assert.equal(goofspiel.state.mode, mode);
    assert.equal(goofspiel.state.strategyEvidence, "heuristic");
    assert.equal(goofspiel.state.informationSet.aiCurrentBidHidden, true);
    assert.equal(goofspiel.state.lastRound, null);
    for (const key of ["recommendedBid", "advisorDistribution", "aiExploitability", "prizeOrder", "pendingAiBid"]) {
      assert.equal(Object.hasOwn(goofspiel.state, key), false);
    }
    for (let card = 1; card <= 13; card += 1) {
      const previous = goofspiel.state;
      await act(goofspiel, "bid", {card});
      const state = goofspiel.state;
      assert.equal(state.lastRound.pointsAtStake, previous.pointsAtStake);
      assert.ok(previous.aiCards.includes(state.lastRound.aiBid));
      assert.ok(!state.aiCards.includes(state.lastRound.aiBid));
      assert.ok(!state.playerCards.includes(card));
      assert.equal(state.playerScore + state.aiScore + state.carriedPoints + state.unclaimedPoints,
        state.history.reduce((sum, round) => sum + round.prize, 0));
    }
    assert.equal(goofspiel.state.phase, "finished");
    assert.equal(goofspiel.state.history.length, 13);
    assert.equal(new Set(goofspiel.state.history.map((round) => round.prize)).size, 13);
    assert.equal(goofspiel.state.informationSet.aiCurrentBidHidden, false);
    await act(goofspiel, "new_match");
    assert.equal(goofspiel.state.playerCards.length, 13);
    assert.equal(goofspiel.state.history.length, 0);
  }

  const expanded = await create("battleship");
  await act(expanded, "set_board_size", {boardSize:12});
  assert.equal(expanded.state.playerBoard.length, 144);
  assert.equal(expanded.state.fleet.length, 6);
  const orientation = expanded.state.fleet[0].orientation;
  await act(expanded, "rotate_ship", {shipId:0});
  assert.notEqual(expanded.state.fleet[0].orientation, orientation);

  const grand = await create("battleship");
  await act(grand, "set_board_size", {boardSize:15});
  assert.equal(grand.state.salvoSize, 2);
  await act(grand, "start_battle");
  const [firstRow, firstColumn] = grand.state.suggestedShot;
  await act(grand, "fire", {row:firstRow,column:firstColumn});
  assert.equal(grand.state.shotsRemainingInVolley, 1);
  assert.equal(grand.state.history.at(-1).aiShots.length, 0);
  const [secondRow, secondColumn] = grand.state.suggestedShot;
  await act(grand, "fire", {row:secondRow,column:secondColumn});
  assert.equal(grand.state.history.at(-1).aiShots.length, 2);
  assert.ok(["hunt","target"].includes(grand.state.lastAiAnalysis.searchMode));
  while (grand.state.phase === "player_turn") {
    const [row, column] = grand.state.suggestedShot;
    await act(grand, "fire", {row,column});
  }
  assert.ok(["player","ai"].includes(grand.state.winner));
  assert.ok(grand.state.turn <= 225);
});
