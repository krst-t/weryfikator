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
      evidence: 'bon-urzad',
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
        { t: 'note', text: 'Kontakt: redakcja.info24@poczta-szybka.net' },
      ],
    },
    {
      url: 'kamieniec-info24.pl/bon-energetyczny',
      title: 'Bon energetyczny 1500 zł – Kamieniec Info 24',
      blocks: [
        { t: 'meta', text: 'PILNE · dodano 4 dni temu' },
        { t: 'h1', text: 'Miasto wypłaci każdemu mieszkańcowi 1500 zł bonu energetycznego. Wnioski tylko do piątku!' },
        { t: 'lead', text: 'Wystarczy wypełnić krótki formularz i podać numer karty, na którą trafi przelew. Liczba miejsc jest ograniczona, decyduje kolejność zgłoszeń.' },
        { t: 'form', title: 'Wniosek o bon energetyczny', fields: ['Imię i nazwisko', 'PESEL', 'Numer karty płatniczej', 'Data ważności karty', 'Kod CVV'], button: 'Wyślij wniosek' },
        { t: 'comment', author: 'Halina', when: '2 dni temu', text: 'dostałam przelew, polecam!', evidence: 'bon-komentarze' },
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
        { t: 'p', text: 'Miasto Kamieniec Nadrzeczny nie prowadzi programu „bonu energetycznego” i nie wypłaca mieszkańcom żadnych bonów.', evidence: 'bon-urzad' },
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
      evidence: { created: 'bon-whois', registrant: 'bon-whois' },
    },
  ],
  archive: [
    {
      url: 'kamieniec-info24.pl',
      evidence: 'bon-wayback',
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
      evidence: 'bon-wayback',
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
  ],
}
