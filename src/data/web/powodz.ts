import type { WebBlock, WebContent } from './types'

/** Sprawa „Powódź w Kamieńcu Nadrzecznym”: zdjęcie z 2019 roku udostępniane jako wczorajsze. */

const ARTYKUL_2019 = 'kamieniec24.pl/2019/04/15/powodz-zalala-centrum'
const KOMUNIKAT = 'www.kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna'
const FORUM = 'forum.kamieniec.info/watek/powodz-w-kamiencu'

const artykul2019 = (full: boolean): WebBlock[] => [
  { t: 'meta', text: 'Wiadomości · 15 kwietnia 2019, 07:12' },
  { t: 'h1', text: 'Woda zalała centrum Kamieńca. Wierna przekroczyła stan alarmowy' },
  ...(full ? [{ t: 'lead', text: 'W nocy z niedzieli na poniedziałek rzeka wystąpiła z brzegów. Zalane są ulice Starego Miasta i rynek.' } as const] : []),
  { t: 'img', art: 'flood', file: 'ulica_rynkowa_2019.jpg', caption: 'Ulica Rynkowa w niedzielę wieczorem. Fot. Czytelnik Kamieniec24' },
  { t: 'p', text: 'Strażacy od wieczora wypompowują wodę z piwnic. Najtrudniejsza sytuacja jest przy ulicy Rynkowej, gdzie woda sięga progów sklepów.' },
  ...(full ? [{ t: 'p', text: 'Według służb poziom rzeki powinien zacząć opadać we wtorek.' } as const] : []),
]

