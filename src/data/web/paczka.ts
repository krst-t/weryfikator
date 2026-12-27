import type { WebContent } from './types'

/** Sprawa „Dopłata 1,87 zł do paczki”: SMS podszywa się pod firmę kurierską i skleja się z jej prawdziwymi wiadomościami. */
const FALSZYWA = 'paczkapunkt-doplata.top/p/8812'

export const paczka: WebContent = {
  sites: [
    { host: 'www.paczkapunkt.pl', name: 'PaczkaPunkt', tagline: 'Paczki blisko domu', color: '#6a1b9a', font: 'sans', nav: [{ label: 'Bezpieczeństwo', url: 'www.paczkapunkt.pl/bezpieczenstwo' }] },
    { host: 'paczkapunkt-doplata.top', name: 'PaczkaPunkt', color: '#6a1b9a', font: 'sans' },
  ],
  threads: [
    {
      id: 'paczka-sms',
      app: 'SMS',
      name: 'PaczkaPunkt',
      owner: 'telefon pani Ewy',
      info: [{ text: 'Notatka pani Ewy: „Naprawdę czekam na paczkę z tej firmy, zamówiłam prezenty”.', anchor: 'sms:paczkapunkt:czeka-na-paczke' }],
      messages: [
        { from: 'date', text: 'czwartek, 3 grudnia' },
        { from: 'them', text: 'PaczkaPunkt: Twoja paczka czeka w punkcie przy ul. Długiej 4. Kod odbioru: 4471.', when: '11:20', anchor: 'sms:paczkapunkt:wczesniejsza-wiadomosc' },
        { from: 'date', text: 'dzisiaj' },
        {
          from: 'them',
          text: 'PaczkaPunkt: Twoja paczka zostala wstrzymana z powodu niedoplaty. Doplac 1,87 zl, inaczej wroci do nadawcy:',
          link: { text: 'paczkapunkt-doplata.top/p/8812', url: FALSZYWA },
          when: '9:14',
        },
      ],
    },
  ],
  results: [
    {
      url: 'www.paczkapunkt.pl/bezpieczenstwo',
      title: 'Uwaga na fałszywe SMS-y o dopłacie – PaczkaPunkt',
      snippet: 'Nigdy nie wysyłamy linków do dopłat. Sprawdź, jak rozpoznać fałszywą wiadomość.',
      keywords: ['paczk', 'paczkapunkt', 'doplat', 'sms', 'kurier', 'falsz', 'wstrzym', 'niedoplat'],
      anchor: 'google:paczkapunkt.pl/bezpieczenstwo',
    },
    { url: 'www.paczkapunkt.pl', title: 'PaczkaPunkt – paczki blisko domu', snippet: 'Nadaj i odbierz paczkę w jednym z 9 tysięcy punktów.', keywords: ['paczk', 'paczkapunkt', 'kurier', 'przesylk', 'punkt'] },
  ],
  pages: [
    {
      url: 'www.paczkapunkt.pl',
      title: 'PaczkaPunkt',
      blocks: [
        { t: 'h1', text: 'Nadaj i odbierz paczkę blisko domu' },
        { t: 'p', text: 'Mamy 9 tysięcy punktów w całej Polsce. Paczkę odbierzesz z kodem z SMS-a.' },
        { t: 'links', title: 'Pomoc', items: [{ label: 'Bezpieczeństwo: fałszywe wiadomości', url: 'www.paczkapunkt.pl/bezpieczenstwo' }] },
      ],
    },
    {
      url: 'www.paczkapunkt.pl/bezpieczenstwo',
      title: 'Bezpieczeństwo – PaczkaPunkt',
      blocks: [
        { t: 'h1', text: 'Uwaga na fałszywe SMS-y' },
        { t: 'p', text: 'PaczkaPunkt nigdy nie wysyła linków do dopłat. Za przesyłkę płacisz tylko przy nadaniu albo gotówką w punkcie.', anchor: 'strona:paczkapunkt.pl/bezpieczenstwo:bez-linkow' },
        { t: 'p', text: 'Podejrzany SMS prześlij na numer 8080.' },
      ],
    },
    {
      url: FALSZYWA,
      title: 'Dopłata do przesyłki – PaczkaPunkt',
      blocks: [
        { t: 'h1', text: 'Dopłata do przesyłki nr 8812' },
        { t: 'p', text: 'Do zapłaty: 1,87 zł. Paczka wyruszy w ciągu godziny od płatności.' },
        { t: 'form', title: 'Płatność kartą', fields: ['Imię i nazwisko', 'Numer karty', 'Data ważności', 'Kod CVV'], button: 'Zapłać 1,87 zł', thanks: 'Płatność w toku. Czekaj na SMS z kodem i nie zamykaj strony.' },
      ],
    },
  ],
  whois: [
    { domain: 'paczkapunkt-doplata.top', registrar: 'QuickNames Ltd.', created: '16.12.2026', updated: '16.12.2026', expires: '16.12.2027', registrant: 'Dane ukryte (abonent jest osobą fizyczną)', nameservers: ['ns1.quickdns.top', 'ns2.quickdns.top'], anchors: { created: 'whois:paczkapunkt-doplata.top:created' } },
    { domain: 'paczkapunkt.pl', registrar: 'Domeny Regionalne sp. z o.o.', created: '08.02.2012', updated: '01.02.2026', expires: '08.02.2027', registrant: 'PaczkaPunkt S.A.', nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'] },
  ],
  records: [
    {
      registry: 'cert',
      keys: ['paczkapunkt', 'doplat', 'top'],
      title: 'paczkapunkt-doplata.top',
      sub: 'Dodano do listy: 17.12.2026, 10:52',
      blocks: [{ t: 'p', text: 'Strona wyłudza dane kart płatniczych pod pozorem dopłaty do paczki. Operatorzy blokują dostęp do tej domeny.', anchor: 'cert:paczkapunkt-doplata.top' }],
    },
    {
      registry: 'virustotal',
      keys: ['paczkapunkt', 'doplat', 'top', '8812', 'p'],
      title: 'paczkapunkt-doplata.top',
      blocks: [{ t: 'p', text: '1 z 94 skanerów oznaczył ten adres jako niebezpieczny (phishing).', anchor: 'virustotal:paczkapunkt-doplata.top' }],
    },
  ],
}
