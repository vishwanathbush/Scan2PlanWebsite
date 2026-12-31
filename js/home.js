// Home: the opening animation, the captions that follow it, the reveals and the quotes.

// The 3D animation loads after everything else on the page.
addEventListener('load', function () {
  var hero = document.createElement('script');
  hero.type = 'module';
  hero.src = '/hero/hero.js';
  document.body.appendChild(hero);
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

// The quotes change every 5 seconds, and wait while the pointer is over them.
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
  function start() { stop(); timer = setInterval(function () { go(1); }, 5000); }
  start();
  box.querySelector('.v-p').onclick = function () { go(-1); start(); };
  box.querySelector('.v-x').onclick = function () { go(1); start(); };
  box.addEventListener('mouseenter', stop);
  box.addEventListener('mouseleave', start);
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  });
})();
