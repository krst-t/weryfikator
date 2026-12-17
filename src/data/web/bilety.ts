import type { WebContent } from './types'

/** Sprawa „Droższe bilety”: zaskakująca, ale prawdziwa informacja. */
export const bilety: WebContent = {
  results: [
    {
      url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027',
      title: 'Uchwała nr XXIV/312/2026 w sprawie cen biletów komunikacji miejskiej',
      date: '28 lis 2026',
      snippet: 'Rada Miasta ustala cenę biletu jednorazowego normalnego na 5,20 zł. Uchwała wchodzi w życie 1 stycznia 2027 r.',
      keywords: ['bilet', 'cen', 'uchwal', 'komunikac', 'mpk', 'podwyz', '5,20', 'kamien', 'tramwaj', 'autobus', 'drozej', 'rada'],
      evidence: 'bilety-uchwala',
    },
    {
      url: 'kamieniec24.pl/2026/11/29/bilety-drozeja',
      title: 'Bilety drożeją od stycznia. Jednorazowy za 5,20 zł',
      date: '29 lis 2026',
      snippet: 'Radni przegłosowali podwyżkę cen biletów komunikacji miejskiej. Za bilet jednorazowy zapłacimy 80 groszy więcej.',
      keywords: ['bilet', 'cen', 'drozej', 'podwyz', 'komunikac', 'kamien', '5,20', 'tramwaj', 'autobus'],
    },
    {
      url: 'www.facebook.com/groups/kamieniec/posts/bilety',
      title: 'Kamieniec – grupa mieszkańców | „to fejk, ceny się nie zmieniają”',
      date: '2 godz. temu',
      snippet: 'Ludzie, nie dajcie się nabrać, to fejk, ceny się nie zmieniają. Udostępnijcie, żeby inni nie panikowali.',
      keywords: ['bilet', 'cen', 'fejk', 'fake', 'kamien', 'podwyz', 'grup'],
      evidence: 'bilety-fejk',
    },
  ],
  pages: [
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
        { t: 'meta', text: 'Uchwały Rady Miasta · 28.11.2026' },
        { t: 'h1', text: 'Uchwała nr XXIV/312/2026 Rady Miasta Kamieniec Nadrzeczny w sprawie cen biletów komunikacji miejskiej' },
        { t: 'p', text: '§ 1. Ustala się cenę biletu jednorazowego normalnego w wysokości 5,20 zł oraz ulgowego w wysokości 2,60 zł.', evidence: 'bilety-uchwala' },
        { t: 'p', text: '§ 2. Uchwała wchodzi w życie z dniem 1 stycznia 2027 roku.' },
        { t: 'note', text: 'Uchwała przyjęta 21 głosami „za”, przy 2 głosach „przeciw”.' },
      ],
    },
    {
      url: 'kamieniec24.pl/2026/11/29/bilety-drozeja',
      title: 'Bilety drożeją od stycznia – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Komunikacja · 29 listopada 2026' },
        { t: 'h1', text: 'Bilety drożeją od stycznia. Jednorazowy za 5,20 zł' },
        { t: 'lead', text: 'Radni przegłosowali podwyżkę cen biletów. Za bilet jednorazowy zapłacimy 80 groszy więcej.' },
        { t: 'p', text: 'Przewoźnik tłumaczy podwyżkę wyższymi kosztami energii i wynagrodzeń. Ceny biletów miesięcznych pozostaną bez zmian.' },
      ],
    },
    {
      url: 'www.facebook.com/groups/kamieniec/posts/bilety',
      title: 'Kamieniec – grupa mieszkańców | Facebook',
      blocks: [
        { t: 'h1', text: 'Kamieniec – grupa mieszkańców' },
        { t: 'meta', text: 'Grupa publiczna · 12 tys. członków' },
        { t: 'comment', author: 'Jarek Mazur', url: 'www.facebook.com/jarek.mazur.75', when: '2 godz. temu', text: 'Ludzie, nie dajcie się nabrać, to fejk, ceny się nie zmieniają. Udostępnijcie, żeby inni nie panikowali.', evidence: 'bilety-fejk' },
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
      about: [{ text: 'Konto założone w marcu 2015 r.' }, { text: 'Nazwa użytkownika nie zmieniała się od założenia konta.' }],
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
  ],
}
