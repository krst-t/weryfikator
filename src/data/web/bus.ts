import type { SearchResult, WebContent, WebPage } from './types'

/** Sprawa „Biały bus porywa dzieci”: łańcuszek krążący od 2017 roku, zmienia się tylko nazwa miasta. */

const POST = 'www.facebook.com/groups/rodzice-sp2-kamieniec/posts/4410'
const POLICJA = 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/bialy-bus'
const NAJSTARSZY = 'forum.mamyirodzice.pl/watek/bialy-bus-2017'
const LANCUSZEK = 'UWAGA RODZICE! Biały bus bez tablic kręci się pod szkołami, próbowali wciągnąć dziewczynkę! Prześlij dalej wszystkim rodzicom!'

/** Ten sam tekst w innych miastach (zmienia się tylko nazwa miasta). */
const inneMiasto = (miasto: string, url: string, date: string, slug: string): SearchResult => ({
  url,
  title: `Biały bus pod szkołami w mieście ${miasto}? – forum`,
  date,
  snippet: `UWAGA RODZICE! Biały bus bez tablic kręci się pod szkołami w mieście ${miasto}, próbowali wciągnąć dziewczynkę! Prześlij dalej…`,
  keywords: ['bialy', 'bus', 'porwan', 'porywa', 'dziec', 'szkol', 'lancuszek', 'uwag', 'rodzic', 'wciagn'],
  anchor: `google:${slug}`,
})

const watekZMiasta = (miasto: string, url: string, date: string, slug: string): WebPage => ({
  url,
  title: `Biały bus pod szkołami w mieście ${miasto}? – forum`,
  blocks: [
    { t: 'meta', text: `Wątek · ${date}` },
    { t: 'h1', text: `Biały bus pod szkołami w mieście ${miasto}?` },
    { t: 'p', text: `Przyszło na grupę klasową: „UWAGA RODZICE! Biały bus bez tablic kręci się pod szkołami w mieście ${miasto}, próbowali wciągnąć dziewczynkę! Prześlij dalej wszystkim rodzicom!”`, anchor: `strona:${slug}` },
    { t: 'comment', author: 'moderator', when: date, text: 'Czy ktoś to widział na własne oczy? Jeśli nie, zamykam wątek.' },
  ],
})

const MIASTA: [string, string, string][] = [
  ['Radom', 'forum.radomskie24.pl/watek/bialy-bus', '3 lut 2024'],
  ['Elbląg', 'elblag-info.pl/forum/bialy-bus-pod-szkola', '14 wrz 2022'],
  ['Chełm', 'chelmskie.net/forum/uwaga-bus', '22 maj 2021'],
  ['Gniezno', 'gniezno-forum.pl/t/bialy-bus', '9 paź 2019'],
]

