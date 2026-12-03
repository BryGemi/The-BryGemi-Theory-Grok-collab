/* BryGemi Platform v5 — Game: Alpha 295 (js/modules/game.js)
 * Honest split, labeled on the page:
 *  - REAL: the printed card game exists (beta deck, full collection sheet,
 *    ultra-rare deck sheet, Cartamundi print file). Card names below are
 *    the printed card names (real people's names were removed from the
 *    cards at Bryan's direction, 2026-10-17).
 *  - REAL: the card-table backtester was audited line-by-line and run
 *    (2026-11-03); its results table is reproduced from that record.
 *  - DEMO: the draw table below is a card-draw toy so the section is
 *    touchable. It is NOT the game — the full digital game is still design.
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;

  var HAND = [
    { code: "UR004", name: "Kael, Strings of Agape" },
    { code: "UR005", name: "Bastion, Head of Security" },
    { code: "UR006", name: "Nyx, the Rebel" },
    { code: "UR007", name: "Fidelia, the Loyal" },
    { code: "UR008", name: "Amara, Heart of Devotion" },
    { code: "UR012", name: "Aurora, Brush of the Ancestors" }
  ];

  var handEl = document.getElementById("game-hand");
  handEl.innerHTML = HAND.map(function (cd) {
    return '<div class="card" style="text-align:center"><div style="font-size:34px">♞</div>' +
      "<strong>" + esc(cd.name) + '</strong><br><span class="muted small">' + esc(cd.code) +
      " · ultra-rare</span></div>";
  }).join("");

  var drawnEl = document.getElementById("game-drawn");
  function renderDrawn() {
    var drawn = s.game.drawn || [];
    drawnEl.innerHTML = drawn.length
      ? drawn.map(function (d) {
          return "<li>" + esc(d.name) + ' <span class="muted small">(' + esc(d.code) + ", drawn " +
            esc(new Date(d.ts).toLocaleTimeString()) + ")</span></li>";
        }).join("")
      : '<li class="muted">No cards drawn yet this collection.</li>';
  }
  document.getElementById("game-draw").addEventListener("click", function () {
    var cd = HAND[Math.floor(Math.random() * HAND.length)];
    s.game.drawn = s.game.drawn || [];
    s.game.drawn.unshift({ code: cd.code, name: cd.name, ts: new Date().toISOString() });
    BG_STORE.save();
    renderDrawn();
  });
  document.getElementById("game-clear").addEventListener("click", function () {
    s.game.drawn = [];
    BG_STORE.save();
    renderDrawn();
  });
  renderDrawn();
})();
