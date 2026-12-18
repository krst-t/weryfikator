import type { WebBlock, WebContent } from './types'

/** Sprawa „Ratusz zostanie różowy”: żart urzędu na prima aprilis 2025 krąży bez daty. */

const ARTYKUL = 'www.kamieniec.gov.pl/aktualnosci/2025/ratusz-w-nowych-kolorach'
const PRZETARG = 'bip.kamieniec.gov.pl/przetargi/remont-dachu-ratusza'

const tresc = (dopisek: WebBlock[]): WebBlock[] => [
  { t: 'h1', text: 'Ratusz w nowych kolorach. Po remoncie będzie różowy' },
  { t: 'img', art: 'ratusz-rozowy', file: 'wizualizacja_ratusz.jpg', caption: 'Wizualizacja: ratusz po remoncie' },
  { t: 'p', text: 'Po konsultacjach z mieszkańcami ratusz zostanie pomalowany na kolor „pudrowy róż”. Wieża otrzyma odcień „malinowy”.' },
  { t: 'p', text: 'Prace mają ruszyć jeszcze w tym roku. Koszt malowania pokryje sprzedaż pamiątkowych różowych kubków.' },
  ...dopisek,
]

const DOPISEK = (anchor: string): WebBlock => ({ t: 'note', text: 'Aktualizacja 2.04.2025: To był nasz żart na prima aprilis 🙂 Ratusz zostaje w swoich kolorach.', anchor })

export const ratusz: WebContent = {
  images: [
    {
      file: 'wizualizacja_ratusz.jpg',
      art: 'ratusz-rozowy',
      alt: 'Wizualizacja różowego ratusza',
      meta: { width: 1920, height: 1200, bytes: 864_002, software: 'Blender 4.1', author: 'Wydział Promocji UM Kamieniec' },
      anchors: { software: 'exif:wizualizacja_ratusz.jpg:software' },
    },
  ],
  results: [
    {
      url: ARTYKUL,
      title: 'Ratusz w nowych kolorach. Po remoncie będzie różowy – Urząd Miasta',
      snippet: 'Po konsultacjach z mieszkańcami ratusz zostanie pomalowany na kolor „pudrowy róż”. Wieża otrzyma odcień „malinowy”.',
      keywords: ['ratusz', 'roz', 'kolor', 'malowan', 'remont', 'wizualiz', 'kamien', 'urzad'],
    },
    {
      url: PRZETARG,
      title: 'Przetarg: remont dachu ratusza – BIP Kamieniec Nadrzeczny',
      date: '28 lis 2026',
      snippet: 'Przedmiot zamówienia: wymiana pokrycia dachu i obróbek blacharskich budynku ratusza. Termin: do 30.06.2027.',
      keywords: ['ratusz', 'remont', 'przetarg', 'dach', 'bip', 'kamien', 'zamowien'],
      anchor: 'google:bip.kamieniec.gov.pl/przetargi/remont-dachu-ratusza',
    },
  ],
  pages: [
    {
      url: 'www.facebook.com/jolanta.nowak.kmn/posts/55310',
      title: 'Jolanta Nowak – Facebook',
      blocks: [
        { t: 'author', name: 'Jolanta Nowak', text: '6 godz. · Publiczny' },
        { t: 'p', text: 'Oni chyba oszaleli! Nasz ratusz będzie RÓŻOWY! Kto za to płaci?! 😡' },
        { t: 'img', art: 'ratusz-rozowy', file: 'ratusz_rozowy.jpg' },
        { t: 'meta', text: '1,2 tys. reakcji · 430 komentarzy' },
        { t: 'comment', author: 'Henryk P.', when: '5 godz.', text: 'Przecież to jest na stronie urzędu, więc prawda' },
      ],
    },
    {
      url: ARTYKUL,
      title: 'Ratusz w nowych kolorach – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Aktualności · 1.04.2025, 8:00', anchor: 'strona:kamieniec.gov.pl/aktualnosci/2025/ratusz-w-nowych-kolorach:data' },
        ...tresc([DOPISEK('strona:kamieniec.gov.pl/aktualnosci/2025/ratusz-w-nowych-kolorach:dopisek')]),
      ],
    },
    {
      url: PRZETARG,
      title: 'Remont dachu ratusza – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Zamówienia publiczne · ogłoszone 28.11.2026' },
        { t: 'h1', text: 'Przetarg: remont dachu ratusza' },
        {
          t: 'p',
          text: 'Przedmiot zamówienia: wymiana pokrycia dachu i obróbek blacharskich budynku ratusza wraz z naprawą rynien. Elewacja nie jest objęta zamówieniem.',
          anchor: 'strona:bip.kamieniec.gov.pl/przetargi/remont-dachu-ratusza:zakres',
        },
        { t: 'p', text: 'Termin wykonania: do 30.06.2027. Termin składania ofert: 22.12.2026.' },
      ],
    },
  ],
  lens: {
    'ratusz-rozowy': [
      { url: ARTYKUL, site: 'Urząd Miasta Kamieniec Nadrzeczny', title: 'Ratusz w nowych kolorach. Po remoncie będzie różowy', date: '1 kwi 2025', anchor: 'lens:kamieniec.gov.pl/aktualnosci/2025/ratusz-w-nowych-kolorach' },
      { url: 'www.facebook.com/jolanta.nowak.kmn/posts/55310', site: 'Facebook', title: 'Jolanta Nowak – Facebook', date: '6 godz. temu' },
    ],
  },
  tineye: {
    'ratusz-rozowy': [
      { url: ARTYKUL, site: 'kamieniec.gov.pl', title: 'Ratusz w nowych kolorach – Urząd Miasta', firstSeen: '01.04.2025', size: '1920 × 1200' },
      { url: 'www.facebook.com/jolanta.nowak.kmn/posts/55310', site: 'facebook.com', title: 'Jolanta Nowak – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
  archive: [
    {
      url: ARTYKUL,
      snapshots: [
        { at: '2025-04-01 09:12', title: 'Ratusz w nowych kolorach – Urząd Miasta', blocks: [{ t: 'meta', text: 'Aktualności · 1.04.2025, 8:00' }, ...tresc([])] },
        {
          at: '2025-04-03 17:40',
          title: 'Ratusz w nowych kolorach – Urząd Miasta',
          blocks: [{ t: 'meta', text: 'Aktualności · 1.04.2025, 8:00' }, ...tresc([DOPISEK('wayback:kamieniec.gov.pl/aktualnosci/2025/ratusz-w-nowych-kolorach:dopisek')])],
        },
      ],
    },
  ],
}
