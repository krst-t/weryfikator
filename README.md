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
    DesktopIcons       ikony pulpitu, zaznaczanie, prostokąt zaznaczenia
    Taskbar            pasek zadań z zegarem i zasobnikiem
    StartMenu          menu Start z menu konta i zasilania
    ContextMenu        menu prawego przycisku na pulpicie
    system/            stan systemu: Wi-Fi/internet, Bluetooth, głośność, jasność, bateria, powiadomienia
    tray/              zasobnik: szybkie ustawienia + lista sieci, centrum powiadomień + kalendarz, ukryte ikony, toast
    Wallpaper          tapeta (SVG)
    apps.ts            rejestr aplikacji: gdzie są przypięte i które służą rozgrywce
    icons.tsx          ikony SVG
  apps/                (puste) okna aplikacji: Edge, Komunikator redakcji, Eksplorator plików
  game/                logika gry: typy spraw, konfiguracja
  data/cases/          pula spraw (dane, nie kod)
  styles/global.css
```
