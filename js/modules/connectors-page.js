/* BryGemi Platform v5 — Connectors page (js/modules/connectors-page.js)
 * Cards for Bryan's real connector set with honest status. No card here
 * connects or disconnects anything — this static platform cannot hold
 * credentials — and every card says where the connection is managed. */
(function () {
  "use strict";
  var esc = BG_APP.esc;
  var grid = document.getElementById("connectors-grid");
  grid.innerHTML = (window.BG_CONNECTORS || []).map(function (c) {
    var connected = c.status === "connected";
    return '<div class="card"><div class="row"><h3 style="margin:0">🔌 ' + esc(c.name) + "</h3>" +
      '<span class="label ' + (connected ? "label-ESTABLISHED" : "label-DEMO") + '">' +
      (connected ? "CONNECTED" : "AVAILABLE") + "</span></div>" +
      "<p>" + esc(c.what) + '</p><p class="small muted">' + esc(c.note) + "</p></div>";
  }).join("");
})();
