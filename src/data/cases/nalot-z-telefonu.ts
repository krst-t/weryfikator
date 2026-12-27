import type { Case } from '../../game/types'
import { ev } from './evidence'

export const nalotZTelefonu: Case = {
  id: 'nalot-z-telefonu',
  title: 'Nalot nagrany telefonem',
  brief: 'Kilka redakcji już pokazało to nagranie. Alarm w Nowohradzie naprawdę był, ale ten film jest jakiś dziwny. Obejrzyj klatkę bardzo dokładnie, także w rogach.',
  claim: 'Sprawdź, czy film pokazuje nocny nalot na Nowohrad.',
  material: {
    kind: 'post',
    platform: 'X',
    author: 'Front Live ✔',
    handle: '@front_live_pl',
    posted: '5 godz.',
    url: 'x.com/front_live_pl/status/1868377120044981',
    authorUrl: 'x.com/front_live_pl',
    text: 'PILNE! Nowohrad dziś w nocy, nagranie mieszkańca. Dziesiątki rakiet!',
    image: { file: 'nowohrad_miniatura.jpg', art: 'nalot', alt: 'Nocne miasto, smugi rakiet i wybuch', meta: { width: 1280, height: 800, bytes: 143_000 } },
    video: true,
    reactions: 21000,
    comments: 3400,
  },
  difficulty: 2,
  tags: ['gra-komputerowa', 'wojsko'],
  correctVerdict: 'falsz',
  evidence: [
    ev('nalot-lens', 'google-lens', 'trafny', 'Klatka prowadzi do filmu z gry sprzed trzech lat', 'Ten sam obraz był na YouTube w 2023 roku jako zapis rozgrywki.', 'lens:youtube.com/sh2-noc-9'),
    ev('nalot-licznik', 'observation', 'trafny', 'W rogu widać fragment licznika amunicji', 'To resztka ekranu gry, której nie udało się całkiem uciąć.', 'obraz:nalot:licznik'),
    ev('nalot-opis', 'google-search', 'trafny', 'Opis oryginału podaje tytuł gry: Steel Horizon 2', 'Autor filmu sam pisze, że to misja z gry.', 'strona:youtube.com/sh2-noc-9:opis'),
    ev('nalot-jakosc', 'google-search', 'slaby', 'Film ma słabą jakość', 'Pogorszenie jakości ukrywa szczegóły, ale prawdziwe nagrania też bywają rozmazane.', 'strona:x.com/front_live_pl:jakosc'),
    ev('nalot-alarm', 'google-search', 'bledny', 'W Nowohradzie naprawdę był w nocy alarm', 'Alarm był, ale to nagranie go nie pokazuje.', 'strona:swiat-w-skrocie.pl/alarm-nowohrad:lead'),
    ev('nalot-znaczek', 'profile-analyzer', 'bledny', 'Konto ma niebieski znaczek', 'Na X znaczek można kupić, więc nie potwierdza wiarygodności.', 'profil:x.com/front_live_pl:znaczek'),
  ],
  explanation: 'To fałsz: film pochodzi z gry komputerowej. Ktoś pogorszył jakość i uciął krawędzie, żeby ukryć licznik amunicji, ale kawałek został. Prawdziwy był tylko alarm.',
  tip: 'Przy filmach z wojny szukaj śladów gry: liczników, celownika, powtarzających się ruchów. Klatkę wrzuć do Google Lens.',
  timeLimitSec: 360,
  virality: { shares: 19000, perMinute: 1100 },
}
