

######## USER

chcę zrobić edukacyjną grę na temat fake newsów w sieci. Tak żeby gra nie nudziła się po chwili, żeby użytkownik musiał używać narzędzi do weryfikowania prawdziwości informacji. Tak żeby gra przypominała ekran monitora komputera z systemem windows na którym są wszystkie potrzebne narzędzia, których użytkownik może używać. Zamiast pisać kodu - zacznij najpierw od stworzenia planu gry, który ja zweryfikuję i poczekaj na moją odpowiedź

######## ASSISTANT

# Plan gry: „Weryfikator” — symulator pracy fact-checkera

## 1. Koncepcja

Gracz zostaje nowym pracownikiem fikcyjnej redakcji fact-checkingowej **„Sprawdzam.net”**. Cała gra dzieje się na ekranie, który wygląda jak pulpit komputera w stylu Windows: pasek zadań, menu Start, ikony, okna, które można przesuwać, minimalizować i zamykać. Szefowa redakcji przysyła przez komunikator zgłoszenia do sprawdzenia: posty, artykuły, zdjęcia, nagrania i łańcuszki. Gracz bada je dostępnymi na komputerze narzędziami, zbiera dowody i wydaje werdykt.

**Najważniejsza zasada:** odpowiedzi nie da się zgadnąć z samej treści. Żeby ją znaleźć, trzeba użyć narzędzi. Gra punktuje uzasadnienie werdyktu, a nie tylko wybór „prawda / fałsz”.

## 2. Pulpit i narzędzia (aplikacje w „systemie”)

| Aplikacja | Do czego służy w grze | Czego uczy |
|---|---|---|
| 💬 **Komunikator redakcji** | Tu przychodzą zlecenia, podpowiedzi i reakcje szefowej | — (prowadzi fabułę) |
| 🌐 **Przeglądarka** | Fikcyjne strony: portale, blogi, media społecznościowe, strony instytucji | Czytanie źródła, a nie tylko nagłówka |
| 🔍 **Wyszukiwarka „Szukajka”** | Wyszukiwanie fraz, cytatów, nazwisk | Szukanie innych źródeł potwierdzających informację |
| 🖼️ **Odwrotne wyszukiwanie obrazów** | Przeciągasz zdjęcie i widzisz, gdzie i kiedy pojawiło się wcześniej | Zdjęcia wyrwane z kontekstu |
| 📷 **Podgląd metadanych (EXIF)** | Data wykonania, aparat, lokalizacja GPS, program do edycji | Manipulacja zdjęciami |
| 🌍 **WHOIS / sprawdzanie domen** | Wiek domeny, właściciel, podobieństwo do znanych adresów | Fałszywe portale podszywające się pod prawdziwe |
| 🕰️ **Archiwum internetu** | Dawne wersje stron | Edytowane i usuwane treści |
| 👤 **Analizator profili** | Data założenia konta, liczba postów, aktywność, zdjęcie profilowe | Boty i trolle |
| 🗺️ **Mapa / Street View** | Porównanie miejsca ze zdjęcia z rzeczywistym | Weryfikacja lokalizacji |
| 📊 **Baza danych publicznych** | Fikcyjny „urząd statystyczny” z wykresami i tabelami | Zmanipulowane statystyki i wykresy |
| 📝 **Tablica dowodów** | Notatnik, do którego przeciąga się znalezione dowody | Dokumentowanie procesu |
| 🗂️ **Formularz werdyktu** | Wybór werdyktu i dołączenie dowodów | Kategorie dezinformacji |
| 🗑️ **Kosz, ⚙️ Ustawienia, 📁 Moje dokumenty** | Klimat systemu, a czasem ukryte wskazówki i easter eggi | — |

**Werdykty:** ✅ Prawda · ❌ Fałsz · ⚠️ Manipulacja (np. prawdziwe zdjęcie w fałszywym kontekście) · 🎭 Satyra · ❓ Niepotwierdzone / brak danych

## 3. Pętla rozgrywki (jedna sprawa)

1. W komunikatorze przychodzi zgłoszenie: *„Ten post ma 40 tys. udostępnień, sprawdź go!”*
2. Gracz otwiera materiał i bada go dowolnymi narzędziami, w dowolnej kolejności.
3. Kiedy coś znajdzie (np. „zdjęcie pochodzi z 2015 roku, z innego kraju”), przeciąga to na Tablicę dowodów.
4. Wypełnia formularz: wybiera werdykt i dołącza 1–3 kluczowe dowody.
5. Dostaje informację zwrotną: punkty, komentarz szefowej i krótkie wyjaśnienie, „na co uważać następnym razem”.

## 4. Co ma zapobiec nudzie

