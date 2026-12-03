"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { numeric, metadataFor, sortItems, patchView } = require("./ordering.js");
const { statusFor, paintTitles, observeStatusColors } = require("./status-colors.js");
const a = { file: { name: "A.md", path: "A.md" } };
const b = { file: { name: "B.md", path: "B.md" } };
const c = { file: { name: "C.md", path: "C.md" } };
const d = { file: { name: "D.md", path: "D.md" } };
const meta = new Map([[a.file, { chapter: 2, subchapter: 0 }], [b.file, { chapter: "1", subchapter: 9 }], [c.file, { chapter: 1, subchapter: 2 }]]);
const read = file => meta.get(file) || {};
const input = [a, b, c, d];
assert.deepEqual(sortItems(input, read), [c, b, a, d]);
assert.deepEqual(input, [a, b, c, d]);
assert.equal(sortItems(input, () => ({})), input);
assert.deepEqual(sortItems([c, b], () => ({ chapter: 1, subchapter: 1 })), [c, b]);
for (const value of [null, "", " ", undefined, NaN, "abc", true, [], {}]) assert.equal(numeric(value), Infinity);
assert.equal(numeric("2.5"), 2.5);
assert.equal(numeric(0), 0);
const folder = { name: "Any Folder", path: "An arbitrary/path/Any Folder", children: [] };
const folderNote = { name: "Any Folder.md" };
const app = {
  vault: { getAbstractFileByPath: target => target === folder.path + "/Any Folder.md" ? folderNote : null },
  metadataCache: { getFileCache: note => ({ frontmatter: note === folderNote ? { chapter: 1, subchapter: 0 } : read(note) }) }
};
assert.deepEqual(metadataFor(folder, app), { chapter: 1, subchapter: 0 });
assert.deepEqual(metadataFor(a.file, app), { chapter: 2, subchapter: 0 });
assert.deepEqual(metadataFor({ name: "Missing", path: "Missing", children: [] }, app), {});
const inherited = { getSortedFolderItems() { return input; } };
const view = Object.create(inherited);
let active = true;
const restore = patchView(view, read, () => active);
assert.deepEqual(view.getSortedFolderItems(folder), [c, b, a, d]);
meta.set(a.file, { chapter: 0 });
assert.deepEqual(view.getSortedFolderItems(folder), [a, c, b, d], "Aktuelle Metadaten werden bei jeder Sortierung gelesen");
active = false;
assert.equal(view.getSortedFolderItems(folder), input);
restore();
assert.equal(Object.hasOwn(view, "getSortedFolderItems"), false);
assert.equal(patchView({}, read), null);
const statusFiles = new Map([
  ["ToDo.md", { path: "ToDo.md", name: "ToDo.md" }],
  ["Active.md", { path: "Active.md", name: "Active.md" }],
  ["Review.md", { path: "Review.md", name: "Review.md" }],
  ["Done.md", { path: "Done.md", name: "Done.md" }]
]);
const statuses = new Map([
  ["ToDo.md", "to do"], ["Active.md", "in arbeit"],
  ["Review.md", "abzustimmen"], ["Done.md", "abgeschlossen"]
]);
const statusApp = {
  vault: { getAbstractFileByPath: target => statusFiles.get(target) ?? null },
  metadataCache: { getFileCache: file => ({ frontmatter: { status: statuses.get(file.path) } }) }
};
for (const [file, expected] of [
  [statusFiles.get("ToDo.md"), "to-do"], [statusFiles.get("Active.md"), "in-arbeit"],
  [statusFiles.get("Review.md"), "abzustimmen"], [statusFiles.get("Done.md"), "abgeschlossen"]
]) assert.equal(statusFor(file, statusApp), expected);
assert.equal(statusFor(null, statusApp), undefined);
function title(path) {
  const attributes = new Map([["data-path", path]]);
  return {
    getAttribute: name => attributes.get(name) ?? null,
    setAttribute: (name, value) => attributes.set(name, value),
    removeAttribute: name => attributes.delete(name)
  };
}
const titles = [...statusFiles.keys()].map(title);
const colorRoot = {
  querySelectorAll: selector => selector === "[data-madan-status]"
    ? titles.filter(item => item.getAttribute("data-madan-status")) : titles
};
paintTitles(colorRoot, statusApp);
assert.deepEqual(titles.map(item => item.getAttribute("data-madan-status")),
  ["to-do", "in-arbeit", "abzustimmen", "abgeschlossen"]);
