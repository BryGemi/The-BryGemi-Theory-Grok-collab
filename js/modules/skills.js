/* BryGemi Platform v5 — Skills (js/modules/skills.js)
 * The skills library plus a working add-a-skill flow: name, description,
 * instructions — saved to the user's library in local storage, persisted,
 * and usable in Chat (name the skill and the assistant applies it) and
 * listed for Lab. On/off per skill really enables/disables it in Chat. */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var list = document.getElementById("skills-list");
  var form = document.getElementById("skill-add-form");

  function render() {
    list.innerHTML = s.skills.map(function (sk) {
      return '<div class="card"><div class="row"><h3 style="margin:0">✦ ' + esc(sk.name) + "</h3>" +
        '<span class="class-tag">' + (sk.source === "user" ? "your skill" : "platform skill") + "</span>" +
        '<label class="switch" style="margin-left:auto"><input type="checkbox" data-id="' + esc(sk.id) + '"' +
        (sk.on ? " checked" : "") + '><span class="track"></span></label></div>' +
        "<p>" + esc(sk.description) + "</p>" +
        "<details><summary>Instructions</summary><p class='small'>" + esc(sk.instructions) + "</p></details>" +
        '<p class="small muted">Status: <strong>' + (sk.on ? "ON — usable in Chat" : "OFF — the Chat assistant will not apply it") + "</strong></p></div>";
    }).join("");
    Array.prototype.forEach.call(list.querySelectorAll("input[type=checkbox]"), function (cb) {
      cb.addEventListener("change", function () {
        var sk = s.skills.find(function (x) { return x.id === cb.getAttribute("data-id"); });
        if (sk) { sk.on = cb.checked; BG_STORE.save(); render(); }
      });
    });
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var name = document.getElementById("skill-name").value.trim();
    var desc = document.getElementById("skill-desc").value.trim();
    var instr = document.getElementById("skill-instructions").value.trim();
    if (!name || !instr) { return; }
    s.skills.push({
      id: "skill-" + Date.now().toString(36), name: name,
      description: desc || "No description given.", instructions: instr,
      on: true, source: "user"
    });
    BG_STORE.auditAppend({
      kind: "skill", engine: "BryGemi Platform v5 — Skills",
      inputs: "add skill", outputs: "Skill added: " + name, verdict: "RECORDED"
    });
    BG_STORE.save();
    form.reset();
    render();
  });

  render();
})();
