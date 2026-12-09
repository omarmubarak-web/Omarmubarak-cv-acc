const langButton = document.querySelector('.lang-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Load portrait motion and the crossfade between both profile photos.
const portraitMotion = document.createElement('link');
portraitMotion.rel = 'stylesheet';
portraitMotion.href = 'portrait-motion.css';
document.head.append(portraitMotion);

// Add a compact, responsive showcase for the employer logos.
const companyStyles = document.createElement('link');
companyStyles.rel = 'stylesheet';
companyStyles.href = 'company-logos.css';
document.head.append(companyStyles);

const experienceSection = document.querySelector('.experience-section');
if (experienceSection && !document.querySelector('.companies-section')) {
  const companies = document.createElement('section');
  companies.className = 'companies-section';
  companies.setAttribute('aria-labelledby', 'companies-title');
  companies.innerHTML = `
    <div class="container">
      <div class="companies-heading">
        <p class="eyebrow"><i></i><b data-ar="محطات مهنية" data-en="Career highlights">محطات مهنية</b></p>
        <h2 id="companies-title" data-ar="شركات ساهمت في مسيرتي" data-en="Organizations in my career">شركات ساهمت في مسيرتي</h2>
      </div>
      <div class="company-logos" aria-label="Companies">
        <div class="company-logo"><img src="assets/companies/mushtraiyati.svg" alt="مشترياتي — Mushtraiyati" loading="lazy"></div>
        <div class="company-logo"><img src="assets/companies/premier.svg" alt="Premier" loading="lazy"></div>
        <div class="company-logo"><img src="assets/companies/elsafwa.svg" alt="شركة الصفوة للسيارات — Elsafwa Automotive Company" loading="lazy"></div>
      </div>
    </div>`;
  experienceSection.insertAdjacentElement('afterend', companies);
}

const portraitFrame = document.querySelector('.portrait-frame');
const firstPortrait = portraitFrame?.querySelector('img');
if (portraitFrame && firstPortrait) {
  firstPortrait.classList.add('portrait-slide', 'portrait-slide-first');
  firstPortrait.fetchPriority = 'high';

  const secondPortrait = document.createElement('img');
  secondPortrait.className = 'portrait-slide portrait-slide-second';
  secondPortrait.src = '%D8%B5%D9%88%D8%B1%D8%A9%20%D8%B4%D8%AE%D8%B5%D9%8A%D8%A9%20-%20%D8%B9%D9%85%D8%B1%20%D9%85%D8%A8%D8%A7%D8%B1%D9%83%202026.jpeg';
  secondPortrait.alt = '';
  secondPortrait.setAttribute('aria-hidden', 'true');
  secondPortrait.loading = 'lazy';
  portraitFrame.append(secondPortrait);
}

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

const progress = document.createElement('div');
progress.className = 'scroll-progress';
progress.setAttribute('aria-hidden', 'true');
document.body.prepend(progress);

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
