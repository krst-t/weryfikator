import type { Case } from '../../game/types'
import { ev } from './evidence'

export const czekoladaOdchudza: Case = {
  id: 'czekolada-odchudza',
  title: 'Naukowcy: czekolada odchudza',
  brief: 'Bardzo chciałabym, żeby to była prawda. Piszą o tym wszystkie portale, a badanie podobno istnieje. Znajdź je w Google Scholar i przeczytaj coś więcej niż nagłówek.',
  claim: 'Sprawdź, czy badanie dowodzi, że od jedzenia czekolady się chudnie.',
  material: { kind: 'article', site: 'Zdrowe Nowinki', url: 'zdrowe-nowinki.pl/czekolada-odchudza', headline: 'Przełomowe badanie! Jedz tabliczkę czekolady dziennie i chudnij', lead: 'Naukowcy nie mają wątpliwości: czekolada odchudza. Uczestnicy badania stracili średnio 1,5 kg.' },
  difficulty: 2,
  tags: ['slabe-badanie', 'zdrowie'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('czekolada-15', 'registry', 'trafny', 'W badaniu wzięło udział 15 osób przez 3 tygodnie', 'Z tak małej próby bez grupy kontrolnej nie wynika nic pewnego.', 'scholar:czekolada:15-osob'),
    ev('czekolada-dieta', 'registry', 'trafny', 'Uczestnicy byli jednocześnie na diecie 1500 kcal', 'Schudli, bo mniej jedli, a nie dlatego, że jedli czekoladę.', 'scholar:czekolada:dieta'),
    ev('czekolada-finansowanie', 'registry', 'trafny', 'Badanie opłacił producent czekolady', 'Sponsorowi zależało na takim wyniku.', 'scholar:czekolada:finansowanie'),
    ev('czekolada-oplata', 'registry', 'slaby', 'Czasopismo publikuje artykuły za opłatą', 'Wiele dobrych pism też tak działa, więc to tylko powód, żeby czytać uważniej.', 'scholar:czekolada:oplata'),
    ev('czekolada-portale', 'google-search', 'bledny', 'Dziesięć portali podało to samo', 'Wszystkie przepisały jeden komunikat, więc to wciąż jedno źródło.', 'strona:swiat-w-skrocie.pl/czekolada:portale', 'google:swiat-w-skrocie.pl/czekolada'),
    ev('czekolada-profesor', 'google-search', 'bledny', 'Autorem jest profesor z 40 publikacjami', 'Tytuł nie naprawia słabego badania.', 'strona:zdrowe-nowinki.pl/czekolada:profesor'),
  ],
  explanation: 'To manipulacja: badanie istnieje, ale nie pokazuje tego, co nagłówek. Piętnaście osób na diecie schudło, bo było na diecie. Rachunek zapłacił producent czekolady.',
  tip: 'Przy nagłówku „naukowcy odkryli” sprawdź trzy rzeczy: ile osób badano, z czym je porównano i kto zapłacił.',
  timeLimitSec: 360,
  virality: { shares: 6900, perMinute: 410 },
}
