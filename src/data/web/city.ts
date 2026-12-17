import type { Snapshot, WebBlock, WebContent } from './types'

/**
 * Tło miasta w serwisach-narzędziach: WHOIS stron miasta, ich kopie w Wayback Machine,
 * miejsca w Mapach Google, zbiory danych publicznych (dane.gov.pl) i przewoźnik miejski.
 * Same narzędzia (strony WHOIS, archiwum itd.) leżą w src/apps/edge/.
 */

const cennik = (price: string, extra: WebBlock[] = []): WebBlock[] => [
  { t: 'h1', text: 'Cennik biletów komunikacji miejskiej' },
  { t: 'p', text: `Bilet jednorazowy normalny: ${price}` },
  { t: 'p', text: 'Bilet 24-godzinny: 14,00 zł · Bilet miesięczny imienny: 110,00 zł' },
  ...extra,
  { t: 'note', text: 'Bilety kupisz w automatach na przystankach, w pojazdach i w aplikacji MPK.' },
]

const CENNIK_NOWY: WebBlock[] = cennik('4,40 zł (do 31 grudnia 2026 r.)', [
  {
    t: 'p',
    text: 'Aktualizacja 02.12.2026: od 1 stycznia 2027 r. bilet jednorazowy normalny kosztuje 5,20 zł, a ulgowy 2,60 zł (uchwała Rady Miasta nr XXIV/312/2026).',
    evidence: 'bilety-cennik',
  },
])

const snap = (at: string, title: string, blocks: WebBlock[]): Snapshot => ({ at, title, blocks })

export const city: WebContent = {
  sites: [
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
      url: 'dane.gov.pl/pl/dataset/stany-wod-wierna',
      title: 'Stany wód – rzeka Wierna, wodowskaz Kamieniec Nadrzeczny – dane.gov.pl',
      date: 'dzisiaj',
      snippet: 'Dobowe pomiary stanu wody (IMGW-PIB). Stan ostrzegawczy: 380 cm, stan alarmowy: 450 cm.',
      keywords: ['stan', 'wod', 'wiern', 'rzek', 'imgw', 'hydrolog', 'wodowskaz', 'pomiar'],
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
      blocks: cennik('4,40 zł (do 31 grudnia 2026 r.), od 1 stycznia 2027 r.: 5,20 zł'),
    },
  ],
  whois: [
    {
      domain: 'kamieniec.gov.pl',
      registrar: 'Naukowa i Akademicka Sieć Komputerowa',
      created: '11.05.1998',
      updated: '02.03.2026',
      expires: '11.05.2027',
      registrant: 'Gmina Miejska Kamieniec Nadrzeczny',
      nameservers: ['ns1.kamieniec.gov.pl', 'ns2.kamieniec.gov.pl'],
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
      url: 'www.mpk-kamieniec.pl/cennik',
      snapshots: [
        snap('2025-01-08 10:12', 'Cennik – MPK Kamieniec Nadrzeczny', cennik('4,40 zł')),
        snap('2025-08-19 07:55', 'Cennik – MPK Kamieniec Nadrzeczny', cennik('4,40 zł')),
        snap('2026-06-03 14:40', 'Cennik – MPK Kamieniec Nadrzeczny', cennik('4,40 zł')),
        snap('2026-11-30 19:02', 'Cennik – MPK Kamieniec Nadrzeczny', cennik('4,40 zł')),
        snap('2026-12-02 08:14', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_NOWY),
        snap('2026-12-11 16:31', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_NOWY),
      ],
    },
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
      street: { art: 'rynkowa', date: 'sierpień 2025' },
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
      id: 'stany-wod-wierna',
      title: 'Stany wód – rzeka Wierna, wodowskaz Kamieniec Nadrzeczny',
      publisher: 'Instytut Meteorologii i Gospodarki Wodnej – Państwowy Instytut Badawczy',
      updated: '17.12.2026',
      description: 'Dobowe pomiary stanu wody (o godz. 6:00) na wodowskazie Kamieniec Nadrzeczny.',
      keywords: ['stan', 'wod', 'wiern', 'rzek', 'imgw', 'hydrolog', 'powod', 'wodowskaz', 'kamien'],
      columns: ['Data', 'Stan wody [cm]', 'Ocena'],
      rows: [
        ['11.12.2026', '218', 'poniżej ostrzegawczego'],
        ['12.12.2026', '216', 'poniżej ostrzegawczego'],
        ['13.12.2026', '215', 'poniżej ostrzegawczego'],
        ['14.12.2026', '213', 'poniżej ostrzegawczego'],
        ['15.12.2026', '212', 'poniżej ostrzegawczego'],
        ['16.12.2026', '212', 'poniżej ostrzegawczego'],
        ['17.12.2026', '211', 'poniżej ostrzegawczego'],
      ],
      note: 'Stan ostrzegawczy: 380 cm · stan alarmowy: 450 cm. Najwyższy stan w ostatnich latach: 512 cm (15.04.2019).',
    },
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
    {
      id: 'ceny-biletow',
      title: 'Ceny biletów komunikacji miejskiej',
      publisher: 'MPK Kamieniec Nadrzeczny sp. z o.o.',
      updated: '02.12.2026',
      description: 'Ceny biletów obowiązujące w komunikacji miejskiej, z datą wejścia w życie.',
      keywords: ['bilet', 'cen', 'cennik', 'mpk', 'komunikac', 'tramwaj', 'autobus', 'kamien'],
      columns: ['Bilet', 'Cena [zł]', 'Obowiązuje od'],
      rows: [
        ['jednorazowy normalny', '4,40', '01.01.2024'],
        ['jednorazowy ulgowy', '2,20', '01.01.2024'],
        ['jednorazowy normalny', '5,20', '01.01.2027'],
        ['jednorazowy ulgowy', '2,60', '01.01.2027'],
      ],
      note: 'Podstawa: uchwała Rady Miasta nr XXIV/312/2026 z 28.11.2026.',
    },
    {
      id: 'programy-wsparcia',
      title: 'Programy wsparcia dla mieszkańców',
      publisher: 'Urząd Miasta Kamieniec Nadrzeczny',
      updated: '01.12.2026',
      description: 'Wykaz programów, w których miasto wypłaca świadczenia lub dofinansowania mieszkańcom.',
      keywords: ['program', 'wsparci', 'dofinans', 'swiadcz', 'bon', 'doplat', 'energet', 'urzad', 'kamien'],
      columns: ['Program', 'Dla kogo', 'Jak złożyć wniosek'],
      rows: [
        ['Dofinansowanie wymiany pieca', 'właściciele domów i mieszkań', 'w urzędzie lub przez ePUAP'],
        ['Dodatek mieszkaniowy', 'osoby o niskich dochodach', 'w urzędzie'],
        ['Karta Mieszkańca', 'mieszkańcy płacący podatki w mieście', 'w urzędzie lub przez ePUAP'],
      ],
      note: 'Miasto nigdy nie prosi o numer karty płatniczej ani kod CVV.',
    },
  ],
}
