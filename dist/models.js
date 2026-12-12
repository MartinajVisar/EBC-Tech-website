const craneFamilies = {
  kulle: {
    eyebrow: 'Vinça kullë',
    title: 'Vinça kullë',
    description: 'Kulla mbetet e palëvizshme, ndërsa pjesa e sipërme rrotullohet dhe ngarkesa lëviz përgjatë krahut horizontal.',
    best: 'kantierë të mëdhenj, pallate dhe ndërtime shumëkatëshe.',
    illustration: 'tower',
    image: 'crane-sample-tc-80-12.png',
    models: [
      ['RGT 35-11', '2,0 T'], ['RGT 40-14', '2,0 T | 4,0 T'], ['RGT 46-12', '2,5 T | 4,0 T | 5,5 T'],
      ['RGT 52-6.13', '3,0 T | 6,0 T'], ['RGT 55-6.14', '3,0 T | 6,0 T'], ['RGT 60-8.15', '4,0 T | 8,0 T'],
      ['RGT 60-8.20', '4,0 T | 8,0 T'], ['RGT 60-10.20', '5,0 T | 10,0 T'], ['RGT 65-8.15', '4,0 T | 8,0 T'],
      ['RGT 65-8.24', '4,0 T | 8,0 T'], ['RGT 65-10.24', '5,0 T | 10,0 T'], ['RGT 70-12.28', '6,0 T | 12,0 T'],
      ['RGT 70-26', '6,0 T | 12,0 T'], ['RGT 75-16.33', '8,0 T | 16,0 T'], ['RGT 80-16.29', '8,0 T | 16,0 T'],
    ],
  },
  vetemontues: {
    eyebrow: 'Montim i shpejtë',
    title: 'Vinça vetëmontues',
    description: 'Shpalosen dhe montohen me sistem të integruar mekanik ose hidraulik, zakonisht pa nevojën e një vinçi ndihmës.',
    best: 'projekte më të vogla, hapësira kompakte dhe instalim të shpejtë.',
    illustration: 'self',
    image: 'crane-self-erecting-site.png',
    models: [
      ['HTG 321', 'Specifikime sipas kërkesës'], ['HTG 323', 'Specifikime sipas kërkesës'], ['HTG 352', 'Specifikime sipas kërkesës'],
      ['HTG 420', 'Specifikime sipas kërkesës'], ['HTG 422', 'Specifikime sipas kërkesës'], ['TG 302', 'Specifikime sipas kërkesës'],
      ['TG 270', 'Specifikime sipas kërkesës'], ['TG 45S', 'Specifikime sipas kërkesës'], ['TG 180', 'Specifikime sipas kërkesës'],
      ['TG 221', 'Specifikime sipas kërkesës'], ['TG 222', 'Specifikime sipas kërkesës'], ['TG 240', 'Specifikime sipas kërkesës'],
      ['TG 241', 'Specifikime sipas kërkesës'], ['TG 242', 'Specifikime sipas kërkesës'], ['TG 250', 'Specifikime sipas kërkesës'],
      ['TG 271', 'Specifikime sipas kërkesës'], ['TG 272', 'Specifikime sipas kërkesës'],
    ],
  },
  luffing: {
    eyebrow: 'Luffing-jib',
    title: 'Vinça me krah të pjerrët',
    description: 'Krahu ngrihet dhe ulet për të ndryshuar rrezen horizontale dhe për të punuar me saktësi në hapësira të kufizuara.',
    best: 'ndërtime të larta, kantierë të ngushtë dhe zona me disa vinça pranë.',
    illustration: 'luffing',
    image: 'crane-sample-lj-60-16.png',
    models: [
      ['L160-50', 'Specifikime sipas kërkesës'], ['LC20-10', 'Specifikime sipas kërkesës'], ['LHC35-10', '2,0 T'],
      ['LHC20-15', '2,2 T'], ['LHC45-21', '8,0 T'], ['LHC50-26', '10 T'], ['LHC40-30SL', '6,0 T'], ['LHC40-16SL', '4,0 T'],
    ],
  },
};

