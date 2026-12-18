import type { Case } from '../../game/types'

export const sciezkaRowerowa: Case = {
  id: 'sciezka-rowerowa',
  title: '„Tysiące mieszkańców” przeciw ścieżce rowerowej',
  brief:
    'Wieści z Powiatu piszą o „buncie miasta” przeciw ścieżce nad Wierną. Pod wpisem urzędu naprawdę jest ponad tysiąc komentarzy. Sprawdź, kto to pisze.',
  claim: 'Sprawdź, czy tysiące mieszkańców Kamieńca sprzeciwiają się ścieżce rowerowej.',
  material: {
    kind: 'article',
    site: 'Wieści z Powiatu',
    url: 'wiescizpowiatu.pl/2026/12/17/bunt-przeciw-sciezce',
    headline: 'Bunt miasta! Tysiące mieszkańców przeciw ścieżce rowerowej',
    lead: 'Pod wpisem urzędu o budowie ścieżki nad Wierną pojawiły się setki oburzonych komentarzy. Mieszkańcy mówią jednym głosem: NIE.',
  },
  difficulty: 3,
  tags: ['boty', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    {
      id: 'sciezka-te-same-konta',
      tool: 'profile-analyzer',
      label: 'Konta komentujących założono tego samego dnia (2.12.2026) i piszą prawie to samo',
      grade: 'trafny',
      reason: 'Kilkadziesiąt świeżych kont z jednakowymi komentarzami to zorganizowana akcja, a nie głos mieszkańców.',
      anchors: ['profil:facebook.com/marek.nowicki.2112:utworzono', 'profil:facebook.com/aneta.kowal.5501:utworzono', 'profil:facebook.com/tomasz.zielny.889:utworzono'],
    },
    {
      id: 'sciezka-brzozow',
      tool: 'profile-analyzer',
      label: 'Te same konta komentowały wcześniej ścieżkę w innym mieście (Brzozów)',
      grade: 'trafny',
      reason: 'Konta krążą od miasta do miasta z tym samym tekstem, więc nie są mieszkańcami Kamieńca.',
      anchors: ['profil:facebook.com/marek.nowicki.2112:brzozow', 'profil:facebook.com/aneta.kowal.5501:brzozow', 'profil:facebook.com/tomasz.zielny.889:brzozow'],
    },
    {
      id: 'sciezka-konsultacje',
      tool: 'google-search',
      label: 'W konsultacjach 71% z 1200 mieszkańców poparło ścieżkę',
      grade: 'trafny',
      reason: 'Badanie z weryfikacją adresu pokazuje, co naprawdę myśli większość mieszkańców.',
      anchors: ['strona:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna:wynik', 'google:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna'],
    },
    {
      id: 'sciezka-bez-zdjec',
      tool: 'profile-analyzer',
      label: 'Wiele kont komentujących nie ma zdjęcia profilowego',
      grade: 'slaby',
      reason: 'Prawdziwi ludzie też miewają puste profile, więc to tylko poszlaka.',
      anchors: ['profil:facebook.com/marek.nowicki.2112:bez-zdjecia', 'profil:facebook.com/aneta.kowal.5501:bez-zdjecia', 'profil:facebook.com/tomasz.zielny.889:bez-zdjecia'],
    },
    {
      id: 'sciezka-krystyna',
      tool: 'google-search',
      label: 'Pani Krystyna, mieszkanka od 40 lat, jest przeciw',
      grade: 'bledny',
      reason: 'Jest prawdziwa i ma prawo do zdania, ale jedna osoba to nie tysiące.',
      anchors: ['strona:facebook.com/urzadkamieniec/posts/3310:krystyna'],
    },
    {
      id: 'sciezka-parking',
      tool: 'google-search',
      label: 'Ścieżka zabierze 30 miejsc parkingowych',
      grade: 'bledny',
      reason: 'To argument w sporze, ale nie mówi nic o tym, ilu ludzi jest przeciw.',
      anchors: ['strona:kamieniec.gov.pl/konsultacje/sciezka-nad-wierna:parking'],
    },
  ],
  explanation:
    'To manipulacja: komentarze są prawdziwe, ale większość napisały konta założone tego samego dnia, które wcześniej tak samo „protestowały” w innym mieście. W konsultacjach z udziałem 1200 mieszkańców 71% poparło ścieżkę.',
  tip: 'Liczba komentarzy to nie liczba ludzi. Otwórz kilka profili: sprawdź, kiedy powstały, co piszą i gdzie jeszcze komentowały.',
  timeLimitSec: 420,
  virality: { shares: 900, perMinute: 70 },
}