- **Różnorodne sprawy**, za każdym razem z innym trikiem: stare zdjęcie, fałszywy cytat, podróbka portalu, zmanipulowany wykres, sieć botów, satyra brana na serio, oszustwo „na influencera”, deepfake (wskazówki w metadanych i szczegółach).
- **Nie wszystko jest fałszem.** Około 25–30% zgłoszeń to prawda. Gracz nie może z góry zakładać, że każdy materiał jest fałszywy, bo nadmierny sceptycyzm też jest błędem.
- **Fałszywe tropy:** narzędzia czasem dają mylące lub niepełne wyniki, więc trzeba porównać kilka źródeł.
- **Presja czasu (opcjonalna):** licznik wirusowości rośnie. Im szybciej i trafniej gracz wyda werdykt, tym mniej osób „uwierzy” w fałsz.
- **Pasek reputacji redakcji:** błędne werdykty obniżają zaufanie czytelników, a w treści gry pojawiają się komentarze oburzonych odbiorców.
- **Narzędzia odblokowywane z czasem:** na początku tylko przeglądarka i wyszukiwarka, potem kolejne aplikacje. Każde nowe narzędzie to mini-samouczek.
- **Wątek fabularny:** w tle działa „farma trolli”, której ślady (te same domeny, konta, styl) powtarzają się w kolejnych sprawach. Finałem jest zdemaskowanie całej sieci.
- **Wydarzenia losowe:** szefowa przerywa pilnym zgłoszeniem, a w skrzynce pojawia się mail phishingowy, którego nie należy klikać.
- **Rangi i odznaki:** Stażysta → Młodszy weryfikator → Weryfikator → Starszy analityk → Szef działu OSINT. Odznaki za np. „sprawdził metadane w każdej sprawie”.

## 5. Struktura i postęp

- **Rozdział 1 – Stażysta:** 3 proste sprawy, samouczek przeglądarki, wyszukiwarki i formularza.
- **Rozdział 2 – Obrazy:** odwrotne wyszukiwanie i metadane.
- **Rozdział 3 – Źródła:** WHOIS, archiwum, fałszywe portale.
- **Rozdział 4 – Ludzie i boty:** analizator profili, kampanie skoordynowane.
- **Rozdział 5 – Liczby:** wykresy, statystyki, cherry-picking.
- **Finał:** wieloetapowa sprawa, w której trzeba użyć wszystkich narzędzi i połączyć dowody z wcześniejszych rozdziałów.

Łącznie około **15–20 spraw** i 45–75 minut gry. Postęp zapisuje się w przeglądarce.

## 6. Przykładowa sprawa

> **Zgłoszenie:** Post „Powódź zalała centrum Nowogrodu wczoraj w nocy!” ze zdjęciem zalanej ulicy, 12 tys. udostępnień.
> - **Odwrotne wyszukiwanie** pokazuje to samo zdjęcie w artykule z 2019 roku.
> - **Metadane** podają datę wykonania: kwiecień 2019.
> - **Analizator profilu:** konto założone 3 dni temu, 200 postów dziennie.
> - **Strona fikcyjnego instytutu meteorologii:** wczoraj nie było opadów.
>
> **Poprawny werdykt:** ⚠️ Manipulacja (prawdziwe zdjęcie w fałszywym kontekście), z dowodami: wynikiem wyszukiwania obrazu i metadanymi.

## 7. Zasady treści

- **Wszystkie** osoby, portale, miasta i wydarzenia są fikcyjne. Żadnych prawdziwych polityków, mediów ani marek, więc gra nie rozpowszechnia prawdziwych fałszywek i nikogo nie obraża.
- System tylko *przypomina* Windows (podobny układ i styl), ale ma własną nazwę, np. „OknoOS”, i nie używa logo Microsoftu.
- Mechanizmy manipulacji są realistyczne, więc to, czego gracz się nauczy, przyda się mu w prawdziwym internecie.
- Na koniec gracz dostaje podsumowanie „Czego się nauczyłeś” z listą prawdziwych narzędzi do weryfikacji (np. Google Lens, TinEye, Wayback Machine, polskie serwisy fact-checkingowe).

## 8. Technologia

- Jeden zestaw plików **HTML + CSS + JavaScript**, bez serwera i instalacji. Działa w przeglądarce, także na szkolnych komputerach, w trybie offline.
- Sprawy zapisane są w osobnym pliku danych (JSON), więc łatwo dopisywać nowe bez zmian w kodzie. Nauczyciel może tworzyć własne scenariusze.
- Grafiki to proste ilustracje rysowane kodem (SVG) lub przygotowane obrazki, bez zdjęć prawdziwych osób.
- Grę mogę opublikować jako prywatny link, którym udostępnisz ją uczniom, albo zostawić jako pliki na dysku.

## 9. Etapy pracy

1. **Prototyp:** pulpit z oknami, komunikator, przeglądarka, wyszukiwarka, formularz werdyktu i 3 sprawy z rozdziału 1. Na tym etapie sprawdzisz, czy klimat i sterowanie Ci odpowiadają.
2. Pozostałe narzędzia i rozdziały 2–5.
3. Wątek fabularny, finał, reputacja, odznaki, zapis postępu.
4. Dopracowanie: dźwięki systemowe, animacje, ekran podsumowania, wersja dla nauczyciela.

---

## Pytania do Ciebie

1. **Wiek graczy:** szkoła podstawowa (10–14 lat), liceum (15–19) czy dorośli? Od tego zależą język i trudność.
2. **Presja czasu:** licznik wirusowości czy spokojne tempo bez limitu?
3. **Długość:** czy 15–20 spraw w 5 rozdziałach to dobra skala, czy wolisz krótszą grę na jedną lekcję (około 30 minut)?
4. **Narzędzia:** czy któreś usunąć lub dodać? Na przykład skrzynkę mailową z phishingiem albo detektor treści generowanych przez AI.
5. **Użycie:** samodzielna gra w domu czy praca na lekcji? W tym drugim przypadku mogę dodać tryb nauczyciela, np. podgląd wyników albo kod klasy.

Czekam na Twoje uwagi. Zacznę pisać kod dopiero po Twojej akceptacji planu.