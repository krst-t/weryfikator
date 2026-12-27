import type { WebContent } from './types'

/** Sprawa „GlikoStop leczy cukrzycę w 14 dni”: suplement udaje lek, a doktor jest z banku zdjęć. */
const SKLEP = 'glikostop-krople.pl'

export const glikostop: WebContent = {
  sites: [
    { host: SKLEP, name: 'GlikoStop', tagline: 'Oficjalna strona producenta', color: '#2e7d32', font: 'sans' },
    { host: 'fotobank-studio.com', name: 'FotoBank Studio', tagline: 'Zdjęcia na licencji', color: '#263238', font: 'sans' },
  ],
  results: [
    { url: SKLEP, title: 'GlikoStop – pożegnaj cukrzycę w 14 dni', snippet: 'Naturalne krople polecane przez dr. Edwarda Wolskiego. Zostało 7 sztuk!', keywords: ['glikostop', 'gliko', 'cukrzyc', 'krople', 'lecz', 'wolski', 'cukier'] },
    { url: 'rejestry.ezdrowie.gov.pl/rpl', title: 'Czym różni się lek od suplementu? – e-Zdrowie', snippet: 'Lek musi przejść badania i ma pozwolenie. Suplement to żywność: producent tylko zgłasza go do GIS.', keywords: ['lek', 'suplement', 'roznic', 'gis', 'rejestr', 'cukrzyc', 'krople'] },
  ],
  pages: [
    {
      url: SKLEP,
      title: 'GlikoStop – krople na cukrzycę',
      blocks: [
        { t: 'h1', text: 'Cukrzyca zniknie w 14 dni!' },
        { t: 'img', art: 'glikostop', file: 'glikostop_reklama.jpg' },
        { t: 'img', art: 'doktor', file: 'dr_wolski.jpg', caption: 'dr Edward Wolski, diabetolog: „Odstaw tabletki, wystarczą krople”' },
        { t: 'note', text: '⏳ Zostało 7 sztuk! Promocja kończy się za 09:59.', anchor: 'strona:glikostop-krople.pl:licznik' },
        { t: 'form', title: 'Zamów rozmowę z konsultantem', fields: ['Imię', 'Numer telefonu'], button: 'Zamawiam za 197 zł', thanks: 'Dziękujemy! Konsultant zadzwoni w ciągu 15 minut.' },
      ],
    },
    { url: 'fotobank-studio.com/zdjecie/40177', title: 'Starszy lekarz ze stetoskopem – FotoBank Studio', blocks: [{ t: 'h1', text: 'Starszy lekarz ze stetoskopem' }, { t: 'img', art: 'doktor', file: 'senior_doctor_40177.jpg', caption: 'Zdjęcie nr 40177, licencja od 39 zł' }] },
  ],
  lens: { doktor: [{ url: 'fotobank-studio.com/zdjecie/40177', site: 'FotoBank Studio', title: 'Starszy lekarz ze stetoskopem, zdjęcie nr 40177', date: '9 wrz 2019', anchor: 'lens:fotobank-studio.com/40177' }] },
  tineye: { doktor: [{ url: 'fotobank-studio.com/zdjecie/40177', site: 'fotobank-studio.com', title: 'Starszy lekarz ze stetoskopem', firstSeen: '09.09.2019', size: '5400 × 3375', anchor: 'tineye:fotobank-studio.com/40177' }] },
  absences: [
    { anchor: 'leki:brak:glikostop', tool: 'leki', keywords: ['glikostop', 'gliko', 'stop', 'krople'] },
    { anchor: 'lekarze:brak:wolski', tool: 'lekarze', keywords: ['edward', 'wolski', 'dr', 'doktor'] },
  ],
  records: [
    { registry: 'gis', keys: ['glikostop', 'gliko', 'stop'], title: 'GlikoStop, krople 30 ml', sub: 'Suplement diety', blocks: [{ t: 'p', text: 'Powiadomienie producenta z 11.08.2026. Status: przyjęto powiadomienie. Skład: wyciąg z morwy, woda, aromat.', anchor: 'gis:glikostop' }] },
    { registry: 'scholar', keys: ['cynamon', 'cukier', 'cukrzyc', 'cukr', 'glikostop', 'krople', 'glukoz'], title: 'Wpływ cynamonu na poziom cukru we krwi: badanie pilotażowe', sub: 'A. Nowicka, 2017 · Zeszyty Dietetyki', blocks: [{ t: 'p', text: 'W badaniu wzięło udział 20 osób. Po podaniu cynamonu zaobserwowano niewielki spadek poziomu cukru.', anchor: 'scholar:cynamon' }] },
  ],
}
