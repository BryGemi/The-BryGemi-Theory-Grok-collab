/* BryGemi Platform v5 — Project folder (js/modules/project.js)
 * One project's folder: rename, archive/restore, labeled premises (add your
 * own — the Phase A success test walks exactly this path), files, and the
 * project's own audit trail (platform audit entries that name the project,
 * plus the seeded record files). Everything persists locally. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var id = new URLSearchParams(window.location.search).get("id");
  var p = s.projects.find(function (x) { return x.id === id; });
  var root = document.getElementById("project-root");

  if (!p) {
    root.innerHTML = '<div class="notice">That project folder does not exist in this browser\'s local storage. ' +
      '<a href="projects.html">Back to Projects</a>.</div>';
    return;
  }

  function render() {
    var labelOpts = BG_STORE.LABELS.map(function (l) { return '<option value="' + l + '">' + l + "</option>"; }).join("");
    root.innerHTML =
      '<p><a href="projects.html">← All projects</a></p>' +
      "<h1>🗂 " + esc(p.name) + "</h1>" +
      '<p>' + esc(p.summary) + '</p><p class="small muted">Content class: <span class="class-tag">' +
      esc(p.contentClass) + "</span>" + (p.archived ? " · archived" : "") + "</p>" +
      '<div class="card"><h3>Folder actions</h3><div class="row">' +
      '<input id="pf-rename" value="' + esc(p.name) + '" aria-label="Rename project">' +
      '<button class="btn btn-ghost btn-small" id="pf-rename-btn" type="button">Rename</button>' +
      '<button class="btn btn-ghost btn-small" id="pf-archive-btn" type="button">' +
      (p.archived ? "Restore from archive" : "Archive project") + "</button></div>" +
      '<p class="small muted">Renaming and archiving are real and persist in this browser. Archiving hides the folder from the default list; it deletes nothing.</p></div>' +
      '<div class="card"><h3>Premises — Frame Layer labels</h3>' +
      (p.premises.length
        ? "<ul class='tight'>" + p.premises.map(function (pr) {
            return "<li>" + esc(pr.text) + " " + BG_APP.labelHtml(pr.label) + "</li>";
          }).join("") + "</ul>"
        : '<p class="muted">No premises yet. Add the first one below.</p>') +
      '<form id="pf-premise-form"><div class="row">' +
      '<input id="pf-premise-text" placeholder="Premise text — a claim, stated plainly" style="flex:1" required>' +
      '<select id="pf-premise-label" aria-label="Premise label">' + labelOpts + "</select>" +
      '<button class="btn btn-small" type="submit">Add premise</button></div>' +
      '<p class="small muted">Every premise carries a label. ESTABLISHED = checked and holds up. HYPOTHESIS = an idea being tested. UNRESOLVED = nobody knows yet.</p></form></div>' +
      '<div class="card"><h3>Files</h3>' +
      (p.files.length
        ? "<ul class='tight'>" + p.files.map(function (f) {
            return "<li>" + esc(f.name) + " " + BG_APP.labelHtml(f.label) + "</li>";
          }).join("") + "</ul>"
        : '<p class="muted">No files recorded for this project yet.</p>') +
      '<p class="small muted">Phase A records file names and labels; the files themselves live in the workspace archive, not in browser storage.</p></div>' +
      '<div class="card"><h3>This project\'s audit trail</h3>' + auditHtml() + "</div>";

    document.getElementById("pf-rename-btn").addEventListener("click", function () {
      var v = document.getElementById("pf-rename").value.trim();
      if (!v) { return; }
      p.name = v; BG_STORE.save(); render();
    });
    document.getElementById("pf-archive-btn").addEventListener("click", function () {
      p.archived = !p.archived; BG_STORE.save(); render();
    });
    document.getElementById("pf-premise-form").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var text = document.getElementById("pf-premise-text").value.trim();
      var label = document.getElementById("pf-premise-label").value;
      if (!text) { return; }
      p.premises.push({ text: text, label: label });
      BG_STORE.auditAppend({
        kind: "premise", engine: "BryGemi Platform v5 — Projects",
        inputs: "add premise to " + p.name, outputs: text + " [" + label + "]", verdict: "RECORDED"
      });
      BG_STORE.save(); render();
    });
  }

  function auditHtml() {
    var entries = s.audit.filter(function (a) {
      return (a.inputs + " " + a.outputs).indexOf(p.name) !== -1;
    });
    if (!entries.length) {
      return '<p class="muted">No platform audit entries name this project yet. Runs and edits made here will appear. Seeded record entries live in the full Audit Log.</p>';
    }
    return entries.map(function (a) {
      return '<p class="small"><strong>' + esc(a.kind) + "</strong> · " + esc(new Date(a.ts).toLocaleString()) +
        "<br>" + esc(a.outputs) + ' — <span class="verdict verdict-MIXED">' + esc(a.verdict) + "</span></p>";
    }).join("");
  }

  render();
})();
