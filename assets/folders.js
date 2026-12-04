// Folder navigation: home folders open a contents panel; guide drawers open from links.
(function () {
  // Home folders
  var folders = document.querySelectorAll('.folder[aria-controls]');
  folders.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      folders.forEach(function (b) {
        b.setAttribute('aria-expanded', 'false');
        document.getElementById(b.getAttribute('aria-controls')).hidden = true;
      });
      if (!open) {
        btn.setAttribute('aria-expanded', 'true');
        var panel = document.getElementById(btn.getAttribute('aria-controls'));
        panel.hidden = false;
        var r = panel.getBoundingClientRect();
        if (r.top > window.innerHeight * 0.7) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Guide drawers: open the drawer (and sub-folder) that a link points to
  function openTarget(hash) {
    if (!hash || hash.length < 2) return;
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    for (var n = el; n; n = n.parentElement) if (n.tagName === 'DETAILS') n.open = true;
    el.scrollIntoView({ block: 'start' });
  }
  window.addEventListener('hashchange', function () { openTarget(location.hash); });
  document.addEventListener('DOMContentLoaded', function () { openTarget(location.hash); });

  document.querySelectorAll('[data-drawers]').forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('data-drawers') === 'open';
      document.querySelectorAll('details.drawer').forEach(function (d) { d.open = open; });
    });
  });
})();
