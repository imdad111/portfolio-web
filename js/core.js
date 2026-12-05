/* Core: tiny helpers + module registry.
   Each feature registers itself with App.register(name, fn). Modules run one by one
   inside try/catch, so a bug in one feature can never break the others. */
(function (w) {
  var App = w.App = w.App || { modules: [], ready: false };

  App.$  = function (s, c) { return (c || document).querySelector(s); };
  App.$$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  App.reduceMotion = w.matchMedia('(prefers-reduced-motion: reduce)').matches;
  App.finePointer  = w.matchMedia('(hover:hover) and (pointer:fine)').matches;

  /* Escape text before putting it into HTML */
  App.esc = function (v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };

  App.register = function (name, fn) { App.modules.push({ name: name, fn: fn }); };

  App.boot = function () {
    App.modules.forEach(function (m) {
      try { m.fn(App); }
      catch (err) { console.error('[portfolio] module "' + m.name + '" failed:', err); }
    });
    App.ready = true;
  };
})(window);
