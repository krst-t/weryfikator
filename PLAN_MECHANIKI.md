# Weryfikator: mechanika do zrobienia przed nowymi sprawami

Plan do wykonania w osobnym czacie, bez znajomości wcześniejszych rozmów. Wszystko, co trzeba wiedzieć, jest tutaj albo w plikach, do których prowadzą linki. Zadania wykonuj po kolei: późniejsze zależą od wcześniejszych. Po każdym zadaniu gra ma się budować i dać się w nią zagrać.

## Kontekst w pięciu zdaniach

Weryfikator to gra edukacyjna o sprawdzaniu informacji dla technikum i dorosłych (React 19, TypeScript, Vite, bez backendu). Gracz siedzi przy symulowanym Windowsie 11, dostaje od szefowej zgłoszenia w Komunikatorze redakcji, sprawdza je w symulowanym internecie w Edge (Google, Lens, TinEye, WHOIS, Wayback, Mapy, dane.gov.pl, profile) i w metadanych plików, a potem wydaje werdykt. Dowody zbiera **Narzędziem Wycinanie**: wycina fragment ekranu, wycinek trafia do teczki sprawy, a do werdyktu dołącza najwyżej 3 wycinki. Gra sprawdza, czy wycinek objął niewidoczną **kotwicę** w treści, i dopiero po werdykcie mówi, czy to był trafny dowód, fałszywy trop, czy wycinek bez znaczenia. Pula ma dziś 4 sprawy, a w [PLAN_SPRAWY.md](PLAN_SPRAWY.md) czeka 52 kolejnych. Ten plan przygotowuje mechanikę, żeby można je było dodawać bez przerabiania kodu.

Najważniejsze dokumenty:
- [PLAN_SPRAWY.md](PLAN_SPRAWY.md): zasady dowodów, werdykty, rodzaje kotwic, lista spraw. **Sekcja 1 to źródło zasad dla tego planu.**
- [PLAN.md](PLAN.md) i [README.md](README.md): założenia i struktura projektu. Uwaga: wzmianki o `EvidenceChip`, `EvidenceMark` i „przeciąganiu dowodów z narzędzi” są nieaktualne (zadanie 9).

## Stan kodu na start

Już działa (nie przerabiaj bez powodu):

| Co | Gdzie |
|---|---|
| Narzędzie Wycinanie: nakładka, zaznaczanie, odczyt tekstu, przycinanie ilustracji SVG, trafianie w kotwice | [src/os/snip/capture.ts](src/os/snip/capture.ts), [src/os/snip/SnipOverlay.tsx](src/os/snip/SnipOverlay.tsx) |
| Uruchamianie: ikona na pasku zadań i w Start (aplikacja `snip` bez okna), Ctrl+Shift+S, Print Screen, przycisk w panelu sprawy | [src/os/Desktop.tsx](src/os/Desktop.tsx), [src/os/apps.ts](src/os/apps.ts), `startSnip` w [src/os/os.ts](src/os/os.ts) |
| Niewidoczna kotwica w treści (`data-anchor`) | [src/game/Anchor.tsx](src/game/Anchor.tsx), pola `anchor`/`anchors` w [src/data/web/types.ts](src/data/web/types.ts) i w `Attachment` |
| Teczka sprawy i dowody werdyktu | [src/apps/messenger/CasePanel.tsx](src/apps/messenger/CasePanel.tsx), karta wycinka [src/game/ClipCard.tsx](src/game/ClipCard.tsx) |
| Stan gry: wycinki (`clips`), dołączone (`attached`), ocena wycinków (`judgeClips`), punkty (`EVIDENCE_POINTS`: trafny +30, błędny −20 i zaufanie −3) | [src/game/state.ts](src/game/state.ts) |
| Dowód sprawy wskazuje kotwice polem `anchors` (domyślnie `[id]`); `evidenceAt(case, anchor)` | [src/game/types.ts](src/game/types.ts), [src/data/cases/index.ts](src/data/cases/index.ts) |
| Ocena każdego wycinka w odpowiedzi szefowej | `Feedback` w [src/apps/messenger/Messenger.tsx](src/apps/messenger/Messenger.tsx) |

Reguła trafienia kotwicy (capture.ts): kotwica zajmuje ≥25% wycinka **i** (wycinek obejmuje ≥50% widocznej kotwicy **albo** ≥60% wycinka leży w kotwicy). Jeśli wycinek trafia w dwie różne kotwice, nie wskazuje żadnej. Kotwica przykryta innym oknem albo przewinięta poza widok się nie liczy.

