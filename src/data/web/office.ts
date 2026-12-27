import type { WebContent } from './types'

/** Tło redakcji: zwykłe maile i SMS-y, widoczne zawsze. Nie mają kotwic i nie dotyczą żadnej sprawy. */
export const office: WebContent = {
  mails: [
    {
      id: 'tlo-witaj',
      folder: 'inbox',
      from: { name: 'Marta Zielińska', address: 'marta.zielinska@sprawdzam.net' },
      to: 'redakcja@sprawdzam.net',
      date: '17.12.2026, 7:55',
      subject: 'Jak czytać przesłane maile',
      body: [
        { t: 'p', text: 'Cześć,' },
        { t: 'p', text: 'czytelnicy przesyłają nam podejrzane maile jako pliki .eml. Widzisz je tu tak, jak przyszły do nich, razem z nagłówkami („Pokaż nagłówki wiadomości”).' },
        { t: 'p', text: 'SPF i DKIM mówią, czy serwer miał prawo wysłać pocztę z tej domeny. „Pass” znaczy, że nadawca jest prawdziwy, ale nie, że jest uczciwy.' },
        { t: 'p', text: 'Marta' },
      ],
    },
    {
      id: 'tlo-kawa',
      folder: 'inbox',
      from: { name: 'Administracja', address: 'biuro@sprawdzam.net' },
      to: 'redakcja@sprawdzam.net',
      date: '16.12.2026, 15:20',
      subject: 'Ekspres do kawy: przegląd w poniedziałek',
      body: [{ t: 'p', text: 'W poniedziałek od 8:00 do 10:00 ekspres na II piętrze będzie nieczynny. Czajnik stoi w pokoju 204.' }],
    },
    {
      id: 'tlo-newsletter',
      folder: 'junk',
      from: { name: 'Meble Biurowe Direct', address: 'oferta@meble-biurowe-direct.pl' },
      to: 'redakcja@sprawdzam.net',
      date: '16.12.2026, 9:02',
      subject: 'Krzesła obrotowe z regulacją wysokości',
      body: [{ t: 'p', text: 'Szanowni Państwo, przesyłamy aktualny katalog krzeseł i biurek. Katalog drukowany wyślemy na życzenie.' }],
    },
  ],
  threads: [
    {
      id: 'tlo-dyzur',
      app: 'SMS',
      name: 'Kuba Nowak',
      owner: 'telefon redakcji',
      messages: [
        { from: 'date', text: 'środa, 16 grudnia' },
        { from: 'them', text: 'Zostawiłem Ci ładowarkę w szufladzie. Telefon redakcji trzymaj podłączony, czytelnicy przysyłają na niego SMS-y.', when: '17:42' },
        { from: 'me', text: 'Dzięki!', when: '17:45' },
      ],
    },
  ],
}
