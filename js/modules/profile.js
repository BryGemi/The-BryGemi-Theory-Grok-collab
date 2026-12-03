/* BryGemi Platform v5 — Profile (js/modules/profile.js)
 * Editable user profile: name, handle, bio. Persists in local storage and
 * drives the sidebar profile chip everywhere. Seeded with Bryan's public
 * facts only (Bryan Houk, @BryGemi). */
(function () {
  "use strict";
  var s = BG_STORE.get();
  var esc = BG_APP.esc;

  document.getElementById("profile-name").value = s.profile.name;
  document.getElementById("profile-handle").value = s.profile.handle;
  document.getElementById("profile-bio").value = s.profile.bio;
  document.getElementById("profile-view-name").textContent = s.profile.name;
  document.getElementById("profile-view-handle").textContent = s.profile.handle;
  document.getElementById("profile-view-bio").textContent = s.profile.bio;

  var projList = document.getElementById("profile-projects");
  projList.innerHTML = s.projects.filter(function (p) { return !p.archived; }).map(function (p) {
    return '<li><a href="project.html?id=' + encodeURIComponent(p.id) + '">' + esc(p.name) + "</a></li>";
  }).join("");

  document.getElementById("profile-form").addEventListener("submit", function (ev) {
    ev.preventDefault();
    s.profile.name = document.getElementById("profile-name").value.trim() || s.profile.name;
    s.profile.handle = document.getElementById("profile-handle").value.trim() || s.profile.handle;
    s.profile.bio = document.getElementById("profile-bio").value.trim();
    BG_STORE.save();
    window.location.reload();
  });
})();
