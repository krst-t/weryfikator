import type { WebContent } from './types'

/**
 * Sprawa „Bank zapisany cyrylicą”: link wygląda jak copa.com, ale litery с, о, р, а pochodzą z cyrylicy.
 * Edge pokazuje taką nazwę w pasku adresu jako xn--80a1agc.com.
 */
const HOST = 'xn--80a1agc.com'
const LOGOWANIE = `${HOST}/logowanie`

export const bank: WebContent = {
  sites: [
    { host: HOST, name: 'Bank Copa', tagline: 'Bankowość internetowa', color: '#00695c', font: 'sans' },
    { host: 'www.copa.pl', name: 'Bank Copa', tagline: 'Bank od 2001 roku', color: '#00695c', font: 'sans' },
  ],
  mails: [
    {
      id: 'bank-mail',
      folder: 'inbox',
      from: { name: 'Bank Copa', address: 'bezpieczenstwo@copa.pl' },
      to: 'j.wrobel@szybkapoczta.pl (przesłane do redakcji)',
      date: '17.12.2026, 8:41',
      subject: 'Potwierdź dane logowania w ciągu 24 godzin',
      headers: [
        { label: 'From', value: 'Bank Copa <bezpieczenstwo@copa.pl>' },
        { label: 'Received', value: 'from mx7.mail-rental.biz (185.12.44.9)' },
        { label: 'Authentication', value: 'spf=fail (serwer 185.12.44.9 nie może wysyłać poczty z domeny copa.pl); dkim=none', anchor: 'mail:bank-copa:spf' },
      ],
      body: [
        { t: 'p', text: 'Szanowny Kliencie,', anchor: 'mail:bank-copa:szanowny-kliencie' },
        { t: 'p', text: 'w ramach nowych zasad bezpieczeństwa prosimy o potwierdzenie danych logowania. Bez potwierdzenia dostęp do konta zostanie zablokowany.' },
        { t: 'link', text: 'https://сора.com/logowanie', url: LOGOWANIE },
        { t: 'p', text: 'Zespół Bezpieczeństwa Banku Copa' },
      ],
    },
  ],
  results: [{ url: 'www.copa.pl', title: 'Bank Copa – konta, karty, kredyty', snippet: 'Bankowość internetowa i mobilna. Zaloguj się na copa.pl.', keywords: ['bank', 'copa', 'konto', 'logowan'] }],
  pages: [
    {
      url: LOGOWANIE,
      title: 'Logowanie – Bank Copa',
      addressAnchor: 'edge:adres:xn--80a1agc.com',
      lockAnchor: 'edge:klodka:xn--80a1agc.com',
      blocks: [
        { t: 'h1', text: 'Zaloguj się do bankowości' },
        { t: 'form', title: 'Logowanie', fields: ['Identyfikator', 'Hasło', 'PESEL', 'Numer telefonu'], button: 'Zaloguj', thanks: 'Trwa weryfikacja danych. Za chwilę zadzwoni do Ciebie nasz konsultant.' },
      ],
    },
    { url: 'www.copa.pl', title: 'Bank Copa', blocks: [{ t: 'h1', text: 'Bank Copa' }, { t: 'p', text: 'Konta osobiste, karty i kredyty. Do bankowości logujesz się tylko na stronie copa.pl.' }] },
  ],
  whois: [
    { domain: HOST, registrar: 'QuickNames Ltd.', created: '14.12.2026', updated: '14.12.2026', expires: '14.12.2027', registrant: 'Dane ukryte (abonent jest osobą fizyczną)', nameservers: ['ns1.quickdns.top', 'ns2.quickdns.top'], anchors: { created: 'whois:xn--80a1agc.com:created' } },
    { domain: 'copa.pl', registrar: 'Domeny Regionalne sp. z o.o.', created: '19.03.2001', updated: '02.03.2026', expires: '19.03.2027', registrant: 'Bank Copa S.A.', nameservers: ['ns1.copa.pl', 'ns2.copa.pl'], anchors: { created: 'whois:copa.pl:created' } },
  ],
  records: [
    { registry: 'virustotal', keys: ['xn', '80a1agc', 'сора', 'com', 'logowanie'], title: 'xn--80a1agc.com', blocks: [{ t: 'p', text: '0 z 94 skanerów oznaczyło ten adres jako niebezpieczny.', anchor: 'virustotal:xn--80a1agc.com' }, { t: 'note', text: 'Pierwsze skanowanie tego adresu: dzisiaj.' }] },
  ],
}
