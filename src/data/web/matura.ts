import type { WebContent } from './types'

/** Sprawa „Matura z matematyki znika”: mem z dopiskiem „marzenia” krąży jako oficjalna informacja. */

const POST = 'www.facebook.com/groups/zst-3ti/posts/512'
const MEM = 'x.com/memy_licealne/status/1866110204561022'
const CKE = 'cke.gov.pl/egzamin-maturalny/informator-2027'
const MEN = 'www.gov.pl/web/edukacja/matura-z-matematyki-pozostaje-obowiazkowa'
const PETYCJA = 'naszepetycje.pl/znies-obowiazkowa-matematyke'
const WYWIAD = 'edukacja-dzis.pl/2026/11/wywiad-matematyka-na-maturze'

export const matura: WebContent = {
  sites: [
    { host: 'cke.gov.pl', name: 'Centralna Komisja Egzaminacyjna', color: '#1a237e', font: 'sans' },
    { host: 'edukacja-dzis.pl', name: 'Edukacja Dziś', tagline: 'Portal o szkole', color: '#00838f', font: 'serif' },
  ],
  results: [
    {
      url: CKE,
      title: 'Informator o egzaminie maturalnym od 2027 roku – CKE',
      snippet: 'Przedmioty obowiązkowe na poziomie podstawowym: język polski, matematyka, język obcy nowożytny.',
      keywords: ['matur', 'matemat', 'cke', 'informator', 'obowiazk', 'egzamin', '2027', 'przedmiot'],
      anchor: 'google:cke.gov.pl/egzamin-maturalny/informator-2027',
    },
    {
      url: MEN,
      title: 'Matura z matematyki pozostaje obowiązkowa – Ministerstwo Edukacji',
      date: '1 dzień temu',
      snippet: 'W odpowiedzi na pytania o grafikę krążącą w sieci: ministerstwo nie pracuje nad zniesieniem obowiązkowej matury z matematyki.',
      keywords: ['matur', 'matemat', 'ministerstw', 'edukac', 'obowiazk', 'zniesien', 'grafik', '2027'],
      anchor: 'google:gov.pl/web/edukacja/matura-z-matematyki-pozostaje-obowiazkowa',
    },
    {
      url: PETYCJA,
      title: 'Petycja: Znieść obowiązkową maturę z matematyki! · NaszePetycje.pl',
      date: '2 tyg. temu',
      snippet: '40 tys. osób podpisało. Uczniowie humanistycznych klas nie powinni zdawać obowiązkowo matematyki.',
      keywords: ['matur', 'matemat', 'petyc', 'zniesien', 'znies', 'podpis', 'obowiazk'],
    },
    {
      url: WYWIAD,
      title: '„Matematyka na maturze powinna być do wyboru” – wywiad – Edukacja Dziś',
      date: '28 lis 2026',
      snippet: 'Dr Adam Kurek, ekspert od edukacji: obowiązkowa matematyka zniechęca humanistów.',
      keywords: ['matur', 'matemat', 'ekspert', 'wywiad', 'obowiazk', 'wybor'],
    },
  ],
  pages: [
    {
      url: POST,
      title: '3TI ZST – klasa | Facebook',
      blocks: [
        { t: 'h1', text: '3TI ZST – klasa' },
        { t: 'author', name: 'Kacper Wróbel', text: '3 godz. · Grupa' },
        { t: 'p', text: 'OFICJALNIE!!! Nie ma już matmy na maturze od 2027, ktoś to potwierdzi?? 🎉🎉' },
        { t: 'img', art: 'grafika-matura', file: 'matura_grafika.jpg' },
        { t: 'comment', author: 'Natalia K.', when: '2 godz.', text: 'Moja siostra mówi, że to prawda, widziała w necie' },
      ],
    },
    {
      url: MEM,
      title: 'Memy Licealne na X: „marzenia 😂”',
      blocks: [
        { t: 'author', name: 'Memy Licealne (@memy_licealne)', url: 'x.com/memy_licealne', text: '10 gru' },
        { t: 'p', text: 'marzenia 😂 #matura #memy', anchor: 'strona:x.com/memy_licealne/status/1866110204561022:marzenia' },
        { t: 'img', art: 'grafika-matura', file: 'mem_matura.jpg' },
        { t: 'meta', text: '12 tys. polubień · 2,1 tys. podań dalej' },
      ],
    },
    {
      url: CKE,
      title: 'Informator o egzaminie maturalnym od 2027 roku – CKE',
      blocks: [
        { t: 'h1', text: 'Egzamin maturalny od 2027 roku' },
        {
          t: 'p',
          text: 'Przedmioty obowiązkowe na poziomie podstawowym: język polski, matematyka i język obcy nowożytny. Każdy zdający przystępuje też do co najmniej jednego przedmiotu na poziomie rozszerzonym.',
          anchor: 'strona:cke.gov.pl/egzamin-maturalny/informator-2027:obowiazkowe',
        },
        { t: 'note', text: 'Informatory dla poszczególnych przedmiotów znajdziesz w zakładce „Matura”.' },
      ],
    },
    {
      url: MEN,
      title: 'Matura z matematyki pozostaje obowiązkowa – Ministerstwo Edukacji – Portal Gov.pl',
      blocks: [
        { t: 'meta', text: 'Komunikat · 16.12.2026' },
        { t: 'h1', text: 'Matura z matematyki pozostaje obowiązkowa' },
        {
          t: 'p',
          text: 'W odpowiedzi na pytania o grafikę krążącą w serwisach społecznościowych informujemy, że ministerstwo nie pracuje nad zniesieniem obowiązkowego egzaminu maturalnego z matematyki.',
          anchor: 'strona:gov.pl/web/edukacja/matura-z-matematyki-pozostaje-obowiazkowa:tresc',
        },
      ],
    },
    {
      url: PETYCJA,
      title: 'Petycja: Znieść obowiązkową maturę z matematyki!',
      blocks: [
        { t: 'h1', text: 'Znieść obowiązkową maturę z matematyki!' },
        { t: 'meta', text: '40 tys. podpisów · cel: 50 tys.', anchor: 'strona:naszepetycje.pl/znies-obowiazkowa-matematyke:podpisy' },
        { t: 'p', text: 'Uczniowie klas humanistycznych nie powinni zdawać obowiązkowo matematyki. Prosimy ministerstwo o zmianę przepisów.' },
      ],
    },
    {
      url: WYWIAD,
      title: 'Wywiad: matematyka na maturze – Edukacja Dziś',
      blocks: [
        { t: 'meta', text: 'Wywiad · 28 listopada 2026' },
        { t: 'h1', text: '„Matematyka na maturze powinna być do wyboru”' },
        {
          t: 'p',
          text: '„Uważam, że obowiązkowa matematyka zniechęca humanistów i powinna być przedmiotem do wyboru” – mówi dr Adam Kurek, ekspert od edukacji.',
          anchor: 'strona:edukacja-dzis.pl/2026/11/wywiad-matematyka-na-maturze:opinia',
        },
      ],
    },
  ],
  profiles: [
    {
      url: 'x.com/memy_licealne',
      platform: 'X',
      name: 'Memy Licealne',
      handle: '@memy_licealne',
      avatar: 'ML',
      bio: 'Memy o szkole, maturze i życiu ucznia 😂 Nic tu nie jest na serio.',
      facts: ['Dołączył: wrzesień 2019'],
      stats: [{ label: 'obserwujących', value: '86 tys.' }],
      about: [{ text: 'Konto założone we wrześniu 2019 r.' }],
      posts: [
        { text: 'marzenia 😂 #matura #memy', when: '10 gru', stats: '12 tys. polubień' },
        { text: 'Ja na sprawdzianie po 3 godzinach snu: 🧟', when: '14 gru', stats: '8 tys. polubień' },
      ],
    },
  ],
  tineye: {
    'grafika-matura': [
      { url: MEM, site: 'x.com', title: 'Memy Licealne na X: „marzenia 😂”', firstSeen: '10.12.2026', size: '1080 × 675', anchor: 'tineye:x.com/memy_licealne/status/1866110204561022' },
      { url: POST, site: 'facebook.com', title: '3TI ZST – klasa | Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
  lens: {
    'grafika-matura': [
      { url: MEM, site: 'X', title: 'Memy Licealne na X: „marzenia 😂”', date: '10 gru 2026' },
      { url: POST, site: 'Facebook', title: '3TI ZST – klasa | Facebook', date: '3 godz. temu' },
    ],
  },
}
