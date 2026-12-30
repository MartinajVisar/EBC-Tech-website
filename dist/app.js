const body = document.body;
const english = document.documentElement.lang === 'en';
if (!window.location.hash) window.scrollTo(0, 0);

const otherLanguage = document.querySelector('.language-selector a:not([aria-current])');
function syncLanguageLink() {
  const destination = new URL(otherLanguage.href);
  destination.hash = window.location.hash;
  otherLanguage.href = destination.href;
}
syncLanguageLink();
window.addEventListener('hashchange', syncLanguageLink);
const header = document.querySelector('[data-header]');
const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
const progress = document.querySelector('.scroll-progress i');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

window.setTimeout(() => body.classList.add('is-loaded'), reducedMotion ? 0 : 250);

document.querySelector('[data-year]').textContent = new Date().getFullYear();

function setMenu(open) {
  body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
}

menuToggle.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') setMenu(false);
});

function updateScrollUI() {
  const top = window.scrollY;
  const total = document.documentElement.scrollHeight - window.innerHeight;
  header.classList.toggle('is-scrolled', top > 30);
  progress.style.transform = `scaleX(${total > 0 ? top / total : 0})`;
  if (!reducedMotion) {
    document.querySelectorAll('[data-parallax]').forEach((element) => {
      const speed = Number(element.dataset.parallax || 0);
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) {
        element.style.transform = `translate3d(0, ${(rect.top - window.innerHeight / 2) * speed}px, 0)`;
      }
    });
  }
}

updateScrollUI();
window.addEventListener('scroll', updateScrollUI, { passive: true });

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
);

document.querySelectorAll('.reveal, .reveal-words, .image-reveal').forEach((element) => revealObserver.observe(element));

document.querySelectorAll('.accordion details').forEach((item) => {
  item.addEventListener('toggle', () => {
    if (!item.open) return;
    document.querySelectorAll('.accordion details').forEach((other) => {
      if (other !== item) other.open = false;
    });
  });
});

const modal = document.querySelector('[data-quote-modal]');
const quoteContext = modal.querySelector('[data-quote-context]');

document.querySelectorAll('[data-open-quote]').forEach((button) => {
  button.addEventListener('click', () => {
    quoteContext.value = button.dataset.openQuote;
    modal.showModal();
  });
});

document.querySelector('[data-close-quote]').addEventListener('click', () => modal.close());
modal.addEventListener('click', (event) => {
  const rect = modal.getBoundingClientRect();
  const outside = event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom;
  if (outside) modal.close();
});

document.querySelectorAll('[data-mail-form]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [];
    for (const [key, value] of data.entries()) {
      if (String(value).trim()) lines.push(`${key.charAt(0).toUpperCase() + key.slice(1)}: ${String(value).trim()}`);
    }
    const subject = form.dataset.formType || (english ? 'Website enquiry' : 'Kërkesë nga faqja');
    const url = `mailto:info@ebc-tech.al?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    form.querySelector('.form-status').textContent = english ? 'Opening your email app…' : 'Po hapet aplikacioni juaj i emailit…';
    window.location.href = url;
  });
});

const conditionButtons = [...document.querySelectorAll('[data-condition-value]')];
const modelLinks = [...document.querySelectorAll('[data-model-link]')];
const viewerLinks = [...document.querySelectorAll('[data-viewer-link]')];
// Warm only the selected renderer, without executing it on the homepage.
if (!navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || '')) {
  viewerLinks.forEach((link) => {
    let timer;
    function warmViewer() {
      const family = new URL(link.href).pathname.match(/^\/vinc-(kulle|vetemontues|luffing)\.html$/)?.[1];
      if (!family || link.dataset.warmed) return;
      const hint = document.createElement('link');
      hint.rel = 'prefetch';
      hint.as = 'script';
      hint.href = `/assets/viewers/${family}.js`;
      document.head.append(hint);
      link.dataset.warmed = 'true';
    }
    link.addEventListener('pointerenter', () => { timer = setTimeout(warmViewer, 120); });
    link.addEventListener('pointerleave', () => clearTimeout(timer));
    link.addEventListener('focus', warmViewer);
  });
}
const conditionStatuses = [...document.querySelectorAll('[data-condition-status]')];

function setCatalogueCondition(condition) {
  conditionButtons.forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.conditionValue === condition));
  });
  conditionStatuses.forEach((status) => {
    status.textContent = english
      ? (condition === 'used' ? 'Used models' : 'New models')
      : (condition === 'used' ? 'Modele të përdorura' : 'Modele të reja');
  });
  modelLinks.forEach((link) => {
    const params = new URLSearchParams({ tipi: link.dataset.modelLink, gjendja: condition });
    if (english) params.set('lang', 'en');
    link.href = `modelet.html?${params}`;
  });
  viewerLinks.forEach((link) => {
    const url = new URL(link.href);
    url.searchParams.set('gjendja', condition);
    link.href = url.href;
  });
}

conditionButtons.forEach((button) => {
  button.addEventListener('click', () => setCatalogueCondition(button.dataset.conditionValue));
});
const requestedCondition = new URLSearchParams(window.location.search).get('gjendja');
setCatalogueCondition(requestedCondition === 'used' ? 'used' : 'new');
