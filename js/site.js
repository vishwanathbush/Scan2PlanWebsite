// Shared by every page: the menu, counting numbers, accordions, the ribbon and the silent films.

// Menu
(function () {
  var nav = document.getElementById('topnav');
  var button = nav.querySelector('.menu');
  var groups = nav.querySelectorAll('.grp');
  var phone = matchMedia('(max-width:640px)');

  function toggle(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
    button.textContent = open ? 'Close' : 'Menu';
  }

  // On a phone a group name opens and closes its group, and says which. On a computer it is a plain link.
  function label() {
    groups.forEach(function (group) {
      var name = group.querySelector('a');
      if (phone.matches) name.setAttribute('aria-expanded', group.classList.contains('open'));
      else name.removeAttribute('aria-expanded');
    });
  }
  label();
  phone.addEventListener('change', label);

  button.addEventListener('click', function () { toggle(!nav.classList.contains('open')); });

  nav.addEventListener('click', function (e) {
    var link = e.target.closest('.grp a');
    if (!link) return;
    var group = link.closest('.grp');
    if (phone.matches && link.parentNode === group) {
      e.preventDefault();
      group.classList.toggle('open');
      label();
      return;
    }
    group.classList.add('off');
    link.blur();
  });

  // Escape closes the phone menu or the drop-down that is open.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || document.querySelector('dialog[open]')) return;
    if (nav.classList.contains('open')) {
      toggle(false);
      button.focus();
      return;
    }
    groups.forEach(function (group) {
      if (group.contains(document.activeElement)) group.querySelector('a').focus();
      if (group.matches(':hover, :focus-within')) group.classList.add('off');
    });
  });

  // A drop-down closed by a click or by Escape can open again once the pointer or the keyboard has left it.
  // The keyboard holds a drop-down open while it moves through its links.
  groups.forEach(function (group) {
    group.addEventListener('focusin', function (e) {
      if (e.target.matches(':focus-visible')) group.classList.add('key');
    });
    group.addEventListener('mouseleave', function () { group.classList.remove('off'); });
    group.addEventListener('focusout', function (e) {
      if (group.contains(e.relatedTarget)) return;
      group.classList.remove('key');
      if (!group.matches(':hover')) group.classList.remove('off');
    });
  });

  // The back button can restore a page exactly as it was left: close the menu again.
  addEventListener('pageshow', function (e) {
    if (!e.persisted) return;
    toggle(false);
    groups.forEach(function (group) { group.classList.remove('open', 'off', 'key'); });
    label();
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

// One accordion open at a time in each group.
document.querySelectorAll('details.acc:not([data-open])').forEach(function (d) {
  d.addEventListener('toggle', function () {
    if (!d.open || document.documentElement.classList.contains('all-open')) return;
    d.parentElement.querySelectorAll('details.acc[open]').forEach(function (other) {
      if (other !== d) other.open = false;
    });
  });
});

// The chart's EXPAND ALL opens every group, and then closes them all.
(function () {
  var button = document.querySelector('.picks .all');
  if (!button) return;
  button.hidden = false;
  button.addEventListener('click', function () {
    var open = document.documentElement.classList.toggle('all-open');
    document.querySelectorAll('details.acc').forEach(function (d) { d.open = open; });
    button.textContent = open ? 'CLOSE ALL' : 'EXPAND ALL';
  });
})();

// A link to a bare # is a button in disguise: it must not jump to the top.
document.addEventListener('click', function (e) {
  var link = e.target.closest('a');
  if (link && link.getAttribute('href') === '#') e.preventDefault();
});

// The blue ribbon (About, Partners) drifts a few pixels with the scroll.
(function () {
  var ribbon = document.querySelector('#s-about .ribbon, #s-program .ribbon');
  if (!ribbon) return;
  function drift() {
    var p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    ribbon.style.setProperty('--dy', (p * 6 - 3).toFixed(2) + 'px');
    ribbon.style.setProperty('--dx', (Math.sin(p * 6.283) * 1.5).toFixed(2) + 'px');
  }
  addEventListener('scroll', drift, { passive: true });
  drift();
})();

// A silent film is fetched and played only while it is on screen. It stays a still when the visitor asks for less motion.
// A phone gets the smaller copy. One press on any pause button stops all movement on the page, the quotes on Home too;
// the next press starts it again. Home's script listens for "motion".
(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var small = matchMedia('(max-width:640px)').matches;
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.pause');
  var onScreen = new Set();
  function play(film) {
    if (root.classList.contains('paused')) return;
    if (!film.src) film.src = small && film.dataset.phone || film.dataset.src;
    var playing = film.play();
    if (playing && playing.catch) playing.catch(function () {});
  }
  function watch(selector, amount) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var film = entry.target;
        if (entry.isIntersecting) {
          onScreen.add(film);
          play(film);
        } else {
          onScreen.delete(film);
          film.pause();
        }
      });
    }, { threshold: amount });
    document.querySelectorAll(selector).forEach(function (film) { observer.observe(film); });
  }
  watch('.splash-v, .card-v', .1);
  watch('.phv', .25);
  buttons.forEach(function (button) {
    button.hidden = false;
    button.addEventListener('click', function () {
      var paused = root.classList.toggle('paused');
      buttons.forEach(function (b) { b.setAttribute('aria-label', paused ? 'Play movement' : 'Pause movement'); });
      onScreen.forEach(function (film) { if (paused) film.pause(); else play(film); });
      dispatchEvent(new Event('motion'));
    });
  });
})();

// After an unknown address, one line under the menu says why this page opened. It scrolls away with the page.
(function () {
  if (document.documentElement.hasAttribute('data-not-found')) return;
  try {
    if (!sessionStorage.getItem('missing')) return;
    sessionStorage.removeItem('missing');
  } catch (e) { return; }
  var line = document.createElement('p');
  line.className = 'missing';
  line.setAttribute('role', 'status');
  document.getElementById('topnav').after(line);
  // Filled a moment later, so that a screen reader says it.
  setTimeout(function () { line.textContent = 'Page not found. This is the nearest one.'; }, 100);
})();
