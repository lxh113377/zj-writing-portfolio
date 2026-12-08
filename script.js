(function () {
  var bar = document.getElementById('progress');
  function onScroll() {
    var h = document.documentElement.scrollHeight - window.innerHeight;
    var p = h > 0 ? (window.scrollY / h) * 100 : 0;
    bar.style.width = p + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var targets = document.querySelectorAll('.hero-left, .portrait, section');
  targets.forEach(function (el) { el.classList.add('reveal'); });
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  targets.forEach(function (el) { io.observe(el); });

  var h1 = document.querySelector('h1');
  var text = h1.innerHTML;
  h1.innerHTML = '';
  var i = 0;
  function type() {
    if (i > text.length) return;
    h1.innerHTML = text.slice(0, i);
    i += 3;
    setTimeout(type, 18);
  }
  type();
})();