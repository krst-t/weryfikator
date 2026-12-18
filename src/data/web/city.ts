import type { Snapshot, WebBlock, WebContent } from './types'

/**
 * Tło miasta w serwisach-narzędziach: WHOIS stron miasta, ich kopie w Wayback Machine,
 * miejsca w Mapach Google, zbiory danych publicznych (dane.gov.pl) i przewoźnik miejski.
 * Same narzędzia (strony WHOIS, archiwum itd.) leżą w src/apps/edge/.
 */

/** Cennik MPK; sprawa „Droższe bilety” podmienia stronę cennika na wersję z nową ceną. */
export const cennik = (price: string, extra: WebBlock[] = [], priceAnchor?: string): WebBlock[] => [
  { t: 'h1', text: 'Cennik biletów komunikacji miejskiej' },
  { t: 'p', text: `Bilet jednorazowy normalny: ${price}`, anchor: priceAnchor },
  { t: 'p', text: 'Bilet 24-godzinny: 14,00 zł · Bilet miesięczny imienny: 110,00 zł' },
  ...extra,
  { t: 'note', text: 'Bilety kupisz w automatach na przystankach, w pojazdach i w aplikacji MPK.' },
]

export const snap = (at: string, title: string, blocks: WebBlock[]): Snapshot => ({ at, title, blocks })

