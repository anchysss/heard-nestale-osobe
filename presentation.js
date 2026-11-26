const translated = [...document.querySelectorAll('[data-en]')].map(element => ({
  element,
  en: element.dataset.en,
  sr: element.textContent,
}));
const scene = document.querySelector('.mobile-scene');
const sceneAlt = { sr: scene.alt, en: scene.dataset.altEn };
const navigation = document.querySelector('nav');
const languages = [...document.querySelectorAll('[data-lang]')];
for (const button of languages) {
  button.addEventListener('click', () => {
    const language = button.dataset.lang;
    document.documentElement.lang = language === 'sr' ? 'sr-Latn' : 'en';
    document.title = language === 'sr' ? 'HEARD / Nestale osobe' : 'HEARD / Missing Persons';
    navigation.setAttribute('aria-label', language === 'sr' ? 'Prezentacija' : 'Presentation');
    scene.alt = sceneAlt[language];
    for (const entry of translated) entry.element.textContent = entry[language];
    for (const choice of languages) choice.setAttribute('aria-pressed', choice === button);
  });
}
