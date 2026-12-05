/* Forms: reusable validation + AJAX sending (no page refresh).
   Usage: <form data-ajax-form novalidate> with fields that have data-rule="required|min:2|email|max:80"
   and an error element whose id is in the field's aria-describedby. */
App.register('forms', function (App) {
  var cfg = App.config.form;

  var RULES = {
    required: function (v) { return v.trim() ? '' : 'This field is required.'; },
    min:   function (v, n) { return !v.trim() || v.trim().length >= +n ? '' : 'Please enter at least ' + n + ' characters.'; },
    max:   function (v, n) { return v.length <= +n ? '' : 'Please keep it under ' + n + ' characters.'; },
    email: function (v) { return !v.trim() || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'; }
  };

  function check(input) {
    var rules = (input.getAttribute('data-rule') || '').split('|');
    for (var i = 0; i < rules.length; i++) {
      var parts = rules[i].split(':'), fn = RULES[parts[0]];
      if (!fn) continue;
      var msg = fn(input.value, parts[1]);
      if (msg) return msg;
    }
    return '';
  }
  function show(input, msg) {
    var err = document.getElementById(input.getAttribute('aria-describedby'));
    if (err) err.textContent = msg;
    input.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
  }
  function endpointFor(form) {
    var custom = form.getAttribute('data-endpoint') || cfg.endpoint;
    if (custom) return custom;
    var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cfg.email) && !/@example\.com$/i.test(cfg.email);
    return ok ? 'https://formsubmit.co/ajax/' + cfg.email : '';
  }

  App.$$('form[data-ajax-form]').forEach(function (form) {
    var fields = App.$$('[data-rule]', form),
        status = App.$('.form-status', form),
        btn = App.$('[type=submit]', form),
        label = App.$('.btn-label', btn) || btn,
        idle = label.textContent, busy = false;

    function say(text, type) { status.textContent = text; status.className = 'form-status' + (type ? ' is-' + type : ''); }

    fields.forEach(function (f) {
      f.addEventListener('blur', function () { f.setAttribute('data-touched', '1'); show(f, check(f)); });
      f.addEventListener('input', function () { if (f.getAttribute('data-touched')) show(f, check(f)); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();                       // never reload the page
      if (busy) return;

      var first = null;
      fields.forEach(function (f) {
        f.setAttribute('data-touched', '1');
        var m = check(f); show(f, m);
        if (m && !first) first = f;
      });
      if (first) { say('Please fix the highlighted fields.', 'error'); first.focus(); return; }

      var data = {};
      new FormData(form).forEach(function (v, k) { data[k] = v; });
      if (data._gotcha) { say(cfg.successMessage, 'success'); form.reset(); return; }   // bot caught by honeypot
      delete data._gotcha;

      var url = endpointFor(form);
      if (!url) {                                // not configured yet: fall back to the visitor's email app
        console.warn('[portfolio] Set your email in js/config.js to enable sending.');
        say('Form not connected yet. Opening your email app instead…', 'error');
        location.href = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('Message from ' + data.name) +
          '&body=' + encodeURIComponent(data.message + '\n\n' + data.name + ' (' + data.email + ')');
        return;
      }
      if (/formsubmit\.co/.test(url)) {
        data._subject = 'New portfolio message from ' + data.name;
        data._template = 'table'; data._captcha = 'false';
      }

      busy = true; btn.disabled = true; btn.setAttribute('aria-busy', 'true'); label.textContent = 'Sending…'; say('');
      var ctrl = new AbortController(), timer = setTimeout(function () { ctrl.abort(); }, cfg.timeoutMs);

      fetch(url, {
        method: 'POST', signal: ctrl.signal,
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(data)
      }).then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (j) {
          if (!res.ok || j.success === false || j.success === 'false') throw new Error(j.message || 'HTTP ' + res.status);
        });
      }).then(function () {
        say(cfg.successMessage, 'success');
        form.reset();
        fields.forEach(function (f) { f.removeAttribute('data-touched'); show(f, ''); });
        var r = btn.getBoundingClientRect(); if (App.pop) App.pop(r.left + r.width / 2, r.top, 'SENT!');
      }).catch(function (err) {
        console.error('[portfolio] form send failed:', err);
        say(cfg.errorMessage + ' (' + cfg.email + ')', 'error');
      }).then(function () {
        clearTimeout(timer); busy = false; btn.disabled = false; btn.removeAttribute('aria-busy'); label.textContent = idle;
      });
    });
  });
});
