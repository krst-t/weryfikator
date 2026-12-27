import type { Case } from '../../game/types'
import { ev } from './evidence'

export const konZChleba: Case = {
  id: 'kon-z-chleba',
  title: 'Nikt nie pochwalił jego konia z chleba',
  brief: 'Moja ciocia popłakała się nad tym zdjęciem i chce wysłać panu Stanisławowi kartkę. 50 tysięcy osób już mu pogratulowało. Zanim znajdziemy jego adres, przyjrzyj się zdjęciu z bliska.',
  claim: 'Sprawdź, czy ten 90-letni piekarz i jego koń z chleba istnieją naprawdę.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Piękne Dzieła Rąk',
    posted: '1 dzień',
    url: 'www.facebook.com/piekne.dziela.rak/posts/88',
    authorUrl: 'www.facebook.com/piekne.dziela.rak',
    text: 'Mam 90 lat i sam upiekłem tego konia z chleba. Nikt mi nie pogratulował 😢',
    image: { file: 'kon_z_chleba.jpg', art: 'kon-z-chleba', alt: 'Starszy piekarz obok wielkiego konia z chleba, nad nim szyld piekarni', meta: { width: 1024, height: 640, bytes: 118_000 } },
    reactions: 210000,
    comments: 50000,
  },
  difficulty: 1,
  tags: ['obraz-ai', 'emocje'],
  correctVerdict: 'falsz',
  evidence: [
    ev('kon-szczegoly', 'observation', 'trafny', 'Dłoń ma sześć palców, a szyld to przypadkowe znaki', 'Generatory obrazów często mylą liczbę palców i nie umieją pisać.', 'obraz:kon-z-chleba:dlon', 'obraz:kon-z-chleba:szyld'),
    ev('kon-podobne', 'profile-analyzer', 'trafny', 'Ten sam profil co dzień pokazuje inną staruszkę lub staruszka i to samo „nikt mi nie pogratulował”', 'To schemat, który zbiera reakcje, a nie historia prawdziwych ludzi.', 'profil:facebook.com/piekne.dziela.rak:podobne'),
    ev('kon-opis', 'profile-analyzer', 'trafny', 'Opis profilu: „treści tworzone przez AI”', 'Autor sam przyznaje, skąd bierze obrazy, tylko nikt tam nie zagląda.', 'profil:facebook.com/piekne.dziela.rak:opis'),
    ev('kon-ai', 'ai-detector', 'slaby', 'Wykrywacz AI: 93%', 'Tym razem ma rację, ale to nadal szacunek, a nie dowód.', 'ai:kon-z-chleba'),
    ev('kon-tineye', 'tineye', 'bledny', 'TinEye nie znajduje tego zdjęcia', 'Nowe prawdziwe zdjęcie też nie miałoby wyników.', 'tineye:brak:kon-z-chleba'),
    ev('kon-gratulacje', 'google-search', 'bledny', '50 tysięcy osób pogratulowało piekarzowi', 'To pokazuje tylko, ilu ludzi uwierzyło.', 'strona:facebook.com/piekne.dziela.rak/posts/88:gratulacje'),
  ],
  explanation: 'To fałsz: obraz wygenerowała AI, co widać po dłoni i szyldzie, a profil pisze o tym w opisie. Takie strony zbierają setki tysięcy reakcji, żeby potem sprzedawać reklamy albo całe konto.',
  tip: 'Na zdjęciach, które mają wzruszać, obejrzyj dłonie, napisy i tło. Potem zajrzyj na profil: jeśli co dzień ma nowego „samotnego twórcę”, to fabryka obrazków.',
  timeLimitSec: 300,
  virality: { shares: 38000, perMinute: 1500 },
}
