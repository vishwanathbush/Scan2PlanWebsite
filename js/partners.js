// Partners: pointing at a way to work draws it in the window, and a click goes to its section.
(function () {
  var page = document.getElementById('s-program');
  var doors = page.querySelectorAll('.pdoor');
  var drawings = page.querySelectorAll('.wband svg');
  function show(way) {
    drawings.forEach(function (d) { d.classList.toggle('is-on', d.dataset.w === way); });
    doors.forEach(function (d) { d.classList.toggle('is-on', d.dataset.w === way); });
  }
  doors.forEach(function (door) {
    door.addEventListener('mouseenter', function () { show(door.dataset.w); });
    door.addEventListener('focus', function () { show(door.dataset.w); });
    door.addEventListener('click', function (e) {
      var target = page.querySelector(door.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      target.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    });
  });
})();
