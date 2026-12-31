// Papers: the printed texture over the tiles follows the pointer and the scroll.
(function () {
  var tiles = document.querySelectorAll('#s-articles .lam');
  var root = document.body.style;
  tiles.forEach(function (tile) {
    ['lam-f', 'lam-m', 'lam-h'].forEach(function (name) {
      var layer = document.createElement('i');
      layer.className = name;
      tile.appendChild(layer);
    });
  });
  function place() {
    tiles.forEach(function (tile) {
      var box = tile.getBoundingClientRect();
      tile.style.setProperty('--ox', (-(box.left + scrollX)).toFixed(1) + 'px');
      tile.style.setProperty('--oy', (-(box.top + scrollY)).toFixed(1) + 'px');
    });
  }
  var x = innerWidth * .5;
  var y = innerHeight * .3;
  function paint() {
    var p = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
    root.setProperty('--mx', x + 'px');
    root.setProperty('--my', y + 'px');
    root.setProperty('--dx', ((x / innerWidth) * 14 - 7).toFixed(2) + 'px');
    root.setProperty('--dy', ((y / innerHeight) * 12 - 6 + p * 8).toFixed(2) + 'px');
    root.setProperty('--a2', (1.2 + (x / innerWidth) * 1.6).toFixed(2) + 'deg');
  }
  addEventListener('pointermove', function (e) { x = e.clientX; y = e.clientY; paint(); }, { passive: true });
  addEventListener('scroll', paint, { passive: true });
  addEventListener('resize', function () { place(); paint(); });
  addEventListener('load', place);
  place();
  paint();
})();
