import type { Case } from '../../game/types'
import { ev } from './evidence'

export const rodzinnaPracownia: Case = {
  id: 'rodzinna-pracownia',
  title: 'Rodzinna pracownia zamyka się po 40 latach',
  brief: 'Ta reklama chwyta za serce: starsza pani, ręcznie szyte torebki, ostatnie sztuki. Trzy osoby z redakcji już chcą kupować. Sprawdź, komu naprawdę zapłacą.',
  claim: 'Sprawdź, czy „Zofia i Syn” to rodzinna pracownia, która sama szyje te torebki.',
  material: {
    kind: 'post',
    platform: 'Facebook',
    author: 'Zofia i Syn',
    posted: 'Sponsorowane',
    url: 'www.facebook.com/zofiaisyn/posts/18',
    text: 'Po 40 latach zamykamy rodzinną pracownię 💔 Mama szyła każdą torebkę ręcznie. Ostatnie sztuki −80%: zofia-i-syn.shop',
    image: { file: 'pani_zofia.jpg', art: 'pracownia', alt: 'Starsza kobieta w warsztacie z torebkami', meta: { width: 1080, height: 675, bytes: 164_300 } },
    reactions: 6200,
    comments: 890,
  },
  difficulty: 2,
  tags: ['wzruszajaca-historia', 'sklep'],
  correctVerdict: 'oszustwo',
  evidence: [
    ev('pracownia-hurt', 'google-lens', 'trafny', 'Google Lens: te same torebki są w hurtowni za około 25 zł', 'Torebki szyje fabryka, a nie pani Zofia; sklep sprzedaje je osiem razy drożej.', 'lens:hurtownia-torebek-asia.com/771', 'tineye:hurtownia-torebek-asia.com/771'),
    ev('pracownia-reklamy', 'registry', 'trafny', 'Biblioteka reklam: ten sam reklamodawca „zamyka pracownię” też w Czechach i w Niemczech', 'Jedna firma z Hongkongu opowiada tę samą historię w kilku językach.', 'reklamy:globaltrend:inne-kraje'),
    ev('pracownia-whois', 'whois', 'trafny', 'Domena ma 5 tygodni, choć pracownia „działa od 1986 roku”', 'Sklep powstał tuż przed „zamknięciem”.', 'whois:zofia-i-syn.shop:created'),
    ev('pracownia-zwroty', 'google-search', 'trafny', 'Regulamin: zwroty na koszt klienta do Chin', 'Polska pracownia nie miałaby magazynu w Shenzhen.', 'strona:zofia-i-syn.shop/regulamin:zwroty'),
    ev('pracownia-ceidg', 'registry', 'slaby', 'W CEIDG nie ma takiej pracowni', 'Firma mogłaby działać pod inną nazwą albo jako spółka.', 'ceidg:brak:zofia-i-syn'),
    ev('pracownia-opinie', 'google-search', 'bledny', 'Opinie na stronie sklepu: 4,9 na 5', 'Sklep sam decyduje, co tam pokaże, i może je sam napisać.', 'strona:zofia-i-syn.shop:opinie'),
    ev('pracownia-tineye', 'tineye', 'bledny', 'TinEye nie znajduje zdjęcia pani Zofii', 'Brak wyników niczego nie potwierdza: obraz może być nowy albo wygenerowany przez AI.', 'tineye:brak:pani-zofia'),
  ],
  explanation: 'To oszustwo na wzruszającą historię. Pani Zofia nie istnieje, torebki pochodzą z hurtowni, a ta sama firma „zamyka” rodzinne pracownie w kilku krajach. Zwrot kosztuje prawie tyle co torebka.',
  tip: 'Gdy reklama gra na uczuciach, sprawdź produkt w Google Lens, a reklamodawcę w Bibliotece reklam. Przeczytaj też, dokąd odsyła się zwroty.',
  timeLimitSec: 360,
  virality: { shares: 3900, perMinute: 280 },
}
