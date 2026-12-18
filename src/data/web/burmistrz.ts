import type { WebContent } from './types'

/** Sprawa „Zrzut ekranu: burmistrz aresztowany”: przerobiony zrzut udający artykuł Kamieniec24. */

const ZRZUT_URL = 'kamieniec24.pl/2026/12/17/burmistrz-zatrzymany'
const SPROSTOWANIE = 'kamieniec24.pl/2026/12/17/falszywy-zrzut-burmistrz'
const KONTROLA = 'kamieniec24.pl/2022/06/09/kontrola-wydatkow-urzedu'

export const burmistrz: WebContent = {
  // adres ze zrzutu: portal nie ma takiej strony, archiwum też nie
  absences: [
    { anchor: 'wayback:brak:kamieniec24.pl/2026/12/17/burmistrz-zatrzymany', tool: 'wayback', url: ZRZUT_URL },
    { anchor: 'strona:brak:kamieniec24.pl/2026/12/17/burmistrz-zatrzymany', tool: 'strona', url: ZRZUT_URL },
  ],
  results: [
    {
      url: SPROSTOWANIE,
      title: 'Fałszywy zrzut o „zatrzymaniu” burmistrza krąży w sieci',
      date: '1 godz. temu',
      snippet: 'Nie opublikowaliśmy artykułu o zatrzymaniu burmistrza Adama Lisa. Zrzut ekranu, który krąży w sieci, to przeróbka.',
      keywords: ['burmistrz', 'zatrzym', 'aresztow', 'lis', 'zrzut', 'falsz', 'przerob', 'kamien', 'cba', 'ratusz'],
      anchor: 'google:kamieniec24.pl/2026/12/17/falszywy-zrzut-burmistrz',
    },
    {
      url: 'bip.kamieniec.gov.pl/sesje/xxv',
      title: 'XXV sesja Rady Miasta – transmisja na żywo – BIP Kamieniec Nadrzeczny',
      date: 'dzisiaj',
      snippet: 'Transmisja z obrad 17.12.2026 od godz. 9:00. Porządek obrad: projekt budżetu miasta na 2027 rok.',
      keywords: ['sesj', 'rad', 'transmisj', 'burmistrz', 'budzet', 'obrad', 'bip', 'kamien', 'lis', 'zyw'],
    },
    {
      url: KONTROLA,
      title: 'Kontrola wydatków urzędu zakończona. Bez zarzutów',
      date: '9 cze 2022',
      snippet: 'Regionalna Izba Obrachunkowa skończyła kontrolę wydatków urzędu miasta. Nie stwierdzono nieprawidłowości.',
      keywords: ['burmistrz', 'kontrol', 'urzad', 'wydat', 'rio', 'kamien', 'zarzut', 'afer'],
      anchor: 'google:kamieniec24.pl/2022/06/09/kontrola-wydatkow-urzedu',
    },
  ],
  pages: [
    {
      url: 'x.com/prawda_kmn/status/1868340012774401',
      title: 'Prawda Kamieniec na X: „Szybko usunęli, ale mam zrzut!”',
      blocks: [
        { t: 'author', name: 'Prawda Kamieniec (@prawda_kmn)', text: '2 godz.' },
        { t: 'p', text: 'Szybko usunęli, ale mam zrzut! Burmistrz zatrzymany!!! Udostępniajcie, zanim zniknie 👇' },
        { t: 'img', art: 'zrzut-artykul', file: 'zrzut_burmistrz.png' },
        { t: 'meta', text: '1,9 tys. polubień · 640 odpowiedzi' },
        { t: 'comment', author: 'Marek', when: '1 godz.', text: 'U nas w pracy wszyscy o tym mówią' },
        { t: 'comment', author: 'Iza', when: '1 godz.', text: 'Wchodzę na Kamieniec24 i nic nie ma, czyli usunęli!' },
      ],
    },
    {
      url: SPROSTOWANIE,
      title: 'Fałszywy zrzut o burmistrzu – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 17 grudnia 2026, 11:20 · Piotr Sadowski' },
        { t: 'h1', text: 'Fałszywy zrzut o „zatrzymaniu” burmistrza krąży w sieci' },
        {
          t: 'lead',
          text: 'Kamieniec24 nie opublikował artykułu o zatrzymaniu burmistrza Adama Lisa. Zrzut ekranu, który krąży w serwisach społecznościowych, to przeróbka.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/falszywy-zrzut-burmistrz:lead',
        },
        { t: 'p', text: 'Pod „artykułem” podpisał się Tomasz Ryba. Nikt o tym nazwisku nie pracuje w naszej redakcji.' },
        { t: 'p', text: 'Burmistrz od rana bierze udział w sesji Rady Miasta, którą można oglądać na żywo w BIP.' },
      ],
    },
    {
      url: 'bip.kamieniec.gov.pl/sesje/xxv',
      title: 'XXV sesja Rady Miasta – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'XXV sesja Rady Miasta Kamieniec Nadrzeczny' },
        { t: 'meta', text: '17.12.2026, od godz. 9:00 · sala obrad ratusza' },
        {
          t: 'p',
          text: '● NA ŻYWO · godz. 10:45 · Punkt 4 porządku obrad: burmistrz Adam Lis przedstawia projekt budżetu miasta na 2027 rok.',
          anchor: 'strona:bip.kamieniec.gov.pl/sesje/xxv:transmisja',
        },
        { t: 'p', text: 'Porządek obrad: 1. Otwarcie sesji. 2. Przyjęcie protokołu. 3. Informacja o pracy burmistrza. 4. Projekt budżetu na 2027 rok. 5. Wolne wnioski.' },
        { t: 'note', text: 'Nagranie sesji zostanie opublikowane w BIP w ciągu 7 dni.' },
      ],
    },
    {
      url: KONTROLA,
      title: 'Kontrola wydatków urzędu zakończona – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Samorząd · 9 czerwca 2022' },
        { t: 'h1', text: 'Kontrola wydatków urzędu zakończona. Bez zarzutów' },
        {
          t: 'lead',
          text: 'Regionalna Izba Obrachunkowa skończyła rutynową kontrolę wydatków urzędu miasta za lata 2019–2021. Nie stwierdzono nieprawidłowości.',
          anchor: 'strona:kamieniec24.pl/2022/06/09/kontrola-wydatkow-urzedu:lead',
        },
        { t: 'p', text: 'Takie kontrole RIO prowadzi co kilka lat we wszystkich gminach.' },
      ],
    },
  ],
}
