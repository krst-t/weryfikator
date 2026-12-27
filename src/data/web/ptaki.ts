import type { WebContent } from './types'

/** Sprawa „Ptaki spadły po włączeniu masztu 5G”: zdjęcie z Nowego Roku 2021 za granicą, maszt nie ma 5G. */

const POST = 'www.facebook.com/stop5gkamieniec/posts/880'
const UKE = 'mapanadajnikow.uke.gov.pl/stacja/kamieniec-sloneczna-40'
const PIW = 'piw.kamieniec.pl/komunikaty/ptaki'
const NL = 'dagblad-zuid.nl/2021/01/01/dode-vogels-na-vuurwerk'

export const ptaki: WebContent = {
  sites: [
    { host: 'mapanadajnikow.uke.gov.pl', name: 'Mapa nadajników – Urząd Komunikacji Elektronicznej', color: '#283593', font: 'sans' },
    { host: 'piw.kamieniec.pl', name: 'Powiatowy Inspektorat Weterynarii w Kamieńcu Nadrzecznym', color: '#2e7d32', font: 'sans' },
    { host: 'dagblad-zuid.nl', name: 'Dagblad Zuid', tagline: 'Nieuws uit het zuiden', color: '#e65100', font: 'serif' },
  ],
  results: [
    {
      url: UKE,
      title: 'Stacja bazowa: Kamieniec Nadrzeczny, ul. Słoneczna 40 – Mapa nadajników UKE',
      snippet: 'Lokalizacja, operator i technologie stacji bazowej telefonii komórkowej.',
      keywords: ['5g', 'maszt', 'nadajnik', 'stacj', 'uke', 'sloneczn', 'kamien', 'lte', 'antena', 'telefon'],
    },
    {
      url: 'mapanadajnikow.uke.gov.pl',
      title: 'Mapa nadajników – UKE',
      snippet: 'Sprawdź, gdzie stoją nadajniki telefonii komórkowej i jakie technologie obsługują.',
      keywords: ['5g', 'maszt', 'nadajnik', 'mapa', 'uke', 'stacj', 'lte'],
    },
    {
      url: PIW,
      title: 'Komunikat w sprawie informacji o martwych ptakach – PIW Kamieniec',
      date: '2 godz. temu',
      snippet: 'Inspektorat nie otrzymał zgłoszeń o padnięciu ptaków na terenie miasta.',
      keywords: ['ptak', 'martw', 'padniec', 'weterynar', 'piw', 'kamien', '5g', 'maszt', 'zglosz'],
      anchor: 'google:piw.kamieniec.pl/komunikaty/ptaki',
    },
    {
      url: 'naszepetycje.pl/stop-maszt-sloneczna',
      title: 'Petycja: Stop masztowi na Słonecznej! · NaszePetycje.pl',
      date: '3 tyg. temu',
      snippet: '900 osób podpisało. Nie chcemy masztu obok domów!',
      keywords: ['maszt', '5g', 'petyc', 'sloneczn', 'podpis', 'kamien', 'stop'],
    },
  ],
  pages: [
    { url: 'mapanadajnikow.uke.gov.pl/stacja/kamieniec-dluga-2', title: 'Stacja: ul. Długa 2', blocks: [{ t: 'h1', text: 'ul. Długa 2 (dach budynku)' }, { t: 'p', text: 'Technologie: LTE. W użyciu od 2016 roku.' }] },
    { url: 'mapanadajnikow.uke.gov.pl/stacja/kamieniec-torowa-12', title: 'Stacja: ul. Torowa 12', blocks: [{ t: 'h1', text: 'ul. Torowa 12' }, { t: 'p', text: 'Technologie: LTE. W użyciu od 2021 roku.' }] },
    { url: 'www.facebook.com/stop5gkamieniec', title: 'Stop 5G Kamieniec | Facebook', blocks: [{ t: 'h1', text: 'Stop 5G Kamieniec' }, { t: 'p', text: 'Strona mieszkańców przeciwnych nowym masztom. 1 240 obserwujących.' }, { t: 'links', title: 'Posty', items: [{ label: 'Martwe ptaki pod masztem', url: 'www.facebook.com/stop5gkamieniec/posts/880', date: '8 godz.' }] }] },
    {
      url: POST,
      title: 'Stop 5G Kamieniec – Facebook',
      blocks: [
        { t: 'author', name: 'Stop 5G Kamieniec', url: 'www.facebook.com/stop5gkamieniec', text: '8 godz. · Publiczny' },
        {
          t: 'p',
          text: 'Po włączeniu masztu 5G ptaki spadają z nieba!!! Tego nie pokażą w telewizji. Udostępnij, zanim nas zablokują!',
          anchor: 'strona:facebook.com/stop5gkamieniec/posts/880:tresc',
        },
        { t: 'img', art: 'ptaki-maszt', file: 'ptaki_maszt.jpg' },
        { t: 'meta', text: '1,9 tys. reakcji · 2,6 tys. udostępnień' },
      ],
    },
    {
      url: UKE,
      title: 'Stacja bazowa Słoneczna 40 – Mapa nadajników UKE',
      blocks: [
        { t: 'h1', text: 'Stacja bazowa: Kamieniec Nadrzeczny, ul. Słoneczna 40' },
        { t: 'p', text: 'Maszt o wysokości 40 m, w użyciu od 2019 roku. Operatorzy: 2.', anchor: 'strona:mapanadajnikow.uke.gov.pl/stacja/kamieniec-sloneczna-40:maszt' },
        {
          t: 'p',
          text: 'Technologie na tej stacji: LTE 800, LTE 1800, LTE 2600. 5G: brak nadajników.',
          anchor: 'strona:mapanadajnikow.uke.gov.pl/stacja/kamieniec-sloneczna-40:technologie',
        },
        { t: 'note', text: 'Dane z pozwoleń radiowych, stan na 15.12.2026.' },
      ],
    },
    {
      url: 'mapanadajnikow.uke.gov.pl',
      title: 'Mapa nadajników – UKE',
      blocks: [
        { t: 'h1', text: 'Mapa nadajników' },
        { t: 'p', text: 'Wyszukaj stację bazową po adresie. W powiecie kamienieckim jest 37 stacji.' },
        {
          t: 'links',
          title: 'Stacje w Kamieńcu Nadrzecznym',
          items: [
            { label: 'ul. Słoneczna 40', url: UKE },
            { label: 'ul. Długa 2 (dach budynku)', url: 'mapanadajnikow.uke.gov.pl/stacja/kamieniec-dluga-2' },
            { label: 'ul. Torowa 12', url: 'mapanadajnikow.uke.gov.pl/stacja/kamieniec-torowa-12' },
          ],
        },
      ],
    },
    {
      url: PIW,
      title: 'Komunikat – PIW w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026' },
        { t: 'h1', text: 'Komunikat w sprawie informacji o martwych ptakach' },
        {
          t: 'p',
          text: 'W związku z wpisami w internecie informujemy, że inspektorat nie otrzymał w ostatnich tygodniach żadnego zgłoszenia o masowym padnięciu ptaków na terenie miasta.',
          anchor: 'strona:piw.kamieniec.pl/komunikaty/ptaki:tresc',
        },
        { t: 'p', text: 'Martwe dzikie ptaki można zgłaszać pod numerem 41 555 60 60.' },
      ],
    },
    {
      url: 'naszepetycje.pl/stop-maszt-sloneczna',
      title: 'Petycja: Stop masztowi na Słonecznej!',
      blocks: [
        { t: 'h1', text: 'Stop masztowi na Słonecznej!' },
        { t: 'meta', text: '900 podpisów · cel: 2 tys.', anchor: 'strona:naszepetycje.pl/stop-maszt-sloneczna:podpisy' },
        { t: 'p', text: 'Nie chcemy masztu obok naszych domów. Żądamy jego przeniesienia!' },
      ],
    },
    {
      url: NL,
      title: 'Dode vogels na vuurwerk – Dagblad Zuid',
      blocks: [
        { t: 'meta', text: 'Nieuws · 1 januari 2021' },
        { t: 'h1', text: 'Tientallen dode vogels gevonden na vuurwerk' },
        { t: 'img', art: 'ptaki-maszt', file: 'dode_vogels.jpg', caption: 'Foto: lezer' },
        { t: 'p', text: 'Na de jaarwisseling werden in de binnenstad tientallen dode spreeuwen gevonden. Deskundigen wijzen op schrik door vuurwerk.' },
      ],
    },
  ],
  tineye: {
    'ptaki-maszt': [
      {
        url: NL,
        site: 'dagblad-zuid.nl',
        title: 'Dode vogels na vuurwerk – Dagblad Zuid',
        firstSeen: '01.01.2021',
        size: '2048 × 1280',
        anchor: 'tineye:dagblad-zuid.nl/2021/01/01/dode-vogels-na-vuurwerk',
      },
      { url: POST, site: 'facebook.com', title: 'Stop 5G Kamieniec – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
  lens: {
    'ptaki-maszt': [
      { url: NL, site: 'Dagblad Zuid', title: 'Tientallen dode vogels gevonden na vuurwerk', date: '1 sty 2021', anchor: 'lens:dagblad-zuid.nl/2021/01/01/dode-vogels-na-vuurwerk' },
      { url: POST, site: 'Facebook', title: 'Stop 5G Kamieniec – Facebook', date: '8 godz. temu' },
    ],
  },
}
