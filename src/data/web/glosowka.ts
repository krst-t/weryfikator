import type { WebContent } from './types'

/** Sprawa „Głosówka od koleżanki pielęgniarki”: coś się dzieje w szpitalu, ale przyczyny jeszcze nikt nie zna. */

const POST = 'www.facebook.com/groups/kamieniec/posts/glosowka-szpital'
const SZPITAL = 'www.szpital-kamieniec.pl/komunikaty/odwiedziny'
const SANEPID = 'psse-kamieniec.gov.pl/komunikaty/szpital-powiatowy'
const K24 = 'kamieniec24.pl/2026/12/17/glosowka-szpital'
const DAWNA = 'nowiny-podlasia.pl/2020/03/glosowka-pielegniarki-falszywa'
const BRAKI = 'kamieniec24.pl/2026/11/03/brakuje-pielegniarek'

export const glosowka: WebContent = {
  sites: [
    { host: 'www.szpital-kamieniec.pl', name: 'Szpital Powiatowy w Kamieńcu Nadrzecznym', color: '#00695c', font: 'sans' },
    { host: 'psse-kamieniec.gov.pl', name: 'Powiatowa Stacja Sanitarno-Epidemiologiczna w Kamieńcu Nadrzecznym', tagline: 'Sanepid', color: '#1565c0', font: 'sans' },
    { host: 'nowiny-podlasia.pl', name: 'Nowiny Podlasia', color: '#5d4037', font: 'serif' },
  ],
  threads: [
    {
      id: 'glosowka',
      app: 'WhatsApp',
      name: 'Czytelniczka Iwona',
      number: '+48 100 000 385',
      owner: 'telefon redakcji',
      messages: [
        { from: 'date', text: 'dzisiaj' },
        { from: 'them', text: 'Dzień dobry, wysyłam Państwu to nagranie. Czy to prawda??', when: '9:12' },
        { from: 'them', text: '🎤 Wiadomość głosowa · 1:12', when: '9:12', tag: 'Przekazana wiele razy', anchor: 'strona:facebook.com/groups/kamieniec/posts/glosowka-szpital:przekazana' },
        { from: 'me', text: 'Dzień dobry! Kto to nagrał?', when: '9:20' },
        { from: 'them', text: 'Nie wiem, dostałam od znajomej, a ona od kogoś z pracy', when: '9:24', anchor: 'strona:facebook.com/groups/kamieniec/posts/glosowka-szpital:od-znajomej' },
      ],
    },
  ],
  results: [
    {
      url: SZPITAL,
      title: 'Wstrzymanie odwiedzin na oddziale wewnętrznym – Szpital Powiatowy w Kamieńcu',
      date: '3 godz. temu',
      snippet: 'Od 17 grudnia do odwołania wstrzymujemy odwiedziny na oddziale chorób wewnętrznych.',
      keywords: ['szpital', 'oddzial', 'odwiedzin', 'wstrzym', 'zamkn', 'wirus', 'kamien', 'pielegniar', 'chorob'],
      anchor: 'google:szpital-kamieniec.pl/komunikaty/odwiedziny',
    },
    {
      url: SANEPID,
      title: 'Komunikat w sprawie Szpitala Powiatowego – Sanepid Kamieniec',
      date: '2 godz. temu',
      snippet: 'Pobrano próbki od pacjentów. Trwają badania laboratoryjne, wyniki spodziewane jutro.',
      keywords: ['sanepid', 'psse', 'szpital', 'wirus', 'badan', 'probk', 'kamien', 'zakaz', 'chorob'],
      anchor: 'google:psse-kamieniec.gov.pl/komunikaty/szpital-powiatowy',
    },
    {
      url: K24,
      title: 'Głosówka o „nieznanym wirusie” krąży po mieście',
      date: '1 godz. temu',
      snippet: 'Mieszkańcy przesyłają sobie nagranie, w którym kobieta mówi o zamkniętym oddziale.',
      keywords: ['glosowk', 'nagran', 'szpital', 'wirus', 'pielegniar', 'kamien', 'oddzial'],
    },
    {
      url: DAWNA,
      title: 'Fałszywa głosówka „pielęgniarki” o zamkniętym szpitalu – Nowiny Podlasia',
      date: '18 mar 2020',
      snippet: 'Nagranie o „zamkniętym oddziale i wirusie, o którym media milczą” okazało się fałszywe.',
      keywords: ['glosowk', 'pielegniar', 'szpital', 'wirus', 'falsz', 'nagran', 'oddzial', 'media'],
    },
    {
      url: BRAKI,
      title: 'W szpitalu powiatowym brakuje pielęgniarek',
      date: '3 lis 2026',
      snippet: 'Na trzech oddziałach brakuje w sumie 14 pielęgniarek. Dyrekcja szuka pracowników.',
      keywords: ['pielegniar', 'szpital', 'brak', 'kamien', 'oddzial', 'prac'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Kamieniec – grupa mieszkańców | Facebook',
      blocks: [
        { t: 'h1', text: 'Kamieniec – grupa mieszkańców' },
        { t: 'author', name: 'Iwona Szczepańska', text: '4 godz. · Grupa' },
        { t: 'p', text: 'Posłuchajcie tego 😱 Koleżanka pielęgniarka mówi, jak jest naprawdę!' },
        {
          t: 'meta',
          text: '🎤 Wiadomość głosowa · 1:12 · ↪↪ Przekazana wiele razy',
          anchor: 'strona:facebook.com/groups/kamieniec/posts/glosowka-szpital:przekazana',
        },
        { t: 'note', text: 'Transkrypcja: „W szpitalu zamknęli cały oddział, jakiś nieznany wirus, ludzie leżą na korytarzach, a media milczą. Nie wysyłajcie tam nikogo!”' },
        { t: 'comment', author: 'Bogdan L.', when: '3 godz.', text: 'Kto to nagrał? Ta pielęgniarka ma jakieś nazwisko?' },
        {
          t: 'comment',
          author: 'Iwona Szczepańska',
          when: '3 godz.',
          text: 'Nie wiem, dostałam od znajomej, a ona od kogoś z pracy',
          anchor: 'strona:facebook.com/groups/kamieniec/posts/glosowka-szpital:od-znajomej',
        },
      ],
    },
    {
      url: SZPITAL,
      title: 'Wstrzymanie odwiedzin – Szpital Powiatowy w Kamieńcu',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 8:00' },
        { t: 'h1', text: 'Wstrzymanie odwiedzin na oddziale wewnętrznym' },
        {
          t: 'p',
          text: 'Od 17 grudnia do odwołania wstrzymujemy odwiedziny na oddziale chorób wewnętrznych. Pozostałe oddziały i izba przyjęć działają normalnie.',
          anchor: 'strona:szpital-kamieniec.pl/komunikaty/odwiedziny:tresc',
        },
        { t: 'p', text: 'O szczegółach poinformujemy po otrzymaniu wyników badań.' },
      ],
    },
    {
      url: SANEPID,
      title: 'Komunikat – Sanepid Kamieniec',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 10:30' },
        { t: 'h1', text: 'Komunikat w sprawie Szpitala Powiatowego' },
        {
          t: 'p',
          text: 'Na oddziale chorób wewnętrznych u kilku pacjentów wystąpiły objawy infekcji. Pobrano próbki, trwają badania laboratoryjne. Wyniki spodziewamy się otrzymać jutro.',
          anchor: 'strona:psse-kamieniec.gov.pl/komunikaty/szpital-powiatowy:badania',
        },
        { t: 'p', text: 'Do czasu wyników nie ma podstaw do mówienia o „nieznanym wirusie”.' },
      ],
    },
    {
      url: K24,
      title: 'Głosówka o „nieznanym wirusie” – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 17 grudnia 2026 · Ewa Malinowska' },
        { t: 'h1', text: 'Głosówka o „nieznanym wirusie” krąży po mieście' },
        {
          t: 'lead',
          text: 'Mieszkańcy przesyłają sobie nagranie, w którym kobieta mówi o zamkniętym oddziale i „nieznanym wirusie”. Publikujemy jego treść.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/glosowka-szpital:lead',
        },
      ],
    },
    {
      url: DAWNA,
      title: 'Fałszywa głosówka – Nowiny Podlasia',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 18 marca 2020' },
        { t: 'h1', text: 'Fałszywa głosówka „pielęgniarki” o zamkniętym szpitalu' },
        {
          t: 'lead',
          text: 'Nagranie o „zamkniętym oddziale i wirusie, o którym media milczą” okazało się fałszywe. Szpital działał normalnie.',
          anchor: 'strona:nowiny-podlasia.pl/2020/03/glosowka-pielegniarki-falszywa:lead',
        },
      ],
    },
    {
      url: BRAKI,
      title: 'Brakuje pielęgniarek – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Zdrowie · 3 listopada 2026' },
        { t: 'h1', text: 'W szpitalu powiatowym brakuje pielęgniarek' },
        {
          t: 'lead',
          text: 'Na trzech oddziałach brakuje w sumie 14 pielęgniarek. Dyrekcja szuka pracowników i podnosi dodatki.',
          anchor: 'strona:kamieniec24.pl/2026/11/03/brakuje-pielegniarek:lead',
        },
      ],
    },
  ],
}