## Zasady pracy

- Kod, komentarze i teksty w grze po polsku. Teksty dla gracza: krótkie zdania, zwykłe słowa, bez żargonu.
- Treść (sprawy, strony, wyniki) to dane w `src/data/`, a nie kod.
- Nic na ekranie nie może zdradzać, co jest dowodem: kotwice nie zmieniają wyglądu ani zachowania po najechaniu. To podstawowa zasada gry.
- Po każdym zadaniu: `npx tsc -b` i `npx oxlint` bez błędów, a od zadania 6 także `npx vitest run`.
- Commit po każdym zadaniu, na gałęzi roboczej, nie na `main`, chyba że właściciel zdecyduje inaczej.

## Jak sprawdzać w przeglądarce

- `npm run dev`, potem `http://localhost:5173/?screen=desktop&cases=powodz-kamieniec` (pomija ekrany startowe i ustala sprawy zmiany; id spraw z `src/data/cases/`). Pierwsza sprawa przychodzi po około 7 s.
- `&app=edge&url=kamieniec24.pl` otwiera od razu Edge pod adresem.
- W trybie deweloperskim panel sprawy ma rozwijaną listę „Tryb deweloperski: dowody tej sprawy” z kotwicami i przyciskiem „wytnij”, który dodaje trafiający wycinek bez szukania.
- Automatyczne klikanie: projekt nie ma Playwrighta. Można zainstalować `playwright-core` **poza repozytorium** (np. w folderze tymczasowym) i uruchomić zainstalowany Chrome przez `executablePath`. Wycinanie wywołuje się wtedy skrótem `Control+Shift+S` i przeciągnięciem myszy po prostokącie kotwicy (`[data-anchor="…"]`).

---

## Zadania

### 0. Punkt startowy
Sprawdź `git status`. Jeśli Wycinanie, kotwice i nowa punktacja (pliki z tabeli wyżej) nie są zacommitowane, zapytaj właściciela, czy je zacommitować, zanim zaczniesz.

### 1. Model danych spraw
Wszystkie zmiany typów naraz, żeby później nie migrować danych dwa razy. Zasady w [PLAN_SPRAWY.md](PLAN_SPRAWY.md), sekcja 1.

1. **Trzy poziomy oceny.** W `Evidence` zamień `relevant: boolean` na `grade: 'trafny' | 'slaby' | 'bledny'` i dodaj `reason: string` (jedno zdanie uzasadnienia, wymagane dla każdego poziomu).
   - Punkty: trafny +30, słaby 0, błędny −20 i zaufanie −3 (rozszerz `EVIDENCE_POINTS`).
   - Odpowiedź szefowej pokazuje przy każdym wycinku poziom („Trafny dowód”, „Słaby dowód”, „Fałszywy trop”), opis (`label`) i uzasadnienie (`reason`). Wycinek bez dowodu i powtórzony dowód mają dotychczasowe komunikaty.
   - „Przydałoby się też” wymienia tylko pominięte trafne dowody.
   - W `CaseResult` przy wycinku zapisz poziom, żeby podsumowanie zmiany mogło liczyć trafne, słabe i błędne.
2. **Teza.** Dodaj `claim: string` do `Case`: jedno zdanie, które gracz ocenia, np. „Sprawdź, czy ewakuacja naprawdę trwa”. Pokaż je w wiadomości szefowej ze zgłoszeniem (wyraźnie, osobną linią) i w nagłówku panelu sprawy pod tytułem.
3. **Werdykt Oszustwo.** Dodaj `'oszustwo'` do `Verdict` i `VERDICTS` w state.ts. Etykieta „Oszustwo”, podpowiedź „ktoś chce wyłudzić pieniądze, dane albo kliknięcie”. Kolejność na liście: Prawda, Fałsz, Manipulacja, Oszustwo, Satyra, Niepotwierdzone. Sprawdź style `v-…` w `messenger.css`.
4. **Powiązania między sprawami.** Dodaj do `Case`:
   - `related?: string[]`: sprawy, do których ta nawiązuje; ich treść w internecie jest widoczna razem z tą sprawą (zadanie 2);
   - `excludeWith?: string[]`: sprawy, których nie losujemy na tej samej zmianie (zadanie 3).
