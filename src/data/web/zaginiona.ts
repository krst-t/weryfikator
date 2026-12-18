import type { WebContent } from './types'

/** Sprawa „Zaginęła piętnastolatka”: stary apel krąży, choć dziewczyna odnalazła się w 2023 roku. Osoba i rysunek są zmyślone. */

const POST = 'www.facebook.com/anna.pomocna/posts/77120'
const APEL_2023 = 'kamieniec-nadrzeczny.policja.gov.pl/zaginieni/2023-03-zuzanna-malec'
const ODNALEZIONA = 'kamieniec-nadrzeczny.policja.gov.pl/komunikaty/2023-03-odnaleziona'
const MAMA = 'www.facebook.com/ewa.malec.kamieniec'

export const zaginiona: WebContent = {
  results: [
    {
      url: ODNALEZIONA,
      title: 'Zaginiona 15-latka odnaleziona – KPP w Kamieńcu Nadrzecznym',
      date: '16 mar 2023',
      snippet: 'Poszukiwana od 11 marca 15-letnia Zuzanna Malec odnalazła się cała i zdrowa. Dziękujemy za pomoc.',
      keywords: ['zaginion', 'zuzann', 'zuzi', 'malec', 'odnalez', 'polic', '15', 'latk', 'nastolat', 'dziewczyn', 'kamien'],
      anchor: 'google:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/2023-03-odnaleziona',
    },
    {
      url: APEL_2023,
      title: 'Policja poszukuje 15-letniej Zuzanny Malec – KPP w Kamieńcu Nadrzecznym',
      date: '12 mar 2023',
      snippet: 'Zuzanna Malec wyszła z domu 11 marca 2023 r. i nie wróciła. Wzrost ok. 160 cm, zielona kurtka.',
      keywords: ['zaginion', 'zuzann', 'zuzi', 'malec', 'poszukiw', 'polic', '15', 'latk', 'dziewczyn', 'kamien', 'apel'],
    },
    {
      url: POST,
      title: 'Anna Pomocna – „PILNE!!! Zaginęła 15-letnia Zuzia z Kamieńca!” | Facebook',
      date: '5 godz. temu',
      snippet: 'PILNE!!! Zaginęła 15-letnia Zuzia z Kamieńca! Udostępnij, każda minuta się liczy! 🙏 · 30 tys. udostępnień',
      keywords: ['zaginion', 'zuzi', 'pilne', '15', 'latk', 'dziewczyn', 'kamien', 'apel', 'udostepn'],
    },
  ],
  pages: [
    {
      url: POST,
      title: 'Anna Pomocna – Facebook',
      blocks: [
        { t: 'author', name: 'Anna Pomocna', url: 'www.facebook.com/anna.pomocna', text: '5 godz. · Publiczny' },
        { t: 'p', text: 'PILNE!!! Zaginęła 15-letnia Zuzia z Kamieńca! Udostępnij, każda minuta się liczy! 🙏' },
        { t: 'img', art: 'apel', file: 'zaginiona_zuzia.jpg' },
        { t: 'meta', text: '4,2 tys. reakcji · 30 tys. udostępnień' },
        {
          t: 'comment',
          author: 'Ewa Malec',
          url: MAMA,
          when: '3 godz.',
          text: 'Jestem mamą Zuzi. Zuzia odnalazła się w marcu 2023 roku i jest bezpieczna. Proszę, usuńcie ten post i nie udostępniajcie go dalej.',
          anchor: 'strona:facebook.com/anna.pomocna/posts/77120:komentarz-mamy',
        },
        {
          t: 'comment',
          author: 'Krystyna B.',
          when: '4 godz.',
          text: 'Dzwoniłam pod ten numer, ale abonent jest niedostępny',
          anchor: 'strona:facebook.com/anna.pomocna/posts/77120:numer',
        },
        { t: 'comment', author: 'Marek T.', when: '4 godz.', text: 'Udostępnione, oby się znalazła!' },
      ],
    },
    {
      url: ODNALEZIONA,
      title: 'Zaginiona 15-latka odnaleziona – KPP w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Komunikat · 16.03.2023' },
        { t: 'h1', text: 'Zaginiona 15-latka odnaleziona' },
        {
          t: 'p',
          text: 'Poszukiwana od 11 marca 2023 r. 15-letnia Zuzanna Malec odnalazła się cała i zdrowa. Dziękujemy wszystkim za pomoc w poszukiwaniach.',
          anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/komunikaty/2023-03-odnaleziona:tresc',
        },
        { t: 'p', text: 'Prosimy o usunięcie apeli z wizerunkiem dziewczyny z serwisów społecznościowych.' },
      ],
    },
    {
      url: APEL_2023,
      title: 'Zaginiona: Zuzanna Malec – KPP w Kamieńcu Nadrzecznym',
      blocks: [
        { t: 'meta', text: 'Zaginieni · 12.03.2023' },
        { t: 'h1', text: 'Policja poszukuje 15-letniej Zuzanny Malec' },
        {
          t: 'p',
          text: 'Zuzanna Malec wyszła z domu 11 marca 2023 r. i nie wróciła. Wzrost ok. 160 cm, długie ciemne włosy, ubrana w zieloną kurtkę.',
          anchor: 'strona:kamieniec-nadrzeczny.policja.gov.pl/zaginieni/2023-03-zuzanna-malec:opis',
        },
        { t: 'img', art: 'apel', file: 'apel_policja_2023.jpg', caption: 'Plakat z apelem, marzec 2023' },
        { t: 'note', text: 'Aktualizacja 16.03.2023: poszukiwania zakończone.' },
      ],
    },
  ],
  profiles: [
    {
      url: 'www.facebook.com/anna.pomocna',
      platform: 'Facebook',
      name: 'Anna Pomocna',
      avatar: 'A',
      bio: 'Pomagam szukać zaginionych ludzi i zwierząt ❤️ Udostępniam każdy apel, bo każda minuta się liczy!',
      bioAnchor: 'profil:facebook.com/anna.pomocna:opis',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączyła: kwiecień 2016'],
      stats: [{ label: 'znajomych', value: '1 870' }],
      about: [{ text: 'Profil utworzono w kwietniu 2016 r.' }],
      posts: [
        { text: 'PILNE!!! Zaginęła 15-letnia Zuzia z Kamieńca! Udostępnij, każda minuta się liczy! 🙏', when: '5 godz.', stats: '4,2 tys. reakcji · 30 tys. udostępnień' },
        { text: 'Zaginął pies, owczarek, okolice ul. Polnej! Udostępnijcie!', when: '4 dni', stats: '210 reakcji · 380 udostępnień' },
      ],
    },
    {
      url: MAMA,
      platform: 'Facebook',
      name: 'Ewa Malec',
      avatar: 'E',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączyła: czerwiec 2012'],
      stats: [{ label: 'znajomych', value: '312' }],
      about: [{ text: 'Profil utworzono w czerwcu 2012 r.' }],
      posts: [
        {
          text: 'Znowu krąży stary apel o Zuzi. Zuzia odnalazła się w marcu 2023 r. i jest bezpieczna. Bardzo prosimy: nie udostępniajcie go, to dla niej przykre.',
          when: '3 godz.',
          stats: '640 reakcji · 1,1 tys. udostępnień',
          anchor: 'profil:facebook.com/ewa.malec.kamieniec:prosba',
        },
      ],
    },
  ],
  lens: {
    apel: [
      { url: APEL_2023, site: 'KPP Kamieniec Nadrzeczny', title: 'Policja poszukuje 15-letniej Zuzanny Malec', date: '12 mar 2023', anchor: 'lens:kamieniec-nadrzeczny.policja.gov.pl/zaginieni/2023-03-zuzanna-malec' },
      { url: POST, site: 'Facebook', title: 'Anna Pomocna – Facebook', date: '5 godz. temu' },
    ],
  },
  tineye: {
    apel: [
      {
        url: APEL_2023,
        site: 'kamieniec-nadrzeczny.policja.gov.pl',
        title: 'Zaginiona: Zuzanna Malec – KPP w Kamieńcu Nadrzecznym',
        firstSeen: '12.03.2023',
        size: '1200 × 750',
        anchor: 'tineye:kamieniec-nadrzeczny.policja.gov.pl/zaginieni/2023-03-zuzanna-malec',
      },
      { url: POST, site: 'facebook.com', title: 'Anna Pomocna – Facebook', firstSeen: '17.12.2026', size: '960 × 600' },
    ],
  },
}
