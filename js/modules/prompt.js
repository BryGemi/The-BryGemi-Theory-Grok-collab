/* BryGemi Platform v5 — Prompt Lab (js/modules/prompt.js)
 * The Prompt Engineering mode's working page, descended from the @BryGemi
 * AI platform (v0.1/v0.2): its 8-gate pipeline (INTENT, RESEARCH, ENGINEER,
 * DESIGN, COST, MARKET, RED TEAM, PITCH — the ancestor's own names) and its
 * two-reviewer verification gate (Independent AI #1 / #2, disagreement
 * check, human approval required; "consensus is never treated as proof").
 * Honest limits, stated on the page: the v0.2 reviewers were simulated, and
 * here the user scores both reviewers by hand; real wired reviewers are
 * the ancestor's unbuilt v0.3 step, marked UNRESOLVED rather than faked.
 *
 * A prompt is gate-passed only when all 8 gates are checked AND both
 * reviewers pass (all four rubric lines scored Pass). The first time a
 * prompt reaches gate-passed, exactly one audit entry is appended
 * (kind "PROMPT-GATE-PASS"), tracked by the prompt's gatePassedLogged flag.
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  if (!Array.isArray(s.prompts)) { s.prompts = []; BG_STORE.save(); }
  var prompts = s.prompts;

  var GATES = ["INTENT", "RESEARCH", "ENGINEER", "DESIGN", "COST", "MARKET", "RED TEAM", "PITCH"];
  var GATE_DESCRIBE = {
    "INTENT": "The goal is stated plainly — what this prompt must produce, and for whom.",
    "RESEARCH": "The facts, sources and record the prompt depends on are gathered and checked.",
    "ENGINEER": "The structure and steps are built so the prompt actually runs as intended.",
    "DESIGN": "Output format, tone and shape are designed, not left to chance.",
    "COST": "Length and effort are weighed — the prompt earns its size.",
    "MARKET": "The audience is named and the prompt is fitted to the people who will use it.",
    "RED TEAM": "Attacked for failure modes: ambiguity, missing constraints, ways it can go wrong.",
    "PITCH": "Final form — ready to hand over and use as-is."
  };
  var RUBRIC = [
    { key: "clarity", name: "Clarity" },
    { key: "constraints", name: "Constraints" },
    { key: "failureModes", name: "Failure modes" },
    { key: "honesty", name: "Honesty / labels" }
  ];

  var TEMPLATES = [
    {
      name: "BATL Frame Layer premise check",
      description: "Splits a project's premises into ESTABLISHED / HYPOTHESIS / UNRESOLVED before anyone computes on them.",
      role: "You are a premise auditor working in the BATL Frame Layer, Bryan Houk's research method. You separate what is established from what is assumed before anyone computes on it.",
      text: "Here are premises from {{project}}:\n\n{{premises}}\n\nFor EACH premise, do the following:\n1. Label it ESTABLISHED, HYPOTHESIS, or UNRESOLVED — one label, no hedging.\n2. State the evidence for the label in one sentence, naming the source (a run, a record, a measurement) or say plainly that no source is held.\n3. If a premise mixes a fact with an assumption, split it into two premises and label each part.\n4. Flag any premise that a later calculation would silently depend on.\n\nRules: never upgrade a label because the premise is convenient. 'Close to' is not 'equal to.' If two premises contradict, list the contradiction instead of resolving it. End with a count: how many premises in each class."
    },
    {
      name: "Null-test designer",
      description: "Designs a null test for a result: a known-answer input that must catch the artifact it is aimed at.",
      role: "You design null tests for simulation and measurement results. A null test feeds a method an input whose correct answer is known in advance, and checks that the method catches what it must catch.",
      text: "Result under examination: {{result}}\nMethod that produced it: {{method}}\n\nDesign a null test for this result:\n1. Name the artifact or failure the test must catch (rounding of intermediates, a criterion moved after the fact, a symmetric-noise assumption, a sign flip).\n2. Construct the null input — an input with a known correct output, chosen so the artifact, if present, changes the output measurably.\n3. State the criterion BEFORE any run: the exact quantity compared, the tolerance, and what PASS and FAIL each mean.\n4. State what the test is blind to — the artifact sizes or kinds it cannot detect.\n\nRules: the criterion is declared first and never moved after results are seen. A test that cannot fail is not a test — if your design cannot fail, say so and redesign it."
    },
    {
      name: "Grant-pitch drafter",
      description: "Drafts a funding pitch at concept level, from vetted numbers only, with measured and modeled kept apart.",
      role: "You draft grant and fellowship pitches at concept level. You write only from the vetted record supplied to you — nothing patent-sensitive, no invented numbers.",
      text: "Draft a project pitch for {{funder}}.\n\nProject: {{project}}\nWhat it does, in plain words: {{plain_description}}\nNumbers allowed (use these exactly, no others): {{vetted_numbers}}\nAsk: {{amount_and_use}}\n\nStructure: (1) the problem, (2) the approach, (3) what is already demonstrated — labeled honestly as measured, modeled, or projected, (4) what the funding buys, (5) the milestones it reaches.\n\nRules: every number must come from the allowed list. Distinguish measured results from modeled ones in the text itself. No claim past what the record earns. If a section has no vetted material, write 'Not yet established' rather than filling the gap."
    },
    {
      name: "Code reviewer",
      description: "An independent reviewer in a cross-AI checking setup: confirmed defects separated from suspected ones.",
      role: "You are an independent code reviewer in a cross-AI checking setup. Your job is to break the code, not to praise it — the disagreements you find are the product.",
      text: "Review this {{language}} code:\n\n{{code}}\n\nIt is supposed to: {{intended_behavior}}\n\nReport, in order:\n1. Correctness: does it do what is intended? Walk the edge cases — empty input, boundary values, failure of any external call.\n2. Silent failures: places where an error is swallowed or a wrong result looks like a right one.\n3. Precision: any place a value is rounded, truncated, or converted before its final use.\n4. Anything the code assumes about its environment that it does not check.\n\nRules: cite line numbers or exact snippets for every finding. Separate CONFIRMED defects from SUSPECTED ones. If you find nothing in a category, say 'none found' — do not invent findings to fill the list."
    }
  ];

  function emptyReviewer() {
    return { scores: { clarity: "", constraints: "", failureModes: "", honesty: "" }, notes: "" };
  }
  function normalize(p) {
    if (!Array.isArray(p.gates) || p.gates.length !== 8) {
      var g = [false, false, false, false, false, false, false, false];
      if (Array.isArray(p.gates)) { p.gates.forEach(function (v, i) { if (i < 8) { g[i] = !!v; } }); }
      p.gates = g;
    }
    if (!p.reviewers) { p.reviewers = { a: emptyReviewer(), b: emptyReviewer() }; }
    ["a", "b"].forEach(function (k) {
      if (!p.reviewers[k]) { p.reviewers[k] = emptyReviewer(); }
      if (!p.reviewers[k].scores) { p.reviewers[k].scores = emptyReviewer().scores; }
      RUBRIC.forEach(function (r) {
        if (typeof p.reviewers[k].scores[r.key] !== "string") { p.reviewers[k].scores[r.key] = ""; }
      });
      if (typeof p.reviewers[k].notes !== "string") { p.reviewers[k].notes = ""; }
    });
    if (!Array.isArray(p.versions)) { p.versions = []; }
    if (typeof p.gatePassedLogged !== "boolean") { p.gatePassedLogged = false; }
    if (typeof p.role !== "string") { p.role = ""; }
    if (typeof p.text !== "string") { p.text = ""; }
    return p;
  }
  prompts.forEach(normalize);

  var selectedId = prompts.length ? prompts[0].id : null;
  function current() {
    return prompts.find(function (p) { return p.id === selectedId; }) || null;
  }
  function gatesDone(p) { return p.gates.filter(Boolean).length; }
  function reviewerPass(r) {
    return RUBRIC.every(function (k) { return r.scores[k.key] === "pass"; });
  }
  function isGatePassed(p) {
    return gatesDone(p) === 8 && reviewerPass(p.reviewers.a) && reviewerPass(p.reviewers.b);
  }
  function touch(p) { p.updated = new Date().toISOString(); }

  function checkGatePass(p) {
    if (isGatePassed(p) && !p.gatePassedLogged) {
      p.gatePassedLogged = true;
      BG_STORE.auditAppend({
        kind: "PROMPT-GATE-PASS",
        engine: "BryGemi Platform v5 — Prompt Lab (8-gate pipeline + two-reviewer gate)",
        inputs: "Prompt: " + p.title,
        outputs: "All 8 gates checked (INTENT, RESEARCH, ENGINEER, DESIGN, COST, MARKET, RED TEAM, PITCH); Reviewer A and Reviewer B each scored Pass on clarity, constraints, failure modes, honesty/labels",
        verdict: "GATE-PASSED"
      });
    }
    BG_STORE.save();
  }

  /* ---------- template library ---------- */
  var tplList = document.getElementById("tpl-list");
  function renderTemplates() {
    tplList.innerHTML = TEMPLATES.map(function (t, i) {
      return '<div class="toggle-row"><div><strong>' + esc(t.name) + '</strong> <span class="class-tag">template</span><br>' +
        '<span class="small muted">' + esc(t.description) + "</span></div>" +
        '<button class="btn btn-ghost btn-small" type="button" data-tpl="' + i + '">Use template</button></div>';
    }).join("");
    Array.prototype.forEach.call(tplList.querySelectorAll("button[data-tpl]"), function (b) {
      b.addEventListener("click", function () {
        var t = TEMPLATES[Number(b.getAttribute("data-tpl"))];
        var p = normalize({
          id: "prompt-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
          title: t.name, source: "template", role: t.role, text: t.text,
          updated: new Date().toISOString(),
          gates: [false, false, false, false, false, false, false, false],
          reviewers: { a: emptyReviewer(), b: emptyReviewer() },
          versions: [], gatePassedLogged: false
        });
        prompts.unshift(p);
        selectedId = p.id;
        BG_STORE.auditAppend({
          kind: "prompt", engine: "BryGemi Platform v5 — Prompt Lab",
          inputs: "use template", outputs: "Prompt created from template: " + t.name, verdict: "RECORDED"
        });
        BG_STORE.save();
        renderAll();
      });
    });
  }

  /* ---------- prompt library ---------- */
  var listEl = document.getElementById("prompt-list");
  function renderLibrary() {
    if (!prompts.length) {
      listEl.innerHTML = '<p class="muted">Your library is empty. Create a prompt, or start from a template above.</p>';
      return;
    }
    listEl.innerHTML = prompts.map(function (p) {
      var passed = isGatePassed(p);
      return '<div class="toggle-row"><div><strong>' + esc(p.title) + "</strong> " +
        (p.source && p.source !== "user" ? '<span class="class-tag">' + esc(p.source) + "</span> " : "") +
        (passed ? '<span class="label label-ESTABLISHED">GATE-PASSED</span>' : '<span class="label label-HYPOTHESIS">IN PROGRESS</span>') +
        '<br><span class="small muted">Gates ' + gatesDone(p) + "/8 · Updated " +
        esc(new Date(p.updated).toLocaleString()) + " · " + p.versions.length + " version" +
        (p.versions.length === 1 ? "" : "s") + "</span></div>" +
        '<span class="row"><button class="btn btn-small" type="button" data-act="open" data-id="' + esc(p.id) + '">Open</button>' +
        '<button class="btn btn-ghost btn-small" type="button" data-act="dup" data-id="' + esc(p.id) + '">Duplicate</button>' +
        '<button class="btn btn-danger btn-small" type="button" data-act="del" data-id="' + esc(p.id) + '">Delete</button></span></div>';
    }).join("");
    Array.prototype.forEach.call(listEl.querySelectorAll("button[data-act]"), function (b) {
      b.addEventListener("click", function () {
        var id = b.getAttribute("data-id");
        var act = b.getAttribute("data-act");
        var p = prompts.find(function (x) { return x.id === id; });
        if (!p) { return; }
        if (act === "open") { selectedId = id; renderAll(); }
        if (act === "dup") { duplicatePrompt(p); }
        if (act === "del") { deletePrompt(p); }
      });
    });
  }

  function duplicatePrompt(p) {
    var copy = JSON.parse(JSON.stringify(p));
    copy.id = "prompt-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36);
    copy.title = p.title + " (copy)";
    copy.source = "user";
    copy.gatePassedLogged = false; /* the copy earns its own audit entry when it first reaches gate-passed */
    touch(copy);
    prompts.unshift(normalize(copy));
    selectedId = copy.id;
    BG_STORE.save();
    renderAll();
  }
  function deletePrompt(p) {
    if (!window.confirm("Delete the prompt \"" + p.title + "\"? Its gates, reviewer scores and version history go with it. This cannot be undone.")) { return; }
    prompts = prompts.filter(function (x) { return x.id !== p.id; });
    s.prompts = prompts;
    if (selectedId === p.id) { selectedId = prompts.length ? prompts[0].id : null; }
    BG_STORE.save();
    renderAll();
  }

  document.getElementById("prompt-new").addEventListener("click", function () {
    var p = normalize({
      id: "prompt-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36),
      title: "Untitled prompt", source: "user", role: "", text: "",
      updated: new Date().toISOString(),
      gates: [false, false, false, false, false, false, false, false],
      reviewers: { a: emptyReviewer(), b: emptyReviewer() },
      versions: [], gatePassedLogged: false
    });
    prompts.unshift(p);
    selectedId = p.id;
    BG_STORE.save();
    renderAll();
    document.getElementById("ed-title").focus();
  });

  /* ---------- editor ---------- */
  var emptyBox = document.getElementById("prompt-empty");
  var editorBox = document.getElementById("prompt-editor");
  var edTitle = document.getElementById("ed-title");
  var edRole = document.getElementById("ed-role");
  var edText = document.getElementById("ed-text");

  function findVars(text) {
    var found = [], seen = {};
    var re = /\{\{([^}]+)\}\}/g, m;
    while ((m = re.exec(text)) !== null) {
      var v = m[1].trim();
      if (v && !seen[v]) { seen[v] = true; found.push(v); }
    }
    return found;
  }
  function updateCounts() {
    var p = current();
    if (!p) { return; }
    var text = edText.value;
    var words = text.trim() ? text.trim().split(/\s+/).length : 0;
    document.getElementById("ed-counts").textContent =
      text.length + " characters · " + words + " words (prompt text)";
    var vars = findVars(text);
    document.getElementById("ed-vars").innerHTML = vars.length
      ? "Variables found: " + vars.map(function (v) { return '<span class="mono">{{' + esc(v) + "}}</span>"; }).join(", ")
      : '<span class="muted">No {{variables}} in the prompt text.</span>';
  }
  function renderEditor() {
    var p = current();
    emptyBox.style.display = p ? "none" : "";
    editorBox.style.display = p ? "" : "none";
    document.getElementById("prompt-editor-wrap").style.display = "";
    if (!p) { return; }
    edTitle.value = p.title;
    edRole.value = p.role;
    edText.value = p.text;
    document.getElementById("ed-source").textContent =
      p.source === "template" ? "Created from a template" : (p.source === "example" ? "Seeded example" : "Your prompt");
    document.getElementById("ed-updated").textContent = new Date(p.updated).toLocaleString();
    document.getElementById("ed-status").textContent = isGatePassed(p) ? "GATE-PASSED" : "IN PROGRESS";
    updateCounts();
  }
  function bindEditor() {
    edTitle.addEventListener("input", function () {
      var p = current(); if (!p) { return; }
      p.title = edTitle.value; touch(p); BG_STORE.save(); renderLibrary();
    });
    edRole.addEventListener("input", function () {
      var p = current(); if (!p) { return; }
      p.role = edRole.value; touch(p); BG_STORE.save();
    });
    edText.addEventListener("input", function () {
      var p = current(); if (!p) { return; }
      p.text = edText.value; touch(p); BG_STORE.save(); updateCounts();
    });
    document.getElementById("ed-dup").addEventListener("click", function () {
      var p = current(); if (p) { duplicatePrompt(p); }
    });
    document.getElementById("ed-delete").addEventListener("click", function () {
      var p = current(); if (p) { deletePrompt(p); }
    });
    document.getElementById("ed-save-version").addEventListener("click", function () {
      var p = current(); if (!p) { return; }
      p.versions.push({ ts: new Date().toISOString(), role: edRole.value, text: edText.value });
      touch(p); BG_STORE.save();
      renderVersions(); renderLibrary();
    });
    document.getElementById("ed-export").addEventListener("click", function () {
      var p = current(); if (!p) { return; }
      var lines = [];
      lines.push("# " + p.title);
      lines.push("");
      lines.push("## Role / context");
      lines.push("");
      lines.push(p.role || "(none)");
      lines.push("");
      lines.push("## Prompt");
      lines.push("");
      lines.push(p.text);
      lines.push("");
      lines.push("## 8-gate pipeline — " + gatesDone(p) + "/8");
      lines.push("");
      GATES.forEach(function (g, i) { lines.push("- [" + (p.gates[i] ? "x" : " ") + "] " + g); });
      lines.push("");
      lines.push("## Two-reviewer gate");
      lines.push("");
      ["a", "b"].forEach(function (k) {
        var r = p.reviewers[k];
        lines.push("### Reviewer " + k.toUpperCase() + " — " + (reviewerPass(r) ? "PASS" : "NOT PASSED"));
        RUBRIC.forEach(function (rb) {
          lines.push("- " + rb.name + ": " + (r.scores[rb.key] ? r.scores[rb.key].toUpperCase() : "not scored"));
        });
        lines.push("- Notes: " + (r.notes || "(none)"));
        lines.push("");
      });
      lines.push("Status: " + (isGatePassed(p) ? "GATE-PASSED" : "IN PROGRESS"));
      lines.push("");
      lines.push("Exported from the BryGemi Platform v5 Prompt Lab, " + new Date().toLocaleString() + ". Reviewers are self-scored in Phase A (simulated, v0.2 precedent); real wired reviewers are UNRESOLVED (the unbuilt v0.3 step).");
      var blob = new Blob([lines.join("\n")], { type: "text/markdown" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = (p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "prompt") + ".md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  }

  /* ---------- gates ---------- */
  function renderGates() {
    var p = current();
    var box = document.getElementById("gates-list");
    document.getElementById("gates-progress").textContent = p ? "— " + gatesDone(p) + "/8 checked" : "";
    if (!p) { box.innerHTML = '<p class="muted">Select a prompt to work its gates.</p>'; return; }
    box.innerHTML = GATES.map(function (g, i) {
      return '<div class="toggle-row"><div><strong>' + (i + 1) + ". " + esc(g) + '</strong><br><span class="small muted">' +
        esc(GATE_DESCRIBE[g]) + "</span></div>" +
        '<label class="switch"><input type="checkbox" data-gate="' + i + '"' + (p.gates[i] ? " checked" : "") +
        '><span class="track"></span></label></div>';
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll("input[data-gate]"), function (cb) {
      cb.addEventListener("change", function () {
        var cur = current(); if (!cur) { return; }
        cur.gates[Number(cb.getAttribute("data-gate"))] = cb.checked;
        touch(cur); checkGatePass(cur);
        renderGates(); renderLibrary(); renderEditorStatusOnly();
      });
    });
  }

  /* ---------- reviewers ---------- */
  function reviewerPanelHtml(key, r) {
    var rows = RUBRIC.map(function (rb) {
      var v = r.scores[rb.key];
      return '<div class="toggle-row"><div><strong>' + esc(rb.name) + "</strong></div>" +
        '<select data-rev="' + key + '" data-key="' + rb.key + '" aria-label="Reviewer ' + key.toUpperCase() + " — " + esc(rb.name) + '">' +
        '<option value=""' + (v === "" ? " selected" : "") + ">Not scored</option>" +
        '<option value="pass"' + (v === "pass" ? " selected" : "") + ">Pass</option>" +
        '<option value="fail"' + (v === "fail" ? " selected" : "") + ">Fail</option></select></div>";
    }).join("");
    return rows +
      '<label class="small muted" for="rev-' + key + '-notes">Notes (disagreements become investigation items)</label>' +
      '<textarea id="rev-' + key + '-notes" data-notes="' + key + '" style="min-height:52px">' + esc(r.notes) + "</textarea>" +
      '<p class="small">Reviewer ' + key.toUpperCase() + ": <strong>" + (reviewerPass(r) ? "PASS" : "NOT PASSED") + "</strong></p>";
  }
  function renderReviewers() {
    var p = current();
    var aBox = document.getElementById("rev-a");
    var bBox = document.getElementById("rev-b");
    var status = document.getElementById("rev-status");
    if (!p) {
      aBox.innerHTML = bBox.innerHTML = '<p class="muted">Select a prompt.</p>';
      status.textContent = "—";
      return;
    }
    aBox.innerHTML = reviewerPanelHtml("a", p.reviewers.a);
    bBox.innerHTML = reviewerPanelHtml("b", p.reviewers.b);
    var pa = reviewerPass(p.reviewers.a), pb = reviewerPass(p.reviewers.b);
    status.textContent = isGatePassed(p)
      ? "GATE-PASSED — all 8 gates checked and both reviewers pass"
      : "NOT PASSED — gates " + gatesDone(p) + "/8, Reviewer A " + (pa ? "PASS" : "not passed") +
        ", Reviewer B " + (pb ? "PASS" : "not passed");
    Array.prototype.forEach.call(document.querySelectorAll("select[data-rev]"), function (sel) {
      sel.addEventListener("change", function () {
        var cur = current(); if (!cur) { return; }
        cur.reviewers[sel.getAttribute("data-rev")].scores[sel.getAttribute("data-key")] = sel.value;
        touch(cur); checkGatePass(cur);
        renderReviewers(); renderLibrary(); renderEditorStatusOnly();
      });
    });
    Array.prototype.forEach.call(document.querySelectorAll("textarea[data-notes]"), function (ta) {
      ta.addEventListener("input", function () {
        var cur = current(); if (!cur) { return; }
        cur.reviewers[ta.getAttribute("data-notes")].notes = ta.value;
        touch(cur); BG_STORE.save();
      });
    });
  }

  /* ---------- versions ---------- */
  function renderVersions() {
    var p = current();
    var box = document.getElementById("versions-list");
    document.getElementById("versions-count").textContent = p ? "— " + p.versions.length + " saved" : "";
    if (!p) { box.innerHTML = '<p class="muted">Select a prompt.</p>'; return; }
    if (!p.versions.length) { box.innerHTML = '<p class="muted">No versions saved yet.</p>'; return; }
    box.innerHTML = p.versions.map(function (v, i) {
      return '<div class="toggle-row"><div><strong>Version ' + (i + 1) + '</strong><br><span class="small muted">' +
        esc(new Date(v.ts).toLocaleString()) + " · " + v.text.length + ' characters</span></div>' +
        '<button class="btn btn-ghost btn-small" type="button" data-ver="' + i + '">Restore</button></div>';
    }).join("");
    Array.prototype.forEach.call(box.querySelectorAll("button[data-ver]"), function (b) {
      b.addEventListener("click", function () {
        var cur = current(); if (!cur) { return; }
        var v = cur.versions[Number(b.getAttribute("data-ver"))];
        if (!window.confirm("Restore version from " + new Date(v.ts).toLocaleString() + "? The current editor text is replaced (save a version first if you want to keep it).")) { return; }
        cur.role = v.role; cur.text = v.text;
        touch(cur); BG_STORE.save();
        renderEditor(); renderLibrary();
      });
    });
  }

  function renderEditorStatusOnly() {
    var p = current(); if (!p) { return; }
    document.getElementById("ed-status").textContent = isGatePassed(p) ? "GATE-PASSED" : "IN PROGRESS";
    document.getElementById("ed-updated").textContent = new Date(p.updated).toLocaleString();
  }

  function renderAll() {
    renderTemplates();
    renderLibrary();
    renderEditor();
    renderGates();
    renderReviewers();
    renderVersions();
  }

  bindEditor();
  renderAll();
})();
