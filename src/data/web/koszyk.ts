import type { WebContent } from './types'

/** Sprawa „Sieć sklepów rozdaje bony”: fałszywy profil podszywa się pod sieć sklepów i wyłudza dane kart. */

const POST = 'www.facebook.com/koszyk.polska.bony/posts/101'
const PRAWDZIWY = 'www.facebook.com/koszykpolska'
const ZWYCIEZCA = 'koszyk-nagrody.online/odbierz'

export const koszyk: WebContent = {
  sites: [{ host: 'koszyk-nagrody.online', name: 'Koszyk Polska – odbiór nagrody', color: '#e65100', font: 'sans' }],
  results: [
    {
      url: PRAWDZIWY,
      title: 'Koszyk Polska | Facebook',
      snippet: 'Oficjalny profil sieci sklepów Koszyk Polska. Promocje, gazetki, nowe sklepy.',
      keywords: ['koszyk', 'polsk', 'sklep', 'siec', 'bon', 'konkurs', 'oficjal'],
    },
    {
      url: POST,
      title: 'Koszyk Polska ✔ – „ROZDAJEMY 50 BONÓW PO 1000 ZŁ!!” | Facebook',
      date: '1 dzień temu',
      snippet: 'Z okazji urodzin sieci rozdajemy 50 bonów po 1000 zł! Udostępnij i napisz „CHCE”. 14 tys. udostępnień',
      keywords: ['koszyk', 'polsk', 'bon', '1000', 'konkurs', 'rozdaj', 'udostepn', 'sklep'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Koszyk Polska ✔ – Facebook',
      blocks: [
        { t: 'author', name: 'Koszyk Polska ✔', url: 'www.facebook.com/koszyk.polska.bony', text: '1 dzień · Publiczny' },
        {
          t: 'p',
          text: 'Z okazji urodzin naszej sieci ROZDAJEMY 50 bonów po 1000 zł!!! Aby wziąść udział udostępnij ten post i napisz w komentarzu „CHCE”. Zwyciescy otrzymają wiadomość prywatną 🎁',
          anchor: 'strona:facebook.com/koszyk.polska.bony/posts/101:tresc',
        },
        { t: 'img', art: 'koszyk-konkurs', file: 'koszyk_konkurs.jpg' },
        { t: 'meta', text: '9,8 tys. reakcji · 6,1 tys. komentarzy · 14 tys. udostępnień', anchor: 'strona:facebook.com/koszyk.polska.bony/posts/101:udostepnienia' },
        { t: 'comment', author: 'Koszyk Polska ✔', when: '20 godz.', text: 'Gratulacje Pani Danucie! Prosimy odebrać nagrodę tutaj: koszyk-nagrody.online/odbierz 🎉' },
        { t: 'comment', author: 'Danuta M.', when: '18 godz.', text: 'Dziękuję!!! A po co numer karty?' },
      ],
    },
    {
      url: ZWYCIEZCA,
      title: 'Odbierz nagrodę – Koszyk Polska',
      blocks: [
        { t: 'h1', text: 'Gratulacje! Wygrałeś bon o wartości 1000 zł' },
        {
          t: 'form',
          title: 'Potwierdź dane, na które wyślemy bon',
          fields: ['Imię i nazwisko', 'Numer karty płatniczej', 'Data ważności', 'Kod CVV'],
          button: 'Odbierz bon',
          thanks: 'Dziękujemy! Bon zostanie wysłany w ciągu 24 godzin.',
          anchor: 'strona:koszyk-nagrody.online/odbierz:formularz',
        },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/koszyk.polska.bony',
      platform: 'Facebook',
      name: 'Koszyk Polska ✔',
      avatar: 'KP',
      bio: 'Oficjalny profil sieci sklepów 🛒',
      facts: ['Sklep spożywczy', 'Na Facebooku od: grudzień 2026'],
      stats: [{ label: 'obserwujących', value: '3,2 tys.' }],
      about: [
        { text: 'Strona utworzona 13 grudnia 2026 r.', anchor: 'profil:facebook.com/koszyk.polska.bony:utworzono' },
        { text: 'Nazwa strony zmieniona 2 razy, ostatnio 15 grudnia 2026 r. Poprzednie nazwy: „Tanie Okazje 24”, „Super Promki”.' },
      ],
      posts: [{ text: 'ROZDAJEMY 50 BONÓW PO 1000 ZŁ!!!', when: '1 dzień', stats: '14 tys. udostępnień' }],
    },
    {
      url: PRAWDZIWY,
      platform: 'Facebook',
      name: 'Koszyk Polska',
      avatar: 'KP',
      bio: 'Oficjalny profil sieci sklepów Koszyk Polska. 340 sklepów w całym kraju.',
      facts: ['Sieć sklepów spożywczych', 'koszykpolska.pl', 'Na Facebooku od: marzec 2012'],
      stats: [{ label: 'obserwujących', value: '412 tys.' }],
      about: [{ text: 'Strona utworzona w marcu 2012 r.' }, { text: 'Nazwa strony nie zmieniała się od założenia.' }],
      posts: [
        {
          text: '⚠️ UWAGA! Profil „Koszyk Polska ✔” z konkursem na bony po 1000 zł to oszustwo. Nie prowadzimy takiego konkursu i nigdy nie prosimy o dane karty.',
          when: '5 godz.',
          stats: '3,4 tys. reakcji · 2,9 tys. udostępnień',
          anchor: 'profil:facebook.com/koszykpolska:ostrzezenie',
        },
        { text: 'Nowa gazetka: świąteczne promocje od czwartku!', when: '2 dni', stats: '1,1 tys. reakcji' },
      ],
    },
  ],
}
