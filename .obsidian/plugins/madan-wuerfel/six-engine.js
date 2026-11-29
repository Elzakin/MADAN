"use strict";

const BASE_DICE = 2;
const MIN_SKILL = 0;
const MAX_SKILL = 5;
const MAX_EQUIPMENT = 10;
const MAX_PENALTY = 10;
const MAX_CONDITION = 10;
const MAX_POOL = 10;
const MAX_CHAOS = Number.MAX_SAFE_INTEGER - MAX_POOL;

function integer(value, fallback, max, min = 0) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, Math.trunc(number))) : fallback;
}

function normalize(input = {}) {
  return {
    variante: "sechser",
    skill: integer(input.skill ?? MIN_SKILL, MIN_SKILL, MAX_SKILL, MIN_SKILL),
    domaene: input.domaene === true || input.domaene === "true" || input.domaene === "ja" || input.domaene === 1,
    ausruestung: integer(input.ausruestung ?? 0, 0, MAX_EQUIPMENT, -MAX_EQUIPMENT),
    schwierigkeit: integer(input.schwierigkeit ?? 0, 0, MAX_PENALTY),
    zustaende: integer(input.zustaende ?? 0, 0, MAX_CONDITION, -MAX_CONDITION),
    chaos: integer(input.chaos ?? 0, 0, MAX_CHAOS)
  };
}

function chance(dice) {
  if (!Number.isInteger(dice) || dice < 0 || dice > MAX_POOL) throw new RangeError("Ungültige Würfelanzahl.");
  const total = 6n ** BigInt(dice);
  const failure = 5n ** BigInt(dice);
  const success = total - failure;
  return { dice, success: Number(success) / Number(total), failure: Number(failure) / Number(total), exact: { success, failure, total } };
}

function calculate(input = {}) {
  const state = normalize(input);
  const skillDice = state.skill * (state.domaene ? 2 : 1);
  const before = BASE_DICE + skillDice + Math.max(0, state.ausruestung) + Math.max(0, state.zustaende);
  const penalty = state.schwierigkeit + Math.max(0, -state.ausruestung) + Math.max(0, -state.zustaende);
  const raw = before - penalty;
  const dice = Math.min(MAX_POOL, Math.max(0, raw));
  return { state, skillDice, before, penalty, raw, capped: raw > MAX_POOL, possible: dice > 0, ...chance(dice) };
}

// Beide Domänenfälle für dieselbe Fertigkeit und dieselben Modifikatoren.
// Auf der Bonusachse variiert die Summe aus Ausrüstung und Zuständen.
function comparison(input = {}, axis = "schwierigkeit") {
  const state = normalize(input);
  const bonus = state.ausruestung + state.zustaende;
  const axes = {
    schwierigkeit: { label: "Schwierigkeit", min: 0, max: MAX_PENALTY, current: state.schwierigkeit },
    skill: { label: "Fertigkeitsstufe", min: MIN_SKILL, max: MAX_SKILL, current: state.skill },
    bonus: { label: "Gesamtbonus / Abzug", min: -MAX_EQUIPMENT - MAX_CONDITION, max: MAX_EQUIPMENT + MAX_CONDITION, current: bonus }
  };
  if (!Object.hasOwn(axes, axis)) throw new TypeError("Graphachse schwierigkeit, skill oder bonus erwartet.");
  const config = axes[axis];
  const rows = [];
  for (let x = config.min; x <= config.max; x++) {
    const scenario = { ...state };
    if (axis === "bonus") {
      // Jeder Gesamtmodifikator im Bereich −20…20 lässt sich auf die
      // beiden regulären Eingabefelder verteilen; nur ihre Summe zählt.
      scenario.ausruestung = Math.max(-MAX_EQUIPMENT, Math.min(MAX_EQUIPMENT, x));
      scenario.zustaende = x - scenario.ausruestung;
    } else scenario[axis] = x;
    const without = calculate({ ...scenario, domaene: false });
    const withDomain = calculate({ ...scenario, domaene: true });
    rows.push({ x, without: { dice: without.dice, success: without.success }, with: { dice: withDomain.dice, success: withDomain.success } });
  }
  return { axis, ...config, state, bonus, rows };
}

