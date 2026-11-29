"use strict";
const assert = require("node:assert/strict");
const Widget = require("../../.obsidian/plugins/madan-wuerfel/widget.js");

// Kleine DOM-Testumgebung für Ereignisse, Zustände und Lebenszyklus; kein Layout-Renderer.
class Element {
  constructor(tag, doc) {
    this.tagName = tag;
    this.ownerDocument = doc;
    this.children = [];
    this.dataset = {};
    this.attributes = new Map();
    this.listeners = new Map();
    this.className = "";
    this.value = "";
    this.checked = false;
    this.classList = {
      contains: name => this.className.split(/\s+/).includes(name),
      toggle: (name, enabled) => {
        const values = new Set(this.className.split(/\s+/).filter(Boolean));
        if (enabled) values.add(name); else values.delete(name);
        this.className = Array.from(values).join(" ");
      }
    };
  }
  set textContent(value) { this.text = value; this.children = []; }
  get textContent() { return this.text ?? this.children.map(child => child.textContent).join(""); }
  setAttribute(key, value) { this.attributes.set(key, value); }
  getAttribute(key) { return this.attributes.get(key) ?? null; }
  removeAttribute(key) { this.attributes.delete(key); }
  appendChild(child) { this.children.push(child); child.parent = this; return child; }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); }
  addEventListener(type, callback) {
    if (!this.listeners.has(type)) this.listeners.set(type, new Set());
    this.listeners.get(type).add(callback);
  }
  removeEventListener(type, callback) { this.listeners.get(type)?.delete(callback); }
  dispatch(type) { for (const callback of this.listeners.get(type) || []) callback({ target: this, type }); }
}
const doc = { createElement: tag => new Element(tag, doc), createElementNS: (_, tag) => new Element(tag, doc) };
const nodes = root => [root, ...root.children.flatMap(nodes)];
const find = (root, predicate) => nodes(root).find(predicate);
const control = (root, name) => find(root, node => node.dataset.control === name);
const slider = (root, name) => find(root, node => node.dataset.slider === name);
const textOf = (root, cls) => find(root, node => node.classList.contains(cls)).textContent;
const host = doc.createElement("main");
const widget = Widget.mount(host);
const input = (name, value) => { const node = control(host, name); node.value = String(value); node.dispatch("input"); };
const toggle = (name, value) => { const node = control(host, name); node.checked = value; node.dispatch("change"); };
const result = () => textOf(host, "madan-dice-result");
const selected = () => find(host, node => node.getAttribute("aria-current") === "true");

