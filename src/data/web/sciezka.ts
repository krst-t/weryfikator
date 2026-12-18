import type { Profile, WebContent } from './types'

/** Sprawa „Tysiące mieszkańców przeciw ścieżce”: kilkadziesiąt kont-botów udaje bunt miasta. */

const ARTYKUL = 'wiescizpowiatu.pl/2026/12/17/bunt-przeciw-sciezce'
const WPIS = 'www.facebook.com/urzadkamieniec/posts/3310'
const KONSULTACJE = 'www.kamieniec.gov.pl/konsultacje/sciezka-nad-wierna'

/** Konto-bot: założone 2 grudnia, bez zdjęcia, wcześniej komentowało sprawę w Brzozowie. */
const bot = (slug: string, name: string, text: string): Profile => ({
  url: `www.facebook.com/${slug}`,
  platform: 'Facebook',
  name,
  facts: ['Dołączył(a): grudzień 2026'],
  stats: [{ label: 'znajomych', value: String(3 + name.length) }],
  about: [
    { text: 'Profil utworzono 2 grudnia 2026 r.', anchor: `profil:facebook.com/${slug}:utworzono` },
    { text: 'Brak zdjęcia profilowego.', anchor: `profil:facebook.com/${slug}:bez-zdjecia` },
  ],
  posts: [
    { text: `Skomentował(a) wpis Urzędu Miasta Kamieniec Nadrzeczny: „${text}”`, when: '1 dzień' },
    {
      text: 'Skomentował(a) wpis Urzędu Miasta Brzozów: „Ścieżka rowerowa to katastrofa dla miasta! Mieszkańcy mówią NIE!”',
      when: '1 tydz.',
      anchor: `profil:facebook.com/${slug}:brzozow`,
    },
  ],
})

const BOTY = [
  bot('marek.nowicki.2112', 'Marek Nowicki', 'Mieszkańcy mówią NIE ścieżce! To katastrofa dla miasta!'),
  bot('aneta.kowal.5501', 'Aneta Kowal', 'Ścieżka to katastrofa dla Kamieńca! Mieszkańcy mówią NIE!'),
  bot('tomasz.zielny.889', 'Tomasz Zielny', 'Katastrofa dla miasta! Mieszkańcy mówią NIE ścieżce rowerowej!'),
]

