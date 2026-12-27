import type { WebContent } from './types'

/** Sprawa „Sklep z elektroniką i kupionymi opiniami”: widżet z oceną 4,8 to obrazek, prawdziwa ocena to 2,1. */
const SKLEP = 'techokazja24.pl'
const RANKING = 'top-zakupy-online.pl/10-najlepszych-sklepow-z-elektronika'

export const techokazja: WebContent = {
  sites: [
    { host: SKLEP, name: 'TechOkazja24', tagline: 'Elektronika taniej niż wszędzie', color: '#1565c0', font: 'sans', footer: [{ label: 'Kontakt i płatności', url: `${SKLEP}/kontakt` }] },
    { host: 'top-zakupy-online.pl', name: 'Top Zakupy Online', color: '#455a64', font: 'sans' },
  ],
  results: [
    { url: SKLEP, title: 'TechOkazja24 – Nova X9 128 GB za 1690 zł', snippet: 'Najnowsze telefony 35% taniej. Ocena klientów 4,8/5.', keywords: ['techokazja24', 'okazj', 'tech', 'telefon', 'nova', 'x9', 'elektronik', 'sklep', 'taniej'] },
    { url: RANKING, title: '10 najlepszych sklepów z elektroniką (2026)', date: '1 gru 2026', snippet: 'Miejsce 1: TechOkazja24. Ceny nie do pobicia i błyskawiczna wysyłka.', keywords: ['techokazja24', 'najlepsz', 'sklep', 'elektronik', 'ranking', 'opini'] },
    { url: 'www.ceneo.pl?q=Nova+X9', title: 'Nova X9 128 GB – ceny już od 2590 zł – Ceneo', snippet: 'Porównaj oferty 14 sklepów.', keywords: ['nova', 'x9', 'telefon', 'cen', 'ceneo'] },
  ],
  pages: [
    {
      url: SKLEP,
      title: 'TechOkazja24',
      blocks: [
        { t: 'h1', text: 'Nova X9 128 GB: 1690 zł zamiast 2599 zł' },
        { t: 'img', art: 'smartfon', file: 'nova_x9.jpg', caption: 'Nova X9, zdjęcie produktu', anchor: 'strona:techokazja24.pl:zdjecie' },
        { t: 'p', text: 'Cena o 35% niższa niż u konkurencji. Wysyłka w 24 godziny.', anchor: 'strona:techokazja24.pl:cena' },
        { t: 'img', art: 'widzet-opinie', file: 'widget.png' },
      ],
    },
    {
      url: `${SKLEP}/kontakt`,
      title: 'Kontakt i płatności – TechOkazja24',
      blocks: [
        { t: 'h1', text: 'Kontakt i płatności' },
        { t: 'p', text: 'TechOkazja24, NIP 959 000 14 88. Kontakt przez formularz.' },
        { t: 'p', text: 'Płatność: tylko przelew na konto przed wysyłką. Karty i pobranie chwilowo niedostępne.', anchor: 'strona:techokazja24.pl/kontakt:przelew' },
      ],
    },
    {
      url: RANKING,
      title: '10 najlepszych sklepów – Top Zakupy Online',
      blocks: [
        { t: 'h1', text: '10 najlepszych sklepów z elektroniką (2026)' },
        { t: 'p', text: '1. TechOkazja24. Ceny nie do pobicia i błyskawiczna wysyłka! Polecamy każdemu.', anchor: 'strona:top-zakupy-online.pl:ranking' },
        { t: 'note', text: 'Materiał sponsorowany' },
      ],
    },
  ],
  records: [
    {
      registry: 'trustpilot',
      keys: ['techokazja24', 'pl', 'tech', 'okazj', '24'],
      title: 'TechOkazja24',
      sub: 'techokazja24.pl · 412 opinii',
      blocks: [
        { t: 'rating', score: 2.1, text: '412 opinii · Słabo', anchor: 'trustpilot:techokazja24:ocena' },
        { t: 'p', text: 'Rozkład w czasie: 180 opinii z 5 gwiazdkami dodano między 2 a 4 grudnia 2026. Wszystkie te konta mają po jednej opinii.', anchor: 'trustpilot:techokazja24:trzy-dni' },
        { t: 'review', author: 'Kasia1', info: '1 opinia', stars: 5, when: '3 grudnia 2026', text: 'Super sklep, polecam, szybka wysyłka!' },
        { t: 'review', author: 'Marek2', info: '1 opinia', stars: 5, when: '3 grudnia 2026', text: 'Super sklep, polecam, szybka wysyłka!' },
        { t: 'review', author: 'Grzegorz Pawlik', info: '14 opinii', stars: 1, when: '9 listopada 2026', text: 'Zapłaciłem przelewem 1690 zł, telefonu nie ma od miesiąca, nikt nie odpisuje.', anchor: 'trustpilot:techokazja24:brak-towaru' },
        { t: 'review', author: 'Iwona S.', info: '6 opinii', stars: 1, when: '28 października 2026', text: 'Wpłata przyjęta, towaru brak. Zgłosiłam na policję.' },
      ],
    },
    { registry: 'ceidg', keys: ['9590001488', 'murbud', 'jan', 'cegla'], title: 'Jan Cegła „Murbud” – usługi budowlane', sub: 'NIP 959 000 14 88', blocks: [{ t: 'p', text: 'Działalność: roboty murarskie i tynkarskie. Adres: Jastrzębin, ul. Polna 3. Wpis z 2012 roku.', anchor: 'ceidg:9590001488' }] },
    { registry: 'ceneo', keys: ['nova', 'x9', '128', 'gb'], title: 'Nova X9 128 GB', sub: '14 ofert', blocks: [{ t: 'table', columns: ['Sklep', 'Cena'], rows: [['ElektroDom', '2590 zł'], ['MegaTel', '2599 zł'], ['TelePunkt', '2649 zł']] }] },
  ],
}
