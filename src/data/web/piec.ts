import type { WebContent } from './types'

/** Sprawa „Miasto dopłaca 8000 zł do wymiany pieca”: prawdziwy program, który wygląda jak fałszywy bon. */

const POST = 'www.facebook.com/groups/sasiedzi-kamieniec/posts/9902'
const PROGRAM = 'www.kamieniec.gov.pl/piec'
const UCHWALA = 'bip.kamieniec.gov.pl/uchwaly-2026/xxii-297'

export const piec: WebContent = {
  results: [
    {
      url: PROGRAM,
      title: 'Program dopłat do wymiany pieca – do 8000 zł – Urząd Miasta Kamieniec Nadrzeczny',
      date: '1 paź 2026',
      snippet: 'Miasto dopłaca do 8000 zł do wymiany starego pieca na ekologiczne źródło ciepła. Wnioski do 31 marca 2027 r.',
      keywords: ['piec', 'piecow', 'doplat', 'dofinans', '8000', 'wymian', 'program', 'kamien', 'urzad', 'ogrzew', 'ekolog'],
      anchor: 'google:kamieniec.gov.pl/piec',
    },
    {
      url: UCHWALA,
      title: 'Uchwała nr XXII/297/2026 w sprawie dotacji do wymiany źródeł ciepła – BIP',
      date: '24 wrz 2026',
      snippet: 'Rada Miasta ustala zasady udzielania dotacji do wymiany pieców: do 8000 zł na jedno gospodarstwo domowe.',
      keywords: ['piec', 'uchwal', 'dotac', 'doplat', '8000', 'wymian', 'bip', 'kamien', 'zrodl', 'ciepl'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Sąsiedzi Kamieniec | Facebook',
      blocks: [
        { t: 'h1', text: 'Sąsiedzi Kamieniec' },
        { t: 'meta', text: 'Grupa publiczna · 8,4 tys. członków' },
        { t: 'author', name: 'Zofia Grabowska', text: '4 godz. · Grupa' },
        { t: 'p', text: 'Znalazłam to w skrzynce na listy. Czy to nie jest ten sam przekręt co z bonem energetycznym? Ktoś składał?' },
        { t: 'img', art: 'ulotka-piec', file: 'ulotka_piec.jpg' },
        {
          t: 'comment',
          author: 'Edward K.',
          when: '3 godz.',
          text: 'Nikt nie daje pieniędzy za darmo. Ja bym nie ruszał',
          anchor: 'strona:facebook.com/groups/sasiedzi-kamieniec/posts/9902:edward',
        },
        { t: 'comment', author: 'Magda S.', when: '2 godz.', text: 'Mój tata składał wniosek w urzędzie w październiku' },
      ],
    },
    {
      url: PROGRAM,
      title: 'Program dopłat do wymiany pieca – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Programy dla mieszkańców · 01.10.2026' },
        { t: 'h1', text: 'Wymień piec – miasto dopłaci do 8000 zł' },
        {
          t: 'p',
          text: 'Miasto dopłaca do 8000 zł do wymiany starego pieca na pompę ciepła, kocioł gazowy albo podłączenie do sieci ciepłowniczej. Podstawa: uchwała Rady Miasta nr XXII/297/2026.',
          anchor: 'strona:kamieniec.gov.pl/piec:program',
        },
        {
          t: 'p',
          text: 'Wniosek złożysz w urzędzie (pokój 12) albo przez ePUAP. Do wniosku dołącz akt własności i fakturę za nowe urządzenie. Urząd nigdy nie prosi o dane karty płatniczej.',
          anchor: 'strona:kamieniec.gov.pl/piec:wniosek',
        },
        { t: 'note', text: 'Wnioski przyjmujemy do 31 marca 2027 r. Informacje: tel. 41 555 10 12.' },
      ],
    },
    {
      url: UCHWALA,
      title: 'Uchwała nr XXII/297/2026 – BIP Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Uchwały Rady Miasta · 24.09.2026' },
        { t: 'h1', text: 'Uchwała nr XXII/297/2026 w sprawie dotacji do wymiany źródeł ciepła' },
        {
          t: 'p',
          text: '§ 3. Dotacja wynosi do 8000 zł na jedno gospodarstwo domowe i obejmuje wymianę pieca na paliwo stałe na ekologiczne źródło ciepła.',
          anchor: 'strona:bip.kamieniec.gov.pl/uchwaly-2026/xxii-297:par3',
        },
        { t: 'p', text: '§ 5. Wnioski składa się w Urzędzie Miasta albo przez ePUAP do 31 marca 2027 r.' },
      ],
    },
  ],
}
