import type { Case } from '../../game/types'
import { ev } from './evidence'

export const dymNadFabryka: Case = {
  id: 'dym-nad-fabryka',
  title: 'Trujący dym nad fabryką',
  brief: 'Mieszkańcy Zawierzbia chcą blokować bramę chłodni. Zdjęcie podobno zrobiono dziś o 8 rano. Fabryka jest prawdziwa, ale coś mi nie pasuje w świetle. W folderze „Dane i obraz” masz SunCalc.',
  claim: 'Sprawdź, czy zdjęcie pokazuje trujący dym nad chłodnią dziś o 8 rano.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Sławek Zając',
    posted: '3 godz.',
    url: 'www.facebook.com/groups/zawierzbie-razem/posts/640',
    text: 'Dziś o 8 rano! Chłodnia truje nas, kiedy śpimy! Czarny dym nad całą dzielnicą!',
    image: { file: 'dym_dzis_rano.jpg', art: 'dym', alt: 'Chłodnia „Wierna” z czarnym obłokiem nad kominem; latarnia rzuca wyraźny cień', meta: { width: 1600, height: 1000, bytes: 187_000 } },
    reactions: 1800,
    comments: 460,
  },
  difficulty: 3,
  tags: ['przerobione-kolory', 'swiatlo'],
  correctVerdict: 'manipulacja',
  evidence: [
    ev('dym-suncalc', 'suncalc', 'trafny', 'SunCalc: dziś o 8 rano Słońce ledwo wzeszło, a cienie miałyby setki metrów', 'Na zdjęciu latarnia ma krótki, wyraźny cień, więc zrobiono je o innej porze roku i dnia.', 'suncalc:2026-12-17:8'),
    ev('dym-oryginal', 'google-lens', 'trafny', 'Oryginał z czerwca 2022 roku ma jasny obłok i błękitne niebo', 'Ktoś przyciemnił stare zdjęcie, żeby para wyglądała jak czarny dym.', 'lens:kamieniec24.pl/2022/chlodnia', 'strona:kamieniec24.pl/2022/chlodnia:zdjecie'),
    ev('dym-para', 'google-search', 'trafny', 'Pozwolenie: z komina wylatuje para wodna, zakład nie spala paliw', 'Ten komin nie może dymić na czarno.', 'strona:bip.kamieniec.gov.pl/pozwolenia/chlodnia:para'),
    ev('dym-stacja', 'public-data', 'slaby', 'Stacja pomiarowa: o 8 rano powietrze było dobre', 'Pasuje, ale stacja stoi po drugiej stronie miasta.', 'dane:powietrze-kamieniec:8'),
    ev('dym-streetview', 'google-maps', 'bledny', 'Street View pokazuje tę samą fabrykę', 'Miejsce się zgadza, ale nie mówi nic o dacie ani o kolorze dymu.', 'streetview:chlodnia:zdjecie'),
    ev('dym-kara', 'google-search', 'bledny', 'Zakład zapłacił karę w 2018 roku', 'Za ścieki, a nie za dym, i osiem lat temu.', 'strona:kamieniec24.pl/2018/chlodnia-kara:scieki'),
  ],
  explanation: 'To manipulacja: zdjęcie pary wodnej z czerwca 2022 roku przyciemniono i podpisano „dziś o 8 rano”. W grudniu o tej porze Słońce dopiero wschodzi i nie ma krótkich, ostrych cieni.',
  tip: 'Cienie zdradzają porę dnia i roku. Porównaj je z SunCalc, a obraz wrzuć do Google Lens, żeby zobaczyć, czy nie zmieniono kolorów.',
  timeLimitSec: 420,
  virality: { shares: 1700, perMinute: 150 },
}
