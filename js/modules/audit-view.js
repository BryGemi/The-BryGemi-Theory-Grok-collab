/* BryGemi Platform v5 — Audit Log view (js/modules/audit-view.js)
 * The append-only audit log, newest first. Every Lab run, project edit,
 * premise and skill writes here. Seeded entries are the imported record
 * summaries; in-platform entries carry their full inputs and outputs. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var list = document.getElementById("audit-list");
  var entries = s.audit.slice().sort(function (a, b) { return a.ts < b.ts ? 1 : -1; });
  list.innerHTML = entries.map(function (a) {
    return '<div class="card"><div class="row"><strong>' + esc(a.kind) + "</strong>" +
      '<span class="verdict verdict-MIXED">' + esc(a.verdict) + "</span></div>" +
      '<p class="small muted">' + esc(new Date(a.ts).toLocaleString()) + " · " + esc(a.engine) +
      ' · <span class="mono">' + esc(a.id) + "</span></p>" +
      "<p class='small'><strong>Inputs:</strong> " + esc(a.inputs) + "</p>" +
      "<p class='small'><strong>Outputs:</strong> " + esc(a.outputs) + "</p></div>";
  }).join("") || '<div class="notice">The audit log is empty.</div>';
})();
