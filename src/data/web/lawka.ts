import type { WebContent } from './types'

/** Sprawa „Opłata za siedzenie na ławce”: zwykły portal przepisał żart z serwisu satyrycznego. */

const WIESCI = 'wiescizpowiatu.pl/2026/12/16/oplata-za-lawke'
const KURIER = 'kurierbzdurny.pl/2026/12/15/oplata-za-lawke'
const PARKOWANIE = 'kamieniec24.pl/2026/11/20/drozsze-parkowanie'

const TRESC = 'Od stycznia za każde rozpoczęte 15 minut siedzenia na ławce w rynku zapłacimy 2 zł. Opłatę pobiorą parkometry ustawione przy ławkach.'
const CYTAT = '„Ławka to dobro wspólne, a dobro wspólne się zużywa” – tłumaczy dr inż. Siedzisław Ławecki, naczelnik Wydziału Małej Architektury.'

export const lawka: WebContent = {
  sites: [
    {
      host: 'kurierbzdurny.pl',
      name: 'Kurier Bzdurny',
      tagline: 'Codziennie świeże wiadomości',
      color: '#5d4037',
      font: 'serif',
      nav: [{ label: 'Najnowsze', url: 'kurierbzdurny.pl' }],
      // zakładka „O nas” jest tylko w stopce
      footer: [
        { label: 'O nas', url: 'kurierbzdurny.pl/o-nas' },
        { label: 'Reklama', url: 'kurierbzdurny.pl/reklama' },
      ],
    },
  ],
  results: [
    {
      url: WIESCI,
      title: 'Opłata za siedzenie na ławce. 2 zł za każde 15 minut w rynku – Wieści z Powiatu',
      date: '1 dzień temu',
      snippet: TRESC,
      keywords: ['lawk', 'oplat', 'siedzen', 'rynek', 'rynk', 'parkometr', 'kamien', '15'],
    },
    {
      url: KURIER,
      title: 'Opłata za siedzenie na ławce – Kurier Bzdurny',
      date: '2 dni temu',
      snippet: TRESC,
      keywords: ['lawk', 'oplat', 'siedzen', 'rynek', 'rynk', 'parkometr', 'kamien', '15'],
      anchor: 'google:kurierbzdurny.pl/2026/12/15/oplata-za-lawke',
    },
    {
      url: PARKOWANIE,
      title: 'Od stycznia droższe parkowanie w strefie płatnej',
      date: '20 lis 2026',
      snippet: 'Godzina postoju w strefie płatnej będzie kosztować 4 zł zamiast 3 zł. Zmiana obejmuje parkingi w rynku.',
      keywords: ['oplat', 'parkow', 'parkometr', 'strefa', 'rynek', 'rynk', 'kamien', 'drozej'],
      anchor: 'google:kamieniec24.pl/2026/11/20/drozsze-parkowanie',
    },
    {
      url: 'kurierbzdurny.pl/o-nas',
      title: 'O nas – Kurier Bzdurny',
      snippet: 'Kurier Bzdurny to serwis satyryczny. Wszystkie wiadomości są zmyślone.',
      keywords: ['kurier', 'bzdurn', 'satyr', 'nas'],
    },
  ],
  pages: [
    { url: 'kurierbzdurny.pl/2026/12/12/snieg', title: 'Śnieg będzie biały – Kurier Bzdurny', blocks: [{ t: 'meta', text: '12.12.2026' }, { t: 'h1', text: 'Naukowcy: śnieg w tym roku będzie biały' }, { t: 'p', text: 'Po trzech latach badań zespół ekspertów wykluczył kolor zielony. „Byliśmy zaskoczeni” – mówi kierownik projektu.' }] },
    { url: 'kurierbzdurny.pl/2026/12/08/golebie', title: 'Związek gołębi – Kurier Bzdurny', blocks: [{ t: 'meta', text: '8.12.2026' }, { t: 'h1', text: 'Gołębie z rynku założyły związek zawodowy' }, { t: 'p', text: 'Domagają się ośmiogodzinnego dnia gruchania i bułki zamiast chleba.' }] },
    {
      url: WIESCI,
      title: 'Opłata za siedzenie na ławce – Wieści z Powiatu',
      blocks: [
        { t: 'meta', text: 'Kamieniec Nadrzeczny · 16 grudnia 2026' },
        { t: 'h1', text: 'Opłata za siedzenie na ławce. 2 zł za każde 15 minut w rynku' },
        { t: 'lead', text: TRESC },
        { t: 'p', text: CYTAT },
        { t: 'p', text: 'Mieszkańcy nie kryją oburzenia. „Teraz to nawet odpocząć nie można” – mówi pani Stanisława, którą spotkaliśmy na rynku.' },
      ],
    },
    {
      url: KURIER,
      title: 'Opłata za siedzenie na ławce – Kurier Bzdurny',
      blocks: [
        { t: 'meta', text: 'Kraj i okolice · 15 grudnia 2026, 18:00', anchor: 'strona:kurierbzdurny.pl/2026/12/15/oplata-za-lawke:data' },
        { t: 'h1', text: 'Opłata za siedzenie na ławce. 2 zł za każde 15 minut w rynku' },
        { t: 'lead', text: TRESC },
        { t: 'p', text: CYTAT },
        { t: 'p', text: 'Za siedzenie na krawężniku opłaty na razie nie będzie, ale urzędnicy „przyglądają się sprawie”.' },
      ],
    },
    {
      url: 'kurierbzdurny.pl',
      title: 'Kurier Bzdurny',
      blocks: [
        {
          t: 'links',
          title: 'Najnowsze',
          items: [
            { label: 'Opłata za siedzenie na ławce. 2 zł za każde 15 minut w rynku', url: KURIER, date: '15.12.2026' },
            { label: 'Naukowcy: śnieg w tym roku będzie biały', url: 'kurierbzdurny.pl/2026/12/12/snieg', date: '12.12.2026' },
            { label: 'Gołębie z rynku założyły związek zawodowy', url: 'kurierbzdurny.pl/2026/12/08/golebie', date: '8.12.2026' },
          ],
        },
      ],
    },
    {
      url: 'kurierbzdurny.pl/o-nas',
      title: 'O nas – Kurier Bzdurny',
      blocks: [
        { t: 'h1', text: 'O nas' },
        {
          t: 'p',
          text: 'Kurier Bzdurny to serwis satyryczny. Wszystkie wiadomości są zmyślone, a cytowane osoby nie istnieją. Jeśli coś brzmi absurdalnie, to dlatego, że takie jest.',
          anchor: 'strona:kurierbzdurny.pl/o-nas:satyra',
        },
      ],
    },
    {
      url: PARKOWANIE,
      title: 'Droższe parkowanie – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Komunikacja · 20 listopada 2026 · Piotr Sadowski' },
        { t: 'h1', text: 'Od stycznia droższe parkowanie w strefie płatnej' },
        {
          t: 'lead',
          text: 'Od 1 stycznia godzina postoju w strefie płatnej będzie kosztować 4 zł zamiast 3 zł. Zmiana obejmuje też parkingi przy rynku.',
          anchor: 'strona:kamieniec24.pl/2026/11/20/drozsze-parkowanie:lead',
        },
      ],
    },
  ],
  whois: [
    {
      domain: 'kurierbzdurny.pl',
      registrar: 'WebDomeny24 sp. z o.o.',
      created: '11.07.2019',
      updated: '10.07.2026',
      expires: '11.07.2027',
      registrant: 'Dane ukryte (abonent jest osobą fizyczną)',
      nameservers: ['ns1.webdomeny24.net', 'ns2.webdomeny24.net'],
    },
  ],
}
