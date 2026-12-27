import type { WebBlock, WebContent } from './types'

/** Sprawa „Faktura za krzesła”: dornex zamiast domex („rn” udaje „m”) i nowy numer konta. */
const STARE = '61 1020 4900 0000 8102 0331 7744'
const NOWE = '14 2490 1057 0000 9905 6012 3381'
const FAKTURA = (konto: string, nr: string, nip?: string, kwota?: string): WebBlock[] => [
  { t: 'h2', text: `Faktura VAT ${nr}` },
  { t: 'p', text: 'Sprzedawca: Domex Szkolny sp. z o.o., ul. Stolarska 9, Brzozów. NIP: 813 000 27 41', anchor: nip },
  { t: 'p', text: 'Nabywca: Zespół Szkół Technicznych, ul. Szkolna 12, Kamieniec Nadrzeczny' },
  { t: 'p', text: '30 × krzesło uczniowskie, razem brutto: 7 380,00 zł', anchor: kwota },
  { t: 'p', text: `Numer konta: ${konto}` },
]

export const faktura: WebContent = {
  sites: [{ host: 'www.domex-szkolny.pl', name: 'Domex Szkolny', tagline: 'Meble dla szkół', color: '#33691e', font: 'sans' }],
  mails: [
    {
      id: 'faktura-nowa',
      folder: 'inbox',
      from: { name: 'Domex Szkolny – księgowość', address: 'faktury@dornex-szkolny.pl' },
      fromAnchor: 'mail:faktura-nowa:nadawca',
      to: 'sekretariat@zst.kamieniec.pl (przesłane do redakcji)',
      date: '17.12.2026, 9:26',
      subject: 'Faktura 214/12/2026 – NOWY numer konta',
      headers: [
        { label: 'From', value: 'faktury@dornex-szkolny.pl' },
        { label: 'Authentication', value: 'spf=pass; dkim=pass (dornex-szkolny.pl)' },
      ],
      body: [
        { t: 'p', text: 'Dzień dobry,' },
        { t: 'p', text: `w załączeniu faktura za krzesła. Uprzejmie informujemy, że zmieniliśmy bank. Nowe konto: ${NOWE}` },
        { t: 'p', text: 'Prosimy o płatność dzisiaj, inaczej dostawa przesunie się na styczeń.', anchor: 'mail:faktura-nowa:ponaglenie' },
        { t: 'p', text: 'Domex Szkolny, księgowość' },
      ],
      attachments: [{ name: 'Faktura_214_12_2026.pdf', blocks: FAKTURA(NOWE, '214/12/2026', 'mail:faktura-nowa:nip', 'mail:faktura-nowa:kwota') }],
    },
    {
      id: 'faktura-stara',
      folder: 'inbox',
      from: { name: 'Domex Szkolny – księgowość', address: 'faktury@domex-szkolny.pl' },
      to: 'sekretariat@zst.kamieniec.pl (przesłane do redakcji)',
      date: '12.10.2026, 13:05',
      subject: 'Faktura 171/10/2026',
      headers: [
        { label: 'From', value: 'faktury@domex-szkolny.pl' },
        { label: 'Authentication', value: 'spf=pass; dkim=pass (domex-szkolny.pl)' },
      ],
      body: [{ t: 'p', text: 'Dzień dobry, w załączeniu faktura za ławki. Termin płatności: 14 dni. Dziękujemy za współpracę.' }],
      attachments: [{ name: 'Faktura_171_10_2026.pdf', blocks: FAKTURA(STARE, '171/10/2026') }],
    },
  ],
  results: [{ url: 'www.domex-szkolny.pl', title: 'Domex Szkolny – meble dla szkół i przedszkoli', snippet: 'Krzesła, ławki, tablice. Producent z Brzozowa.', keywords: ['domex', 'szkoln', 'krzesl', 'mebl', 'lawk'] }],
  pages: [{ url: 'www.domex-szkolny.pl', title: 'Domex Szkolny', blocks: [{ t: 'h1', text: 'Meble dla szkół i przedszkoli' }, { t: 'p', text: 'Działamy od 1998 roku. Kontakt: biuro@domex-szkolny.pl, tel. 13 555 40 11.' }] }],
  whois: [
    { domain: 'dornex-szkolny.pl', registrar: 'TaniaDomena24 sp. z o.o.', created: '10.12.2026', updated: '10.12.2026', expires: '10.12.2027', registrant: 'Dane ukryte (abonent jest osobą fizyczną)', nameservers: ['ns1.hostanon.net', 'ns2.hostanon.net'], anchors: { created: 'whois:dornex-szkolny.pl:created' } },
    { domain: 'domex-szkolny.pl', registrar: 'Domeny Regionalne sp. z o.o.', created: '22.09.2004', updated: '15.09.2026', expires: '22.09.2027', registrant: 'Domex Szkolny sp. z o.o.', nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'] },
  ],
  absences: [{ anchor: 'vat:brak:nowe-konto', tool: 'vat', keywords: [NOWE.replace(/\s/g, '')] }],
  records: [
    {
      registry: 'vat',
      keys: ['domex', 'szkolny', 'sp', 'oo', '8130002741', STARE.replace(/\s/g, '')],
      title: 'Domex Szkolny sp. z o.o.',
      sub: 'NIP 813 000 27 41 · czynny podatnik VAT',
      blocks: [{ t: 'table', columns: ['Numery rachunków zgłoszone przez firmę'], rows: [[STARE]], anchors: { 0: 'vat:domex-szkolny:konta' } }],
    },
    { registry: 'krs', keys: ['domex', 'szkolny', 'sp', 'oo', '8130002741'], title: 'Domex Szkolny sp. z o.o.', sub: 'KRS 0000914402 · wpis z 2004 roku', blocks: [{ t: 'p', text: 'Siedziba: ul. Stolarska 9, Brzozów. NIP 813 000 27 41.' }] },
  ],
}
