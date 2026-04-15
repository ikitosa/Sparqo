/* Sparqo v3 — burger a11y + scroll reveal */

document.addEventListener('DOMContentLoaded', () => {

  /* ---- Burger menu with accessibility ---- */
  const burger = document.querySelector('.burger');
  const menu = document.querySelector('.mobile-menu');

  if (burger && menu) {
    const menuLinks = menu.querySelectorAll('a');
    const focusable = [burger, ...menuLinks];

    function openMenu() {
      burger.classList.add('active');
      burger.setAttribute('aria-expanded', 'true');
      menu.classList.add('open');
      menu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (menuLinks.length) menuLinks[0].focus();
    }

    function closeMenu() {
      burger.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      menu.classList.remove('open');
      menu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      burger.focus();
    }

    function isOpen() {
      return menu.classList.contains('open');
    }

    burger.addEventListener('click', () => {
      isOpen() ? closeMenu() : openMenu();
    });

    menuLinks.forEach(link => {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) closeMenu();
    });

    menu.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab' || !isOpen()) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---- Scroll reveal (respects reduced motion) ---- */
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  if (prefersReduced) {
    reveals.forEach(el => el.classList.add('visible'));
    return;
  }
  if (!reveals.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => io.observe(el));
});
