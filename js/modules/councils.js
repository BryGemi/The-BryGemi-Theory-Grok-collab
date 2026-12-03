/* BryGemi Platform v5 — Councils (js/modules/councils.js)
 * The council feature (Agape protocol). Honest state of the record:
 * membership — who "the 3" are — is UNRESOLVED, Bryan has not defined it,
 * and no council has been convened for any result. The section says so
 * plainly. The toggle in Settings works; a council cannot be convened
 * until membership exists, and this page does not fake one. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var root = document.getElementById("councils-root");
  if (!s.settings.councilsOn) {
    root.innerHTML = '<div class="notice"><strong>Councils are off.</strong> ' +
      "The council feature is switched off in Settings (it defaults to off until membership is defined). " +
      '<a href="settings.html">Settings</a>.</div>';
    return;
  }
  root.innerHTML =
    '<div class="card"><h3>Membership</h3>' +
    "<p>Council membership — who \"the 3\" are in the Agape protocol — is " +
    '<span class="label label-UNRESOLVED">UNRESOLVED</span>. Bryan has been asked and has not yet answered, ' +
    "and no names are invented here.</p>" +
    "<p>Until membership is defined, no council can be convened and no verdict can be recorded as a council verdict. " +
    "That is the honest state of the record: <strong>no council has been convened for any result</strong> in the BATL program to date.</p></div>" +
    '<div class="card"><h3>What a council will do, once membership exists</h3>' +
    "<ul class='tight'>" +
    "<li>Convene against a specific run, named by its audit entry.</li>" +
    "<li>Record each member's verdict against the run's predeclared criteria — criteria are never moved after results are seen.</li>" +
    "<li>Write the council verdict into the same append-only audit log as everything else.</li></ul>" +
    '<p class="small muted">Phase note: the convene flow activates when Bryan defines the membership. This page deliberately offers no fake "convene" button in the meantime.</p></div>';
})();
