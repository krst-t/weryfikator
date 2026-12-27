import type { Case } from '../../game/types'
import { ev } from './evidence'

export const prezenterInwestycja: Case = {
  id: 'prezenter-inwestycja',
  title: 'Znany prezenter poleca inwestycję',
  brief: 'Borys Zawada z telewizji obiecuje na nagraniu 8000 zł miesięcznie. Ludzie mu ufają, więc wpłacają. Otwórz post, zatrzymaj nagranie i sprawdź, skąd pochodzi obraz.',
  claim: 'Sprawdź, czy prezenter Borys Zawada naprawdę poleca inwestycję w ProfitMax.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'ProfitMax',
    posted: 'Sponsorowane',
    url: 'www.facebook.com/profitmax.official/posts/7',
    text: 'Borys Zawada ujawnia, jak zarabia 8000 zł miesięcznie z wpłaty 1000 zł! Tylko dziś rejestracja jest bezpłatna.',
    image: { file: 'zawada_miniatura.jpg', art: 'prezenter', alt: 'Prezenter w kuchni, na dole pasek „Zyskaj 8000 zł miesięcznie!”', meta: { width: 1280, height: 800, bytes: 201_000 } },
    video: true,
    reactions: 5400,
    comments: 640,
  },
  difficulty: 2,
  tags: ['deepfake', 'inwestycje'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('zawada-knf', 'registry', 'trafny', 'ProfitMax jest na liście ostrzeżeń publicznych KNF', 'Firma działa bez zezwolenia, a sprawa jest w prokuraturze.', 'knf:profitmax'),
    ev('zawada-oryginal', 'google-lens', 'trafny', 'Klatka prowadzi do wywiadu o pierogach z 2023 roku', 'Ten sam strój i kuchnia: obraz jest prawdziwy, ale słowa podłożono.', 'lens:smakowisko.tv/112'),
    ev('zawada-profil', 'profile-analyzer', 'trafny', 'Prezenter na swoim koncie pisze: „to nie ja, głos jest podrobiony”', 'Osoba z nagrania sama zaprzecza na koncie, które ma od 2012 roku.', 'profil:x.com/borys_zawada:to-nie-ja'),
    ev('zawada-usta', 'google-search', 'slaby', 'Komentarz: ruch ust nie zgadza się z głosem', 'Dobra wskazówka, ale tak samo wygląda zwykły film ze źle zgranym dźwiękiem.', 'strona:facebook.com/profitmax/posts/7:usta'),
    ev('zawada-ai', 'ai-detector', 'bledny', 'Wykrywacz AI: 52%', 'Taki wynik nic nie znaczy, równie dobrze można rzucić monetą.', 'ai:prezenter'),
    ev('zawada-zyski', 'google-search', 'bledny', 'W komentarzach ponad 300 osób chwali się zyskiem', 'Piszą prawie to samo, bo to konta podstawione przez oszustów.', 'strona:facebook.com/profitmax/posts/7:zyski'),
  ],
  explanation: 'To oszustwo z podrobionym głosem. Obraz wzięto z wywiadu o gotowaniu, a słowa o inwestycji wygenerowano. ProfitMax jest na liście ostrzeżeń KNF.',
  tip: 'Zatrzymaj nagranie, zapisz klatkę i wrzuć ją do Google Lens: oryginał często się znajdzie. Firmę inwestycyjną zawsze sprawdź na liście ostrzeżeń KNF.',
  timeLimitSec: 360,
  virality: { shares: 7800, perMinute: 520 },
}
