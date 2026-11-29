"use strict";
const assert = require("node:assert/strict");
const Six = require("../../.obsidian/plugins/madan-wuerfel/six-engine.js");

// Unabhängige Aufzählung aller Einzelwürfe und aller sechs Chaosprüfwürfe.
for (let dice = 0; dice <= 6; dice++) {
  let total = 0n;
  let success = 0n;
  const counts = Array.from({ length: 9 }, () => ({ total: 0n, success: 0n, catastrophe: 0n, successAndSafe: 0n }));
  function enumerate(left, sixes, ones) {
    if (left === 0) {
      total++;
      if (sixes > 0) success++;
      for (let chaos = 0; chaos < counts.length; chaos++) {
        for (let check = 1; check <= 6; check++) {
          const row = counts[chaos];
          row.total++;
          if (sixes > 0) row.success++;
          if (check <= chaos + ones) row.catastrophe++;
          else if (sixes > 0) row.successAndSafe++;
        }
      }
      return;
    }
    for (let face = 1; face <= 6; face++) enumerate(left - 1, sixes + Number(face === 6), ones + Number(face === 1));
  }
  enumerate(dice, 0, 0);
  assert.deepEqual(Six.chance(dice).exact, { total, success, failure: total - success });
  for (let chaos = 0; chaos < counts.length; chaos++) assert.deepEqual(Six.riskChance(dice, chaos).exact, counts[chaos]);
}

assert.equal(Six.calculate().dice, 2);
assert.equal(Six.calculate({ skill: 0, domaene: true }).dice, 2);
assert.equal(Six.calculate({ skill: 3 }).dice, 5);
assert.equal(Six.calculate({ skill: 3, domaene: true }).dice, 8);
assert.equal(Six.calculate({ skill: 5, domaene: true }).dice, 10);
// Die Obergrenze greift erst nach allen Boni und Abzügen: 12 − 4 = 8.
const example = Six.calculate({ skill: 5, domaene: true, schwierigkeit: 4 });
assert.equal(example.before, 12);
assert.equal(example.penalty, 4);
assert.equal(example.raw, 8);
assert.equal(example.dice, 8);
assert.ok(Math.abs(example.success - 0.7674319606) < 1e-10);
assert.equal(example.capped, false);
const capped = Six.calculate({ skill: 5, domaene: true, ausruestung: 10, zustaende: 10, schwierigkeit: 10 });
assert.equal(capped.raw, 22);
assert.equal(capped.dice, 10);
assert.equal(capped.capped, true);
assert.equal(Six.calculate({ skill: 2, ausruestung: -2, zustaende: -1, schwierigkeit: 1 }).dice, 0);
assert.equal(Six.calculate({ skill: 0, schwierigkeit: 3, zustaende: 2 }).dice, 1);
assert.equal(Six.calculate({ skill: 0, ausruestung: 1 }).dice, 3);
assert.equal(Six.calculate({ schwierigkeit: 10 }).possible, false);
assert.deepEqual(Six.normalize({ skill: -1, domaene: "false", ausruestung: -999, schwierigkeit: NaN, zustaende: 999, chaos: -1 }), {
  variante: "sechser", skill: 0, domaene: false, ausruestung: -10, schwierigkeit: 0, zustaende: 10, chaos: 0
});
assert.equal(Six.normalize({ domaene: "ja" }).domaene, true);
assert.equal(Six.normalize({ skill: 999, schwierigkeit: 999 }).skill, 5);
assert.equal(Six.normalize({ schwierigkeit: 999 }).schwierigkeit, 10);
assert.equal(Six.normalize({ chaos: 42 }).chaos, 42);
// Der frühere unabhängige Spezialisierungswert darf keine Würfel mehr hinzufügen.
assert.equal(Six.calculate({ skill: 0, spezialisierung: 5 }).dice, 2);

