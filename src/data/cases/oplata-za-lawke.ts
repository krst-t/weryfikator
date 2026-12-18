import type { Case } from '../../game/types'

export const oplataZaLawke: Case = {
  id: 'oplata-za-lawke',
  title: 'Opłata za siedzenie na ławce',
  brief:
    'Wieści z Powiatu piszą o opłacie za ławki w rynku, a seniorzy dzwonią do nas oburzeni. Portal wygląda poważnie. Sprawdź, skąd ta informacja.',
  claim: 'Sprawdź, czy miasto wprowadza opłatę za siedzenie na ławkach w rynku.',
  material: {
    kind: 'article',
    site: 'Wieści z Powiatu',
    url: 'wiescizpowiatu.pl/2026/12/16/oplata-za-lawke',
    headline: 'Opłata za siedzenie na ławce. 2 zł za każde 15 minut w rynku',
    lead: 'Od stycznia za każde rozpoczęte 15 minut siedzenia na ławce w rynku zapłacimy 2 zł. Opłatę pobiorą parkometry ustawione przy ławkach.',
  },
  difficulty: 2,
  tags: ['przedruk-satyry', 'satyra'],
  correctVerdict: 'satyra',
  evidence: [
    {
      id: 'lawka-kurier',
      tool: 'google-search',
      label: 'Ten sam tekst ukazał się dzień wcześniej w Kurierze Bzdurnym',
      grade: 'trafny',
      reason: 'Wieści z Powiatu przepisały tekst z innego serwisu, więc trzeba sprawdzić oryginał.',
      anchors: ['strona:kurierbzdurny.pl/2026/12/15/oplata-za-lawke:data', 'google:kurierbzdurny.pl/2026/12/15/oplata-za-lawke'],
    },
    {
      id: 'lawka-o-nas',
      tool: 'google-search',
      label: 'Kurier Bzdurny w zakładce „O nas” (w stopce) pisze, że jest serwisem satyrycznym',
      grade: 'trafny',
      reason: 'Źródło tekstu samo przyznaje, że wszystko zmyśla.',
      anchors: ['strona:kurierbzdurny.pl/o-nas:satyra'],
    },
    {
      id: 'lawka-urzednik',
      tool: 'google-search',
      label: 'W kierownictwie urzędu nie ma „dr. inż. Siedzisława Ławeckiego”',
      grade: 'trafny',
      reason: 'Cytowany urzędnik nie istnieje, a jego nazwisko też jest żartem.',
      anchors: ['strona:kamieniec.gov.pl/kontakt:kierownictwo'],
    },
    {
      id: 'lawka-bip',
      tool: 'google-search',
      label: 'W wykazie uchwał w BIP nie ma takiej opłaty',
      grade: 'slaby',
      reason: 'Pasuje, ale brak uchwały nie mówi, czy to żart, czy zwykła fałszywka.',
      anchors: ['strona:bip.kamieniec.gov.pl/uchwaly-2026:lista'],
    },
    {
      id: 'lawka-portal',
      tool: 'whois',
      label: '„Wieści z Powiatu” to zwykły portal, działa od 2015 roku',
      grade: 'bledny',
      reason: 'Prawdziwy portal też może przepisać żart, nie sprawdzając źródła.',
      anchors: ['whois:wiescizpowiatu.pl:created'],
    },
    {
      id: 'lawka-parkowanie',
      tool: 'google-search',
      label: 'Miasto podnosi opłaty za parkowanie przy rynku',
      grade: 'bledny',
      reason: 'To prawda, ale to inna opłata i nie dotyczy ławek.',
      anchors: ['strona:kamieniec24.pl/2026/11/20/drozsze-parkowanie:lead', 'google:kamieniec24.pl/2026/11/20/drozsze-parkowanie'],
    },
  ],
  explanation:
    'To satyra: tekst pochodzi z Kuriera Bzdurnego, który w stopce przyznaje, że wszystko zmyśla. Wieści z Powiatu przepisały go dzień później jako prawdziwą wiadomość. Cytowany „naczelnik” nie istnieje.',
  tip: 'Gdy tekst brzmi absurdalnie, poszukaj go w innych serwisach i sprawdź najstarszą wersję. Zakładka „O nas” bywa schowana w stopce.',
  timeLimitSec: 360,
  virality: { shares: 1300, perMinute: 90 },
}
