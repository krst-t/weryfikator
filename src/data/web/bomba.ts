import type { WebContent } from './types'

/** Sprawa „Bomba na budowie”: ewakuacja jest prawdziwa, tylko zdjęcie w poście pochodzi z innego miasta. */

const POST = 'www.facebook.com/infokamieniec24h/posts/1203'
const URZAD = 'www.kamieniec.gov.pl/komunikaty/ewakuacja-torowa'
const POLICJA = 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/niewybuch-torowa'
const MPK = 'www.mpk-kamieniec.pl/komunikaty/objazdy-torowa'
const BOROWIEC = 'borowiec-news.pl/2019/06/ewakuacja-centrum'

export const bomba: WebContent = {
  sites: [{ host: 'borowiec-news.pl', name: 'Borowiec News', tagline: 'Wiadomości z Borowca', color: '#4527a0', font: 'serif' }],
  results: [
    {
      url: URZAD,
      title: 'Ewakuacja w rejonie ul. Torowej – lista ulic i miejsca zbiórki – Urząd Miasta',
      date: '1 godz. temu',
      snippet: 'Na budowie przy ul. Torowej 30 znaleziono niewybuch. Trwa ewakuacja mieszkańców ok. 2000 osób.',
      keywords: ['bomb', 'niewybuch', 'ewakuac', 'torow', 'budow', 'kamien', 'urzad', 'komunikat', 'saper', 'ulic'],
      anchor: 'google:kamieniec.gov.pl/komunikaty/ewakuacja-torowa',
    },
    {
      url: POLICJA,
      title: 'Niewybuch na budowie przy ul. Torowej – KPP w Kamieńcu Nadrzecznym',
      date: '2 godz. temu',
      snippet: 'Policja i saperzy Wojska Polskiego zabezpieczają niewybuch z czasów II wojny światowej.',
      keywords: ['bomb', 'niewybuch', 'ewakuac', 'torow', 'budow', 'polic', 'saper', 'wojsk', 'kamien'],
      anchor: 'google:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/niewybuch-torowa',
    },
    {
      url: MPK,
      title: 'Objazdy linii 3 i 7 z powodu ewakuacji – MPK Kamieniec Nadrzeczny',
      date: '1 godz. temu',
      snippet: 'Do odwołania autobusy linii 3 i 7 omijają ul. Torową i Kolejową.',
      keywords: ['objazd', 'autobus', 'mpk', 'ewakuac', 'torow', 'linii', 'kamien', 'komunikac', 'bomb'],
    },
    {
      url: POST,
      title: 'Info Kamieniec 24h – „EWAKUACJA! Bomba na budowie!” | Facebook',
      date: '3 godz. temu',
      snippet: 'EWAKUACJA! Na budowie przy Torowej znaleźli bombę, ewakuują 2000 osób!',
      keywords: ['bomb', 'ewakuac', 'torow', 'budow', 'kamien'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Info Kamieniec 24h – Facebook',
      blocks: [
        { t: 'author', name: 'Info Kamieniec 24h', url: 'www.facebook.com/infokamieniec24h', text: '3 godz. · Publiczny' },
        { t: 'p', text: 'EWAKUACJA! Na budowie przy Torowej znaleźli bombę, ewakuują 2000 osób! Omijajcie okolicę dworca!' },
        { t: 'img', art: 'ewakuacja', file: 'ewakuacja_torowa.jpg' },
        { t: 'meta', text: '1,6 tys. reakcji · 520 komentarzy' },
      ],
    },
    {
      url: URZAD,
      title: 'Ewakuacja w rejonie ul. Torowej – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 10:40' },
        { t: 'h1', text: 'Ewakuacja w rejonie ul. Torowej' },
        {
          t: 'p',
          text: 'Na budowie przy ul. Torowej 30 znaleziono niewybuch. Do czasu jego usunięcia trwa ewakuacja ok. 2000 mieszkańców ulic: Torowej, Kolejowej, Dworcowej i pl. Dworcowego.',
          anchor: 'strona:kamieniec.gov.pl/komunikaty/ewakuacja-torowa:ulice',
        },
        { t: 'p', text: 'Miejsca zbiórki: hala sportowa MOSiR (ul. Sportowa 1) i Szkoła Podstawowa nr 2 (ul. Polna 4). Na miejscu jest ciepły posiłek.' },
        { t: 'note', text: 'Komunikaty o zakończeniu ewakuacji podamy na tej stronie i w systemie SMS.' },
      ],
    },
    {
      url: POLICJA,
      title: 'Niewybuch przy ul. Torowej – KPP w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 9:55' },
        { t: 'h1', text: 'Niewybuch na budowie przy ul. Torowej' },
        {
          t: 'p',
          text: 'Robotnicy znaleźli pocisk lotniczy z czasów II wojny światowej. Policjanci zabezpieczyli teren, a saperzy z patrolu Wojska Polskiego przygotowują go do wywiezienia.',
          anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/niewybuch-torowa:saperzy',
        },
        { t: 'p', text: 'Prosimy stosować się do poleceń policjantów i nie wracać do domów przed zakończeniem akcji.' },
      ],
    },
    {
      url: MPK,
      title: 'Objazdy z powodu ewakuacji – MPK Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 10:15' },
        { t: 'h1', text: 'Objazdy linii 3 i 7 z powodu ewakuacji' },
        {
          t: 'p',
          text: 'W związku z ewakuacją w rejonie ul. Torowej autobusy linii 3 i 7 do odwołania jeżdżą objazdem ul. Długą. Przystanki Torowa i Dworzec są nieczynne.',
          anchor: 'strona:mpk-kamieniec.pl/komunikaty/objazdy-torowa:objazd',
        },
      ],
    },
    {
      url: BOROWIEC,
      title: 'Ewakuacja w centrum Borowca – Borowiec News',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 11 czerwca 2019' },
        { t: 'h1', text: 'Niewybuch przy rynku. Ewakuowano 800 osób' },
        { t: 'img', art: 'ewakuacja', file: 'borowiec_ewakuacja_2019.jpg', caption: 'Ewakuacja przy rynku w Borowcu. Fot. Borowiec News' },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/infokamieniec24h',
      platform: 'Facebook',
      name: 'Info Kamieniec 24h',
      avatar: 'i',
      bio: 'Najszybsze informacje z Kamieńca. Piszcie na priv!',
      facts: ['Strona z wiadomościami', 'Na Facebooku od: listopad 2026'],
      stats: [{ label: 'obserwujących', value: '2,4 tys.' }],
      about: [{ text: 'Strona utworzona 15 listopada 2026 r.', anchor: 'profil:facebook.com/infokamieniec24h:utworzono' }, { text: 'Stroną zarządza 1 osoba.' }],
      posts: [
        { text: 'EWAKUACJA! Na budowie przy Torowej znaleźli bombę, ewakuują 2000 osób! Omijajcie okolicę dworca!', when: '3 godz.', stats: '1,6 tys. reakcji' },
        { text: 'Korek na moście, jedźcie objazdem!', when: '2 dni', stats: '84 reakcje' },
      ],
    },
  ],
  lens: {
    ewakuacja: [
      { url: BOROWIEC, site: 'Borowiec News', title: 'Niewybuch przy rynku. Ewakuowano 800 osób', date: '11 cze 2019', anchor: 'lens:borowiec-news.pl/2019/06/ewakuacja-centrum' },
      { url: POST, site: 'Facebook', title: 'Info Kamieniec 24h – Facebook', date: '3 godz. temu' },
    ],
  },
  tineye: {
    ewakuacja: [
      { url: BOROWIEC, site: 'borowiec-news.pl', title: 'Ewakuacja w centrum Borowca – Borowiec News', firstSeen: '11.06.2019', size: '2400 × 1500', anchor: 'tineye:borowiec-news.pl/2019/06/ewakuacja-centrum' },
      { url: POST, site: 'facebook.com', title: 'Info Kamieniec 24h – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
}