export const bus: WebContent = {
  sites: [
    { host: 'forum.mamyirodzice.pl', name: 'Forum Mamy i Rodzice', tagline: 'Forum dla rodziców', color: '#ad1457', font: 'sans' },
  ],
  results: [
    {
      url: POLICJA,
      title: 'Biały bus pod szkołami – brak zgłoszeń – KPP w Kamieńcu Nadrzecznym',
      date: '1 godz. temu',
      snippet: 'Do policji nie wpłynęło żadne zgłoszenie próby porwania dziecka. Wiadomość o białym busie to łańcuszek.',
      keywords: ['bialy', 'bus', 'porwan', 'porywa', 'dziec', 'szkol', 'polic', 'kamien', 'zglosz', 'lancuszek'],
      anchor: 'google:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/bialy-bus',
    },
    ...MIASTA.map(([m, u, d]) => inneMiasto(m, u, d, u)),
    {
      url: NAJSTARSZY,
      title: 'Biały bus porywa dzieci?? – Forum Mamy i Rodzice',
      date: '12 mar 2017',
      snippet: 'Dostałam od koleżanki: „UWAGA RODZICE! Biały bus bez tablic kręci się pod szkołami…”. Czy ktoś to potwierdzi?',
      keywords: ['bialy', 'bus', 'porwan', 'porywa', 'dziec', 'szkol', 'lancuszek', 'uwag', 'rodzic', 'forum', '2017'],
    },
    {
      url: 'www.facebook.com/sp2kamieniec',
      title: 'Szkoła Podstawowa nr 2 w Kamieńcu Nadrzecznym | Facebook',
      snippet: 'Oficjalny profil szkoły. Ogłoszenia dla rodziców i uczniów.',
      keywords: ['szkol', 'sp2', 'podstaw', 'kamien', 'facebook', 'rodzic', 'dyrektor'],
    },
  ],
  pages: [
    ...MIASTA.map(([m, u, d]) => watekZMiasta(m, u, d, u)),
    {
      url: POST,
      title: 'Rodzice SP2 Kamieniec | Facebook',
      blocks: [
        { t: 'h1', text: 'Rodzice SP2 Kamieniec' },
        { t: 'meta', text: 'Grupa prywatna · 512 członków' },
        { t: 'author', name: 'Beata Wiśniewska', text: '2 godz. · Grupa' },
        { t: 'p', text: LANCUSZEK, anchor: 'strona:facebook.com/groups/rodzice-sp2-kamieniec/posts/4410:tresc' },
        { t: 'img', art: 'bus-szkola', file: 'bus_pod_szkola.jpg' },
        { t: 'comment', author: 'Agnieszka R.', when: '2 godz.', text: 'Ja dziś widziałam biały bus pod dwójką! Zdjęcie wyżej!' },
        { t: 'comment', author: 'Paweł M.', when: '1 godz.', text: 'Przesłane do wszystkich grup' },
      ],
    },
    {
      url: POLICJA,
      title: 'Biały bus – KPP w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 11:00' },
        { t: 'h1', text: 'Biały bus pod szkołami – brak zgłoszeń' },
        {
          t: 'p',
          text: 'Do policji nie wpłynęło żadne zgłoszenie próby porwania dziecka ani podejrzanego busa pod szkołami w Kamieńcu Nadrzecznym. Wiadomość krążąca w grupach rodziców to łańcuszek.',
          anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/bialy-bus:tresc',
        },
        { t: 'p', text: 'Jeśli zobaczysz coś niepokojącego, zadzwoń pod 112. Nie przesyłaj dalej niesprawdzonych wiadomości.' },
      ],
    },
    {
      url: NAJSTARSZY,
      title: 'Biały bus porywa dzieci?? – Forum Mamy i Rodzice',
      blocks: [
        { t: 'h1', text: 'Biały bus porywa dzieci??' },
        {
          t: 'comment',
          author: 'kasia_mama',
          when: '12.03.2017',
          text: 'Dostałam od koleżanki: „UWAGA RODZICE! Biały bus bez tablic kręci się pod szkołami, próbowali wciągnąć dziewczynkę! Prześlij dalej!”. Czy ktoś to potwierdzi?',
          anchor: 'strona:forum.mamyirodzice.pl/watek/bialy-bus-2017:pierwszy-wpis',
        },
        { t: 'comment', author: 'Ola83', when: '12.03.2017', text: 'U nas policja mówi, że nic takiego nie było' },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/sp2kamieniec',
      platform: 'Facebook',
      name: 'Szkoła Podstawowa nr 2 w Kamieńcu Nadrzecznym',
      avatar: 'SP2',
      facts: ['Szkoła podstawowa', 'ul. Polna 4, Kamieniec Nadrzeczny'],
      stats: [{ label: 'obserwujących', value: '1,6 tys.' }],
      about: [{ text: 'Strona utworzona w 2015 r.' }],
      posts: [
        {
          text: 'Drodzy Rodzice, w grupach krąży wiadomość o białym busie. Prosimy o ostrożność i rozmowę z dziećmi o bezpieczeństwie.',
          when: '1 godz.',
          stats: '240 reakcji · 60 komentarzy',
          anchor: 'profil:facebook.com/sp2kamieniec:ostroznosc',
        },
        { text: 'Jasełka klas 1–3 w piątek o 10:00. Zapraszamy rodziców!', when: '4 dni', stats: '90 reakcji' },
      ],
    },
  ],
}
