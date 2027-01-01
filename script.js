const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const backTop = document.querySelector('.back-top');
const navItems = [...document.querySelectorAll('.nav-links a')];

function closeMenu() {
  navLinks?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navItems.forEach(link => {
  link.addEventListener('click', closeMenu);
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') {
    closeMenu();
    menuToggle?.focus();
  }
});

document.addEventListener('click', event => {
  if (navLinks?.classList.contains('open') &&
      !navLinks.contains(event.target) &&
      !menuToggle?.contains(event.target)) {
    closeMenu();
  }
});

const sections = navItems
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navItems.forEach(link => {
        const active = link.getAttribute('href') === `#${entry.target.id}`;
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
        link.classList.toggle('active', active);
      });
    });
  }, { rootMargin: '-22% 0px -62% 0px', threshold: 0 });
  sections.forEach(section => observer.observe(section));
}

function updateBackTop() {
  backTop?.classList.toggle('visible', window.scrollY > 500);
}
window.addEventListener('scroll', updateBackTop, { passive: true });
updateBackTop();

backTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});
