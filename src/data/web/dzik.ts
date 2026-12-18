import type { WebContent } from './types'

/** Sprawa „Dzik w galerii handlowej”: zdjęcie wygląda nierealnie, ale zdarzenie jest prawdziwe. */

const POST = 'x.com/kuba_kmn/status/1868402291180514'
const STRAZ = 'sm.kamieniec.pl/interwencje/dzik-galeria-wierna'
const DRUGIE = 'www.facebook.com/monika.lis.kmn/posts/90211'
const K24 = 'kamieniec24.pl/2026/12/17/dzik-w-galerii'

export const dzik: WebContent = {
  sites: [
    { host: 'galeria-wierna.pl', name: 'Galeria Wierna', tagline: 'Centrum handlowe w Kamieńcu Nadrzecznym', color: '#6a1b9a', font: 'sans' },
    { host: 'notizie-piemonte.it', name: 'Notizie Piemonte', tagline: 'Cronaca locale', color: '#1565c0', font: 'serif' },
  ],
  results: [
    {
      url: STRAZ,
      title: 'Dzik w Galerii Wierna – interwencja Straży Miejskiej',
      date: '2 godz. temu',
      snippet: '17.12.2026, godz. 9:20: zgłoszenie o dziku w Galerii Wierna. Zwierzę wyprowadzono bez szkód, nikt nie ucierpiał.',
      keywords: ['dzik', 'galeri', 'wiern', 'straz', 'interwenc', 'zwierz', 'sklep', 'kamien', 'centrum'],
      anchor: 'google:sm.kamieniec.pl/interwencje/dzik-galeria-wierna',
    },
    {
      url: K24,
      title: 'Dzik w galerii handlowej. Zdjęcie obiegło internet',
      date: '1 godz. temu',
      snippet: 'Na zdjęciu, które publikują internauci, dzik biegnie między sklepami Galerii Wierna.',
      keywords: ['dzik', 'galeri', 'wiern', 'zdjec', 'sklep', 'kamien', 'centrum'],
    },
    {
      url: DRUGIE,
      title: 'Monika Lis – „Byłam rano w Wiernej po prezenty, a tu taki klient” | Facebook',
      date: '3 godz. temu',
      snippet: 'Byłam rano w Wiernej po prezenty, a tu taki klient 😅 Zdjęcie z ruchomych schodów.',
      keywords: ['dzik', 'galeri', 'wiern', 'zdjec', 'klient', 'schod'],
    },
    {
      url: 'www.facebook.com/galeriawierna',
      title: 'Galeria Wierna | Facebook',
      snippet: 'Centrum handlowe w Kamieńcu Nadrzecznym. Ponad 80 sklepów, kino i strefa gastronomiczna.',
      keywords: ['galeri', 'wiern', 'sklep', 'centrum', 'kamien', 'zakup'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Kuba na X: „Dzik w Galerii Wierna?!”',
      blocks: [
        { t: 'author', name: 'Kuba (@kuba_kmn)', text: '3 godz.' },
        { t: 'p', text: 'Dzik w Galerii Wierna?! Ktoś to w ogóle sprawdził? Na pewno AI 🤖' },
        { t: 'img', art: 'dzik-galeria', file: 'dzik_galeria.jpg' },
        { t: 'meta', text: '2,8 tys. polubień · 310 odpowiedzi' },
      ],
    },
    {
      url: STRAZ,
      title: 'Interwencja: dzik w Galerii Wierna – Straż Miejska',
      blocks: [
        { t: 'meta', text: 'Interwencje · 17.12.2026' },
        { t: 'h1', text: 'Dzik w Galerii Wierna' },
        {
          t: 'p',
          text: 'Dziś o godz. 9:20 przyjęliśmy zgłoszenie o dziku na parterze Galerii Wierna. Strażnicy wraz z ochroną obiektu wyprowadzili zwierzę bocznym wyjściem do pobliskiego lasu. Nikt nie ucierpiał.',
          anchor: 'strona:sm.kamieniec.pl/interwencje/dzik-galeria-wierna:tresc',
        },
        { t: 'p', text: 'Zimą dziki częściej podchodzą do zabudowań. Nie dokarmiaj ich i nie zbliżaj się do nich.' },
      ],
    },
    {
      url: DRUGIE,
      title: 'Monika Lis – Facebook',
      blocks: [
        { t: 'author', name: 'Monika Lis', text: '3 godz. · Publiczny' },
        { t: 'p', text: 'Byłam rano w Wiernej po prezenty, a tu taki klient 😅 Zdjęcie z ruchomych schodów.' },
        { t: 'img', art: 'dzik-galeria-2', file: 'dzik_schody.jpg', anchor: 'strona:facebook.com/monika.lis.kmn/posts/90211:zdjecie' },
        { t: 'meta', text: '540 reakcji · 88 komentarzy' },
      ],
    },
    {
      url: K24,
      title: 'Dzik w galerii handlowej – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 17 grudnia 2026, 11:10 · Ewa Malinowska' },
        { t: 'h1', text: 'Dzik w galerii handlowej. Zdjęcie obiegło internet' },
        {
          t: 'lead',
          text: 'Na zdjęciu, które publikują internauci, dzik biegnie między sklepami Galerii Wierna. Wielu komentujących uważa, że to obraz z generatora AI.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/dzik-w-galerii:lead',
        },
        { t: 'p', text: 'Poprosiliśmy o komentarz zarząd galerii. Czekamy na odpowiedź.' },
      ],
    },
    {
      url: 'notizie-piemonte.it/2023/05/cinghiale-centro-commerciale',
      title: 'Cinghiale nel centro commerciale – Notizie Piemonte',
      blocks: [
        { t: 'meta', text: 'Cronaca · 14 maggio 2023' },
        { t: 'h1', text: 'Cinghiale nel centro commerciale' },
        { t: 'lead', text: 'Un cinghiale è entrato in un centro commerciale vicino a Torino. Nessun ferito.' },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/galeriawierna',
      platform: 'Facebook',
      name: 'Galeria Wierna',
      avatar: 'GW',
      bio: 'Centrum handlowe w Kamieńcu Nadrzecznym. Ponad 80 sklepów, kino i strefa gastronomiczna.',
      facts: ['Centrum handlowe', 'ul. Wolności 40, Kamieniec Nadrzeczny', 'Na Facebooku od: 2013'],
      stats: [{ label: 'obserwujących', value: '18 tys.' }],
      about: [{ text: 'Strona utworzona w marcu 2013 r.' }],
      posts: [
        {
          text: 'Dziś rano mieliśmy wyjątkowo dzikiego gościa 🐗 Wszyscy są cali, a my zapraszamy na… dzikie promocje! Do niedzieli -30% na zabawki.',
          when: '1 godz.',
          stats: '1,4 tys. reakcji · 220 komentarzy',
          anchor: 'profil:facebook.com/galeriawierna:dzikie-promocje',
        },
        { text: 'Galeria czynna w niedzielę handlową 20 grudnia w godz. 9–21.', when: '3 dni', stats: '180 reakcji' },
      ],
    },
  ],
  lens: {
    'dzik-galeria': [
      { url: K24, site: 'Kamieniec24', title: 'Dzik w galerii handlowej. Zdjęcie obiegło internet', date: '17 gru 2026' },
      {
        url: 'notizie-piemonte.it/2023/05/cinghiale-centro-commerciale',
        site: 'Notizie Piemonte',
        title: 'Cinghiale nel centro commerciale',
        date: '14 maj 2023',
        anchor: 'lens:notizie-piemonte.it/2023/05/cinghiale-centro-commerciale',
      },
    ],
  },
  tineye: {
    'dzik-galeria': [{ url: POST, site: 'x.com', title: 'Kuba na X: „Dzik w Galerii Wierna?!”', firstSeen: '17.12.2026', size: '1200 × 750' }],
  },
  places: [
    {
      id: 'galeria-wierna',
      name: 'Galeria Wierna',
      kind: 'Centrum handlowe',
      address: 'ul. Wolności 40, Kamieniec Nadrzeczny',
      x: 78,
      y: 38,
      keywords: ['galeri', 'wiern', 'centrum', 'handlow', 'sklep', 'zakup'],
      description: 'Centrum handlowe: ponad 80 sklepów, kino i strefa gastronomiczna.',
      street: { art: 'galeria', date: 'maj 2025 (zdjęcie wnętrza)', anchor: 'streetview:galeria-wierna:wnetrze' },
    },
  ],
}
