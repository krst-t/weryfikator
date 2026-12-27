import type { Case } from '../../game/types'
import { ev } from './evidence'

export const poselStrazacy: Case = {
  id: 'posel-strazacy',
  title: 'Poseł i dodatki dla strażaków',
  brief: 'Portal pisze jedno, poseł drugie i jeszcze pokazuje wydruk z sejmowego systemu. Ktoś tu mija się z prawdą. Znajdź głosowanie i sprawdź numery.',
  claim: 'Sprawdź, czy poseł Marek Dolny zagłosował przeciw ustawie o dodatkach dla strażaków.',
  material: { kind: 'article', site: 'Sejmowy Podgląd', url: 'sejmowy-podglad.pl/dolny-przeciw-dodatkom', headline: 'Poseł Dolny zagłosował przeciw dodatkom dla strażaków', lead: 'Ustawa o dodatkach dla strażaków ochotników przeszła, ale bez głosu posła Marka Dolnego. Poseł odpowiada: „Kłamstwo, głosowałem ZA!”' },
  difficulty: 3,
  tags: ['sprzeczne-wersje', 'polityka'],
  correctVerdict: 'prawda',
  evidence: [
    ev('posel-glos', 'google-search', 'trafny', 'Głosowanie nr 64 nad całą ustawą: Dolny Marek, przeciw', 'Oficjalna lista imienna rozstrzyga, jak głosował.', 'strona:sejm.gov.pl/glosowania/64:dolny'),
    ev('posel-numery', 'google-search', 'trafny', 'Artykuł podaje numer głosowania 64 i druku 1184, a one się zgadzają', 'Portal wskazuje właściwe głosowanie, które każdy może sprawdzić.', 'strona:sejmowy-podglad.pl/dolny:numery'),
    ev('posel-stenogram', 'google-search', 'trafny', 'Stenogram: poseł zapowiada głos przeciw z powodu kosztów', 'Sam wyjaśnił z mównicy, jak i dlaczego zagłosuje.', 'strona:sejm.gov.pl/stenogram:dolny'),
    ev('posel-klub', 'google-search', 'slaby', 'Cały klub posła głosował przeciw', 'To wskazówka, ale posłowie czasem głosują inaczej niż klub.', 'strona:sejm.gov.pl/glosowania/64:klub'),
    ev('posel-wydruk', 'profile-analyzer', 'bledny', 'Poseł pokazuje wydruk z głosem „za”', 'Wydruk dotyczy głosowania nr 61 nad poprawką, a nie całej ustawy.', 'strona:x.com/marek_dolny:wydruk'),
    ev('posel-zdjecie', 'profile-analyzer', 'bledny', 'Zdjęcie posła ze strażakami', 'Pokazuje, że się spotkali, a nie jak głosował.', 'strona:x.com/marek_dolny:straz'),
  ],
  explanation: 'To prawda: w głosowaniu nr 64 nad całą ustawą poseł był przeciw i sam to zapowiedział. Wydruk, którym się broni, jest prawdziwy, ale dotyczy poprawki z głosowania nr 61.',
  tip: 'Nad jedną ustawą głosuje się wiele razy. Sprawdź numer głosowania i czy chodzi o całość, czy o poprawkę. Wyniki imienne są na stronie Sejmu.',
  timeLimitSec: 420,
  virality: { shares: 2300, perMinute: 160 },
}
