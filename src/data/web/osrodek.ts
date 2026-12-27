import type { WebContent } from './types'

/** Sprawa „Przestępczość wzrosła o 300% po otwarciu ośrodka”: z 1 kradzieży roweru zrobiły się 4, w tym 3 przed otwarciem. */
const POST = 'www.facebook.com/bezpieczny.kamieniec/posts/1520'
const RAPORT = 'kamieniec-nadrzeczny.policja.gov.pl/statystyki/zawierzbie-2026'

export const osrodek: WebContent = {
  // (4 − 1) ÷ 1 × 100
  calc: [{ value: 300, tolerance: 0, anchor: 'kalkulator:300-procent' }],
  results: [
    { url: RAPORT, title: 'Dzielnica Zawierzbie: dane o przestępstwach 2025–2026 – KPP', snippet: 'Kradzieże, włamania, uszkodzenia mienia. Daty zgłoszeń.', keywords: ['przestepcz', 'zawierzbi', 'dzielnic', 'kradziez', 'polic', 'statyst', 'dane', 'kamien', 'osrod', 'rower'] },
    { url: 'www.kamieniec.gov.pl/osrodek-zawierzbie', title: 'Ośrodek dla cudzoziemców na Zawierzbiu otwarty 1 września – Urząd Miasta', date: '1 wrz 2026', snippet: 'W ośrodku mieszka 46 osób, głównie rodziny z dziećmi.', keywords: ['osrod', 'cudzoziemc', 'zawierzbi', 'otwar', 'kamien', 'urzad'] },
    { url: 'swiat-w-skrocie.pl/bojka-borowiec', title: 'Bójka przed ośrodkiem w Borowcu', date: '3 lut 2025', snippet: 'Dwie osoby trafiły do szpitala.', keywords: ['osrod', 'bojk', 'cudzoziemc', 'borowiec', 'przestepcz'] },
    { url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/rowery-zatrzymany', title: 'Zatrzymany za kradzież dwóch rowerów – KPP', date: '24 lis 2026', snippet: '34-letni mieszkaniec Kamieńca usłyszał zarzuty.', keywords: ['kradziez', 'rower', 'zatrzyman', 'polic', 'kamien', 'zawierzbi', 'przestepcz'] },
  ],
  pages: [
    {
      url: POST,
      title: 'Bezpieczny Kamieniec – Facebook',
      blocks: [
        { t: 'author', name: 'Bezpieczny Kamieniec', text: '8 godz. · Publiczny' },
        { t: 'p', text: 'Przestępczość na Zawierzbiu wzrosła o 300% po otwarciu ośrodka dla cudzoziemców! Oficjalne dane policji. Kto za to odpowie?' },
        { t: 'meta', text: '3,8 tys. reakcji · 5,1 tys. udostępnień' },
        { t: 'comment', author: 'Bezpieczny Kamieniec', when: '7 godz.', text: 'Policzcie: było 1, jest 4. (4 − 1) ÷ 1 × 100 = 300%. Matematyka nie kłamie!' },
      ],
    },
    {
      url: RAPORT,
      title: 'Zawierzbie 2026 – KPP',
      blocks: [
        { t: 'h1', text: 'Dzielnica Zawierzbie: zgłoszone przestępstwa' },
        { t: 'table', columns: ['Rodzaj', '2025', '2026'], rows: [['Kradzieże rowerów', '1', '4'], ['Włamania', '9', '6'], ['Uszkodzenia mienia', '21', '14'], ['Razem wszystkie przestępstwa', '58', '43']], anchors: { 0: 'strona:policja/zawierzbie:rowery', 3: 'strona:policja/zawierzbie:razem' } },
        { t: 'p', text: 'Kradzieże rowerów w 2026 roku zgłoszono: 12 marca, 30 kwietnia, 8 czerwca i 19 października.', anchor: 'strona:policja/zawierzbie:daty' },
      ],
    },
    { url: 'www.kamieniec.gov.pl/osrodek-zawierzbie', title: 'Ośrodek na Zawierzbiu – Urząd Miasta', blocks: [{ t: 'meta', text: '1.09.2026' }, { t: 'h1', text: 'Ośrodek dla cudzoziemców na Zawierzbiu otwarty' }, { t: 'p', text: 'Ośrodek działa od 1 września 2026 roku. Mieszka w nim 46 osób, głównie rodziny z dziećmi.' }] },
    { url: 'swiat-w-skrocie.pl/bojka-borowiec', title: 'Bójka w Borowcu – Świat w skrócie', blocks: [{ t: 'meta', text: '3 lutego 2025' }, { t: 'h1', text: 'Bójka przed ośrodkiem w Borowcu' }, { t: 'p', text: 'Po bójce przed ośrodkiem w Borowcu dwie osoby trafiły do szpitala. Policja ustala przebieg.', anchor: 'strona:swiat-w-skrocie.pl/bojka-borowiec:lead' }] },
    { url: 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/rowery-zatrzymany', title: 'Zatrzymany za kradzież rowerów – KPP', blocks: [{ t: 'meta', text: '24.11.2026' }, { t: 'h1', text: 'Zatrzymany za kradzież dwóch rowerów' }, { t: 'p', text: 'Zarzuty kradzieży dwóch rowerów na Zawierzbiu usłyszał 34-letni mieszkaniec Kamieńca.', anchor: 'strona:policja/rowery-zatrzymany:sprawca' }] },
  ],
}
