import type { WebBlock, WebContent } from './types'

/** Sprawa „Brzydki sklep, uczciwy sprzedawca”: strona jak z 2008 roku, a firma działa i wysyła. */
const SKLEP = 'szprycha-rowery.pl'
const STRONA = (rok: string): WebBlock[] => [
  { t: 'h1', text: '!!! WITAMY NA STRONIE SKLEPU SZPRYCHA !!!' },
  { t: 'p', text: `Czesci do rowerow, opony, dentki, łancuchy. Zapraszamy do zakópów. Aktualizacja: ${rok}` },
]

export const szprycha: WebContent = {
  sites: [{ host: SKLEP, name: 'SZPRYCHA części rowerowe', color: '#e65100', font: 'sans', footer: [{ label: 'Kontakt', url: `${SKLEP}/kontakt` }] }],
  results: [{ url: SKLEP, title: 'SZPRYCHA czesci rowerowe opony dentki', snippet: '!!! WITAMY NA STRONIE SKLEPU SZPRYCHA !!! Opony, łancuchy, przerzutki.', keywords: ['szprych', 'rower', 'czesc', 'sklep', 'opon'] }],
  pages: [
    { url: SKLEP, title: 'SZPRYCHA', blocks: [{ t: 'h1', text: '!!! WITAMY NA STRONIE SKLEPU SZPRYCHA !!!' }, { t: 'p', text: 'Czesci do rowerow, opony, dentki, łancuchy. Zapraszamy do zakópów. Aktualizacja: 2026', anchor: 'strona:szprycha-rowery.pl:wyglad' }, { t: 'p', text: 'Opona 28 cali: 49 zł · Łańcuch 8-rzędowy: 39 zł · Dętka: 15 zł' }] },
    { url: `${SKLEP}/kontakt`, title: 'Kontakt – SZPRYCHA', blocks: [{ t: 'h1', text: 'Kontakt' }, { t: 'p', text: 'Szprycha, Henryk Osiecki, ul. Długa 31, Kamieniec Nadrzeczny. NIP 662 000 75 19. Czynne pon.–pt. 9–17.' }] },
  ],
  archive: [
    { url: SKLEP, anchor: 'wayback:szprycha-rowery.pl:kopie', snapshots: ['2011-04-08 10:10', '2013-09-19 08:02', '2016-02-27 15:44', '2019-07-03 12:31', '2022-10-15 09:20', '2025-05-29 18:06'].map((at) => ({ at, title: 'SZPRYCHA', blocks: STRONA(at.slice(0, 4)) })) },
  ],
  whois: [{ domain: SKLEP, registrar: 'Domeny Regionalne sp. z o.o.', created: '02.04.2011', updated: '28.03.2026', expires: '02.04.2027', registrant: 'Henryk Osiecki Szprycha', nameservers: ['ns1.regionhost.pl', 'ns2.regionhost.pl'] }],
  records: [
    { registry: 'ceidg', keys: ['szprych', 'henryk', 'osiecki', '6620007519', 'rower', 'czesci'], title: 'Henryk Osiecki „Szprycha”', sub: 'NIP 662 000 75 19 · status: aktywny', blocks: [{ t: 'p', text: 'Rozpoczęcie działalności: 02.03.2009. Adres: ul. Długa 31, Kamieniec Nadrzeczny. Handel częściami rowerowymi.', anchor: 'ceidg:szprycha' }] },
    {
      registry: 'trustpilot',
      keys: ['szprych', 'rower', 'pl', 'czesci'],
      title: 'Szprycha – części rowerowe',
      sub: 'szprycha-rowery.pl · 96 opinii od 2015 roku',
      blocks: [
        { t: 'rating', score: 3.6, text: '96 opinii · W porządku' },
        { t: 'review', author: 'Darek M.', info: '9 opinii', stars: 2, when: '14 września 2026', text: 'Przyszła zła opona.', reply: 'Przepraszamy, wysłaliśmy właściwą i oddaliśmy koszt odesłania. Henryk Osiecki', anchor: 'trustpilot:szprycha:odpowiedzi' },
        { t: 'review', author: 'Ola', info: '3 opinie', stars: 5, when: '2 czerwca 2025', text: 'Strona koszmarna, ale łańcuch przyszedł po dwóch dniach.' },
        { t: 'review', author: 'Zenon K.', info: '5 opinii', stars: 1, when: '20 marca 2026', text: 'Czekam trzeci tydzień na przerzutkę!!!', reply: 'Przepraszamy, od 2 do 25 marca się przeprowadzamy, informacja jest w sklepie. Wysłaliśmy 26 marca.', anchor: 'trustpilot:szprycha:marzec' },
      ],
    },
  ],
  places: [{ id: 'szprycha', name: 'Szprycha – części rowerowe', kind: 'Sklep rowerowy', address: 'ul. Długa 31, Kamieniec Nadrzeczny', x: 34, y: 60, keywords: ['szprych', 'rower', 'sklep', 'dlug', 'czesc'], street: { art: 'sklep-rowery', date: 'sierpień 2025', anchor: 'streetview:szprycha:szyld' } }],
}
