import type { WebContent } from './types'

/** Sprawa „Mam nagranie z Twojej kamerki”: szantaż rozsyłany hurtowo, z hasłem ze starego wycieku. */
const BTC = 'bc1qkamera00nagranie00zmyslony00adres'
const WATEK = 'forum-komputerowe.pl/watek/mam-nagranie-z-kamerki'

export const kamerka: WebContent = {
  sites: [
    { host: 'forum-komputerowe.pl', name: 'Forum Komputerowe', color: '#37474f', font: 'sans' },
    { host: 'btc-podglad.info', name: 'Podgląd BTC', tagline: 'Publiczna historia portfeli', color: '#f57c00', font: 'sans' },
  ],
  mails: [
    {
      id: 'kamerka-mail',
      folder: 'inbox',
      from: { name: 'pawel.gorski', address: 'pawel.gorski@szybkapoczta.pl' },
      to: 'pawel.gorski@szybkapoczta.pl (przesłane do redakcji)',
      date: '17.12.2026, 3:12',
      subject: 'Mam nagranie z Twojej kamerki',
      headers: [
        { label: 'From', value: 'pawel.gorski@szybkapoczta.pl' },
        { label: 'Received', value: 'from vps-9921.tanie-serwery.biz (91.200.13.77); spf=fail', anchor: 'mail:kamerka:serwer' },
      ],
      body: [
        { t: 'p', text: 'Jak widzisz, piszę z Twojego własnego konta. Włamałem się do Twojego komputera.' },
        { t: 'p', text: 'Znam Twoje hasło: rower1987. To dowód, że nie żartuję.', anchor: 'mail:kamerka:haslo' },
        { t: 'p', text: 'Nagrałem Cię kamerką, gdy oglądałeś pewne strony. Jeśli nie zapłacisz, film dostaną wszyscy Twoi znajomi.', anchor: 'mail:kamerka:bez-szczegolow' },
        { t: 'p', text: `Masz 48 godzin. Wyślij 3000 zł w bitcoinach na adres: ${BTC}` },
      ],
    },
  ],
  results: [
    { url: WATEK, title: 'Szantaż mailem: „mam nagranie z Twojej kamerki” – Forum Komputerowe', date: '4 lis 2019', snippet: '„Jak widzisz, piszę z Twojego własnego konta. Włamałem się do Twojego komputera…” Dostał to ktoś jeszcze?', keywords: ['nagrani', 'kamerk', 'wlam', 'szantaz', 'bitcoin', 'mail', 'hasl', 'film', 'wlasn', 'konta'], anchor: 'google:forum-komputerowe.pl/watek/mam-nagranie-z-kamerki' },
    { url: `btc-podglad.info/${BTC}`, title: `Portfel ${BTC} – Podgląd BTC`, snippet: 'Saldo i historia wpłat portfela.', keywords: ['bc1qkamera', 'portfel', 'bitcoin', 'btc'] },
  ],
  pages: [
    {
      url: WATEK,
      title: 'Szantaż „mam nagranie” – Forum Komputerowe',
      blocks: [
        { t: 'h1', text: 'Szantaż mailem: „mam nagranie z Twojej kamerki”' },
        { t: 'comment', author: 'marcin_z', when: '4 lis 2019', text: 'Dostałem: „Jak widzisz, piszę z Twojego własnego konta. Włamałem się do Twojego komputera…”. Podał moje stare hasło!', anchor: 'forum:mam-nagranie-z-kamerki:2019' },
        { t: 'comment', author: 'ania.it', when: '5 lis 2019', text: 'Ja też, słowo w słowo. Nie mam nawet kamerki. Hasło wzięli z jakiegoś starego wycieku.' },
        { t: 'comment', author: 'Rysiek', when: '12 mar 2024', text: 'Nadal to rozsyłają, dostałem dziś' },
      ],
    },
    { url: `btc-podglad.info/${BTC}`, title: 'Portfel – Podgląd BTC', blocks: [{ t: 'h1', text: 'Portfel bitcoin' }, { t: 'p', text: `Adres ${BTC} istnieje. Liczba wpłat: 6.`, anchor: 'btc:portfel' }] },
  ],
  records: [
    {
      registry: 'hibp',
      keys: ['pawel', 'gorski', 'szybkapoczta', 'pl'],
      title: 'pawel.gorski@szybkapoczta.pl',
      sub: 'Znaleziono w 1 wycieku',
      blocks: [{ t: 'p', text: 'Forum wędkarskie BranieNaCałego, marzec 2019: adresy e-mail i hasła zapisane bez szyfrowania.', anchor: 'hibp:pawel.gorski' }],
    },
  ],
}