assert.equal(result(), "55,56 % Erfolgschance");
assert.equal(nodes(host).filter(node => node.type === "range").length, 5);
assert.equal(nodes(host).filter(node => node.dataset.control?.startsWith("face-")).length, 18);
assert.equal(selected().parent.dataset.pool, "6");
const mode = value => find(host, node => node.dataset.mode === value).dispatch("click");
mode("zielwert");
assert.equal(result(), "27,78 % Erfolgschance");
assert.equal(control(host, "zielwert").parent.parent.hidden, false);
input("zielwert", 3);
assert.equal(result(), "8,64 % Erfolgschance");
mode("abzug");
assert.equal(result(), "55,56 % Erfolgschance");
assert.equal(control(host, "zielwert").parent.parent.hidden, true);
assert.match(textOf(host, "madan-dice-requirement"), /mindestens 1 Nettoerfolg/);
input("pool", 8);
input("fokus", 3);
assert.equal(slider(host, "pool").value, "8");
assert.equal(slider(host, "fokus").max, "8");
assert.match(textOf(host, "madan-dice-equation"), /3 Standard \+ 3 Fokus/);
input("erschwerung", 7);
assert.match(textOf(host, "madan-dice-equation"), /0 Standard \+ 1 Fokus/);
input("erschwerung", 30);
toggle("risiko_aktiv", true);
assert.match(textOf(host, "madan-dice-equation"), /0 Standard \+ 0 Fokus.*2 Risiko = 2 W6/);
for (let face = 1; face <= 6; face++) input("face-risiko-" + face, "C");
assert.equal(result(), "0 % Erfolgschance");
assert.match(textOf(host, "madan-dice-detail"), /C: gesamter Wurf gescheitert: 100 %/);
input("face-risiko-1", "banana");
assert.equal(control(host, "face-risiko-1").getAttribute("aria-invalid"), "true");
assert.equal(result(), "Bitte Seitenwertungen korrigieren.");
find(host, node => node.classList.contains("madan-dice-example")).dispatch("click");
assert.equal(result(), "55,56 % Erfolgschance");
assert.equal(control(host, "face-risiko-1").getAttribute("aria-invalid"), "false");
widget.setState({ pool: 0, erschwerung: 30, risiko: 1, risiko_aktiv: true, wertung: { risiko: [1, 1, 1, 1, 1, 1] } });
assert.equal(result(), "100 % Erfolgschance");
assert.equal(selected(), undefined);
toggle("risiko_aktiv", false);
assert.equal(result(), "0 % Erfolgschance");
const second = doc.createElement("main");
const another = Widget.mount(second, { pool: 3, fokus: 1, erschwerung: 0 });
assert.equal(another.getState().pool, 3);
assert.equal(widget.getState().pool, 0);
const ids = nodes(host).concat(nodes(second)).filter(node => node.id).map(node => node.id);
assert.equal(new Set(ids).size, ids.length);
const oldInput = control(second, "pool");
another.destroy();
oldInput.value = "7";
oldInput.dispatch("input");
assert.equal(another.getState().pool, 3);
assert.equal(second.children.length, 0);
widget.destroy();
assert.equal(host.children.length, 0);

