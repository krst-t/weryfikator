# Weryfikator: aktualne założenia

Pierwotny plan i rozmowa, w której powstał, są w [PLAN_GRY_rozmowa.md](PLAN_GRY_rozmowa.md). Poniżej decyzje, które go zmieniają (17.12.2026).

## Decyzje

| Temat | Decyzja |
|---|---|
| Gracze | technikum i dorośli |
| Presja czasu | tak (licznik wirusowości) |
| Sprawy | mniej na jedną rozgrywkę (6), losowane z dużej puli (cel: 40 lub więcej), żeby rozgrywki się nie powtarzały |
| Realizm | narzędzia, strony i system mają **prawdziwe nazwy i wygląd**, żeby po grze łatwo było używać ich naprawdę |
| Redakcja i sprawy | fikcyjne (Sprawdzam.net, osoby i wydarzenia) |
| Miejsce spraw | Kamieniec Nadrzeczny i cała Polska; prawdziwe instytucje tylko jako neutralne źródła |
| Tematy | codzienne i lokalne, oszustwa, podejrzane sklepy i reklamy, SMS-y i e-maile z linkami, zdrowie i nauka, polityka i społeczeństwo |
| Dowody | duża pula z wieloma mylącymi; trzy poziomy: trafny +30, słaby 0, błędny −30 i spadek zaufania |

Lista 50 nowych spraw (do akceptacji), haczyki i narzędzia do dodania: [PLAN_SPRAWY.md](PLAN_SPRAWY.md).

## Aplikacje

1. **Microsoft Edge** z prawdziwymi serwisami (symulowanymi offline):
   - wyszukiwarka Google
   - wyszukiwanie obrazem: Google Lens, TinEye
   - sprawdzanie domen: WHOIS
   - archiwum: Wayback Machine (web.archive.org)
   - analizator profili: profile autorów w serwisach społecznościowych (Facebook, X) z historią konta
   - mapa: Google Maps / Street View
   - baza danych publicznych: dane.gov.pl (zbiory IMGW, GUS, urzędu miasta, przewoźnika)
2. **Komunikator redakcji**, osobna aplikacja: przychodzą do niej zgłoszenia, gracz przeciąga do niej dowody i wydaje werdykt.
3. **Zdjęcia zapisuje gracz:** zgłoszone zdjęcie nie trafia na dysk samo. W Komunikatorze nie da się go zapisać, trzeba otworzyć wpis w Edge (adres jest w zgłoszeniu), kliknąć obraz prawym przyciskiem → „Zapisz obraz jako…” i wybrać folder oraz nazwę w oknie zapisu.
4. **Metadane jak w Windows:** w Eksploratorze plików prawy przycisk → Właściwości → karta Szczegóły.

## Etapy

- [x] Struktura projektu, ekran startowy, ekran gry (pulpit Windows 11 bez działających aplikacji)
- [x] Zasobnik systemowy: szybkie ustawienia (Wi-Fi z listą sieci, Bluetooth, tryb samolotowy, jasność, głośność…), centrum powiadomień z kalendarzem i Fokusem, ukryte ikony, powiadomienia (toast). Stan sieci (`online`) jest gotowy dla Edge
- [x] Menedżer okien: otwieranie, przesuwanie, zmiana rozmiaru, przyciąganie do połowy/części ekranu, minimalizowanie, maksymalizowanie, zamykanie. Okna mają na razie zastępczą zawartość; aplikacje podłącza się w `src/apps/AppContent.tsx`
- [x] Menu prawego przycisku na pasku zadań: pusty pasek, ikony aplikacji (przypinanie, zamykanie okien), przycisk Start
- [x] Komunikator redakcji: zgłoszenia od szefowej, panel sprawy (licznik udostępnień i czasu, dowody przeciągane z narzędzi, najwyżej 3, werdykt), ocena z wyjaśnieniem i punktami, podsumowanie zmiany. Pula ma na razie 4 sprawy. Panel „Tryb deweloperski” (tylko `npm run dev`) pozwala dołączyć dowody bez szukania. Narzędzia pokazują dowód komponentem `EvidenceChip` (`src/game/EvidenceChip.tsx`)
- [x] Microsoft Edge: karty, pasek adresu (adres albo zapytanie), wstecz/dalej/odśwież, strony błędów (brak internetu, zły adres). Google: strona główna i wyniki wyszukiwania. Google Lens: obraz przeciągnięty z Eksploratora lub Zdjęć, wskazany oknem „Otwórz” albo adresem obrazu / ścieżką pliku, dokładne dopasowania z datami. Prawy przycisk na obrazie: menu jak w Edge (otwórz obraz w nowej karcie, zapisz obraz jako…, kopiuj adres), prawy przycisk na stronie: wstecz, dalej, odśwież. Strony serwisów miasta i spraw budowane z danych (`src/data/web/`). Dowody na stronach i w wynikach przeciąga się do panelu sprawy (`EvidenceMark`). Adres artykułu w zgłoszeniu otwiera się w Edge
- [x] Eksplorator plików: Strona główna (Szybki dostęp, Ostatnie), Ten komputer, foldery użytkownika, Kosz; widok Szczegóły i Duże ikony, sortowanie, wyszukiwanie, historia, menu prawego przycisku. Pliki pojawiają się na dysku dopiero po zapisie z Edge (okno „Zapisz jako” z wyborem folderu i nazwy, pytanie o zastąpienie istniejącego pliku). Okno Właściwości (Ogólne, Zabezpieczenia, Szczegóły z metadanymi EXIF, Poprzednie wersje); pole metadanych może być dowodem (`evidence` w załączniku sprawy). Dwuklik otwiera zdjęcie w aplikacji Zdjęcia, a plik tekstowy w Notatniku. Plik z Eksploratora można przeciągnąć do Google Lens albo skopiować jego ścieżkę i wkleić w Lens. Zmiana nazwy przy zapisie nie psuje wyszukiwania: Lens i TinEye rozpoznają obraz po treści (ilustracji), nie po nazwie pliku
- [x] Pozostałe serwisy w Edge, wszystkie z danych w `src/data/web/` (tło miasta w `city.ts`, reszta w plikach spraw). Pasek ulubionych i nowa karta prowadzą do każdego z nich, Google też je znajduje:
  - WHOIS (whois.com): data rejestracji, abonent, rejestrator, serwery nazw, surowe dane; pola mogą być dowodem
  - Wayback Machine: kalendarz kopii adresu z podsumowaniem („Zapisano N razy…”, może być dowodem), podgląd kopii z paskiem archiwum (poprzednia/następna), brak kopii z podpowiedzią domeny
  - TinEye: obraz z pliku, okna „Otwórz”, adresu albo przeciągnięty; wyniki z datą pierwszego znalezienia, sortowanie od najstarszego
  - Mapy Google: plan miasta z pinezkami, wyszukiwanie miejsc, karta miejsca, Street View z datą zdjęcia
  - dane.gov.pl: wyszukiwarka zbiorów, tabela danych z dostawcą i datą aktualizacji (wiersz może być dowodem)
  - profile w serwisach społecznościowych (Facebook, X): informacje, przejrzystość konta, ostatnie wpisy. Nazwa autora w zgłoszeniu, we wpisie i w komentarzach otwiera profil
  - wszystkie dowody obecnych 4 spraw da się zdobyć w grze, bez trybu deweloperskiego
- [ ] Pula spraw (cel: 40), presja czasu i punktacja, zapis postępu
