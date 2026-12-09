const langButton = document.querySelector('.lang-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function setLanguage(language) {
  const en = language === 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-ar][data-en]').forEach((el) => {
    el.textContent = en ? el.dataset.en : el.dataset.ar;
  });
  const buttonLabel = langButton?.querySelector('span');
  if (buttonLabel) buttonLabel.textContent = en ? 'AR' : 'EN';
  document.title = en
    ? 'Omar Mubarak Abdullah | Finance Manager'
    : 'عمر مبارك عبدالله | مدير مالي';
  localStorage.setItem('cv-language', language);
}

langButton?.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

menuButton?.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});

navLinks?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    navLinks?.classList.remove('open');
    menuButton?.setAttribute('aria-expanded', 'false');
  }
});

setLanguage(localStorage.getItem('cv-language') || 'ar');

// Scroll progress indicator
const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);

// Back-to-top control
const backToTop = document.createElement('button');
backToTop.className = 'back-to-top';
backToTop.type = 'button';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.textContent = '↑';
document.body.append(backToTop);

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function updateScrollUi() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const percent = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  progress.style.width = `${percent}%`;
  backToTop.classList.toggle('visible', window.scrollY > 500);
}

window.addEventListener('scroll', updateScrollUi, { passive: true });
updateScrollUi();

// Subtle entrance motion for content sections
const revealTargets = document.querySelectorAll('.section, .metrics-grid, .portrait-wrap');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  revealTargets.forEach((element) => element.classList.add('reveal'));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((element) => observer.observe(element));
}

// Highlight the current navigation section
const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...document.querySelectorAll('.nav-links a[href^="#"]')];

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((anchor) => {
        anchor.classList.toggle('active', anchor.getAttribute('href') === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: '-35% 0px -55%', threshold: 0 });
  sections.forEach((section) => navObserver.observe(section));
}

// Convert the unavailable cv.html link into a reliable print/PDF action
const downloadButton = document.querySelector('.download-btn');
if (downloadButton) {
  downloadButton.removeAttribute('href');
  downloadButton.setAttribute('role', 'button');
  downloadButton.setAttribute('tabindex', '0');
  downloadButton.setAttribute('aria-label', 'Print or save CV as PDF');

  const printCV = () => window.print();
  downloadButton.addEventListener('click', (event) => {
    event.preventDefault();
    printCV();
  });
  downloadButton.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      printCV();
    }
  });
}
