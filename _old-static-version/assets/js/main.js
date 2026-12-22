/* Landtrack.pk — site behaviour (no dependencies) */
(function () {
  'use strict';

  // Leads go to the same Bitrix24 CRM webhook the live landtrack.pk form uses.
  // Change it here if the webhook is rotated.
  var BITRIX_LEAD_URL = 'https://b24-npfomz.bitrix24.com/rest/13/87zmityoh7f5ea3y/crm.lead.add.json';

  /* ---------- Mobile navigation ---------- */
  var nav = document.getElementById('site-nav');
  var openBtn = document.querySelector('[data-nav-open]');
  var closeBtn = document.querySelector('[data-nav-close]');
  function setNav(open) {
    if (!nav) return;
    nav.classList.toggle('is-open', open);
    if (openBtn) openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (openBtn) openBtn.addEventListener('click', function () { setNav(true); });
  if (closeBtn) closeBtn.addEventListener('click', function () { setNav(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setNav(false); });

  // Dropdowns: click to toggle (needed on touch / mobile drawer)
  document.querySelectorAll('.nav__toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.nav__item');
      var open = !item.classList.contains('is-open');
      document.querySelectorAll('.nav__item.is-open').forEach(function (i) {
        if (i !== item) { i.classList.remove('is-open'); i.querySelector('.nav__toggle').setAttribute('aria-expanded', 'false'); }
      });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest('.nav__item')) {
      document.querySelectorAll('.nav__item.is-open').forEach(function (i) { i.classList.remove('is-open'); });
    }
  });

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- B2B / B2C tabs (home) ---------- */
  document.querySelectorAll('[data-tabs]').forEach(function (wrap) {
    var buttons = wrap.querySelectorAll('[role="tab"]');
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (b) {
          var on = b === btn;
          b.setAttribute('aria-selected', String(on));
          var panel = document.getElementById(b.getAttribute('aria-controls'));
          if (panel) panel.hidden = !on;
        });
      });
    });
  });

  /* ---------- Blog filter + search ---------- */
  var grid = document.querySelector('[data-post-grid]');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.querySelectorAll('[data-post]'));
    var chips = document.querySelectorAll('[data-filter]');
    var input = document.querySelector('[data-post-search]');
    var empty = document.querySelector('[data-empty]');
    var active = 'all';
    var apply = function () {
      var q = (input && input.value || '').trim().toLowerCase();
      var shown = 0;
      cards.forEach(function (c) {
        var okCat = active === 'all' || (c.getAttribute('data-cats') || '').split('|').indexOf(active) > -1;
        var okQ = !q || c.textContent.toLowerCase().indexOf(q) > -1;
        var show = okCat && okQ;
        c.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.style.display = shown ? 'none' : 'block';
    };
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        active = chip.getAttribute('data-filter');
        chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c === chip)); });
        apply();
      });
    });
    if (input) input.addEventListener('input', apply);
  }

  /* ---------- Copy link (blog share) ---------- */
  document.querySelectorAll('[data-copy-link]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (navigator.clipboard) navigator.clipboard.writeText(location.href);
      btn.setAttribute('title', 'Link copied');
      btn.setAttribute('aria-label', 'Link copied');
    });
  });

  /* ---------- Lead forms → Bitrix24 ---------- */
  document.querySelectorAll('form[data-lead-form]').forEach(function (form) {
    var status = form.querySelector('.form-status');
    var submit = form.querySelector('[type="submit"]');
    function show(msg, ok) {
      if (!status) return;
      status.textContent = msg;
      status.className = 'form-status ' + (ok ? 'is-ok' : 'is-err');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(form);
      var first = (d.get('firstName') || '').trim();
      var last = (d.get('lastName') || '').trim();
      var email = (d.get('email') || '').trim();
      var phone = (d.get('phone') || '').trim();
      if (!first || !last || !email || !phone) { show('Please fill in all required fields.', false); return; }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { show('Please enter a valid email address.', false); return; }

      var comments = [];
      if (d.get('company')) comments.push('Company: ' + d.get('company'));
      if (d.get('service')) comments.push('Interested in: ' + d.get('service'));
      if (d.get('message')) comments.push(d.get('message'));

      var payload = {
        fields: {
          TITLE: 'Website enquiry — ' + (form.getAttribute('data-lead-form') || document.title),
          NAME: first,
          LAST_NAME: last,
          EMAIL: [{ VALUE: email, VALUE_TYPE: 'WORK' }],
          PHONE: [{ VALUE: phone, VALUE_TYPE: 'WORK' }],
          COMMENTS: comments.join('\n'),
          SOURCE_DESCRIPTION: location.href
        }
      };
      if (submit) { submit.disabled = true; submit.dataset.label = submit.textContent; submit.textContent = 'Sending…'; }
      fetch(BITRIX_LEAD_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.result) { show('Thank you — our team will contact you shortly.', true); form.reset(); }
          else { show('We could not submit the form. Please try again or call +92 323 2675312.', false); }
        })
        .catch(function () { show('Something went wrong. Please try again later or WhatsApp us.', false); })
        .then(function () { if (submit) { submit.disabled = false; submit.textContent = submit.dataset.label; } });
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
