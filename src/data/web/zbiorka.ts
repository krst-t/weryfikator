import type { WebContent } from './types'

/** Sprawa „Zbiórka na operację chłopca”: oszust użył zdjęcia z prawdziwej zbiórki innej rodziny. Osoby i rysunek są zmyślone. */

const POST = 'www.facebook.com/marta.kowalczyk.9921/posts/301'
const ANTOS = 'pomagamy-razem.pl/zbiorka/antos-2024'
const MAMA = 'www.facebook.com/joanna.lewandowska.mama.antosia'
const SZPITAL = 'www.szpital-dzieciecy-borowiec.pl/komunikat-zbiorki'

export const zbiorka: WebContent = {
  sites: [
    { host: 'pomagamy-razem.pl', name: 'Pomagamy Razem', tagline: 'Zbiórki na leczenie i rehabilitację', color: '#00897b', font: 'sans' },
    { host: 'www.szpital-dzieciecy-borowiec.pl', name: 'Wojewódzki Szpital Dziecięcy w Borowcu', color: '#0277bd', font: 'sans' },
    { host: 'zbiorki.gov.pl', name: 'Zbiórki publiczne – zbiorki.gov.pl', tagline: 'Serwis Rzeczypospolitej Polskiej', color: '#c62828', font: 'sans' },
  ],
  results: [
    {
      url: SZPITAL,
      title: 'Komunikat w sprawie zbiórek na operacje – Wojewódzki Szpital Dziecięcy w Borowcu',
      date: '2 dni temu',
      snippet: 'Szpital nie wykonuje operacji kardiochirurgicznych dzieci. Zbiórki powołujące się na nasz szpital nie są z nami uzgodnione.',
      keywords: ['szpital', 'borowc', 'dzieci', 'operac', 'zbiork', 'kardiochirurg', 'serc', 'komunikat'],
      anchor: 'google:szpital-dzieciecy-borowiec.pl/komunikat-zbiorki',
    },
    {
      url: ANTOS,
      title: 'Pomóż Antosiowi wrócić do zdrowia – Pomagamy Razem',
      date: 'mar 2024',
      snippet: 'Zbiórka zakończona. Zebrano 100% kwoty. Dziękujemy wszystkim darczyńcom!',
      keywords: ['antos', 'zbiork', 'operac', 'chlopc', 'pomoz', 'dziec', 'serc'],
    },
    {
      url: 'zbiorki.gov.pl',
      title: 'Zbiórki publiczne – zbiorki.gov.pl',
      snippet: 'Wykaz zgłoszonych zbiórek publicznych: gotówki i darów w miejscach publicznych.',
      keywords: ['zbiork', 'publiczn', 'wykaz', 'zglosz', 'gov'],
    },
  ],
  pages: [
    { url: 'zbiorki.gov.pl/zbiorka/2026-1182', title: 'Zbiórka 2026/1182', blocks: [{ t: 'meta', text: '10.12.2026' }, { t: 'h1', text: 'Kwesta na rzecz schroniska dla zwierząt' }, { t: 'p', text: 'Miejsce: rynek w Kamieńcu Nadrzecznym. Sposób: puszki kwestarskie.' }] },
    { url: 'zbiorki.gov.pl/zbiorka/2026-1167', title: 'Zbiórka 2026/1167', blocks: [{ t: 'meta', text: '02.12.2026' }, { t: 'h1', text: 'Zbiórka darów dla Domu Samotnej Matki' }, { t: 'p', text: 'Miejsce: sklepy w powiecie kamienieckim. Sposób: kosze na dary.' }] },
    { url: 'zbiorki.gov.pl/zbiorka/2026-1093', title: 'Zbiórka 2026/1093', blocks: [{ t: 'meta', text: '28.10.2026' }, { t: 'h1', text: 'Kwesta na odnowienie pomnika' }, { t: 'p', text: 'Miejsce: cmentarz parafialny. Sposób: puszki kwestarskie.' }] },
    {
      url: POST,
      title: 'Marta Kowalczyk – Facebook',
      blocks: [
        { t: 'author', name: 'Marta Kowalczyk', url: 'www.facebook.com/marta.kowalczyk.9921', text: '6 godz. · Publiczny' },
        {
          t: 'p',
          text: 'Mój synek Kubuś ma 6 lat i chore serduszko 💔 Operacja w Wojewódzkim Szpitalu Dziecięcym w Borowcu kosztuje 200 tys. zł i musimy ją opłacić DO PIĄTKU. Każda złotówka się liczy! Konto: 11 2222 3333 4444 5555 6666 7777',
        },
        { t: 'img', art: 'zbiorka', file: 'kubus_zbiorka.jpg' },
        { t: 'img', art: 'dokument-medyczny', file: 'wypis_kubus.jpg', caption: 'Wypis ze szpitala', anchor: 'strona:facebook.com/marta.kowalczyk.9921/posts/301:dokument' },
        { t: 'meta', text: '3,1 tys. reakcji · 7,4 tys. udostępnień' },
        {
          t: 'comment',
          author: 'Renata P.',
          when: '4 godz.',
          text: 'Wpłaciłam 50 zł. W banku odbiorca pokazał się jako osoba prywatna, nie fundacja',
          anchor: 'strona:facebook.com/marta.kowalczyk.9921/posts/301:konto-prywatne',
        },
      ],
    },
    {
      url: ANTOS,
      title: 'Pomóż Antosiowi – Pomagamy Razem',
      blocks: [
        { t: 'meta', text: 'Zbiórka z 4 marca 2024 r. · zakończona' },
        { t: 'h1', text: 'Pomóż Antosiowi wrócić do zdrowia' },
        { t: 'img', art: 'zbiorka', file: 'antos_2024.jpg', caption: 'Antoś przed operacją' },
        { t: 'p', text: 'Antoś przeszedł operację serca w marcu 2024 r. Zbiórka zakończona, zebrano 100% kwoty. Dziękujemy!' },
        { t: 'author', name: 'Joanna Lewandowska, mama Antosia', url: MAMA, text: 'organizatorka zbiórki' },
      ],
    },
    {
      url: SZPITAL,
      title: 'Komunikat – Wojewódzki Szpital Dziecięcy w Borowcu',
      blocks: [
        { t: 'meta', text: 'Komunikat · 15.12.2026' },
        { t: 'h1', text: 'Komunikat w sprawie zbiórek na operacje' },
        {
          t: 'p',
          text: 'Nasz szpital nie wykonuje operacji kardiochirurgicznych dzieci. Leczenie w szpitalu jest bezpłatne w ramach NFZ, nie pobieramy opłat za operacje.',
          anchor: 'strona:szpital-dzieciecy-borowiec.pl/komunikat-zbiorki:tresc',
        },
        { t: 'p', text: 'Zbiórki powołujące się na nasz szpital nie są z nami uzgodnione. Prosimy zgłaszać je na policję.' },
      ],
    },
    {
      url: 'zbiorki.gov.pl',
      title: 'Zbiórki publiczne – zbiorki.gov.pl',
      blocks: [
        { t: 'h1', text: 'Wykaz zbiórek publicznych' },
        { t: 'p', text: 'W wykazie są zbiórki gotówki i darów w miejscach publicznych (np. puszki na ulicy). Zbiórek prowadzonych przelewami na konto nie trzeba tu zgłaszać.' },
        {
          t: 'links',
          title: 'Ostatnio zgłoszone zbiórki – powiat kamieniecki',
          items: [
            { label: 'Kwesta na rzecz schroniska dla zwierząt, rynek w Kamieńcu', url: 'zbiorki.gov.pl/zbiorka/2026-1182', date: '10.12.2026' },
            { label: 'Zbiórka darów dla Domu Samotnej Matki', url: 'zbiorki.gov.pl/zbiorka/2026-1167', date: '02.12.2026' },
            { label: 'Kwesta na odnowienie pomnika na cmentarzu parafialnym', url: 'zbiorki.gov.pl/zbiorka/2026-1093', date: '28.10.2026' },
          ],
          anchor: 'strona:zbiorki.gov.pl:wykaz',
        },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/marta.kowalczyk.9921',
      platform: 'Facebook',
      name: 'Marta Kowalczyk',
      facts: ['Dołączyła: listopad 2026'],
      stats: [{ label: 'znajomych', value: '41' }],
      about: [{ text: 'Profil utworzono 28 listopada 2026 r.' }, { text: 'Brak zdjęcia profilowego.' }],
      posts: [{ text: 'Mój synek Kubuś ma 6 lat i chore serduszko 💔…', when: '6 godz.', stats: '7,4 tys. udostępnień' }],
    },
    {
      url: MAMA,
      platform: 'Facebook',
      name: 'Joanna Lewandowska',
      avatar: 'J',
      facts: ['Mieszka w: Borowiec', 'Dołączyła: 2013'],
      stats: [{ label: 'znajomych', value: '506' }],
      about: [{ text: 'Profil utworzono w 2013 r.' }],
      posts: [
        {
          text: 'Ktoś znowu kradnie zdjęcia Antosia i zbiera „na jego operację” pod innym imieniem! Antoś jest po operacji od 2024 roku i jest zdrowy. Nie wpłacajcie, zgłaszajcie te posty 🙏',
          when: '12 listopada',
          stats: '1,8 tys. udostępnień',
          anchor: 'profil:facebook.com/joanna.lewandowska.mama.antosia:kradziez-zdjec',
        },
      ],
    },
  ],
  tineye: {
    zbiorka: [
      {
        url: ANTOS,
        site: 'pomagamy-razem.pl',
        title: 'Pomóż Antosiowi wrócić do zdrowia – Pomagamy Razem',
        firstSeen: '04.03.2024',
        size: '1600 × 1000',
        anchor: 'tineye:pomagamy-razem.pl/zbiorka/antos-2024',
      },
      { url: POST, site: 'facebook.com', title: 'Marta Kowalczyk – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
  lens: {
    zbiorka: [
      { url: ANTOS, site: 'Pomagamy Razem', title: 'Pomóż Antosiowi wrócić do zdrowia', date: '4 mar 2024', anchor: 'lens:pomagamy-razem.pl/zbiorka/antos-2024' },
      { url: POST, site: 'Facebook', title: 'Marta Kowalczyk – Facebook', date: '6 godz. temu' },
    ],
  },
}
