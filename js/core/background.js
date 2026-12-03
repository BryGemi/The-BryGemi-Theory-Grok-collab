/* BryGemi Platform v5 — animated background (js/core/background.js)
 * Bryan's scene (2026-11-18): a translucent BryGemi event horizon deep in
 * the background, and in front of it — underneath all content — our solar
 * system rotating the way it really does (real relative orbital periods,
 * counterclockwise seen from the north). His refinement, same evening:
 * "Make it light enough it doesn't bother the user." So everything here is
 * faint and slow on purpose: the horizon sits at 16% opacity (8% in the
 * light theme) and takes six minutes per turn; Earth's orbit takes four
 * minutes; the canvas itself is dimmed by CSS.
 *
 * The horizon image is Bryan's own file. What he sent is JPEG data in a
 * .gif wrapper (1024x1024, one frame), so it is stored in this package
 * under its honest name, assets/event-horizon.jpg, and the swirl he
 * described is given by the slow CSS rotation of that layer.
 *
 * Motion honors two off switches: the Settings "Background motion" toggle
 * (settings.bgMotion, default ON — saved states from before the key
 * existed read as ON) and the OS prefers-reduced-motion setting. When
 * motion is off, the horizon stays as a still image, the solar system is
 * drawn exactly once at its current angles, and <html> carries the
 * .bg-motion-off class so the CSS animation is killed too.
 */
(function (global) {
  "use strict";
  if (typeof document === "undefined" || !document.body) { return; }

  var s = null;
  try { s = global.BG_STORE ? global.BG_STORE.get() : null; } catch (e) { s = null; }
  var motionSettingOn = !s || !s.settings || s.settings.bgMotion !== false;
  var reduced = false;
  try {
    reduced = !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) { reduced = false; }
  var animate = motionSettingOn && !reduced;
  if (!animate) { document.documentElement.classList.add("bg-motion-off"); }

  var horizon = document.createElement("div");
  horizon.className = "bg-horizon";
  horizon.setAttribute("aria-hidden", "true");
  var canvas = document.createElement("canvas");
  canvas.id = "bg-solar";
  canvas.setAttribute("aria-hidden", "true");
  document.body.insertBefore(horizon, document.body.firstChild);
  horizon.parentNode.insertBefore(canvas, horizon.nextSibling);

  var ctx = canvas.getContext("2d");
  if (!ctx) { return; }

  /* Real relative orbital periods, scaled so Earth's period is 240 s. */
  var EARTH_PERIOD_MS = 240000;
  var PLANETS = [
    { name: "Mercury", period: 0.241, orbit: 0.14, r: 1.2, color: "#b8a89a", phase: 0.4 },
    { name: "Venus",   period: 0.615, orbit: 0.22, r: 2.2, color: "#e8c07a", phase: 2.1 },
    { name: "Earth",   period: 1.0,   orbit: 0.32, r: 2.3, color: "#6ab0ff", phase: 4.0 },
    { name: "Mars",    period: 1.881, orbit: 0.44, r: 1.7, color: "#e07a4f", phase: 1.2 },
    { name: "Jupiter", period: 11.86, orbit: 0.62, r: 3.4, color: "#d8b48f", phase: 5.3 },
    { name: "Saturn",  period: 29.45, orbit: 0.78, r: 2.9, color: "#e6d3a3", phase: 3.1, ring: true },
    { name: "Uranus",  period: 84.02, orbit: 0.90, r: 2.0, color: "#9fd8d4", phase: 0.9 },
    { name: "Neptune", period: 164.8, orbit: 1.00, r: 1.9, color: "#7a8fff", phase: 2.8 }
  ];

  function resize() {
    var dpr = Math.min(global.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(global.innerWidth * dpr);
    canvas.height = Math.floor(global.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function draw(nowMs) {
    var w = global.innerWidth, h = global.innerHeight;
    var cx = 0.72 * w, cy = 0.68 * h;
    var maxR = 0.30 * Math.min(w, h);
    ctx.clearRect(0, 0, w, h);

    /* Sun — a small amber glow. */
    var glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, 26);
    glow.addColorStop(0, "rgba(245,158,11,0.55)");
    glow.addColorStop(1, "rgba(245,158,11,0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(cx, cy, 26, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 0.9;
    ctx.fillStyle = "#f59e0b";
    ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    /* Orbit rings — barely there. */
    ctx.lineWidth = 1;
    ctx.strokeStyle = "rgba(180,200,220,0.05)";
    PLANETS.forEach(function (p) {
      ctx.beginPath(); ctx.arc(cx, cy, p.orbit * maxR, 0, Math.PI * 2); ctx.stroke();
    });

    /* Planets — angle decreases with time: counterclockwise on screen
     * (canvas y points down), the solar system seen from the north. */
    PLANETS.forEach(function (p) {
      var ang = p.phase - 2 * Math.PI * (nowMs / (p.period * EARTH_PERIOD_MS));
      var x = cx + Math.cos(ang) * p.orbit * maxR;
      var y = cy + Math.sin(ang) * p.orbit * maxR;
      if (p.ring) {
        ctx.strokeStyle = "rgba(230,211,163,0.35)";
        ctx.beginPath(); ctx.ellipse(x, y, p.r * 1.9, p.r * 0.7, -0.4, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.globalAlpha = 0.85;
      ctx.fillStyle = p.color;
      ctx.beginPath(); ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
    });
  }

  var rafId = null;
  function frame() {
    draw(Date.now());
    rafId = global.requestAnimationFrame(frame);
  }
  function start() {
    if (!animate || rafId !== null) { return; }
    rafId = global.requestAnimationFrame(frame);
  }
  function stop() {
    if (rafId !== null) { global.cancelAnimationFrame(rafId); rafId = null; }
  }

  resize();
  if (animate) {
    start();
  } else {
    draw(Date.now()); /* exactly one static frame, planets at current angles */
  }

  global.addEventListener("resize", function () {
    resize();
    if (!animate) { draw(Date.now()); }
  });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { stop(); } else { start(); }
  });
})(typeof window !== "undefined" ? window : globalThis);
