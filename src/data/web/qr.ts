import type { WebContent } from './types'

/** Sprawa „Kod QR na parkometrze”: naklejka z kodem oszustów na oryginalnym kodzie. */
const POST = 'www.facebook.com/groups/kierowcy-kamieniec/posts/3318'

export const parking: WebContent = {
  sites: [{ host: 'kamieniec-parking.site', name: 'Kamieniec Parking', tagline: 'Szybka płatność za postój', color: '#1f4e8c', font: 'sans' }],
  qr: { parkometr: { text: 'https://kamieniec-parking.site/zaplac', anchor: 'qr:parkometr:adres' } },
  results: [
    { url: 'www.kamieniec.gov.pl/parkowanie', title: 'Strefa płatnego parkowania – Urząd Miasta', snippet: 'Jak zapłacić za postój: gotówką, kartą w parkometrze albo w jednej z trzech aplikacji.', keywords: ['parkow', 'parking', 'parkometr', 'postoj', 'strefa', 'plac', 'zaplac', 'aplikac', 'kamien', 'kod', 'qr'], anchor: 'google:kamieniec.gov.pl/parkowanie' },
  ],
  pages: [
    {
      url: POST,
      title: 'Kierowcy Kamieniec | Facebook',
      blocks: [
        { t: 'h1', text: 'Kierowcy Kamieniec' },
        { t: 'author', name: 'Damian Rak', text: '2 godz. · Grupa' },
        { t: 'p', text: 'Na parkometrze przy rynku jest nowy kod QR, płaci się przez telefon. Ktoś korzystał? Wygodne to?' },
        { t: 'img', art: 'parkometr', file: 'parkometr_rynek.jpg' },
        { t: 'comment', author: 'Sylwia', when: '1 godz.', text: 'Zapłaciłam, ale strona chciała numer karty i PIN…' },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/parkowanie',
      title: 'Strefa płatnego parkowania – Urząd Miasta',
      blocks: [
        { t: 'h1', text: 'Jak zapłacić za postój' },
        { t: 'p', text: 'Zapłacisz w parkometrze (gotówką lub kartą) albo w aplikacjach: ParkujTu, MiejskiPostój i GoStrefa. Innych stron ani aplikacji nie prowadzimy.', anchor: 'strona:kamieniec.gov.pl/parkowanie:aplikacje' },
        { t: 'p', text: 'Kod QR na parkometrze pokazuje numer urządzenia do zgłaszania awarii.' },
      ],
    },
    {
      url: 'kamieniec-parking.site/zaplac',
      title: 'Zapłać za postój – Kamieniec Parking',
      blocks: [
        { t: 'h1', text: 'Zapłać za postój' },
        { t: 'form', title: 'Dane do płatności', fields: ['Numer rejestracyjny', 'Numer karty', 'Data ważności', 'PIN karty'], button: 'Zapłać 3,00 zł', thanks: 'Dziękujemy! Postój opłacony do 14:00.' },
      ],
    },
  ],
  whois: [{ domain: 'kamieniec-parking.site', registrar: 'QuickNames Ltd.', created: '16.11.2026', updated: '16.11.2026', expires: '16.11.2027', registrant: 'Dane ukryte (abonent jest osobą fizyczną)', nameservers: ['ns1.quickdns.top', 'ns2.quickdns.top'], anchors: { created: 'whois:kamieniec-parking.site:created' } }],
  places: [
    { id: 'parkometr-rynek', name: 'Parkometr nr 14, Rynek', kind: 'Parkometr', address: 'Rynek, Kamieniec Nadrzeczny', x: 44, y: 46, keywords: ['parkometr', 'parking', 'parkow', 'rynek', 'rynk', '14'], description: 'Strefa płatnego parkowania, pon.–pt. 8–18.', street: { art: 'parkometr-2025', date: 'sierpień 2025', anchor: 'streetview:parkometr-rynek:zdjecie' } },
  ],
}
