import type { WebContent } from './types'

/** Sprawa „Paragon grozy”: widać tylko dół paragonu, a rachunek był za cztery obiady. */
const POST = 'www.facebook.com/robert.turysta/posts/9004'

export const paragon: WebContent = {
  sites: [
    { host: 'smazalnia-mewa.pl', name: 'Smażalnia „Mewa”', tagline: 'Jastrzębin, ul. Plażowa 3', color: '#0277bd', font: 'sans', nav: [{ label: 'Menu', url: 'smazalnia-mewa.pl/menu' }] },
    { host: 'kurier-nadmorski.pl', name: 'Kurier Nadmorski', color: '#00695c', font: 'serif' },
  ],
  // 486 zł na cztery osoby; liczy się też sama suma pozycji z paragonu
  calc: [
    { value: 121.5, tolerance: 0.01, anchor: 'kalkulator:486-na-4' },
    { value: 486, tolerance: 0.001, anchor: 'kalkulator:486-na-4' },
  ],
  results: [
    { url: 'smazalnia-mewa.pl/menu', title: 'Menu – Smażalnia „Mewa”, Jastrzębin', snippet: 'Dorsz z frytkami 62 zł, surówka 12 zł, zupa rybna 19 zł.', keywords: ['mewa', 'smazalni', 'menu', 'ryb', 'dorsz', 'frytk', 'jastrzebin', 'cen'] },
    { url: 'kurier-nadmorski.pl/2023/07/paragon-grozy', title: '„Paragon grozy” z Klifowa: 212 zł za dwie ryby', date: '18 lip 2023', snippet: 'Turyści pokazali rachunek z baru „Pod Klifem”.', keywords: ['paragon', 'groz', 'ryb', 'smazalni', 'rachunek', 'morz'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Robert Turysta – Facebook',
      blocks: [
        { t: 'author', name: 'Robert Turysta', text: '1 dzień · Publiczny' },
        { t: 'p', text: '486 zł za JEDNĄ rybę z frytkami!!! Smażalnia „Mewa” w Jastrzębinie, omijajcie z daleka!' },
        { t: 'img', art: 'paragon-dol', file: 'paragon_mewa.jpg' },
        { t: 'comment', author: 'Smażalnia „Mewa”', when: '20 godz.', text: 'Panie Robercie, jedli Państwo we czworo. Wstawiamy cały paragon:' },
        { t: 'img', art: 'paragon-pelny', file: 'paragon_caly.jpg', anchor: 'strona:facebook.com/robert.turysta/posts/9004:caly-paragon' },
      ],
    },
    {
      url: 'smazalnia-mewa.pl/menu',
      title: 'Menu – Smażalnia „Mewa”',
      blocks: [
        { t: 'h1', text: 'Menu' },
        { t: 'table', columns: ['Danie', 'Cena'], rows: [['Dorsz z frytkami', '62 zł'], ['Surówka', '12 zł'], ['Zupa rybna', '19 zł'], ['Lemoniada 0,4 l', '16 zł'], ['Szarlotka', '14 zł']], anchors: { 0: 'strona:smazalnia-mewa.pl/menu:dorsz' } },
      ],
    },
    { url: 'kurier-nadmorski.pl/2023/07/paragon-grozy', title: '„Paragon grozy” – Kurier Nadmorski', blocks: [{ t: 'meta', text: '18 lipca 2023' }, { t: 'h1', text: '„Paragon grozy” z Klifowa: 212 zł za dwie ryby' }, { t: 'lead', text: 'Turyści pokazali rachunek z baru „Pod Klifem” w Klifowie.', anchor: 'strona:kurier-nadmorski.pl/paragon-2023:lead' }] },
  ],
  places: [
    { id: 'mewa', name: 'Smażalnia „Mewa”', kind: 'Restauracja rybna · poza Kamieńcem', address: 'ul. Plażowa 3, Jastrzębin', x: 0, y: 0, outside: true, keywords: ['mewa', 'smazalni', 'jastrzebin', 'ryb'], reviews: [{ author: 'Halina', stars: 2, when: 'sierpień 2026', text: 'Drogo jak na smażalnię.', anchor: 'mapy:mewa:drogo' }, { author: 'Kris', stars: 5, when: 'lipiec 2026', text: 'Świeża ryba, miła obsługa.' }] },
  ],
}
