"use strict";
const { metadataFor } = require("./ordering.js");

const statusNames = {
  "idee": "idee",
  "to do": "to-do",
  "in arbeit": "in-arbeit",
  "abzustimmen": "abzustimmen",
  "abgeschlossen": "abgeschlossen"
};

function statusFor(file, app) {
  const value = metadataFor(file, app).status;
  return typeof value === "string" ? statusNames[value.trim().toLowerCase()] : undefined;
}

function paintTitles(root, app) {
  if (!root?.querySelectorAll) return;
  const titles = root.querySelectorAll(".nav-file-title[data-path], .nav-folder-title[data-path]");
  for (const title of titles) {
    const path = title.getAttribute("data-path");
    const file = path ? app.vault.getAbstractFileByPath(path) : null;
    const status = statusFor(file, app);
    if (status) title.setAttribute("data-madan-status", status);
    else title.removeAttribute("data-madan-status");
  }
}

function observeStatusColors(view, app) {
  const root = view.containerEl;
  if (!root?.querySelectorAll || typeof MutationObserver === "undefined") return null;
  let queued = false;
  const refresh = () => paintTitles(root, app);
  const observer = new MutationObserver(mutations => {
    if (!mutations.some(mutation => mutation.type === "childList") || queued) return;
    queued = true;
    queueMicrotask(() => {
      queued = false;
      refresh();
    });
  });
  observer.observe(root, { childList: true, subtree: true });
  refresh();
  return {
    refresh,
    stop() {
      observer.disconnect();
      for (const title of root.querySelectorAll("[data-madan-status]")) title.removeAttribute("data-madan-status");
    }
  };
}

module.exports = { statusFor, paintTitles, observeStatusColors };