// Graphdaten gegen die direkte Regelformel prüfen, über alle darstellbaren
// Fertigkeits-, Bonus- und Schwierigkeitskombinationen. Die Domäne ist
// stets ein fairer Vergleich bei identischen übrigen Werten.
for (let skill = 0; skill <= 5; skill++) {
  for (let bonus = -20; bonus <= 20; bonus++) {
    const equipment = Math.min(10, Math.max(-10, bonus));
    const state = { skill, ausruestung: equipment, zustaende: bonus - equipment };
    const model = Six.comparison(state, "schwierigkeit");
    assert.equal(model.rows.length, 11);
    for (const row of model.rows) {
      for (const [kind, factor] of [["without", 1], ["with", 2]]) {
        const dice = Math.min(10, Math.max(0, 2 + skill * factor + bonus - row.x));
        assert.equal(row[kind].dice, dice);
        assert.ok(Math.abs(row[kind].success - (1 - (5 / 6) ** dice)) < 1e-14);
      }
      assert.ok(row.with.success >= row.without.success);
    }
  }
}
for (const axis of ["skill", "bonus", "schwierigkeit"]) {
  const model = Six.comparison({ skill: 3, ausruestung: 2, zustaende: -1, schwierigkeit: 4 }, axis);
  const current = model.rows.find(row => row.x === model.current);
  assert.equal(current.without.dice, 2);
  assert.equal(current.with.dice, 5);
}
assert.equal(Six.comparison({}, "skill").rows.length, 6);
assert.equal(Six.comparison({}, "bonus").rows.length, 41);
assert.throws(() => Six.comparison({}, "unbekannt"), TypeError);

const rng = faces => { let i = 0; return () => { assert.ok(i < faces.length, "Zu viele Zufallszahlen angefordert"); return (faces[i++] - 0.5) / 6; }; };
assert.deepEqual(Six.rollDice(4, rng([1, 6, 2, 5])), [1, 6, 2, 5]);
assert.equal(Six.successes([1, 5, 6, 6]), 2);
const original = [6, 2, 1, 4];
const pushed = Six.push(original, [1, 2], 2, rng([6, 1]));
assert.deepEqual(original, [6, 2, 1, 4]);
assert.deepEqual(pushed.faces, [6, 6, 1, 4]);
assert.equal(pushed.successes, 2);
assert.equal(pushed.addedChaos, 1);
assert.equal(pushed.chaos, 3);
// Auch ein bisheriger Erfolg darf freiwillig erneut geworfen und verloren werden.
assert.deepEqual(Six.push([6, 6], [0], 0, rng([2])).faces, [2, 6]);
assert.deepEqual(Six.checkChaos(3, rng([4])), { die: 4, safe: true, before: 3, chaos: 3 });
assert.deepEqual(Six.checkChaos(3, rng([3])), { die: 3, safe: false, before: 3, chaos: 0 });
assert.equal(Six.checkChaos(0, rng([1])).safe, true);
assert.equal(Six.checkChaos(6, rng([6])).safe, false);
assert.equal(Six.checkChaos(20, rng([6])).chaos, 0);
assert.equal(Six.riskChance(1, 0).catastrophe, 1 / 36);
assert.equal(Six.riskChance(10, 6).catastrophe, 1);
for (let dice = 1; dice <= Six.MAX_POOL; dice++) {
  const result = Six.chance(dice);
  assert.ok(result.success > Six.chance(dice - 1).success);
  assert.equal(result.exact.success + result.exact.failure, result.exact.total);
  assert.ok(Math.abs(result.success + result.failure - 1) < 1e-14);
}
assert.throws(() => Six.chance(-1), RangeError);
assert.throws(() => Six.chance(1.5), RangeError);
assert.throws(() => Six.chance(11), RangeError);
assert.throws(() => Six.rollDice(1, () => 1), RangeError);
assert.throws(() => Six.push(original, [1, 1]), RangeError);
assert.throws(() => Six.push(original, [4]), RangeError);
assert.throws(() => Six.push(original, []), RangeError);
assert.throws(() => Six.chaosChance(-1), RangeError);
console.log("Sechser-Variante: Basis 2, Skill 0–5, Domäne ×2, signierte Modifikatoren und abschließende Poolgrenze 0–10 geprüft.");
console.log("Freie Push-Auswahl, erhaltene/ersetzte Ergebnisse, Chaoszuwachs, striktes Überwürfeln, Fortschreibung/Reset und exakte gemeinsame Wahrscheinlichkeiten unabhängig geprüft.");
console.log("Graphdaten: beide Domänenfälle, alle Schwierigkeits-/Bonus-/Fertigkeitskombinationen und drei Achsen geprüft.");
