/* BryGemi Platform v5 — Physics (js/modules/physics.js)
 * The physics workspace, seeded from the real record at summary level:
 * the canon chain with its amendment record, sim verdicts, and the
 * hardware-run record. If Physics is off in Settings, this page says so
 * and the section is out of the sidebar and feed — data untouched. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var root = document.getElementById("physics-root");
  if (!s.settings.physicsOn) {
    root.innerHTML = '<div class="notice"><strong>Physics is off.</strong> ' +
      "You switched the Physics section off in Settings, so it is out of the sidebar and the feed. " +
      'The data is untouched. <a href="settings.html">Turn it back on in Settings</a>.</div>';
    return;
  }
  // Content is static HTML in physics.html; this module only enforces the toggle.
})();
