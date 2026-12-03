/* BryGemi Platform v5 — Feed (js/modules/feed.js)
 * A real feed: labeled cards for results, verdicts and project updates,
 * each traceable to its audit reference. New Lab runs append their own feed
 * cards. Filterable by project and by label. When Physics is off in
 * Settings, physics-project cards leave the feed too (the data is untouched).
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;

  var projectSel = document.getElementById("feed-project");
  var labelSel = document.getElementById("feed-label");
  var list = document.getElementById("feed-list");

  var projectNames = {};
  s.projects.forEach(function (p) { projectNames[p.id] = p.name; });

  var projOpt = ['<option value="">All projects</option>'];
  s.projects.forEach(function (p) {
    projOpt.push('<option value="' + esc(p.id) + '">' + esc(p.name) + "</option>");
  });
  projectSel.innerHTML = projOpt.join("");
  var labOpt = ['<option value="">All labels</option>'];
  BG_STORE.LABELS.forEach(function (l) { labOpt.push('<option value="' + l + '">' + l + "</option>"); });
  labelSel.innerHTML = labOpt.join("");

  function physicsHidden(item) {
    return !s.settings.physicsOn && item.projectId === "batl-quantum-program";
  }

  function render() {
    var pf = projectSel.value, lf = labelSel.value;
    var items = s.feed.filter(function (f) {
      if (physicsHidden(f)) { return false; }
      if (pf && f.projectId !== pf) { return false; }
      if (lf && f.label !== lf) { return false; }
      return true;
    }).slice().sort(function (a, b) { return a.ts < b.ts ? 1 : -1; });

    if (!items.length) {
      list.innerHTML = '<div class="notice">No feed cards match those filters. Filters never delete anything — clear them to see the full feed.</div>';
      return;
    }
    list.innerHTML = items.map(function (f) {
      return '<article class="card"><div class="row"><strong>' + esc(f.title) + "</strong>" +
        BG_APP.labelHtml(f.label) + "</div>" +
        '<p class="muted small">' + esc(projectNames[f.projectId] || "Platform") + " · " +
        esc(new Date(f.ts).toLocaleString()) + "</p><p>" + esc(f.body) + "</p>" +
        '<p class="small muted">Audit: ' + esc(f.auditRef) + "</p></article>";
    }).join("");
  }

  projectSel.addEventListener("change", render);
  labelSel.addEventListener("change", render);
  render();
})();
