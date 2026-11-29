"use strict";
const Six = require("./six-engine.js");
const { percent } = require("./engine.js");

function mount(parent, prefix) {
  const doc = parent.ownerDocument;
  const cleanup = [];
  let axis = "skill";
  let input = {};
  let model;
  let inspected;
  let signature = "";
  let lastWidth = 0;
  function el(tag, text, cls, container) {
    const node = doc.createElement(tag);
    if (text != null) node.textContent = text;
    if (cls) node.className = cls;
    if (container) container.appendChild(node);
    return node;
  }
  function listen(node, event, callback) {
    node.addEventListener(event, callback);
    cleanup.push(() => node.removeEventListener(event, callback));
  }
  const root = el("figure", null, "madan-dice-chart", parent);
  el("figcaption", "Erfolgschance mit und ohne Domäne", "madan-dice-chart-heading", root);
  const axes = el("fieldset", null, "madan-dice-target", root);
  el("legend", "X-Achse", null, axes);
  const buttons = [];
  for (const [value, label] of [["schwierigkeit", "Schwierigkeit"], ["skill", "Fertigkeit"], ["bonus", "Bonus / Abzug"]]) {
    const button = el("button", label, null, axes);
    button.type = "button";
    button.dataset.chartAxis = value;
    listen(button, "click", () => { axis = value; signature = ""; update(input); });
    buttons.push(button);
  }
  const context = el("p", null, "madan-dice-footnote madan-dice-chart-context", root);
  const legend = el("div", null, "madan-dice-chart-legend", root);
  for (const [kind, label] of [["without", "Ohne Domäne"], ["with", "Mit Domäne (Spezialisierung)"]]) {
    const item = el("span", null, "madan-dice-chart-key", legend);
    el("span", null, "madan-dice-chart-swatch is-" + kind, item).setAttribute("aria-hidden", "true");
    el("span", label, null, item);
  }
  const plot = el("div", null, "madan-dice-chart-plot", root);
  const svg = doc.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-labelledby", prefix + "-graph-title " + prefix + "-graph-desc");
  plot.appendChild(svg);
  const inspectRow = el("div", null, "madan-dice-chart-inspect", root);
  const label = el("label", "Wert im Graphen", null, inspectRow);
  label.setAttribute("for", prefix + "-graph-point");
  const select = el("select", null, null, inspectRow);
  select.id = prefix + "-graph-point";
  select.dataset.control = "graph-point";
  listen(select, "change", () => { inspected = Number(select.value); render(); });
  const readout = el("p", null, "madan-dice-chart-readout", root);
  readout.setAttribute("aria-live", "polite");
  el("p", "Mindestens eine 6 beim ersten Wurf · Pool nach allen Modifikatoren auf 0–10 W6 begrenzt.", "madan-dice-footnote", root);
  const values = el("details", null, null, root);
  el("summary", "Graphwerte als Tabelle", null, values);
  const table = el("table", null, "madan-dice-table", el("div", null, "madan-dice-table-wrap", values));
  const header = el("tr", null, null, el("thead", null, null, table));
  const axisHeader = el("th", "", null, header);
  axisHeader.setAttribute("scope", "col");
  for (const text of ["Ohne Domäne", "Mit Domäne"]) el("th", text, null, header).setAttribute("scope", "col");
  const body = el("tbody", null, null, table);

  function signed(value) { return value > 0 ? "+" + value : String(value).replace("-", "−"); }
  function tick(value) { return axis === "bonus" ? signed(value) : String(value); }
  function svgEl(tag, attrs, text, container = svg) {
    const node = doc.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, String(value));
    if (text != null) node.textContent = text;
    container.appendChild(node);
    return node;
  }
  function describe(row) {
    return model.label + " " + tick(row.x) + ": ohne Domäne " + percent(row.without.success) + " (" + row.without.dice + " W6), mit Domäne " + percent(row.with.success) + " (" + row.with.dice + " W6).";
  }
  function render() {
    if (!model) return;
    const width = Math.max(240, Math.round(plot.clientWidth || root.clientWidth || 640));
    lastWidth = width;
    const height = 280;
    const left = 48, right = width - 14, top = 26, bottom = height - 46;
    const x = value => left + (value - model.min) / (model.max - model.min) * (right - left);
    const y = value => bottom - value * (bottom - top);
    const selected = model.rows.find(row => row.x === inspected) || model.rows.find(row => row.x === model.current);
    inspected = selected.x;
    select.value = String(inspected);
    readout.textContent = describe(selected);
    svg.textContent = "";
    svg.setAttribute("viewBox", "0 0 " + width + " " + height);
    svgEl("title", { id: prefix + "-graph-title" }, "Erfolgschance nach " + model.label + ", mit und ohne passende Domäne");
    svgEl("desc", { id: prefix + "-graph-desc" }, context.textContent + ". Y-Achse: 0 bis 100 Prozent. " + describe(selected) + " Alle Werte stehen zusätzlich in der Tabelle.");
    svgEl("text", { x: left, y: 14, class: "madan-dice-chart-label" }, "Erfolg (%)");
    for (const value of [0, 0.25, 0.5, 0.75, 1]) {
      svgEl("line", { x1: left, x2: right, y1: y(value), y2: y(value), class: "madan-dice-chart-grid" });
      svgEl("text", { x: left - 9, y: y(value) + 4, "text-anchor": "end", class: "madan-dice-chart-label" }, String(value * 100));
    }
    const step = axis === "bonus" ? (width < 440 ? 10 : 5) : axis === "schwierigkeit" && width < 440 ? 2 : 1;
    for (let value = model.min; value <= model.max; value += step) {
      svgEl("text", { x: x(value), y: bottom + 21, "text-anchor": "middle", class: "madan-dice-chart-label" }, tick(value));
    }
    svgEl("text", { x: (left + right) / 2, y: height - 3, "text-anchor": "middle", class: "madan-dice-chart-label" }, model.label);
    svgEl("line", { x1: x(inspected), x2: x(inspected), y1: top, y2: bottom, class: "madan-dice-chart-reference" });
    // Die gestrichelte Kurve zuletzt zeichnen: Bei gleichen Werten sind beide erkennbar.
    for (const kind of ["with", "without"]) {
      svgEl("polyline", { points: model.rows.map(row => x(row.x) + "," + y(row[kind].success)).join(" "), fill: "none", class: "madan-dice-chart-line is-" + kind });
    }
    for (const kind of ["with", "without"]) {
      const attrs = { class: "madan-dice-chart-mark is-" + kind };
      if (kind === "with") svgEl("rect", { ...attrs, x: x(inspected) - 5, y: y(selected[kind].success) - 5, width: 10, height: 10 });
      else svgEl("circle", { ...attrs, cx: x(inspected), cy: y(selected[kind].success), r: 3.5 });
    }
    for (const row of model.rows) {
      const band = (right - left) / (model.max - model.min);
      const hit = svgEl("rect", { x: Math.max(left, x(row.x) - band / 2), y: top, width: Math.min(right, x(row.x) + band / 2) - Math.max(left, x(row.x) - band / 2), height: bottom - top, class: "madan-dice-chart-hit" });
      svgEl("title", {}, describe(row), hit);
    }
  }
  listen(svg, "click", event => {
    if (!model) return;
    const bounds = svg.getBoundingClientRect();
    const value = model.min + (event.clientX - bounds.left - 48) / (lastWidth - 62) * (model.max - model.min);
    inspected = Math.min(model.max, Math.max(model.min, Math.round(value)));
    render();
  });
  function update(state) {
    input = { ...state };
    model = Six.comparison(input, axis);
    const nextSignature = JSON.stringify([axis, model.state.skill, model.state.ausruestung, model.state.zustaende, model.state.schwierigkeit]);
    if (nextSignature !== signature) {
      inspected = model.current;
      signature = nextSignature;
    }
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.chartAxis === axis));
    const fixed = [];
    if (axis !== "skill") fixed.push("Fertigkeit " + model.state.skill);
    if (axis !== "bonus") fixed.push("Ausrüstung " + signed(model.state.ausruestung), "Zustände " + signed(model.state.zustaende));
    if (axis !== "schwierigkeit") fixed.push("Schwierigkeit " + model.state.schwierigkeit);
    context.textContent = fixed.join(" · ") + (axis === "bonus" ? " · Gesamtbonus = Ausrüstung + Zustände" : "");
    select.textContent = "";
    body.textContent = "";
    axisHeader.textContent = model.label;
    for (const row of model.rows) {
      const option = el("option", tick(row.x), null, select);
      option.value = String(row.x);
      const tr = el("tr", null, null, body);
      tr.dataset.graphX = String(row.x);
      el("th", tick(row.x), null, tr).setAttribute("scope", "row");
      for (const kind of ["without", "with"]) el("td", percent(row[kind].success) + " · " + row[kind].dice + " W6", null, tr);
    }
    render();
  }
  const Observer = doc.defaultView?.ResizeObserver;
  const observer = Observer ? new Observer(entries => {
    if (Math.abs(entries[0].contentRect.width - lastWidth) > 1) render();
  }) : null;
  if (observer) observer.observe(plot);
  return { update, destroy: () => { observer?.disconnect(); cleanup.forEach(remove => remove()); root.remove(); } };
}

module.exports = { mount };
