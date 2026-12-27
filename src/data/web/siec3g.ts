import type { WebContent } from './types'

/** Sprawa „Stary telefon przestanie działać”: prawdziwy SMS operatora o wyłączeniu 3G. Operatorzy są zmyśleni. */
export const siec3g: WebContent = {
  sites: [
    { host: 'www.novamobile.pl', name: 'Nova Mobile', tagline: 'Sieć komórkowa', color: '#ad1457', font: 'sans', nav: [{ label: 'Wyłączenie 3G', url: 'www.novamobile.pl/3g' }, { label: 'Telefony na raty', url: 'www.novamobile.pl/telefony' }] },
    { host: 'telekom-dzis.pl', name: 'Telekom Dziś', tagline: 'Portal o sieciach i telefonach', color: '#283593', font: 'serif' },
  ],
  threads: [
    {
      id: '3g-sms',
      app: 'SMS',
      name: 'Nova Mobile',
      owner: 'telefon pana Stefana (dziadka czytelniczki)',
      info: [{ text: 'Nadawca wyświetla się jako „Nova Mobile”.', anchor: 'sms:novamobile:nazwa' }],
      messages: [
        { from: 'date', text: 'wczoraj' },
        { from: 'them', text: 'Nova Mobile: W styczniu 2027 wylaczamy w Twojej okolicy siec 3G. Sprawdz, czy Twoj telefon obsluguje 4G (VoLTE). Informacje w salonach i pod numerem *100.', when: '14:05', anchor: 'sms:novamobile:bez-linku' },
      ],
    },
  ],
  results: [
    { url: 'www.novamobile.pl/3g', title: 'Wyłączamy 3G: harmonogram dla miejscowości – Nova Mobile', snippet: 'Sprawdź, kiedy wyłączymy 3G w Twojej okolicy i czy Twój telefon obsługuje 4G.', keywords: ['3g', 'wylacz', 'siec', 'nova', 'mobile', 'telefon', 'harmonogram', 'stycz', 'stary'], anchor: 'google:novamobile.pl/3g' },
    { url: 'telekom-dzis.pl/2026/11/nova-mobile-wylacza-3g', title: 'Nova Mobile wyłącza 3G. Rzecznik: do lata 2027 w całym kraju', date: '24 lis 2026', snippet: 'Operator zaczyna od wschodniej i środkowej Polski. Starsze telefony stracą zasięg.', keywords: ['3g', 'wylacz', 'nova', 'mobile', 'telefon', 'siec', 'operator'], anchor: 'google:telekom-dzis.pl/nova-mobile-wylacza-3g' },
    { url: 'telekom-dzis.pl/2023/10/telmax-koniec-3g', title: 'Telmax: 3G w naszej sieci już nie działa', date: '2 paź 2023', snippet: 'Operator Telmax zakończył wyłączanie sieci 3G.', keywords: ['3g', 'wylacz', 'telefon', 'siec', 'operator', 'telmax', 'koniec'] },
    { url: 'www.novamobile.pl/telefony', title: 'Telefony na raty – Nova Mobile', snippet: 'Nowy telefon z 4G i 5G od 29 zł miesięcznie.', keywords: ['nova', 'mobile', 'telefon', 'raty', 'nowy', 'aparat'] },
  ],
  pages: [
    {
      url: 'www.novamobile.pl/3g',
      title: 'Wyłączamy 3G – Nova Mobile',
      blocks: [
        { t: 'h1', text: 'Wyłączamy 3G: harmonogram' },
        { t: 'p', text: 'Częstotliwości 3G przeznaczamy na szybszą sieć 4G i 5G.' },
        { t: 'table', columns: ['Miejscowość', 'Data wyłączenia 3G'], rows: [['Brzozów', '12.01.2027'], ['Borowiec', '12.01.2027'], ['Kamieniec Nadrzeczny', '19.01.2027'], ['Jastrzębin', '9.03.2027']], anchors: { 2: 'strona:novamobile.pl/3g:kamieniec' } },
        { t: 'note', text: 'Telefon bez VoLTE po tej dacie nadal zadzwoni przez 2G, ale nie połączy się z internetem.' },
      ],
    },
    { url: 'www.novamobile.pl/telefony', title: 'Telefony na raty – Nova Mobile', blocks: [{ t: 'h1', text: 'Telefony na raty' }, { t: 'p', text: 'Nowy telefon z 4G i 5G od 29 zł miesięcznie. Promocja z okazji wyłączenia 3G!', anchor: 'strona:novamobile.pl/telefony:raty' }] },
    {
      url: 'telekom-dzis.pl/2026/11/nova-mobile-wylacza-3g',
      title: 'Nova Mobile wyłącza 3G – Telekom Dziś',
      blocks: [
        { t: 'meta', text: 'Sieci · 24 listopada 2026' },
        { t: 'h1', text: 'Nova Mobile wyłącza 3G' },
        { t: 'p', text: '„Zaczynamy w styczniu, a do lata 2027 roku wyłączymy 3G w całym kraju. Klientów uprzedzimy SMS-em” – mówi Anna Lis, rzeczniczka operatora.', anchor: 'strona:telekom-dzis.pl/nova-mobile-wylacza-3g:rzeczniczka' },
      ],
    },
    { url: 'telekom-dzis.pl/2023/10/telmax-koniec-3g', title: 'Telmax: koniec 3G – Telekom Dziś', blocks: [{ t: 'meta', text: 'Sieci · 2 października 2023' }, { t: 'h1', text: 'Telmax: 3G w naszej sieci już nie działa' }, { t: 'lead', text: 'Telmax jako pierwszy operator zakończył wyłączanie 3G w całej Polsce.', anchor: 'strona:telekom-dzis.pl/telmax-koniec-3g:lead' }] },
  ],
}