export const city: WebContent = {
  sites: [
    // regionalny portal, który przepisuje cudze teksty (sprawy „Opłata za ławkę” i „Tysiące przeciw ścieżce”)
    { host: 'wiescizpowiatu.pl', name: 'Wieści z Powiatu', tagline: 'Portal informacyjny powiatu kamienieckiego', color: '#37474f', font: 'serif' },
    {
      host: 'www.mpk-kamieniec.pl',
      name: 'MPK Kamieniec Nadrzeczny',
      tagline: 'Miejskie Przedsiębiorstwo Komunikacyjne',
      color: '#b8860b',
      font: 'sans',
      nav: [
        { label: 'Rozkłady jazdy', url: 'www.mpk-kamieniec.pl' },
        { label: 'Cennik', url: 'www.mpk-kamieniec.pl/cennik' },
      ],
    },
  ],
  results: [
    {
      url: 'www.mpk-kamieniec.pl/cennik',
      title: 'Cennik biletów – MPK Kamieniec Nadrzeczny',
      snippet: 'Bilet jednorazowy normalny, 24-godzinny i miesięczny. Ceny obowiązujące w komunikacji miejskiej w Kamieńcu Nadrzecznym.',
      keywords: ['bilet', 'cen', 'cennik', 'mpk', 'komunikac', 'kamien', 'tramwaj', 'autobus', 'przewoz'],
    },
    {
      url: 'www.whois.com/whois',
      title: 'WHOIS – sprawdź, kto i kiedy zarejestrował domenę',
      snippet: 'Wyszukaj domenę, aby zobaczyć datę rejestracji, abonenta, rejestratora i serwery nazw.',
      keywords: ['whois', 'domen', 'wlascicie', 'rejestrac', 'rejestrator', 'abonent'],
    },
    {
      url: 'web.archive.org',
      title: 'Wayback Machine – Internet Archive',
      snippet: 'Przeglądaj dawne wersje stron internetowych. Ponad 900 miliardów zapisanych stron.',
      keywords: ['wayback', 'archiw', 'internet', 'kopi', 'histori', 'dawn', 'usunie'],
    },
    {
      url: 'tineye.com',
      title: 'TinEye – wyszukiwanie obrazem',
      snippet: 'Odwrotne wyszukiwanie obrazów: sprawdź, gdzie obraz pojawił się w sieci i kiedy znaleziono go po raz pierwszy.',
      keywords: ['tineye', 'odwrot', 'obraz', 'grafik'],
    },
    {
      url: 'www.google.com/maps',
      title: 'Mapy Google',
      snippet: 'Znajdź miejsca, sprawdź dojazd i obejrzyj ulice w Street View.',
      keywords: ['map', 'street', 'dojazd', 'gdzie', 'adres'],
    },
    {
      url: 'dane.gov.pl',
      title: 'Otwarte dane – dane.gov.pl',
      snippet: 'Portal otwartych danych: zbiory instytucji publicznych, m.in. GUS, IMGW i samorządów.',
      keywords: ['dane', 'danych', 'publiczn', 'statyst', 'gus', 'imgw', 'otwart', 'zbior'],
    },
  ],
  pages: [
    {
      url: 'www.mpk-kamieniec.pl',
      title: 'MPK Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Miejskie Przedsiębiorstwo Komunikacyjne' },
        { t: 'p', text: 'Dwie linie tramwajowe i czternaście linii autobusowych. Rozkłady jazdy znajdziesz na przystankach i w aplikacji MPK.' },
        { t: 'links', title: 'Na skróty', items: [{ label: 'Cennik biletów', url: 'www.mpk-kamieniec.pl/cennik' }] },
      ],
    },
    {
      url: 'www.mpk-kamieniec.pl/cennik',
      title: 'Cennik – MPK Kamieniec Nadrzeczny',
      blocks: cennik('4,40 zł'),
    },
  ],
  whois: [
    {
      domain: 'wiescizpowiatu.pl',
      registrar: 'Domeny Regionalne sp. z o.o.',
      created: '02.03.2015',
      updated: '01.03.2026',
      expires: '02.03.2027',
      registrant: 'Wydawnictwo Powiatowe sp. z o.o.',
      nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'],
      anchors: { created: 'whois:wiescizpowiatu.pl:created' },
    },
    {
      domain: 'kamieniec.gov.pl',
      registrar: 'Naukowa i Akademicka Sieć Komputerowa',
      created: '11.05.1998',
      updated: '02.03.2026',
      expires: '11.05.2027',
      registrant: 'Gmina Miejska Kamieniec Nadrzeczny',
      nameservers: ['ns1.kamieniec.gov.pl', 'ns2.kamieniec.gov.pl'],
      anchors: { registrant: 'whois:kamieniec.gov.pl:registrant' },
    },
    {
      domain: 'kamieniec24.pl',
      registrar: 'Domeny Regionalne sp. z o.o.',
      created: '17.09.2008',
      updated: '05.09.2026',
      expires: '17.09.2027',
      registrant: 'Media Kamieniec sp. z o.o.',
      nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'],
    },
    {
      domain: 'mpk-kamieniec.pl',
      registrar: 'Domeny Regionalne sp. z o.o.',
      created: '23.01.2003',
      updated: '14.01.2026',
      expires: '23.01.2027',
      registrant: 'Miejskie Przedsiębiorstwo Komunikacyjne w Kamieńcu Nadrzecznym sp. z o.o.',
      nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'],
    },
    {
      domain: 'kamieniec.info',
      registrar: 'WebDomeny24 sp. z o.o.',
      created: '30.06.2006',
      updated: '28.06.2026',
      expires: '30.06.2027',
      registrant: 'Dane ukryte (abonent jest osobą fizyczną)',
      nameservers: ['ns1.webdomeny24.net', 'ns2.webdomeny24.net'],
    },
  ],
  archive: [
    {
      url: 'www.kamieniec.gov.pl',
      snapshots: ['2012-04-02 11:20', '2018-10-15 09:03', '2023-03-21 13:45', '2026-12-01 08:00'].map((at) =>
        snap(at, 'Urząd Miasta Kamieniec Nadrzeczny', [
          { t: 'h1', text: 'Witamy w serwisie Urzędu Miasta' },
          { t: 'p', text: 'Oficjalny serwis Urzędu Miasta Kamieniec Nadrzeczny: aktualności, komunikaty i uchwały rady miasta.' },
        ]),
      ),
    },
  ],
  places: [
    {
      id: 'rynek',
      name: 'Rynek i ratusz',
      kind: 'Zabytek · Urząd Miasta',
      address: 'Rynek 1, Kamieniec Nadrzeczny',
      x: 47,
      y: 42,
      keywords: ['rynek', 'ratusz', 'urzad', 'miast', 'centrum', 'star', 'kamien'],
      description: 'Rynek Starego Miasta z ratuszem, w którym mieści się Urząd Miasta.',
      street: { art: 'rynek', date: 'sierpień 2025' },
    },
    {
      id: 'rynkowa',
      name: 'ul. Rynkowa',
      kind: 'Ulica',
      address: 'ul. Rynkowa, Stare Miasto, Kamieniec Nadrzeczny',
      x: 52,
      y: 56,
      keywords: ['rynkow', 'ulic', 'centrum', 'star', 'kamien'],
      description: 'Ulica Starego Miasta prowadząca od rynku w stronę rzeki Wierna.',
      street: { art: 'rynkowa', date: 'sierpień 2025', anchor: 'streetview:rynkowa:zdjecie' },
    },
    {
      id: 'most',
      name: 'Most Kamienny',
      kind: 'Most · zabytek',
      address: 'Most Kamienny na rzece Wierna',
      x: 60,
      y: 72,
      keywords: ['most', 'kamienn', 'wiern', 'rzek'],
      description: 'Najstarszy most w mieście, nad rzeką Wierna.',
    },
    {
      id: 'wodowskaz',
      name: 'Wodowskaz Kamieniec Nadrzeczny',
      kind: 'Stacja hydrologiczna IMGW-PIB',
      address: 'Bulwar Nadrzeczny, Kamieniec Nadrzeczny',
      x: 70,
      y: 70,
      keywords: ['wodowskaz', 'imgw', 'hydrolog', 'wiern', 'rzek', 'stan', 'wod'],
      description: 'Pomiar poziomu wody w rzece Wierna. Aktualne dane publikuje IMGW-PIB (także w portalu dane.gov.pl).',
    },
    {
      id: 'torowa',
      name: 'ul. Torowa',
      kind: 'Ulica',
      address: 'ul. Torowa, Kamieniec Nadrzeczny',
      x: 26,
      y: 24,
      keywords: ['torow', 'ulic', 'dworzec', 'dworc', 'kamien', 'budow'],
      description: 'Ulica przy torach kolejowych, między dworcem a zajezdnią tramwajową.',
      street: { art: 'torowa', date: 'sierpień 2025', anchor: 'streetview:torowa:zdjecie' },
    },
    {
      id: 'zajezdnia',
      name: 'MPK – zajezdnia tramwajowa',
      kind: 'Przedsiębiorstwo komunikacyjne',
      address: 'ul. Torowa 12, Kamieniec Nadrzeczny',
      x: 22,
      y: 30,
      keywords: ['mpk', 'zajezdni', 'tramwaj', 'autobus', 'komunikac', 'bilet'],
    },
    {
      id: 'dworzec',
      name: 'Dworzec kolejowy',
      kind: 'Stacja kolejowa',
      address: 'pl. Dworcowy 1, Kamieniec Nadrzeczny',
      x: 30,
      y: 18,
      keywords: ['dworzec', 'pkp', 'kolej', 'pociag', 'stacj'],
    },
    {
      id: 'redakcja',
      name: 'Sprawdzam.net – redakcja',
      kind: 'Redakcja',
      address: 'ul. Długa 8, Kamieniec Nadrzeczny',
      x: 38,
      y: 48,
      keywords: ['sprawdzam', 'redakc'],
      description: 'Tu pracujesz.',
    },
  ],
  datasets: [
    {
      id: 'ludnosc',
      title: 'Ludność miasta Kamieniec Nadrzeczny',
      publisher: 'Główny Urząd Statystyczny',
      updated: '30.06.2026',
      description: 'Liczba mieszkańców według stanu na 31 grudnia.',
      keywords: ['ludnosc', 'mieszkanc', 'gus', 'statyst', 'kamien', 'liczb'],
      columns: ['Rok', 'Ludność'],
      rows: [
        ['2021', '48 912'],
        ['2022', '48 640'],
        ['2023', '48 377'],
        ['2024', '48 105'],
        ['2025', '47 890'],
      ],
    },
  ],
}
