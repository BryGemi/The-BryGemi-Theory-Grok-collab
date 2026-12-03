/* BryGemi Platform v5 — Projects list (js/modules/projects.js)
 * Folder-style project library: create / open / archive projects. Each
 * folder holds labeled premises, files and its own audit trail (project
 * page). Creating and archiving are real and persist locally. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var grid = document.getElementById("projects-grid");
  var form = document.getElementById("project-create");
  var showArchived = document.getElementById("projects-show-archived");

  function render() {
    var list = s.projects.filter(function (p) { return showArchived.checked || !p.archived; });
    grid.innerHTML = list.map(function (p) {
      return '<a class="card folder-card" href="project.html?id=' + encodeURIComponent(p.id) + '">' +
        "<h3>🗂 " + esc(p.name) + (p.archived ? ' <span class="muted small">(archived)</span>' : "") + "</h3>" +
        "<p>" + esc(p.summary) + "</p>" +
        '<p class="small muted">' + (p.premises || []).length + " premises · " +
        (p.files || []).length + ' files · <span class="class-tag">' + esc(p.contentClass) + "</span></p></a>";
    }).join("") || '<div class="notice">No projects to show with these filters.</div>';
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("project-name").value.trim();
    var summary = document.getElementById("project-summary").value.trim();
    var cls = document.getElementById("project-class").value;
    if (!name) { return; }
    var id = "proj-" + Date.now().toString(36);
    s.projects.push({ id: id, name: name, summary: summary || "No summary yet.", contentClass: cls, premises: [], files: [] });
    BG_STORE.auditAppend({
      kind: "project", engine: "BryGemi Platform v5 — Projects",
      inputs: "create project", outputs: "Project created: " + name + " (" + cls + ")", verdict: "RECORDED"
    });
    BG_STORE.save();
    window.location.href = "project.html?id=" + encodeURIComponent(id);
  });

  showArchived.addEventListener("change", render);
  render();
})();
