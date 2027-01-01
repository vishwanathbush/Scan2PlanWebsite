// The building pages: slideshows, the level picker, and the strip of other buildings.

document.querySelectorAll('[data-show]').forEach(function (show) {
  var pictures = [].slice.call(show.querySelectorAll('img'));
  var name = show.querySelector('.vname');
  var at = 0;
  function go(step) {
    pictures[at].classList.remove('on');
    at = (at + step + pictures.length) % pictures.length;
    pictures[at].classList.add('on');
    name.textContent = pictures[at].dataset.name;
  }
  show.querySelector('.prev').onclick = function () { go(-1); };
  show.querySelector('.next').onclick = function () { go(1); };
});

document.querySelectorAll('[data-compare]').forEach(function (compare) {
  var buttons = compare.querySelectorAll('.pick button');
  var labels = document.querySelectorAll('.lv');
  function set(level) {
    var chosen = compare.querySelector('.pick button[data-l="' + level + '"]');
    if (!chosen) return;
    buttons.forEach(function (b) { b.classList.toggle('on', b === chosen); b.setAttribute('aria-pressed', b === chosen); });
    compare.querySelectorAll('.cvi').forEach(function (i) { i.classList.toggle('on', i.dataset.l === level); });
    labels.forEach(function (l) { l.classList.toggle('on', l.dataset.l === level); l.setAttribute('aria-pressed', l.dataset.l === level); });
    compare.querySelector('#cv-p').textContent = chosen.dataset.p;
    compare.querySelector('#cv-t').textContent = chosen.dataset.t;
  }
  buttons.forEach(function (b) { b.onclick = function () { set(b.dataset.l); }; });
  labels.forEach(function (l) {
    l.addEventListener('mouseenter', function () { set(l.dataset.l); });
    l.addEventListener('click', function () { set(l.dataset.l); });
  });
});

document.querySelectorAll('.re').forEach(function (row) {
  var strip = row.querySelector('[data-strip]');
  function width() { return strip.firstElementChild.getBoundingClientRect().width + 32; }
  row.querySelector('.prev').onclick = function () { strip.scrollBy({ left: -width(), behavior: 'smooth' }); };
  row.querySelector('.next').onclick = function () { strip.scrollBy({ left: width(), behavior: 'smooth' }); };
});
