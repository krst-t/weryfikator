import type { WebContent } from './types'

/** Sprawa „Meteoryt spadł pod Kamieńcem”: bolid był prawdziwy, ale spadku nikt jeszcze nie potwierdził. */

const POST = 'www.facebook.com/tomek.drogowiec/posts/4471'
const BOLIDY = 'siec-bolidow.pl/zdarzenia/2026-12-17-0142'
const OBSERWATORIUM = 'obserwatorium-borowiec.pl/aktualnosci/bolid-17-grudnia'
const K24 = 'kamieniec24.pl/2026/12/17/blysk-nad-regionem'
const SKLEP = 'ogrodnik-sklep.pl/kamienie-ozdobne/bazalt-czarny'

export const meteoryt: WebContent = {
  sites: [
    { host: 'siec-bolidow.pl', name: 'Sieć Kamer Bolidowych', tagline: 'Obserwacje jasnych meteorów nad Polską', color: '#311b92', font: 'sans' },
    { host: 'obserwatorium-borowiec.pl', name: 'Obserwatorium Astronomiczne w Borowcu', color: '#0d47a1', font: 'serif' },
    { host: 'ogrodnik-sklep.pl', name: 'Ogrodnik – sklep ogrodniczy', color: '#558b2f', font: 'sans' },
  ],
  results: [
    {
      url: BOLIDY,
      title: 'Jasny bolid 17.12.2026, 01:42 – Sieć Kamer Bolidowych',
      date: '6 godz. temu',
      snippet: 'Zjawisko zarejestrowało 5 kamer. Wyliczony koniec toru: w promieniu ok. 30 km od Kamieńca Nadrzecznego.',
      keywords: ['bolid', 'meteor', 'meteoryt', 'blysk', 'kamer', 'tor', 'kamien', 'niebo', 'spad'],
      anchor: 'google:siec-bolidow.pl/zdarzenia/2026-12-17-0142',
    },
    {
      url: OBSERWATORIUM,
      title: 'Bolid z 17 grudnia: czy spadł meteoryt? – Obserwatorium w Borowcu',
      date: '3 godz. temu',
      snippet: 'Spadek jest możliwy, poszukiwania trwają. Na razie nie znaleziono żadnych fragmentów.',
      keywords: ['bolid', 'meteoryt', 'spad', 'obserwatori', 'astronom', 'poszukiw', 'fragment', 'kamien'],
      anchor: 'google:obserwatorium-borowiec.pl/aktualnosci/bolid-17-grudnia',
    },
    {
      url: K24,
      title: 'Błysk nad regionem widzieli mieszkańcy kilku miast',
      date: '4 godz. temu',
      snippet: 'Jasny błysk na niebie w nocy widziano m.in. w Kamieńcu, Borowcu i Lesznie Górnym.',
      keywords: ['blysk', 'bolid', 'meteor', 'meteoryt', 'niebo', 'kamien', 'widzial', 'noc'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Tomek Drogowiec – Facebook',
      blocks: [
        { t: 'author', name: 'Tomek Drogowiec', text: '5 godz. · Publiczny' },
        { t: 'p', text: 'Meteoryt spadł pod Kamieńcem!!! Nagrała mi to kamerka w aucie, wracałem w nocy z trasy. Szukajcie kamieni w lesie za Leśną! ☄️' },
        { t: 'img', art: 'bolid', file: 'kamerka_bolid.jpg' },
        { t: 'meta', text: '2,4 tys. reakcji · 610 komentarzy' },
        { t: 'comment', author: 'Rafał Z.', when: '3 godz.', text: 'Mam go! Znalazłem w polu za Leśną:' },
        { t: 'img', art: 'kamien', file: 'meteoryt_pole.jpg', caption: '„Meteoryt” z pola', anchor: 'strona:facebook.com/tomek.drogowiec/posts/4471:kamien' },
        {
          t: 'comment',
          author: 'Michał P.',
          when: '2 godz.',
          text: 'Sprawdziłem nagranie w wykrywaczu AI: „prawdziwe w 88%”. Czyli meteoryt na serio spadł!',
          anchor: 'strona:facebook.com/tomek.drogowiec/posts/4471:wykrywacz-ai',
        },
      ],
    },
    {
      url: BOLIDY,
      title: 'Bolid 17.12.2026 – Sieć Kamer Bolidowych',
      blocks: [
        { t: 'h1', text: 'Jasny bolid 17.12.2026, godz. 01:42:13' },
        {
          t: 'p',
          text: 'Zjawisko zarejestrowało 5 kamer sieci. Na podstawie nagrań wyliczyliśmy tor: zjawisko zgasło na wysokości ok. 20 km, a ewentualny spadek fragmentów jest możliwy w promieniu ok. 30 km od Kamieńca Nadrzecznego.',
          anchor: 'strona:siec-bolidow.pl/zdarzenia/2026-12-17-0142:tor',
        },
        { t: 'p', text: 'Czas zjawiska: 01:42:13 (±1 s). Jasność: około −9 mag.' },
      ],
    },
    {
      url: OBSERWATORIUM,
      title: 'Bolid z 17 grudnia – Obserwatorium w Borowcu',
      blocks: [
        { t: 'meta', text: 'Aktualności · 17.12.2026' },
        { t: 'h1', text: 'Bolid z 17 grudnia: czy spadł meteoryt?' },
        {
          t: 'p',
          text: 'Spadek meteorytu jest możliwy, ale obszar poszukiwań jest duży. Nasz zespół szuka od rana. Do tej pory nie znaleziono żadnych fragmentów.',
          anchor: 'strona:obserwatorium-borowiec.pl/aktualnosci/bolid-17-grudnia:poszukiwania',
        },
        { t: 'p', text: 'Jeśli znajdziesz kamień, który może być meteorytem, nie myj go i skontaktuj się z nami.' },
      ],
    },
    {
      url: K24,
      title: 'Błysk nad regionem – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Wiadomości · 17 grudnia 2026' },
        { t: 'h1', text: 'Błysk nad regionem widzieli mieszkańcy kilku miast' },
        {
          t: 'lead',
          text: 'Jasny błysk na niebie w nocy ze środy na czwartek widziano m.in. w Kamieńcu, Borowcu i Lesznie Górnym. Czytelnicy przysyłają nam nagrania.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/blysk-nad-regionem:lead',
        },
      ],
    },
    {
      url: SKLEP,
      title: 'Bazalt czarny, kamień ozdobny 5–10 cm – Ogrodnik',
      blocks: [
        { t: 'h1', text: 'Bazalt czarny – kamień ozdobny 5–10 cm' },
        { t: 'img', art: 'kamien', file: 'bazalt_czarny.jpg', caption: 'Bazalt czarny, worek 20 kg' },
        { t: 'p', text: 'Cena: 39,99 zł za worek 20 kg. Idealny do skalniaków i oczek wodnych.' },
      ],
    },
  ],
  lens: {
    kamien: [
      { url: SKLEP, site: 'Ogrodnik – sklep ogrodniczy', title: 'Bazalt czarny – kamień ozdobny 5–10 cm', date: '2 lut 2025', anchor: 'lens:ogrodnik-sklep.pl/kamienie-ozdobne/bazalt-czarny' },
      { url: POST, site: 'Facebook', title: 'Tomek Drogowiec – Facebook', date: '3 godz. temu' },
    ],
    bolid: [{ url: POST, site: 'Facebook', title: 'Tomek Drogowiec – Facebook', date: '5 godz. temu' }],
  },
}
