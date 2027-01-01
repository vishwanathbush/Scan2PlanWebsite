// Projects: Case Studies, Capabilities and Samples.
(function () {
  var work = document.getElementById('s-work');

  // The case index follows the scroll.
  var index = work.querySelectorAll('#idx a');
  if (index.length) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        index.forEach(function (a) { a.classList.toggle('on', a.dataset.c === entry.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    work.querySelectorAll('.case').forEach(function (c) { spy.observe(c); });
  }

  // The level picker: the pictures and the two lines follow the level chosen.
  var levels = work.querySelectorAll('.pick button');
  levels.forEach(function (b) {
    b.addEventListener('click', function () {
      levels.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
      ['axon', 'section', 'plan'].forEach(function (view) {
        var picture = document.getElementById('lv-' + view);
        picture.src = '/img/cap/lod' + b.dataset.l + '-' + view + '.jpg';
        picture.alt = 'The Castle model at LoD ' + b.dataset.l + ', ' + view;
      });
      document.getElementById('lvp').textContent = b.dataset.p;
      document.getElementById('lvt').textContent = b.dataset.t;
    });
  });

  // The download pop-up: asks for an email once, then opens each file directly until the page is left.
  var gate = document.getElementById('wgate');
  if (gate) {
    var known = false;
    var chosen = null;
    var openFile = function () {
      var url = window.GATE_URL[chosen.getAttribute('data-gate')];
      if (url) window.open(url, '_blank', 'noopener');
    };
    work.addEventListener('click', function (e) {
      var link = e.target.closest('[data-gate]');
      if (!link) return;
      e.preventDefault();
      chosen = link;
      if (known) openFile();
      else gate.showModal();
    });
    gate.addEventListener('close', function () {
      if (gate.returnValue !== 'ok') return;
      known = true;
      gateCapture(chosen.getAttribute('data-gate'), gate.querySelector('input[type=email]').value);
      openFile();
    });
  }

  // The Sample Vault request. While nothing saves the forms, it opens an email with both answers filled in.
  var vault = document.getElementById('vgate');
  if (vault) {
    work.querySelectorAll('[data-vgate]').forEach(function (b) {
      b.addEventListener('click', function (e) { e.preventDefault(); vault.returnValue = ''; vault.showModal(); });
    });
    vault.addEventListener('close', function () {
      if (vault.returnValue !== 'ok') return;
      var wanted = vault.querySelector('input[name=q]').value;
      var email = vault.querySelector('input[name=e]').value;
      gateCapture('Sample Vault · ' + wanted, email);
      if (window.GATE_ENDPOINT) return;
      location.href = 'mailto:building@scan2plan.io?subject=' + encodeURIComponent('Sample Vault · sample request')
        + '&body=' + encodeURIComponent('Looking for: ' + wanted + '\nReply to: ' + email);
    });
  }

  // Each block rises once as it enters.
  var rise = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in');
      rise.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  work.querySelectorAll('.row, .blk .bt > .acc, .band .z, .vt .acc').forEach(function (el) {
    el.classList.add('wup');
    rise.observe(el);
  });
})();
