// Toggle header style on scroll
const header = document.getElementById('siteHeader');

function updateHeaderOnScroll() {
  const scrolled = window.scrollY > 10;
  header.classList.toggle('is-scrolled', scrolled);
}

// Optional: highlight nav link by section in view
const navLinks = Array.from(document.querySelectorAll('.nav__link'));
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

function updateActiveLink() {
  const offset = 120; // header + some margin
  let currentId = null;

  for (const section of sections) {
    const rect = section.getBoundingClientRect();
    const top = rect.top - offset;
    if (top <= 0) currentId = section.id;
  }

  navLinks.forEach(link => {
    const isActive = currentId && link.getAttribute('href') === `#${currentId}`;
    link.classList.toggle('is-active', isActive);
  });
}

// Init
updateHeaderOnScroll();
updateActiveLink();
window.addEventListener('scroll', () => {
  updateHeaderOnScroll();
  updateActiveLink();
});
window.addEventListener('resize', updateActiveLink);