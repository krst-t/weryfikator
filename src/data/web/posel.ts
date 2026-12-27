import type { WebContent } from './types'

/** Sprawa „Poseł zagłosował przeciw dodatkom dla strażaków”: portal ma rację, a wydruk posła dotyczy poprawki. Poseł, klub i ustawa są zmyślone. */
const ARTYKUL = 'sejmowy-podglad.pl/dolny-przeciw-dodatkom'
const GLOSOWANIE = 'www.sejm.gov.pl/glosowania/64'
const POSEL = 'x.com/marek_dolny'

export const posel: WebContent = {
  sites: [
    { host: 'sejmowy-podglad.pl', name: 'Sejmowy Podgląd', tagline: 'Kto jak głosuje', color: '#6a1b9a', font: 'serif' },
    { host: 'www.sejm.gov.pl', name: 'Sejm Rzeczypospolitej Polskiej', tagline: 'Głosowania i stenogramy', color: '#8d1b2f', font: 'serif' },
  ],
  results: [
    { url: ARTYKUL, title: 'Poseł Dolny zagłosował przeciw dodatkom dla strażaków', date: 'wczoraj', snippet: 'Głosowanie nr 64, druk 1184. Sprawdziliśmy listę imienną.', keywords: ['posel', 'dolny', 'strazak', 'dodat', 'glosow', 'przeciw', 'sejm', 'ustaw'] },
    { url: GLOSOWANIE, title: 'Głosowanie nr 64: całość projektu ustawy, druk 1184 – Sejm RP', snippet: 'Wyniki imienne: ustawa o dodatkach dla strażaków ochotników.', keywords: ['glosow', 'sejm', '64', 'druk', '1184', 'strazak', 'dodat', 'dolny', 'ustaw', 'wynik'] },
    { url: 'www.sejm.gov.pl/stenogram/dolny-1184', title: 'Stenogram: poseł Marek Dolny, druk 1184 – Sejm RP', snippet: 'Wypowiedź w dyskusji nad ustawą o dodatkach dla strażaków.', keywords: ['stenogram', 'dolny', 'sejm', 'strazak', 'druk', '1184', 'marek', 'dodat'] },
  ],
  pages: [
    {
      url: ARTYKUL,
      title: 'Poseł Dolny przeciw dodatkom – Sejmowy Podgląd',
      blocks: [
        { t: 'meta', text: '16 grudnia 2026' },
        { t: 'h1', text: 'Poseł Dolny zagłosował przeciw dodatkom dla strażaków' },
        { t: 'lead', text: 'Ustawa o dodatkach dla strażaków ochotników przeszła, ale bez głosu posła Marka Dolnego.' },
        { t: 'p', text: 'Źródło: głosowanie nr 64 nad całością projektu, druk nr 1184, 15.12.2026.', anchor: 'strona:sejmowy-podglad.pl/dolny:numery' },
        { t: 'author', name: 'Marek Dolny (@marek_dolny)', url: POSEL, text: 'odpowiedź posła na X: „Kłamstwo, głosowałem ZA!”' },
      ],
    },
    {
      url: GLOSOWANIE,
      title: 'Głosowanie nr 64 – Sejm RP',
      blocks: [
        { t: 'h1', text: 'Głosowanie nr 64: całość projektu, druk nr 1184' },
        { t: 'meta', text: 'Ustawa o dodatkach dla strażaków ochotników · 15.12.2026 · za: 241, przeciw: 198' },
        { t: 'table', columns: ['Poseł', 'Głos'], rows: [['Dębska Anna', 'za'], ['Dolny Marek', 'PRZECIW'], ['Drozd Piotr', 'za']], anchors: { 1: 'strona:sejm.gov.pl/glosowania/64:dolny' } },
        { t: 'p', text: 'Klub Nowa Równowaga (do którego należy poseł Dolny): za 0, przeciw 41.', anchor: 'strona:sejm.gov.pl/glosowania/64:klub' },
        { t: 'links', title: 'Zobacz też', items: [{ label: 'Głosowanie nr 61: poprawka nr 7 do druku 1184', url: 'www.sejm.gov.pl/glosowania/61' }, { label: 'Stenogram: wypowiedź posła Dolnego', url: 'www.sejm.gov.pl/stenogram/dolny-1184' }] },
      ],
    },
    { url: 'www.sejm.gov.pl/glosowania/61', title: 'Głosowanie nr 61 – Sejm RP', blocks: [{ t: 'h1', text: 'Głosowanie nr 61: poprawka nr 7 do druku 1184' }, { t: 'p', text: 'Poprawka przesuwała wejście ustawy w życie na 2029 rok. Dolny Marek: za. Poprawkę odrzucono.' }] },
    { url: 'www.sejm.gov.pl/stenogram/dolny-1184', title: 'Stenogram – Sejm RP', blocks: [{ t: 'h1', text: 'Stenogram z posiedzenia, 15.12.2026' }, { t: 'p', text: 'Poseł Marek Dolny: „Szanuję strażaków, ale państwa na to nie stać. Dlatego zagłosujemy przeciw tej ustawie”.', anchor: 'strona:sejm.gov.pl/stenogram:dolny' }] },
  ],
  profiles: [
    {
      url: POSEL,
      platform: 'X',
      name: 'Marek Dolny',
      handle: '@marek_dolny',
      avatar: 'MD',
      bio: 'Poseł, klub Nowa Równowaga.',
      facts: ['Dołączył: 2014'],
      stats: [{ label: 'obserwujących', value: '22 tys.' }],
      about: [{ text: 'Konto założone w 2014 r.' }],
      posts: [
        { text: 'KŁAMSTWO! Głosowałem ZA, oto wydruk z sejmowego systemu 👇 x.com/marek_dolny/status/wydruk', when: '10 godz.', stats: '1,4 tys. podań dalej' },
        { text: 'Strażacy zawsze mogą na mnie liczyć! Zdjęcie: x.com/marek_dolny/status/straz', when: '2 mies.' },
      ],
    },
  ],
}
posel.pages!.push(
  { url: 'x.com/marek_dolny/status/wydruk', title: 'Marek Dolny na X: wydruk', blocks: [{ t: 'author', name: 'Marek Dolny (@marek_dolny)', url: POSEL, text: '10 godz.' }, { t: 'p', text: 'KŁAMSTWO! Głosowałem ZA, oto wydruk z sejmowego systemu 👇' }, { t: 'img', art: 'wydruk-glosowanie', file: 'wydruk_dolny.jpg', anchor: 'strona:x.com/marek_dolny:wydruk' }] },
  { url: 'x.com/marek_dolny/status/straz', title: 'Marek Dolny na X: ze strażakami', blocks: [{ t: 'author', name: 'Marek Dolny (@marek_dolny)', url: POSEL, text: '2 mies.' }, { t: 'p', text: 'Strażacy zawsze mogą na mnie liczyć!' }, { t: 'img', art: 'posel-strazacy', file: 'dolny_straz.jpg', anchor: 'strona:x.com/marek_dolny:straz' }] },
)
