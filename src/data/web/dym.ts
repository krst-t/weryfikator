import type { WebContent } from './types'

/** Sprawa „Trujący dym nad fabryką”: przyciemnione zdjęcie pary z czerwca 2022 roku. */
const POST = 'www.facebook.com/groups/zawierzbie-razem/posts/640'
const ORYGINAL = 'kamieniec24.pl/2022/06/10/chlodnia-wierna-20-lat'

export const dym: WebContent = {
  sun: [{ date: '2026-12-17', from: 7.5, to: 8.5, anchor: 'suncalc:2026-12-17:8' }],
  results: [
    { url: ORYGINAL, title: 'Chłodnia „Wierna” ma 20 lat', date: '10 cze 2022', snippet: 'Zakład mroził już 300 tysięcy ton owoców. Zdjęcia z obchodów.', keywords: ['chlodni', 'wierna', 'fabryk', 'zaklad', 'komin', 'kamien', 'dym'] },
    { url: 'bip.kamieniec.gov.pl/pozwolenia/chlodnia-wierna', title: 'Pozwolenie środowiskowe: Chłodnia „Wierna” – BIP', snippet: 'Rodzaj emisji z komina: para wodna z układu chłodzenia.', keywords: ['chlodni', 'wierna', 'pozwolen', 'emisj', 'komin', 'fabryk', 'bip', 'dym', 'par'] },
    { url: 'dane.gov.pl/pl/dataset/powietrze-kamieniec', title: 'Jakość powietrza – stacja Kamieniec, ul. Parkowa – dane.gov.pl', date: 'dzisiaj', snippet: 'Pomiary pyłu PM10 co godzinę.', keywords: ['powietrz', 'smog', 'pm10', 'jakosc', 'kamien', 'pomiar', 'truj', 'dym'] },
    { url: 'kamieniec24.pl/2018/09/14/chlodnia-kara', title: 'Chłodnia zapłaci karę za ścieki', date: '14 wrz 2018', snippet: 'Zakład wpuszczał nieoczyszczone ścieki do rowu.', keywords: ['chlodni', 'wierna', 'kar', 'sciek', 'fabryk', 'zaklad', 'truj'] },
  ],
  pages: [
    { url: POST, title: 'Zawierzbie Razem | Facebook', blocks: [{ t: 'h1', text: 'Zawierzbie Razem' }, { t: 'author', name: 'Sławek Zając', text: '3 godz. · Grupa' }, { t: 'p', text: 'Dziś o 8 rano! Chłodnia truje nas, kiedy śpimy! Czarny dym nad całą dzielnicą!' }, { t: 'img', art: 'dym', file: 'dym_dzis_rano.jpg' }, { t: 'comment', author: 'Basia', when: '2 godz.', text: 'Kto sprawdzał, jakie są cienie o tej porze? O 8 było jeszcze prawie ciemno' }] },
    { url: ORYGINAL, title: 'Chłodnia „Wierna” ma 20 lat – Kamieniec24', blocks: [{ t: 'meta', text: '10 czerwca 2022' }, { t: 'h1', text: 'Chłodnia „Wierna” ma 20 lat' }, { t: 'img', art: 'dym-oryginal', file: 'chlodnia_2022.jpg', caption: 'Zakład w czerwcowe popołudnie. Z komina unosi się para wodna', anchor: 'strona:kamieniec24.pl/2022/chlodnia:zdjecie' }] },
    { url: 'bip.kamieniec.gov.pl/pozwolenia/chlodnia-wierna', title: 'Pozwolenie: Chłodnia „Wierna” – BIP', blocks: [{ t: 'h1', text: 'Pozwolenie środowiskowe nr 14/2021: Chłodnia „Wierna”' }, { t: 'p', text: 'Emisja z komina: para wodna z układu chłodzenia. Zakład nie spala paliw.', anchor: 'strona:bip.kamieniec.gov.pl/pozwolenia/chlodnia:para' }] },
    { url: 'kamieniec24.pl/2018/09/14/chlodnia-kara', title: 'Kara dla chłodni – Kamieniec24', blocks: [{ t: 'meta', text: '14 września 2018' }, { t: 'h1', text: 'Chłodnia zapłaci karę za ścieki' }, { t: 'p', text: 'Zakład zapłaci 40 tys. zł, bo wpuszczał nieoczyszczone ścieki do rowu.', anchor: 'strona:kamieniec24.pl/2018/chlodnia-kara:scieki' }] },
  ],
  lens: {
    dym: [
      { url: ORYGINAL, site: 'Kamieniec24', title: 'Chłodnia „Wierna” ma 20 lat (to samo ujęcie, jasny obłok)', date: '10 cze 2022', art: 'dym-oryginal', anchor: 'lens:kamieniec24.pl/2022/chlodnia' },
      { url: POST, site: 'Facebook', title: 'Zawierzbie Razem', date: '3 godz. temu' },
    ],
  },
  datasets: [
    { id: 'powietrze-kamieniec', title: 'Jakość powietrza – stacja Kamieniec, ul. Parkowa', publisher: 'Główny Inspektorat Ochrony Środowiska', updated: '17.12.2026', description: 'Pył PM10 co godzinę. Stacja stoi po drugiej stronie miasta niż strefa przemysłowa.', keywords: ['powietrz', 'smog', 'pm10', 'jakosc', 'kamien', 'pomiar', 'dym'], columns: ['Godzina', 'PM10 [µg/m³]', 'Ocena'], rows: [['7:00', '24', 'dobra'], ['8:00', '26', 'dobra'], ['9:00', '25', 'dobra']], anchors: { 1: 'dane:powietrze-kamieniec:8' } },
  ],
  places: [{ id: 'chlodnia', name: 'Chłodnia „Wierna”', kind: 'Zakład przemysłowy', address: 'ul. Hutnicza 20, Kamieniec Nadrzeczny', x: 80, y: 74, keywords: ['chlodni', 'wierna', 'fabryk', 'zaklad', 'hutnicz'], street: { art: 'fabryka', date: 'maj 2025', anchor: 'streetview:chlodnia:zdjecie' } }],
}
