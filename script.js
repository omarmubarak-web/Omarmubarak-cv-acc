const langButton = document.querySelector('.lang-toggle');
const themeButton = document.querySelector('.theme-toggle');
const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

// Keep the existing portrait image and its gentle sway; do not rotate photos.
const portraitMotion = document.createElement('link');
portraitMotion.rel = 'stylesheet';
portraitMotion.href = 'portrait-motion.css';
document.head.append(portraitMotion);

// Add the responsive employer-logo showcase styles and warm daylight palette.
const companyStyles = document.createElement('link');
companyStyles.rel = 'stylesheet';
companyStyles.href = 'company-logos.css';
document.head.append(companyStyles);
const themeStyles = document.createElement('link');
themeStyles.rel = 'stylesheet';
themeStyles.href = 'theme.css';
document.head.append(themeStyles);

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
        <p class="companies-hint" data-ar="اضغط على شعار الشركة لعرض الخبرات المرتبطة بها" data-en="Select a company logo to view the related experience">اضغط على شعار الشركة لعرض الخبرات المرتبطة بها</p>
      </div>
      <div class="company-logos" aria-label="Companies">
        <button class="company-logo" type="button" data-company="mushtraiyati" aria-expanded="false" aria-controls="company-experience" aria-label="عرض خبرة شركة مشترياتي">
          <img src="assets/companies/mushtraiyati.svg" alt="مشترياتي — Mushtraiyati" loading="lazy">
        </button>
        <button class="company-logo" type="button" data-company="premier" aria-expanded="false" aria-controls="company-experience" aria-label="عرض خبرة شركة بريمير">
          <img src="assets/companies/premier.svg" alt="Premier" loading="lazy">
        </button>
        <button class="company-logo" type="button" data-company="elsafwa" aria-expanded="false" aria-controls="company-experience" aria-label="عرض خبرة شركة الصفوة للسيارات">
          <img src="assets/companies/elsafwa.svg" alt="شركة الصفوة للسيارات — Elsafwa Automotive Company" loading="lazy">
        </button>
      </div>
      <div class="company-experience" id="company-experience" role="region" aria-live="polite" aria-labelledby="company-experience-title" hidden></div>
    </div>`;
  experienceSection.insertAdjacentElement('afterend', companies);
}

const companyExperienceData = {
  mushtraiyati: {
    name: ['شركة مشترياتي للتسويق الإلكتروني', 'Mushtraiyati E-Commerce Marketing'],
    location: ['الرياض', 'Riyadh'],
    role: ['المدير المالي', 'Finance Manager'],
    period: ['مايو 2023 – أغسطس 2026', 'May 2023 – August 2026'],
    highlights: [
      ['قيادة الإدارة المالية والإشراف على العمليات المحاسبية والمالية.', 'Led the finance function and oversaw accounting and financial operations.'],
      ['إعداد الموازنات السنوية والتوقعات المالية ودراسات الجدوى.', 'Prepared annual budgets, financial forecasts, and feasibility studies.'],
      ['تطوير الرقابة الداخلية والحوكمة وإدارة التدفقات النقدية ورأس المال العامل.', 'Strengthened internal controls and governance; managed cash flow and working capital.'],
      ['الإشراف على الزكاة والضرائب والامتثال، وإعداد التقارير التحليلية للإدارة العليا.', 'Oversaw Zakat, tax, and regulatory compliance and delivered management analysis.'],
      ['كشف ومعالجة ثغرات الرقابة والتسربات في المبيعات والتحصيل والمشتريات والمخزون.', 'Identified and addressed control gaps and leakage across sales, collections, purchasing, and inventory.'],
      ['تحسين رقابة المستودعات وربطها بالأنظمة، ورفع دقة البيانات وتقليل فروقات المخزون والهدر.', 'Improved warehouse controls and system integration, data accuracy, and inventory variance and waste reduction.']
    ]
  },
  elsafwa: {
    name: ['شركة الصفوة للسيارات — وكيل فولكس فاجن في السودان', 'Elsafwa Automotive Company — Volkswagen dealer in Sudan'],
    location: ['السودان', 'Sudan'],
    role: ['محاسب أول', 'Senior Accountant'],
    period: ['فبراير 2016 – مايو 2018', 'February 2016 – May 2018'],
    highlights: [
      ['إدارة الحسابات العامة والعمليات المالية اليومية.', 'Managed general ledger accounts and daily financial operations.'],
      ['إعداد التسويات البنكية والقيود المحاسبية والتقارير المالية الشهرية.', 'Prepared bank reconciliations, journal entries, and monthly financial reports.'],
      ['متابعة حسابات العملاء والموردين ودعم إعداد القوائم المالية.', 'Managed customer and supplier accounts and supported financial statement preparation.'],
      ['متابعة مخزون السيارات وقطع الغيار وتحليل حركتها.', 'Monitored vehicle and spare-parts inventory and analyzed movements.']
    ]
  },
  premier: {
    name: ['شركة بريمير للمواد الغذائية — Premier', 'Premier Food Company'],
    location: ['', ''],
    role: ['محاسب مبيعات وعملاء | محاسب مدفوعات', 'Sales & Customer Accountant | Payments Accountant'],
    period: ['أبريل 2014 – يناير 2016', 'April 2014 – January 2016'],
    highlights: [
      ['إدارة حسابات المبيعات والعملاء ومتابعة الذمم المدينة والتحصيل.', 'Managed sales and customer accounts, receivables, and collections.'],
      ['إعداد تقارير أعمار الديون والتقارير الدورية للإيرادات والتحصيل.', 'Prepared receivables aging and regular revenue and collection reports.'],
      ['متابعة المدفوعات والموردين ومراجعة الفواتير والتحقق من سلامة الإجراءات المالية.', 'Handled payments and suppliers, reviewed invoices, and checked financial procedures.']
    ]
  }
};

function renderCompanyExperience(key) {
  const panel = document.querySelector('#company-experience');
  const data = companyExperienceData[key];
  if (!panel || !data) return;

  const isEnglish = document.documentElement.lang === 'en';
  const index = isEnglish ? 1 : 0;
  const heading = document.createElement('h3');
  heading.id = 'company-experience-title';
  heading.textContent = data.name[index];
  const role = document.createElement('p');
  role.className = 'company-experience-role';
  role.textContent = data.role[index];
  const meta = document.createElement('p');
  meta.className = 'company-experience-meta';
  meta.textContent = [data.period[index], data.location[index]].filter(Boolean).join(' · ');
  const list = document.createElement('ul');
  list.className = 'company-experience-list';
  data.highlights.forEach(([arabic, english]) => {
    const item = document.createElement('li');
    item.textContent = isEnglish ? english : arabic;
    list.append(item);
  });
  panel.replaceChildren(heading, role, meta, list);
  panel.hidden = false;
}

const companyLogos = document.querySelector('.company-logos');
companyLogos?.addEventListener('click', (event) => {
  const button = event.target.closest('.company-logo');
  if (!button) return;
  const panel = document.querySelector('#company-experience');
  const alreadyOpen = button.getAttribute('aria-expanded') === 'true';
  companyLogos.querySelectorAll('.company-logo').forEach((logo) => {
    logo.setAttribute('aria-expanded', 'false');
    logo.classList.remove('selected');
  });
  if (alreadyOpen) {
    panel.hidden = true;
    panel.replaceChildren();
    return;
  }
  button.setAttribute('aria-expanded', 'true');
  button.classList.add('selected');
  renderCompanyExperience(button.dataset.company);
});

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
  const selectedCompany = document.querySelector('.company-logo[aria-expanded="true"]');
  if (selectedCompany) renderCompanyExperience(selectedCompany.dataset.company);
  updateThemeButtonLabel();
  localStorage.setItem('cv-language', language);
}

langButton?.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

function setTheme(theme) {
  const light = theme === 'light';
  if (light) document.documentElement.dataset.theme = 'light';
  else delete document.documentElement.dataset.theme;
  localStorage.setItem('cv-theme', light ? 'light' : 'dark');
  updateThemeButtonLabel();
}

function updateThemeButtonLabel() {
  if (!themeButton) return;
  const light = document.documentElement.dataset.theme === 'light';
  const en = document.documentElement.lang === 'en';
  themeButton.setAttribute('aria-label', light
    ? (en ? 'Switch to dark mode' : 'التبديل إلى الوضع الليلي')
    : (en ? 'Switch to light mode' : 'التبديل إلى الوضع النهاري'));
  themeButton.title = light
    ? (en ? 'Switch to dark mode' : 'التبديل إلى الوضع الليلي')
    : (en ? 'Switch to light mode' : 'التبديل إلى الوضع النهاري');
  const icon = themeButton.querySelector('.theme-icon');
  if (icon) icon.textContent = light ? '☾' : '☀';
}

themeButton?.addEventListener('click', () => {
  setTheme(document.documentElement.dataset.theme === 'light' ? 'dark' : 'light');
});
setTheme(localStorage.getItem('cv-theme') || 'dark');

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