function chaosChance(chaos) {
  if (!Number.isSafeInteger(chaos) || chaos < 0) throw new RangeError("Chaos muss eine nichtnegative ganze Zahl sein.");
  const badFaces = Math.min(6, chaos);
  return { safe: (6 - badFaces) / 6, catastrophe: badFaces / 6 };
}

// Gemeinsame Verteilung von Sechsen und Einsen. Die vier anderen Seiten
// zählen weder als Erfolg noch als Chaos; die Prüfung ist ein weiterer W6.
function riskChance(dice, chaos = 0) {
  chance(dice);
  chaosChance(chaos);
  let distribution = new Map([["0,0", 1n]]);
  for (let i = 0; i < dice; i++) {
    const next = new Map();
    for (const [key, count] of distribution) {
      const [sixes, ones] = key.split(",").map(Number);
      for (const [s, c, weight] of [[sixes + 1, ones, 1n], [sixes, ones + 1, 1n], [sixes, ones, 4n]]) {
        const target = s + "," + c;
        next.set(target, (next.get(target) || 0n) + count * weight);
      }
    }
    distribution = next;
  }
  const total = 6n ** BigInt(dice + 1);
  let catastrophe = 0n;
  let successAndSafe = 0n;
  for (const [key, count] of distribution) {
    const [sixes, ones] = key.split(",").map(Number);
    const bad = BigInt(Math.min(6, chaos + ones));
    catastrophe += count * bad;
    if (sixes > 0) successAndSafe += count * (6n - bad);
  }
  const success = (6n ** BigInt(dice) - 5n ** BigInt(dice)) * 6n;
  return {
    dice, chaos, success: Number(success) / Number(total),
    catastrophe: Number(catastrophe) / Number(total),
    successAndSafe: Number(successAndSafe) / Number(total),
    increase: chance(dice).success,
    expectedIncrease: dice / 6,
    exact: { total, success, catastrophe, successAndSafe }
  };
}

function rollDice(dice, random = Math.random) {
  chance(dice);
  return Array.from({ length: dice }, () => {
    const value = random();
    if (!Number.isFinite(value) || value < 0 || value >= 1) throw new RangeError("Ungültige Zufallszahl.");
    return Math.floor(value * 6) + 1;
  });
}

function successes(faces) { return faces.filter(face => face === 6).length; }

function push(faces, selected, chaos = 0, random = Math.random) {
  if (!Array.isArray(faces) || faces.length === 0 || faces.length > MAX_POOL || faces.some(face => !Number.isInteger(face) || face < 1 || face > 6)) throw new RangeError("Ungültiger Ausgangswurf.");
  if (!Array.isArray(selected) || selected.length === 0 || new Set(selected).size !== selected.length || selected.some(i => !Number.isInteger(i) || i < 0 || i >= faces.length)) throw new RangeError("Wähle unterschiedliche Würfel aus dem vorhandenen Pool.");
  chaosChance(chaos);
  const rerolled = rollDice(selected.length, random);
  const result = faces.slice();
  selected.forEach((index, i) => { result[index] = rerolled[i]; });
  const addedChaos = rerolled.filter(face => face === 1).length;
  if (!Number.isSafeInteger(chaos + addedChaos)) throw new RangeError("Chaoswert ist zu groß.");
  return { faces: result, rerolled, selected: selected.slice(), successes: successes(result), addedChaos, chaos: chaos + addedChaos };
}

function checkChaos(chaos, random = Math.random) {
  chaosChance(chaos);
  const die = rollDice(1, random)[0];
  const safe = die > chaos;
  return { die, safe, before: chaos, chaos: safe ? chaos : 0 };
}

module.exports = { BASE_DICE, MIN_SKILL, MAX_SKILL, MAX_EQUIPMENT, MAX_PENALTY, MAX_CONDITION, MAX_POOL, MAX_CHAOS, normalize, chance, calculate, comparison, chaosChance, riskChance, rollDice, successes, push, checkChaos };
