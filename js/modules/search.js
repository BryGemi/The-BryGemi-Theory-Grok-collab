/* BryGemi Platform v5 — internal search results (js/modules/search.js) */
(function () {
  "use strict";
  var esc = BG_APP.esc;
  var q = new URLSearchParams(window.location.search).get("q") || "";
  document.getElementById("search-q").textContent = q;
  var input = document.getElementById("search-input");
  input.value = q;
  var list = document.getElementById("search-results");

  function render(query) {
    if (!query.trim()) {
      list.innerHTML = '<div class="notice">Type a query to search the platform itself — projects, premises, skills, feed cards, connectors and sections.</div>';
      return;
    }
    var hits = BG_APP.internalSearch(query);
    list.innerHTML = hits.length
      ? hits.map(function (h) {
          return '<div class="card"><span class="class-tag">' + esc(h.kind) + '</span> ' +
            '<a href="' + esc(h.href) + '"><strong>' + esc(h.title) + "</strong></a><p>" + esc(h.text) + "</p></div>";
        }).join("")
      : '<div class="notice">No platform content matches "' + esc(query) + '". The search really searched — projects, premises, skills, feed, connectors and sections — and found nothing. Try the external provider from the sidebar search after choosing one in Settings.</div>';
  }
  document.getElementById("search-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    render(input.value);
  });
  render(q);
})();
