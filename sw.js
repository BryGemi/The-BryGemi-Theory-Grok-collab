/* BryGemi Platform v6 — service worker.
 * Cache-first for the platform shell so the platform works offline after
 * first load. External searches and any live calls are never cached and
 * simply fail offline — the platform degrades to its local content, which
 * is fully real. Bump CACHE on any shell change. */
var CACHE = "brygemi-v6-1";
var SHELL = [
  "./",
  "index.html", "chat.html", "projects.html", "project.html", "lab.html",
  "prompt.html", "batl.html",
  "physics.html", "councils.html", "skills.html", "game.html",
  "connectors.html", "investor.html", "profile.html", "settings.html",
  "audit.html", "search.html",
  "css/theme.css", "css/base.css", "css/layout.css", "css/components.css", "css/front.css",
  "js/core/store.js", "js/core/connectors.js", "js/core/app.js",
  "js/core/background.js",
  "js/chain.js",
  "js/modules/feed.js", "js/modules/front.js", "js/modules/chat.js", "js/modules/projects.js",
  "js/modules/project.js", "js/modules/lab.js", "js/modules/prompt.js", "js/modules/physics.js",
  "js/modules/councils.js", "js/modules/skills.js", "js/modules/game.js",
  "js/modules/connectors-page.js", "js/modules/profile.js",
  "js/modules/settings.js", "js/modules/audit-view.js", "js/modules/search.js",
  "assets/event-horizon.jpg",
  "manifest.json",
  "icons/icon-192.png", "icons/icon-512.png", "icons/icon-maskable-512.png"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(SHELL); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        return k === CACHE ? null : caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  var url = new URL(event.request.url);
  if (event.request.method !== "GET" || url.origin !== self.location.origin) { return; }
  event.respondWith(
    caches.match(event.request, { ignoreSearch: true }).then(function (hit) {
      if (hit) { return hit; }
      return fetch(event.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(event.request, copy); });
        return res;
      });
    })
  );
});
