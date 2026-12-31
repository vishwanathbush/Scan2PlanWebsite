// Shared by every page: old saved addresses, the menu, and counting numbers.

// Old saved addresses (/#/case/castle) open the page they named.
(function () {
  var NAMES = {
    proof: 'work', procurement: 'work/capabilities', 'work/vault': 'work/samples',
    standards: 'assurance', guide: 'assurance', program: 'partners', ceu: 'workshops',
    team: 'about', contact: 'book', spec: 'spec/language', legal: 'legal/terms',
    article: 'articles', 'case': 'work'
  };
  function openOld() {
    if (location.hash.indexOf('#/') !== 0) return;
    var bits = location.hash.slice(2).split('#');
    var path = bits[0].replace(/^\/+|\/+$/g, '');
    if (path.indexOf('standards/') === 0) path = 'assurance';
    if (NAMES[path]) path = NAMES[path];
    location.replace('/' + (path ? path + '/' : '') + (bits[1] ? '#' + bits[1] : ''));
  }
  openOld();
  addEventListener('hashchange', openOld);
})();

// Menu
(function () {
  var nav = document.getElementById('topnav');
  var button = nav.querySelector('.menu');
  function phone() { return getComputedStyle(button).display !== 'none'; }

  button.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Menu';
  });

  nav.addEventListener('click', function (e) {
    var link = e.target.closest('.grp a');
    if (!link) return;
    var group = link.closest('.grp');
    if (phone() && link.parentNode === group) {
      e.preventDefault();
      link.setAttribute('aria-expanded', group.classList.toggle('open'));
      return;
    }
    group.classList.add('off');
    link.blur();
    group.addEventListener('mouseleave', function () { group.classList.remove('off'); }, { once: true });
  });

  // The back button can restore a page exactly as it was left: close the menu again.
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    nav.classList.remove('open');
    button.setAttribute('aria-expanded', false);
    button.textContent = 'Menu';
    nav.querySelectorAll('.grp').forEach(function (group) {
      group.classList.remove('open', 'off');
      if (phone()) group.querySelector('a').setAttribute('aria-expanded', false);
    });
  });
})();

// A [data-count] figure counts from 0 to its value over 1.2 s the first time it is seen. A year stays still.
(function () {
  if (matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var parts = el.textContent.split(/(\d[\d,]*)/);
    if (parts.length < 2) return;
    if (/^\d{4}$/.test(el.textContent.trim())) return;
    new IntersectionObserver(function (entries, observer) {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      var start = performance.now();
      function tick(now) {
        var p = Math.min(1, (now - start) / 1200);
        var eased = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        el.textContent = parts.map(function (part, i) {
          if (i % 2 === 0) return part;
          var value = Math.round(parseInt(part.replace(/,/g, ''), 10) * eased);
          return part.indexOf(',') > -1 ? value.toLocaleString('en-US') : String(value);
        }).join('');
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }, { threshold: .6 }).observe(el);
  });
})();
