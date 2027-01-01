// Old saved addresses. /#/case/castle opens /case/castle/. On 404.html, an old or unknown path opens the nearest page, or Home.
(function () {
  var MOVED = {
    proof: 'work', procurement: 'work/capabilities', 'work/vault': 'work/samples',
    standards: 'assurance', guide: 'assurance', program: 'partners', ceu: 'workshops',
    team: 'about', contact: 'book', spec: 'spec/language', legal: 'legal/terms',
    article: 'articles', 'case': 'work'
  };
  // Where an unknown page inside a known folder goes.
  var PARENT = {
    work: 'work', 'case': 'work', article: 'articles', articles: 'articles', standards: 'assurance',
    assurance: 'assurance', spec: 'spec/language', podcast: 'podcast', partners: 'partners',
    workshops: 'workshops', book: 'book', about: 'about', faq: 'faq', careers: 'careers', legal: 'legal/terms'
  };
  function address(path, anchor) {
    return '/' + (path ? path + '/' : '') + (anchor ? '#' + anchor : '');
  }
  function trim(path) { return path.replace(/^\/+|\/+$/g, ''); }

  function openOld() {
    if (location.hash.indexOf('#/') !== 0) return false;
    var bits = location.hash.slice(2).split('#');
    var path = trim(bits[0]);
    if (path.indexOf('standards/') === 0) path = 'assurance';
    location.replace(address(MOVED[path] || path, bits[1]));
    return true;
  }

  if (openOld()) return;
  addEventListener('hashchange', openOld);

  if (document.documentElement.hasAttribute('data-not-found')) {
    var path = trim(location.pathname);
    // A page that moved opens quietly. For an unknown one, site.js says so on the page that opens instead.
    if (!MOVED[path]) try { sessionStorage.setItem('missing', '1'); } catch (e) {}
    location.replace(address(MOVED[path] || PARENT[path.split('/')[0]] || ''));
  }
})();
