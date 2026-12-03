/* BryGemi Platform v5 — app shell (js/core/app.js)
 * Renders the persistent left sidebar (search at top, nav, profile chip +
 * settings at the bottom) and the top bar (section title, Explorer/Lab/
 * Prompt mode switch) on every page, from the single store. The Physics and Councils
 * nav entries exist only while their Settings toggles are on — the toggles
 * really remove and restore the sections.
 */
(function (global) {
  "use strict";

  var PROVIDERS = {
    google: { name: "Google", url: "https://www.google.com/search?q=" },
    duckduckgo: { name: "DuckDuckGo", url: "https://duckduckgo.com/?q=" },
    bing: { name: "Bing", url: "https://www.bing.com/search?q=" },
    brave: { name: "Brave", url: "https://search.brave.com/search?q=" }
  };

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function labelHtml(label) {
    return '<span class="label label-' + esc(label) + '">' + esc(label) + "</span>";
  }

  function navItems(s) {
    var items = [
      { href: "index.html", ico: "⌂", name: "Feed", page: "feed" },
      { href: "chat.html", ico: "💬", name: "Chat", page: "chat" },
      { href: "projects.html", ico: "🗂", name: "Projects", page: "projects" },
      { href: "lab.html", ico: "⚗", name: "Lab", page: "lab" },
      { href: "prompt.html", ico: "✎", name: "Prompt Lab", page: "prompt" },
      { href: "batl.html", ico: "◈", name: "BATL", page: "batl" }
    ];
    if (s.settings.physicsOn) {
      items.push({ href: "physics.html", ico: "◉", name: "Physics", page: "physics" });
    }
    if (s.settings.councilsOn) {
      items.push({ href: "councils.html", ico: "⚖", name: "Councils", page: "councils" });
    }
    items.push(
      { href: "skills.html", ico: "✦", name: "Skills", page: "skills" },
      { href: "game.html", ico: "♞", name: "Game — Alpha 295", page: "game" },
      { href: "connectors.html", ico: "🔌", name: "Connectors", page: "connectors" },
      { href: "investor.html", ico: "◆", name: "Investor", page: "investor" },
      { href: "audit.html", ico: "☰", name: "Audit Log", page: "audit" }
    );
    return items;
  }

  function renderShell() {
    var s = BG_STORE.get();
    document.documentElement.setAttribute("data-theme", s.settings.theme || "dark");
    var page = document.body.getAttribute("data-page") || "";
    var title = document.body.getAttribute("data-title") || "BryGemi";

    var nav = navItems(s).map(function (it) {
      return '<a href="' + it.href + '"' + (it.page === page ? ' class="active"' : "") +
        '><span class="nav-ico">' + it.ico + '</span>' + esc(it.name) + "</a>";
    }).join("");

    var providerName = s.settings.searchProvider === "platform"
      ? "Platform" : (PROVIDERS[s.settings.searchProvider] || PROVIDERS.google).name;

    var sidebar =
      '<div class="brand"><svg class="brand-svg" width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">' +
      '<circle cx="17" cy="17" r="12.5" fill="none" stroke="#F59E0B" stroke-width="2.5"/>' +
      '<circle cx="17" cy="17" r="3.4" fill="#F59E0B"/>' +
      '<circle cx="26.8" cy="10.2" r="2.4" fill="#fbbf24"/></svg>' +
      '<div><div class="brand-name">BryGemi</div>' +
      '<div class="brand-sub">Platform v6</div></div></div>' +
      '<form class="sidebar-search" id="bg-search-form" role="search">' +
      '<input type="search" id="bg-search-input" placeholder="Search — via ' + esc(providerName) +
      ' (change in Settings)" aria-label="Search"></form>' +
      '<nav class="nav" aria-label="Platform sections">' + nav + "</nav>" +
      '<div class="sidebar-foot">' +
      '<a class="profile-chip" href="profile.html"><span class="avatar">' +
      esc(initials(s.profile.name)) + '</span><span><strong>' + esc(s.profile.name) +
      '</strong><br><span class="muted small">' + esc(s.profile.handle) + "</span></span></a>" +
      '<nav class="nav"><a href="settings.html"' + (page === "settings" ? ' class="active"' : "") +
      '><span class="nav-ico">⚙</span>Settings</a></nav></div>';

    var aside = document.getElementById("bg-sidebar");
    if (aside) { aside.innerHTML = sidebar; }

    var topbar =
      '<button class="collapse-btn" id="bg-collapse" aria-label="Toggle sidebar">☰</button>' +
      '<div class="topbar-title">' + esc(title) + "</div>" +
      '<div class="mode-switch" role="group" aria-label="Mode">' +
      '<button type="button" data-mode="explorer"' + (s.settings.mode === "explorer" ? ' class="active"' : "") + ">Explorer</button>" +
      '<button type="button" data-mode="lab"' + (s.settings.mode === "lab" ? ' class="active"' : "") + ">Lab</button>" +
      '<button type="button" data-mode="prompt"' + (s.settings.mode === "prompt" ? ' class="active"' : "") + ">Prompt</button></div>";
    var tb = document.getElementById("bg-topbar");
    if (tb) { tb.innerHTML = topbar; }

    var form = document.getElementById("bg-search-form");
    if (form) {
      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var q = document.getElementById("bg-search-input").value.trim();
        if (!q) { return; }
        submitSearch(q);
      });
    }
    var collapse = document.getElementById("bg-collapse");
    if (collapse) {
      collapse.addEventListener("click", function () {
        if (window.innerWidth <= 760) { document.body.classList.toggle("sidebar-open"); }
        else { document.body.classList.toggle("sidebar-collapsed"); }
      });
    }
    var modeBtns = document.querySelectorAll(".mode-switch button");
    Array.prototype.forEach.call(modeBtns, function (b) {
      b.addEventListener("click", function () {
        var st = BG_STORE.get();
        st.settings.mode = b.getAttribute("data-mode");
        BG_STORE.save();
        global.location.reload();
      });
    });
  }

  function initials(name) {
    return String(name || "?").split(/\s+/).map(function (w) { return w.charAt(0); }).slice(0, 2).join("").toUpperCase();
  }

  function submitSearch(q) {
    var s = BG_STORE.get();
    var p = s.settings.searchProvider;
    if (p === "platform") {
      global.location.href = "search.html?q=" + encodeURIComponent(q);
    } else {
      var prov = PROVIDERS[p] || PROVIDERS.google;
      global.open(prov.url + encodeURIComponent(q), "_blank", "noopener");
    }
  }

  /* Internal search across projects, skills, feed, connectors and pages. */
  function internalSearch(q) {
    var s = BG_STORE.get();
    var needle = q.toLowerCase();
    var hits = [];
    function scan(kind, title, text, href) {
      if ((title + " " + text).toLowerCase().indexOf(needle) !== -1) {
        hits.push({ kind: kind, title: title, text: text, href: href });
      }
    }
    s.projects.forEach(function (p) {
      scan("Project", p.name, p.summary, "project.html?id=" + encodeURIComponent(p.id));
      (p.premises || []).forEach(function (pr) {
        scan("Premise · " + p.name, pr.text, "Label: " + pr.label, "project.html?id=" + encodeURIComponent(p.id));
      });
    });
    s.skills.forEach(function (sk) {
      scan("Skill", sk.name, sk.description, "skills.html");
    });
    s.feed.forEach(function (f) {
      scan("Feed", f.title, f.body, "index.html");
    });
    (global.BG_CONNECTORS || []).forEach(function (c) {
      scan("Connector", c.name, c.what, "connectors.html");
    });
    navItems(s).forEach(function (it) {
      scan("Section", it.name, "Platform section", it.href);
    });
    return hits;
  }

  global.BG_APP = {
    esc: esc, labelHtml: labelHtml, renderShell: renderShell,
    submitSearch: submitSearch, internalSearch: internalSearch, PROVIDERS: PROVIDERS,
    navItems: navItems
  };

  document.addEventListener("DOMContentLoaded", renderShell);

  if ("serviceWorker" in global.navigator) {
    global.addEventListener("load", function () {
      global.navigator.serviceWorker.register("sw.js").catch(function () {
        /* Offline shell is a progressive enhancement; the platform works without it. */
      });
    });
  }
})(typeof window !== "undefined" ? window : globalThis);
