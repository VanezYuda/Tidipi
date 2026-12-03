export function initScrollspy() {
  const sections = [...document.querySelectorAll('#main-content > section[id]')];
  const menuLinks = [...document.querySelectorAll('tidipi-navbar .main-nav a[href^="#"]')];
  const header = document.querySelector('tidipi-navbar .site-header');

  if (!sections.length || !menuLinks.length || !header) return;

  const setActiveLink = (sectionId) => {
    menuLinks.forEach((link) => {
      if (link.hash === `#${sectionId}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver((entries) => {
    const visibleSections = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

    if (visibleSections[0]) setActiveLink(visibleSections[0].target.id);
  }, {
    root: null,
    rootMargin: `-${header.offsetHeight + 12}px 0px -55% 0px`,
    threshold: 0,
  });

  sections.forEach((section) => observer.observe(section));

  const initialSection = location.hash.slice(1) || sections[0].id;
  setActiveLink(initialSection);
}
