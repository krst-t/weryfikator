import type { WebContent } from './types'

/** Sprawa „400 zł dziennie za lajki”: praca z „kontem zadań”, na które trzeba wpłacić. */
export const praca: WebContent = {
  sites: [
    { host: 'www.brighttask.pl', name: 'BrightTask', tagline: 'Agencja marketingowa', color: '#ef6c00', font: 'sans', nav: [{ label: 'Kariera', url: 'www.brighttask.pl/kariera' }] },
    { host: 'fotobank-studio.com', name: 'FotoBank Studio', tagline: 'Zdjęcia na licencji', color: '#263238', font: 'sans' },
  ],
  threads: [
    {
      id: 'praca-czat',
      app: 'WhatsApp',
      name: 'Klara · HR BrightTask',
      number: '+44 7700 900218',
      owner: 'telefon pana Adriana',
      info: [{ text: 'Numer zagraniczny (Wielka Brytania). Nie ma go w kontaktach.', anchor: 'whatsapp:klara-hr:numer' }],
      messages: [
        { from: 'date', text: 'wtorek, 15 grudnia' },
        { from: 'them', text: '', image: { art: 'rekruterka', file: 'klara_hr.jpg' }, when: '12:01' },
        { from: 'them', text: 'Dzień dobry, tu Klara z agencji BrightTask. Mamy pracę zdalną: lajkowanie filmów, nawet 400 zł dziennie. Zainteresowany?', when: '12:01' },
        { from: 'me', text: 'Tak, co trzeba robić?', when: '12:09' },
        { from: 'date', text: 'wczoraj' },
        { from: 'them', text: 'Gratulacje! Wysłałam 20 zł za pierwsze 5 zadań 🎉', when: '16:30', anchor: 'whatsapp:klara-hr:pierwsza-wyplata' },
        { from: 'me', text: 'Faktycznie, przyszło!', when: '16:41' },
        { from: 'date', text: 'dzisiaj' },
        { from: 'them', text: 'Teraz zadania premium. Najpierw zasil konto zadań kwotą 600 zł, a po wykonaniu wypłacisz 1100 zł. Oferta ważna do 15:00.', when: '10:12', anchor: 'whatsapp:klara-hr:wplata' },
      ],
    },
  ],
  results: [
    { url: 'www.brighttask.pl/kariera', title: 'Kariera – BrightTask. Uwaga na fałszywych rekruterów', snippet: 'Ktoś podszywa się pod naszych rekruterów na komunikatorach. Nie prowadzimy rekrutacji na WhatsAppie.', keywords: ['brighttask', 'bright', 'task', 'prac', 'rekrut', 'karier', 'lajk', 'klara'], anchor: 'google:brighttask.pl/kariera' },
    { url: 'www.brighttask.pl', title: 'BrightTask – agencja marketingowa', snippet: 'Kampanie w internecie, projektowanie stron.', keywords: ['brighttask', 'agencj', 'marketing'] },
  ],
  pages: [
    { url: 'www.brighttask.pl', title: 'BrightTask', blocks: [{ t: 'h1', text: 'Agencja marketingowa z Poznania' }, { t: 'p', text: 'Kampanie w internecie, projektowanie stron, badania rynku.' }] },
    {
      url: 'www.brighttask.pl/kariera',
      title: 'Kariera – BrightTask',
      blocks: [
        { t: 'h1', text: 'Kariera' },
        { t: 'p', text: 'Uwaga! Ktoś podszywa się pod naszych rekruterów na WhatsAppie i oferuje pracę przy lajkowaniu filmów. To nie my. Nigdy nie prosimy kandydatów o wpłaty.', anchor: 'strona:brighttask.pl/kariera:ostrzezenie' },
        { t: 'p', text: 'Obecnie szukamy: grafika (Poznań).' },
      ],
    },
    { url: 'fotobank-studio.com/zdjecie/88214', title: 'Uśmiechnięta kobieta w biurze – FotoBank Studio', blocks: [{ t: 'h1', text: 'Uśmiechnięta kobieta w biurze' }, { t: 'img', art: 'rekruterka', file: 'business_woman_88214.jpg', caption: 'Zdjęcie nr 88214, licencja od 39 zł' }] },
  ],
  lens: { rekruterka: [{ url: 'fotobank-studio.com/zdjecie/88214', site: 'FotoBank Studio', title: 'Uśmiechnięta kobieta w biurze, zdjęcie nr 88214', date: '12 lut 2021', anchor: 'lens:fotobank-studio.com/88214' }] },
  tineye: { rekruterka: [{ url: 'fotobank-studio.com/zdjecie/88214', site: 'fotobank-studio.com', title: 'Uśmiechnięta kobieta w biurze', firstSeen: '12.02.2021', size: '6000 × 3750', anchor: 'tineye:fotobank-studio.com/88214' }] },
  records: [
    { registry: 'krs', keys: ['brighttask', 'bright', 'task', 'sp', 'oo'], title: 'BrightTask sp. z o.o.', sub: 'KRS 0000388120', blocks: [{ t: 'p', text: 'Wpis do rejestru: 14.06.2011. Siedziba: Poznań. Podmiot aktywny.', anchor: 'krs:brighttask' }] },
  ],
}
