import type { WebContent } from './types'

/** Sprawa „Wycofano lek na nadciśnienie”: wycofano jedną serię, a nie cały lek. Nazwa leku i producent są zmyślone. */
const POST = 'www.facebook.com/groups/seniorzy-kamieniec/posts/1180'

export const lek: WebContent = {
  sites: [
    { host: 'www.farmed-polska.pl', name: 'Farmed Polska', tagline: 'Producent leków', color: '#1565c0', font: 'sans' },
    { host: 'apteka-zdrowko.pl', name: 'Apteka Zdrówko', tagline: 'Apteka internetowa', color: '#2e7d32', font: 'sans' },
  ],
  results: [
    { url: 'www.farmed-polska.pl/presolan-komunikat', title: 'Presolan 5 mg: wycofanie serii KD2614A i KD2614B – Farmed Polska', date: '2 dni temu', snippet: 'Producent wycofuje dwie serie leku. Pozostałe serie są bezpieczne.', keywords: ['presolan', 'lek', 'wycofan', 'seri', 'nadcisnieni', 'farmed', 'kd2614a'], anchor: 'google:farmed-polska.pl/presolan-komunikat' },
    { url: 'apteka-zdrowko.pl/presolan-5mg', title: 'Presolan 5 mg, 28 tabletek – Apteka Zdrówko', snippet: 'Lek na receptę. Dostępny, seria KD2702C.', keywords: ['presolan', 'lek', 'aptek', 'nadcisnieni', 'tabletk'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Seniorzy Kamieniec | Facebook',
      blocks: [
        { t: 'h1', text: 'Seniorzy Kamieniec' },
        { t: 'author', name: 'Lucyna Bąk', text: '6 godz. · Grupa' },
        { t: 'p', text: 'Sprawdźcie serię na pudełku, Presolan wycofany! Mam właśnie taki.' },
        { t: 'img', art: 'lek-pudelko', file: 'presolan_pudelko.jpg' },
        { t: 'comment', author: 'Tadek, farmaceuta', when: '5 godz.', text: 'Potwierdzam, u nas w aptece zdjęli z półki', anchor: 'strona:facebook.com/groups/seniorzy-kamieniec/posts/1180:farmaceuta' },
      ],
    },
    { url: 'www.farmed-polska.pl/presolan-komunikat', title: 'Presolan: komunikat – Farmed Polska', blocks: [{ t: 'meta', text: '15.12.2026' }, { t: 'h1', text: 'Wycofanie dwóch serii leku Presolan 5 mg' }, { t: 'p', text: 'Wycofujemy serie KD2614A i KD2614B, bo w tabletkach wykryto zanieczyszczenie. Zwróć opakowanie do apteki. Nie przerywaj leczenia bez rozmowy z lekarzem.', anchor: 'strona:farmed-polska.pl/presolan:komunikat' }] },
    { url: 'apteka-zdrowko.pl/presolan-5mg', title: 'Presolan 5 mg – Apteka Zdrówko', blocks: [{ t: 'h1', text: 'Presolan 5 mg, 28 tabletek' }, { t: 'p', text: 'Dostępny. Seria: KD2702C. Lek na receptę, odbiór w aptece.', anchor: 'strona:apteka-zdrowko.pl/presolan:dostepny' }] },
  ],
  records: [
    { registry: 'gif', keys: ['presolan', '5', 'mg', 'kd2614a', 'kd2614b', 'farmed'], title: 'Decyzja nr 118/WC/2026: Presolan 5 mg', sub: '15.12.2026 · Farmed Polska', blocks: [{ t: 'p', text: 'Wycofuje się z obrotu w całym kraju: Presolan 5 mg, 28 tabletek, serie KD2614A i KD2614B. Decyzja jest natychmiast wykonalna.', anchor: 'gif:presolan' }] },
    { registry: 'leki', keys: ['presolan', '5', 'mg'], title: 'Presolan, tabletki powlekane 5 mg', sub: 'Farmed Polska', blocks: [{ t: 'p', text: 'Pozwolenie nr 28714: ważne bezterminowo. Status: dopuszczony do obrotu.', anchor: 'leki:presolan' }] },
  ],
}