5. Przenieś 4 obecne sprawy na nowe pola. Na razie wystarczy mechanicznie (`relevant: true` → `'trafny'`, `false` → `'bledny'`, krótkie `reason`, `claim` z obecnej wiadomości). Pełna poprawka treści jest w zadaniu 7.

**Gotowe, gdy:** w grze widać tezę, sześć werdyktów, a w odpowiedzi szefowej poziom i uzasadnienie przy każdym wycinku; typy i lint przechodzą.

### 2. Trzy warstwy internetu i strona 404
Dziś [src/data/web/index.ts](src/data/web/index.ts) skleja na stałe treść wszystkich spraw (`CONTENT = [common, city, powodz, bon, bilety, koty]`), więc widać naraz dane wszystkich spraw. Docelowo widoczne są trzy warstwy:

1. **Tło miasta** (`common.ts`, `city.ts`): zawsze.
2. **Sprawa w toku i sprawy z jej `related`:** tylko one. Przed pierwszą sprawą i po końcu zmiany widać samo tło i wypełniacze. Po wysłaniu werdyktu treść sprawy jest widoczna do przyjścia następnej.
3. **Wyniki-wypełniacze:** stała lista, zawsze widoczna (zob. niżej).

Wykonanie:
- Przypisz treść do spraw, np. mapą `{ [caseId]: WebContent }` w index.ts albo polem `caseId` w `WebContent`. Tło i wypełniacze nie mają sprawy.
- Funkcje index.ts (`search`, `pageAt`, `lensMatches`, `tineyeMatches`, `whoisFor`, `archiveFor`, `profileAt`, `searchPlaces`, `searchDatasets`, `imageAt`, `imageByFile` itd.) mają działać na widocznym zbiorze. Proponowany sposób: kontekst React z widocznym internetem, zbudowany z `currentCaseId` i `related` w `GameProvider`, i hook `useWeb()` dla stron Edge. `route()` w [src/apps/edge/url.ts](src/apps/edge/url.ts) nie jest hookiem, więc dostaje widoczny internet jako argument. Zbiory dla danego zestawu spraw zapamiętuj (memo), żeby nie budować ich przy każdym renderze.
- Ukryta strona sprawy zachowuje się jak nieistniejąca (404, zob. niżej). Nie może zdradzać, że istnieje.
- **Wypełniacze:** nowy plik `src/data/web/filler.ts`, około 40 wyników wyszukiwania.
  - Słowa kluczowe pokrywają częste zapytania (miasto, Kamieniec, urząd, pogoda, wiadomości, sklep, bank, paczka, SMS, zdrowie, szkoła, autobus, ceny, praca), żeby prawie każde zapytanie zwracało też coś nieprzydatnego.
  - Treść neutralna i nudna: poradniki, ogłoszenia, katalogi firm, stare aktualności, fora o niczym. Różne daty, także sprzed lat.
  - Nie dotyczą tematu żadnej sprawy z [PLAN_SPRAWY.md](PLAN_SPRAWY.md) i nie mogą niczego potwierdzać ani obalać (żadnych powodzi, bonów, biletów, kotów, oszustw na paczki itd.).
  - Nie mają kotwic ani stron. Po kliknięciu pokazują 404.
- **Strona 404:** dziś adres bez strony pokazuje błąd DNS („nie można uzyskać dostępu”, `NotFoundPage` w [src/apps/edge/EdgePages.tsx](src/apps/edge/EdgePages.tsx)). Dodaj osobną stronę „404 – Nie znaleziono strony” w wyglądzie serwisu (nagłówek, kolor i czcionka z `siteOf`). Pokazuj ją, gdy host jest znany (ma serwis w `SITES` albo występuje w adresie jakiegokolwiek wyniku lub strony, także ukrytej), a strony brak. Błąd DNS zostaje dla zupełnie nieznanych hostów.

**Gotowe, gdy:** przy `?cases=powodz-kamieniec` zapytanie „bon energetyczny” nie zwraca treści sprawy z bonem, „kamieniec” zwraca tło, wypełniacze i wyniki powodzi, a kliknięty wypełniacz pokazuje 404 w wyglądzie serwisu. Wycinanie i kotwice działają jak wcześniej.

