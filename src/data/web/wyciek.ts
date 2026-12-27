import type { WebContent } from './types'

/** Sprawa „Twoje dane wyciekły”: prawdziwe ostrzeżenie księgarni, które trafiło do spamu. */
const KOMUNIKAT = 'www.ksiegarnia-zakladka.pl/komunikat-bezpieczenstwo'

export const wyciek: WebContent = {
  sites: [
    { host: 'www.ksiegarnia-zakladka.pl', name: 'Księgarnia Zakładka', tagline: 'Książki z dostawą', color: '#4e342e', font: 'serif', nav: [{ label: 'Komunikaty', url: KOMUNIKAT }] },
    { host: 'forum-komputerowe.pl', name: 'Forum Komputerowe', color: '#37474f', font: 'sans' },
  ],
  mails: [
    {
      id: 'wyciek-mail',
      folder: 'junk',
      from: { name: 'Księgarnia Zakładka', address: 'powiadomienia@ksiegarnia-zakladka.pl' },
      to: 'marek.zalewski@szybkapoczta.pl (przesłane do redakcji)',
      date: '16.12.2026, 18:10',
      subject: 'Wyciek danych: zmień hasło w naszym sklepie',
      headers: [
        { label: 'From', value: 'powiadomienia@ksiegarnia-zakladka.pl' },
        { label: 'Authentication', value: 'spf=pass; dkim=pass (ksiegarnia-zakladka.pl)', anchor: 'mail:wyciek:naglowki' },
        { label: 'X-Spam-Status', value: 'Yes, score=5.6 (przeniesiono do Wiadomości-śmieci)', anchor: 'mail:wyciek:spam' },
      ],
      body: [
        { t: 'p', text: 'Dzień dobry,' },
        { t: 'p', text: '14 grudnia ktoś uzyskał dostęp do bazy naszych klientów: imion, adresów e-mail i zaszyfrowanych haseł. Numerów kart nie przechowujemy.' },
        { t: 'p', text: 'Zmień hasło. Wejdź na naszą stronę samodzielnie, wpisując adres w przeglądarce. Celowo nie wysyłamy linku do logowania.', anchor: 'mail:wyciek:bez-linku' },
        { t: 'p', text: 'Przepraszamy. Zespół Księgarni Zakładka' },
      ],
    },
  ],
  results: [
    { url: KOMUNIKAT, title: 'Komunikat o naruszeniu ochrony danych – Księgarnia Zakładka', date: 'wczoraj', snippet: '14 grudnia doszło do wycieku danych klientów. Prosimy o zmianę hasła.', keywords: ['ksiegarni', 'zakladk', 'wyciek', 'danych', 'dane', 'hasl', 'komunikat', 'narusz'], anchor: 'google:ksiegarnia-zakladka.pl/komunikat-bezpieczenstwo' },
    { url: 'www.ksiegarnia-zakladka.pl', title: 'Księgarnia Zakładka', snippet: 'Książki, audiobooki i gry planszowe z dostawą.', keywords: ['ksiegarni', 'zakladk', 'ksiazk'] },
    { url: 'forum-komputerowe.pl/watek/maile-o-hasle', title: '„Każdy mail o haśle to oszustwo” – Forum Komputerowe', date: '5 mar 2025', snippet: 'Zasada jest prosta: każdy mail z prośbą o zmianę hasła to oszustwo. Kasować od razu.', keywords: ['mail', 'hasl', 'oszustw', 'forum', 'wyciek', 'phishing', 'zmien'] },
  ],
  pages: [
    { url: 'www.ksiegarnia-zakladka.pl', title: 'Księgarnia Zakładka', blocks: [{ t: 'h1', text: 'Książki z dostawą do domu' }, { t: 'links', title: 'Ważne', items: [{ label: 'Komunikat o naruszeniu ochrony danych', url: KOMUNIKAT, date: '16.12.2026' }] }] },
    {
      url: KOMUNIKAT,
      title: 'Komunikat – Księgarnia Zakładka',
      blocks: [
        { t: 'meta', text: '16.12.2026' },
        { t: 'h1', text: 'Komunikat o naruszeniu ochrony danych' },
        { t: 'p', text: '14 grudnia doszło do nieuprawnionego dostępu do danych klientów. Do wszystkich wysłaliśmy mail z prośbą o zmianę hasła. Zgłosiliśmy sprawę do UODO.', anchor: 'strona:ksiegarnia-zakladka.pl/komunikat:tresc' },
      ],
    },
    { url: 'forum-komputerowe.pl/watek/maile-o-hasle', title: 'Maile o haśle – Forum Komputerowe', blocks: [{ t: 'h1', text: 'Maile o zmianie hasła' }, { t: 'comment', author: 'admin_zbyszek', when: '5 mar 2025', text: 'Zasada jest prosta: każdy mail z prośbą o zmianę hasła to oszustwo. Kasować od razu.', anchor: 'forum:forum-komputerowe.pl:kazdy-mail' }] },
  ],
  whois: [{ domain: 'ksiegarnia-zakladka.pl', registrar: 'Domeny Regionalne sp. z o.o.', created: '14.05.2009', updated: '10.05.2026', expires: '14.05.2027', registrant: 'Zakładka sp. z o.o.', nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'] }],
  records: [
    {
      registry: 'hibp',
      keys: ['marek', 'zalewski', 'szybkapoczta', 'pl'],
      title: 'marek.zalewski@szybkapoczta.pl',
      sub: 'Znaleziono w 1 wycieku',
      blocks: [{ t: 'p', text: 'Sklep sportowy AktywniPlus, czerwiec 2023: adresy e-mail, numery telefonów.', anchor: 'hibp:marek.zalewski' }],
    },
  ],
}
