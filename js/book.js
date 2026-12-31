// Start a Project: the crew picture slides as it crosses the window, and the timeline draws itself in once.
(function () {
  var page = document.getElementById('s-book');
  var strip = page.querySelector('.bstrip');
  var picture = strip && strip.querySelector('img');
  if (picture && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
    var slide = function () {
      var box = strip.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) return;
      var p = Math.min(1, Math.max(0, (innerHeight - box.top) / (innerHeight + box.height)));
      picture.style.transform = 'translateY(' + (-(picture.offsetHeight - box.height) * p) + 'px)';
    };
    addEventListener('scroll', slide, { passive: true });
    addEventListener('resize', slide);
    slide();
  }
  var timeline = page.querySelector('.tlx');
  new IntersectionObserver(function (entries, observer) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      timeline.classList.add('run');
      observer.disconnect();
    });
  }, { threshold: .5 }).observe(timeline);
})();
