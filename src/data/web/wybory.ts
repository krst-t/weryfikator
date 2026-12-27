import type { WebContent } from './types'

/** Sprawa „Wybory przez dwa dni”: zmyślona grafika „komisji” dla wyborców zmyślonej partii. */

const POST = 'x.com/prawdziwe_info_pl/status/1868422981120071'
const PKW_ZASADY = 'pkw.gov.pl/wybory-do-sejmu/jak-glosowac'
const PKW_KOMUNIKATY = 'pkw.gov.pl/komunikaty'
const PKW_DEMENTI = 'pkw.gov.pl/komunikaty/falszywa-grafika-glosowanie'
const ARCHIWUM_2020 = 'kamieniec24.pl/2020/05/07/wybory-przesuniete'
const CZECHY = 'pl.wikipedia.org/wiki/Wybory_w_Czechach'

export const wybory: WebContent = {
  sites: [{ host: 'pkw.gov.pl', name: 'Państwowa Komisja Wyborcza', color: '#b71c1c', font: 'sans', nav: [{ label: 'Komunikaty', url: PKW_KOMUNIKATY }] }],
  results: [
    {
      url: PKW_DEMENTI,
      title: 'Komunikat w sprawie fałszywej grafiki o głosowaniu w poniedziałek – PKW',
      date: '2 godz. temu',
      snippet: 'W sieci krąży grafika podpisana nazwą komisji. Komisja jej nie opublikowała, a jej treść jest nieprawdziwa.',
      keywords: ['wybor', 'pkw', 'komisj', 'grafik', 'falsz', 'poniedzial', 'glosow', 'sejm', 'wspoln', 'kierun', 'dwa', 'dni'],
      anchor: 'google:pkw.gov.pl/komunikaty/falszywa-grafika-glosowanie',
    },
    {
      url: PKW_ZASADY,
      title: 'Jak głosować w wyborach do Sejmu – Państwowa Komisja Wyborcza',
      snippet: 'Głosowanie w wyborach do Sejmu odbywa się w jednym dniu, wolnym od pracy, w godzinach 7–21.',
      keywords: ['wybor', 'sejm', 'glosow', 'pkw', 'jak', 'dzien', 'termin', 'zasad'],
    },
    {
      url: ARCHIWUM_2020,
      title: 'Wybory prezydenckie przesunięte. Nowy termin nieznany',
      date: '7 maj 2020',
      snippet: 'Głosowanie zaplanowane na 10 maja się nie odbędzie. Nowy termin ma ogłosić marszałek Sejmu.',
      keywords: ['wybor', 'przesun', 'termin', 'zmian', 'glosow', '2020', 'prezydenck'],
    },
    {
      url: CZECHY,
      title: 'Wybory w Czechach – Wikipedia, wolna encyklopedia',
      snippet: 'W Czechach głosowanie w wyborach do Izby Poselskiej trwa dwa dni: w piątek i w sobotę.',
      keywords: ['wybor', 'czech', 'dwa', 'dni', 'dwudniow', 'glosow'],
    },
  ],
  pages: [
    { url: 'pkw.gov.pl/komunikaty/spis-wyborcow', title: 'Spis wyborców – PKW', blocks: [{ t: 'meta', text: '09.12.2026' }, { t: 'h1', text: 'Wyjaśnienia w sprawie aktualizacji spisu wyborców' }, { t: 'p', text: 'Swoje dane w spisie sprawdzisz w urzędzie gminy albo w aplikacji mObywatel.' }] },
    { url: 'pkw.gov.pl/komunikaty/szkolenia-2027', title: 'Szkolenia – PKW', blocks: [{ t: 'meta', text: '01.12.2026' }, { t: 'h1', text: 'Szkolenia członków komisji: harmonogram na 2027 rok' }, { t: 'p', text: 'Terminy szkoleń ustalają urzędnicy wyborczy w gminach.' }] },
    {
      url: POST,
      title: 'Prawdziwe Info na X: „Uwaga wyborcy Wspólnego Kierunku!”',
      blocks: [
        { t: 'author', name: 'Prawdziwe Info (@prawdziwe_info_pl)', url: 'x.com/prawdziwe_info_pl', text: '6 godz.' },
        { t: 'p', text: 'Uwaga wyborcy Wspólnego Kierunku! Głosujecie dzień później, w poniedziałek. Udostępnij, żeby nikt się nie pomylił 👇' },
        { t: 'img', art: 'grafika-wybory', file: 'grafika_pkw.jpg' },
        { t: 'meta', text: '3,3 tys. podań dalej · 880 odpowiedzi' },
      ],
    },
    {
      url: PKW_ZASADY,
      title: 'Jak głosować w wyborach do Sejmu – PKW',
      blocks: [
        { t: 'h1', text: 'Jak głosować w wyborach do Sejmu' },
        {
          t: 'p',
          text: 'Głosowanie w wyborach do Sejmu odbywa się w jednym dniu, wolnym od pracy, w godzinach 7–21. Zasady są takie same dla wszystkich wyborców, bez względu na to, na kogo głosują.',
          anchor: 'strona:pkw.gov.pl/wybory-do-sejmu/jak-glosowac:jeden-dzien',
        },
        { t: 'p', text: 'Termin wyborów zarządza Prezydent Rzeczypospolitej Polskiej.' },
      ],
    },
    {
      url: PKW_KOMUNIKATY,
      title: 'Komunikaty – Państwowa Komisja Wyborcza',
      blocks: [
        { t: 'h1', text: 'Komunikaty' },
        {
          t: 'links',
          title: 'Grudzień 2026',
          items: [
            { label: 'Komunikat w sprawie fałszywej grafiki o głosowaniu w poniedziałek', url: PKW_DEMENTI, date: '17.12.2026' },
            { label: 'Wyjaśnienia w sprawie aktualizacji spisu wyborców', url: 'pkw.gov.pl/komunikaty/spis-wyborcow', date: '09.12.2026' },
            { label: 'Szkolenia członków komisji – harmonogram na 2027 rok', url: 'pkw.gov.pl/komunikaty/szkolenia-2027', date: '01.12.2026' },
          ],
          anchor: 'strona:pkw.gov.pl/komunikaty:lista',
        },
      ],
    },
    {
      url: PKW_DEMENTI,
      title: 'Fałszywa grafika – PKW',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026' },
        { t: 'h1', text: 'Komunikat w sprawie fałszywej grafiki o głosowaniu w poniedziałek' },
        {
          t: 'p',
          text: 'W serwisach społecznościowych krąży grafika podpisana nazwą komisji, według której część wyborców ma głosować dzień później. Komisja jej nie opublikowała. Jej treść jest nieprawdziwa.',
          anchor: 'strona:pkw.gov.pl/komunikaty/falszywa-grafika-glosowanie:tresc',
        },
      ],
    },
    {
      url: ARCHIWUM_2020,
      title: 'Wybory przesunięte – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Kraj · 7 maja 2020' },
        { t: 'h1', text: 'Wybory prezydenckie przesunięte. Nowy termin nieznany' },
        {
          t: 'lead',
          text: 'Głosowanie w wyborach prezydenckich zaplanowane na 10 maja się nie odbędzie. Nowy termin ma ogłosić marszałek Sejmu.',
          anchor: 'strona:kamieniec24.pl/2020/05/07/wybory-przesuniete:lead',
        },
      ],
    },
    {
      url: CZECHY,
      title: 'Wybory w Czechach – Wikipedia, wolna encyklopedia',
      blocks: [
        { t: 'h1', text: 'Wybory w Czechach' },
        {
          t: 'p',
          text: 'W Czechach głosowanie w wyborach do Izby Poselskiej trwa dwa dni: w piątek po południu i w sobotę rano. Tak stanowi czeskie prawo wyborcze.',
          anchor: 'strona:pl.wikipedia.org/wiki/Wybory_w_Czechach:dwa-dni',
        },
      ],
    },
  ],
  profiles: [
    {
      url: 'x.com/prawdziwe_info_pl',
      platform: 'X',
      name: 'Prawdziwe Info',
      handle: '@prawdziwe_info_pl',
      bio: 'Informacje, których nie podadzą media.',
      facts: ['Dołączył: listopad 2026'],
      stats: [
        { label: 'obserwujących', value: '1 120' },
        { label: 'wpisów', value: '214' },
      ],
      about: [
        { text: 'Konto bez imienia i nazwiska, bez zdjęcia profilowego. Założone w listopadzie 2026 r.', anchor: 'profil:x.com/prawdziwe_info_pl:anonimowe' },
      ],
      posts: [{ text: 'Uwaga wyborcy Wspólnego Kierunku! Głosujecie dzień później, w poniedziałek.', when: '6 godz.' }],
    },
  ],
}
