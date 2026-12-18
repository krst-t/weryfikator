import type { WebContent } from './types'

/** Sprawa „Puma pod miastem”: prawdziwe, ale nieczytelne zdjęcie i brak drugiego świadka. */

const ARTYKUL = 'kamieniec24.pl/2026/12/17/puma-pod-miastem'
const LESNICY = 'kamieniec.lasy.gov.pl/aktualnosci/zwierze-przy-lesnej'
const POLICJA = 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/zwierze-lesna'

export const puma: WebContent = {
  sites: [
    { host: 'kamieniec.lasy.gov.pl', name: 'Nadleśnictwo Kamieniec', tagline: 'Lasy Państwowe', color: '#2e7d32', font: 'sans' },
    { host: 'minizoo-kamieniec.pl', name: 'Mini Zoo „Zielona Polana”', tagline: 'Kamieniec Nadrzeczny', color: '#ef6c00', font: 'sans' },
    { host: 'gazeta-pojezierze.pl', name: 'Gazeta Pojezierza', tagline: 'Wiadomości z Pojezierza', color: '#00838f', font: 'serif' },
  ],
  results: [
    {
      url: ARTYKUL,
      title: 'Puma pod Kamieńcem? Czytelnik przysłał zdjęcie',
      date: '3 godz. temu',
      snippet: 'Pan Leszek z ul. Leśnej sfotografował „dużego kota” na skraju lasu. Sprawdzamy, co mówią leśnicy i policja.',
      keywords: ['puma', 'kot', 'zwierz', 'drapiezn', 'las', 'lesn', 'kamien', 'zdjec'],
    },
    {
      url: LESNICY,
      title: 'Duże zwierzę przy ul. Leśnej – komunikat Nadleśnictwa Kamieniec',
      date: '2 godz. temu',
      snippet: 'Leśnicy sprawdzili miejsce ze zdjęcia. Ślady są niewyraźne, ustawiliśmy fotopułapki.',
      keywords: ['puma', 'zwierz', 'las', 'lesn', 'nadlesnictw', 'lesnicy', 'slad', 'fotopulap', 'kot', 'drapiezn', 'kamien'],
      anchor: 'google:kamieniec.lasy.gov.pl/aktualnosci/zwierze-przy-lesnej',
    },
    {
      url: POLICJA,
      title: 'Duże zwierzę przy ul. Leśnej – brak innych zgłoszeń – KPP Kamieniec',
      date: '1 godz. temu',
      snippet: 'Do policji i urzędu miasta nie wpłynęło żadne inne zgłoszenie dużego zwierzęcia w tej okolicy.',
      keywords: ['puma', 'zwierz', 'polic', 'zglosz', 'lesn', 'kot', 'kamien', 'drapiezn'],
    },
    {
      url: 'minizoo-kamieniec.pl/komunikat',
      title: 'Wszystkie nasze zwierzęta są na miejscu – Mini Zoo „Zielona Polana”',
      date: '2 godz. temu',
      snippet: 'W związku z pytaniami: z naszego zoo nie uciekło żadne zwierzę. Nasza puma Luna jest w wybiegu.',
      keywords: ['puma', 'zoo', 'zwierz', 'uciek', 'kot', 'kamien', 'minizoo'],
      anchor: 'google:minizoo-kamieniec.pl/komunikat',
    },
    {
      url: 'gazeta-pojezierze.pl/2021/08/puma-widziana',
      title: 'Puma widziana koło Mrągowa? Mieszkańcy pokazują nagrania',
      date: '19 sie 2021',
      snippet: 'Kilka osób zgłosiło, że widziało dużego kota przy drodze. Policja apeluje o ostrożność.',
      keywords: ['puma', 'kot', 'zwierz', 'widzian', 'drapiezn'],
    },
  ],
  pages: [
    {
      url: ARTYKUL,
      title: 'Puma pod Kamieńcem? – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 17 grudnia 2026, 8:05 · Ewa Malinowska' },
        { t: 'h1', text: 'Puma pod Kamieńcem? Czytelnik przysłał zdjęcie' },
        { t: 'lead', text: 'Pan Leszek z ul. Leśnej wczoraj po południu sfotografował „dużego kota” na skraju lasu. Zdjęcie publikujemy w oryginale.' },
        { t: 'img', art: 'puma', file: 'puma_lesna.jpg', caption: 'Zdjęcie czytelnika z 16 grudnia. Fot. Leszek K.' },
        { t: 'p', text: '„Był większy od psa sąsiada, miał długi ogon. Zniknął w lesie po kilku sekundach” – mówi nasz czytelnik.' },
        {
          t: 'p',
          text: 'Przyrodnik Jan Borek z Towarzystwa Przyjaciół Przyrody ostrożnie: „Na tym zdjęciu to może być równie dobrze duży kot domowy. Nie da się tego rozstrzygnąć”.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/puma-pod-miastem:przyrodnik',
        },
        { t: 'note', text: 'Widziałeś coś podobnego? Napisz do nas: redakcja@kamieniec24.pl' },
      ],
    },
    {
      url: LESNICY,
      title: 'Duże zwierzę przy ul. Leśnej – Nadleśnictwo Kamieniec',
      blocks: [
        { t: 'meta', text: 'Aktualności · 17.12.2026' },
        { t: 'h1', text: 'Duże zwierzę przy ul. Leśnej' },
        {
          t: 'p',
          text: 'Nasi leśnicy sprawdzili miejsce ze zdjęcia. Ślady na błocie są niewyraźne i nie pozwalają ustalić gatunku. Ustawiliśmy w okolicy trzy fotopułapki.',
          anchor: 'strona:kamieniec.lasy.gov.pl/aktualnosci/zwierze-przy-lesnej:slady',
        },
        { t: 'p', text: 'Puma nie występuje dziko w Polsce. Jeśli zobaczysz duże zwierzę, nie podchodź do niego i zadzwoń pod numer 112.' },
      ],
    },
    {
      url: POLICJA,
      title: 'Duże zwierzę przy ul. Leśnej – KPP w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 10:30' },
        { t: 'h1', text: 'Duże zwierzę przy ul. Leśnej – brak innych zgłoszeń' },
        {
          t: 'p',
          text: 'Do dziś do policji i urzędu miasta nie wpłynęło żadne inne zgłoszenie dużego zwierzęcia w okolicy ul. Leśnej. Jedynym źródłem informacji jest zdjęcie opublikowane w mediach.',
          anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/zwierze-lesna:brak-zgloszen',
        },
        { t: 'p', text: 'Patrole w tej okolicy są częstsze. Prosimy o ostrożność i niezbliżanie się do dzikich zwierząt.' },
      ],
    },
    {
      url: 'minizoo-kamieniec.pl/komunikat',
      title: 'Komunikat – Mini Zoo „Zielona Polana”',
      blocks: [
        { t: 'h1', text: 'Wszystkie nasze zwierzęta są na miejscu' },
        {
          t: 'p',
          text: 'W związku z pytaniami mieszkańców: z naszego zoo nie uciekło żadne zwierzę. Nasza puma Luna jest w wybiegu, a opiekunowie sprawdzają ją kilka razy dziennie.',
          anchor: 'strona:minizoo-kamieniec.pl/komunikat:puma-na-miejscu',
        },
        { t: 'note', text: 'Zoo czynne codziennie w godz. 9–16.' },
      ],
    },
    {
      url: 'gazeta-pojezierze.pl/2021/08/puma-widziana',
      title: 'Puma widziana koło Mrągowa? – Gazeta Pojezierza',
      blocks: [
        { t: 'meta', text: 'Region · 19 sierpnia 2021' },
        { t: 'h1', text: 'Puma widziana koło Mrągowa? Mieszkańcy pokazują nagrania' },
        {
          t: 'lead',
          text: 'Kilka osób zgłosiło, że widziało dużego kota przy drodze pod Mrągowem. Policja apeluje o ostrożność.',
          anchor: 'strona:gazeta-pojezierze.pl/2021/08/puma-widziana:lead',
        },
      ],
    },
  ],
  lens: {
    puma: [{ url: ARTYKUL, site: 'Kamieniec24', title: 'Puma pod Kamieńcem? Czytelnik przysłał zdjęcie', date: '17 gru 2026' }],
  },
  tineye: {
    puma: [{ url: ARTYKUL, site: 'kamieniec24.pl', title: 'Puma pod Kamieńcem? – Kamieniec24', firstSeen: '17.12.2026', size: '4000 × 3000' }],
  },
}
