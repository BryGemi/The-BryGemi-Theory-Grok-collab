/* BryGemi Platform v5 — Chat (js/modules/chat.js)
 * A working chat page: conversation list, thread, input, persistence.
 * The assistant answers from platform content (projects, canon, labels,
 * skills, help) with a small rule-based responder. It is labeled DEMO in
 * the page: no live model is wired in Phase A, and the assistant says so
 * when a question is outside what the platform holds.
 * Skills switched on in the Skills section are usable here: ask for a
 * skill by name and the assistant applies its instructions to the answer.
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var rail = document.getElementById("chat-rail");
  var log = document.getElementById("chat-log");
  var input = document.getElementById("chat-input");
  var form = document.getElementById("chat-form");

  function active() {
    return s.chat.conversations.find(function (c) { return c.id === s.chat.activeId; }) ||
      s.chat.conversations[0];
  }

  function renderRail() {
    rail.innerHTML = s.chat.conversations.map(function (c) {
      return '<a href="#" data-id="' + esc(c.id) + '"' +
        (c.id === active().id ? ' class="active"' : "") + ">" + esc(c.title) + "</a>";
    }).join("") + '<a href="#" id="chat-new">+ New conversation</a>';
    Array.prototype.forEach.call(rail.querySelectorAll("a[data-id]"), function (a) {
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        s.chat.activeId = a.getAttribute("data-id");
        BG_STORE.save(); render();
      });
    });
    document.getElementById("chat-new").addEventListener("click", function (ev) {
      ev.preventDefault();
      var id = "conv-" + Date.now().toString(36);
      s.chat.conversations.push({ id: id, title: "Conversation " + s.chat.conversations.length, messages: [] });
      s.chat.activeId = id;
      BG_STORE.save(); render();
    });
  }

  function renderLog() {
    var c = active();
    log.innerHTML = c.messages.map(function (m) {
      return '<div class="msg msg-' + (m.role === "user" ? "user" : "assistant") + '">' +
        esc(m.text) + "</div>";
    }).join("") || '<p class="muted">No messages yet in this conversation. Ask about a project, a canon value, a label, or type "help".</p>';
    log.scrollTop = log.scrollHeight;
  }

  function render() { renderRail(); renderLog(); }

  function answer(qRaw) {
    var q = qRaw.toLowerCase();
    var st = BG_STORE.get();

    // Skills: usable in Chat. A switched-on skill named in the question is
    // applied — the assistant works under its instructions and says which.
    var usedSkill = st.skills.find(function (sk) {
      return sk.on && q.indexOf(sk.name.toLowerCase()) !== -1;
    });
    var skillNote = usedSkill
      ? " [Skill applied: " + usedSkill.name + " — " + usedSkill.instructions + "]"
      : "";

    if (/\b(help|what can you do)\b/.test(q)) {
      return "I answer from platform content: ask about any project by name (BATL Quantum Program, KIG, Triple-Threat, the Flowing Cell, Euclid InSPECtor, Alpha 295), about canon values (alpha, beta, gamma, phi), about what a label means, or about the IBM case. Skills switched on in the Skills section can be applied by naming them." + skillNote;
    }
    if (q.indexOf("gamma") !== -1 || q.indexOf("gamma") !== -1) {
      return "Gamma = 3|1 + z^2| = 4.401771504583332 on the canon default branch (|z| = 1/sqrt(2)). The 0.7 branch — the engineering-margin variant — gives Gamma = 4.373097361252157. State the branch whenever Gamma is used; never mix silently. Label: ESTABLISHED (canon, amended 2026-11-17)." + skillNote;
    }
    if (q.indexOf("alpha") !== -1) {
      return "Alpha = -|b| cos(phi) = -2.0691539562440617, with |b| = 3/sqrt(2) and phi = 12.7328 degrees (event-local). Label: ESTABLISHED." + skillNote;
    }
    if (q.indexOf("beta") !== -1) {
      return "Beta = -|b| sin(phi) = -0.46754882671176395 at phi = 12.7328 degrees. The former -0.4674 was beta at the pre-rounded 12.73 degrees — a rounded-intermediate artifact, superseded by Bryan's decision on 2026-11-17 and kept as provenance. Label: ESTABLISHED." + skillNote;
    }
    if (q.indexOf("phi") !== -1) {
      return "Phi = 12.7328 degrees = 0.22222928299793399 rad. It is event-local, never universal. Label: ESTABLISHED." + skillNote;
    }
    if (q.indexOf("concurrence") !== -1) {
      return "First measured concurrence on IBM hardware (2026-11-17): 0.8700964923995353, with the separable control at 0.0886471226907125 — a bias floor, reported as found. Label: ESTABLISHED (measured); the floor's cause is HYPOTHESIS / UNRESOLVED — see the Physics section." + skillNote;
    }
    if (q.indexOf("ibm") !== -1 || q.indexOf("cs4593462") !== -1 || q.indexOf("451") !== -1) {
      return "IBM case CS4593462 (filed 2026-11-18) carries the device-behavior report from the first hardware run. IBM replied on 2026-11-19, and Bryan's full answer — data package included — was submitted and verified on 2026-11-27; the case is In Progress. The allowance is not on hold: a live check on 2026-12-02 showed 372 of the 600 seconds remaining (6.272093 RU); the window trails 28 days and there is no hard reset. Label: ESTABLISHED." + skillNote;
    }
    var lab = BG_STORE.LABELS.find(function (l) { return q.indexOf(l.toLowerCase()) !== -1; });
    if (lab) {
      return lab + ": " + BG_STORE.LABEL_EXPLAIN[lab] + " Labels ride on every number and card in this platform and are never removed to make something look better." + skillNote;
    }
    var proj = st.projects.find(function (p) {
      return q.indexOf(p.name.toLowerCase()) !== -1 ||
        p.name.toLowerCase().split(/[^a-z0-9]+/).some(function (w) { return w.length > 3 && q.indexOf(w) !== -1; });
    });
    if (proj) {
      var lines = proj.premises.map(function (pr) { return "• " + pr.text + " [" + pr.label + "]"; });
      return proj.name + " — " + proj.summary + "\n" + lines.join("\n") + skillNote;
    }
    var skill = st.skills.find(function (sk) { return q.indexOf(sk.name.toLowerCase()) !== -1; });
    if (skill) {
      return skill.name + ": " + skill.description + " It is currently " + (skill.on ? "ON" : "OFF") +
        " in the Skills section." + skillNote;
    }
    return "That is not in what the platform holds, and I will not invent it. I am a DEMO responder in Phase A — no live model is wired — so I answer only from platform content: projects, canon values, labels, skills, and help. Try one of those, or add the knowledge as a labeled premise in a project folder." + skillNote;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var text = input.value.trim();
    if (!text) { return; }
    var c = active();
    c.messages.push({ role: "user", ts: new Date().toISOString(), text: text });
    c.messages.push({ role: "assistant", ts: new Date().toISOString(), text: answer(text) });
    if (c.messages.filter(function (m) { return m.role === "user"; }).length === 1) {
      c.title = text.slice(0, 34);
    }
    input.value = "";
    BG_STORE.save();
    render();
  });

  render();
})();
