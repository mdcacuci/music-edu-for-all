// Home page slideshow: rotates automatically, with arrows and dots
document.addEventListener('DOMContentLoaded', function () {
  const AUTO_ADVANCE_MS = 5000;
  const container = document.querySelector('.slideshow-container');
  const slides = document.querySelectorAll('.mySlides');
  const dots = document.querySelectorAll('.dot');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let current = 0;
  let timer = null;

  function show(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (slide, i) { slide.style.display = i === current ? 'block' : 'none'; });
    dots.forEach(function (dot, i) { dot.classList.toggle('active', i === current); });
    // load the next photo ahead of time so it is ready when its turn comes
    slides[(current + 1) % slides.length].querySelector('img').loading = 'eager';
  }

  function stop() { clearInterval(timer); }
  function start() {
    stop();
    if (!reduceMotion) timer = setInterval(function () { show(current + 1); }, AUTO_ADVANCE_MS);
  }

  container.querySelector('.prev').addEventListener('click', function (e) { e.preventDefault(); show(current - 1); start(); });
  container.querySelector('.next').addEventListener('click', function (e) { e.preventDefault(); show(current + 1); start(); });
  dots.forEach(function (dot, i) { dot.addEventListener('click', function () { show(i); start(); }); });

  // pause while the mouse is over the photo
  container.addEventListener('mouseenter', stop);
  container.addEventListener('mouseleave', start);

  show(0);
  start();
});
