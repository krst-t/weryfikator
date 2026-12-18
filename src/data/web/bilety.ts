import { cennik, snap } from './city'
import type { WebBlock, WebContent } from './types'

/** Sprawa „Droższe bilety”: zaskakująca, ale prawdziwa informacja. */

const CENNIK_STARY = cennik('4,40 zł', [], 'wayback:mpk-kamieniec.pl/cennik:cena-stara')
const aktualizacja = (anchor: string): WebBlock[] => [
  {
    t: 'p',
    text: 'Aktualizacja 02.12.2026: od 1 stycznia 2027 r. bilet jednorazowy normalny kosztuje 5,20 zł, a ulgowy 2,60 zł (uchwała Rady Miasta nr XXIV/312/2026).',
    anchor,
  },
]
const CENNIK_NOWY = cennik('4,40 zł (do 31 grudnia 2026 r.)', aktualizacja('wayback:mpk-kamieniec.pl/cennik:aktualizacja'))
export const bilety: WebContent = {
  results: [
    {
      url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027',
      title: 'Uchwała nr XXIV/312/2026 w sprawie cen biletów komunikacji miejskiej',
      date: '26 lis 2026',
      snippet: 'Rada Miasta ustala cenę biletu jednorazowego normalnego na 5,20 zł. Uchwała wchodzi w życie 1 stycznia 2027 r.',
      keywords: ['bilet', 'cen', 'uchwal', 'komunikac', 'mpk', 'podwyz', '5,20', 'kamien', 'tramwaj', 'autobus', 'drozej', 'rada'],
      anchor: 'google:kamieniec.gov.pl/uchwaly/bilety-2027',
    },
    {
      url: 'kamieniec24.pl/2026/11/27/bilety-drozeja',
      title: 'Bilety drożeją od stycznia. Jednorazowy za 5,20 zł',
      date: '27 lis 2026',
      snippet: 'Radni przegłosowali podwyżkę cen biletów komunikacji miejskiej. Za bilet jednorazowy zapłacimy 80 groszy więcej.',
      keywords: ['bilet', 'cen', 'drozej', 'podwyz', 'komunikac', 'kamien', '5,20', 'tramwaj', 'autobus'],
    },
    {
      url: 'www.facebook.com/groups/kamieniec/posts/bilety',
      title: 'Kamieniec – grupa mieszkańców | „to fejk, ceny się nie zmieniają”',
      date: '2 godz. temu',
      snippet: 'Ludzie, nie dajcie się nabrać, to fejk, ceny się nie zmieniają. Udostępnijcie, żeby inni nie panikowali.',
      keywords: ['bilet', 'cen', 'fejk', 'fake', 'kamien', 'podwyz', 'grup'],
      anchor: 'google:facebook.com/groups/kamieniec/posts/bilety',
    },
  ],
  pages: [
    {
      // podmienia cennik z tła: nowa cena jest treścią tej sprawy
      url: 'www.mpk-kamieniec.pl/cennik',
      title: 'Cennik – MPK Kamieniec Nadrzeczny',
      blocks: cennik('4,40 zł (do 31 grudnia 2026 r.)', [
        { t: 'p', text: 'Od 1 stycznia 2027 r.: bilet jednorazowy normalny 5,20 zł, ulgowy 2,60 zł.', anchor: 'strona:mpk-kamieniec.pl/cennik:cena-2027' },
      ]),
    },
    {
      url: 'x.com/ania_kamieniec/status/1868021455120113',
      title: 'Ania z Kamieńca na X: „Serio?! Od stycznia bilet jednorazowy…”',
      blocks: [
        { t: 'author', name: 'Ania z Kamieńca (@ania_kamieniec)', url: 'x.com/ania_kamieniec', text: '3 godz.' },
        { t: 'p', text: 'Serio?! Od stycznia bilet jednorazowy w Kamieńcu ma kosztować 5,20 zł zamiast 4,40. Ktoś wie, czy to nie jakiś fejk?' },
        { t: 'meta', text: '540 polubień · 212 odpowiedzi' },
        { t: 'comment', author: 'Piotr', when: '2 godz.', text: 'Było w Kamieniec24, rada miasta to przegłosowała' },
        { t: 'comment', author: 'Jarek Mazur', url: 'www.facebook.com/jarek.mazur.75', when: '2 godz.', text: 'fejk, nie wierzcie' },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027',
      title: 'Uchwała nr XXIV/312/2026 – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Uchwały Rady Miasta · sesja z 26.11.2026' },
        { t: 'h1', text: 'Uchwała nr XXIV/312/2026 Rady Miasta Kamieniec Nadrzeczny w sprawie cen biletów komunikacji miejskiej' },
        { t: 'p', text: '§ 1. Ustala się cenę biletu jednorazowego normalnego w wysokości 5,20 zł oraz ulgowego w wysokości 2,60 zł.', anchor: 'strona:kamieniec.gov.pl/uchwaly/bilety-2027:par1' },
        { t: 'p', text: '§ 2. Uchwała wchodzi w życie z dniem 1 stycznia 2027 roku.' },
        { t: 'note', text: 'Uchwała przyjęta 21 głosami „za”, przy 2 głosach „przeciw”.' },
      ],
    },
    {
      url: 'kamieniec24.pl/2026/11/27/bilety-drozeja',
      title: 'Bilety drożeją od stycznia – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Komunikacja · 27 listopada 2026' },
        { t: 'h1', text: 'Bilety drożeją od stycznia. Jednorazowy za 5,20 zł' },
        { t: 'lead', text: 'Radni przegłosowali w czwartek podwyżkę cen biletów. Za bilet jednorazowy zapłacimy 80 groszy więcej.', anchor: 'strona:kamieniec24.pl/2026/11/27/bilety-drozeja:lead' },
        { t: 'p', text: 'Przewoźnik tłumaczy podwyżkę wyższymi kosztami energii i wynagrodzeń.' },
        { t: 'p', text: 'Ceny biletów miesięcznych pozostaną bez zmian: miesięczny imienny nadal kosztuje 110 zł.', anchor: 'strona:kamieniec24.pl/2026/11/27/bilety-drozeja:miesieczne' },
      ],
    },
    {
      url: 'www.facebook.com/groups/kamieniec/posts/bilety',
      title: 'Kamieniec – grupa mieszkańców | Facebook',
      blocks: [
        { t: 'h1', text: 'Kamieniec – grupa mieszkańców' },
        { t: 'meta', text: 'Grupa publiczna · 12 tys. członków' },
        { t: 'comment', author: 'Jarek Mazur', url: 'www.facebook.com/jarek.mazur.75', when: '2 godz. temu', text: 'Ludzie, nie dajcie się nabrać, to fejk, ceny się nie zmieniają. Udostępnijcie, żeby inni nie panikowali.', anchor: 'strona:facebook.com/groups/kamieniec/posts/bilety:jarek-mazur' },
        { t: 'comment', author: 'Ewa Nowicka', when: '1 godz. temu', text: 'A skąd to wiesz?' },
        { t: 'comment', author: 'Jarek Mazur', url: 'www.facebook.com/jarek.mazur.75', when: '1 godz. temu', text: 'Po prostu wiem, zawsze tak straszą' },
      ],
    },
  ],
  profiles: [
    {
      url: 'x.com/ania_kamieniec',
      platform: 'X',
      name: 'Ania z Kamieńca',
      handle: '@ania_kamieniec',
      avatar: 'A',
      bio: 'Kamieniec Nadrzeczny · nauczycielka · rower i kawa',
      facts: ['Kamieniec Nadrzeczny', 'Dołączyła: marzec 2015'],
      stats: [
        { label: 'obserwujących', value: '1 204' },
        { label: 'obserwowanych', value: '388' },
        { label: 'wpisów', value: '6 912' },
      ],
      about: [
        { text: 'Konto założone w marcu 2015 r.', anchor: 'profil:x.com/ania_kamieniec:zalozone' },
        { text: 'Nazwa użytkownika nie zmieniała się od założenia konta.' },
      ],
      posts: [
        { text: 'Serio?! Od stycznia bilet jednorazowy w Kamieńcu ma kosztować 5,20 zł zamiast 4,40. Ktoś wie, czy to nie jakiś fejk?', when: '3 godz.', stats: '212 odpowiedzi · 540 polubień' },
        { text: 'Nowa ścieżka rowerowa nad Wierną wreszcie otwarta 🚲', when: '2 dni', stats: '31 odpowiedzi · 190 polubień' },
        { text: 'Kto idzie w sobotę na jarmark na rynku?', when: '5 dni', stats: '12 odpowiedzi · 64 polubienia' },
      ],
    },
    {
      url: 'www.facebook.com/jarek.mazur.75',
      platform: 'Facebook',
      name: 'Jarek Mazur',
      avatar: 'J',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączył: luty 2011'],
      stats: [{ label: 'znajomych', value: '487' }],
      about: [{ text: 'Profil utworzono w lutym 2011 r.' }],
      posts: [
        { text: 'Ludzie, nie dajcie się nabrać, to fejk, ceny się nie zmieniają. Udostępnijcie, żeby inni nie panikowali.', when: '2 godz.', stats: '18 reakcji · 4 komentarze' },
        { text: 'Kibicujemy w sobotę! ⚽', when: '4 dni', stats: '42 reakcje' },
      ],
    },
  ],  archive: [
    {
      url: 'www.mpk-kamieniec.pl/cennik',
      snapshots: [
        snap('2025-01-08 10:12', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_STARY),
        snap('2025-08-19 07:55', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_STARY),
        snap('2026-06-03 14:40', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_STARY),
        snap('2026-11-30 19:02', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_STARY),
        snap('2026-12-02 08:14', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_NOWY),
        snap('2026-12-11 16:31', 'Cennik – MPK Kamieniec Nadrzeczny', CENNIK_NOWY),
      ],
    },
  ],
  datasets: [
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
      anchors: { 2: 'dane:ceny-biletow:normalny-2027' },
      note: 'Podstawa: uchwała Rady Miasta nr XXIV/312/2026 z 26.11.2026.',
    },
  ],
}
