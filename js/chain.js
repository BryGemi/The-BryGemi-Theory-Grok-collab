/* BryGemi Platform v5 — BATL chain engine (js/chain.js)
 * The first REAL in-platform computation: the BATL chain verification.
 * Canon (amended 2026-11-17, Bryan's decision; record: canon-amendments-2026-11-17):
 *   phi = 12.7328 degrees (event-local, never universal)
 *   |b| = 3/sqrt(2)
 *   alpha = -|b| cos(phi) = -2.0691539562440617
 *   beta  = -|b| sin(phi) = -0.46754882671176395
 *   |z| default branch = 1/sqrt(2): z = 0.6897179854146872 + 0.15584960890392133i
 *   Gamma = 3|1 + z^2| = 4.401771504583332
 *   |z| = 0.7 branch (engineering-margin variant): Gamma = 4.373097361252157
 * Full precision: no intermediate is ever rounded. Values are serialized with
 * String(x), the shortest representation that round-trips the exact double.
 * Works in the browser (window.BATL_CHAIN) and in node (module.exports) so the
 * build can be verified headlessly. No external dependencies.
 */
(function (global) {
  "use strict";

  var CANON = {
    phiDeg: 12.7328,
    bAbs: 3 / Math.sqrt(2), // 2.1213203435596424
    alpha: -2.0691539562440617,
    beta: -0.46754882671176395,
    zDefault: { re: 0.6897179854146872, im: 0.15584960890392133 },
    gammaDefault: 4.401771504583332,
    gammaMargin: 4.373097361252157,
    branchDefault: 1 / Math.sqrt(2), // 0.7071067811865476
    branchMargin: 0.7
  };

  /* Declared BEFORE any run, and never moved after results are seen
   * (master prompt rule 3). A computed value passes when its absolute
   * deviation from the canon constant is <= TOLERANCE. */
  var TOLERANCE = 1e-12;
  var CRITERION_TEXT =
    "Criterion (declared before the run, never moved): each computed value " +
    "passes if |computed - canon| <= 1e-12. Deviations are printed at full " +
    "precision either way, and a failed value is reported as failed.";

  function computeChain(phiDeg, zAbs) {
    var phi = phiDeg * Math.PI / 180;
    var cos = Math.cos(phi);
    var sin = Math.sin(phi);
    var b = CANON.bAbs;
    var alpha = -b * cos;
    var beta = -b * sin;
    var zre = zAbs * cos;
    var zim = zAbs * sin;
    // z^2 = (re + i*im)^2 = (re^2 - im^2) + i*(2*re*im)
    var z2re = zre * zre - zim * zim;
    var z2im = 2 * zre * zim;
    var onePlusZ2re = 1 + z2re;
    var modOnePlusZ2 = Math.sqrt(onePlusZ2re * onePlusZ2re + z2im * z2im);
    var gamma = 3 * modOnePlusZ2;
    return {
      phiDeg: phiDeg,
      phiRad: phi,
      cosPhi: cos,
      sinPhi: sin,
      bAbs: b,
      alpha: alpha,
      beta: beta,
      zAbs: zAbs,
      z: { re: zre, im: zim },
      zSquared: { re: z2re, im: z2im },
      modOnePlusZ2: modOnePlusZ2,
      gamma: gamma
    };
  }

  function deviation(computed, canon) { return Math.abs(computed - canon); }

  /* Serialize a result at full precision for byte comparison (control re-runs). */
  function serialize(r) {
    return [
      "phiDeg=" + String(r.phiDeg),
      "phiRad=" + String(r.phiRad),
      "cosPhi=" + String(r.cosPhi),
      "sinPhi=" + String(r.sinPhi),
      "bAbs=" + String(r.bAbs),
      "alpha=" + String(r.alpha),
      "beta=" + String(r.beta),
      "zAbs=" + String(r.zAbs),
      "zRe=" + String(r.z.re),
      "zIm=" + String(r.z.im),
      "z2Re=" + String(r.zSquared.re),
      "z2Im=" + String(r.zSquared.im),
      "modOnePlusZ2=" + String(r.modOnePlusZ2),
      "gamma=" + String(r.gamma)
    ].join("\n");
  }

  /* Single run on the canon default branch, judged against canon constants. */
  function runVerification() {
    var r = computeChain(CANON.phiDeg, CANON.branchDefault);
    var checks = [
      { name: "alpha", computed: r.alpha, canon: CANON.alpha },
      { name: "beta", computed: r.beta, canon: CANON.beta },
      { name: "z.re", computed: r.z.re, canon: CANON.zDefault.re },
      { name: "z.im", computed: r.z.im, canon: CANON.zDefault.im },
      { name: "gamma", computed: r.gamma, canon: CANON.gammaDefault }
    ].map(function (c) {
      var dev = deviation(c.computed, c.canon);
      return { name: c.name, computed: c.computed, canon: c.canon, deviation: dev, pass: dev <= TOLERANCE };
    });
    return {
      runType: "single",
      result: r,
      checks: checks,
      verdict: checks.every(function (c) { return c.pass; }) ? "PASS" : "FAIL",
      criterion: CRITERION_TEXT
    };
  }

  /* Fork-both-ways: both |z| branches computed and reported; the default
   * branch is the canon default (1/sqrt(2)), the 0.7 branch is retained as
   * the engineering-margin variant. Branches are never mixed silently. */
  function runFork() {
    var a = computeChain(CANON.phiDeg, CANON.branchDefault);
    var b = computeChain(CANON.phiDeg, CANON.branchMargin);
    var devA = deviation(a.gamma, CANON.gammaDefault);
    var devB = deviation(b.gamma, CANON.gammaMargin);
    return {
      runType: "fork",
      branches: [
        { label: "|z| = 1/sqrt(2) — canon default branch", result: a, gammaCanon: CANON.gammaDefault, gammaDeviation: devA, pass: devA <= TOLERANCE },
        { label: "|z| = 0.7 — engineering-margin variant", result: b, gammaCanon: CANON.gammaMargin, gammaDeviation: devB, pass: devB <= TOLERANCE }
      ],
      verdict: (devA <= TOLERANCE && devB <= TOLERANCE) ? "PASS" : "FAIL",
      criterion: CRITERION_TEXT
    };
  }

  /* Null test: the chain evaluated at the pre-rounded phi = 12.73 degrees —
   * the historical rounded-intermediate artifact. The null expectation,
   * declared before the run: beta at 12.73 degrees must NOT match canon beta
   * (it evaluates to -0.46744770821555616 there), while the same code at
   * 12.7328 degrees must match. If the null input also "passed", the test
   * itself would be broken. */
  var NULL_PHI_DEG = 12.73;
  var NULL_BETA = -0.46744770821555616;
  function runNull() {
    var r = computeChain(NULL_PHI_DEG, CANON.branchDefault);
    var devBeta = deviation(r.beta, CANON.beta);
    var devFromNullExpectation = deviation(r.beta, NULL_BETA);
    return {
      runType: "null",
      result: r,
      betaDeviationFromCanon: devBeta,
      betaDeviationFromNullExpectation: devFromNullExpectation,
      verdict: (devBeta > TOLERANCE && devFromNullExpectation <= TOLERANCE) ? "PASS" : "FAIL",
      criterion:
        "Null criterion (declared before the run): beta at the pre-rounded " +
        "phi = 12.73 degrees must differ from canon beta by more than 1e-12 " +
        "(the rounding artifact is real and detectable), and must match the " +
        "recorded 12.73-degree evaluation -0.46744770821555616 within 1e-12."
    };
  }

  /* Control re-run: the identical computation twice; the full-precision
   * serializations must be byte-identical. */
  function runControl() {
    var first = serialize(computeChain(CANON.phiDeg, CANON.branchDefault));
    var second = serialize(computeChain(CANON.phiDeg, CANON.branchDefault));
    var identical = first === second;
    return {
      runType: "control",
      first: first,
      second: second,
      byteIdentical: identical,
      verdict: identical ? "PASS" : "FAIL",
      criterion:
        "Control criterion (declared before the run): two identical " +
        "computations must serialize byte-identically at full precision."
    };
  }

  var api = {
    CANON: CANON,
    TOLERANCE: TOLERANCE,
    CRITERION_TEXT: CRITERION_TEXT,
    computeChain: computeChain,
    serialize: serialize,
    runVerification: runVerification,
    runFork: runFork,
    runNull: runNull,
    runControl: runControl
  };

  if (typeof module !== "undefined" && module.exports) { module.exports = api; }
  global.BATL_CHAIN = api;
})(typeof window !== "undefined" ? window : globalThis);
