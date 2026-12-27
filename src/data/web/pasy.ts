import type { WebContent } from './types'

/** Sprawa „60% zabitych kierowców miało zapięte pasy”: prawdziwa liczba i zły wniosek. */
const RAPORT = 'kamieniec-nadrzeczny.policja.gov.pl/statystyki/raport-2025'
const POST = 'www.facebook.com/wolnosc.za.kolkiem/posts/3021'

export const pasy: WebContent = {
  sites: [{ host: 'www.krbrd.gov.pl', name: 'Krajowa Rada Bezpieczeństwa Ruchu Drogowego', color: '#c62828', font: 'sans' }],
  // (40 ÷ 5) ÷ (60 ÷ 95) ≈ 12,7
  calc: [{ value: 12.67, tolerance: 0.12, anchor: 'kalkulator:pasy-ryzyko' }],
  results: [
    { url: RAPORT, title: 'Raport o wypadkach w powiecie kamienieckim 2025 – KPP', snippet: 'Wypadki śmiertelne: 10 kierowców, 6 miało zapięte pasy. Uwagi autorów o tym, jak czytać te dane.', keywords: ['raport', 'wypad', 'pas', 'zabit', 'kierowc', 'polic', 'powiat', 'zapiet', 'kamien', 'statyst'] },
    { url: 'www.krbrd.gov.pl/badania/pasy', title: 'Używanie pasów bezpieczeństwa w Polsce – KRBRD', snippet: 'Pasy zapina 95% kierowców i 96% pasażerów z przodu.', keywords: ['pas', 'zapin', 'zapiet', 'kierowc', 'badani', 'krbrd', 'bezpieczenstw'], anchor: 'google:krbrd.gov.pl/badania/pasy' },
  ],
  pages: [
    {
      url: POST,
      title: 'Wolność za kółkiem – Facebook',
      blocks: [
        { t: 'author', name: 'Wolność za kółkiem', text: '7 godz. · Publiczny' },
        { t: 'p', text: 'Większość zabitych kierowców MIAŁA zapięte pasy! Sami policzcie, czy to ratuje życie. Dane z raportu policji.' },
        { t: 'img', art: 'pasy-grafika', file: 'pasy_60.jpg' },
        { t: 'comment', author: 'Wojtek', when: '5 godz.', text: 'Mnie pas złamał dwa żebra, od tej pory nie zapinam', anchor: 'strona:facebook.com/wolnosc.za.kolkiem/posts/3021:zebra' },
      ],
    },
    {
      url: RAPORT,
      title: 'Raport 2025 – KPP',
      blocks: [
        { t: 'h1', text: 'Wypadki śmiertelne w powiecie w 2025 roku' },
        { t: 'p', text: 'Zginęło 10 kierowców. Pasy miało zapiętych 6 z nich, czyli 60%.', anchor: 'strona:policja/raport-2025:60-procent' },
        { t: 'p', text: 'Uwaga autorów: z tej liczby nie wynika, że pasy nie chronią. Prawie wszyscy kierowcy je zapinają, więc trzeba porównać ryzyko w obu grupach.', anchor: 'strona:policja/raport-2025:uwaga-autorow' },
        { t: 'p', text: 'Jak to policzyć: niezapięci to 40% zabitych, ale tylko 5% kierowców (40 ÷ 5). Zapięci to 60% zabitych i 95% kierowców (60 ÷ 95). Podziel pierwszy wynik przez drugi.' },
        { t: 'note', text: 'Dane dotyczą jednego powiatu i jednego roku.', anchor: 'strona:policja/raport-2025:jeden-powiat' },
      ],
    },
    { url: 'www.krbrd.gov.pl/badania/pasy', title: 'Pasy bezpieczeństwa – KRBRD', blocks: [{ t: 'h1', text: 'Używanie pasów bezpieczeństwa w Polsce' }, { t: 'p', text: 'Pasy zapina 95% kierowców i 96% pasażerów z przodu.', anchor: 'strona:krbrd.gov.pl/badania/pasy:95' }] },
  ],
}
