import type { WebContent } from './types'

/** Sprawa „Zakaz grillowania w parzyste weekendy”: zrzut wpisu z konta parodiującego urząd. */

const GRUPA = 'www.facebook.com/groups/osiedle-sloneczne/posts/8812'

export const grill: WebContent = {
  results: [
    {
      url: 'x.com/um_kamieniec_',
      title: 'Urząd Miasta Kamieniec (@UM_Kamieniec_) / X',
      snippet: 'Komunikat: od 1 kwietnia obowiązuje zakaz grillowania na balkonach w parzyste weekendy…',
      keywords: ['grill', 'zakaz', 'balkon', 'weekend', 'parzyst', 'urzad', 'miast', 'kamien', 'um_kamien', 'kwietni'],
    },
    {
      url: GRUPA,
      title: 'Osiedle Słoneczne – sąsiedzi | „Od kwietnia nie pogrillujemy…”',
      date: '3 godz. temu',
      snippet: 'Widzieliście? Od kwietnia zakaz grillowania na balkonach w parzyste weekendy. Co za absurd! · 128 komentarzy',
      keywords: ['grill', 'zakaz', 'balkon', 'weekend', 'parzyst', 'osiedl', 'kamien', 'kwietni'],
    },
  ],
  pages: [
    {
      url: GRUPA,
      title: 'Osiedle Słoneczne – sąsiedzi | Facebook',
      blocks: [
        { t: 'h1', text: 'Osiedle Słoneczne – sąsiedzi' },
        { t: 'meta', text: 'Grupa publiczna · 3,1 tys. członków' },
        { t: 'author', name: 'Halina Kubiak', text: '3 godz. · Grupa' },
        { t: 'p', text: 'Widzieliście? Od kwietnia nie pogrillujemy w parzyste weekendy. Co za absurd! Dzwoniłam do urzędu, ale nikt nie odbiera.' },
        { t: 'img', art: 'zrzut-wpis', file: 'zrzut_grill.png' },
        {
          t: 'comment',
          author: 'Paweł Duda, radny miasta',
          when: '2 godz.',
          text: 'Skandal! Nikt z radnymi tego nie konsultował. Złożę w tej sprawie interpelację!',
          anchor: 'strona:facebook.com/groups/osiedle-sloneczne/posts/8812:radny',
        },
        { t: 'comment', author: 'Grażyna W.', when: '2 godz.', text: 'A jak mam parzysty weekend, a sąsiad nieparzysty?' },
        { t: 'comment', author: 'Bartek', when: '1 godz.', text: 'Kara trzy kiełbaski? Serio?' },
      ],
    },
  ],
  profiles: [
    {
      url: 'x.com/um_kamieniec_',
      platform: 'X',
      name: 'Urząd Miasta Kamieniec',
      handle: '@UM_Kamieniec_',
      avatar: 'UM',
      bio: 'Konto parodiujące, niezwiązane z Urzędem Miasta Kamieniec Nadrzeczny. Śmiejemy się z urzędowego języka.',
      bioAnchor: 'profil:x.com/um_kamieniec_:opis',
      facts: ['Kamieniec Nadrzeczny', 'Dołączył: marzec 2023'],
      stats: [
        { label: 'obserwujących', value: '6 412' },
        { label: 'wpisów', value: '388' },
      ],
      about: [
        { text: 'Konto założone w marcu 2023 r.', anchor: 'profil:x.com/um_kamieniec_:zalozone' },
        { text: 'Nazwa konta zmieniona 1 raz, ostatnio w marcu 2023 r.' },
      ],
      posts: [
        {
          text: 'Komunikat: od 1 kwietnia obowiązuje zakaz grillowania na balkonach w parzyste weekendy. W nieparzyste grillujemy bez ograniczeń. Kara: 500 zł albo trzy kiełbaski.',
          when: '15 godz.',
          stats: '412 odpowiedzi · 5 980 polubień',
        },
        {
          text: 'Komunikat: rynek zostanie przemianowany na Plac Gołębi. Gołębie zostały poinformowane i wyraziły zgodę.',
          when: '1 tydz.',
          stats: '96 odpowiedzi · 2 100 polubień',
          anchor: 'profil:x.com/um_kamieniec_:wpis-plac-golebi',
        },
        { text: 'Komunikat: od poniedziałku kolejka do okienka nr 3 będzie stała w porządku alfabetycznym.', when: '2 tyg.', stats: '41 odpowiedzi · 870 polubień' },
      ],
    },
  ],
}
