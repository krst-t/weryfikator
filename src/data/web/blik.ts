import type { WebContent } from './types'

/** Sprawa „Mamo, to mój nowy numer”: oszust zna imię córki i ma jej zdjęcie z publicznego profilu. */
const PROFIL = 'www.facebook.com/kinga.maj.kamieniec'
const POLICJA = 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/nowy-numer-blik'

export const blik: WebContent = {
  threads: [
    {
      id: 'blik-obcy',
      app: 'WhatsApp',
      name: '+48 100 000 173',
      number: '+48 100 000 173',
      owner: 'telefon pani Teresy',
      info: [{ text: 'Tego numeru nie ma w kontaktach. Konto działa od 2 dni.', anchor: 'whatsapp:100000173:od-dwoch-dni' }],
      messages: [
        { from: 'date', text: 'dzisiaj' },
        { from: 'them', text: 'Hej mamo, tu Kinga. Telefon wpadł mi do wody, to mój nowy numer 😩 zapisz go', when: '10:02', anchor: 'whatsapp:100000173:imie' },
        { from: 'them', text: '', image: { art: 'corka', file: 'kinga_nowy_numer.jpg' }, when: '10:02', anchor: 'whatsapp:100000173:zdjecie' },
        { from: 'me', text: 'Ojej, a co się stało?', when: '10:05' },
        { from: 'them', text: 'Opowiem później. Muszę pilnie zapłacić za naprawę 900 zł, a nie mam dostępu do banku. Wyślesz mi kod BLIK?', when: '10:06' },
      ],
    },
    {
      id: 'blik-corka',
      app: 'SMS',
      name: 'Kinga ❤️',
      number: '+48 100 000 412',
      owner: 'telefon pani Teresy',
      messages: [
        { from: 'date', text: 'dzisiaj' },
        { from: 'me', text: 'Kinga, to Ty pisałaś z nowego numeru?', when: '10:21' },
        { from: 'them', text: 'Nie! Mam normalnie swój telefon, nic nie pisałam. Nie wysyłaj nikomu żadnego kodu!', when: '10:23', anchor: 'sms:kinga:nic-nie-pisalam' },
      ],
    },
  ],
  results: [
    { url: POLICJA, title: 'Uwaga na wiadomość „mamo, to mój nowy numer” – KPP w Kamieńcu', date: '9 gru 2026', snippet: 'Oszuści podają się za dziecko, które zgubiło telefon, i proszą o kod BLIK.', keywords: ['mamo', 'nowy', 'numer', 'blik', 'kod', 'polic', 'oszust', 'telefon', 'corka', 'woda', 'wpadl'], anchor: 'google:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/nowy-numer-blik' },
  ],
  pages: [
    {
      url: POLICJA,
      title: 'Uwaga na oszustwo „na nowy numer” – KPP',
      blocks: [
        { t: 'meta', text: 'Komunikat · 9.12.2026' },
        { t: 'h1', text: 'Uwaga na wiadomość „mamo, to mój nowy numer”' },
        { t: 'p', text: 'W powiecie zgłoszono 12 takich przypadków. Treść jest zawsze podobna: telefon wpadł do wody, to mój nowy numer, wyślij kod BLIK.', anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/nowy-numer-blik:tresc' },
        { t: 'p', text: 'Zadzwoń do dziecka pod stary numer, zanim cokolwiek wyślesz.' },
      ],
    },
  ],
  records: [
    {
      registry: 'numery',
      keys: ['100000173'],
      title: '100 000 173',
      sub: '37 opinii · ocena: negatywna',
      blocks: [
        { t: 'p', text: '37 osób zgłosiło ten numer w ciągu 2 dni. Najczęstszy opis: „podaje się za córkę albo syna, prosi o BLIK”.', anchor: 'numery:100000173:zgloszenia' },
        { t: 'comment', author: 'Gość', when: 'wczoraj', text: 'Napisał „hej mamo”, a ja nie mam dzieci' },
      ],
    },
  ],
  profiles: [
    {
      url: PROFIL,
      platform: 'Facebook',
      name: 'Kinga Maj',
      avatar: 'K',
      facts: ['Mieszka w: Wrocław', 'Pochodzi z: Kamieniec Nadrzeczny', 'Mama: Teresa Maj'],
      stats: [{ label: 'znajomych', value: '640' }],
      about: [{ text: 'Profil i zdjęcia są publiczne: widzi je każdy.' }],
      posts: [{ text: 'Nowe zdjęcie profilowe ☀️', when: 'sierpień 2026', stats: '88 reakcji' }],
    },
  ],
  lens: { corka: [{ url: PROFIL, site: 'Facebook', title: 'Kinga Maj – zdjęcie profilowe', date: 'sie 2026' }] },
}
