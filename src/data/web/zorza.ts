import type { WebContent } from './types'

/** Sprawa „Zorza polarna nad Kamieńcem”: prawdziwe zdjęcie, które wygląda jak z generatora AI. */
const POST = 'x.com/nocne_kadry/status/1868433019922740'
const GALERIA = 'nocne-kadry.pl/zorza-most-kamienny'

export const zorza: WebContent = {
  sites: [
    { host: 'nocne-kadry.pl', name: 'Nocne Kadry', tagline: 'Fotografia nocna', color: '#1a237e', font: 'sans' },
    { host: 'pogoda-kosmiczna.pl', name: 'Pogoda kosmiczna', tagline: 'Aktywność Słońca i zorze', color: '#311b92', font: 'sans' },
  ],
  images: [
    {
      file: 'zorza_oryginal.jpg',
      art: 'zorza',
      alt: 'Zorza nad mostem',
      meta: { width: 6000, height: 3750, bytes: 14_820_000, taken: '16.12.2026 22:41', make: 'Nikon', model: 'Z 6II', fNumber: 'f/2.8', exposure: '8 s', iso: 1600, focal: '20 mm', author: 'Nocne Kadry' },
      anchors: { taken: 'exif:zorza_oryginal.jpg:taken' },
    },
  ],
  results: [
    { url: 'pogoda-kosmiczna.pl/dzis', title: 'Silna burza geomagnetyczna w nocy 16/17 grudnia – Pogoda kosmiczna', date: 'dzisiaj', snippet: 'Indeks Kp osiągnął 8. Zorza mogła być widoczna w całej Polsce.', keywords: ['zorz', 'burz', 'geomagnet', 'kp', 'niebo', 'polarn', 'noc'], anchor: 'google:pogoda-kosmiczna.pl/dzis' },
    { url: 'www.kamieniec.gov.pl/kamery', title: 'Kamery miejskie – Urząd Miasta', snippet: 'Podgląd i archiwum z ostatnich 48 godzin: rynek, Most Kamienny, bulwar.', keywords: ['kamer', 'miejsk', 'most', 'kamien', 'podglad', 'niebo', 'rynek'] },
    { url: GALERIA, title: 'Zorza nad Mostem Kamiennym: oryginalny plik – Nocne Kadry', date: '3 godz. temu', snippet: 'Wrzucam plik prosto z aparatu, sprawdzajcie.', keywords: ['zorz', 'most', 'kamien', 'nocne', 'kadry', 'zdjec', 'oryginal', 'polarn'] },
    { url: 'swiat-w-skrocie.pl/zorza-16-grudnia', title: 'Zorza widoczna w wielu miastach', date: 'dzisiaj', snippet: 'Zdjęcia przysłali czytelnicy z Borowca, Brzozowa i Jastrzębina.', keywords: ['zorz', 'polarn', 'miast', 'noc', 'niebo', 'zdjec'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Nocne Kadry na X: „Zorza nad Kamieńcem”',
      blocks: [
        { t: 'author', name: 'Nocne Kadry (@nocne_kadry)', url: 'x.com/nocne_kadry', text: '11 godz.' },
        { t: 'p', text: 'Zorza nad Mostem Kamiennym, wczoraj około 22:40. Oryginał na mojej stronie: nocne-kadry.pl/zorza-most-kamienny' },
        { t: 'img', art: 'zorza', file: 'zorza_x.jpg' },
        { t: 'comment', author: 'Łukasz', when: '10 godz.', text: 'Wyszedłem na balkon i nic nie widziałem. Ściema', anchor: 'strona:x.com/nocne_kadry:nic-nie-widzialem' },
        { t: 'comment', author: 'Pola', when: '9 godz.', text: 'Za ładne, to AI' },
      ],
    },
    { url: GALERIA, title: 'Zorza nad Mostem Kamiennym – Nocne Kadry', blocks: [{ t: 'h1', text: 'Zorza nad Mostem Kamiennym' }, { t: 'p', text: 'Plik prosto z aparatu, z metadanymi. Zapiszcie i sprawdźcie.' }, { t: 'img', art: 'zorza', file: 'zorza_oryginal.jpg' }] },
    {
      url: 'pogoda-kosmiczna.pl/dzis',
      title: 'Dziś – Pogoda kosmiczna',
      blocks: [
        { t: 'h1', text: 'Silna burza geomagnetyczna w nocy 16/17 grudnia' },
        { t: 'p', text: 'Między 21:00 a 1:00 indeks Kp osiągnął 8 (w skali do 9). Przy takiej wartości zorzę widać w całej Polsce.', anchor: 'strona:pogoda-kosmiczna.pl/dzis:kp8' },
        { t: 'chart', title: 'Indeks Kp', kind: 'bars', unit: '', points: [{ label: '15 gru', value: 3 }, { label: '16 gru, dzień', value: 5 }, { label: '16 gru, noc', value: 8 }, { label: '17 gru', value: 4 }] },
      ],
    },
    { url: 'www.kamieniec.gov.pl/kamery', title: 'Kamery miejskie – Urząd Miasta', blocks: [{ t: 'h1', text: 'Kamera 03: Most Kamienny' }, { t: 'meta', text: 'Archiwum z ostatnich 48 godzin · kadr z 16.12.2026, 22:40' }, { t: 'img', art: 'kamera-miejska', file: 'kamera03_2240.jpg', anchor: 'strona:kamieniec.gov.pl/kamery:most-2240' }] },
    { url: 'swiat-w-skrocie.pl/zorza-16-grudnia', title: 'Zorza – Świat w skrócie', blocks: [{ t: 'h1', text: 'Zorza widoczna w wielu miastach' }, { t: 'p', text: 'Zdjęcia zorzy z tej samej nocy przysłali czytelnicy z Borowca, Brzozowa i Jastrzębina.', anchor: 'strona:swiat-w-skrocie.pl/zorza:inne-miasta' }] },
  ],
  ai: { zorza: { score: 71, anchor: 'ai:zorza' } },
  profiles: [{ url: 'x.com/nocne_kadry', platform: 'X', name: 'Nocne Kadry', handle: '@nocne_kadry', avatar: 'N', bio: 'Fotografuję noc. Pliki oryginalne na nocne-kadry.pl', facts: ['Kamieniec Nadrzeczny', 'Dołączył: 2017'], stats: [{ label: 'obserwujących', value: '3 410' }], about: [{ text: 'Konto założone w 2017 r.' }], posts: [{ text: 'Zorza nad Mostem Kamiennym, wczoraj około 22:40.', when: '11 godz.' }, { text: 'Droga Mleczna nad bulwarem', when: 'sierpień 2026' }] }],
}
