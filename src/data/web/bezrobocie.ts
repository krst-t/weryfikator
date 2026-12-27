import type { WebContent } from './types'

/** Sprawa „Wykres, na którym bezrobocie wystrzeliło”: oś ucięta na 5,0%. */
const POST = 'x.com/prawdziwa_gospodarka/status/1868390011827455'

export const bezrobocie: WebContent = {
  results: [
    { url: 'dane.gov.pl/pl/dataset/bezrobocie-kamieniec', title: 'Stopa bezrobocia – powiat kamieniecki – dane.gov.pl', snippet: 'Dane GUS na koniec października, lata 2021–2026.', keywords: ['bezroboc', 'gus', 'stop', 'dane', 'kamien', 'prac', 'powiat', 'wykres'] },
    { url: 'kamieniec24.pl/2026/10/08/hutnik-zwolnienia', title: 'Hutnik zwolni 80 osób', date: '8 paź 2026', snippet: 'Zakład tłumaczy decyzję spadkiem zamówień.', keywords: ['bezroboc', 'zwoln', 'hutnik', 'zaklad', 'prac', 'kamien'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Prawdziwa Gospodarka na X',
      blocks: [
        { t: 'author', name: 'Prawdziwa Gospodarka (@prawdziwa_gospodarka)', text: '10 godz.' },
        { t: 'p', text: 'Bezrobocie w Kamieńcu WYSTRZELIŁO! Zobaczcie sami, słupek mówi wszystko 👇' },
        { t: 'img', art: 'wykres-bezrobocie', file: 'wykres_bezrobocie.jpg' },
        { t: 'comment', author: 'Ela', when: '8 godz.', text: 'A skąd te dane? Na wykresie nie ma źródła', anchor: 'strona:x.com/prawdziwa_gospodarka:brak-zrodla' },
      ],
    },
    { url: 'kamieniec24.pl/2026/10/08/hutnik-zwolnienia', title: 'Hutnik zwolni 80 osób – Kamieniec24', blocks: [{ t: 'meta', text: 'Gospodarka · 8 października 2026' }, { t: 'h1', text: 'Hutnik zwolni 80 osób' }, { t: 'lead', text: 'Zakład Hutnik zapowiedział zwolnienie 80 pracowników. Tłumaczy to spadkiem zamówień.', anchor: 'strona:kamieniec24.pl/hutnik-zwolnienia:lead' }] },
  ],
  datasets: [
    {
      id: 'bezrobocie-kamieniec',
      title: 'Stopa bezrobocia – powiat kamieniecki',
      publisher: 'Główny Urząd Statystyczny',
      updated: '25.11.2026',
      description: 'Stopa bezrobocia rejestrowanego na koniec października.',
      keywords: ['bezroboc', 'gus', 'stop', 'prac', 'kamien', 'powiat'],
      columns: ['Rok', 'Stopa bezrobocia', 'Zmiana'],
      rows: [['2021', '8,1%', '–'], ['2022', '7,4%', '−0,7'], ['2023', '6,6%', '−0,8'], ['2024', '5,9%', '−0,7'], ['2025', '5,1%', '−0,8'], ['2026', '5,5%', '+0,4 punktu']],
      anchors: { 0: 'dane:bezrobocie:poprzednie-lata', 1: 'dane:bezrobocie:poprzednie-lata', 2: 'dane:bezrobocie:poprzednie-lata', 3: 'dane:bezrobocie:poprzednie-lata', 5: 'dane:bezrobocie:2026' },
    },
  ],
}
