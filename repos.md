---
layout: default
title: All repositories
---

# Fiber Data Hub repositories

All repositories below are loaded dynamically from [`sources.json`](/sources.json). Click any repository to read its live `README.md` directly from Fiber Data Hub, or open its GitHub Releases / OSN mirror.

<div id="fdhRepoList"><p style="color:var(--muted)">Loading repositories from <code>sources.json</code>…</p></div>

<script>
(function () {
  function esc(s) {
    return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  fetch("/sources.json").then(function (r) { return r.json(); }).then(function (d) {
    var el = document.getElementById("fdhRepoList");
    if (!el || !Array.isArray(d.repos)) return;
    var byOrg = {}, order = [];
    d.repos.forEach(function (r) {
      var org = String(r.id || "").split("/")[0];
      if (!byOrg[org]) { byOrg[org] = []; order.push(org); }
      byOrg[org].push(r);
    });
    el.innerHTML = order.map(function (org) {
      var ac = (d.accounts && d.accounts[org]) || {};
      var items = byOrg[org].map(function (r) {
        return '<li><a href="/repo.html?r=' + encodeURIComponent(r.id) + '"><strong>' + esc(r.label || r.id) + '</strong></a>' +
          ' · <a href="https://github.com/' + encodeURI(r.id) + '/releases" target="_blank" rel="noopener">GitHub Releases ↗</a></li>';
      }).join("");
      return '<h2>' + esc(org) + (ac.label ? ' — ' + esc(ac.label) : '') + '</h2>' +
        (ac.note ? '<p style="color:var(--muted);margin-top:-6px">' + esc(ac.note) + '</p>' : '') +
        '<ul>' + items + '</ul>';
    }).join("");
  }).catch(function () {});
})();
</script>
