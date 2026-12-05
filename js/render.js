/* Render: turns App.data into HTML. Add a new content type = add a template + a mount point. */
App.register('render', function (App) {
  var esc = App.esc, d = App.data, $ = App.$;

  var ICONS = {
    design: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z"/>',
    code:   '<path d="M16 18l6-6-6-6"/><path d="M8 6l-6 6 6 6"/>',
    server: '<rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><path d="M7 7h.01M7 17h.01"/>',
    bolt:   '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
  };
  var icon = function (n) {
    return '<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[n] || ICONS.bolt) + '</svg>';
  };
  var safeHref = function (h) { return /^(https?:|mailto:|#|\/|\.)/i.test(h || '') ? h : '#'; };

  var templates = {
    projects: function (p, i) {
      return '<article class="panel rv" data-tilt><div class="pic"><img src="' + esc(p.art) + '" alt="" width="400" height="240" loading="lazy"><span class="no">#' + (i + 1) + '</span></div>' +
        '<div class="cap"><span class="meta">' + esc(p.meta) + '</span><h3>' + esc(p.title) + '</h3><p>' + esc(p.description) + '</p>' +
        '<ul class="tags">' + (p.tags || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '<a class="more" href="' + esc(safeHref(p.link && p.link.href)) + '">' + esc(p.link && p.link.label) + ' <span aria-hidden="true">→</span></a></div></article>';
    },
    skills: function (s, i) {
      return '<article class="note k' + (i % 4 + 1) + ' rv" style="--d:' + (i * 0.08).toFixed(2) + 's"><span class="tape"></span>' + icon(s.icon) + '<h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></article>';
    },
    stats: function (s, i) {
      return '<div class="stub rv" style="--d:' + (0.05 + i * 0.08).toFixed(2) + 's"><b><span data-count="' + esc(s.value) + '">' + esc(s.value) + '</span>' + esc(s.suffix) + '</b><small>' + esc(s.label) + '</small></div>';
    },
    chips: function (c, i) { return '<li class="chip c' + (i % 4) + '">' + esc(c) + '</li>'; },
    ticker: function (w) { return '<span>' + esc(w) + '</span><svg class="s" aria-hidden="true"><use href="#star"/></svg>'; },
    social: function (s) { return '<a href="' + esc(safeHref(s.href)) + '" rel="noopener">' + esc(s.label) + '</a>'; }
  };

  App.$$('[data-mount]').forEach(function (el) {
    var key = el.getAttribute('data-mount'), tpl = templates[key], list = d[key];
    if (!tpl || !list) return;
    var items = key === 'ticker' ? list.concat(list) : list;   // doubled for a seamless loop
    el.innerHTML = items.map(tpl).join('');
  });

  /* Simple text bindings: <span data-bind="profile.name"> */
  App.$$('[data-bind]').forEach(function (el) {
    var v = el.getAttribute('data-bind').split('.').reduce(function (o, k) { return o && o[k]; }, d);
    if (v) el.textContent = v;
  });
  App.$$('[data-bind-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
  App.$$('[data-bind-mail]').forEach(function (el) {
    var mail = App.config.form.email;
    el.href = 'mailto:' + mail; el.textContent = mail;
  });
});
