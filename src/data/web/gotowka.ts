import type { WebContent } from './types'

/** Sprawa „Unia zakazuje gotówki od 2027 roku”: prawdziwa data i przepis, ale to limit, a nie zakaz (rozporządzenie UE 2024/1624, art. 80). */
const EURLEX = 'eur-lex.europa.eu/eli/reg/2024/1624'
const OMOWIENIE = 'prawo-po-ludzku.pl/limit-gotowki-2027'
const POST = 'www.facebook.com/wolnagotowka/posts/2207'

export const gotowka: WebContent = {
  sites: [
    { host: 'eur-lex.europa.eu', name: 'EUR-Lex', tagline: 'Dostęp do prawa Unii Europejskiej', color: '#003399', font: 'sans' },
    { host: 'prawo-po-ludzku.pl', name: 'Prawo po ludzku', tagline: 'Przepisy prostym językiem', color: '#00695c', font: 'serif' },
    { host: 'swiat-w-skrocie.pl', name: 'Świat w skrócie', color: '#455a64', font: 'serif' },
  ],
  results: [
    { url: EURLEX, title: 'Rozporządzenie (UE) 2024/1624 w sprawie zapobiegania praniu pieniędzy – EUR-Lex', snippet: 'Art. 80. Limity płatności gotówkowych na dużą kwotę. Rozporządzenie stosuje się od 10 lipca 2027 r.', keywords: ['gotowk', 'uni', 'zakaz', 'limit', 'rozporzadz', '2027', 'platnosc', 'przepis', 'europ'] },
    { url: OMOWIENIE, title: 'Limit gotówki od lipca 2027: co się zmieni, a co nie', date: '3 lis 2026', snippet: 'Firma nie przyjmie gotówką więcej niż 10 tys. euro. Między osobami prywatnymi bez zmian.', keywords: ['gotowk', 'limit', 'uni', 'zakaz', '2027', '10', 'euro', 'platnosc'], anchor: 'google:prawo-po-ludzku.pl/limit-gotowki-2027' },
    { url: 'swiat-w-skrocie.pl/szwecja-bez-gotowki', title: 'Sklep w Sztokholmie: tu nie zapłacisz gotówką', date: '19 wrz 2026', snippet: 'Właściciel przyjmuje tylko karty i telefon.', keywords: ['gotowk', 'szwecj', 'sklep', 'kart', 'zakaz', 'platnosc'] },
    { url: 'swiat-w-skrocie.pl/polacy-placa-karta', title: 'Coraz rzadziej płacimy gotówką', date: '6 paź 2026', snippet: 'Udział płatności gotówką w Polsce znowu spadł.', keywords: ['gotowk', 'pols', 'platnosc', 'kart', 'spad'] },
  ],
  pages: [
    { url: POST, title: 'Wolna Gotówka – Facebook', blocks: [{ t: 'author', name: 'Wolna Gotówka', url: 'www.facebook.com/wolnagotowka', text: '9 godz. · Publiczny' }, { t: 'p', text: 'UNIA ZAKAZUJE GOTÓWKI OD 2027 ROKU! Wypłać oszczędności, póki możesz, potem wszystko będzie pod kontrolą!' }, { t: 'meta', text: '6,3 tys. reakcji · 11 tys. udostępnień' }] },
    {
      url: EURLEX,
      title: 'Rozporządzenie (UE) 2024/1624 – EUR-Lex',
      blocks: [
        { t: 'h1', text: 'Rozporządzenie (UE) 2024/1624 (wyciąg)' },
        { t: 'p', text: 'Art. 80 ust. 1: osoby handlujące towarami lub świadczące usługi mogą przyjmować płatności gotówką tylko do kwoty 10 000 EUR.', anchor: 'strona:eur-lex.europa.eu/2024/1624:limit' },
        { t: 'p', text: 'Art. 80 ust. 4: limitu nie stosuje się do płatności między osobami fizycznymi, które nie działają zawodowo.', anchor: 'strona:eur-lex.europa.eu/2024/1624:osoby-prywatne' },
        { t: 'p', text: 'Art. 90: rozporządzenie stosuje się od dnia 10 lipca 2027 r.', anchor: 'strona:eur-lex.europa.eu/2024/1624:data' },
      ],
    },
    { url: OMOWIENIE, title: 'Limit gotówki – Prawo po ludzku', blocks: [{ t: 'meta', text: '3 listopada 2026' }, { t: 'h1', text: 'Limit gotówki od lipca 2027: co się zmieni, a co nie' }, { t: 'p', text: 'Gotówka zostaje. Od 10 lipca 2027 roku firma nie przyjmie w gotówce więcej niż 10 tys. euro (ok. 43 tys. zł) za jedną transakcję.', anchor: 'strona:prawo-po-ludzku.pl/limit-gotowki-2027:limit' }, { t: 'p', text: 'Kupujesz auto od sąsiada? Limit was nie dotyczy.' }] },
    { url: 'swiat-w-skrocie.pl/szwecja-bez-gotowki', title: 'Sklep bez gotówki – Świat w skrócie', blocks: [{ t: 'meta', text: '19 września 2026' }, { t: 'h1', text: 'Sklep w Sztokholmie: tu nie zapłacisz gotówką' }, { t: 'p', text: 'Właściciel sklepu sam zdecydował, że przyjmuje tylko karty i telefon. Twierdzi, że tak jest szybciej.', anchor: 'strona:swiat-w-skrocie.pl/szwecja:sklep' }] },
    { url: 'swiat-w-skrocie.pl/polacy-placa-karta', title: 'Coraz rzadziej płacimy gotówką', blocks: [{ t: 'meta', text: '6 października 2026' }, { t: 'h1', text: 'Coraz rzadziej płacimy gotówką' }, { t: 'p', text: 'W sklepach częściej używamy kart i telefonów. Udział gotówki w płatnościach maleje z roku na rok.', anchor: 'strona:swiat-w-skrocie.pl/polacy:spadek' }] },
  ],
  profiles: [
    {
      url: 'www.facebook.com/wolnagotowka',
      platform: 'Facebook',
      name: 'Wolna Gotówka',
      avatar: 'WG',
      bio: 'Chroń swoje oszczędności! Sprzedajemy złote monety i sztabki. Zamów w wiadomości prywatnej.',
      bioAnchor: 'profil:facebook.com/wolnagotowka:zlote-monety',
      facts: ['Strona handlowa'],
      stats: [{ label: 'obserwujących', value: '48 tys.' }],
      about: [{ text: 'Strona utworzona w 2021 r.' }],
      posts: [{ text: 'UNIA ZAKAZUJE GOTÓWKI OD 2027 ROKU!', when: '9 godz.', stats: '11 tys. udostępnień' }],
    },
  ],
}
