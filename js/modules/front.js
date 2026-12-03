/* BryGemi Platform v6 — Front page (js/modules/front.js)
 * The front page is the user's home (Bryan, 2026-11-26): always present
 * are only the menu button, the logo, the search bar, and compact account
 * icons. All sections live in a left slide-in drawer (hidden by default,
 * never persisted — it always starts closed) and in a grid of small app
 * tiles under the search. A slim "Jump back in" strip shows the user's
 * own most recently touched project, derived from the existing store
 * (newest feed post or audit entry naming a project — no new state
 * fields, so the storage key is unchanged from v5). Below that, the feed
 * renders the same store feed as v5 (same filters, same Physics-off
 * behavior, same audit references) with social-style post cards.
 * Search submits through BG_APP.submitSearch, the same path the sidebar
 * search uses — the query routes to the user's chosen provider
 * (Settings: Platform / Google / DuckDuckGo / Bing / Brave).
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;

  var initials = String(s.profile.name || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join("").toUpperCase();

  /* --- Header avatar --- */
  var avatar = document.getElementById("front-avatar");
  if (avatar) { avatar.textContent = initials; }

  /* --- Drawer (side panel) --- */
  var drawer = document.getElementById("front-drawer");
  var overlay = document.getElementById("front-overlay");
  var menuBtn = document.getElementById("front-menu-btn");
  var closeBtn = document.getElementById("front-drawer-close");

  function openDrawer() {
    drawer.classList.add("open");
    overlay.classList.add("show");
    drawer.setAttribute("aria-hidden", "false");
    menuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }
  function closeDrawer() {
    drawer.classList.remove("open");
    overlay.classList.remove("show");
    drawer.setAttribute("aria-hidden", "true");
    menuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  }
  menuBtn.addEventListener("click", openDrawer);
  closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && drawer.classList.contains("open")) { closeDrawer(); }
  });
  Array.prototype.forEach.call(drawer.querySelectorAll("a"), function (a) {
    a.addEventListener("click", closeDrawer);
  });

  /* --- Search --- */
  var form = document.getElementById("front-search-form");
  var input = document.getElementById("front-search-input");
  var p = s.settings.searchProvider;
  var providerName = p === "platform" ? "Platform" : (BG_APP.PROVIDERS[p] || BG_APP.PROVIDERS.google).name;
  input.setAttribute("placeholder", "Search anything — via " + providerName + " (change in Settings)");
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var q = input.value.trim();
    if (!q) { return; }
    BG_APP.submitSearch(q);
  });

  /* --- Jump back in: the user's own most recently touched project ---
   * Derived from state that already exists: feed posts carry a projectId
   * and a timestamp; audit entries carry a timestamp and name the project
   * in their inputs/outputs (the same match project.js uses). Whichever
   * touch is newest wins. Nothing is written back to the store. */
  var jump = document.getElementById("jumpback");
  function fmtDate(ts) {
    var d = new Date(ts);
    if (isNaN(d.getTime())) { return String(ts); }
    return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  }
  function latestTouch() {
    var byId = {};
    s.projects.forEach(function (pr) { byId[pr.id] = pr; });
    var best = null;
    s.feed.forEach(function (f) {
      if (!f.projectId || !byId[f.projectId]) { return; }
      var t = Date.parse(f.ts);
      if (!isNaN(t) && (!best || t > best.ts)) { best = { project: byId[f.projectId], ts: t }; }
    });
    s.audit.forEach(function (a) {
      var t = Date.parse(a.ts);
      if (isNaN(t) || (best && t <= best.ts)) { return; }
      var text = (a.inputs || "") + " " + (a.outputs || "");
      for (var id in byId) {
        if (Object.prototype.hasOwnProperty.call(byId, id) && text.indexOf(byId[id].name) !== -1) {
          best = { project: byId[id], ts: t };
          break;
        }
      }
    });
    return best;
  }
  var touch = latestTouch();
  if (touch) {
    var pr = touch.project;
    var status = pr.contentClass + (pr.archived ? " · Archived" : "") + " · last activity " + fmtDate(touch.ts);
    jump.innerHTML = '<span class="jumpback-label">Jump back in</span>' +
      '<span class="jumpback-main"><strong>' + esc(pr.name) + '</strong>' +
      '<span class="muted small">' + esc(status) + "</span></span>" +
      '<a class="btn" href="project.html?id=' + encodeURIComponent(pr.id) + '">Continue</a>';
  } else {
    jump.innerHTML = '<span class="jumpback-label">Jump back in</span>' +
      '<span class="muted">Your projects and searches will live here.</span>';
  }

  /* --- Feed --- */
  var projectSel = document.getElementById("feed-project");
  var labelSel = document.getElementById("feed-label");
  var list = document.getElementById("feed-list");

  var projectNames = {};
  s.projects.forEach(function (pr) { projectNames[pr.id] = pr.name; });

  var projOpt = ['<option value="">All projects</option>'];
  s.projects.forEach(function (pr) {
    projOpt.push('<option value="' + esc(pr.id) + '">' + esc(pr.name) + "</option>");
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
      list.innerHTML = '<div class="notice">No posts match those filters. Filters never delete anything — clear them to see the full feed.</div>';
      return;
    }
    list.innerHTML = items.map(function (f) {
      return '<article class="post"><div class="post-head">' +
        '<span class="avatar">' + esc(initials) + '</span>' +
        '<span class="post-id"><strong>' + esc(s.profile.name) + '</strong>' +
        '<span class="muted small">' + esc(s.profile.handle) + " · " + esc(fmtDate(f.ts)) + "</span></span>" +
        BG_APP.labelHtml(f.label) + "</div>" +
        '<h3 class="post-title">' + esc(f.title) + "</h3>" +
        '<p class="post-body">' + esc(f.body) + "</p>" +
        '<div class="post-foot">' + esc(projectNames[f.projectId] || "Platform") +
        " · Audit: " + esc(f.auditRef) + "</div></article>";
    }).join("");
  }

  projectSel.addEventListener("change", render);
  labelSel.addEventListener("change", render);
  render();
})();
