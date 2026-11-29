"use strict";
const Six = require("./six-engine.js");
const { percent } = require("./engine.js");
const Slider = require("./slider.js");
const Chart = require("./six-chart.js");
let instance = 0;

function mount(container, initial = {}) {
  const doc = container.ownerDocument;
  let state = Six.normalize(initial);
  const defaults = Six.normalize(initial);
  let roll = null;
  let selected = [];
  let riskDice = 0;
  const cleanup = [];
  const prefix = "dice-six-" + (++instance);
  function el(tag, text, cls, parent) {
    const node = doc.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    if (parent) parent.appendChild(node);
    return node;
  }
  function listen(node, event, callback) {
    node.addEventListener(event, callback);
    cleanup.push(() => node.removeEventListener(event, callback));
  }
  function button(text, action, parent, callback) {
    const node = el("button", text, null, parent);
    node.type = "button";
    node.dataset.action = action;
    listen(node, "click", callback);
    return node;
  }
  const root = el("section", null, "madan-dice madan-dice-six", container);
  root.setAttribute("aria-label", "W6-Rechner mit Domäne, Risiko-Push und Chaos");
  el("p", "2 Basiswürfel · Fertigkeit 0–5 · maximal 10 W6 · nur die 6 zählt", "madan-dice-faces", root);
  const controls = el("div", null, "madan-dice-controls", root);
  const sliders = {};
  for (const [name, label, max, min = 0] of [
    ["skill", "Fertigkeit", Six.MAX_SKILL, Six.MIN_SKILL],
    ["ausruestung", "Ausrüstung · Abzug / Bonus", Six.MAX_EQUIPMENT, -Six.MAX_EQUIPMENT],
    ["zustaende", "Zustände · − Debuff / + Buff", Six.MAX_CONDITION, -Six.MAX_CONDITION],
    ["schwierigkeit", "Schwierigkeit · Würfelabzug", Six.MAX_PENALTY]
  ]) {
    sliders[name] = Slider.create(doc, controls, prefix, {
      name, label, max, min, value: state[name],
      onInput: value => { if (pendingChaos()) return; state[name] = value; roll = null; selected = []; update(); }
    }, listen);
  }
  const domainLabel = el("label", null, "madan-dice-check", root);
  const domain = el("input", null, null, domainLabel);
  domain.type = "checkbox";
  domain.dataset.control = "domaene";
  el("span", "Passende Domäne · Fertigkeitswürfel zählen doppelt", null, domainLabel);
  listen(domain, "change", () => { if (pendingChaos()) return; state.domaene = domain.checked; roll = null; selected = []; update(); });
  const summary = el("div", null, "madan-dice-summary", root);
  summary.setAttribute("aria-live", "polite");
  const equation = el("p", null, "madan-dice-equation", summary);
  const requirement = el("p", null, "madan-dice-requirement", summary);
  const result = el("p", null, "madan-dice-result", summary);
  const detail = el("p", null, "madan-dice-detail", summary);
  const chart = Chart.mount(root, prefix);
  cleanup.push(() => chart.destroy());

  const play = el("fieldset", null, "madan-dice-play", root);
  el("legend", "Würfeln und pushen", null, play);
  const first = button("Pool würfeln", "roll", play, () => {
    if (pendingChaos()) return;
    const count = Six.calculate(state).dice;
    if (!count) return;
    const faces = Six.rollDice(count);
    roll = { initial: faces.slice(), faces, pushed: false, check: null };
    selected = faces.flatMap((face, i) => face === 6 ? [] : [i]);
    riskDice = selected.length;
    update();
  });
  const rollResult = el("p", null, "madan-dice-roll-result", play);
  rollResult.setAttribute("aria-live", "polite");
  const diceRow = el("div", null, "madan-dice-rolls", play);
  diceRow.setAttribute("role", "group");
  diceRow.setAttribute("aria-label", "Würfel für den Push auswählen");
  const diceButtons = Array.from({ length: Six.MAX_POOL }, (_, index) => button("", "die-" + index, diceRow, () => {
    if (!roll || roll.pushed || index >= roll.faces.length) return;
    selected = selected.includes(index) ? selected.filter(i => i !== index) : [...selected, index].sort((a, b) => a - b);
    riskDice = selected.length;
    update();
  }));
  const riskSlider = Slider.create(doc, play, prefix, {
    name: "push", label: "Würfel für den Risiko-Push", max: Six.MAX_POOL, value: 0,
    onInput: value => {
      if (roll?.pushed) return;
      const available = availableDice();
      riskDice = Math.min(available.length, Math.max(0, Math.trunc(value)));
      selected = available.slice(0, riskDice);
      update();
    }
  }, listen);
  const pushChance = el("p", null, "madan-dice-push-chance", play);
  const pushButton = button("Ausgewählte Würfel pushen", "push", play, () => {
    if (!roll || roll.pushed || selected.length === 0) return;
    const pushed = Six.push(roll.faces, selected, state.chaos);
    roll = { ...roll, ...pushed, pushed: true };
    state.chaos = pushed.chaos;
    update();
  });
  el("p", "Nach dem ersten Wurf kannst du einmal beliebige Würfel auswählen und pushen, auch Sechsen. Nur ausgewählte Ergebnisse werden ersetzt. Nicht ausgewählte Erfolge bleiben; jede neue 1 erhöht Chaos um 1.", "madan-dice-footnote", play);

  const chaosBox = el("fieldset", null, "madan-dice-play", root);
  el("legend", "Chaos", null, chaosBox);
  const chaosLabel = el("label", "Aktueller Chaoswert", "madan-dice-label", chaosBox);
  chaosLabel.setAttribute("for", prefix + "-chaos");
  const chaosInput = el("input", null, null, chaosBox);
  chaosInput.id = prefix + "-chaos";
  chaosInput.type = "number";
  chaosInput.min = "0";
  chaosInput.max = String(Six.MAX_CHAOS);
  chaosInput.step = "1";
  chaosInput.dataset.control = "chaos";
  listen(chaosInput, "input", () => {
    if (roll && !roll.check) return;
    if (chaosInput.value.trim() === "" || !Number.isFinite(Number(chaosInput.value))) return;
    state.chaos = Number(chaosInput.value);
    roll = null;
    selected = [];
    update();
  });
  listen(chaosInput, "change", () => { chaosInput.value = String(state.chaos); });
  const chaosDetail = el("p", null, "madan-dice-chaos-detail", chaosBox);
  const checkButton = button("Chaos mit 1W6 prüfen", "check-chaos", chaosBox, () => {
    if (!pendingChaos()) return;
    roll.check = Six.checkChaos(state.chaos);
    state.chaos = roll.check.chaos;
    update();
  });
  const chaosResult = el("p", null, "madan-dice-chaos-result", chaosBox);
  chaosResult.setAttribute("aria-live", "polite");
  el("p", "Nach jedem Push: 1W6 muss Chaos überwürfeln. Bei Erfolg passiert nichts und Chaos bleibt. Bei Gleichstand oder darunter geschieht etwas Schlimmes und Chaos wird 0.", "madan-dice-footnote", chaosBox);

  const comparison = el("details", null, null, root);
  el("summary", "Erfolgschancen für 0–10 W6 vergleichen", null, comparison);
  const table = el("table", null, "madan-dice-table", el("div", null, "madan-dice-table-wrap", comparison));
  el("caption", "Pool nach allen Boni und Abzügen · mindestens eine 6", null, table);
  const header = el("tr", null, null, el("thead", null, null, table));
  for (const label of ["Verbleibende W6", "Erfolg beim ersten Wurf"]) el("th", label, null, header).setAttribute("scope", "col");
  const body = el("tbody", null, null, table);
  const reset = button("Startwerte wiederherstellen", "reset", root, () => {
    if (pendingChaos()) return;
    state = { ...defaults, chaos: state.chaos };
    roll = null;
    selected = [];
    riskDice = 0;
    update();
  });
  reset.className = "madan-dice-example";
  el("p", "Chaos wird in dieser geöffneten Rechnerinstanz über neue Proben und das Zurücksetzen der Pool-Einstellungen hinweg fortgeführt. Vor dem Schließen bei Bedarf notieren.", "madan-dice-footnote", root);

  function pendingChaos() { return Boolean(roll?.pushed && !roll.check); }
  function availableDice() {
    if (!roll) return Array.from({ length: Six.calculate(state).dice }, (_, i) => i);
    // Beim Regler zuerst Würfel ohne Erfolg auswählen; einzeln ist jeder Würfel wählbar.
    return roll.initial.flatMap((face, i) => face === 6 ? [] : [i]).concat(roll.initial.flatMap((face, i) => face === 6 ? [i] : []));
  }
  function signed(value, label) { return (value < 0 ? " − " + Math.abs(value) : " + " + value) + " " + label; }
  function update() {
    const outcome = Six.calculate(state);
    state = outcome.state;
    chart.update(state);
    const pending = pendingChaos();
    for (const [name, slider] of Object.entries(sliders)) {
      slider.set(state[name]);
      slider.input.disabled = pending;
      slider.range.disabled = pending;
    }
    domain.checked = state.domaene;
    domain.disabled = pending;
    equation.textContent = "2 Basis + " + state.skill + " Fertigkeit" + (state.domaene ? " × 2 (Domäne)" : "") + signed(state.ausruestung, "Ausrüstung") + signed(state.zustaende, "Zustände") + " − " + state.schwierigkeit + " Schwierigkeit = " + outcome.raw + " → " + outcome.dice + " W6" + (outcome.capped ? " (Maximum 10)" : outcome.raw < 0 ? " (Minimum 0)" : "");
    requirement.textContent = outcome.possible ? "Jede 6 gibt einen Erfolg. Mindestens eine 6 besteht die Probe." : "0 verbleibende Würfel: Die Handlung ist nicht machbar; kein Push verfügbar.";
    result.textContent = outcome.possible ? percent(outcome.success) + " Erfolgschance beim ersten Wurf" : "Nicht machbar · 0 W6";
    detail.textContent = outcome.possible ? "Kein Erfolg beim ersten Wurf: " + percent(outcome.failure) : "Es wird kein Wurf ausgeführt.";
    first.textContent = roll ? "Neue Probe würfeln" : "Pool würfeln";
    first.disabled = !outcome.possible || pending;
    reset.disabled = pending;
    rollResult.textContent = !roll ? "Noch nicht gewürfelt." : "Erster Wurf: " + roll.initial.join(" · ") + " — " + Six.successes(roll.initial) + " Erfolge." + (roll.pushed ? " Push: " + roll.rerolled.join(" · ") + " — insgesamt " + roll.successes + " Erfolge; +" + roll.addedChaos + " Chaos." : " Wähle die Würfel für den Push.");
    diceRow.hidden = !roll;
    diceButtons.forEach((node, i) => {
      const face = roll?.faces[i];
      node.hidden = face == null;
      node.textContent = String(face ?? "");
      node.disabled = !roll || roll.pushed;
      node.classList.toggle("is-success", face === 6);
      node.classList.toggle("is-chaos", Boolean(roll?.pushed && roll.selected.includes(i) && face === 1));
      node.setAttribute("aria-pressed", String(Boolean(roll && !roll.pushed && selected.includes(i))));
      node.setAttribute("aria-label", "Würfel " + (i + 1) + ": " + (face ?? "") + (roll?.pushed ? ", Endergebnis" : selected.includes(i) ? ", zum Push ausgewählt" : ", wird behalten"));
    });
    const available = availableDice();
    riskDice = Math.min(riskDice, available.length);
    riskSlider.set(riskDice, available.length);
    riskSlider.input.disabled = Boolean(roll?.pushed) || !outcome.possible;
    riskSlider.range.disabled = riskSlider.input.disabled;
    pushButton.disabled = !roll || roll.pushed || selected.length === 0;
    if (roll?.pushed) {
      pushChance.textContent = pending ? "Push abgeschlossen. Jetzt ist die Chaosprüfung fällig." : "Push und Chaosprüfung abgeschlossen.";
    } else if (riskDice > 0) {
      const risk = Six.riskChance(riskDice, state.chaos);
      pushChance.textContent = riskDice + " W6: " + percent(risk.success) + " für mindestens eine 6 beim Push · " + percent(risk.catastrophe) + " für eine schlimme Folge nach der Chaosprüfung.";
    } else {
      pushChance.textContent = roll ? "Kein Würfel ausgewählt. Du kannst bis zu " + available.length + " Würfel pushen; nicht ausgewählte Ergebnisse bleiben." : "Wähle bis zu " + available.length + " Würfel für eine Risikovorschau. Würfle den Pool, um anschließend zu pushen.";
    }
    chaosInput.value = String(state.chaos);
    chaosInput.disabled = Boolean(roll && !roll.check);
    const chaos = Six.chaosChance(state.chaos);
    chaosDetail.textContent = "Chaos " + state.chaos + ": " + percent(chaos.safe) + " ohne Folge · " + percent(chaos.catastrophe) + " schlimme Folge bei der Prüfung.";
    checkButton.disabled = !pending;
    chaosResult.textContent = !roll?.check ? (pending ? "Chaosprüfung ausstehend." : "") : "Chaoswurf " + roll.check.die + " gegen Chaos " + roll.check.before + ": " + (roll.check.safe ? "überwürfelt; nichts geschieht. Chaos bleibt " + roll.check.chaos + "." : "nicht überwürfelt; etwas Schlimmes geschieht. Chaos wurde auf 0 gesetzt.");
    body.textContent = "";
    for (let dice = 0; dice <= Six.MAX_POOL; dice++) {
      const tr = el("tr", null, null, body);
      tr.dataset.pool = String(dice);
      const current = dice === outcome.dice;
      tr.classList.toggle("is-pool", current);
      el("th", String(dice), null, tr).setAttribute("scope", "row");
      const cell = el("td", dice === 0 ? "Nicht machbar" : percent(Six.chance(dice).success), null, tr);
      cell.classList.toggle("is-selected", current);
      if (current) cell.setAttribute("aria-current", "true");
    }
  }
  update();
  return {
    getState: () => ({ ...state }),
    getRoll: () => roll ? JSON.parse(JSON.stringify(roll)) : null,
    setState: input => { if (pendingChaos()) throw new Error("Zuerst die ausstehende Chaosprüfung abschließen."); state = Six.normalize(input); roll = null; selected = []; riskDice = 0; update(); },
    destroy: () => { cleanup.forEach(remove => remove()); root.remove(); }
  };
}

module.exports = { mount };