// Neue Sechser-Ansicht über denselben Einstieg wie in Obsidian.
const sixHost = doc.createElement("main");
const sixWidget = Widget.mount(sixHost, { variante: "sechser", skill: 5, domaene: true });
const sixResult = () => textOf(sixHost, "madan-dice-result");
const action = name => find(sixHost, node => node.dataset.action === name);
const graphAxis = name => find(sixHost, node => node.dataset.chartAxis === name);
function sixInput(name, value, isSlider = false) {
  const node = isSlider ? slider(sixHost, name) : control(sixHost, name);
  node.value = String(value);
  node.dispatch("input");
}
function sixToggle(name, value) {
  const node = control(sixHost, name);
  node.checked = value;
  node.dispatch("change");
}
function withDice(faces, callback) {
  const original = Math.random;
  let index = 0;
  Math.random = () => { assert.ok(index < faces.length, "Zu viele Zufallszahlen angefordert"); return (faces[index++] - 0.5) / 6; };
  try { callback(); assert.equal(index, faces.length); }
  finally { Math.random = original; }
}
assert.equal(sixResult(), "83,85 % Erfolgschance beim ersten Wurf");
assert.equal(graphAxis("skill").getAttribute("aria-pressed"), "true");
assert.match(textOf(sixHost, "madan-dice-chart-readout"), /Fertigkeitsstufe 5: ohne Domäne 72,09 % \(7 W6\), mit Domäne 83,85 % \(10 W6\)/);
assert.equal(nodes(sixHost).filter(node => node.tagName === "polyline").length, 2);
graphAxis("schwierigkeit").dispatch("click");
assert.equal(graphAxis("schwierigkeit").getAttribute("aria-pressed"), "true");
assert.equal(nodes(sixHost).filter(node => node.dataset.graphX != null).length, 11);
control(sixHost, "graph-point").value = "4";
control(sixHost, "graph-point").dispatch("change");
assert.match(textOf(sixHost, "madan-dice-chart-readout"), /Schwierigkeit 4: ohne Domäne 42,13 % \(3 W6\), mit Domäne 76,74 % \(8 W6\)/);
assert.equal(sixWidget.getState().schwierigkeit, 0); // Reines Erkunden ändert die Probe nicht.
graphAxis("bonus").dispatch("click");
assert.equal(nodes(sixHost).filter(node => node.dataset.graphX != null).length, 41);
control(sixHost, "graph-point").value = "-20";
control(sixHost, "graph-point").dispatch("change");
assert.match(textOf(sixHost, "madan-dice-chart-readout"), /ohne Domäne 0 % \(0 W6\), mit Domäne 0 % \(0 W6\)/);
graphAxis("skill").dispatch("click");
assert.equal(nodes(sixHost).filter(node => node.type === "range").length, 5);
assert.equal(control(sixHost, "spezialisierung"), undefined);
assert.equal(control(sixHost, "pool"), undefined);
assert.equal(slider(sixHost, "skill").min, "0");
assert.equal(control(sixHost, "skill").min, "0");
assert.equal(control(sixHost, "ausruestung").min, "-10");
assert.equal(control(sixHost, "ausruestung").max, "10");
assert.equal(control(sixHost, "zustaende").min, "-10");
sixInput("schwierigkeit", 4);
assert.equal(sixResult(), "76,74 % Erfolgschance beim ersten Wurf");
assert.match(textOf(sixHost, "madan-dice-equation"), /2 Basis \+ 5 Fertigkeit × 2 \(Domäne\).*− 4 Schwierigkeit = 8 → 8 W6/);
assert.equal(find(sixHost, node => node.getAttribute("aria-current") === "true").parent.dataset.pool, "8");
sixInput("ausruestung", 2, true);
assert.equal(control(sixHost, "ausruestung").value, "2");
assert.equal(sixResult(), "83,85 % Erfolgschance beim ersten Wurf");
sixToggle("domaene", false);
assert.equal(sixResult(), "59,81 % Erfolgschance beim ersten Wurf");
sixInput("skill", -4);
assert.equal(slider(sixHost, "skill").value, "0");
assert.equal(sixResult(), "Nicht machbar · 0 W6");
assert.equal(action("roll").disabled, true);
action("roll").dispatch("click");
assert.equal(sixWidget.getRoll(), null);
sixInput("skill", 999);
assert.equal(control(sixHost, "skill").value, "5");
sixInput("skill", "");
control(sixHost, "skill").dispatch("change");
assert.equal(control(sixHost, "skill").value, "5");
sixInput("zustaende", -999);
assert.equal(slider(sixHost, "zustaende").value, "-10");
action("reset").dispatch("click");
assert.equal(sixResult(), "83,85 % Erfolgschance beim ersten Wurf");
sixWidget.setState({ skill: 5, domaene: true, ausruestung: 999, zustaende: 999 });
assert.equal(control(sixHost, "ausruestung").value, "10");
assert.equal(find(sixHost, node => node.getAttribute("aria-current") === "true").parent.dataset.pool, "10");
assert.equal(nodes(sixHost).filter(node => node.dataset.pool != null).length, 11);

