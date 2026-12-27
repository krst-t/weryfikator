import type { WebContent } from './types'

/** Sprawa „Kino Wisła do wyburzenia”: wniosek złożony, decyzji nie ma, wizualizacja z innego miasta. */

const POST = 'www.facebook.com/kamieniecretro/posts/66120'
const WZ = 'bip.kamieniec.gov.pl/warunki-zabudowy'
const POZWOLENIA = 'bip.kamieniec.gov.pl/pozwolenia-2026'
const WYWIAD = 'kamieniec24.pl/2026/12/17/kino-wisla-wlasciciel'
const BOROWIEC = 'apartamenty-nadzalewem.pl/wizualizacje'

export const kino: WebContent = {
  sites: [
    { host: 'kinowisla.pl', name: 'Kino „Wisła”', tagline: 'Kino w Kamieńcu od 1961 roku', color: '#880e4f', font: 'serif', nav: [{ label: 'Repertuar', url: 'kinowisla.pl/repertuar' }] },
    { host: 'apartamenty-nadzalewem.pl', name: 'Apartamenty Nad Zalewem – Borowiec', color: '#00695c', font: 'sans' },
  ],
  results: [
    {
      url: WYWIAD,
      title: 'Właściciel kina „Wisła”: rozmawiamy z kilkoma firmami, nic nie podpisano',
      date: '2 godz. temu',
      snippet: 'Zapytaliśmy właściciela kina o plotki o sprzedaży i koparkach w styczniu.',
      keywords: ['kino', 'wisl', 'wyburz', 'deweloper', 'sprzed', 'wlasciciel', 'kamien', 'koparki', 'rozbiork'],
      anchor: 'google:kamieniec24.pl/2026/12/17/kino-wisla-wlasciciel',
    },
    {
      url: WZ,
      title: 'Wnioski o warunki zabudowy – BIP Kamieniec Nadrzeczny',
      snippet: 'Rejestr wniosków o wydanie decyzji o warunkach zabudowy: adres, data złożenia, stan sprawy.',
      keywords: ['warunk', 'zabudow', 'wniosek', 'bip', 'decyzj', 'kino', 'wisl', 'deweloper', 'budow'],
    },
    {
      url: POZWOLENIA,
      title: 'Wydane pozwolenia na budowę i rozbiórkę w 2026 r. – BIP Kamieniec Nadrzeczny',
      snippet: 'Wykaz pozwoleń na budowę i rozbiórkę wydanych przez starostę w 2026 roku.',
      keywords: ['pozwolen', 'rozbiork', 'wyburz', 'budow', 'bip', 'kino', 'wisl', 'zgod'],
    },
    {
      url: 'kinowisla.pl/repertuar',
      title: 'Repertuar – Kino „Wisła” Kamieniec Nadrzeczny',
      snippet: 'Seanse do 31 grudnia 2026. Świąteczne pokazy dla dzieci.',
      keywords: ['kino', 'wisl', 'repertuar', 'seans', 'film', 'kamien'],
    },
    {
      url: 'naszepetycje.pl/ratujmy-kino-wisla',
      title: 'Petycja: Ratujmy kino „Wisła”! · NaszePetycje.pl',
      date: '1 dzień temu',
      snippet: '3,4 tys. osób podpisało. Nie pozwólmy zburzyć najstarszego kina w mieście!',
      keywords: ['kino', 'wisl', 'petyc', 'ratuj', 'wyburz', 'podpis', 'kamien'],
    },
  ],
  pages: [
    { url: 'bip.kamieniec.gov.pl/pozwolenia-2026/112', title: 'Pozwolenie 112/2026 – BIP', blocks: [{ t: 'meta', text: '10.12.2026' }, { t: 'h1', text: 'Pozwolenie nr 112/2026' }, { t: 'p', text: 'Rozbiórka budynku gospodarczego, ul. Leśna 7. Inwestor: osoba prywatna.' }] },
    { url: 'bip.kamieniec.gov.pl/pozwolenia-2026/111', title: 'Pozwolenie 111/2026 – BIP', blocks: [{ t: 'meta', text: '02.12.2026' }, { t: 'h1', text: 'Pozwolenie nr 111/2026' }, { t: 'p', text: 'Budowa domu jednorodzinnego, ul. Słoneczna 3. Inwestor: osoba prywatna.' }] },
    { url: 'bip.kamieniec.gov.pl/pozwolenia-2026/110', title: 'Pozwolenie 110/2026 – BIP', blocks: [{ t: 'meta', text: '20.11.2026' }, { t: 'h1', text: 'Pozwolenie nr 110/2026' }, { t: 'p', text: 'Rozbudowa szkoły, ul. Polna 4. Inwestor: Gmina Kamieniec Nadrzeczny.' }] },
    {
      url: POST,
      title: 'Kamieniec Retro – Facebook',
      blocks: [
        { t: 'author', name: 'Kamieniec Retro', text: '7 godz. · Publiczny' },
        { t: 'p', text: 'Koniec epoki 😢 Deweloper kupił kino „Wisła”, w styczniu wchodzą koparki! Tak ma wyglądać to miejsce:' },
        { t: 'img', art: 'apartamentowiec', file: 'kino_wisla_wizualizacja.jpg' },
        { t: 'meta', text: '2,1 tys. reakcji · 640 komentarzy' },
      ],
    },
    {
      url: WYWIAD,
      title: 'Właściciel kina „Wisła” – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Kultura · 17 grudnia 2026 · Agata Lipiec' },
        { t: 'h1', text: 'Właściciel kina „Wisła”: rozmawiamy z kilkoma firmami, nic nie podpisano' },
        {
          t: 'p',
          text: '„Rozmawiamy z kilkoma firmami o przyszłości budynku, ale nic nie podpisaliśmy. Kino działa normalnie” – mówi Roman Szczęsny, właściciel kina.',
          anchor: 'strona:kamieniec24.pl/2026/12/17/kino-wisla-wlasciciel:wlasciciel',
        },
        { t: 'p', text: 'Zapytany o koparki w styczniu odpowiada: „Nie wiem, skąd ta informacja”.' },
      ],
    },
    {
      url: WZ,
      title: 'Warunki zabudowy – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Wnioski o wydanie decyzji o warunkach zabudowy' },
        { t: 'p', text: 'ul. Ogrodowa 14 · budynek usługowy · złożono 02.09.2026 · decyzja wydana 30.10.2026' },
        {
          t: 'p',
          text: 'ul. Kinowa 3 (działka kina „Wisła”) · budynek mieszkalny wielorodzinny · złożono 18.11.2026 · w toku, decyzji nie wydano',
          anchor: 'strona:bip.kamieniec.gov.pl/warunki-zabudowy:kinowa-3',
        },
        { t: 'p', text: 'ul. Polna 20 · dom jednorodzinny · złożono 25.11.2026 · w toku' },
        { t: 'note', text: 'Decyzja o warunkach zabudowy nie jest pozwoleniem na budowę ani na rozbiórkę.' },
      ],
    },
    {
      url: POZWOLENIA,
      title: 'Pozwolenia 2026 – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'h1', text: 'Wydane pozwolenia na budowę i rozbiórkę w 2026 r.' },
        { t: 'meta', text: 'Stan na 16.12.2026' },
        {
          t: 'links',
          title: 'Ostatnie pozwolenia',
          items: [
            { label: 'Rozbiórka budynku gospodarczego, ul. Leśna 7', url: 'bip.kamieniec.gov.pl/pozwolenia-2026/112', date: '10.12.2026' },
            { label: 'Budowa domu jednorodzinnego, ul. Słoneczna 3', url: 'bip.kamieniec.gov.pl/pozwolenia-2026/111', date: '02.12.2026' },
            { label: 'Rozbudowa szkoły, ul. Polna 4', url: 'bip.kamieniec.gov.pl/pozwolenia-2026/110', date: '20.11.2026' },
          ],
          anchor: 'strona:bip.kamieniec.gov.pl/pozwolenia-2026:lista',
        },
      ],
    },
    {
      url: 'kinowisla.pl/repertuar',
      title: 'Repertuar – Kino „Wisła”',
      blocks: [
        { t: 'h1', text: 'Repertuar' },
        { t: 'p', text: '18–23.12: „Zimowa przygoda” (dubbing) 15:00 · „Ostatni list” 18:00 · „Noc w muzeum sztuki” 20:30' },
        { t: 'p', text: '27–31.12: maraton filmów świątecznych. Repertuar na styczeń wkrótce.', anchor: 'strona:kinowisla.pl/repertuar:styczen' },
      ],
    },
    {
      url: 'naszepetycje.pl/ratujmy-kino-wisla',
      title: 'Petycja: Ratujmy kino „Wisła”!',
      blocks: [
        { t: 'h1', text: 'Ratujmy kino „Wisła”!' },
        { t: 'meta', text: '3,4 tys. podpisów · cel: 5 tys.', anchor: 'strona:naszepetycje.pl/ratujmy-kino-wisla:podpisy' },
        { t: 'p', text: 'Nie pozwólmy zburzyć najstarszego kina w mieście! Żądamy od władz wpisania budynku do rejestru zabytków.' },
      ],
    },
    {
      url: BOROWIEC,
      title: 'Wizualizacje – Apartamenty Nad Zalewem, Borowiec',
      blocks: [
        { t: 'h1', text: 'Apartamenty Nad Zalewem – wizualizacje' },
        { t: 'meta', text: 'Inwestycja w Borowcu, ul. Nadbrzeżna 12 · oddanie: 2026' },
        { t: 'img', art: 'apartamentowiec', file: 'nadzalewem_wizualizacja_1.jpg', caption: 'Wizualizacja budynku A' },
      ],
    },
  ],
  lens: {
    apartamentowiec: [
      {
        url: BOROWIEC,
        site: 'Apartamenty Nad Zalewem',
        title: 'Wizualizacje – Apartamenty Nad Zalewem, Borowiec',
        date: '3 mar 2025',
        anchor: 'lens:apartamenty-nadzalewem.pl/wizualizacje',
      },
      { url: POST, site: 'Facebook', title: 'Kamieniec Retro – Facebook', date: '7 godz. temu' },
    ],
  },
  tineye: {
    apartamentowiec: [
      { url: BOROWIEC, site: 'apartamenty-nadzalewem.pl', title: 'Wizualizacje – Apartamenty Nad Zalewem', firstSeen: '03.03.2025', size: '1920 × 1200' },
      { url: POST, site: 'facebook.com', title: 'Kamieniec Retro – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
}
