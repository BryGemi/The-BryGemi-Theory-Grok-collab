/* BryGemi Platform v5 — Lab (js/modules/lab.js)
 * The Lab door. Run types are first-class: single run, fork-both-ways,
 * null test, control re-run with byte comparison — all executed for real by
 * js/chain.js (the BATL chain verification). Every run writes an audit entry
 * and a feed card. Criteria are declared in the page BEFORE the run buttons
 * and are never moved after results are seen.
 * Explorer mode: plain-language summary + one-sentence label explanations.
 * Lab mode: full-precision tables and provenance.
 */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;
  var mode = s.settings.mode || "lab";
  var out = document.getElementById("lab-output");
  var explainBox = document.getElementById("lab-explain");

  if (mode === "explorer") {
    explainBox.innerHTML =
      "<p><strong>Explorer mode.</strong> Same core, same audit log — plainer words. " +
      "The labels, in one sentence each:</p><ul class='tight'>" +
      BG_STORE.LABELS.slice(0, 3).map(function (l) {
        return "<li>" + BG_APP.labelHtml(l) + " " + esc(BG_STORE.LABEL_EXPLAIN[l]) + "</li>";
      }).join("") + "</ul>";
  } else {
    explainBox.innerHTML =
      "<p class='muted'><strong>Lab mode.</strong> Full precision, full provenance. " +
      "Values print with String(x) — the shortest representation that round-trips the exact double. " +
      "Intermediates are never rounded.</p>";
  }

  function fmt(x) { return String(x); }

  function checksTable(checks) {
    var rows = checks.map(function (c) {
      return "<tr><td>" + esc(c.name) + "</td><td class='mono'>" + fmt(c.computed) +
        "</td><td class='mono'>" + fmt(c.canon) + "</td><td class='mono'>" + fmt(c.deviation) +
        "</td><td class='verdict " + (c.pass ? "verdict-PASS" : "verdict-FAIL") + "'>" +
        (c.pass ? "PASS" : "FAIL") + "</td></tr>";
    }).join("");
    return "<table class='data'><tr><th>Value</th><th>Computed</th><th>Canon</th><th>|Deviation|</th><th></th></tr>" + rows + "</table>";
  }

  function chainTable(r, title) {
    var rows = [
      ["phi (rad)", r.phiRad], ["cos phi", r.cosPhi], ["sin phi", r.sinPhi],
      ["|b| = 3/sqrt(2)", r.bAbs], ["alpha = -|b| cos phi", r.alpha],
      ["beta = -|b| sin phi", r.beta], ["z", String(r.z.re) + " + " + String(r.z.im) + "i"],
      ["|1 + z^2|", r.modOnePlusZ2], ["Gamma = 3|1 + z^2|", r.gamma]
    ].map(function (kv) {
      return "<tr><td>" + esc(kv[0]) + "</td><td class='mono'>" + fmt(kv[1]) + "</td></tr>";
    }).join("");
    return "<h3>" + esc(title) + "</h3><table class='data'>" + rows + "</table>";
  }

  function finish(kindLabel, verdict, html, auditOutputs) {
    var entry = BG_STORE.auditAppend({
      kind: "lab-run",
      engine: "BATL chain engine — BryGemi Platform v6 in-browser (js/chain.js)",
      inputs: "phi = 12.7328 deg; |b| = 3/sqrt(2); run type: " + kindLabel,
      outputs: auditOutputs,
      verdict: verdict
    });
    var st = BG_STORE.get();
    st.feed.push({
      id: "feed-run-" + entry.id, ts: entry.ts, projectId: "batl-quantum-program",
      label: "ESTABLISHED", title: "Lab run — BATL chain " + kindLabel + ": " + verdict,
      body: auditOutputs,
      auditRef: "In-platform audit entry " + entry.id + " · " + new Date(entry.ts).toLocaleString()
    });
    BG_STORE.save();
    out.innerHTML = html +
      "<p class='small muted'>Audit entry written: <span class='mono'>" + esc(entry.id) +
      "</span> — see the Audit Log. A card for this run was added to the Feed.</p>";
  }

  function plainSummary(verdict, extra) {
    if (mode !== "explorer") { return ""; }
    return "<p><strong>In plain words:</strong> " + esc(extra) + " Verdict: <span class='verdict verdict-" +
      verdict + "'>" + verdict + "</span>.</p>";
  }

  function runSingle() {
    var v = BATL_CHAIN.runVerification();
    var html = "<h2>Single run — BATL chain verification " +
      "<span class='verdict verdict-" + v.verdict + "'>" + v.verdict + "</span></h2>" +
      plainSummary(v.verdict, "We rebuilt the chain from phi = 12.7328 degrees and compared every value with the canon constants Bryan settled on 2026-11-17.") +
      chainTable(v.result, "Computed chain — |z| = 1/sqrt(2), the canon default branch") +
      "<h3>Against canon</h3>" + checksTable(v.checks) +
      "<p class='small muted'>" + esc(v.criterion) + "</p>" +
      "<p class='small muted'>Note, in the open: beta prints as " + fmt(v.result.beta) +
      " here and the canon constant is -0.46754882671176395 — the two printings differ by one machine step " +
      "(5.551115123125783e-17 = 2^-54). Both are kept, per Bryan's machine-limit ruling; the deviation is inside the declared tolerance.</p>";
    finish("verification (single run)", v.verdict, html,
      "alpha = " + fmt(v.result.alpha) + "; beta = " + fmt(v.result.beta) +
      "; Gamma = " + fmt(v.result.gamma) + "; max deviation " +
      fmt(Math.max.apply(null, v.checks.map(function (c) { return c.deviation; }))));
  }
  document.getElementById("run-single").addEventListener("click", runSingle);
  /* Bryan asked to see a PASS on the platform (2026-11-18): the verification
   * runs once, for real, when the Lab opens — the same computation, audit
   * entry and feed card as pressing the button. */
  runSingle();

  document.getElementById("run-fork").addEventListener("click", function () {
    var f = BATL_CHAIN.runFork();
    var html = "<h2>Fork-both-ways — both |z| branches " +
      "<span class='verdict verdict-" + f.verdict + "'>" + f.verdict + "</span></h2>" +
      plainSummary(f.verdict, "The chain has two recorded branches for |z|. We ran both, the way Bryan's rule requires — never one silently.") +
      f.branches.map(function (b) {
        return chainTable(b.result, b.label) +
          "<p class='small'>Gamma against its own branch's canon constant: deviation <span class='mono'>" +
          fmt(b.gammaDeviation) + "</span> — <span class='verdict " + (b.pass ? "verdict-PASS" : "verdict-FAIL") +
          "'>" + (b.pass ? "PASS" : "FAIL") + "</span></p>";
      }).join("") +
      "<p class='small muted'>" + esc(f.criterion) + " The default branch is 1/sqrt(2); the 0.7 branch is the engineering-margin variant. State the branch whenever Gamma is used; never mix silently.</p>";
    finish("fork-both-ways", f.verdict, html,
      f.branches.map(function (b) { return b.label + ": Gamma = " + fmt(b.result.gamma); }).join("; "));
  });

  document.getElementById("run-null").addEventListener("click", function () {
    var n = BATL_CHAIN.runNull();
    var html = "<h2>Null test — the rounded-intermediate artifact " +
      "<span class='verdict verdict-" + n.verdict + "'>" + n.verdict + "</span></h2>" +
      plainSummary(n.verdict, "We fed the test a deliberately wrong input — phi pre-rounded to 12.73 degrees, the old mistake — and checked that the test catches it instead of passing it.") +
      chainTable(n.result, "Computed chain at phi = 12.73 degrees (null input)") +
      "<p>Beta at 12.73 degrees: <span class='mono'>" + fmt(n.result.beta) + "</span><br>" +
      "Deviation from canon beta: <span class='mono'>" + fmt(n.betaDeviationFromCanon) + "</span> — far outside tolerance, so the artifact is detected.<br>" +
      "Deviation from the recorded 12.73-degree evaluation (-0.46744770821555616): <span class='mono'>" +
      fmt(n.betaDeviationFromNullExpectation) + "</span>.</p>" +
      "<p class='small muted'>" + esc(n.criterion) + "</p>";
    finish("null test", n.verdict, html,
      "beta at phi = 12.73 deg = " + fmt(n.result.beta) +
      "; deviation from canon beta = " + fmt(n.betaDeviationFromCanon));
  });

  document.getElementById("run-control").addEventListener("click", function () {
    var c = BATL_CHAIN.runControl();
    var html = "<h2>Control re-run — byte comparison " +
      "<span class='verdict verdict-" + c.verdict + "'>" + c.verdict + "</span></h2>" +
      plainSummary(c.verdict, "We ran the exact same computation twice and compared the two printouts character for character. A control that cannot repeat itself proves nothing.") +
      "<p>Byte-identical serializations: <strong>" + (c.byteIdentical ? "yes" : "no") + "</strong></p>" +
      "<details><summary>First serialization</summary><div class='kv'>" + esc(c.first) + "</div></details>" +
      "<details><summary>Second serialization</summary><div class='kv'>" + esc(c.second) + "</div></details>" +
      "<p class='small muted'>" + esc(c.criterion) + "</p>";
    finish("control re-run", c.verdict, html,
      "Two identical computations serialized byte-identically: " + (c.byteIdentical ? "yes" : "no"));
  });
})();
