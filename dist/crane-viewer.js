const params = new URLSearchParams(window.location.search);
const condition = params.get('gjendja') === 'used' ? 'used' : 'new';

export function setViewerLinks(family, language) {
  const english = language === 'en';
  const home = english ? '/cranes-for-sale-albania.html' : '/';
  const modelParams = new URLSearchParams({ tipi: family, gjendja: condition });
  if (english) modelParams.set('lang', 'en');

  const back = document.querySelector('#site-back');
  back.href = home + (condition === 'used' ? '?gjendja=used' : '') + '#vincat';
  back.textContent = english ? 'Back to crane types' : 'Kthehu te llojet e vinçave';
  document.querySelector('#models').href = `/modelet.html?${modelParams}`;
  document.querySelector('#quote').href = home + '#kerko-oferte';
}
