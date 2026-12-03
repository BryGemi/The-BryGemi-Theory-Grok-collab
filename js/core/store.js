/* BryGemi Platform v5 — core store (js/core/store.js)
 * All user state lives in browser localStorage under one key. There is no
 * account server in Phase A; the Settings page says so plainly.
 * Seed content is real record at summary level, every item labeled.
 * Content classes: PUBLIC / LAB / PRIVATE-PATENT. No PRIVATE-PATENT content
 * is seeded anywhere in this package, and export refuses to include any
 * project classed PRIVATE-PATENT in a PUBLIC export.
 */
(function (global) {
  "use strict";

  var KEY = "brygemi-v5-state-v1";

  var LABELS = ["ESTABLISHED", "HYPOTHESIS", "UNRESOLVED", "MODELED", "PROJECTION", "DEMO", "MEASURED", "MISS"];
  var LABEL_EXPLAIN = {
    ESTABLISHED: "Checked and holds up.",
    HYPOTHESIS: "An idea we are testing.",
    UNRESOLVED: "Nobody knows yet — maybe you will.",
    MODELED: "Produced by a model or simulation, not a measurement.",
    PROJECTION: "The author's stated target, presented as a projection.",
    DEMO: "Simulated content shown so the interface is real; not live data.",
    MEASURED: "Measured on real hardware or in the world — not simulated.",
    MISS: "A test with criteria declared in advance that did not meet them. Reported as a miss; the criteria were not moved."
  };

  function seedProjects() {
    return [
      {
        id: "batl-quantum-program", name: "BATL Quantum Program", contentClass: "LAB",
        summary: "The BATL sim program and the first run on real IBM Quantum hardware.",
        premises: [
          { text: "First measured concurrence on IBM hardware (2026-11-17): 0.8700964923995353", label: "ESTABLISHED" },
          { text: "Canon chain verified at full precision: alpha = -2.0691539562440617, beta = -0.46754882671176395, Gamma = 4.401771504583332 (1/sqrt(2) branch)", label: "ESTABLISHED" },
          { text: "A CZ-tied frame error explains the separable-control coherence floor", label: "HYPOTHESIS" },
          { text: "The population leak in the control block is explained by duration-aware relaxation", label: "HYPOTHESIS" },
          { text: "Corridor S1/S2/r mapping to a photon term", label: "UNRESOLVED" },
          { text: "Why one device shows two effective readout strengths across circuits", label: "UNRESOLVED" }
        ],
        files: [
          { name: "Hardware run record — 2026-11-17 (12 sub-jobs, 471,040 executions, all Completed)", label: "ESTABLISHED" },
          { name: "Device-behavior report filed with IBM — case CS4593462 (2026-11-18)", label: "ESTABLISHED" }
        ]
      },
      {
        id: "kig", name: "KIG — Kinetic Inertial Generator", contentClass: "LAB",
        summary: "Bryan's first project; the origin of all BATL work. Programmable inertia, honestly bounded.",
        premises: [
          { text: "Rotor dynamics simulation: PASS", label: "ESTABLISHED" },
          { text: "Vibration harmonizer reached 82.5% against a 90% target — a MISS, reported as a miss", label: "ESTABLISHED" },
          { text: "The original inertial stability equation survives in recoverable form", label: "UNRESOLVED" },
          { text: "The stability equation is custom-built per configuration from that version's governing physics", label: "ESTABLISHED" }
        ],
        files: [
          { name: "KIG canon and design v0.1 (14 sections)", label: "ESTABLISHED" }
        ]
      },
      {
        id: "triple-threat", name: "Triple-Threat Hybrid Energy System", contentClass: "LAB",
        summary: "Flywheel triad hybrid power system; terrestrial design package complete 2026-10-26.",
        premises: [
          { text: "Round-trip efficiency baseline 85.5% from the loss audit; fixes estimated to about 90%, to be confirmed by testing", label: "MODELED" },
          { text: "Converter stage measured at 95%; magnet segmentation cuts eddy loss 81%", label: "ESTABLISHED" },
          { text: "Coupled-flywheel simulation holds 3 MW for just under 22 minutes, then coasts from 80% to 50% speed in 5.83 days", label: "MODELED" },
          { text: "The battery leg of the triad is space-worthy", label: "UNRESOLVED" }
        ],
        files: [
          { name: "Design package — 2026-10-26", label: "ESTABLISHED" },
          { name: "Unearthodox Exploration Co-Lab 2027 submission (2026-11-16): 'Brygemi flywheel triad power system'", label: "ESTABLISHED" }
        ]
      },
      {
        id: "flowing-cell", name: "Flowing Iodine–Phosphorus Cell", contentClass: "LAB",
        summary: "Circulating electrolyte cell: at the pump point, test, separate, recharge the spent part, remix. Intended for deep space, where its elements must not be lost.",
        premises: [
          { text: "Pump-point test-and-separate is a mechanical answer to the known polyiodide-crossover failure of zinc-iodine flow batteries", label: "HYPOTHESIS" },
          { text: "Charging is by light onto a photoelectrode in the loop; a laser burst buys speed, not extra energy", label: "HYPOTHESIS" },
          { text: "100 Wh-class bench demonstrator plan: about 3.15 L electrolyte, parts estimated at $1,982", label: "MODELED" },
          { text: "Phosphorus-side photocharging has a published demonstration", label: "UNRESOLVED" },
          { text: "Separation completeness at the pump point", label: "UNRESOLVED" }
        ],
        files: [
          { name: "Preliminary plan sheet — 2026-11-17 (concept level, not tested, not filed)", label: "HYPOTHESIS" }
        ]
      },
      {
        id: "euclid-inspector", name: "Euclid — Artifact InSPECtor", contentClass: "PUBLIC",
        summary: "Bryan volunteers as BryGemi flagging artifacts in Euclid spectra on the NASA/Zooniverse project.",
        premises: [
          { text: "Bryan classifies Euclid spectra artifacts as a volunteer; classifications are his eyes alone", label: "ESTABLISHED" },
          { text: "The artifact-flagging skill transfers to geothermal fault mapping (DOE GEMS Prize fit)", label: "HYPOTHESIS" }
        ],
        files: [
          { name: "BATL note posted to the project Talk board — 2026-10-21", label: "ESTABLISHED" }
        ]
      },
      {
        id: "alpha-295", name: "Alpha 295 — Card Game", contentClass: "PUBLIC",
        summary: "The BryGemi trading card game and its card-table backtester. See the Game section for what is playable and what is still design.",
        premises: [
          { text: "Backtester audit (2026-11-03): no lookahead, no train/test leakage found", label: "ESTABLISHED" },
          { text: "Dealer rule judged both backtest runs: every hand FOLD", label: "MODELED" },
          { text: "A digital playable version of the card game exists", label: "UNRESOLVED" }
        ],
        files: [
          { name: "Card-table backtester — audit and run results, 2026-11-03", label: "ESTABLISHED" },
          { name: "Ultra-rare deck sheet (printed card names only)", label: "ESTABLISHED" }
        ]
      }
    ];
  }

  function seedSkills() {
    return [
      { id: "batl-stack", name: "BATL Stack", on: true, source: "platform",
        description: "Bryan's research method: premise labeling (Frame Layer), True Rite full-precision hygiene, the refine loop, cross-AI checking, audit-logged runs.",
        instructions: "Label every premise ESTABLISHED / HYPOTHESIS / UNRESOLVED before computing. Never round intermediates. Declare criteria before a run and never move them after. Log every run." },
      { id: "checker", name: "Cross-AI Checker", on: true, source: "platform",
        description: "Verify another AI's output against held data before anything is adopted; disagreements are logged where they are placed, then fixed or credited.",
        instructions: "Recompute numbers independently. Compare digit-for-digit. Report agreements and differences separately." },
      { id: "secretary-desk", name: "Secretary Desk", on: true, source: "platform",
        description: "Everything received gets hashed, identified, checked against holdings, and filed — the archive discipline behind the corpus.",
        instructions: "Hash on intake (MD5 + SHA-256), dedupe, file, digest, ledger. Nothing is quietly dropped; non-computable items go on an open list." },
      { id: "documents", name: "Documents", on: true, source: "platform",
        description: "Read, write and revise documents, PDFs, spreadsheets and presentations, with findings tied to the source.",
        instructions: "Keep an editable source for later changes; tie every finding to its source page or cell." },
      { id: "email-management", name: "Email Management", on: true, source: "platform",
        description: "Find, triage, draft and send email from the right mailbox, keeping the thread, the recipients and the user's approval exact.",
        instructions: "Drafts are written; nothing sends without per-message approval of the exact wording." }
    ];
  }

  function seedFeed() {
    return [
      { id: "feed-kig-hardware-run", ts: "2026-11-25T22:10:48Z", projectId: "kig", label: "MEASURED",
        title: "KIG harmonizer law run on real IBM hardware — tracking criterion MISS, the law beat its null on-device",
        body: "The harmonizer cancellation law was measured on ibm_kingston (job dc3lpsthdvas73bo53eg, 8,192 shots x 6 pubs, 15 s of allowance). Criteria declared before the run and not moved: K1 tracking FAILED 3 of 6 (device P(000) floor ~0.009-0.023 against exact values as low as 0.00018145125732731254). K2 PASS, K3 PASS — amplitude-matched pairing beat random pairing on the device itself: 80.0321% and 82.1144% measured, against 70.8036% and 71.6817% for random. K4 PASS (15 s of the 60 s cap). The study medians from simulation stay labeled MODELED — this run neither confirms nor refutes them. 436 IBM seconds remain.",
        auditRef: "KIG hardware run report, 2026-11-25; criteria in the run DESIGN.md, declared pre-run." },
      { id: "feed-prediction-test", ts: "2026-11-25T09:00:00Z", projectId: "batl-quantum-program", label: "MISS",
        title: "Unfitted BATL prediction test — verdict MISS",
        body: "The locked prediction, ratio 1.3692460740355992, was tested against real data with criteria C1-C5 declared before execution. Kepler KIC 6116048 legs miss at 3.915412118057159 sigma and 2.79349031725329 sigma (0% systematic); the TESS beta Hydri leg misses at 4.788317278837997 sigma. The home-domain check also failed its declared exactness bar: stored value deviates from analytic by 1.5638601524869955e-12, so the home domain now reads CONSISTENT at integration tolerance, not exact. The prediction stays on record unadjusted. Per the locks, the misses falsify the number's universality — not the framework's home domain.",
        auditRef: "Unfitted prediction test run report, 2026-11-25; IBM time spent: 0 s." },
      { id: "feed-awesome-foundation", ts: "2026-11-20T23:16:00Z", projectId: "triple-threat", label: "ESTABLISHED",
        title: "Awesome Foundation $1,000 microgrant — submitted",
        body: "Submitted 2026-11-20, Conservation & Climate chapter, with the pitch as approved. The site's success page confirmed receipt; the chapter issues no reference number. The pitch: a flywheel-buffered solar microgrid pilot, with the $1,000 covering loss-audit instrumentation and the provisional patent filing fee.",
        auditRef: "Submission 2026-11-20 17:16 CST; confirmation on file." },
      { id: "feed-platform-qsim", ts: "2026-11-19T17:10:00Z", projectId: "batl-quantum-program", label: "MODELED",
        title: "Platform Q sim — PASS on all three runs, zero IBM seconds spent",
        body: "Local Qiskit Aer run of the held program, code byte-identical to the folder it came from. Q2 canon VQE energy -4.499999999999108 against the -4.5 target — deviation 8.917311333789257e-13, inside the 1e-6 bar: PASS. Q3 reproduced the held 2026-11-17 run exactly: PASS. The fork branch (0.7) also passed, and the fork-minus-canon energy difference reproduced the documented fork distance.",
        auditRef: "Platform Q sim run report, 2026-11-19; IBM time spent: 0 s." },
      { id: "feed-ibm-report", ts: "2026-11-18T08:34:48Z", projectId: "batl-quantum-program", label: "ESTABLISHED",
        title: "Device-behavior report filed with IBM — case CS4593462",
        body: "The report on the first hardware run (readout asymmetry, the unexplained remainder after mitigation, the separable-control coherence floor) was submitted to IBM on 2026-11-18. The remaining 451 IBM seconds are on hold until IBM responds.",
        auditRef: "Case CS4593462, created 2026-11-18 02:34:48 CST, status New at filing." },
      { id: "feed-usage-check", ts: "2026-11-18T17:09:29Z", projectId: "batl-quantum-program", label: "ESTABLISHED",
        title: "IBM allowance check: the 451 seconds survived the window boundary",
        body: "Live usage read: consumed still 149 s (2.461608 RU), remaining still 451 s (7.538392 RU), limit not reached. The window is a trailing 28-day window ending at the moment of the read — there is no hard reset, and the hold costs nothing. Gap G11 closed with these numbers.",
        auditRef: "service.usage() read 2026-11-18 ~11:09 CST; readout saved with the hardware run record." },
      { id: "feed-hardware-run", ts: "2026-11-18T05:54:00Z", projectId: "batl-quantum-program", label: "ESTABLISHED",
        title: "First hardware run complete — first measured concurrence 0.8700964923995353",
        body: "12 sub-jobs, 471,040 executions, all Completed, on ibm_kingston and ibm_fez. Criteria were declared before the run and were not moved after: EH1 criterion 3 FAIL, Q5 gap FAIL, joint 5x separation FAIL (factor 4.296), T8 gap PASS.",
        auditRef: "Hardware run 2026-11-17, 149 s of the 600 s allowance consumed." },
      { id: "feed-canon-amendments", ts: "2026-11-18T05:06:00Z", projectId: "batl-quantum-program", label: "ESTABLISHED",
        title: "Canon amendments closed by Bryan's decision",
        body: "Beta is amended to -0.46754882671176395 at phi = 12.7328 degrees (the former -0.4674 is superseded — a rounded-intermediate artifact, kept as provenance). The |z| default branch is set to 1/sqrt(2), Gamma = 4.401771504583332; the 0.7 branch is retained as the engineering-margin variant.",
        auditRef: "Canon amendments record, 2026-11-17 23:06 CST." },
      { id: "feed-unearthodox", ts: "2026-11-17T00:10:00Z", projectId: "triple-threat", label: "ESTABLISHED",
        title: "Unearthodox Exploration Co-Lab 2027 — submitted",
        body: "Application title as submitted: 'Brygemi flywheel triad power system.' CHF 10,000 plus a 10-month incubation, March–December 2027. Shortlisting runs Nov 17 – Dec 11, 2026.",
        auditRef: "YouNoodle confirmation 2026-11-16 ~18:10 CST." },
      { id: "feed-breakthrough", ts: "2026-11-03T03:09:00Z", projectId: "triple-threat", label: "ESTABLISHED",
        title: "Breakthrough Energy Fellows Cohort 7 — submitted",
        body: "Application #0057079450, submitted 2026-11-02. Demonstrator: subscale 5 kW flywheel. Hybrid TRL 2, analytical proof of concept.",
        auditRef: "Submission confirmation on file, 2026-11-02 21:09 CST." },
      { id: "feed-backtester", ts: "2026-11-03T12:00:00Z", projectId: "alpha-295", label: "MODELED",
        title: "Card-table backtester audited and run — every hand FOLD",
        body: "Line-by-line audit found no lookahead and no leakage. On real BTC-USD data, Breakout was the only hand positive out-of-sample (+8.3%, Sharpe 0.33) and still failed the dealer's 0.5 Sharpe bar. The tool is honest; the strategies, on this asset and window, are not.",
        auditRef: "Backtester audit and run results, 2026-11-03." }
    ];
  }

  function seedAudit() {
    return [
      { id: "audit-seed-1", ts: "2026-11-03T12:00:00Z", kind: "verification", engine: "BATL chain verification (independent recomputation)",
        inputs: "phi = 12.7328 deg; |b| = 3/sqrt(2); both |z| branches",
        outputs: "alpha = -2.0691539562440617; beta = -0.46754882671176395; Gamma = 4.401771504583332 (1/sqrt(2) branch); Gamma = 4.373097361252157 (0.7 branch)",
        verdict: "PASS — forward chain confirmed; beta fork resolved as a rounded-intermediate artifact" },
      { id: "audit-seed-2", ts: "2026-11-18T05:54:00Z", kind: "hardware-run", engine: "IBM Quantum — SamplerV2, ibm_kingston / ibm_fez (Heron r2)",
        inputs: "Six testbed packages A–F, 12 sub-jobs, transpilation optimization level 0, dynamical decoupling on",
        outputs: "471,040 executions, all Completed; first measured concurrence 0.8700964923995353; 149 s consumed of 600 s",
        verdict: "MIXED — criteria predeclared and unmoved: EH1 crit 3 FAIL, Q5 gap FAIL, separation FAIL, T8 PASS" },
      { id: "audit-seed-3", ts: "2026-11-18T08:34:48Z", kind: "filing", engine: "IBM Cloud Support Center",
        inputs: "Device-behavior report (rev2, as approved) with 12 job IDs named in the text",
        outputs: "Case CS4593462 created, status New; report attached in full",
        verdict: "FILED — execution hold stands on the remaining 451 s until IBM responds" },
      { id: "audit-seed-4", ts: "2026-11-25T09:00:00Z", kind: "prediction-test", engine: "BATL unfitted prediction test (checker pass)",
        inputs: "Locked predicted ratio 1.3692460740355992; Kepler KIC 6116048 and TESS beta Hydri data; criteria C1-C5 declared before execution",
        outputs: "Kepler legs 3.915412118057159 sigma and 2.79349031725329 sigma off; TESS leg 4.788317278837997 sigma off; home-domain deviation 1.5638601524869955e-12",
        verdict: "MISS — prediction unadjusted on record; universality falsified, home domain stands as CONSISTENT at integration tolerance" },
      { id: "audit-seed-5", ts: "2026-11-25T22:10:48Z", kind: "hardware-run", engine: "IBM Quantum — SamplerV2, ibm_kingston (job dc3lpsthdvas73bo53eg)",
        inputs: "KIG harmonizer cancellation law as phasor-overlap circuits; BEFORE / SORTED / RANDOM conditions; 8,192 shots x 6 pubs; criteria K1-K4 declared pre-run",
        outputs: "SORTED measured 80.0321% / 82.1144% vs RANDOM 70.8036% / 71.6817%; 15 s consumed, 436 s remain",
        verdict: "MISS on K1 tracking (3 of 6); K2, K3, K4 PASS — criteria unmoved" }
    ];
  }

  function emptyReviewer() {
    return { scores: { clarity: "", constraints: "", failureModes: "", honesty: "" }, notes: "" };
  }

  function seedPrompts() {
    /* One example prompt, built from the Prompt Lab's Frame Layer template
     * and labeled as an example. Saved states from Phase A have no prompts
     * key at all; every read of state.prompts must tolerate that (treat as
     * an empty library). */
    return [
      {
        id: "prompt-example-frame-layer",
        title: "Example — Frame Layer premise check",
        source: "example",
        role: "You are a premise auditor working in the BATL Frame Layer, Bryan Houk's research method. You separate what is established from what is assumed before anyone computes on it.",
        text: "Here are premises from {{project}}:\n\n{{premises}}\n\nFor EACH premise:\n1. Label it ESTABLISHED, HYPOTHESIS, or UNRESOLVED — one label, no hedging.\n2. State the evidence for the label in one sentence, naming the source (a run, a record, a measurement) or say plainly that no source is held.\n3. If a premise mixes a fact with an assumption, split it and label each part.\n4. Flag any premise a later calculation would silently depend on.\n\nRules: never upgrade a label because the premise is convenient. 'Close to' is not 'equal to.' End with a count of premises in each class.",
        updated: "2026-11-18T12:00:00Z",
        gates: [true, false, false, false, false, false, false, false],
        reviewers: { a: emptyReviewer(), b: emptyReviewer() },
        versions: [],
        gatePassedLogged: false
      }
    ];
  }

  function defaults() {
    return {
      version: 1,
      profile: {
        name: "Bryan Houk",
        handle: "@BryGemi",
        bio: "Builder of the BryGemi / BATL work: flywheel energy systems, the Kinetic Inertial Generator, and an audit-logged quantum test program. 'I'm still learning.'"
      },
      settings: {
        searchProvider: "platform", // platform | google | duckduckgo | bing | brave
        modeDefault: "lab",         // explorer | lab | prompt
        mode: "lab",                // current mode (top-bar switch): explorer | lab | prompt
        physicsOn: true,
        councilsOn: false,          // spec: default OFF until membership is defined
        theme: "dark",              // dark | light (amber BryGemi theme is the default look)
        bgMotion: true              // animated background motion (Settings toggle; older saved states lack this key and must read as ON)
      },
      projects: seedProjects(),
      skills: seedSkills(),
      prompts: seedPrompts(),
      feed: seedFeed(),
      audit: seedAudit(),
      chat: {
        conversations: [
          { id: "welcome", title: "Welcome", messages: [
            { role: "assistant", ts: "2026-11-18T12:00:00Z",
              text: "Welcome to the BryGemi platform. I answer from platform content — projects, canon values, labels, and help. I am labeled DEMO: no live model is wired in Phase A, so my answers come from what the platform itself holds, and I will say so when something is not in it." }
          ] }
        ],
        activeId: "welcome"
      },
      game: { drawn: [] }
    };
  }

  var state = null;

  function load() {
    try {
      var raw = global.localStorage.getItem(KEY);
      if (raw) { state = JSON.parse(raw); if (state && state.version === 1) { return state; } }
    } catch (e) { /* corrupted storage falls through to a fresh seed */ }
    state = defaults();
    save();
    return state;
  }

  function save() {
    try { global.localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage full/blocked: state still lives in memory for the session */ }
  }

  function get() { if (!state) { load(); } return state; }

  function auditAppend(entry) {
    var s = get();
    entry.id = "audit-" + Date.now().toString(36) + "-" + Math.floor(Math.random() * 1e6).toString(36);
    entry.ts = new Date().toISOString();
    s.audit.push(entry);
    save();
    return entry;
  }

  /* Export: self-contained JSON of the user's platform data. PRIVATE-PATENT
   * projects are refused into any export (master prompt rule 5). */
  function exportData() {
    var s = get();
    var refused = [];
    var projects = s.projects.filter(function (p) {
      if (p.contentClass === "PRIVATE-PATENT") { refused.push(p.name); return false; }
      return true;
    });
    return {
      exportedAt: new Date().toISOString(),
      platform: "BryGemi Platform v6",
      note: "Self-contained export from browser local storage. PRIVATE-PATENT-classed projects are never included; refused projects are named below.",
      refusedPrivatePatent: refused,
      profile: s.profile,
      settings: s.settings,
      projects: projects,
      skills: s.skills,
      prompts: s.prompts || [],
      feed: s.feed,
      audit: s.audit,
      chat: s.chat
    };
  }

  global.BG_STORE = {
    KEY: KEY, LABELS: LABELS, LABEL_EXPLAIN: LABEL_EXPLAIN,
    get: get, save: save, auditAppend: auditAppend, exportData: exportData
  };
})(typeof window !== "undefined" ? window : globalThis);
