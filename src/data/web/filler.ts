import type { SearchResult, WebContent } from './types'

/**
 * Wyniki-wypełniacze: zwykłe, nieprzydatne wyniki wyszukiwania, widoczne niezależnie od sprawy.
 * Dzięki nim prawie każde zapytanie zwraca też coś bez związku ze sprawą.
 *
 * Zasady (PLAN_MECHANIKI.md, zadanie 2):
 * - treść neutralna i nudna: poradniki, ogłoszenia, katalogi firm, stare aktualności, fora o niczym;
 * - nie dotyczą tematu żadnej sprawy z PLAN_SPRAWY.md i niczego nie potwierdzają ani nie obalają;
 * - nie mają kotwic ani stron: po kliknięciu pokazują 404 w wyglądzie serwisu.
 */

const r = (url: string, title: string, snippet: string, date: string | undefined, keywords: string[]): SearchResult => ({
  url,
  title,
  snippet,
  date,
  keywords,
})

export const filler: WebContent = {
  sites: [
    { host: 'poradnikdomowy.pl', name: 'Poradnik Domowy', tagline: 'Porady na co dzień', color: '#2e7d6b', font: 'sans' },
    { host: 'katalogfirm-kamieniec.pl', name: 'Katalog Firm Kamieniec', tagline: 'Firmy i usługi w powiecie', color: '#5d6d7e', font: 'sans' },
    { host: 'forum.kamieniec.info', name: 'Forum Kamieniec.info', tagline: 'Forum mieszkańców', color: '#4a6b3a', font: 'sans' },
    { host: 'zdrowiewdomu.pl', name: 'Zdrowie w Domu', tagline: 'Proste porady o zdrowym życiu', color: '#3a7bd5', font: 'sans' },
    { host: 'karieranastart.pl', name: 'Kariera na Start', tagline: 'Poradnik dla szukających pracy', color: '#8e44ad', font: 'sans' },
    { host: 'historia-kamienca.pl', name: 'Historia Kamieńca', tagline: 'Strona miłośników dziejów miasta', color: '#7b5e3b', font: 'serif' },
    { host: 'ogrodnikamator.pl', name: 'Ogrodnik Amator', tagline: 'Blog o ogrodzie i działce', color: '#558b2f', font: 'sans' },
    { host: 'sp2.kamieniec.edu.pl', name: 'Szkoła Podstawowa nr 2 w Kamieńcu', color: '#1565c0', font: 'sans' },
    { host: 'biblioteka.kamieniec.pl', name: 'Miejska Biblioteka Publiczna', tagline: 'Kamieniec Nadrzeczny', color: '#6d4c41', font: 'serif' },
    { host: 'kodypocztowe.info', name: 'Kody pocztowe', color: '#c62828', font: 'sans' },
  ],
  results: [
    // miasto i Kamieniec
    r('historia-kamienca.pl/herb', 'Herb Kamieńca Nadrzecznego – skąd się wziął kamienny most?', 'Najstarsza pieczęć miasta pochodzi z XV wieku. Opisujemy, jak zmieniał się herb i co oznaczają jego kolory.', '3 mar 2014', ['kamien', 'nadrzecz', 'miast', 'herb', 'histori']),
    r('historia-kamienca.pl/kasa-oszczednosci', 'Dawna Kasa Oszczędności przy ul. Długiej – fotografie z lat 30.', 'Budynek dawnej kasy miejskiej przetrwał wojnę. Dziś mieści się w nim sklep z artykułami papierniczymi.', '11 lis 2016', ['kamien', 'bank', 'kasa', 'histori', 'dlug', 'miast']),
    r('kodypocztowe.info/kamieniec-nadrzeczny', 'Kamieniec Nadrzeczny – kody pocztowe, lista ulic', 'Kody pocztowe dla wszystkich ulic miasta Kamieniec Nadrzeczny. Wyszukaj ulicę, aby poznać kod.', undefined, ['kamien', 'nadrzecz', 'kod', 'poczt', 'ulic', 'miast', 'paczk', 'adres']),
    r('katalogfirm-kamieniec.pl/hydraulicy', 'Hydraulicy – Kamieniec Nadrzeczny i okolice | Katalog Firm', 'Lista 14 firm hydraulicznych z powiatu kamienieckiego. Telefony, adresy i godziny pracy.', '2 lut 2022', ['kamien', 'hydraulik', 'firm', 'uslug', 'katalog', 'naprawa']),
    r('katalogfirm-kamieniec.pl/zegarmistrz', 'Zegarmistrz Kamieniec Nadrzeczny – naprawa zegarków', 'Pracownia zegarmistrzowska przy ul. Ratuszowej. Wymiana baterii, pasków i szkiełek.', '19 cze 2020', ['kamien', 'zegar', 'naprawa', 'firm', 'uslug', 'katalog', 'sklep']),
    r('forum.kamieniec.info/watek/gdzie-dobra-pizza', 'Gdzie w Kamieńcu jest dobra pizza? – Forum Kamieniec.info', '„Na Starym Mieście jest kilka miejsc” · „zależy, jaką lubisz” · 37 odpowiedzi', '8 wrz 2018', ['kamien', 'pizza', 'jedzeni', 'forum', 'restaurac', 'miast']),
    r('forum.kamieniec.info/watek/parking-przy-dworcu', 'Parking przy dworcu – ile miejsc? – Forum Kamieniec.info', '„rano zawsze zajęte” · „lepiej przyjść pieszo” · 12 odpowiedzi', '14 maj 2021', ['kamien', 'parking', 'dworzec', 'dworc', 'forum', 'pociag']),
    r('forum.kamieniec.info/watek/kaloryfery-w-bloku', 'Zimne kaloryfery w bloku – do kogo dzwonić? – Forum', '„najpierw do administracji” · „u nas odpowietrzyli i pomogło” · 9 odpowiedzi', '3 lis 2019', ['kamien', 'kaloryfer', 'ogrzewan', 'blok', 'forum', 'mieszkan', 'zim']),
    r('kamieniec24.pl/2022/06/11/plac-zabaw-polna', 'Nowy plac zabaw przy ul. Polnej już otwarty', 'Dzieci mają do dyspozycji huśtawki, piaskownicę i zjeżdżalnię. Plac jest czynny od świtu do zmroku.', '11 cze 2022', ['kamien', 'plac', 'zabaw', 'dziec', 'wiadomosc', 'miast', 'poln']),
    r('kamieniec24.pl/2023/02/05/turniej-szachowy', 'Turniej szachowy juniorów w domu kultury. Wygrała 11-letnia Zosia', 'W turnieju zagrało 46 dzieci z całego powiatu. Kolejna edycja odbędzie się jesienią.', '5 lut 2023', ['kamien', 'szach', 'turniej', 'dziec', 'wiadomosc', 'kultur', 'sport']),
    r('kamieniec24.pl/2019/09/02/remont-chodnika', 'Remont chodnika na ul. Ogrodowej potrwa dwa tygodnie', 'Piesi muszą korzystać z drugiej strony ulicy. Prace prowadzi miejska spółka drogowa.', '2 wrz 2019', ['kamien', 'remont', 'chodnik', 'ulic', 'wiadomosc', 'drog', 'ogrodow']),
    r('biblioteka.kamieniec.pl/godziny-otwarcia', 'Godziny otwarcia – Miejska Biblioteka Publiczna w Kamieńcu', 'Wypożyczalnia dla dorosłych: pon.–pt. 10:00–18:00, sob. 9:00–13:00. Czytelnia czynna w te same dni.', '1 wrz 2020', ['kamien', 'bibliotek', 'ksiaz', 'godzin', 'otwarci', 'czyteln', 'kultur']),
    r('biblioteka.kamieniec.pl/klub-ksiazki', 'Dyskusyjny Klub Książki – spotkania w każdy drugi wtorek miesiąca', 'Zapraszamy dorosłych czytelników. W tym miesiącu rozmawiamy o powieściach przygodowych.', '7 paź 2021', ['kamien', 'bibliotek', 'ksiaz', 'klub', 'spotkan', 'kultur']),
    // urząd
    r('www.kamieniec.gov.pl/sprawy/dowod-osobisty', 'Dowód osobisty – jak złożyć wniosek? | Urząd Miasta', 'Wniosek złożysz w urzędzie albo przez internet. Potrzebne jest aktualne zdjęcie. Dowód odbierasz osobiście.', undefined, ['kamien', 'urzad', 'dowod', 'osobist', 'wniosek', 'sprawy', 'dokument']),
    r('www.kamieniec.gov.pl/sprawy/usc-godziny', 'Urząd Stanu Cywilnego – godziny pracy w okresie wakacji', 'W lipcu i sierpniu USC przyjmuje interesantów od 8:00 do 14:00. W czwartki do 16:00.', '28 cze 2023', ['kamien', 'urzad', 'usc', 'stanu', 'cywil', 'godzin', 'slub']),
    r('www.kamieniec.gov.pl/sprawy/odpady-harmonogram', 'Harmonogram odbioru odpadów wielkogabarytowych – 2024', 'Stare meble i duże przedmioty wystaw przed posesję w dniu odbioru do godziny 6:00.', '15 sty 2024', ['kamien', 'urzad', 'odpad', 'smiec', 'mebl', 'harmonogram', 'miast']),
    // pogoda i ogród
    r('kamieniec24.pl/2023/08/11/pogoda-weekend', 'Pogoda na weekend: ciepło, wieczorem możliwe przelotne opady', 'W sobotę do 27 stopni, w niedzielę nieco chłodniej. Wiatr słaby.', '11 sie 2023', ['pogod', 'kamien', 'weekend', 'prognoz', 'temperatur', 'wiadomosc']),
    r('ogrodnikamator.pl/grudzien-w-ogrodzie', 'Grudzień w ogrodzie: co zrobić przed mrozami', 'Okryj róże, wyczyść narzędzia i schowaj węże ogrodowe. Krótka lista prac na zimę.', '4 gru 2020', ['ogrod', 'pogod', 'mroz', 'zim', 'grudni', 'dzialk', 'rosl']),
    r('ogrodnikamator.pl/pomidory-na-balkonie', 'Pomidory na balkonie – które odmiany wybrać?', 'Najlepiej rosną odmiany koktajlowe. Doniczka musi mieć co najmniej 10 litrów.', '22 kwi 2019', ['ogrod', 'pomidor', 'balkon', 'warzyw', 'rosl', 'dzialk']),
    r('poradnikdomowy.pl/termometr-za-oknem', 'Jak zawiesić termometr za oknem, żeby dobrze mierzył?', 'Termometr powinien wisieć w cieniu, z dala od ściany i parapetu. Wyjaśniamy dlaczego.', '9 lis 2017', ['pogod', 'termometr', 'temperatur', 'okn', 'porad']),
    // wiadomości, sklep, ceny
    r('poradnikdomowy.pl/czytanie-wiadomosci-rano', 'Czy czytanie wiadomości rano psuje humor? Kilka prostych nawyków', 'Zamiast zaczynać dzień od telefonu, zjedz śniadanie i wyjdź na krótki spacer.', '30 sty 2021', ['wiadomosc', 'news', 'nawyk', 'porad', 'telefon']),
    r('poradnikdomowy.pl/lista-zakupow', 'Lista zakupów na tydzień – jak ją ułożyć i nie kupować za dużo', 'Zaplanuj posiłki, sprawdź lodówkę i zapisz produkty według działów w sklepie.', '6 mar 2020', ['sklep', 'zakup', 'lista', 'porad', 'cen', 'oszczedz']),
    r('poradnikdomowy.pl/deska-do-krojenia', 'Jak dbać o drewnianą deskę do krojenia', 'Myj ją ręcznie, nie mocz długo w wodzie i raz w miesiącu natrzyj olejem.', '17 lip 2018', ['sklep', 'kuchn', 'deska', 'porad', 'drewn']),
    r('katalogfirm-kamieniec.pl/sklepy-papiernicze', 'Sklepy papiernicze – Kamieniec Nadrzeczny | Katalog Firm', 'Zeszyty, przybory i druk dokumentów. 5 sklepów w mieście, w tym jeden czynny w soboty do 15:00.', '13 sie 2022', ['sklep', 'kamien', 'papiernicz', 'katalog', 'firm', 'szkol', 'zeszyt']),
    r('poradnikdomowy.pl/strojenie-pianina', 'Ile kosztuje strojenie pianina? Ceny w 2021 roku', 'Strojenie trwa około półtorej godziny. Cena zależy od stanu instrumentu i dojazdu.', '12 maj 2021', ['cen', 'koszt', 'pianin', 'instrument', 'muzyk', 'uslug']),
    r('poradnikdomowy.pl/wymiana-zamka', 'Wymiana zamka w drzwiach – ceny usług i porady', 'Zwykła wkładka kosztuje od kilkudziesięciu złotych. Podpowiadamy, jak zmierzyć ją przed zakupem.', '25 paź 2019', ['cen', 'koszt', 'zamek', 'zamk', 'drzwi', 'uslug', 'porad', 'sklep']),
    // bank, paczka, SMS
    r('poradnikdomowy.pl/iban-co-to-jest', 'Co to jest IBAN? Z czego składa się numer rachunku', 'Polski numer rachunku ma 26 cyfr. Wyjaśniamy, co oznaczają pierwsze dwie i kolejne osiem.', '20 lut 2018', ['bank', 'iban', 'rachun', 'konto', 'numer', 'porad']),
    r('historia-kamienca.pl/pierwszy-bankomat', 'Pierwszy bankomat w Kamieńcu stanął w 1996 roku', 'Wspomnienia mieszkańców: kolejki, karty z paskiem i instrukcja przyklejona na ścianie.', '8 sty 2015', ['bank', 'bankomat', 'kamien', 'histori', 'wspomnien']),
    r('poradnikdomowy.pl/jak-zapakowac-paczke', 'Jak zapakować paczkę, żeby nic się nie zniszczyło', 'Użyj sztywnego kartonu, wypełnij puste miejsca papierem i oklej rogi taśmą.', '14 lis 2020', ['paczk', 'przesylk', 'karton', 'pakowan', 'porad', 'poczt']),
    r('poradnikdomowy.pl/sms-zyczenia', 'Krótkie życzenia na SMS – 30 pomysłów na różne okazje', 'Życzenia urodzinowe, imieninowe i z okazji nowej pracy. Wybierz i wyślij.', '2 cze 2019', ['sms', 'zyczeni', 'wiadomosc', 'telefon', 'urodzin']),
    r('poradnikdomowy.pl/dzwonek-telefonu', 'Jak ustawić własny dzwonek i dźwięk SMS w telefonie', 'Krok po kroku dla telefonów z Androidem. Zajmie to mniej niż minutę.', '28 sie 2017', ['sms', 'telefon', 'dzwonek', 'dzwiek', 'porad', 'ustawien']),
    // zdrowie
    r('zdrowiewdomu.pl/kregoslup-przy-biurku', 'Pięć ćwiczeń na kręgosłup przy biurku', 'Co godzinę wstań, przeciągnij się i zrób kilka skłonów. Opisujemy proste ćwiczenia.', '3 kwi 2020', ['zdrow', 'kregoslup', 'cwiczen', 'biurk', 'prac', 'plec']),
    r('zdrowiewdomu.pl/jak-sie-wysypiac', 'Jak się wysypiać? 7 prostych porad', 'Kładź się o stałej porze, wietrz sypialnię i odłóż telefon na godzinę przed snem.', '16 wrz 2021', ['zdrow', 'sen', 'snu', 'wysypia', 'porad', 'zmeczen']),
    r('zdrowiewdomu.pl/spacer-codziennie', 'Codzienny spacer: ile kroków wystarczy?', 'Nie trzeba od razu 10 tysięcy. Liczy się regularność i tempo, w którym da się rozmawiać.', '9 maj 2022', ['zdrow', 'spacer', 'krok', 'ruch', 'aktywn']),
    // szkoła
    r('sp2.kamieniec.edu.pl/historia', 'Historia szkoły – Szkoła Podstawowa nr 2 w Kamieńcu Nadrzecznym', 'Szkoła działa od 1958 roku. W 2008 roku obchodziliśmy 50-lecie i otrzymaliśmy sztandar.', undefined, ['szkol', 'kamien', 'histori', 'podstaw', 'uczni']),
    r('sp2.kamieniec.edu.pl/kolo-szachowe', 'Koło szachowe – zapisy na nowy rok szkolny', 'Zajęcia dla uczniów klas 4–8 w bibliotece szkolnej. Zapisy u wychowawcy.', '4 wrz 2023', ['szkol', 'szach', 'kolo', 'zajec', 'uczni', 'zapis']),
    r('poradnikdomowy.pl/biurko-ucznia', 'Jak urządzić biurko ucznia – światło, krzesło, porządek', 'Lampa powinna stać po przeciwnej stronie ręki, którą dziecko pisze.', '21 sie 2019', ['szkol', 'uczni', 'biurk', 'nauk', 'porad', 'dziec']),
    // autobus i komunikacja
    r('kamieniec24.pl/2021/03/15/przystanek-torowa', 'Przystanek przy ul. Torowej przeniesiony o 50 metrów', 'Zmiana jest związana z budową nowej zatoki. Rozkład jazdy się nie zmienia.', '15 mar 2021', ['autobus', 'przystan', 'kamien', 'torow', 'komunikac', 'mpk', 'wiadomosc']),
    r('forum.kamieniec.info/watek/aplikacja-rozklad', 'Jaka aplikacja z rozkładem jazdy jest najlepsza? – Forum', '„ja sprawdzam na przystanku” · „ta od MPK działa ok” · 6 odpowiedzi', '27 lis 2018', ['autobus', 'rozklad', 'aplikac', 'forum', 'komunikac', 'mpk', 'tramwaj']),
    // praca
    r('karieranastart.pl/jak-napisac-cv', 'Jak napisać CV? Wzór i najczęstsze błędy', 'Jedna strona wystarczy. Zacznij od doświadczenia, a zainteresowania wpisz na końcu.', '10 sty 2019', ['prac', 'cv', 'zyciorys', 'rekrutac', 'porad']),
    r('karieranastart.pl/rozmowa-kwalifikacyjna', 'Rozmowa kwalifikacyjna – 10 pytań, które często padają', 'Przygotuj krótką odpowiedź na pytanie o mocne strony i o to, dlaczego chcesz zmienić pracę.', '18 paź 2020', ['prac', 'rozmow', 'kwalifikac', 'rekrutac', 'porad']),
    r('karieranastart.pl/pierwsza-praca', 'Pierwsza praca po szkole – od czego zacząć?', 'Praktyki, staże i wolontariat też się liczą. Wpisz je do CV.', '6 cze 2022', ['prac', 'pierwsz', 'szkol', 'staz', 'praktyk', 'mlod']),
  ],
}
