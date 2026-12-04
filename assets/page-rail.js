/* Crystal Siege wiki: builds the "On this page" rail (desktop), the sticky section menu (mobile/tablet),
   highlights the section you're reading, and lets ← / → page through the changelog. No dependencies. */
(function () {
  'use strict';
  var WIDE = '(min-width: 75rem)';

  function ready(fn) {
    if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn);
  }
  function headingText(h) {
    var c = h.cloneNode(true);
    c.querySelectorAll('.anchor-heading, svg').forEach(function (n) { n.remove(); });
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  ready(function () {
    var main = document.querySelector('#main-content main');
    var wrap = document.querySelector('.main-content-wrap');
    if (!main || !wrap) return;

    var pager = main.querySelector('[data-cl-pager]');
    var heads = Array.prototype.filter.call(main.querySelectorAll('h2[id], h3[id]'), function (h) {
      return !h.classList.contains('no_toc');
    });
    var hasToc = heads.length >= 2;
    if (!hasToc && !pager) return;

    function tocList() {
      var ul = el('ul', 'toc-list');
      heads.forEach(function (h) {
        var li = el('li', 'toc-' + h.tagName.toLowerCase());
        var a = el('a', null, headingText(h));
        a.href = '#' + h.id;
        a.setAttribute('data-target', h.id);
        li.appendChild(a);
        ul.appendChild(li);
      });
      return ul;
    }

    // ---- desktop rail
    var rail = el('aside', 'page-rail');
    rail.setAttribute('aria-label', 'Page navigation');
    if (pager) {
      var pages = el('nav', 'rail-section rail-pages');
      pages.setAttribute('aria-label', 'Changelog pages');
      pages.appendChild(el('p', 'rail-title', 'Changelog pages'));
      pages.appendChild(pager.querySelector('.cl-pages').cloneNode(true));
      var keys = el('p', 'cl-keys');
      keys.innerHTML = '<kbd>←</kbd> newer · <kbd>→</kbd> older';
      pages.appendChild(keys);
      rail.appendChild(pages);
      // Keep the left sidebar's "Changelog" entry highlighted on pages 2+.
      var navLink = document.querySelector('.site-nav a.nav-list-link[href$="/changelog.html"]');
      if (navLink) navLink.classList.add('active');
    }
    if (hasToc) {
      var onPage = el('nav', 'rail-section rail-toc');
      onPage.setAttribute('aria-label', 'On this page');
      onPage.appendChild(el('p', 'rail-title', 'On this page'));
      onPage.appendChild(tocList());
      rail.appendChild(onPage);
    }
    wrap.appendChild(rail);
    document.body.classList.add('has-rail');

    // ---- mobile / tablet: sticky "On this page" disclosure under the title (and under the top pager)
    var mobile = null, current = null;
    if (hasToc) {
      mobile = el('details', 'toc-mobile');
      var summary = el('summary');
      summary.appendChild(el('span', 'toc-label', 'On this page'));
      current = el('span', 'toc-current');
      summary.appendChild(current);
      mobile.appendChild(summary);
      mobile.appendChild(tocList());
      var anchor = pager || main.querySelector('h1');
      if (anchor && anchor.nextElementSibling && anchor.nextElementSibling.classList.contains('cl-sub')) anchor = anchor.nextElementSibling;
      if (anchor) anchor.insertAdjacentElement('afterend', mobile); else main.insertBefore(mobile, main.firstChild);
      mobile.addEventListener('click', function (e) { if (e.target.closest('a')) mobile.open = false; });
      document.addEventListener('click', function (e) { if (mobile.open && !mobile.contains(e.target)) mobile.open = false; });
    }

    // ---- scroll spy
    var links = Array.prototype.slice.call(document.querySelectorAll('.toc-list a'));
    var railLinks = Array.prototype.slice.call(rail.querySelectorAll('.toc-list a'));
    var last = null;
    function spy() {
      if (!hasToc) return;
      var offset = window.matchMedia(WIDE).matches ? 40 : 100;
      var cur = heads[0];
      var atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) cur = heads[heads.length - 1];
      else for (var i = 0; i < heads.length; i++) {
        if (heads[i].getBoundingClientRect().top <= offset) cur = heads[i]; else break;
      }
      if (cur === last) return;
      last = cur;
      links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-target') === cur.id); });
      if (current) current.textContent = '· ' + headingText(cur);
      var active = railLinks.filter(function (a) { return a.classList.contains('active'); })[0];
      if (active && rail.scrollHeight > rail.clientHeight) { // keep the highlighted entry visible inside the rail only
        var top = active.offsetTop - rail.offsetTop;
        if (top < rail.scrollTop + 40 || top > rail.scrollTop + rail.clientHeight - 40) rail.scrollTop = top - rail.clientHeight / 2;
      }
    }
    var queued = false;
    window.addEventListener('scroll', function () {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(function () { queued = false; spy(); });
    }, { passive: true });
    window.addEventListener('resize', function () { last = null; spy(); });
    spy();

    // ---- ← / → change changelog pages
    if (pager) {
      document.addEventListener('keydown', function (e) {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || e.defaultPrevented) return;
        if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable="true"]')) return;
        var a = e.key === 'ArrowLeft' ? pager.querySelector('a.cl-prev') : e.key === 'ArrowRight' ? pager.querySelector('a.cl-next') : null;
        if (a) { e.preventDefault(); window.location.href = a.href; }
      });
    }
  });
})();