// Vollständiger Ablauf: Ergebnisse sehen, frei wählen, Push, Chaosprüfung.
sixWidget.setState({ skill: 2, chaos: 2 });
assert.equal(action("push").disabled, true);
sixInput("push", 4);
assert.match(textOf(sixHost, "madan-dice-push-chance"), /4 W6/);
withDice([6, 2, 1, 4], () => action("roll").dispatch("click"));
assert.deepEqual(sixWidget.getRoll().initial, [6, 2, 1, 4]);
assert.equal(sixWidget.getState().chaos, 2); // Die erste 1 erhöht Chaos nicht.
assert.equal(slider(sixHost, "push").max, "4");
assert.equal(control(sixHost, "push").value, "3");
assert.equal(action("die-0").disabled, false); // Auch eine 6 darf ausgewählt werden.
assert.equal(action("die-0").getAttribute("aria-pressed"), "false");
action("die-0").dispatch("click");
assert.equal(control(sixHost, "push").value, "4");
action("die-0").dispatch("click");
sixInput("push", 2, true);
assert.equal(action("die-1").getAttribute("aria-pressed"), "true");
assert.equal(action("die-2").getAttribute("aria-pressed"), "true");
withDice([6, 1], () => action("push").dispatch("click"));
assert.deepEqual(sixWidget.getRoll().faces, [6, 6, 1, 4]);
assert.equal(sixWidget.getRoll().successes, 2);
assert.equal(sixWidget.getState().chaos, 3);
assert.equal(action("roll").disabled, true);
assert.equal(action("reset").disabled, true);
assert.equal(control(sixHost, "skill").disabled, true);
assert.equal(control(sixHost, "chaos").disabled, true);
assert.equal(action("check-chaos").disabled, false);
graphAxis("schwierigkeit").dispatch("click");
assert.equal(sixWidget.getState().chaos, 3); // Graph auch während der Prüfung benutzbar.
assert.deepEqual(sixWidget.getRoll().faces, [6, 6, 1, 4]);
assert.throws(() => sixWidget.setState({}), /Chaosprüfung/);
action("roll").dispatch("click");
action("reset").dispatch("click");
action("push").dispatch("click");
assert.equal(sixWidget.getState().chaos, 3); // Keine Umgehung/zweiter Push.
withDice([4], () => action("check-chaos").dispatch("click"));
assert.equal(sixWidget.getState().chaos, 3);
assert.match(textOf(sixHost, "madan-dice-chaos-result"), /Chaos bleibt 3/);
assert.equal(action("check-chaos").disabled, true);
action("check-chaos").dispatch("click");
assert.equal(sixWidget.getState().chaos, 3);
withDice([6, 6, 6, 6], () => action("roll").dispatch("click"));
assert.equal(sixWidget.getState().chaos, 3);
assert.equal(control(sixHost, "push").value, "0");
assert.equal(action("push").disabled, true);
action("die-0").dispatch("click");
withDice([1], () => action("push").dispatch("click"));
assert.equal(sixWidget.getRoll().successes, 3); // Neu geworfene 6 ersetzt, andere behalten.
assert.equal(sixWidget.getState().chaos, 4);
withDice([4], () => action("check-chaos").dispatch("click"));
assert.equal(sixWidget.getState().chaos, 0); // Gleichstand ist ein Fehlschlag.
assert.match(textOf(sixHost, "madan-dice-chaos-result"), /etwas Schlimmes.*auf 0/);
sixInput("chaos", 7);
assert.match(textOf(sixHost, "madan-dice-chaos-detail"), /100 % schlimme Folge/);
action("reset").dispatch("click");
assert.equal(sixWidget.getState().chaos, 7); // Pool-Reset löscht keinen fortlaufenden Wert.
assert.equal(sixWidget.getState().skill, 5);
const peerHost = doc.createElement("main");
const peer = Widget.mount(peerHost, { variante: "sechser", skill: 0 });
const combinedIds = nodes(sixHost).concat(nodes(peerHost)).filter(node => node.id).map(node => node.id);
assert.equal(new Set(combinedIds).size, combinedIds.length);
assert.equal(peer.getState().chaos, 0);
assert.equal(sixWidget.getState().chaos, 7);
const oldSlider = slider(sixHost, "skill");
sixWidget.destroy();
oldSlider.value = "2";
oldSlider.dispatch("input");
assert.equal(sixWidget.getState().skill, 5);
assert.equal(sixHost.children.length, 0);
peer.destroy();
assert.throws(() => Widget.mount(doc.createElement("main"), { variante: "unbekannt" }), /Variante/);
console.log("Freier Vergleichsrechner: Seitenfelder, C-Wertung, Modi, Fokus, Risiken und Eingabefehler geprüft.");
console.log("Sechser-Rechner: Basis/Skill/Domäne, 0–10-Grenzen, freie Auswahl, erhaltende/ersetzende Pushes und vollständiger Chaosablauf geprüft.");
console.log("Mehrere Rechner, eindeutige Labels und Entfernen der Ereignisse geprüft; keine visuelle Layout-Prüfung.");
