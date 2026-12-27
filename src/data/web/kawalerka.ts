import type { WebContent } from './types'

/** Sprawa „Kawalerka za 1100 zł”: ogłoszenie ze zdjęciami hotelu, pod adresem stoi magazyn. */

const POST = 'www.facebook.com/groups/mieszkania-kamieniec/posts/7731'
const OGLOSZENIE = 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-1100'
const INNE = 'ogloszenia-kamieniec.pl/mieszkania/wynajem?dzielnica=fabryczna'
const HOTEL = 'casa-ribeira-porto.pt/pt/quartos'

export const kawalerka: WebContent = {
  sites: [
    { host: 'ogloszenia-kamieniec.pl', name: 'Ogłoszenia Kamieniec', tagline: 'Kupię, sprzedam, wynajmę', color: '#f9a825', font: 'sans' },
    { host: 'casa-ribeira-porto.pt', name: 'Casa Ribeira – Porto', tagline: 'Boutique hotel', color: '#6d4c41', font: 'serif' },
  ],
  results: [
    {
      url: OGLOSZENIE,
      title: 'Kawalerka 28 m², ul. Fabryczna 18, 1100 zł/mies. – Ogłoszenia Kamieniec',
      date: '2 dni temu',
      snippet: 'Słoneczna kawalerka w kamienicy z 1930 roku, po remoncie, w pełni umeblowana. Właściciel za granicą.',
      keywords: ['kawalerk', 'mieszkan', 'wynaj', 'fabryczn', 'kamien', 'ogloszen', '1100', 'najem'],
    },
    {
      url: INNE,
      title: 'Mieszkania na wynajem: okolice ul. Fabrycznej – Ogłoszenia Kamieniec',
      snippet: '12 ogłoszeń: kawalerki i mieszkania dwupokojowe, ceny od 2000 zł miesięcznie.',
      keywords: ['kawalerk', 'mieszkan', 'wynaj', 'fabryczn', 'kamien', 'ogloszen', 'cen', 'najem'],
    },
  ],
  pages: [
    { url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-kolejowa', title: 'Kawalerka, ul. Kolejowa 4', blocks: [{ t: 'h1', text: 'Kawalerka 27 m², ul. Kolejowa 4' }, { t: 'p', text: '2000 zł/mies. + czynsz. Oglądanie w weekendy, kaucja przy podpisaniu umowy.' }] },
    { url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-6', title: 'Kawalerka, ul. Fabryczna 6', blocks: [{ t: 'h1', text: 'Kawalerka 30 m², ul. Fabryczna 6' }, { t: 'p', text: '2150 zł/mies. + czynsz. Po remoncie, dostępna od lutego.' }] },
    { url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-hutnicza', title: 'Kawalerka, ul. Hutnicza 2', blocks: [{ t: 'h1', text: 'Kawalerka 25 m², ul. Hutnicza 2' }, { t: 'p', text: '2050 zł/mies. + czynsz. Blisko przystanku, zapraszam do oglądania.' }] },
    { url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-22', title: 'Kawalerka, ul. Fabryczna 22', blocks: [{ t: 'h1', text: 'Kawalerka 32 m², ul. Fabryczna 22' }, { t: 'p', text: '2300 zł/mies. + czynsz. Balkon i miejsce parkingowe.' }] },
    {
      url: POST,
      title: 'Mieszkania Kamieniec – wynajem | Facebook',
      blocks: [
        { t: 'h1', text: 'Mieszkania Kamieniec – wynajem' },
        { t: 'author', name: 'Ola Szymańska', text: '5 godz. · Grupa' },
        { t: 'p', text: 'Znalazłam kawalerkę na Fabrycznej za 1100 zł! Właściciel jest w Norwegii i prosi o 1500 zł zaliczki, zanim przyśle klucze. Warto? Link: ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-1100' },
        { t: 'img', art: 'kawalerka', file: 'kawalerka_1.jpg' },
        {
          t: 'comment',
          author: 'Ola Szymańska',
          when: '4 godz.',
          text: 'Poprosiłam o rozmowę wideo, żeby pokazał mieszkanie. Odpisał: „Nie mogę, na platformie wiertniczej mam słaby internet. Wpłać zaliczkę, to wyślę klucze kurierem”.',
          anchor: 'strona:facebook.com/groups/mieszkania-kamieniec/posts/7731:wideo',
        },
        { t: 'comment', author: 'Ola Szymańska', when: '4 godz.', text: 'Przysłał mi też skan dowodu, żebym mu zaufała:' },
        { t: 'img', art: 'dowod-skan', file: 'skan_dowodu.jpg', caption: 'Skan dowodu od „właściciela”', anchor: 'strona:facebook.com/groups/mieszkania-kamieniec/posts/7731:skan-dowodu' },
        { t: 'comment', author: 'Piotr W.', when: '3 godz.', text: 'Za taką cenę na Fabrycznej? Coś mi tu nie pasuje' },
      ],
    },
    {
      url: OGLOSZENIE,
      title: 'Kawalerka 28 m², ul. Fabryczna 18 – Ogłoszenia Kamieniec',
      blocks: [
        { t: 'meta', text: 'Mieszkania › Wynajem · dodano 15.12.2026' },
        { t: 'h1', text: 'Kawalerka 28 m², ul. Fabryczna 18, 1100 zł/mies.' },
        { t: 'img', art: 'kawalerka', file: 'kawalerka_fabryczna.jpg' },
        { t: 'p', text: 'Słoneczna kawalerka w kamienicy z 1930 roku, po remoncie, w pełni umeblowana. Media w cenie. Wolna od zaraz.' },
        { t: 'p', text: 'Mieszkam w Norwegii i nie mogę pokazać mieszkania osobiście. Po wpłacie zaliczki 1500 zł wyślę klucze i umowę kurierem.' },
        { t: 'note', text: 'Kontakt tylko przez wiadomości w serwisie.' },
      ],
    },
    {
      url: INNE,
      title: 'Wynajem: okolice ul. Fabrycznej – Ogłoszenia Kamieniec',
      blocks: [
        { t: 'h1', text: 'Mieszkania na wynajem: okolice ul. Fabrycznej' },
        {
          t: 'links',
          title: 'Ogłoszenia (12)',
          items: [
            { label: 'Kawalerka 27 m², ul. Kolejowa 4 – 2000 zł/mies.', url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-kolejowa', date: '14.12.2026' },
            { label: 'Kawalerka 30 m², ul. Fabryczna 6 – 2150 zł/mies.', url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-6', date: '12.12.2026' },
            { label: 'Kawalerka 25 m², ul. Hutnicza 2 – 2050 zł/mies.', url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-hutnicza', date: '10.12.2026' },
            { label: 'Kawalerka 32 m², ul. Fabryczna 22 – 2300 zł/mies.', url: 'ogloszenia-kamieniec.pl/mieszkania/kawalerka-fabryczna-22', date: '08.12.2026' },
          ],
          anchor: 'strona:ogloszenia-kamieniec.pl/mieszkania/wynajem:ceny',
        },
      ],
    },
    {
      url: HOTEL,
      title: 'Quartos – Casa Ribeira, Porto',
      blocks: [
        { t: 'h1', text: 'Os nossos quartos' },
        { t: 'img', art: 'kawalerka', file: 'quarto_duplo.jpg', caption: 'Quarto duplo com vista' },
        { t: 'p', text: 'Quartos renovados em 2022, no centro histórico do Porto.' },
      ],
    },
  ],
  tineye: {
    kawalerka: [
      {
        url: HOTEL,
        site: 'casa-ribeira-porto.pt',
        title: 'Quartos – Casa Ribeira, Porto',
        firstSeen: '18.05.2022',
        size: '2400 × 1500',
        anchor: 'tineye:casa-ribeira-porto.pt/pt/quartos',
      },
      { url: OGLOSZENIE, site: 'ogloszenia-kamieniec.pl', title: 'Kawalerka 28 m², ul. Fabryczna 18', firstSeen: '15.12.2026', size: '1200 × 750' },
    ],
  },
  lens: {
    kawalerka: [
      { url: HOTEL, site: 'Casa Ribeira – Porto', title: 'Quartos – Casa Ribeira', date: '18 maj 2022', anchor: 'lens:casa-ribeira-porto.pt/pt/quartos' },
      { url: OGLOSZENIE, site: 'Ogłoszenia Kamieniec', title: 'Kawalerka 28 m², ul. Fabryczna 18', date: '2 dni temu' },
    ],
  },
  places: [
    {
      id: 'fabryczna-18',
      name: 'ul. Fabryczna 18',
      kind: 'Adres',
      address: 'ul. Fabryczna 18, Kamieniec Nadrzeczny',
      x: 84,
      y: 60,
      keywords: ['fabryczn', '18', 'ulic', 'kamien', 'adres'],
      description: 'Ulica w dzielnicy przemysłowej, przy bocznicy kolejowej.',
      anchor: 'mapy:fabryczna-18:karta',
      street: { art: 'hala-magazyn', date: 'listopad 2025', anchor: 'streetview:fabryczna-18:zdjecie' },
    },
  ],
}