export const sciezka: WebContent = {
  results: [
    {
      url: ARTYKUL,
      title: 'Bunt miasta! Tysiące mieszkańców przeciw ścieżce rowerowej – Wieści z Powiatu',
      date: '5 godz. temu',
      snippet: 'Pod wpisem urzędu setki oburzonych komentarzy. Mieszkańcy nie chcą ścieżki nad Wierną.',
      keywords: ['sciezk', 'rower', 'bunt', 'protest', 'mieszkanc', 'kamien', 'wiern', 'komentarz'],
    },
    {
      url: KONSULTACJE,
      title: 'Wyniki konsultacji: ścieżka rowerowa nad Wierną – Urząd Miasta',
      date: '20 lis 2026',
      snippet: 'W konsultacjach wzięło udział 1200 mieszkańców. 71% poparło budowę ścieżki.',
      keywords: ['sciezk', 'rower', 'konsultac', 'wynik', 'mieszkanc', 'kamien', 'wiern', 'ankiet'],
      anchor: 'google:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna',
    },
    {
      url: WPIS,
      title: 'Urząd Miasta Kamieniec Nadrzeczny – Ścieżka rowerowa nad Wierną | Facebook',
      date: '2 dni temu',
      snippet: 'Ruszamy z budową ścieżki rowerowej nad Wierną! · 1,1 tys. komentarzy',
      keywords: ['sciezk', 'rower', 'urzad', 'kamien', 'wiern', 'komentarz', 'facebook'],
    },
  ],
  pages: [
    {
      url: ARTYKUL,
      title: 'Bunt miasta przeciw ścieżce – Wieści z Powiatu',
      blocks: [
        { t: 'meta', text: 'Kamieniec Nadrzeczny · 17 grudnia 2026' },
        { t: 'h1', text: 'Bunt miasta! Tysiące mieszkańców przeciw ścieżce rowerowej' },
        { t: 'lead', text: 'Pod wpisem urzędu o budowie ścieżki nad Wierną pojawiły się setki oburzonych komentarzy. Mieszkańcy mówią jednym głosem: NIE.' },
        { t: 'p', text: '„Mieszkam tu 40 lat i nikt mnie nie pytał” – pisze pani Krystyna. Podobnych głosów są setki.' },
      ],
    },
    {
      url: WPIS,
      title: 'Urząd Miasta Kamieniec Nadrzeczny – Facebook',
      blocks: [
        { t: 'author', name: 'Urząd Miasta Kamieniec Nadrzeczny', text: '2 dni · Publiczny' },
        { t: 'p', text: 'Ruszamy z budową ścieżki rowerowej nad Wierną! Pierwszy odcinek od Mostu Kamiennego do Bulwaru będzie gotowy latem 2027 r. 🚲' },
        { t: 'meta', text: '820 reakcji · 1,1 tys. komentarzy' },
        { t: 'comment', author: 'Marek Nowicki', url: BOTY[0].url, when: '1 dzień', text: 'Mieszkańcy mówią NIE ścieżce! To katastrofa dla miasta!' },
        { t: 'comment', author: 'Aneta Kowal', url: BOTY[1].url, when: '1 dzień', text: 'Ścieżka to katastrofa dla Kamieńca! Mieszkańcy mówią NIE!' },
        { t: 'comment', author: 'Tomasz Zielny', url: BOTY[2].url, when: '1 dzień', text: 'Katastrofa dla miasta! Mieszkańcy mówią NIE ścieżce rowerowej!' },
        {
          t: 'comment',
          author: 'Krystyna Wójcik',
          url: 'www.facebook.com/krystyna.wojcik.kmn',
          when: '1 dzień',
          text: 'Mieszkam przy Bulwarze 40 lat i jestem przeciw. Gdzie zaparkują moi goście?',
          anchor: 'strona:facebook.com/urzadkamieniec/posts/3310:krystyna',
        },
        { t: 'meta', text: 'Wyświetl więcej komentarzy (1 097)' },
      ],
    },
    {
      url: KONSULTACJE,
      title: 'Konsultacje: ścieżka rowerowa nad Wierną – Urząd Miasta',
      blocks: [
        { t: 'meta', text: 'Konsultacje społeczne · wyniki z 20.11.2026' },
        { t: 'h1', text: 'Wyniki konsultacji: ścieżka rowerowa nad Wierną' },
        {
          t: 'p',
          text: 'W konsultacjach (ankieta w urzędzie i przez internet, z weryfikacją adresu) wzięło udział 1200 mieszkańców. 71% poparło budowę ścieżki, 24% było przeciw, 5% nie miało zdania.',
          anchor: 'strona:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna:wynik',
        },
        {
          t: 'p',
          text: 'Ścieżka zajmie 30 miejsc parkingowych przy Bulwarze. W zamian powstanie parking przy ul. Polnej na 45 aut.',
          anchor: 'strona:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna:parking',
        },
      ],
    },
  ],
  profiles: [
    ...BOTY,
    {
      url: 'www.facebook.com/krystyna.wojcik.kmn',
      platform: 'Facebook',
      name: 'Krystyna Wójcik',
      avatar: 'K',
      facts: ['Mieszka w: Kamieniec Nadrzeczny', 'Dołączyła: marzec 2010'],
      stats: [{ label: 'znajomych', value: '214' }],
      about: [{ text: 'Profil utworzono w marcu 2010 r.' }],
      posts: [
        { text: 'Wnuczka przyjechała na święta ❤️', when: '3 dni', stats: '45 reakcji' },
        { text: 'Ładnie dziś nad Wierną', when: '2 tyg.', stats: '22 reakcje' },
      ],
    },
  ],
}
