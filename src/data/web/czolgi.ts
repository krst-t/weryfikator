import type { WebContent } from './types'

/** Sprawa „Czołgi jadą na granicę”: nagranie transportu na ćwiczenia z czerwca 2024. */
const POST = 'x.com/alarm_24_pl/status/1868401922710018'
const ORYGINAL = 'kolejowe-kadry.pl/wideo/brzozow-czerwiec-2024'

export const czolgi: WebContent = {
  sites: [{ host: 'kolejowe-kadry.pl', name: 'Kolejowe Kadry', tagline: 'Filmy miłośników kolei', color: '#37474f', font: 'sans' }],
  results: [
    { url: 'swiat-w-skrocie.pl/2024/06/cwiczenia-letni-szlak', title: 'Transport czołgów przez Brzozów: to zapowiedziane ćwiczenia', date: '11 cze 2024', snippet: 'Wojsko uprzedzało o przejazdach. Sprzęt jedzie na ćwiczenia „Letni Szlak”.', keywords: ['czolg', 'pociag', 'transport', 'wojsk', 'cwiczen', 'brzozow', 'granic'], anchor: 'google:swiat-w-skrocie.pl/2024/06/cwiczenia' },
    { url: 'swiat-w-skrocie.pl/wojsko-bez-komentarza', title: 'Wojsko nie komentuje nagrania z czołgami', date: '2 godz. temu', snippet: 'Biuro prasowe na razie nie odpowiedziało na pytania.', keywords: ['czolg', 'wojsk', 'nagran', 'komentarz', 'granic', 'pociag'] },
    { url: 'swiat-w-skrocie.pl/cwiczenia-styczen-2027', title: 'W styczniu ćwiczenia „Zimowy Szlak”', date: '10 gru 2026', snippet: 'W połowie stycznia na drogach mogą się pojawić kolumny wojskowe.', keywords: ['cwiczen', 'wojsk', 'stycz', 'czolg', 'kolumn'] },
  ],
  pages: [
    { url: POST, title: 'Alarm 24 na X', blocks: [{ t: 'author', name: 'Alarm 24 (@alarm_24_pl)', text: '4 godz.' }, { t: 'p', text: 'Dziś rano! Czołgi jadą na granicę, zaczyna się, a media nic nie mówią!' }, { t: 'video', title: 'Czołgi na torach', file: 'czolgi_dzis', seconds: 9, frames: [{ at: 0, art: 'pociag-czolgi', say: 'Patrzcie, ile tego jedzie…' }, { at: 5, art: 'pociag-czolgi' }] }] },
    { url: ORYGINAL, title: 'Transport wojskowy, Brzozów Główny – Kolejowe Kadry', blocks: [{ t: 'meta', text: 'Nagrane 10 czerwca 2024' }, { t: 'h1', text: 'Transport wojskowy, stacja Brzozów Główny' }, { t: 'video', title: 'Transport wojskowy', file: 'brzozow_2024', seconds: 20, frames: [{ at: 0, art: 'pociag-czolgi', say: 'Patrzcie, ile tego jedzie…' }] }] },
    { url: 'swiat-w-skrocie.pl/2024/06/cwiczenia-letni-szlak', title: 'Ćwiczenia „Letni Szlak” – Świat w skrócie', blocks: [{ t: 'meta', text: '11 czerwca 2024' }, { t: 'h1', text: 'Transport czołgów przez Brzozów: to zapowiedziane ćwiczenia' }, { t: 'p', text: 'Pociąg z czołgami, który wczoraj sfilmowano w Brzozowie, jechał na zapowiedziane ćwiczenia „Letni Szlak”.', anchor: 'strona:swiat-w-skrocie.pl/letni-szlak:cwiczenia' }] },
    { url: 'swiat-w-skrocie.pl/wojsko-bez-komentarza', title: 'Wojsko nie komentuje – Świat w skrócie', blocks: [{ t: 'h1', text: 'Wojsko nie komentuje nagrania z czołgami' }, { t: 'p', text: 'Biuro prasowe na razie nie odpowiedziało na nasze pytania o nagranie.', anchor: 'strona:swiat-w-skrocie.pl/wojsko:brak-komentarza' }] },
    { url: 'swiat-w-skrocie.pl/cwiczenia-styczen-2027', title: 'Ćwiczenia w styczniu – Świat w skrócie', blocks: [{ t: 'meta', text: '10 grudnia 2026' }, { t: 'h1', text: 'W styczniu ćwiczenia „Zimowy Szlak”' }, { t: 'p', text: 'W połowie stycznia 2027 roku na drogach mogą się pojawić kolumny wojskowe.', anchor: 'strona:swiat-w-skrocie.pl/zimowy-szlak:styczen' }] },
  ],
  lens: {
    'pociag-czolgi': [
      { url: ORYGINAL, site: 'Kolejowe Kadry', title: 'Transport wojskowy, stacja Brzozów Główny', date: '10 cze 2024', anchor: 'lens:kolejowe-kadry.pl/brzozow-2024' },
      { url: POST, site: 'X', title: 'Alarm 24', date: '4 godz. temu' },
    ],
  },
  tineye: { 'pociag-czolgi': [{ url: ORYGINAL, site: 'kolejowe-kadry.pl', title: 'Transport wojskowy, stacja Brzozów Główny', firstSeen: '10.06.2024', size: '1920 × 1200', anchor: 'tineye:kolejowe-kadry.pl/brzozow-2024' }] },
  places: [{ id: 'brzozow-gl', name: 'Stacja Brzozów Główny', kind: 'Stacja kolejowa · poza Kamieńcem', address: 'pl. Kolejowy 1, Brzozów', x: 0, y: 0, outside: true, keywords: ['brzozow', 'stacj', 'gl', 'glown', 'dworzec', 'kolej'], street: { art: 'stacja', date: 'maj 2025', anchor: 'streetview:brzozow-gl:stacja' } }],
}
