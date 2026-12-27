import type { Case } from '../../game/types'
import { ev } from './evidence'

export const lekPresolan: Case = {
  id: 'lek-presolan',
  title: 'Wycofano lek na nadciśnienie',
  brief: 'Pani Lucyna wrzuciła zdjęcie swojego pudełka i ostrzega innych seniorów. Tymczasem apteki internetowe dalej sprzedają ten lek. Tu pomyłka w którąkolwiek stronę może komuś zaszkodzić, więc sprawdź dokładnie.',
  claim: 'Sprawdź, czy opakowanie ze zdjęcia, seria KD2614A, naprawdę wycofano.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Lucyna Bąk',
    posted: '6 godz.',
    url: 'www.facebook.com/groups/seniorzy-kamieniec/posts/1180',
    text: 'Sprawdźcie serię na pudełku, Presolan wycofany! Mam właśnie taki.',
    image: { file: 'presolan_pudelko.jpg', art: 'lek-pudelko', alt: 'Pudełko leku Presolan 5 mg, nr serii KD2614A', meta: { width: 1600, height: 1000, bytes: 231_000 } },
    reactions: 260,
    comments: 71,
  },
  difficulty: 2,
  tags: ['numer-serii', 'zdrowie'],
  correctVerdict: 'prawda',
  evidence: [
    ev('lek-gif', 'registry', 'trafny', 'Decyzja GIF wymienia Presolan 5 mg i serie KD2614A oraz KD2614B', 'O wycofaniu leku decyduje ten urząd, a numer serii się zgadza.', 'gif:presolan'),
    ev('lek-seria', 'observation', 'trafny', 'Na pudełku ze zdjęcia jest seria KD2614A', 'To dokładnie ta seria, którą wymienia decyzja, więc ostrzeżenie dotyczy tego opakowania.', 'obraz:lek-pudelko:seria'),
    ev('lek-producent', 'google-search', 'trafny', 'Producent potwierdził wycofanie dwóch serii', 'Firma sama prosi o zwrot opakowań i podaje powód.', 'strona:farmed-polska.pl/presolan:komunikat', 'google:farmed-polska.pl/presolan-komunikat'),
    ev('lek-farmaceuta', 'google-search', 'slaby', 'Farmaceuta w komentarzu potwierdza', 'Nie wiadomo, kim naprawdę jest ta osoba.', 'strona:facebook.com/groups/seniorzy-kamieniec/posts/1180:farmaceuta'),
    ev('lek-rejestr', 'registry', 'bledny', 'Lek nadal jest w rejestrze leków', 'Wycofano dwie serie, a nie cały lek, więc wpis zostaje.', 'leki:presolan'),
    ev('lek-apteka', 'google-search', 'bledny', 'Apteka internetowa wciąż go sprzedaje', 'Sprzedaje inną serię, KD2702C, której decyzja nie dotyczy.', 'strona:apteka-zdrowko.pl/presolan:dostepny'),
  ],
  explanation: 'To prawda: GIF wycofał dwie serie Presolanu, a pudełko pani Lucyny jest z jednej z nich. Inne serie są w porządku, dlatego lek dalej jest w rejestrze i w aptekach.',
  tip: 'Przy lekach liczy się numer serii. Wpisz go w wyszukiwarkę decyzji GIF, a leczenia nie przerywaj bez rozmowy z lekarzem.',
  timeLimitSec: 360,
  virality: { shares: 1900, perMinute: 140 },
}
