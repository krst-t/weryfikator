import type { Case } from '../../game/types'
import { ev } from './evidence'

export const sluchawkiMinus70: Case = {
  id: 'sluchawki-minus-70',
  title: 'Słuchawki przecenione o 70%',
  brief: 'Profil z okazjami poleca słuchawki: z 899 zł na 269 zł, tylko dziś. Sklep jest prawdziwy i wysyła towar, więc nie o to pytam. Sprawdź samą promocję.',
  claim: 'Sprawdź, czy te słuchawki naprawdę potaniały o 70%.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Łowcy Okazji',
    posted: '3 godz.',
    url: 'www.facebook.com/lowcy.okazji.pl/posts/6120',
    text: '🔥 HIT! Słuchawki BassLine Pro z 899 zł na 269 zł, −70%, TYLKO DZIŚ! Link: www.audiomix.pl/sluchawki-bassline-pro',
    image: { file: 'bassline_promocja.jpg', art: 'sluchawki', alt: 'Czarne słuchawki z czerwonym znaczkiem −70%', meta: { width: 1080, height: 675, bytes: 88_100 } },
    reactions: 1700,
    comments: 230,
  },
  difficulty: 2,
  tags: ['falszywa-promocja', 'liczby'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('sluchawki-historia', 'registry', 'trafny', 'Historia cen: przez pół roku kosztowały 259–279 zł', 'Ceny 899 zł nigdy nie było, więc nie ma czego przeceniać.', 'ceneo:bassline:historia'),
    ev('sluchawki-wayback', 'wayback-machine', 'trafny', 'Kopia strony sprzed tygodnia: 259 zł', 'Tydzień temu były tańsze niż w dzisiejszej „promocji”.', 'wayback:audiomix.pl/bassline:259'),
    ev('sluchawki-30-dni', 'google-search', 'trafny', 'Drobny druk: najniższa cena z 30 dni to 259 zł', 'Sklep musi podać tę cenę i sam pokazuje, że obniżki nie ma.', 'strona:audiomix.pl/bassline:30-dni'),
    ev('sluchawki-inne', 'registry', 'slaby', 'W innych sklepach kosztują 265–272 zł', 'Pokazuje, że 269 zł to zwykła cena, ale nie mówi, ile kosztowały w tym sklepie.', 'ceneo:bassline:inne-sklepy'),
    ev('sluchawki-sklep', 'registry', 'bledny', 'Sklep ma ocenę 4,4 i wysyła towar', 'To prawda, ale sprawdzamy promocję, a nie sklep.', 'trustpilot:audiomix:ocena'),
    ev('sluchawki-recenzja', 'google-search', 'bledny', 'Słuchawki mają dobre recenzje', 'Jakość słuchawek nie ma związku z tym, czy je przeceniono.', 'strona:testy-audio.pl/bassline-pro:ocena'),
  ],
  explanation: 'To manipulacja: słuchawki i sklep są prawdziwe, ale „cena regularna” 899 zł jest zmyślona. Od pół roku kosztują około 265 zł, a tydzień temu były o 10 zł tańsze.',
  tip: 'Przy promocji szukaj drobnego druku „najniższa cena z 30 dni przed obniżką”. Sklepy muszą ją podawać. Historię ceny pokaże porównywarka.',
  timeLimitSec: 360,
  virality: { shares: 880, perMinute: 75 },
}
