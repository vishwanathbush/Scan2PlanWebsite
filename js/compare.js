// The Castle comparison: a click enlarges a view, and the arrows step through its levels.
(function () {
  var box = document.getElementById('cv-box');
  var picture = box.querySelector('img');
  var caption = box.querySelector('p');
  var lines = box.querySelector('.cv-ln');
  var bar = box.querySelector('.cv-l');
  var set = [];
  var at = 0;
  function show(i) {
    at = (i + set.length) % set.length;
    var view = set[at];
    picture.src = view.style.backgroundImage.slice(5, -2);
    var label = view.getAttribute('aria-label').replace('Enlarge: ', '');
    picture.alt = label;
    caption.textContent = label.toUpperCase();
    var text = view.parentNode.querySelector('.pl');
    lines.innerHTML = text ? text.innerHTML : '';
    bar.querySelectorAll('button').forEach(function (b, k) { b.setAttribute('aria-current', k === at); });
  }

  document.addEventListener('click', function (e) {
    var view = e.target.closest('.cv-i');
    if (view) {
      set = [].slice.call((view.closest('.trow__p') || view.parentNode).querySelectorAll('.cv:not([hidden]) .cv-i'));
      bar.innerHTML = set.map(function (v) {
        return '<button type="button">' + v.querySelector('.ptag').textContent.split(' · ')[0] + '</button>';
      }).join('');
      box.showModal();
      show(set.indexOf(view));
      return;
    }
    if (!e.target.closest('#cv-box')) return;
    if (e.target.closest('.cv-ln')) return;
    var level = e.target.closest('.cv-l button');
    if (level) show([].indexOf.call(bar.children, level));
    else if (e.target.closest('.cv-p')) show(at - 1);
    else if (e.target.closest('.cv-n') || e.target === picture) show(at + 1);
    else box.close();
  });
  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') show(at + 1);
    if (e.key === 'ArrowLeft') show(at - 1);
  });
})();

// The level picks: with none picked all three levels show; picked ones show alone, larger.
(function () {
  var buttons = [].slice.call(document.querySelectorAll('.picks button[data-l]'));
  function show() {
    var picked = buttons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })
      .map(function (b) { return b.dataset.l; });
    document.querySelectorAll('.trow__p').forEach(function (row) {
      row.dataset.shown = picked.length || 3;
      row.querySelectorAll('.cv').forEach(function (view, column) {
        view.hidden = picked.length > 0 && picked.indexOf(buttons[column].dataset.l) < 0;
      });
    });
  }
  buttons.forEach(function (button) {
    button.disabled = false;
    button.addEventListener('click', function () {
      button.setAttribute('aria-pressed', button.getAttribute('aria-pressed') !== 'true');
      show();
    });
  });
})();