### 3. Losowanie zmiany
`pickShift` w [src/game/state.ts](src/game/state.ts) pilnuje dziś tylko około 30% spraw prawdziwych i kolejności od łatwych. Dodaj zasady z [PLAN_SPRAWY.md](PLAN_SPRAWY.md), sekcja 1, „Zestaw spraw na jedną zmianę”:
- najwyżej 2 Oszustwa na zmianę;
- co najmniej jedna Satyra, Niepotwierdzone albo Fałsz, jeśli są w puli;
- żadna para z `excludeWith` (np. sprawa 49 i powódź);
- bez dwóch spraw z tym samym głównym haczykiem: pierwszy element `tags`;
- pierwsza sprawa łatwa (`difficulty: 1`).

Gdy w małej puli nie da się spełnić wszystkiego, zasady ustępują w odwrotnej kolejności (najpierw haczyki, na końcu limit Oszustw), a losowanie nie może się zawiesić. `?cases=` nadal ma pierwszeństwo.

**Gotowe, gdy:** testy z zadania 6 losują zmianę na sztucznej puli wiele razy (z ustalonym `rand`) i każda zmiana spełnia zasady.

### 4. Kotwica „brak”
Niektóre dowody to brak wyników, np. „w rejestrze lekarzy nie ma takiej osoby”. Dowodem jest widoczny komunikat o braku.
- W `WebContent` dodaj `absences?: { anchor: string; tool: 'google' | …; keywords: string[] }[]`.
- Gdy zapytanie pasuje do `keywords` (te same zasady co przy wynikach: początki słów po `fold`), a narzędzie nie ma wyników, komunikat „Brak wyników dla: …” jest opakowany w `<Anchor anchor={…}>`. Ten sam komunikat bez pasującego wpisu nie ma kotwicy.
- Na start Google i dane.gov.pl. Inne narzędzia dodasz razem z ich sprawami.
- Komunikat braku podlega warstwom z zadania 2: `absences` sprawy działają tylko, gdy jej treść jest widoczna.

**Gotowe, gdy:** testowa sprawa (może być w teście jednostkowym) ma dowód z kotwicą braku, a wycinek komunikatu trafia w kotwicę.

### 5. Kotwica „obszar obrazu”
Dowodem bywa fragment ilustracji, np. dłoń z sześcioma palcami.
- Kotwice obszarów przypisz do ilustracji: `ART_ANCHORS: Partial<Record<ArtId, { anchor: string; box: [x, y, w, h] }[]>>` w układzie rysunku 400 × 250 ([src/data/artSize.ts](src/data/artSize.ts)).
- `Art` w [src/data/art.tsx](src/data/art.tsx) rysuje dla nich przezroczyste `<rect data-anchor=… fill="none" pointer-events="none">` tylko w pełnym widoku (nie w przyciętym podglądzie wycinka, czyli gdy nie ma `box`).
- W [capture.ts](src/os/snip/capture.ts) sprawdzanie widoczności (`shownAt`) dla kotwicy wewnątrz `svg` musi badać sam `svg`, bo `elementFromPoint` nie zwraca elementów z `pointer-events: none`.
- Tę samą ilustrację widać w kilku miejscach (zgłoszenie w Komunikatorze, strona, Zdjęcia, Lens). Kotwica działa wszędzie, gdzie ilustracja jest w pełnym widoku.

**Gotowe, gdy:** kotwica obszaru na ilustracji `flood` trafia przy wycięciu tego fragmentu w Komunikatorze i w aplikacji Zdjęcia, a nie trafia przy wycięciu całego zdjęcia.

### 6. Testy (Vitest)
Dodaj Vitest jako zależność deweloperską i skrypt `"test": "vitest run"`. Testy:
- **Kotwice:** każda kotwica z `anchors` każdego dowodu (albo `id`, gdy brak `anchors`) istnieje w danych. Zbierz kotwice ze wszystkich miejsc: wyniki, bloki stron (także w kopiach Wayback), WHOIS, archiwum, profile, Lens, TinEye, dane.gov.pl, załączniki spraw, `absences`, `ART_ANCHORS`. Kotwica dowodu musi leżeć w treści tej sprawy, jej `related` albo tła.
- **Sprawy:** unikalne id spraw i dowodów; `claim` i `reason` niepuste; `related` i `excludeWith` wskazują istniejące sprawy; liczba dowodów: 3–4 trafne, 1–2 słabe, co najmniej 2 błędne (zasada 4). Ten test włącz po zadaniu 7.
- **Wypełniacze:** nie mają kotwic ani stron.
- **Warstwy:** zbiór widoczny dla sprawy nie zawiera wyników ani stron innych spraw (poza `related`).
- **Punkty:** `judgeClips` i `computeResult` (powtórzony dowód liczy się raz, wycinek bez dowodu daje 0, wartości z `EVIDENCE_POINTS`).
- **Losowanie:** zasady z zadania 3.