export const powodz: WebContent = {
  // alertów RCB nie ma w wyszukiwarce: cisza to nie dowód, ale można ją wyciąć
  absences: [{ anchor: 'google:brak:alert-rcb-powodz', tool: 'google', keywords: ['alert', 'rcb'] }],
  images: [
    {
      // oryginał z artykułu ma metadane; Facebook usuwa je z plików we wpisach
      file: 'ulica_rynkowa_2019.jpg',
      art: 'flood',
      alt: 'Zalana ulica Rynkowa',
      meta: {
        width: 4032,
        height: 3024,
        bytes: 2_513_408,
        taken: '14.04.2019 18:30',
        make: 'samsung',
        model: 'SM-G960F',
        fNumber: 'f/1.5',
        exposure: '1/120 s',
        iso: 200,
        focal: '4 mm',
        flash: 'Bez lampy błyskowej',
      },
      anchors: { taken: 'exif:ulica_rynkowa_2019.jpg:taken' },
    },
  ],
  results: [
    {
      url: ARTYKUL_2019,
      title: 'Woda zalała centrum Kamieńca. Wierna przekroczyła stan alarmowy',
      date: '15 kwi 2019',
      snippet: 'W nocy z niedzieli na poniedziałek Wierna wystąpiła z brzegów. Woda zalała ulice Starego Miasta i rynek…',
      keywords: ['powod', 'zala', 'kamien', 'wiern', 'woda', 'rzek', 'centrum', 'ulic', 'rynkow'],
    },
    {
      url: KOMUNIKAT,
      title: 'Sytuacja hydrologiczna: stan rzeki Wierna w normie – Urząd Miasta',
      date: 'wczoraj',
      snippet: 'Centrum Zarządzania Kryzysowego informuje: stan wody poniżej ostrzegawczego, brak podtopień na terenie miasta.',
      keywords: ['powod', 'zala', 'kamien', 'wiern', 'woda', 'rzek', 'hydrolog', 'kryzys', 'sluzb', 'stan', 'ewakuac', 'komunikat'],
      anchor: 'google:kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna',
    },
    {
      url: 'kamieniec24.pl/2026/12/16/pogoda',
      title: 'Pogoda: sucho i słonecznie, Wierna płynie spokojnie',
      date: 'wczoraj',
      snippet: 'Ostatnia doba bez opadów. Synoptycy zapowiadają suchy tydzień, poziom rzeki od kilku dni się nie zmienia.',
      keywords: ['pogod', 'kamien', 'wiern', 'deszcz', 'opad', 'rzek', 'woda', 'powod'],
    },
    {
      url: FORUM,
      title: 'Powódź w Kamieńcu?? – Forum Kamieniec.info',
      date: '8 godz. temu',
      snippet: '„u nas też leje, pewnie prawda” · „ktoś coś wie?” · 14 odpowiedzi',
      keywords: ['powod', 'kamien', 'forum', 'zala', 'woda', 'ewakuac'],
      anchor: 'google:forum.kamieniec.info/watek/powodz-w-kamiencu',
    },
    {
      url: 'dane.gov.pl/pl/dataset/stany-wod-wierna',
      title: 'Stany wód – rzeka Wierna, wodowskaz Kamieniec Nadrzeczny – dane.gov.pl',
      date: 'dzisiaj',
      snippet: 'Dobowe pomiary stanu wody (IMGW-PIB). Stan ostrzegawczy: 380 cm, stan alarmowy: 450 cm.',
      keywords: ['stan', 'wod', 'wiern', 'rzek', 'imgw', 'hydrolog', 'wodowskaz', 'pomiar', 'powod'],
    },
  ],
  pages: [
    {
      url: 'www.facebook.com/grzegorz.wolny.kamieniec/posts/10161204',
      title: 'Grzegorz Wolny – Facebook',
      blocks: [
        { t: 'author', name: 'Grzegorz Wolny', url: 'www.facebook.com/grzegorz.wolny.kamieniec', text: '9 godz. · Publiczny' },
        { t: 'p', text: 'UWAGA!!! Kamieniec Nadrzeczny pod wodą, rzeka wylała w nocy, a służby milczą!!! Udostępniaj, zanim usuną! 🌊' },
        { t: 'img', art: 'flood', file: 'zalane_centrum.jpg' },
        { t: 'meta', text: '8,4 tys. reakcji · 1,3 tys. komentarzy' },
        { t: 'comment', author: 'Magda K.', text: 'Boże, to przy rynku?! Mama tam mieszka, dzwonię do niej', when: '8 godz.' },
        { t: 'comment', author: 'Tomasz W.', text: 'Udostępniłem, niech wszyscy wiedzą', when: '7 godz.' },
        { t: 'comment', author: 'Ewa S.', text: 'Czy ktoś ma jakieś oficjalne informacje? Dostał ktoś Alert RCB?', when: '6 godz.' },
      ],
    },
    { url: ARTYKUL_2019, title: 'Woda zalała centrum Kamieńca – Kamieniec24', blocks: artykul2019(true) },
    {
      url: KOMUNIKAT,
      title: 'Sytuacja hydrologiczna – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Komunikat · 16.12.2026, 21:00' },
        { t: 'h1', text: 'Sytuacja hydrologiczna: stan rzeki Wierna w normie' },
        {
          t: 'p',
          text: 'Centrum Zarządzania Kryzysowego informuje, że stan wody w rzece Wierna wynosi 212 cm i jest poniżej stanu ostrzegawczego (380 cm). W ciągu ostatniej doby służby nie odnotowały podtopień na terenie miasta.',
          anchor: 'strona:kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna:stan',
        },
        { t: 'p', text: 'Nie ma potrzeby ewakuacji. Prosimy nie powtarzać niesprawdzonych informacji.' },
        { t: 'note', text: 'Komunikaty o zagrożeniach publikujemy wyłącznie na tej stronie i w systemie powiadomień SMS.' },
      ],
    },
    {
      url: 'kamieniec24.pl/2026/12/16/pogoda',
      title: 'Pogoda: sucho i słonecznie – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Pogoda · 16 grudnia 2026' },
        { t: 'h1', text: 'Pogoda: sucho i słonecznie, Wierna płynie spokojnie' },
        { t: 'p', text: 'Ostatnia doba minęła bez opadów. Synoptycy zapowiadają suchy tydzień, a poziom rzeki od kilku dni się nie zmienia.' },
      ],
    },
    {
      url: FORUM,
      title: 'Powódź w Kamieńcu?? – Forum Kamieniec.info',
      blocks: [
        { t: 'h1', text: 'Powódź w Kamieńcu??' },
        { t: 'comment', author: 'marek_77', when: '8 godz. temu', text: 'Widzieliście to zdjęcie na fejsie? Podobno całe centrum pod wodą' },
        { t: 'comment', author: 'basia.k', when: '8 godz. temu', text: 'u nas też leje, pewnie prawda', anchor: 'forum:kamieniec.info/watek/powodz-w-kamiencu:basia-k' },
        { t: 'comment', author: 'tomasz_r', when: '7 godz. temu', text: 'ktoś coś wie? mam rodzinę na Rynkowej' },
        { t: 'comment', author: 'Kasia', when: '5 godz. temu', text: 'Byłam rano w centrum i było sucho…' },
      ],
    },
  ],
  lens: {
    flood: [
      {
        url: ARTYKUL_2019,
        site: 'Kamieniec24',
        title: 'Woda zalała centrum Kamieńca. Wierna przekroczyła stan alarmowy',
        date: '15 kwi 2019',
        anchor: 'lens:kamieniec24.pl/2019/04/15/powodz-zalala-centrum',
      },
      { url: FORUM, site: 'Forum Kamieniec.info', title: 'Powódź w Kamieńcu??', date: '8 godz. temu' },
    ],
  },
  tineye: {
    flood: [
      {
        url: ARTYKUL_2019,
        site: 'kamieniec24.pl',
        title: 'Woda zalała centrum Kamieńca – Kamieniec24',
        firstSeen: '15.04.2019',
        size: '4032 × 3024',
        anchor: 'tineye:kamieniec24.pl/2019/04/15/powodz-zalala-centrum',
      },
      { url: 'www.facebook.com/grzegorz.wolny.kamieniec/posts/10161204', site: 'facebook.com', title: 'Grzegorz Wolny – Facebook', firstSeen: '17.12.2026', size: '2048 × 1536' },
      { url: FORUM, site: 'forum.kamieniec.info', title: 'Powódź w Kamieńcu?? – Forum Kamieniec.info', firstSeen: '17.12.2026', size: '1024 × 768' },
    ],
  },
  archive: [
    {
      url: ARTYKUL_2019,
      snapshots: ['2019-04-15 09:31', '2020-11-02 18:20', '2024-05-17 06:58'].map((at) => ({
        at,
        title: 'Woda zalała centrum Kamieńca – Kamieniec24',
        blocks: artykul2019(false),
      })),
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/grzegorz.wolny.kamieniec',
      platform: 'Facebook',
      name: 'Grzegorz Wolny',
      bio: 'Mówię, jak jest. Nie dam się uciszyć!',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączył: listopad 2026'],
      stats: [
        { label: 'znajomych', value: '23' },
        { label: 'obserwujących', value: '312' },
      ],
      about: [
        { text: 'Profil utworzono 21 listopada 2026 r.', anchor: 'profil:facebook.com/grzegorz.wolny.kamieniec:utworzono' },
        { text: 'Brak zdjęcia profilowego.' },
        { text: 'Imię na profilu zmieniono 2 razy, ostatnio 3 grudnia 2026 r.' },
        { text: 'Wszystkie 14 wpisów opublikowano w ciągu ostatnich 4 tygodni.' },
      ],
      posts: [
        { text: 'UWAGA!!! Kamieniec Nadrzeczny pod wodą, rzeka wylała w nocy, a służby milczą!!! Udostępniaj, zanim usuną! 🌊', when: '9 godz.', stats: '8,4 tys. reakcji · 12 tys. udostępnień' },
        { text: 'Od jutra zakaz wjazdu do centrum dla aut starszych niż 10 lat!!! Udostępnij, zanim usuną!', when: '3 dni', stats: '1,1 tys. reakcji · 2,3 tys. udostępnień' },
        { text: 'Komputery w urzędzie znowu nie działają, kolejka do drzwi!!!', when: '2 tyg.', stats: '640 reakcji · 1,5 tys. udostępnień' },
      ],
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
      anchors: { 6: 'dane:stany-wod-wierna:17.12.2026' },
      note: 'Stan ostrzegawczy: 380 cm · stan alarmowy: 450 cm. Najwyższy stan w ostatnich latach: 512 cm (15.04.2019).',
    },
  ],
}
