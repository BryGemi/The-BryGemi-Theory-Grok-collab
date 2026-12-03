/* BryGemi Platform v5 — Settings (js/modules/settings.js)
 * Everything a normal platform has, and every control really works:
 * search provider, mode default (Explorer / Lab / Prompt Engineering),
 * Physics on/off, Councils on/off, theme, background motion, data export,
 * audit shortcut, about/credits. Labels display is listed as a principle,
 * not a preference — it is not switchable. */
(function () {
  "use strict";
  var s = BG_STORE.get();

  var provider = document.getElementById("set-provider");
  var modeDefault = document.getElementById("set-mode-default");
  var physics = document.getElementById("set-physics");
  var councils = document.getElementById("set-councils");
  var theme = document.getElementById("set-theme");
  var bgmotion = document.getElementById("set-bgmotion");

  provider.value = s.settings.searchProvider;
  modeDefault.value = s.settings.modeDefault;
  physics.checked = !!s.settings.physicsOn;
  councils.checked = !!s.settings.councilsOn;
  theme.value = s.settings.theme;
  bgmotion.checked = s.settings.bgMotion !== false;

  provider.addEventListener("change", function () {
    s.settings.searchProvider = provider.value; BG_STORE.save(); window.location.reload();
  });
  modeDefault.addEventListener("change", function () {
    s.settings.modeDefault = modeDefault.value;
    s.settings.mode = modeDefault.value;
    BG_STORE.save(); window.location.reload();
  });
  physics.addEventListener("change", function () {
    s.settings.physicsOn = physics.checked; BG_STORE.save(); window.location.reload();
  });
  councils.addEventListener("change", function () {
    s.settings.councilsOn = councils.checked; BG_STORE.save(); window.location.reload();
  });
  theme.addEventListener("change", function () {
    s.settings.theme = theme.value; BG_STORE.save(); window.location.reload();
  });
  bgmotion.addEventListener("change", function () {
    s.settings.bgMotion = bgmotion.checked; BG_STORE.save(); window.location.reload();
  });

  document.getElementById("set-export").addEventListener("click", function () {
    var data = BG_STORE.exportData();
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "brygemi-platform-export.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    var note = document.getElementById("export-note");
    if (data.refusedPrivatePatent.length) {
      note.textContent = "Export downloaded. Refused (PRIVATE-PATENT, never exported): " + data.refusedPrivatePatent.join(", ");
    } else {
      note.textContent = "Export downloaded — one self-contained JSON file with your profile, settings, projects, skills, prompts, feed, audit log and chat history. No PRIVATE-PATENT-classed projects existed to refuse this time.";
    }
  });

  document.getElementById("set-reset").addEventListener("click", function () {
    if (!window.confirm("Reset all platform data in this browser to the seeded state? Projects, skills, chat and audit entries you added here will be removed. This cannot be undone.")) { return; }
    window.localStorage.removeItem(BG_STORE.KEY);
    window.location.reload();
  });
})();
