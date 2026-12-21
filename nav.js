// Opens and closes the menu on small screens
document.addEventListener('DOMContentLoaded', function () {
  const nav = document.querySelector('nav');
  const button = nav.querySelector('.nav-toggle');

  function setOpen(open) {
    nav.classList.toggle('open', open);
    button.setAttribute('aria-expanded', open);
  }

  button.addEventListener('click', function () { setOpen(!nav.classList.contains('open')); });

  // close when clicking outside the menu or pressing Escape
  document.addEventListener('click', function (e) { if (!nav.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
});