**Gotowe, gdy:** `npx vitest run` przechodzi, a usunięcie dowolnej kotwicy z danych powoduje czerwony test.

### 7. Poprawa 4 obecnych spraw
Według [PLAN_SPRAWY.md](PLAN_SPRAWY.md), sekcja 4. Te sprawy będą wzorem dla kolejnych 52, więc trzeba je zrobić starannie:
- każda dostaje 3–4 trafne, 1–2 słabe i co najmniej 2 błędne dowody z uzasadnieniem oraz tezę;
- powódź: Street View ul. Rynkowej jako błędny, profil Grzegorza Wolnego jako słaby, odczyt wodowskazu z 17.12 jako trafny; zdjęcie z posta bez daty wykonania (Facebook usuwa metadane), datę pokaże oryginał z artykułu Kamieniec24; poprawiony opis dowodu z komunikatem urzędu;
- bon: werdykt Oszustwo, nowe błędne dowody (kłódka, prawdziwy dodatek mieszkaniowy);
- bilety: data uchwały 26.11.2026 (czwartek) zamiast 28.11;
- koty: prawdziwy regulamin przewozu zwierząt jako trafny, petycja zostaje błędnym;
- kotwice dostają nazwy opisujące treść w formacie `narzędzie:obiekt:pole` (np. `whois:kamieniec-info24.pl:created`), a dowody wskazują je w `anchors`;
- treść spraw nie może być widoczna z poziomu stron tła (zasada „strony główne nie podpowiadają rozwiązań”).

**Gotowe, gdy:** testy z zadania 6 przechodzą w pełni, a każdą sprawę da się rozwiązać w grze co najmniej dwiema drogami, bez trybu deweloperskiego.

### 8. Drobne poprawki Wycinania
- W tekście wycinka nie mogą się pojawiać litery z awatarów i ikon (np. „U”, „K” przy wynikach Google). Oznacz elementy dekoracyjne atrybutem `data-snip-ignore` albo pomijaj elementy z `aria-hidden`; `captureLines` już pomija `data-snip-ignore`.
- Dymek „Wycinek dodany do teczki” nie może przykrywać treści przy następnym wycinku. Niech zamyka się po około 3 s albo znika, gdy zaczyna się kolejne wycinanie.
- Samouczek: po pierwszym wycinku w zmianie szefowa pisze jedną wiadomość, np. „Masz wycinek w teczce. Dołącz go do werdyktu przyciskiem «Dołącz» albo przeciągnij”. Tylko raz na zmianę.

### 9. Dokumentacja
- [README.md](README.md), sekcja „Struktura”: zamiast `EvidenceChip`/`EvidenceMark` opisz `Anchor`, `ClipCard`, `src/os/snip/`, `filler.ts` i warstwy internetu.
- [PLAN.md](PLAN.md): w tabeli „Decyzje” punkty za dowody (trafny +30, słaby 0, błędny −20 i zaufanie −3, wycinek bez dowodu 0). W „Etapach” Komunikator i Edge opisane z Wycinaniem zamiast przeciągania dowodów.
- [PLAN_SPRAWY.md](PLAN_SPRAWY.md): w sekcji 5 oznacz etap 1 jako zrobiony.

## Po zakończeniu
Przed dodawaniem nowych spraw właściciel chce przetestować grę z kimś z grupy docelowej (technikum), głównie zrozumiałość Wycinania i tolerancję trafienia. Potem etap 2 z [PLAN_SPRAWY.md](PLAN_SPRAWY.md): najpierw 3 sprawy próbne (39, 37, 51), dalej paczki po około 5.

## Poza zakresem tego planu
Nowe sprawy, nowe narzędzia (poczta, telefon, rejestry itd.), kotwice warunkowe i pary wycinków. Przychodzą razem ze sprawami, które ich potrzebują (sekcja 5 w [PLAN_SPRAWY.md](PLAN_SPRAWY.md)).
