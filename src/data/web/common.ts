import type { WebContent } from './types'

/** Tło: miasto Kamieniec Nadrzeczny, jego urząd i lokalne media. Fikcyjne, jak wszystkie sprawy. */
export const common: WebContent = {
  sites: [
    {
      host: 'www.kamieniec.gov.pl',
      name: 'Urząd Miasta Kamieniec Nadrzeczny',
      tagline: 'Oficjalny serwis miasta',
      color: '#1f4e8c',
      font: 'sans',
      nav: [
        { label: 'Strona główna', url: 'www.kamieniec.gov.pl' },
        { label: 'Komunikaty', url: 'www.kamieniec.gov.pl/komunikaty' },
      ],
    },
    {
      host: 'kamieniec24.pl',
      name: 'Kamieniec24',
      tagline: 'Wiadomości z miasta i regionu',
      color: '#c0392b',
      font: 'serif',
      nav: [{ label: 'Najnowsze', url: 'kamieniec24.pl' }],
    },
    { host: 'pl.wikipedia.org', name: 'Wikipedia, wolna encyklopedia', color: '#54595d', font: 'serif' },
    { host: 'www.facebook.com', name: 'Facebook', color: '#1877f2', font: 'sans' },
    { host: 'x.com', name: 'X', color: '#0f1419', font: 'sans' },
  ],
  whois: [
    {
      domain: 'google.com',
      registrar: 'MarkMonitor Inc.',
      created: '15.09.1997',
      updated: '09.08.2025',
      expires: '14.09.2028',
      registrant: 'Google LLC',
      nameservers: ['ns1.google.com', 'ns2.google.com'],
    },
    {
      domain: 'facebook.com',
      registrar: 'RegistrarSafe, LLC',
      created: '29.03.1997',
      updated: '14.01.2026',
      expires: '30.03.2034',
      registrant: 'Meta Platforms, Inc.',
      nameservers: ['a.ns.facebook.com', 'b.ns.facebook.com'],
    },
    {
      domain: 'wikipedia.org',
      registrar: 'MarkMonitor Inc.',
      created: '13.01.2001',
      updated: '12.12.2025',
      expires: '13.01.2027',
      registrant: 'Wikimedia Foundation, Inc.',
      nameservers: ['ns0.wikimedia.org', 'ns1.wikimedia.org'],
    },
  ],
  results: [
    {
      url: 'pl.wikipedia.org/wiki/Kamieniec_Nadrzeczny',
      title: 'Kamieniec Nadrzeczny – Wikipedia, wolna encyklopedia',
      snippet: 'Kamieniec Nadrzeczny – miasto nad rzeką Wierną, siedziba powiatu. Liczba ludności: ok. 48 tys. Prawa miejskie od 1342 roku.',
      keywords: ['kamien', 'nadrzecz', 'miast', 'wiern', 'wiki'],
    },
    {
      url: 'www.kamieniec.gov.pl',
      title: 'Urząd Miasta Kamieniec Nadrzeczny – oficjalny serwis',
      snippet: 'Aktualności, komunikaty, uchwały rady miasta, sprawy urzędowe. Godziny pracy urzędu: pon.–pt. 7:30–15:30.',
      keywords: ['kamien', 'urzad', 'miast', 'gmin', 'komunikat', 'oficjal'],
    },
    {
      url: 'kamieniec24.pl',
      title: 'Kamieniec24 – wiadomości z Kamieńca Nadrzecznego i regionu',
      snippet: 'Najnowsze informacje z miasta: wydarzenia, komunikacja, pogoda, sport i kultura.',
      keywords: ['kamien', 'wiadomosc', 'news', 'portal', 'pogod', 'informac'],
    },
  ],
  pages: [
    {
      url: 'pl.wikipedia.org/wiki/Kamieniec_Nadrzeczny',
      title: 'Kamieniec Nadrzeczny – Wikipedia, wolna encyklopedia',
      blocks: [
        { t: 'h1', text: 'Kamieniec Nadrzeczny' },
        { t: 'p', text: 'Kamieniec Nadrzeczny – miasto nad rzeką Wierną, siedziba powiatu kamienieckiego. Liczy ok. 48 tys. mieszkańców.' },
        { t: 'h2', text: 'Historia' },
        { t: 'p', text: 'Prawa miejskie miasto otrzymało w 1342 roku. Stare Miasto z rynkiem i kamienicami leży w dolinie rzeki, dlatego w przeszłości bywało zalewane podczas wiosennych roztopów.' },
        { t: 'h2', text: 'Transport' },
        { t: 'p', text: 'Komunikację miejską obsługują dwie linie tramwajowe i czternaście linii autobusowych.' },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl',
      title: 'Urząd Miasta Kamieniec Nadrzeczny',
      // strona główna nie może podpowiadać rozwiązań spraw: tylko zwykłe sprawy urzędowe
      blocks: [
        { t: 'h1', text: 'Witamy w serwisie Urzędu Miasta' },
        { t: 'p', text: 'Urząd czynny od poniedziałku do piątku w godzinach 7:30–15:30. Kasa urzędu do 15:00.' },
        {
          t: 'links',
          title: 'Sprawy urzędowe',
          items: [
            { label: 'Dowód osobisty – jak złożyć wniosek', url: 'www.kamieniec.gov.pl/sprawy/dowod-osobisty' },
            { label: 'Urząd Stanu Cywilnego', url: 'www.kamieniec.gov.pl/sprawy/usc-godziny' },
            { label: 'Odbiór odpadów wielkogabarytowych', url: 'www.kamieniec.gov.pl/sprawy/odpady-harmonogram' },
            { label: 'Wszystkie komunikaty urzędu', url: 'www.kamieniec.gov.pl/komunikaty' },
          ],
        },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/komunikaty',
      title: 'Komunikaty – Urząd Miasta Kamieniec Nadrzeczny',
      // linki do komunikatów spraw, których treść jest ukryta, same znikają z listy (SitePage)
      blocks: [
        { t: 'h1', text: 'Komunikaty' },
        {
          t: 'links',
          title: 'Grudzień 2026',
          items: [
            { label: 'Sytuacja hydrologiczna: stan rzeki Wierna w normie', url: 'www.kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna', date: '16.12.2026' },
            { label: 'Uwaga na fałszywe strony o „bonie energetycznym”', url: 'www.kamieniec.gov.pl/komunikaty/falszywy-bon', date: '14.12.2026' },
            { label: 'Godziny pracy urzędu w okresie świątecznym', url: 'www.kamieniec.gov.pl/komunikaty/godziny-swieta', date: '10.12.2026' },
          ],
        },
        {
          t: 'links',
          title: 'Listopad 2026',
          items: [
            { label: 'Uchwała w sprawie cen biletów komunikacji miejskiej od 1 stycznia', url: 'www.kamieniec.gov.pl/uchwaly/bilety-2027', date: '26.11.2026' },
            { label: 'Zmiana organizacji ruchu na ul. Ogrodowej', url: 'www.kamieniec.gov.pl/komunikaty/ogrodowa-ruch', date: '18.11.2026' },
          ],
        },
      ],
    },
    {
      url: 'kamieniec24.pl',
      title: 'Kamieniec24 – wiadomości z regionu',
      // strona główna portalu: zwykłe wiadomości, bez tematów spraw
      blocks: [
        { t: 'h1', text: 'Najnowsze' },
        {
          t: 'links',
          title: 'Dziś i wczoraj',
          items: [
            { label: 'Jarmark świąteczny na rynku potrwa do 23 grudnia', url: 'kamieniec24.pl/2026/12/16/jarmark-swiateczny', date: 'wczoraj' },
            { label: 'Koszykarki KS Kamieniec wygrały szósty mecz z rzędu', url: 'kamieniec24.pl/2026/12/15/koszykowka', date: '15.12.2026' },
            { label: 'Biblioteka zaprasza na ferie zimowe z książką', url: 'kamieniec24.pl/2026/12/14/ferie-biblioteka', date: '14.12.2026' },
          ],
        },
      ],
    },
  ],
}