function craneDrawing(type, index) {
  const gridId = `technical-grid-${index}`;
  const common = `
    <defs><pattern id="${gridId}" width="18" height="18" patternUnits="userSpaceOnUse"><path d="M18 0H0V18" fill="none" stroke="currentColor" stroke-opacity=".08"/></pattern></defs>
    <rect width="320" height="180" fill="url(#${gridId})"/>
    <path d="M28 153H292" stroke="currentColor" stroke-opacity=".18"/>
  `;
  if (type === 'self') {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Ilustrim i vinçit vetëmontues">${common}
      <g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M62 148H135M74 148V132H124V148M82 132L116 132M89 132V67M111 132V67M89 70H111L101 49Z"/>
        <path d="M100 52L274 66M102 64L274 66M100 52L142 64L182 58L224 65L263 60"/>
        <path d="M225 65V113M218 113H232" stroke-width="3"/>
      </g><circle cx="82" cy="151" r="7"/><circle cx="117" cy="151" r="7"/><circle cx="100" cy="52" r="7" fill="var(--orange)"/>
    </svg>`;
  }
  if (type === 'luffing') {
    return `<svg viewBox="0 0 320 180" role="img" aria-label="Ilustrim i vinçit luffing">${common}
      <g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M106 153V60M130 153V60M106 75L130 94M130 75L106 94M106 112L130 131M130 112L106 131"/>
        <path d="M118 61L247 20M118 73L247 20M129 61L170 53L201 35L235 31"/>
        <path d="M247 20V106M240 106H254M118 60L72 72" stroke-width="3"/>
      </g><path d="M94 153H142" stroke="currentColor" stroke-width="8"/><circle cx="118" cy="61" r="8" fill="var(--orange)"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 320 180" role="img" aria-label="Ilustrim i vinçit kullë">${common}
    <g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M114 153V52M138 153V52M114 68L138 86M138 68L114 86M114 103L138 121M138 103L114 121"/>
      <path d="M126 49H286M126 63H286M126 49L158 63L192 49L226 63L260 49L286 63M126 49L48 67M126 63L48 67"/>
      <path d="M222 63V117M215 117H229" stroke-width="3"/>
    </g><path d="M102 153H150" stroke="currentColor" stroke-width="8"/><circle cx="126" cy="56" r="8" fill="var(--orange)"/>
  </svg>`;
}

const params = new URLSearchParams(window.location.search);
const typeKey = craneFamilies[params.get('tipi')] ? params.get('tipi') : 'kulle';
const condition = params.get('gjendja') === 'used' ? 'used' : 'new';
const family = craneFamilies[typeKey];
const whatsappNumber = '355682891479';
const conditionLabel = condition === 'used' ? 'i përdorur' : 'i ri';
const canonicalUrl = `https://ebc-tech.al/modelet.html?tipi=${typeKey}`;
const seoTitle = `${family.title} - EBC Tech`;
const seoDescription = `${family.title} nga EBC Tech. Shikoni modelet, kapacitetet dhe kërkoni informacion për vinçat e disponueshëm.`;
const seoImage = `https://ebc-tech.al/assets/images/${family.image}`;

function whatsappLink(message) {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

document.title = seoTitle;
document.querySelector('[data-seo-canonical]').href = canonicalUrl;
document.querySelectorAll('[data-seo-title]').forEach((element) => element.setAttribute('content', seoTitle));
document.querySelectorAll('[data-seo-description]').forEach((element) => element.setAttribute('content', seoDescription));
document.querySelectorAll('[data-seo-url]').forEach((element) => element.setAttribute('content', canonicalUrl));
document.querySelectorAll('[data-seo-image]').forEach((element) => element.setAttribute('content', seoImage));
document.querySelector('[data-models-eyebrow]').textContent = family.eyebrow;
document.querySelector('[data-models-title]').textContent = family.title;
document.querySelector('[data-models-description]').textContent = family.description;
document.querySelector('[data-models-best]').textContent = family.best;
document.querySelector('[data-models-state]').textContent = condition === 'used' ? 'Modele të përdorura' : 'Modele të reja';
document.querySelector('[data-models-count]').textContent = family.models.length;
document.querySelector('[data-year]').textContent = new Date().getFullYear();

const modelCards = family.models.map(([name, capacity], index) => {
  const message = `Përshëndetje EBC Tech, kërkoj më shumë informacion për modelin ${name}, ${family.title}, ${conditionLabel}.`;
  return `
  <article class="model-card" style="--model-index:${index}">
    <div class="model-card__art model-card__art--${family.illustration}">${craneDrawing(family.illustration, index)}</div>
    <div class="model-card__content">
      <p>${condition === 'used' ? 'I përdorur' : 'I ri'} · ${family.eyebrow}</p>
      <h2>${name}</h2>
      <span>${capacity}</span>
      <a class="model-card__request" href="${whatsappLink(message)}" target="_blank" rel="noreferrer">Kërko informacion</a>
    </div>
  </article>
  `;
}).join('');

const generalMessage = `Përshëndetje EBC Tech, po kërkoj një ${family.title.toLowerCase()}, por nuk e gjeta modelin që më nevojitet. A mund të më ndihmoni?`;
const enquiryCard = `
  <article class="model-enquiry-card" style="--model-index:${family.models.length}">
    <div class="model-enquiry-card__symbol" aria-hidden="true">?</div>
    <p>Po kërkoni diçka tjetër?</p>
    <h2>Nuk gjetët modelin që kërkonit?</h2>
    <span>Na tregoni kapacitetin, lartësinë ose konfigurimin që ju nevojitet.</span>
    <a href="${whatsappLink(generalMessage)}" target="_blank" rel="noreferrer">Na shkruani në WhatsApp</a>
  </article>
`;

document.querySelector('[data-model-grid]').innerHTML = modelCards + enquiryCard;

const menuToggle = document.querySelector('.menu-toggle');
const mobileMenu = document.querySelector('.mobile-menu');
menuToggle.addEventListener('click', () => {
  const open = !document.body.classList.contains('menu-open');
  document.body.classList.toggle('menu-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  mobileMenu.setAttribute('aria-hidden', String(!open));
});
mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => document.body.classList.remove('menu-open')));
