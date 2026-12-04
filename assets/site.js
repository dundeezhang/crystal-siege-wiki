/* Crystal Siege wiki: search (⌘K / Ctrl K / "/"), mobile drawer, light/dark, "On this page" highlight,
   copy buttons, changelog ← / → paging. No dependencies. */
(function () {
  'use strict';
  var root = document.documentElement;
  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function typing(t) { return t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'); }
  function esc(s) { return s.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  document.addEventListener('DOMContentLoaded', function () {
    $$('.shortcut').forEach(function (k) { k.textContent = isMac ? '⌘K' : 'Ctrl K'; });

    // ---- theme: System / Light / Dark (System follows the OS, live)
    var media = window.matchMedia('(prefers-color-scheme: light)');
    function applyTheme(pref) {
      root.dataset.themePref = pref;
      root.dataset.theme = pref === 'system' ? (media.matches ? 'light' : 'dark') : pref;
      $$('[data-theme-choice]').forEach(function (b) {
        b.setAttribute('aria-checked', b.getAttribute('data-theme-choice') === pref ? 'true' : 'false');
      });
    }
    $$('[data-theme-choice]').forEach(function (b) {
      b.addEventListener('click', function () {
        var pref = b.getAttribute('data-theme-choice');
        try { localStorage.setItem('cs-theme', pref); } catch (e) { /* private mode */ }
        applyTheme(pref);
      });
    });
    var onScheme = function () { if (root.dataset.themePref === 'system') applyTheme('system'); };
    if (media.addEventListener) media.addEventListener('change', onScheme); else if (media.addListener) media.addListener(onScheme);
    applyTheme(root.dataset.themePref || 'system');

    // The content panel's scroll area is the scroll container (the window itself doesn't scroll).
    var shell = $('#scroller') || document.scrollingElement;

    // ---- mobile drawer
    var menuBtn = $('.menu-button'), scrim = $('.scrim');
    function setNav(open) {
      document.body.classList.toggle('nav-open', open);
      if (scrim) scrim.hidden = !open;
      if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    }
    if (menuBtn) menuBtn.addEventListener('click', function () { setNav(!document.body.classList.contains('nav-open')); });
    if (scrim) scrim.addEventListener('click', function () { setNav(false); });
    $$('.sidebar .nav-link').forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    var activeNav = $('.sidebar .nav-link.active');
    if (activeNav) activeNav.scrollIntoView({ block: 'nearest' });

    // ---- sidebar: one shared hover pill. It fades/scales in on the first hovered item, slides between items,
    // fades out when the pointer leaves the nav, presses in on click, and steps aside for the current page.
    var nav = $('.sidebar .nav');
    if (nav) {
      var pill = document.createElement('div');
      pill.className = 'nav-pill';
      pill.setAttribute('aria-hidden', 'true');
      nav.insertBefore(pill, nav.firstChild);
      nav.classList.add('has-pill');
      var shown = false;
      var place = function (el) {
        pill.style.width = el.offsetWidth + 'px';
        pill.style.height = el.offsetHeight + 'px';
        pill.style.translate = el.offsetLeft + 'px ' + el.offsetTop + 'px';
      };
      var hide = function () { shown = false; pill.classList.toggle('show', false); pill.classList.toggle('slide', false); };
      $$('.nav-link', nav).forEach(function (a) {
        a.addEventListener('pointerenter', function () {
          if (a.classList.contains('active')) { hide(); return; }
          pill.classList.toggle('slide', shown);   // first item: appear in place; afterwards: slide
          place(a);
          pill.classList.toggle('show', true);
          shown = true;
        });
      });
      nav.addEventListener('pointerleave', hide);
      nav.addEventListener('pointerdown', function () { nav.classList.toggle('pressing', true); });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (t) {
        nav.addEventListener(t, function () { nav.classList.toggle('pressing', false); });
      });
    }

    // ---- copy: server chip and code blocks
    function copy(text, el, label) {
      var done = function () {
        el.classList.add('copied');
        var old = el.textContent;
        el.textContent = label;
        setTimeout(function () { el.textContent = old; el.classList.remove('copied'); }, 1200);
      };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, function () {});
    }
    $$('[data-copy]').forEach(function (b) { b.addEventListener('click', function () { copy(b.getAttribute('data-copy'), b, 'Copied'); }); });
    $$('.prose pre').forEach(function (pre) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'button small copy-button'; b.textContent = 'Copy';
      b.addEventListener('click', function () { copy(pre.querySelector('code').innerText, b, 'Copied'); });
      pre.appendChild(b);
    });

    // ---- "On this page": highlight the section being read
    var heads = $$('.prose h2[id], .prose h3[id]');
    var tocLinks = $$('.toc-list a[data-target]');
    var current = $('.toc-mobile .toc-current');
    var mobileToc = $('.toc-mobile');
    var last = null;
    function spy() {
      if (!heads.length || !tocLinks.length) return;
      var line = shell.getBoundingClientRect().top + (mobileToc && mobileToc.offsetParent ? 60 : 24);
      var cur = heads[0];
      // "Scrolled to the very end" picks the last section, but only when the panel really scrolls and has been
      // scrolled: a short page, or a panel measured before the stylesheet applied, would otherwise count as
      // "at the bottom" while it is at the top.
      var scrollable = shell.scrollHeight > shell.clientHeight + 4;
      if (scrollable && shell.scrollTop > 0 && shell.scrollTop + shell.clientHeight >= shell.scrollHeight - 4) cur = heads[heads.length - 1];
      else for (var i = 0; i < heads.length; i++) { if (heads[i].getBoundingClientRect().top <= line) cur = heads[i]; else break; }
      if (cur === last) return;
      last = cur;
      tocLinks.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-target') === cur.id); });
      if (current) current.textContent = cur.textContent.replace(/^#/, '').trim();
    }
    var queued = false;
    shell.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      requestAnimationFrame(function () { queued = false; spy(); });
    }, { passive: true });
    // Re-check whenever layout may have changed without a scroll: after load (late stylesheet), when the panel or
    // article resizes, and when the page comes back from the back/forward cache.
    function respy() { last = null; spy(); }
    spy();
    window.addEventListener('load', respy);
    window.addEventListener('pageshow', respy);
    window.addEventListener('resize', respy);
    if (window.ResizeObserver) {
      var ro = new ResizeObserver(respy);
      ro.observe(shell);
      var article = $('.article');
      if (article) ro.observe(article);
    }
    if (mobileToc) {
      mobileToc.addEventListener('click', function (e) { if (e.target.closest('a')) mobileToc.open = false; });
      document.addEventListener('click', function (e) { if (mobileToc.open && !mobileToc.contains(e.target)) mobileToc.open = false; });
    }

    // ---- search
    var modal = $('.search-modal'), input = modal && $('input', modal), list = modal && $('.search-results', modal);
    var index = null, results = [], sel = 0, lastFocus = null;
    function load() {
      if (index) return Promise.resolve(index);
      return fetch('search.json').then(function (r) { return r.json(); }).then(function (d) { index = d; return d; });
    }
    var closeTimer = null;
    function openSearch() {
      if (!modal) return;
      clearTimeout(closeTimer);
      lastFocus = document.activeElement;
      setNav(false);
      modal.classList.toggle('closing', false);
      modal.hidden = false;
      input.value = '';
      render('');
      requestAnimationFrame(function () { modal.classList.toggle('open', true); });   // fade + scale in
      setTimeout(function () { input.focus(); }, 0);
      load().then(function () { render(input.value); });
    }
    function closeSearch() {
      if (!modal || modal.hidden || modal.classList.contains('closing')) return;
      modal.classList.toggle('open', false);
      modal.classList.toggle('closing', true);                                         // fade + slight scale out
      closeTimer = setTimeout(function () { modal.hidden = true; modal.classList.toggle('closing', false); }, 160);
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function search(q) {
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      if (!terms.length || !index) return [];
      var out = [];
      index.forEach(function (e) {
        var t = e.t.toLowerCase(), h = (e.h || '').toLowerCase(), x = e.x.toLowerCase(), score = 0;
        for (var i = 0; i < terms.length; i++) {
          var w = terms[i], s = 0;
          if (h.indexOf(w) >= 0) s += h.indexOf(w) === 0 ? 8 : 5;
          if (t.indexOf(w) >= 0) s += 3;
          if (x.indexOf(w) >= 0) s += 1;
          if (!s) return;
          score += s;
        }
        if (!e.h) score += 1;
        out.push({ e: e, score: score });
      });
      out.sort(function (a, b) { return b.score - a.score; });
      return out.slice(0, 12).map(function (o) { return o.e; });
    }
    function highlight(text, terms) {
      var safe = esc(text);
      terms.forEach(function (w) {
        if (w.length < 2) return;
        safe = safe.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>');
      });
      return safe;
    }
    function snippet(x, terms) {
      var lx = x.toLowerCase(), at = -1;
      terms.forEach(function (w) { var p = lx.indexOf(w); if (p >= 0 && (at < 0 || p < at)) at = p; });
      if (at < 0) return x.slice(0, 140) + (x.length > 140 ? '…' : '');
      var s = Math.max(0, at - 50), e = Math.min(x.length, at + 110);
      return (s ? '…' : '') + x.slice(s, e) + (e < x.length ? '…' : '');
    }
    function render(q) {
      var terms = q.toLowerCase().split(/\s+/).filter(Boolean);
      results = search(q);
      sel = 0;
      if (!q.trim()) { list.innerHTML = '<li class="search-empty">Type to search every page and section.</li>'; return; }
      if (!index) { list.innerHTML = '<li class="search-empty">Loading…</li>'; return; }
      if (!results.length) { list.innerHTML = '<li class="search-empty">No results for “' + esc(q) + '”.</li>'; return; }
      list.innerHTML = results.map(function (e, i) {
        return '<li><a href="' + esc(e.u) + '"' + (i === 0 ? ' class="selected"' : '') + '>' +
          '<span class="r-page">' + esc(e.h ? e.t : (e.g || 'Page')) + '</span>' +
          '<span class="r-title">' + highlight(e.h || e.t, terms) + '</span>' +
          '<span class="r-text">' + highlight(snippet(e.x, terms), terms) + '</span></a></li>';
      }).join('');
    }
    function move(d) {
      var links = $$('a', list);
      if (!links.length) return;
      links[sel].classList.remove('selected');
      sel = (sel + d + links.length) % links.length;
      links[sel].classList.add('selected');
      links[sel].scrollIntoView({ block: 'nearest' });
    }
    $$('[data-open-search]').forEach(function (b) { b.addEventListener('click', openSearch); });
    if (modal) {
      modal.addEventListener('click', function (e) { if (e.target === modal) closeSearch(); });
      list.addEventListener('click', function (e) { if (e.target.closest('a')) closeSearch(); });
      input.addEventListener('input', function () { render(input.value); });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') { e.preventDefault(); move(1); }
        else if (e.key === 'ArrowUp') { e.preventDefault(); move(-1); }
        else if (e.key === 'Enter') {
          var a = $$('a', list)[sel];
          if (a) { e.preventDefault(); closeSearch(); window.location.href = a.href; }
        }
      });
    }

    // ---- keyboard: ⌘K / Ctrl K / "/" search, Esc, ← / → changelog pages
    document.addEventListener('keydown', function (e) {
      if ((e.metaKey || e.ctrlKey) && (e.key === 'k' || e.key === 'K')) { e.preventDefault(); if (modal && modal.classList.contains('open')) closeSearch(); else openSearch(); return; }
      if (e.key === 'Escape') { closeSearch(); setNav(false); if (mobileToc) mobileToc.open = false; return; }
      if (typing(e.target) || e.altKey || e.ctrlKey || e.metaKey) return;
      if (e.key === '/') { e.preventDefault(); openSearch(); return; }
      var pager = $('.cl-pager');
      if (pager && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        var a = $(e.key === 'ArrowLeft' ? 'a.cl-prev' : 'a.cl-next', pager);
        if (a) window.location.href = a.href;
      }
    });
  });
})();
