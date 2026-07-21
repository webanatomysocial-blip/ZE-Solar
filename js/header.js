/* ── Navbar Scroll State ── */
(function () {
  var nav = document.getElementById('nav');
  if (!nav) return;
  window.addEventListener('scroll', function () {
    nav.classList.toggle('scrolled', window.scrollY > 80);
  }, { passive: true });
})();

/* ── Mobile Nav Toggle ── */
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu   = document.querySelector('.nav-links');
  var header = document.querySelector('header.nav');
  if (!toggle || !menu) return;

  function openMenu() {
    toggle.classList.add('active');
    menu.classList.add('active');
    if (header) header.classList.add('menu-open');
  }

  function closeMenu() {
    toggle.classList.remove('active');
    menu.classList.remove('active');
    if (header) header.classList.remove('menu-open');
  }

  toggle.addEventListener('click', function (e) {
    e.stopPropagation();
    toggle.classList.contains('active') ? closeMenu() : openMenu();
  });

  // Handle Resources dropdown toggling on click (desktop & mobile)
  var dropdown = document.querySelector('.dropdown');
  if (dropdown) {
    var trigger = dropdown.querySelector('.dropdown-trigger');
    if (trigger) {
      trigger.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        dropdown.classList.toggle('active');
      });
    }
    document.addEventListener('click', function (e) {
      if (dropdown.classList.contains('active') && !dropdown.contains(e.target)) {
        dropdown.classList.remove('active');
      }
    });
    dropdown.querySelectorAll('.dropdown-menu a').forEach(function (a) {
      a.addEventListener('click', function () {
        dropdown.classList.remove('active');
      });
    });
  }

  document.addEventListener('click', function (e) {
    if (menu.classList.contains('active') &&
        !menu.contains(e.target) && !toggle.contains(e.target)) {
      closeMenu();
    }
  });

  menu.querySelectorAll('a:not(.dropdown-trigger)').forEach(function (a) {
    a.addEventListener('click', closeMenu);
  });
})();
