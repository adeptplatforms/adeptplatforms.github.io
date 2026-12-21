// adept public site: the phone menu. Shared by every page.
(function () {
  document.documentElement.classList.add('js');
  var top = document.getElementById('top');
  if (!top) return;
  var btn = top.querySelector('.menu-btn');
  btn.addEventListener('click', function () {
    var open = top.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  function shut() { top.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && top.classList.contains('open')) { shut(); btn.focus(); }
  });
  document.addEventListener('click', function (e) { if (!top.contains(e.target)) shut(); });
  top.querySelectorAll('.nav a').forEach(function (a) {
    a.addEventListener('click', shut);
  });
})();
