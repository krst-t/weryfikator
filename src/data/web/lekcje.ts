import type { WebContent } from './types'

/** Sprawa „Jutro nie ma lekcji”: zrzut z dziennika wygląda jak żart, ale szkoła naprawdę jest zamknięta. */

const KOMUNIKAT = 'www.kamieniec.gov.pl/komunikaty/zst-zajecia-odwolane'
const ZART_2025 = 'kamieniec24.pl/2025/12/04/falszywy-komunikat-zst'

export const lekcje: WebContent = {
  sites: [
    { host: 'zst.kamieniec.pl', name: 'Zespół Szkół Technicznych w Kamieńcu Nadrzecznym', tagline: 'Technikum nr 1 i Branżowa Szkoła I stopnia', color: '#00695c', font: 'sans' },
    {
      host: 'www.cieplo-kamieniec.pl',
      name: 'Ciepłownia Miejska Kamieniec',
      tagline: 'Miejskie Przedsiębiorstwo Energetyki Cieplnej',
      color: '#d84315',
      font: 'sans',
      nav: [{ label: 'Awarie i wyłączenia', url: 'www.cieplo-kamieniec.pl/awarie' }],
    },
  ],
  results: [
    {
      url: KOMUNIKAT,
      title: 'Zajęcia w Zespole Szkół Technicznych odwołane 18 grudnia – Urząd Miasta',
      date: '1 godz. temu',
      snippet: 'Z powodu awarii sieci ciepłowniczej w piątek 18 grudnia zajęcia w ZST przy ul. Szkolnej 12 nie odbędą się.',
      keywords: ['zst', 'szkol', 'zajec', 'lekcj', 'odwol', 'ogrzew', 'awari', 'technik', 'piatek', 'jutro', 'komunikat', 'urzad', 'zamkniet'],
      anchor: 'google:kamieniec.gov.pl/komunikaty/zst-zajecia-odwolane',
    },
    {
      url: 'www.facebook.com/zst.kamieniec',
      title: 'Zespół Szkół Technicznych w Kamieńcu Nadrzecznym | Facebook',
      snippet: 'Oficjalny profil szkoły. Ogłoszenia dla uczniów i rodziców, wydarzenia, osiągnięcia uczniów.',
      keywords: ['zst', 'szkol', 'technik', 'facebook', 'profil', 'zajec', 'lekcj', 'kamien'],
    },
    {
      url: 'zst.kamieniec.pl',
      title: 'Zespół Szkół Technicznych w Kamieńcu Nadrzecznym – strona szkoły',
      snippet: 'Technikum nr 1 i Branżowa Szkoła I stopnia. Rekrutacja, aktualności, plan lekcji, kontakt z sekretariatem.',
      keywords: ['zst', 'szkol', 'technik', 'lekcj', 'zajec', 'kamien', 'plan'],
    },
    {
      url: 'www.cieplo-kamieniec.pl/awarie',
      title: 'Awarie i wyłączenia ciepła – Ciepłownia Miejska Kamieniec',
      date: 'dzisiaj',
      snippet: 'Aktualne awarie sieci ciepłowniczej i planowane wyłączenia ogrzewania w Kamieńcu Nadrzecznym.',
      keywords: ['awari', 'ogrzew', 'ciepl', 'cieplown', 'wylacz', 'kaloryfer', 'szkoln', 'kamien'],
    },
    {
      url: ZART_2025,
      title: 'Uczniowie rozesłali fałszywy komunikat o odwołanych lekcjach',
      date: '4 gru 2025',
      snippet: 'Zrzut ekranu z „dziennika” okazał się żartem. Dyrekcja ZST przypomina, że komunikaty publikuje na profilu szkoły.',
      keywords: ['zst', 'lekcj', 'odwol', 'zajec', 'szkol', 'falsz', 'zart', 'dziennik', 'zrzut', 'uczni', 'kamien'],
      anchor: 'google:kamieniec24.pl/2025/12/04/falszywy-komunikat-zst',
    },
  ],
  pages: [
    { url: 'zst.kamieniec.pl/aktualnosci/dzien-otwarty', title: 'Dzień otwarty – ZST', blocks: [{ t: 'meta', text: '14.10.2026' }, { t: 'h1', text: 'Dzień otwarty szkoły dla ósmoklasistów' }, { t: 'p', text: 'Zapraszamy 7 listopada od 10:00. Pokażemy pracownie i warsztaty.' }] },
    { url: 'zst.kamieniec.pl/aktualnosci/slubowanie', title: 'Ślubowanie – ZST', blocks: [{ t: 'meta', text: '30.09.2026' }, { t: 'h1', text: 'Ślubowanie klas pierwszych' }, { t: 'p', text: 'W tym roku ślubowało 112 uczniów. Gratulujemy!' }] },
    { url: 'zst.kamieniec.pl/aktualnosci/rozpoczecie-roku', title: 'Rozpoczęcie roku – ZST', blocks: [{ t: 'meta', text: '1.09.2026' }, { t: 'h1', text: 'Rozpoczęcie roku szkolnego 2026/2027' }, { t: 'p', text: 'Uroczystość odbyła się w sali gimnastycznej. Plan lekcji jest w dzienniku elektronicznym.' }] },
    {
      url: 'www.facebook.com/groups/rodzice-zst/posts/2271',
      title: 'Rodzice ZST Kamieniec | Facebook',
      blocks: [
        { t: 'h1', text: 'Rodzice ZST Kamieniec' },
        { t: 'meta', text: 'Grupa prywatna · 640 członków' },
        { t: 'author', name: 'Monika Zawadzka', text: '40 min · Grupa' },
        { t: 'p', text: 'Dzieci rozsyłają to od rana. Ktoś wie, czy to prawda, czy znowu żart jak w zeszłym roku?' },
        { t: 'img', art: 'zrzut-dziennik', file: 'zrzut_dziennik.png' },
        { t: 'comment', author: 'Tomasz G.', when: '30 min', text: 'Mój syn mówi, że w szkole od rana zimno' },
        { t: 'comment', author: 'Ola P.', when: '25 min', text: 'Na stronie szkoły nic nie ma, więc pewnie żart' },
      ],
    },
    {
      url: KOMUNIKAT,
      title: 'Zajęcia w ZST odwołane – Urząd Miasta Kamieniec Nadrzeczny',
      blocks: [
        { t: 'meta', text: 'Komunikat · 17.12.2026, 9:30' },
        { t: 'h1', text: 'Zajęcia w Zespole Szkół Technicznych odwołane 18 grudnia' },
        {
          t: 'p',
          text: 'Z powodu awarii sieci ciepłowniczej przy ul. Szkolnej w piątek 18 grudnia 2026 r. zajęcia w Zespole Szkół Technicznych nie odbędą się. Decyzję podjął dyrektor szkoły w porozumieniu z burmistrzem.',
          anchor: 'strona:kamieniec.gov.pl/komunikaty/zst-zajecia-odwolane:tresc',
        },
        { t: 'p', text: 'W szkole działa świetlica dla uczniów, którzy nie mogą zostać w domu. Zajęcia wracają w poniedziałek 21 grudnia.' },
      ],
    },
    {
      url: 'zst.kamieniec.pl',
      title: 'Zespół Szkół Technicznych w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'h1', text: 'Witamy na stronie szkoły' },
        { t: 'p', text: 'Technikum nr 1 kształci w zawodach: technik informatyk, technik mechatronik, technik logistyk.' },
        {
          t: 'links',
          title: 'Aktualności',
          items: [
            { label: 'Dzień otwarty szkoły dla ósmoklasistów', url: 'zst.kamieniec.pl/aktualnosci/dzien-otwarty', date: '14.10.2026' },
            { label: 'Ślubowanie klas pierwszych', url: 'zst.kamieniec.pl/aktualnosci/slubowanie', date: '30.09.2026' },
            { label: 'Rozpoczęcie roku szkolnego 2026/2027', url: 'zst.kamieniec.pl/aktualnosci/rozpoczecie-roku', date: '1.09.2026' },
          ],
          anchor: 'strona:zst.kamieniec.pl:aktualnosci',
        },
        { t: 'note', text: 'Sekretariat: ul. Szkolna 12, tel. 41 555 20 10.' },
      ],
    },
    {
      url: 'www.cieplo-kamieniec.pl/awarie',
      title: 'Awarie i wyłączenia – Ciepłownia Miejska Kamieniec',
      blocks: [
        { t: 'h1', text: 'Awarie i wyłączenia ciepła' },
        { t: 'meta', text: 'Stan na 17.12.2026, 10:15' },
        {
          t: 'p',
          text: 'AWARIA · ul. Szkolna 8–16 (m.in. Zespół Szkół Technicznych): pęknięcie rury sieci ciepłowniczej od 17.12.2026, 5:40. Przewidywany koniec naprawy: 19.12.2026.',
          anchor: 'strona:cieplo-kamieniec.pl/awarie:szkolna',
        },
        { t: 'p', text: 'PLANOWANE · ul. Polna 2–6: przegląd węzła cieplnego 22.12.2026, 8:00–12:00.' },
        { t: 'note', text: 'Zgłoś brak ogrzewania: tel. 993 (całodobowo).' },
      ],
    },
    {
      url: ZART_2025,
      title: 'Fałszywy komunikat o odwołanych lekcjach – Kamieniec24',
      blocks: [
        { t: 'meta', text: 'Edukacja · 4 grudnia 2025' },
        { t: 'h1', text: 'Uczniowie rozesłali fałszywy komunikat o odwołanych lekcjach' },
        {
          t: 'lead',
          text: 'Zrzut ekranu z „dziennika elektronicznego”, według którego w ZST nie było lekcji, okazał się żartem uczniów.',
          anchor: 'strona:kamieniec24.pl/2025/12/04/falszywy-komunikat-zst:lead',
        },
        { t: 'p', text: 'Dyrekcja przypomina, że ważne komunikaty publikuje na profilu szkoły w serwisie Facebook i w dzienniku.' },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/zst.kamieniec',
      platform: 'Facebook',
      name: 'Zespół Szkół Technicznych w Kamieńcu Nadrzecznym',
      avatar: 'ZST',
      bio: 'Oficjalny profil szkoły. Technikum nr 1 i Branżowa Szkoła I stopnia.',
      facts: ['Szkoła średnia', 'ul. Szkolna 12, Kamieniec Nadrzeczny', 'Na Facebooku od: wrzesień 2014'],
      stats: [{ label: 'obserwujących', value: '2,3 tys.' }],
      about: [{ text: 'Strona utworzona 3 września 2014 r.' }, { text: 'Stroną zarządza sekretariat szkoły.' }],
      posts: [
        {
          text: 'WAŻNE! Z powodu awarii ogrzewania w piątek 18.12 zajęcia w szkole są odwołane. Świetlica działa normalnie. Wracamy w poniedziałek.',
          when: '2 godz.',
          stats: '320 reakcji · 96 udostępnień',
          anchor: 'profil:facebook.com/zst.kamieniec:wpis-zajecia-odwolane',
        },
        { text: 'Gratulujemy Kubie z 3TI drugiego miejsca w wojewódzkim konkursie programistycznym!', when: '5 dni', stats: '210 reakcji' },
      ],
    },
  ],
}
