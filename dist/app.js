const body = document.body;
if (!window.location.hash) window.scrollTo(0, 0);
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
    const subject = form.dataset.formType || 'Kërkesë nga faqja';
    const url = `mailto:bruno.ebctech@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`;
    form.querySelector('.form-status').textContent = 'Po hapet aplikacioni juaj i emailit…';
    window.location.href = url;
  });
});

const catalogue = [
  {
    brand: 'EBC Sample',
    model: 'TC 80-12',
    condition: 'new',
    type: 'hammerhead',
    typeLabel: 'Hammerhead',
    year: 2025,
    capacity: '12 t',
    height: '60 m',
    jib: '80 m',
    image: 'assets/images/crane-sample-tc-80-12.png',
  },
  {
    brand: 'EBC Sample',
    model: 'FT 70-10',
    condition: 'used',
    type: 'flat-top',
    typeLabel: 'Flat-top',
    year: 2021,
    capacity: '10 t',
    height: '55 m',
    jib: '70 m',
    image: 'assets/images/crane-sample-ft-70-10.png',
  },
  {
    brand: 'EBC Sample',
    model: 'LJ 60-16',
    condition: 'used',
    type: 'luffing',
    typeLabel: 'Luffing-jib',
    year: 2019,
    capacity: '16 t',
    height: '50 m',
    jib: '60 m',
    image: 'assets/images/crane-sample-lj-60-16.png',
  },
];
const filterElements = [...document.querySelectorAll('[data-filter]')];
const catalogueGrid = document.querySelector('[data-catalogue-grid]');
const catalogueEmpty = document.querySelector('[data-catalogue-empty]');

function renderCatalogue() {
  const filters = Object.fromEntries(filterElements.map((element) => [element.dataset.filter, element.value]));
  const filtered = catalogue.filter((item) => {
    const conditionMatches = filters.condition === 'all' || item.condition === filters.condition;
    const typeMatches = filters.type === 'all' || item.type === filters.type;
    const yearMatches = filters.year === 'all' || (filters.year === '2020+' ? item.year >= 2020 : item.year >= 2015);
    return conditionMatches && typeMatches && yearMatches;
  });

  catalogueGrid.innerHTML = filtered.map((item, index) => `
    <article class="catalogue-card" style="--card-index: ${index}">
      <div class="catalogue-card__media">
        <img src="${item.image}" alt="Model demonstrues ${item.model}" loading="lazy" />
        <span>Model demonstrues</span>
      </div>
      <div class="catalogue-card__body">
        <p class="catalogue-card__meta">${item.condition === 'new' ? 'I ri' : 'I përdorur'} · ${item.year} · ${item.typeLabel}</p>
        <h3>${item.brand} ${item.model}</h3>
        <ul class="catalogue-card__specs">
          <li><span>Kapaciteti</span><strong>${item.capacity}</strong></li>
          <li><span>Lartësia</span><strong>${item.height}</strong></li>
          <li><span>Krahu</span><strong>${item.jib}</strong></li>
        </ul>
        <div class="catalogue-card__footer">
          <strong>Çmimi sipas kërkesës</strong>
          <button class="catalogue-card__action" type="button" data-sample-quote="${item.brand} ${item.model}">Kërko ofertë</button>
        </div>
      </div>
    </article>
  `).join('');
  catalogueEmpty.hidden = filtered.length > 0;
}

filterElements.forEach((element) => element.addEventListener('change', renderCatalogue));
document.querySelector('[data-reset-filters]').addEventListener('click', () => {
  filterElements.forEach((element) => { element.value = 'all'; });
  renderCatalogue();
});
renderCatalogue();

catalogueGrid.addEventListener('click', (event) => {
  const button = event.target.closest('[data-sample-quote]');
  if (!button) return;
  quoteContext.value = `Model demonstrues: ${button.dataset.sampleQuote}`;
  modal.showModal();
});
