import type { WebContent } from './types'

/** Sprawa „Bon energetyczny 1500 zł”: fałszywy portal wyłudzający dane kart. */
export const bon: WebContent = {
  sites: [{ host: 'kamieniec-info24.pl', name: 'Kamieniec Info 24', tagline: 'Najszybsze wiadomości z Kamieńca', color: '#d35400', font: 'sans' }],
  results: [
    {
      url: 'kamieniec-info24.pl/bon-energetyczny',
      title: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego',
      date: '4 dni temu',
      snippet: 'Wystarczy wypełnić krótki formularz i podać numer karty, na którą trafi przelew. Wnioski tylko do piątku!',
      keywords: ['bon', 'energet', '1500', 'wyplat', 'kamien', 'doplat', 'pieniad'],
    },
    {
      url: 'www.kamieniec.gov.pl/komunikaty/falszywy-bon',
      title: 'Uwaga na fałszywe strony o „bonie energetycznym” – Urząd Miasta',
      date: '3 dni temu',
      snippet: 'Miasto nie prowadzi programu bonów energetycznych. Strony zbierające dane kart płatniczych to oszustwo.',
      keywords: ['bon', 'energet', 'falsz', 'oszust', 'urzad', 'kamien', 'komunikat', '1500', 'wyplat'],
      anchor: 'google:kamieniec.gov.pl/komunikaty/falszywy-bon',
    },
  ],
  pages: [
    {
      url: 'kamieniec-info24.pl',
      title: 'Kamieniec Info 24',
      blocks: [
        { t: 'h1', text: 'Najszybsze wiadomości z Kamieńca' },
        {
          t: 'links',
          title: 'Najnowsze',
          items: [{ label: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego', url: 'kamieniec-info24.pl/bon-energetyczny', date: '4 dni temu' }],
        },
        { t: 'note', text: 'Kontakt: redakcja.info24@poczta-szybka.net', anchor: 'strona:kamieniec-info24.pl:kontakt' },
      ],
    },
    {
      url: 'kamieniec-info24.pl/bon-energetyczny',
      title: 'Bon energetyczny 1500 zł – Kamieniec Info 24',
      blocks: [
        { t: 'meta', text: 'PILNE · dodano 4 dni temu' },
        { t: 'h1', text: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego. Wnioski tylko do piątku!' },
        { t: 'lead', text: 'Wystarczy wypełnić krótki formularz i podać numer karty, na którą trafi przelew. Liczba miejsc jest ograniczona, decyduje kolejność zgłoszeń.' },
        { t: 'note', text: '🔒 Bezpieczna strona. Połączenie szyfrowane certyfikatem SSL, Twoje dane są chronione.', anchor: 'strona:kamieniec-info24.pl/bon-energetyczny:klodka' },
        {
          t: 'form',
          title: 'Wniosek o bon energetyczny',
          fields: ['Imię i nazwisko', 'PESEL', 'Numer karty płatniczej', 'Data ważności karty', 'Kod CVV'],
          button: 'Wyślij wniosek',
          thanks: 'Dziękujemy! Wniosek został przyjęty. Przelew 1500 zł otrzymasz w ciągu 3 dni roboczych.',
          anchor: 'strona:kamieniec-info24.pl/bon-energetyczny:formularz',
        },
        { t: 'comment', author: 'Halina', when: '2 dni temu', text: 'dostałam przelew, polecam!', anchor: 'strona:kamieniec-info24.pl/bon-energetyczny:komentarz-halina' },
        { t: 'comment', author: 'Zbyszek P.', when: '2 dni temu', text: 'Działa, u mnie po godzinie pieniądze na koncie' },
        { t: 'comment', author: 'Ola', when: 'wczoraj', text: 'Dzięki za info, udostępniam rodzinie' },
      ],
    },
    {
      url: 'www.kamieniec.gov.pl/komunikaty/falszywy-bon',
      title: 'Uwaga na fałszywe strony – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Komunikat · 14.12.2026' },
        { t: 'h1', text: 'Uwaga na fałszywe strony o „bonie energetycznym”' },
        {
          t: 'p',
          text: 'Miasto Kamieniec Nadrzeczny nie prowadzi programu „bonu energetycznego” i nie wypłaca mieszkańcom żadnych bonów.',
          anchor: 'strona:kamieniec.gov.pl/komunikaty/falszywy-bon:tresc',
        },
        { t: 'p', text: 'W internecie krążą linki do stron, które podszywają się pod portale informacyjne i proszą o dane kart płatniczych. To oszustwo. Nie wpisuj tam żadnych danych.' },
        { t: 'note', text: 'Jeśli podałeś dane karty, natychmiast zastrzeż ją w swoim banku.' },
      ],
    },
  ],
  whois: [
    {
      domain: 'kamieniec-info24.pl',
      registrar: 'TaniaDomena24 sp. z o.o.',
      created: '12.12.2026',
      updated: '12.12.2026',
      expires: '12.12.2027',
      registrant: 'Dane ukryte (abonent jest osobą fizyczną)',
      nameservers: ['ns1.hostanon.net', 'ns2.hostanon.net'],
      anchors: { created: 'whois:kamieniec-info24.pl:created', registrant: 'whois:kamieniec-info24.pl:registrant' },
    },
  ],
  archive: [
    {
      url: 'kamieniec-info24.pl',
      anchor: 'wayback:kamieniec-info24.pl:kopie',
      snapshots: [
        {
          at: '2026-12-13 21:05',
          title: 'Kamieniec Info 24',
          blocks: [
            { t: 'h1', text: 'Najszybsze wiadomości z Kamieńca' },
            { t: 'links', title: 'Najnowsze', items: [{ label: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego', url: 'kamieniec-info24.pl/bon-energetyczny' }] },
          ],
        },
      ],
    },
    {
      url: 'kamieniec-info24.pl/bon-energetyczny',
      anchor: 'wayback:kamieniec-info24.pl/bon-energetyczny:kopie',
      snapshots: [
        {
          at: '2026-12-13 22:47',
          title: 'Bon energetyczny 1500 zł – Kamieniec Info 24',
          blocks: [
            { t: 'meta', text: 'PILNE · dodano dzisiaj' },
            { t: 'h1', text: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego. Wnioski tylko do piątku!' },
            { t: 'lead', text: 'Wystarczy wypełnić krótki formularz i podać numer karty, na którą trafi przelew.' },
          ],
        },
      ],
    },
  ],  datasets: [
    {
      id: 'programy-wsparcia',
      title: 'Programy wsparcia dla mieszkańców',
      publisher: 'Urząd Miasta Kamieniec Nadrzeczny',
      updated: '01.12.2026',
      description: 'Wykaz programów, w których miasto wypłaca świadczenia lub dofinansowania mieszkańcom.',
      keywords: ['program', 'wsparci', 'dofinans', 'swiadcz', 'bon', 'doplat', 'energet', 'urzad', 'kamien', 'dodat', 'mieszkan', 'piec', 'wymian', 'ogrzew'],
      columns: ['Program', 'Dla kogo', 'Jak złożyć wniosek'],
      rows: [
        ['Dofinansowanie wymiany pieca', 'właściciele domów i mieszkań', 'w urzędzie lub przez ePUAP'],
        ['Dodatek mieszkaniowy', 'osoby o niskich dochodach', 'w urzędzie'],
        ['Karta Mieszkańca', 'mieszkańcy płacący podatki w mieście', 'w urzędzie lub przez ePUAP'],
      ],
      anchors: { 0: 'dane:programy-wsparcia:wymiana-pieca', 1: 'dane:programy-wsparcia:dodatek-mieszkaniowy' },
      note: 'Miasto nigdy nie prosi o numer karty płatniczej ani kod CVV.',
    },
  ],
}
