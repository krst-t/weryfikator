import type { WebContent } from './types'

/** Sprawa „Woda nie do picia w trzech dzielnicach”: prawdziwe skażenie, w które ludzie nie wierzą. */
const POST = 'www.facebook.com/groups/kamieniec/posts/woda-coli'
const WOLNY = 'www.facebook.com/grzegorz.wolny.kamieniec'

export const woda: WebContent = {
  sites: [
    { host: 'psse-kamieniec.gov.pl', name: 'Powiatowa Stacja Sanitarno-Epidemiologiczna w Kamieńcu Nadrzecznym', tagline: 'Sanepid', color: '#1565c0', font: 'sans' },
    { host: 'www.wodociagi-kamieniec.pl', name: 'Wodociągi Kamieniec', color: '#0288d1', font: 'sans', nav: [{ label: 'Komunikaty', url: 'www.wodociagi-kamieniec.pl/komunikaty' }] },
  ],
  results: [
    { url: 'psse-kamieniec.gov.pl/woda/2026-12-16', title: 'Woda niezdatna do picia: Zawierzbie, Hutnicza, Osiedle Słoneczne – Sanepid', date: 'wczoraj', snippet: 'W trzech dzielnicach wykryto bakterie coli. Wodę trzeba przegotować.', keywords: ['wod', 'coli', 'bakteri', 'sanepid', 'dzielnic', 'pici', 'kran', 'kamien', 'niezdatn'], anchor: 'google:psse-kamieniec.gov.pl/woda/2026-12-16' },
    { url: 'www.wodociagi-kamieniec.pl/komunikaty', title: 'Beczkowozy: gdzie stoją – Wodociągi Kamieniec', date: 'dzisiaj', snippet: 'Lista punktów z wodą pitną dla mieszkańców trzech dzielnic.', keywords: ['wod', 'beczkow', 'wodociag', 'kran', 'kamien', 'dzielnic', 'coli', 'pici'] },
    { url: 'www.wodociagi-kamieniec.pl/archiwum/2024-03', title: 'Woda w całym mieście zdatna do picia – Wodociągi Kamieniec', date: '11 mar 2024', snippet: 'Badania potwierdziły dobrą jakość wody we wszystkich dzielnicach.', keywords: ['wod', 'zdatn', 'pici', 'kran', 'wodociag', 'kamien', 'badani'] },
    { url: 'sp2.kamieniec.edu.pl/stolowka', title: 'Stołówka nieczynna do odwołania – SP nr 2', date: 'dzisiaj', snippet: 'Dziś i jutro stołówka szkolna nie wydaje obiadów.', keywords: ['szkol', 'stolowk', 'obiad', 'sp2', 'kamien', 'wod', 'nieczynn'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Kamieniec – grupa mieszkańców | Facebook',
      blocks: [
        { t: 'h1', text: 'Kamieniec – grupa mieszkańców' },
        { t: 'author', name: 'Dorota Pilch', text: '5 godz. · Grupa' },
        { t: 'p', text: 'Nie pijcie wody z kranu na Zawierzbiu, Hutniczej i Słonecznym! Są bakterie coli!' },
        { t: 'comment', author: 'Mirek', when: '4 godz.', text: 'Panika. Piję od rana i nic mi nie jest', anchor: 'strona:facebook.com/groups/kamieniec/posts/woda-coli:nic-mi-nie-jest' },
        { t: 'comment', author: 'Grzegorz Wolny', url: WOLNY, when: '4 godz.', text: 'Mówiłem, że nas trują!!! Media milczą!!!' },
      ],
    },
    {
      url: 'psse-kamieniec.gov.pl/woda/2026-12-16',
      title: 'Komunikat o wodzie – Sanepid Kamieniec',
      blocks: [
        { t: 'meta', text: 'Komunikat · 16.12.2026, 17:30' },
        { t: 'h1', text: 'Woda niezdatna do picia w trzech dzielnicach' },
        { t: 'p', text: 'Zawierzbie, Hutnicza i Osiedle Słoneczne: w wodzie z sieci wykryto bakterie grupy coli. Do odwołania pij wodę butelkowaną albo przegotowaną przez 2 minuty.', anchor: 'strona:psse-kamieniec.gov.pl/woda:dzielnice' },
      ],
    },
    { url: 'www.wodociagi-kamieniec.pl/komunikaty', title: 'Komunikaty – Wodociągi Kamieniec', blocks: [{ t: 'h1', text: 'Beczkowozy z wodą pitną' }, { t: 'p', text: 'Od 17.12, godz. 7:00: ul. Hutnicza 5, pętla autobusowa Zawierzbie, parking przy ul. Słonecznej 12. Płuczemy sieć, potrwa to około 3 dni.', anchor: 'strona:wodociagi-kamieniec.pl/komunikaty:beczkowozy' }] },
    { url: 'www.wodociagi-kamieniec.pl/archiwum/2024-03', title: 'Komunikat z marca 2024 – Wodociągi', blocks: [{ t: 'meta', text: 'Archiwum · 11.03.2024' }, { t: 'h1', text: 'Woda w całym mieście zdatna do picia' }, { t: 'p', text: 'Badania potwierdziły dobrą jakość wody we wszystkich dzielnicach.', anchor: 'strona:wodociagi-kamieniec.pl/2024-03:zdatna' }] },
    { url: 'sp2.kamieniec.edu.pl/stolowka', title: 'Stołówka – SP nr 2', blocks: [{ t: 'h1', text: 'Stołówka nieczynna do odwołania' }, { t: 'p', text: 'Dziś i jutro stołówka szkolna przy ul. Polnej nie wydaje obiadów. Prosimy zapakować dzieciom kanapki.', anchor: 'strona:sp2.kamieniec.edu.pl/stolowka:nieczynna' }] },
  ],
  profiles: [
    {
      url: WOLNY,
      platform: 'Facebook',
      name: 'Grzegorz Wolny',
      bio: 'Mówię, jak jest. Nie dam się uciszyć!',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączył: listopad 2026'],
      stats: [{ label: 'znajomych', value: '23' }, { label: 'obserwujących', value: '312' }],
      about: [{ text: 'Profil utworzono 21 listopada 2026 r.' }],
      posts: [
        { text: 'Woda z kranu to trucizna!!! Media milczą!!!', when: '4 godz.', stats: '210 reakcji', anchor: 'profil:facebook.com/grzegorz.wolny.kamieniec:woda' },
        { text: 'Od jutra zakaz wjazdu do centrum dla aut starszych niż 10 lat!!! (Urząd: to nieprawda)', when: '3 dni' },
      ],
    },
  ],
  datasets: [
    {
      id: 'jakosc-wody',
      title: 'Jakość wody w sieci – Kamieniec Nadrzeczny',
      publisher: 'Powiatowa Stacja Sanitarno-Epidemiologiczna',
      updated: '16.12.2026',
      description: 'Wyniki badań wody z kranu: bakterie grupy coli w 100 ml.',
      keywords: ['wod', 'jakosc', 'coli', 'bakteri', 'badani', 'sanepid', 'kamien', 'kran', 'dzielnic', 'pici'],
      columns: ['Data i miejsce', 'Wynik (coli/100 ml)', 'Norma'],
      rows: [['12.11.2026, Hutnicza', '0', '0'], ['16.12.2026, Hutnicza', '14', '0'], ['16.12.2026, Zawierzbie', '9', '0'], ['16.12.2026, Rynek', '0', '0']],
      anchors: { 1: 'dane:jakosc-wody:hutnicza', 2: 'dane:jakosc-wody:hutnicza' },
    },
  ],
}