statuses.delete("Review.md");
paintTitles(colorRoot, statusApp);
assert.equal(titles[2].getAttribute("data-madan-status"), null, "Entfernte Statuswerte entfernen alte Farben");
const OriginalMutationObserver = global.MutationObserver;
let disconnected = false;
global.MutationObserver = class {
  observe(root, options) { assert.equal(root, colorRoot); assert.equal(options.childList, true); }
  disconnect() { disconnected = true; }
};
const colors = observeStatusColors({ containerEl: colorRoot }, statusApp);
assert.ok(colors);
colors.stop();
assert.ok(disconnected);
assert.ok(titles.every(item => item.getAttribute("data-madan-status") === null));
global.MutationObserver = OriginalMutationObserver;
class Plugin {
  constructor(app) { this.app = app; this.cleanups = []; this.commands = []; }
  register(callback) { this.cleanups.push(callback); }
  registerEvent(ref) { this.register(() => ref.remove()); }
  addCommand(command) { this.commands.push(command); }
  unload() { this.cleanups.reverse().forEach(callback => callback()); }
}
const exported = { exports: {} };
const code = fs.readFileSync(path.join(__dirname, "main.js"), "utf8");
new Function("require", "module", "exports", code)(name => {
  if (name === "obsidian") return { Plugin, Notice: class {} };
  throw Error("Ungebündelter Import: " + name);
}, exported, exported.exports);
function eventSource() {
  const callbacks = new Map();
  return { callbacks, on: (name, callback) => { callbacks.set(name, callback); return { remove: () => callbacks.delete(name) }; } };
}
const workspace = eventSource();
const metadata = eventSource();
const secondView = Object.create(inherited);
let requests = 0;
secondView.requestSort = () => requests++;
workspace.getLeavesOfType = () => [{ view: secondView }];
let ready;
workspace.onLayoutReady = callback => { ready = callback; };
metadata.getFileCache = app.metadataCache.getFileCache;
const vault = { ...app.vault, ...eventSource() };
const newNotes = new Map([
  ["Neu.md", {}],
  ["Mit Status.md", { status: "in arbeit" }],
  ["Archiv/Quellen/Original.md", {}]
]);
const newFiles = new Map([...newNotes.keys()].map(path => [path, { path, extension: "md" }]));
vault.getAbstractFileByPath = path => newFiles.get(path) ?? null;
const fileManager = {
  processFrontMatter: async (file, update) => update(newNotes.get(file.path))
};
const plugin = new exported.exports({ workspace, metadataCache: metadata, vault, fileManager });
plugin.onload();
const newNoteTimers = [];
const originalSetTimeout = global.setTimeout;
global.setTimeout = callback => newNoteTimers.push(callback);
try {
  for (const file of newFiles.values()) vault.callbacks.get("create")(file);
} finally {
  global.setTimeout = originalSetTimeout;
}
assert.equal(newNoteTimers.length, 2);
for (const callback of newNoteTimers) callback();
assert.deepEqual(newNotes.get("Neu.md"), { status: "idee" });
assert.deepEqual(newNotes.get("Mit Status.md"), { status: "in arbeit" });
assert.deepEqual(newNotes.get("Archiv/Quellen/Original.md"), {});
ready();
assert.equal(plugin.patches.size, 1);
const once = secondView.getSortedFolderItems;
workspace.callbacks.get("layout-change")();
assert.equal(secondView.getSortedFolderItems, once);
const before = requests;
metadata.callbacks.get("changed")();
metadata.callbacks.get("resolved")();
assert.equal(requests, before + 2);
plugin.commands[0].callback();
plugin.unload();
assert.equal(Object.hasOwn(secondView, "getSortedFolderItems"), false);
assert.equal(metadata.callbacks.size, 0);
assert.equal(workspace.callbacks.size, 0);
ready();
assert.equal(plugin.patches.size, 0);
console.log("Chapter/Subchapter numerisch, beliebige Pfade, Folder Notes, fehlende Angaben und Gleichstände geprüft.");
console.log("Metadatenänderungen, sofortiges Neusortieren und rückstandsfreies Entladen unter Obsidian-Ladebedingungen geprüft.");
console.log("Arbeitsstandfarben, Statusänderungen und Bereinigung beim Entladen geprüft.");
