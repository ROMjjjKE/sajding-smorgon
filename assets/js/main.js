(function () {
  'use strict';

  /* ---------- мобильное меню ---------- */
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-open]');
  var closeBtn = drawer ? drawer.querySelector('[data-close]') : null;
  var lastFocus = null;

  function focusables() {
    return Array.prototype.filter.call(
      drawer.querySelectorAll('a[href],button:not([disabled])'),
      function (el) { return el.offsetParent !== null; }
    );
  }
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.removeAttribute('aria-hidden');
    document.body.style.overflow = 'hidden';
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    var f = focusables();
    if (f.length) f[0].focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (!drawer.classList.contains('is-open')) return;
      if (e.key === 'Escape') { closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables();
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---------- калькулятор площади фасада ---------- */
  var calc = document.querySelector('[data-calc]');
  if (calc) {
    var per = calc.querySelector('[data-per]');
    var hgt = calc.querySelector('[data-hgt]');
    var opn = calc.querySelector('[data-opn]');
    var outArea = calc.querySelector('[data-out-area]');
    var outPan = calc.querySelector('[data-out-panels]');
    var num = function (el) { var v = parseFloat(String(el.value).replace(',', '.')); return isNaN(v) || v < 0 ? 0 : v; };
    function recalc() {
      var perimeter = num(per), height = num(hgt), openings = num(opn);
      var gross = perimeter * height;
      var area = Math.max(0, gross - openings);
      var panels = area * 1.1;
      outArea.textContent = area.toFixed(1).replace('.', ',') + ' м²';
      outPan.textContent = panels.toFixed(1).replace('.', ',') + ' м²';
    }
    [per, hgt, opn].forEach(function (el) { if (el) el.addEventListener('input', recalc); });
    recalc();
  }
})();
