# Weryfikator

Edukacyjna gra o weryfikowaniu informacji w sieci. Gracz pracuje jako fact-checker na komputerze, który wygląda i działa jak Windows 11. Do sprawdzania zgłoszeń używa narzędzi o prawdziwych nazwach i wyglądzie.

Aktualne założenia gry są w [PLAN.md](PLAN.md).

## Uruchomienie

```bash
npm install
npm run dev      # tryb deweloperski: http://localhost:5173
npm run build    # wersja do udostępnienia: folder dist/
npm test         # testy (Vitest): kotwice dowodów, sprawy, warstwy internetu, punkty, losowanie
```

W trybie deweloperskim można od razu otworzyć wybrany ekran:

- `?screen=menu|boot|lock|desktop`
- `?screen=desktop&ui=start|quick|wifi|calendar|hidden|ctx` otwiera od razu: menu Start, szybkie ustawienia, listę sieci Wi-Fi, centrum powiadomień z kalendarzem, ukryte ikony albo menu kontekstowe
- `?screen=desktop&app=edge,explorer` otwiera od razu okna podanych aplikacji (id z `src/os/apps.ts`)
- `?cases=powodz-kamieniec,bon-energetyczny` ustala sprawy zmiany (id z `src/data/cases/`) zamiast je losować
- `?screen=desktop&app=edge&url=kamieniec24.pl` otwiera Edge od razu pod podanym adresem

## Struktura

```
src/
  App.tsx              przepływ ekranów: menu gry → rozruch → blokada/logowanie → pulpit
  screens/             ekrany pełnoekranowe
    StartScreen        menu gry (Rozpocznij zmianę, Kontynuuj, Jak grać, O grze)
    Computer           wszystko poza menu; wczytuje się osobno (lazy)
    BootScreen         rozruch Windows (logo + kropki ładowania)
    LockScreen         ekran blokady → logowanie → „Witamy”
  os/                  symulowany Windows 11
    Desktop            pulpit, czyli ekran gry
    os.ts              usługi systemu dla aplikacji (otwieranie adresu w Edge, otwieranie okien)
    fs.ts              symulowany dysk: foldery użytkownika, pliki zapisane przez gracza (stan w game/state.ts, `saved`)
    DesktopIcons       ikony pulpitu, zaznaczanie, prostokąt zaznaczenia
    Taskbar            pasek zadań z zegarem i zasobnikiem
    StartMenu          menu Start z menu konta i zasilania
    ContextMenu        menu prawego przycisku (z podmenu)
    menus.ts           pozycje menu: pulpit, pasek zadań, ikony aplikacji, przycisk Start
    windows/           menedżer okien: stan (reducer), ramka okna, przyciąganie, warstwa okien
    system/            stan systemu: Wi-Fi/internet, Bluetooth, głośność, jasność, bateria, powiadomienia
    tray/              zasobnik: szybkie ustawienia + lista sieci, centrum powiadomień + kalendarz, ukryte ikony, toast
    snip/              Narzędzie Wycinanie: nakładka (SnipOverlay) i odczyt wycinka (capture.ts: tekst, fragment ilustracji,
                       źródło, trafienie w kotwicę); uruchamia je ikona na pasku zadań, Ctrl+Shift+S albo Print Screen
    Wallpaper          tapeta (SVG)
    apps.ts            rejestr aplikacji: gdzie są przypięte i które służą rozgrywce
    icons.tsx          ikony SVG
  apps/                zawartość okien (AppContent)
    messenger/         Komunikator redakcji: rozmowy, zgłoszony materiał, panel sprawy z dowodami i werdyktem
    edge/              Microsoft Edge: karty, pasek adresu i ulubionych, Google, Google Lens, TinEye, WHOIS, Wayback Machine,
                       Mapy Google, dane.gov.pl, rejestry (RegistryPage), dekoder QR, wykrywacz AI, SunCalc, nagrania, profile (Facebook, X), strony serwisów, strony błędów; trasy adresów w url.ts
    explorer/          Eksplorator plików i okno Właściwości pliku (karta Szczegóły = metadane)
    filedialog/        okno „Otwórz” / „Zapisz jako” (FileDialog); „Zapisywanie jako” otwiera się z menu obrazu w Edge
    photos/, notepad/  Zdjęcia (podgląd obrazu) i Notatnik
    mail/, phone/      Poczta (nagłówki, załączniki) i Łącze z telefonem (SMS-y i czaty czytelników)
    calculator/, system/  Kalkulator, Ustawienia i Menedżer zadań
  game/                logika gry: typy spraw, konfiguracja, stan zmiany i punkty (state.ts, GameProvider), losowanie zmiany (pickShift),
                       Anchor (niewidoczna kotwica dowodu w treści), ClipCard (wycinek w teczce i w odpowiedzi szefowej),
                       web.ts (useWeb: internet widoczny w tej chwili), clock.ts (zegar gry: 17.12.2026),
                       save.ts (zapis zmiany i dorobku w localStorage)
  data/cases/          pula spraw, każda w osobnym pliku (dane, nie kod); dowód ma poziom (trafny, słaby, błędny),
                       uzasadnienie i kotwice `narzędzie:obiekt:pole`
  data/web/            symulowany internet z trzech warstw (index.ts): tło miasta (common.ts, city.ts) widoczne zawsze,
                       treść sprawy w toku i spraw z jej `related` (pliki spraw, CASE_WEB), wyniki-wypełniacze (filler.ts)
                       bez kotwic i stron; ukryta strona sprawy zachowuje się jak nieistniejąca (404 w wyglądzie serwisu)
  data/art.tsx         ilustracje do zgłoszeń (SVG); artAnchors.ts = kotwice obszarów na ilustracjach
  tests/               testy Vitest (`npm test`): kotwice, sprawy, wypełniacze, warstwy, punkty, losowanie, samouczek,
                       osiągalność dowodów (crawl.ts klika i szuka jak gracz), martwe linki, Kalkulator i SunCalc
  styles/global.css
```

## Wdrożenie na Cloudflare Workers

Konfiguracja jest w `wrangler.jsonc` (statyczne pliki z `dist/`, fallback SPA).

**Z GitHuba (Workers Builds):** Cloudflare Dashboard → Workers & Pages → Create → Import a repository → wybierz repo. Ustawienia:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Root directory: `/`

Nazwa projektu w dashboardzie musi być taka sama jak `name` w `wrangler.jsonc` (`weryfikator`).

**Ręcznie:** `npx wrangler login`, potem `npm run deploy`.
