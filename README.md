# Weryfikator

Edukacyjna gra o weryfikowaniu informacji w sieci. Gracz pracuje jako fact-checker na komputerze, który wygląda i działa jak Windows 11. Do sprawdzania zgłoszeń używa narzędzi o prawdziwych nazwach i wyglądzie.

Aktualne założenia gry są w [PLAN.md](PLAN.md).

## Uruchomienie

```bash
npm install
npm run dev      # tryb deweloperski: http://localhost:5173
npm run build    # wersja do udostępnienia: folder dist/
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
    StartScreen        menu gry (Rozpocznij zmianę, Jak grać, O grze)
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
    Wallpaper          tapeta (SVG)
    apps.ts            rejestr aplikacji: gdzie są przypięte i które służą rozgrywce
    icons.tsx          ikony SVG
  apps/                zawartość okien (AppContent)
    messenger/         Komunikator redakcji: rozmowy, zgłoszony materiał, panel sprawy z dowodami i werdyktem
    edge/              Microsoft Edge: karty, pasek adresu i ulubionych, Google, Google Lens, TinEye, WHOIS, Wayback Machine,
                       Mapy Google, dane.gov.pl, profile (Facebook, X), strony serwisów, strony błędów; trasy adresów w url.ts
    explorer/          Eksplorator plików i okno Właściwości pliku (karta Szczegóły = metadane)
    filedialog/        okno „Otwórz” / „Zapisz jako” (FileDialog); „Zapisywanie jako” otwiera się z menu obrazu w Edge
    photos/, notepad/  Zdjęcia (podgląd obrazu) i Notatnik
  game/                logika gry: typy spraw, konfiguracja, stan zmiany (state.ts, GameProvider), dowody do przeciągania (EvidenceChip, EvidenceMark)
  data/cases/          pula spraw, każda w osobnym pliku (dane, nie kod)
  data/web/            symulowany internet: wyniki Google, strony, wyniki Lens/TinEye, WHOIS, kopie w archiwum, profile,
                       miejsca na mapie, zbiory danych (common.ts i city.ts = tło miasta, reszta = pliki spraw)
  data/art.tsx         ilustracje do zgłoszeń (SVG)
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
