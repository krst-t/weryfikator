import type { RegistryId, SearchResult, Site } from './types'

/**
 * Rejestry i wyszukiwarki, które działają tak samo: pole wyszukiwania → wpisy albo komunikat o braku.
 * Wygląd to zwykły serwis (nagłówek, kolor), a wpisy (`records`) leżą w treści spraw i tła miasta.
 */
export type Registry = {
  id: RegistryId
  /** adres strony z wyszukiwarką (bez zapytania) */
  url: string
  site: Site
  /** krótka nazwa na pasku ulubionych */
  label: string
  letter: string
  group: 'links' | 'companies' | 'science'
  heading: string
  intro: string
  placeholder: string
  /** komunikat, gdy nic nie znaleziono (przed nim stoi „Brak wyników dla: …”) */
  none: string
  keywords: string[]
}

const reg = (
  id: RegistryId,
  url: string,
  label: string,
  letter: string,
  group: Registry['group'],
  site: Omit<Site, 'host'>,
  heading: string,
  intro: string,
  placeholder: string,
  none: string,
  keywords: string[],
): Registry => ({ id, url, label, letter, group, site: { ...site, host: url.split('/')[0] }, heading, intro, placeholder, none, keywords })

export const REGISTRIES: Registry[] = [
  reg('cert', 'cert.pl/lista-ostrzezen', 'CERT Polska', 'C', 'links', { name: 'CERT Polska', tagline: 'Zespół reagowania na incydenty', color: '#c62828', font: 'sans' },
    'Lista ostrzeżeń', 'Sprawdź, czy domena jest na liście stron wyłudzających dane i pieniądze. Podejrzane SMS-y możesz przesłać na numer 8080.',
    'Wpisz domenę, np. przyklad.pl', 'Tej domeny nie ma na liście ostrzeżeń. Lista obejmuje tylko strony, które ktoś już zgłosił.', ['cert', 'ostrzez', 'phishing', 'domen', 'oszust', 'zglos', '8080']),
  reg('virustotal', 'www.virustotal.com/gui/home/url', 'VirusTotal', 'V', 'links', { name: 'VirusTotal', tagline: 'Skanowanie linków i plików', color: '#3b4bd8', font: 'sans' },
    'Sprawdź link', 'Adres przejrzy ponad 90 skanerów różnych firm.', 'Wklej adres strony', '', ['virustotal', 'wirus', 'skaner', 'link', 'sprawdz']),
  reg('hibp', 'haveibeenpwned.com', 'Have I Been Pwned', 'H', 'links', { name: 'Have I Been Pwned', tagline: 'Baza znanych wycieków danych', color: '#2a6379', font: 'sans' },
    'Czy Twoje dane wyciekły?', 'Wpisz adres e-mail, aby zobaczyć, w których znanych wyciekach się pojawił.', 'Adres e-mail', 'Tego adresu nie ma w znanych wyciekach.', ['wyciek', 'pwned', 'haslo', 'hasel', 'danych', 'mail']),
  reg('numery', 'nieznany-numer.info', 'Nieznany numer', '#', 'links', { name: 'Nieznany numer', tagline: 'Opinie o numerach telefonów', color: '#455a64', font: 'sans' },
    'Kto to dzwonił?', 'Wpisz numer telefonu i przeczytaj, co piszą o nim inni.', 'Numer telefonu', 'Nikt jeszcze nie opisał tego numeru.', ['numer', 'telefon', 'dzwoni', 'nieznan', 'opini', 'sms']),
  reg('ceidg', 'ceidg.gov.pl/szukaj', 'CEIDG', 'C', 'companies', { name: 'CEIDG', tagline: 'Centralna Ewidencja i Informacja o Działalności Gospodarczej', color: '#0052a5', font: 'sans' },
    'Wyszukiwarka przedsiębiorców', 'Rejestr osób prowadzących jednoosobową działalność i spółki cywilne. Spółki z o.o. i akcyjne są w KRS.', 'Nazwa, imię i nazwisko albo NIP',
    'W ewidencji nie ma takiego przedsiębiorcy. Spółki prawa handlowego szukaj w KRS.', ['ceidg', 'firm', 'przedsiebior', 'dzialaln', 'nip', 'rejestr']),
  reg('krs', 'wyszukiwarka-krs.ms.gov.pl', 'KRS', 'K', 'companies', { name: 'Krajowy Rejestr Sądowy', tagline: 'Wyszukiwarka podmiotów', color: '#7b1e2b', font: 'sans' },
    'Wyszukiwarka KRS', 'Rejestr spółek, fundacji i stowarzyszeń.', 'Nazwa, numer KRS albo NIP', 'W rejestrze nie ma takiego podmiotu. Jednoosobowe firmy są w CEIDG.', ['krs', 'spolk', 'rejestr', 'sadow', 'firm', 'fundacj', 'nip']),
  reg('vat', 'www.podatki.gov.pl/wykaz-podatnikow-vat', 'Wykaz VAT', 'P', 'companies', { name: 'Podatki.gov.pl', tagline: 'Ministerstwo Finansów', color: '#b3202c', font: 'sans' },
    'Wykaz podatników VAT', 'Sprawdź, jakie numery kont zgłosiła firma. Szukaj po nazwie, NIP-ie albo numerze konta.', 'Nazwa, NIP albo numer konta', 'W wykazie nie ma takiego podmiotu ani numeru konta.', ['vat', 'wykaz', 'podatnik', 'konto', 'nip', 'biala', 'lista', 'faktur']),
  reg('knf', 'www.knf.gov.pl/ostrzezenia', 'KNF', 'N', 'companies', { name: 'Komisja Nadzoru Finansowego', tagline: 'Dla konsumenta', color: '#1c3f72', font: 'sans' },
    'Lista ostrzeżeń publicznych', 'Firmy, w których sprawie KNF zawiadomiła prokuraturę.', 'Nazwa firmy', 'Tej firmy nie ma na liście ostrzeżeń.', ['knf', 'ostrzez', 'inwestyc', 'finans', 'nadzor', 'broker']),
  reg('trustpilot', 'pl.trustpilot.com', 'Trustpilot', '★', 'companies', { name: 'Trustpilot', tagline: 'Opinie o firmach', color: '#00a071', font: 'sans' },
    'Opinie, którym możesz się przyjrzeć', 'Znajdź firmę i zobacz oceny, daty i historię kont oceniających.', 'Nazwa albo adres sklepu', 'Nikt jeszcze nie ocenił tej firmy.', ['trustpilot', 'opini', 'sklep', 'ocen', 'recenzj']),
  reg('ceneo', 'www.ceneo.pl', 'Ceneo', 'C', 'companies', { name: 'Ceneo', tagline: 'Porównywarka cen', color: '#ff6900', font: 'sans' },
    'Porównaj ceny', 'Oferty sklepów i historia ceny produktu.', 'Nazwa produktu', 'Nie znaleźliśmy takiego produktu.', ['ceneo', 'cen', 'porown', 'histori', 'sklep', 'promocj']),
  reg('reklamy', 'www.facebook.com/ads/library', 'Biblioteka reklam', 'M', 'companies', { name: 'Biblioteka reklam Meta', color: '#0866ff', font: 'sans' },
    'Biblioteka reklam', 'Wszystkie aktywne reklamy na Facebooku i Instagramie: kto je opłacił i od kiedy działają.', 'Nazwa reklamodawcy albo słowo kluczowe', 'Żadne reklamy nie pasują do tego wyszukiwania.', ['reklam', 'bibliotek', 'meta', 'facebook', 'reklamodawc']),
  reg('leki', 'rejestry.ezdrowie.gov.pl/rpl', 'Rejestr leków', 'R', 'science', { name: 'Rejestr Produktów Leczniczych', tagline: 'e-Zdrowie', color: '#00796b', font: 'sans' },
    'Wyszukiwarka leków', 'Wszystkie leki dopuszczone do obrotu w Polsce. Suplementów diety tu nie ma.', 'Nazwa leku', 'W rejestrze nie ma leku o tej nazwie.', ['lek', 'rejestr', 'produkt', 'leczniczy', 'tabletk', 'krople']),
  reg('gif', 'www.gif.gov.pl/decyzje', 'GIF', 'G', 'science', { name: 'Główny Inspektorat Farmaceutyczny', color: '#283593', font: 'sans' },
    'Decyzje o wycofaniu i wstrzymaniu', 'Znajdź decyzję po nazwie leku albo numerze serii.', 'Nazwa leku albo numer serii', 'Nie ma decyzji dotyczącej takiego leku ani serii.', ['gif', 'lek', 'wycofan', 'seri', 'decyzj', 'farmaceut']),
  reg('gis', 'powiadomienia.gis.gov.pl', 'Suplementy GIS', 'S', 'science', { name: 'Główny Inspektorat Sanitarny', tagline: 'Rejestr powiadomień o suplementach', color: '#1565c0', font: 'sans' },
    'Rejestr powiadomień', 'Suplementy diety, których sprzedaż zgłosili producenci. Wpis oznacza samo zgłoszenie.', 'Nazwa produktu', 'Nie ma powiadomienia o takim produkcie.', ['gis', 'suplement', 'rejestr', 'powiadom', 'diet']),
  reg('lekarze', 'rejestr.nil.org.pl', 'Rejestr lekarzy', 'L', 'science', { name: 'Naczelna Izba Lekarska', tagline: 'Centralny Rejestr Lekarzy', color: '#880e4f', font: 'sans' },
    'Znajdź lekarza', 'Każdy lekarz w Polsce ma numer prawa wykonywania zawodu i wpis w tym rejestrze.', 'Imię i nazwisko', 'W rejestrze nie ma lekarza o tym nazwisku.', ['lekarz', 'doktor', 'rejestr', 'izba', 'lekarsk']),
  reg('scholar', 'scholar.google.com/scholar', 'Google Scholar', 'S', 'science', { name: 'Google Scholar', color: '#4285f4', font: 'sans' },
    'Publikacje naukowe', 'Szukaj badań po temacie, tytule albo autorze.', 'Temat, tytuł albo autor', 'Żadna publikacja nie pasuje do tego zapytania.', ['scholar', 'badani', 'naukow', 'publikacj', 'artykul']),
]

export const REGISTRY_BY_ID = Object.fromEntries(REGISTRIES.map((r) => [r.id, r])) as Record<RegistryId, Registry>
export const registryAt = (path: string): Registry | undefined => REGISTRIES.find((r) => r.url === path || (r.url.split('/')[0] === path && !path.includes('facebook')))

/** Rejestry w wynikach Google (tło, zawsze widoczne). */
export const REGISTRY_RESULTS: SearchResult[] = REGISTRIES.map((r) => ({ url: r.url, title: `${r.heading} – ${r.site.name}`, snippet: r.intro, keywords: r.keywords }))
