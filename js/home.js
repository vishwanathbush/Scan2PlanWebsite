// Home: the opening animation, the captions that follow it, the reveals and the quotes.

// The 3D animation is fetched after everything else on the page, and starts 3 seconds later, or at once
// when the visitor scrolls, touches, types or moves the pointer. That keeps the first screen quick on a phone.
addEventListener('load', function () {
  var signs = ['scroll', 'touchstart', 'pointermove', 'keydown'];
  ['/hero/hero.js', '/hero/lib/three/three.module.min.js', '/hero/lib/gsap/gsap-core.js', '/hero/lib/gsap/CSSPlugin.js', '/hero/lib/gsap/ScrollTrigger.js'].forEach(function (file) {
    var link = document.createElement('link');
    link.rel = 'modulepreload';
    link.href = file;
    document.head.appendChild(link);
  });
  var wait = setTimeout(start, 3000);
  function start() {
    clearTimeout(wait);
    signs.forEach(function (sign) { removeEventListener(sign, start); });
    var hero = document.createElement('script');
    hero.type = 'module';
    hero.src = '/hero/hero.js';
    document.body.appendChild(hero);
  }
  if (scrollY > 0) start();
  else signs.forEach(function (sign) { addEventListener(sign, start, { passive: true }); });
}, { once: true });

// The captions and the steps follow the animation's bar: a step lights when the bar passes its beat.
(function () {
  var home = document.getElementById('s-home');
  var bar = home.querySelector('.seq-bar i');
  var ribbons = home.querySelectorAll('.ribbon');
  var captions = home.querySelectorAll('.gets .cap');
  var steps = home.querySelectorAll('.step');
  new MutationObserver(function () {
    var p = parseFloat(bar.style.width) / 100 || 0;
    steps.forEach(function (s) { s.classList.toggle('on', p >= +s.dataset.at - .001); });
    var current = 0;
    captions.forEach(function (c, i) { if (p >= +c.dataset.at - .001) current = i; });
    captions.forEach(function (c, i) { c.classList.toggle('on', i === current); });
    ribbons.forEach(function (r) {
      r.style.setProperty('--dy', (p * 6 - 3).toFixed(2) + 'px');
      r.style.setProperty('--dx', (Math.sin(p * 6.283) * 1.5).toFixed(2) + 'px');
    });
  }).observe(bar, { attributes: true, attributeFilter: ['style'] });

  // Each block comes in once, when a fifth of it is on screen.
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    });
  }, { threshold: .2 });
  home.querySelectorAll('.reveal').forEach(function (el) { observer.observe(el); });
})();

// The quotes change every 5 seconds, and wait while the pointer is over them. For a visitor who asks for less motion only the arrows change them,
// and the same once the pause button is pressed.
(function () {
  var box = document.getElementById('vouch');
  var quotes = box.querySelectorAll('.vs');
  var at = 0;
  var timer = null;
  function go(step) {
    quotes[at].classList.remove('on');
    at = (at + step + quotes.length) % quotes.length;
    quotes[at].classList.add('on');
  }
  function stop() { clearInterval(timer); }
  var still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  function start() { stop(); if (!still && !document.documentElement.classList.contains('paused')) timer = setInterval(function () { go(1); }, 5000); }
  start();
  box.querySelector('.v-p').onclick = function () { go(-1); start(); };
  box.querySelector('.v-x').onclick = function () { go(1); start(); };
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  addEventListener('motion', start);
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
})();
