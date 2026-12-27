# Weryfikator: plan spraw i dowodów

52 nowe sprawy do akceptacji (1–50 z pierwszej wersji oraz 51–52 dopisane przy przeglądzie). Razem z 4 obecnymi daje to 56. **Stan: wszystkie 56 spraw jest w grze** (sekcja 5). Tekst poniżej zostaje jako opis zasad i źródło treści.

**Jak oceniać:** przy każdej sprawie wystarczy dopisać `TAK`, `NIE` albo uwagę. Numery się nie zmienią, nawet jeśli coś odpadnie.

## 1. Zasady

### Trzy rodzaje dowodów

| Znak | Rodzaj | Punkty | Co to znaczy |
|---|---|---|---|
| ✔ | trafny | +30 | rozstrzyga sprawę albo mocno wspiera werdykt |
| ○ | słaby | 0 | prawdziwy i na temat, ale sam niczego nie dowodzi; zajmuje jedno z 3 miejsc |
| ✖ | błędny | −20 i zaufanie −3 | nie na temat, z innej daty lub miejsca, albo prowadzi do złego wniosku |
| – | wycinek bez dowodu | 0 | wycinek nie trafił w żadną kotwicę albo objął kilka naraz; zajmuje miejsce |

- Każdy dowód liczy się raz. Dwa wycinki tego samego dowodu dają punkty tylko za pierwszy.
- **Ustalone i wdrożone** (`EVIDENCE_POINTS` w `src/game/state.ts`): błędny dowód daje −20 i zaufanie −3. Jeden trafny i jeden błędny dowód wciąż dają plus, ale strzelanie na oślep się nie opłaca. Pierwotne −30 karało błąd mocniej, niż nagradzało trafienie, więc gracze baliby się dołączać cokolwiek.
- Słaby dowód daje 0 punktów, ale po werdykcie gracz widzi, dlaczego jest słaby. Na tym polega różnica między nim a wycinkiem bez dowodu.

### Uczciwe haczyki
1. Każdy haczyk ma uzasadnienie, które gracz widzi po werdykcie. Jeśli nie da się go napisać w jednym zdaniu, haczyk odpada. Trafne dowody też dostają jedno zdanie uzasadnienia, bo z feedbacku gracz ma się uczyć.
2. Przed werdyktem gracz widzi tylko surowy wycinek. Opis dowodu i uzasadnienie pojawiają się w odpowiedzi szefowej, więc opis może wprost mówić, czego dowód dowodzi.
3. Wszystkie trzy rodzaje wyglądają w narzędziach tak samo jak zwykła treść. Nic nie świeci i nic się nie podświetla.
4. Każda sprawa ma 3–4 trafne, 1–2 słabe i co najmniej 2 błędne dowody. Obok nich jest zwykła treść bez kotwic, żeby strona nie składała się z samych dowodów.
5. Ten sam typ dowodu raz jest trafny, a raz błędny. Street View nic nie wnosi w sprawie powodzi, ale rozstrzyga sprawę 20. Gracz musi myśleć, a nie zapamiętać „Street View = pułapka”.
6. Do każdego werdyktu da się dojść co najmniej dwiema drogami. W praktyce znaczy to, że trafne dowody leżą w co najmniej dwóch różnych narzędziach.
7. Wycinek dotyczy tego, co widać. Dowodem nie może być wniosek („nie wiadomo, kto to nagrał”). Dowodem jest fragment, z którego ten wniosek wynika (np. oznaczenie „Przekazana wiele razy”).

### Teza i werdykty
Każda sprawa ma **tezę**: jedno zdanie w wiadomości szefowej, np. „Sprawdź, czy ewakuacja naprawdę trwa”. Werdykt dotyczy tezy, a nie całego posta. Bez tego sprawy 13, 15, 19, 41 i 49 mają po dwie uczciwe odpowiedzi.

| Werdykt | Kiedy | Granica |
|---|---|---|
| **Prawda** | teza zgadza się z faktami | także wtedy, gdy post ma usterki, np. złe zdjęcie (49) |
| **Fałsz** | teza jest zmyślona albo materiał przerobiony | brak prawdziwego jądra; jeśli jest, to raczej Manipulacja |
| **Manipulacja** | prawdziwy materiał, liczba albo przepis w fałszywym kontekście, z inną datą, przycięty albo ze złym wnioskiem | coś prawdziwego przekręcono |
| **Oszustwo** | ktoś chce wyłudzić pieniądze, dane albo kliknięcie | ma pierwszeństwo przed Fałszem |
| **Satyra** | źródło jawnie żartuje, ktoś wziął to na serio | musi być widać, gdzie źródło przyznaje się do żartu |
| **Niepotwierdzone** | źródła jeszcze nie rozstrzygają | dowodem jest to, czego brakuje, i to, kto to bada |

Sprawa, która leży blisko granicy dwóch werdyktów, musi mieć trafny dowód, który tę granicę rozstrzyga. Przykład: w sprawie 18 data z prawdziwych przepisów pokazuje, że to Manipulacja, a nie Fałsz.

### Jak gracz zbiera dowody (Narzędzie Wycinanie, już w grze)
Gracz wycina fragment ekranu: ikona nożyczek, Ctrl+Shift+S albo Print Screen. Wycinek trafia do teczki sprawy, a do werdyktu gracz dołącza z niej najwyżej 3. Gra sprawdza, czy wycinek objął niewidoczną **kotwicę** w treści. Kotwica musi zajmować co najmniej 25% wycinka, a wycinek musi objąć połowę kotwicy albo w 60% leżeć wewnątrz niej. Wycinek, który obejmuje dwie różne kotwice, jest za szeroki i nic nie wskazuje.

Rodzaje kotwic:

| Rodzaj | Co to jest | Stan | Sprawy |
|---|---|---|---|
| **Zwykła** | akapit, wynik wyszukiwania, wiersz rejestru, pole WHOIS albo metadanych | jest | większość |
| **Obszar obrazu** | prostokąt na ilustracji, np. dłoń z sześcioma palcami | jest (`ART_ANCHORS` w `src/data/artAnchors.ts`) | 6, 32, 33, 40, 43, 46 |
| **Warunkowa** | istnieje tylko w danym stanie narzędzia | jest (bez sortowania opinii) | 2 (pasek z `xn--`), 8 (rozwinięte nagłówki), 14/29/32/33 (zatrzymana klatka), 19/22/31 (wynik kalkulatora), 12 (opinie posortowane po dacie), Street View i Wayback z wybraną datą |
| **Brak** | widoczny komunikat „Brak wyników dla: …” z zapisanym zapytaniem albo cała treść wiadomości („nie ma linku”) | jest w Google i dane.gov.pl (`absences`); w innych narzędziach razem z ich sprawami | 4, 9, 10, 21, 37, 43, powódź |
| **Para** | dwa wycinki złączone w teczce, zajmują jedno miejsce | odrzucona (sekcja 5) | 3 (nadawca kontra stara faktura), 25 (seria z posta kontra decyzja), 46 (cień kontra SunCalc) |

Zasady kotwic:
- Kotwica obejmuje najwyżej jeden akapit, wiersz albo wynik. Dowód trafny i błędny nie mogą leżeć w jednym akapicie, bo gracz nie zdoła wyciąć jednego bez drugiego.
- Ten sam dowód może mieć kilka kotwic w różnych miejscach (np. wynik w Google i akapit na stronie). Wystarczy trafić w jedną.
- Kotwice mają nazwy opisujące treść, a nie sprawę: `narzędzie:obiekt:pole`, np. `whois:paczkapunkt-doplata.top:created`. Sprawa przypisuje kotwicy ocenę, więc ta sama kotwica może mieć różne oceny w różnych sprawach.
- Test przy każdej sprawie: każda kotwica z listy dowodów istnieje w treści, każdy trafny dowód da się znaleźć z poziomu narzędzi, a werdykt da się uzasadnić co najmniej dwiema drogami.

### Zestaw spraw na jedną zmianę
Zmiana ma 6 spraw. Dziś gra pilnuje tylko około 30% spraw prawdziwych. Trzeba dodać:
- najwyżej 2 Oszustwa na zmianę, bo jest ich w puli najwięcej i gracz nauczyłby się, że „wszystko to wyłudzenie”;
- co najmniej jedną sprawę spoza par Prawda/Oszustwo, czyli Satyrę, Niepotwierdzone albo Fałsz;
- bez dwóch spraw z tym samym głównym haczykiem (według `tags`);
- pierwsza sprawa jest łatwa, a trafny dowód leży w zwykłej wyszukiwarce, żeby gracz spokojnie nauczył się Wycinania.

Czas na sprawę: łatwa 300 s, średnia 360 s, trudna 420 s. Tak jak w obecnych sprawach.

Rozkład werdyktów w puli 56 spraw: Oszustwo 15, Prawda 13, Manipulacja 13, Fałsz 7, Satyra 4, Niepotwierdzone 4. Satyry i Niepotwierdzonych jest najmniej, dlatego dopisałem sprawy 51 i 52.

### Wzory haczyków
- **Zła data:** prawdziwe, ale z innego czasu.
- **Nie na temat:** prawdziwe, ale nie dotyczy sprawdzanej tezy.
- **Echo:** dziesięć stron powtarza jedno źródło.
- **Podejrzany autor:** konto trolla nie dowodzi, że akurat ta informacja jest fałszywa.
- **Cisza to nie dowód:** brak wyników albo zero wykryć niczego nie przesądza.
- **Prawdziwa firma, fałszywy nadawca:** firma jest w rejestrze, ale ktoś się pod nią podszywa.
- **Pozory oficjalności:** logo, kłódka, pieczątka, numer w rejestrze.
- **Automat zgaduje:** detektor AI podaje procent, a nie dowód.

### Świat gry
- Gra dzieje się w czwartek 17.12.2026, w Kamieńcu Nadrzecznym i w całej Polsce.
- Osoby, firmy, banki, partie, sklepy i portale są zmyślone.
- Prawdziwe instytucje i narzędzia (GUS, GIF, PKW, CERT Polska, Trustpilot) są tylko neutralnym źródłem. Nie przypisujemy im kontrowersyjnych wypowiedzi.
- Przy polityce i zdrowiu fałszywa teza zawsze ma w grze wyjaśnienie. Nie ośmieszamy żadnej grupy.

## 2. Narzędzia do dodania

Na górze te, które odblokowują najwięcej spraw.

| Narzędzie | Co robi gracz | Sprawy |
|---|---|---|
| **Poczta (Outlook)** | czyta maile, najeżdża na link i widzi prawdziwy adres, otwiera nagłówki (SPF, DKIM, Reply-To) | 2, 3, 4, 8 |
| **Łącze z telefonem** | czyta SMS-y i czaty z telefonu redakcji | 1, 5, 7, 9, 10 |
| **Rejestry firm (CEIDG, KRS)** | sprawdza, czy firma istnieje, od kiedy i pod jakim adresem | 7, 11, 12, 13 |
| **Trustpilot** | czyta opinie, ich daty i historię kont oceniających | 11, 12, 13 |
| **Odtwarzacz wideo z podglądem klatek** | zatrzymuje nagranie i wysyła klatkę do Google Lens | 14, 29, 32, 33 |
| **Kalkulator** | przelicza odsetki i wartości na osobę | 19, 22, 30, 31 |
| **Rejestry zdrowotne** (leki, GIF, suplementy GIS, lekarze, Sanepid) | sprawdza status produktu, lekarza i komunikaty | 21, 24, 25 |
| **CERT Polska** (lista ostrzeżeń) | sprawdza, czy domena jest na liście | 1, 2, 12 |
| **VirusTotal** | skanuje link; uczy, że „0 wykryć” to nie gwarancja | 1, 2, 4 |
| **Biblioteka reklam Meta** | sprawdza, kto płaci za reklamę i od kiedy | 11, 14, 21 |
| **Wykaz podatników VAT** | porównuje numer konta z faktury | 3 |
| **Lista ostrzeżeń KNF** | sprawdza firmę inwestycyjną | 14 |
| **Wykrywacz AI** | podaje procent, często mylny | 28, 43 |
| **Dekoder kodów QR** | pokazuje adres z kodu bez otwierania go | 6 |
| **Sprawdzanie wycieków (Have I Been Pwned)** | sprawdza, skąd oszust zna hasło | 4, 8 |
| **Historia cen (Ceneo)** | sprawdza cenę sprzed promocji | 15 |
| **Sejm i ISAP** | sprawdza wyniki głosowań i treść ustaw | 18, 35 |
| **Google Scholar** | sprawdza badanie, próbę i finansowanie | 23 |
| **SunCalc** | porównuje cień na zdjęciu z godziną | 46 |

Pozostałe sprawy korzystają z obecnych narzędzi. Przy zdjęciach potrzebne będą nowe ilustracje.

### Strony w Edge, których brakowało w planie
To nie są nowe narzędzia, tylko strony w symulowanym internecie. Bez nich część trafnych dowodów nie ma skąd pochodzić.

| Strona | Co zawiera | Sprawy |
|---|---|---|
| **BIP miasta** | uchwały, protokoły i nagrania sesji rady, wydane pozwolenia | 29, 37, 44, 45, 48, 50, 51 |
| **Serwis opinii o numerach telefonów** | zgłoszenia innych osób | 5 |
| **Mapa nadajników (UKE)** | czynne nadajniki i ich technologia | 26 |
| **RCB i IMGW** | alerty i ostrzeżenia z datą i obszarem | 10 |
| **Pogoda kosmiczna i archiwum kamery miejskiej** | aktywność geomagnetyczna, obraz z danej godziny | 28, 52 |
| **CKE** | informator maturalny | 38 |
| **Komunikaty policji** | zatrzymania, odnalezienia, statystyki | 5, 31, 41, 42, 49 |

### Zmiany w obecnych elementach
- Nowy werdykt **Oszustwo** („ktoś chce wyłudzić pieniądze albo dane”). Dziś takie sprawy trafiłyby do „Fałszu”, a to co innego.
- Uzasadnienie przy każdym dowodzie i trzy poziomy oceny.
- Teza sprawy w wiadomości szefowej (pole `claim` w sprawie).
- Dowodem może być też: Street View, pojedyncza kopia w Wayback, wpis na profilu, każde pole WHOIS i metadanych.
- Dowód może należeć do kilku spraw i w każdej mieć inną ocenę.
- Strony główne miasta i portalu nie mogą podpowiadać rozwiązań spraw.
- **Co widać w symulowanym internecie.** Wszystkie sprawy dzieją się 17.12.2026 w jednym mieście, więc nie mogą być widoczne naraz: miasto wyglądałoby absurdalnie (powódź, ewakuacja, puma i zorza jednego dnia), a strony spraw, które jeszcze nie przyszły, zdradzałyby ich rozwiązanie. Gracz nie może jednak widzieć wyłącznie tego, co mu potrzebne. Dlatego internet składa się z trzech warstw:
  1. **tło miasta** (`common.ts`, `city.ts`), zawsze widoczne;
  2. **treść sprawy w toku i spraw, które do niej nawiązują** (np. sprawa 50 nawiązuje do bonu energetycznego); treść pozostałych spraw jest ukryta;
  3. **stała lista wyników-wypełniaczy:** zwykłe, nieprzydatne wyniki wyszukiwania, widoczne niezależnie od sprawy. Nie mają kotwic, nie dotyczą tematów żadnej sprawy i po kliknięciu pokazują stronę „404 – nie znaleziono strony” w wyglądzie danego serwisu. Dzięki nim każde zapytanie zwraca też rzeczy bez związku ze sprawą.

  Szczegóły wykonania: [PLAN_MECHANIKI.md](PLAN_MECHANIKI.md), zadanie 2.

## 3. Sprawy

### A. Wiadomości: SMS-y i e-maile

#### 1. Dopłata 1,87 zł do paczki
**Oszustwo** · łatwa
SMS od „PaczkaPunkt”: „Paczka wstrzymana, dopłać 1,87 zł”, z linkiem `paczkapunkt-doplata.top`.
- ✔ Domenę zarejestrowano wczoraj.
- ✔ Firma kurierska pisze na swojej stronie, że nie wysyła linków do dopłat.
- ✔ Domena jest na liście ostrzeżeń CERT Polska.
- ○ VirusTotal: 1 ostrzeżenie na ponad 90 skanerów.
- ✖ SMS jest w tym samym wątku co prawdziwe wiadomości kuriera. *Nazwę nadawcy da się podrobić, telefon sam skleja wątek.*
- ✖ Czytelniczka naprawdę czeka na paczkę. *W grudniu czeka prawie każdy, oszuści na to liczą.*

#### 2. Bank zapisany cyrylicą
**Oszustwo** · trudna
Mail „Potwierdź dane logowania” od zmyślonego banku Copa, z linkiem do `сора.com`. Wszystkie cztery litery pochodzą z cyrylicy (с, о, р, а). W mailu adres wygląda normalnie, a w pasku Edge zmienia się w `xn--…`, bo przeglądarka rozpoznaje nazwę udającą łacińską. Prawdziwy bank ma adres `copa.pl`.
*Zmiana przy przeglądzie:* pierwsza wersja mieszała w jednej nazwie litery łacińskie z cyrylicą (`bаnk-wierny.com`). Nie wiadomo, czy rejestr `.com` przyjąłby taką nazwę. Nazwa w całości z cyrylicy jest pewniejsza, a dokumentacja Chromium wprost podaje, że przeglądarka pokaże ją jako `xn--…` (sekcja 6). Nazwę banku dobrałem tak, żeby dało się ją złożyć z liter cyrylicy.
- ✔ Pasek adresu pokazuje `xn--…` zamiast nazwy banku.
- ✔ WHOIS: domena ma 3 dni, a prawdziwa domena banku działa od 2001 roku.
- ✔ Nagłówki: wiadomość nie przeszła kontroli SPF.
- ○ Mail zaczyna się od „Szanowny Kliencie”, bez nazwiska.
- ✖ Strona ma kłódkę i certyfikat. *Kłódka oznacza szyfrowane połączenie, a nie uczciwego właściciela.*
- ✖ VirusTotal: 0 wykryć. *Nowej strony nikt jeszcze nie zgłosił.*
- ✖ WHOIS `copa.pl` jest w porządku. *Gracz sprawdził adres przepisany ręcznie, czyli inną domenę.*

#### 3. Faktura za krzesła
**Oszustwo** · trudna
Sekretariat szkoły dostał od stałego dostawcy mail o nowym numerze konta. Dostawca to `domex-szkolny.pl`, a mail przyszedł z `dornex-szkolny.pl` („rn” udaje „m”).
- ✔ Adres nadawcy różni się od adresu z poprzednich faktur.
- ✔ Nowego konta nie ma w wykazie podatników VAT przy tej firmie.
- ✔ Fałszywą domenę zarejestrowano tydzień temu.
- ○ Mail ponagla: „płatność dzisiaj”.
- ✖ NIP i adres na fakturze są poprawne. *Są publiczne, każdy może je przepisać.*
- ✖ Kwota zgadza się z zamówieniem. *Oszust mógł wcześniej czytać czyjąś pocztę.*

#### 4. „Twoje dane wyciekły”
**Prawda** · średnia
Mail z księgarni internetowej: doszło do wycieku, zmień hasło. Czytelnik jest pewien, że to phishing.
- ✔ Ten sam komunikat jest na stronie księgarni.
- ✔ Nagłówki są poprawne, a nadawcą jest domena księgarni.
- ✔ Mail nie zawiera linku do logowania. Prosi o samodzielne wejście na stronę.
- ○ Adres czytelnika jest w bazie wycieków. *Pasuje, ale może chodzić o inny wyciek.*
- ✖ Mail trafił do spamu. *Filtr się myli, to nie dowód oszustwa.*
- ✖ Wpis na forum: „każdy mail o haśle to oszustwo”. *Zła reguła: firmy mają obowiązek ostrzegać o poważnych wyciekach.*

#### 5. „Mamo, to mój nowy numer”
**Oszustwo** · łatwa
Wiadomość z obcego numeru: telefon wpadł do wody, pilnie potrzebny kod BLIK na 900 zł.
- ✔ Czytelniczka dosłała rozmowę z córką pod starym numerem: córka niczego nie wysyłała i ma telefon. *Widać ją w Łączu z telefonem.*
- ✔ Na stronie z opiniami o numerach ten numer ma 37 takich samych zgłoszeń.
- ✔ Policja ostrzega przed identyczną treścią wiadomości.
- ○ Numer działa od 2 dni.
- ✖ Nadawca zna imię córki. *Jest na jej publicznym profilu.*
- ✖ Zdjęcie w czacie naprawdę przedstawia córkę. *Google Lens znajduje je na jej Facebooku, więc każdy mógł je pobrać.*

#### 6. Kod QR na parkometrze
**Oszustwo** · średnia
Zdjęcie parkometru z naklejką „Zapłać szybciej” i kodem QR. Czy to oficjalna płatność?
- ✔ Odczytany kod prowadzi do `kamieniec-parking.site`, a nie do serwisu miasta.
- ✔ Miasto podaje listę aplikacji do płacenia i tej strony na niej nie ma.
- ✔ Na zbliżeniu widać naklejkę przyklejoną na oryginalny kod.
- ○ Domenę zarejestrowano miesiąc temu. *Nowa usługa miasta też mogłaby mieć nową domenę.*
- ✖ Street View z sierpnia 2025 pokazuje parkometr bez naklejki. *Miasto mogło ją dodać później.*
- ✖ Na naklejce jest herb miasta. *Każdy może go wydrukować.*

#### 7. 400 zł dziennie za lajki
**Oszustwo** · średnia
Rekruterka na komunikatorze oferuje pracę zdalną. Pierwsze 20 zł przyszło, teraz trzeba „zasilić konto zadań”.
- ✔ Prawdziwa firma ostrzega na swojej stronie, że ktoś podszywa się pod jej rekruterów.
- ✔ W wiadomości jest warunek: najpierw wpłata, potem zarobek.
- ✔ Zdjęcie rekruterki pochodzi z banku zdjęć.
- ○ Numer telefonu jest zagraniczny.
- ✖ Firma istnieje w KRS od 2011 roku. *Istnieje, ale to nie ona pisze.*
- ✖ Czytelnik dostał pierwszą wypłatę. *To przynęta, po niej żądają większych kwot.*

#### 8. „Mam nagranie z Twojej kamerki”
**Oszustwo** · średnia
Mail z groźbą i żądaniem bitcoinów. Wygląda, jakby przyszedł z własnego adresu ofiary, i podaje jej stare hasło.
- ✔ Nagłówki: wiadomość wysłał obcy serwer, adres nadawcy jest podrobiony.
- ✔ Ta sama treść krąży w sieci od lat, słowo w słowo.
- ✔ Hasło pochodzi ze znanego wycieku z 2019 roku.
- ○ Mail nie podaje żadnego szczegółu z rzekomego nagrania.
- ✖ Hasło jest prawdziwe, więc włamanie też. *Hasło wyciekło z innego serwisu, a nie z komputera.*
- ✖ Adres portfela bitcoin istnieje. *To tylko dowodzi, że ktoś może przyjąć pieniądze.*

#### 9. Stary telefon przestanie działać
**Prawda** · średnia
SMS od zmyślonego operatora do dziadka ze starszym smartfonem: „W styczniu wyłączamy w Twojej okolicy sieć 3G, sprawdź swój telefon”. Wnuczka uważa, że to naciąganie na nowy aparat.
*Sprawdzone przy przeglądzie:* T-Mobile wyłączył 3G w 2023 roku, Orange pod koniec 2025, a Play i Plus wygaszają je w latach 2026–2027. SMS o 3G pod koniec 2026 roku jest więc wiarygodny. Wersja z 2G, którą proponowałem wcześniej, byłaby gorsza: dla 2G nie ma jeszcze konkretnych terminów.
- ✔ Operator ma na stronie harmonogram wyłączania 3G z listą miejscowości.
- ✔ Portal branżowy opisuje to samo i cytuje rzecznika operatora.
- ✔ Wiadomość nie ma linku ani prośby o dane.
- ○ SMS przyszedł z nazwy operatora. *Nazwę można podrobić, samo to nie wystarczy.*
- ✖ Operator sprzedaje telefony na raty. *Ma w tym interes, ale to nie czyni informacji fałszywą.*
- ✖ Artykuł z 2023 roku: „3G w Polsce już nie działa”. *Dotyczy innego operatora, który wyłączył je wcześniej. Każda sieć robi to w swoim terminie.*

#### 10. Alert RCB przy bezchmurnym niebie
**Prawda** · łatwa
SMS „Alert RCB: silny wiatr, nie wychodź z domu”. W komentarzach: „Fejk, u mnie świeci słońce”.
- ✔ Ten sam alert jest na stronie RCB.
- ✔ Ostrzeżenie meteorologiczne IMGW obejmuje ten powiat dziś od 18:00.
- ✔ Wiadomość nie zawiera linku.
- ○ Lokalny portal pisze o ostrzeżeniu. *Powtarza RCB, to nie jest drugie źródło.*
- ✖ Zdjęcie słonecznego nieba z południa. *Zrobiono je przed godziną ostrzeżenia.*
- ✖ Artykuł o fałszywych alertach RCB z 2024 roku. *Opisuje inne wiadomości, z linkiem.*

### B. Sklepy, reklamy i pieniądze

#### 11. Rodzinna pracownia zamyka się po 40 latach
**Oszustwo** · średnia
Reklama: „Zofia i Syn, wyprzedaż ręcznie szytych torebek, −80%”. Wzruszająca historia i zdjęcie starszej kobiety w warsztacie.
- ✔ Google Lens znajduje te same torebki na hurtowym portalu za ułamek ceny.
- ✔ Biblioteka reklam: ten sam reklamodawca „zamyka” też pracownię w Czechach i w Niemczech.
- ✔ Domena ma 5 tygodni, choć sklep „działa od 1986 roku”.
- ✔ Regulamin: zwroty na koszt klienta do Azji.
- ○ W CEIDG nie ma takiej pracowni. *Firma mogła działać pod inną nazwą albo jako spółka.*
- ✖ Opinie na stronie sklepu: 4,9/5. *Sklep sam je pisze i wybiera.*
- ✖ Zdjęcie kobiety nie ma wyników w TinEye. *Może być wygenerowane przez AI, brak wyników nie potwierdza historii.*

#### 12. Sklep z elektroniką i kupionymi opiniami
**Oszustwo** · trudna
Sklep „TechOkazja24” sprzedaje normalne telefony 35% taniej. Na stronie ma fałszywe opinie i widżet „Trustpilot 4,8”. Na samym Trustpilot ocena też długo wyglądała dobrze, bo część opinii kupiono.
- ✔ Prawdziwy profil na Trustpilot ma ocenę 2,1, a nie 4,8. Widżet na stronie to zwykły obrazek.
- ✔ 180 opinii na 5 gwiazdek przyszło w 3 dni. Konta mają po jednej opinii i powtarzają te same zdania.
- ✔ Starsze opinie na 1 gwiazdkę opisują to samo: wpłata i brak towaru.
- ✔ NIP ze strony należy do firmy budowlanej z innego miasta.
- ○ Można zapłacić tylko przelewem.
- ○ Ceny są dużo niższe niż gdzie indziej. *Podejrzane, ale wyprzedaże się zdarzają.*
- ✖ Telefony na zdjęciach są prawdziwe. *To zdjęcia producenta, każdy sklep ich używa.*
- ✖ Artykuł „10 najlepszych sklepów” poleca TechOkazja24. *Na dole jest dopisek „materiał sponsorowany”.*

#### 13. Brzydki sklep, uczciwy sprzedawca
**Prawda** · średnia
Czytelnik pyta, czy sklep z częściami do rowerów istnieje naprawdę: strona jak z 2008 roku, ocena tylko 3,6. **Teza:** „to legalnie działający sklep, który wysyła towar”. Nie oceniamy, czy jest dobry.
- ✔ CEIDG: firma działa od 2009 roku pod tym samym adresem i NIP-em.
- ✔ Wayback Machine ma kopie sklepu z 15 lat.
- ✔ Opinie są rozłożone w czasie, a sklep odpowiada na skargi i oddaje pieniądze.
- ○ Street View pokazuje szyld pod tym adresem. *Potwierdza lokal, ale nie jakość obsługi.*
- ✖ Opinie na 1 gwiazdkę dotyczą opóźnień z marca. *Sklep się wtedy przeprowadzał i o tym informował, towar dotarł.*
- ✖ Strona wygląda staro i ma literówki. *Wygląd nie mówi nic o uczciwości.*

#### 14. Znany prezenter poleca inwestycję
**Oszustwo** · średnia
W nagraniu prezenter (postać zmyślona) obiecuje 8000 zł miesięcznie z wpłaty 1000 zł.
- ✔ Firma jest na liście ostrzeżeń publicznych KNF.
- ✔ Klatka prowadzi do oryginału: wywiadu o gotowaniu z 2023 roku, z tym samym ubraniem i tłem.
- ✔ Prezenter na zweryfikowanym profilu pisze, że to nie on.
- ○ Ruch ust nie zgadza się z głosem. *Wskazówka, ale tak samo wygląda źle zsynchronizowany film.*
- ✖ Wykrywacz AI: „52% szans na AI”. *Tak samo dobrze można rzucić monetą.*
- ✖ W komentarzach 300 osób chwali się zyskiem. *Konta są nowe i piszą to samo.*

#### 15. Słuchawki przecenione o 70%
**Manipulacja** · średnia
Post poleca promocję: „Z 899 zł na 269 zł, tylko dziś!”. **Teza:** „to obniżka o 70%”. Sklep jest prawdziwy, chodzi o promocję.
- ✔ Historia cen: przez ostatnie pół roku kosztowały 259–279 zł.
- ✔ Kopia w Wayback Machine sprzed tygodnia: 259 zł.
- ✔ Drobny druk na stronie: najniższa cena z 30 dni to 259 zł.
- ○ W innych sklepach kosztują 265 zł.
- ✖ Sklep istnieje i dostarcza towar. *Prawda, ale sprawdzamy promocję, a nie sklep.*
- ✖ Słuchawki mają dobre recenzje. *Nie na temat.*

#### 16. Sieć sklepów rozdaje bony
**Oszustwo** · łatwa
Profil „Koszyk Polska” rozda 50 bonów po 1000 zł za udostępnienie i komentarz.
- ✔ Profil założono 4 dni temu i dwa razy zmienił nazwę.
- ✔ Prawdziwy profil sieci działa od 2012 roku i ostrzega przed tym konkursem.
- ✔ „Zwycięzca” dostaje link do formularza z danymi karty.
- ○ Post ma błędy językowe.
- ✖ 14 tysięcy udostępnień. *Popularność to warunek konkursu, a nie dowód.*
- ✖ Niebieski znaczek przy nazwie. *Jest namalowany na zdjęciu profilowym.*

#### 17. Zbiórka na operację chłopca
**Oszustwo** · trudna
Poruszający post ze zdjęciem dziecka i numerem konta. 200 tys. zł potrzebne „do piątku”.
- ✔ TinEye: to samo zdjęcie jest w zbiórce innej rodziny z 2024 roku, z innym imieniem.
- ✔ Rodzina chłopca napisała w listopadzie, że ktoś kradnie jego zdjęcia.
- ✔ Szpital z posta informuje, że nie wykonuje takich operacji.
- ○ Konto należy do osoby prywatnej. *Tak bywa też w uczciwych zbiórkach.*
- ✖ Zbiórki nie ma w portalu zbiorki.gov.pl. *Zgłasza się tam zbieranie gotówki i darów w miejscach publicznych, a nie przelewy.*
- ✖ Autor wstawił zdjęcie dokumentu medycznego. *Nie da się go odczytać ani sprawdzić.*

#### 18. „Unia zakazuje gotówki od 2027 roku”
**Manipulacja** · średnia
Post wzywa do wypłacenia oszczędności, zanim gotówka „zniknie”.
- ✔ Przepisy UE wprowadzają limit 10 tys. euro na płatność gotówką u przedsiębiorcy, a nie zakaz.
- ✔ Limit nie obejmuje rozliczeń między osobami prywatnymi.
- ✔ Zaczyna obowiązywać 10 lipca 2027 roku, więc data w poście ma źródło w prawdziwych przepisach. *Ten dowód odróżnia Manipulację od Fałszu.*
- ○ Autor posta sprzedaje złote monety. *Ma interes, ale to nie obala tezy.*
- ✖ Sklep w Szwecji nie przyjmuje gotówki. *To decyzja sklepu w innym kraju.*
- ✖ Dane o spadku płatności gotówką w Polsce. *Pokazują zwyczaje, a nie przepisy.*

#### 19. Paragon grozy: 486 zł za rybę
**Manipulacja** · łatwa
Zdjęcie dołu paragonu z nadmorskiej smażalni. „Za jedną rybę z frytkami!” **Teza:** „486 zł zapłacono za jedną porcję”.
- ✔ Pełny paragon z komentarza pod postem: 4 obiady, napoje i desery.
- ✔ Menu na stronie smażalni: porcja z frytkami kosztuje 62 zł.
- ✔ Kalkulator: suma pozycji zgadza się z kwotą, czyli około 120 zł na osobę.
- ○ Na oryginalnym zdjęciu widać zagiętą górę paragonu.
- ✖ Opinie w Mapach Google: „drogo”. *To opinia, nie ma związku z tym rachunkiem.*
- ✖ Artykuł o innym „paragonie grozy” z 2023 roku. *Inny lokal i rok.*

#### 20. Kawalerka za 1100 zł
**Oszustwo** · średnia
Ogłoszenie w świetnej cenie. Właściciel jest „w Norwegii” i prosi o 1500 zł zaliczki przed oglądaniem.
- ✔ TinEye: zdjęcia pochodzą z oferty hotelu w Portugalii.
- ✔ Street View: pod tym numerem stoi hala magazynowa, a ogłoszenie opisuje „kamienicę z 1930 roku”. *Tu Street View się liczy: zdjęcie ma rok, a kamienica w tym czasie nie powstaje.*
- ✔ Inne ogłoszenia z tej dzielnicy: podobne mieszkania kosztują 2000–2300 zł. *Zmiana przy przeglądzie: wcześniej źródłem był GUS, ale GUS nie podaje cen najmu w miastach.*
- ○ Właściciel nie chce rozmowy wideo.
- ✖ Przysłał skan dowodu osobistego. *Często jest skradziony innej ofierze.*
- ✖ Ulica istnieje na mapie. *Ulica tak, mieszkanie nie.*

### C. Zdrowie i nauka

#### 21. GlikoStop „leczy cukrzycę w 14 dni”
**Oszustwo** · średnia
Reklama kropli z cytatem „doktora Wolskiego” i hasłem „zarejestrowany w GIS”.
- ✔ Nie ma go w rejestrze leków. To suplement, czyli żywność.
- ✔ Zdjęcie „doktora” pochodzi z banku zdjęć.
- ✔ W rejestrze lekarzy nie ma takiej osoby.
- ○ Strona ma licznik „zostało 7 sztuk”, który po odświeżeniu zaczyna od nowa.
- ✖ Produkt naprawdę figuruje w rejestrze GIS. *To zgłoszenie producenta, a nie potwierdzenie działania.*
- ✖ Badanie o wpływie cynamonu na cukier. *Dotyczy innej substancji i 20 osób.*

#### 22. „60% zabitych kierowców miało zapięte pasy”
**Manipulacja** · trudna
Grafika z raportu policji w powiecie ma dowodzić, że pasy nie ratują życia: „Większość zabitych była zapięta!”. Liczba jest prawdziwa, wniosek nie.
*Zmiana przy przeglądzie:* w pierwszej wersji chodziło o szczepionkę na grypę i 85% zaszczepionych seniorów. W Polsce na grypę szczepi się około 16% seniorów, a danych dla domów opieki nie znalazłem, więc liczba byłaby zmyślona. Pasy zapina około 95% kierowców (KRBRD), więc ten sam błąd rozumowania stoi na prawdziwych danych. Przy okazji sprawa nie dotyka szczepień, przy których zmyślona statystyka mogłaby zaszkodzić.
- ✔ Badanie KRBRD: pasy zapina około 95% kierowców, więc 60% to dużo mniej, niż wynikałoby z przypadku.
- ✔ Kalkulator: w przeliczeniu na 1000 kierowców niezapięci giną ponad 12 razy częściej (40/5 wobec 60/95).
- ✔ Autorzy raportu piszą wprost, że taki wniosek jest błędny.
- ○ Dane dotyczą jednego powiatu i jednego roku.
- ✖ Raport potwierdza 60%. *Nikt nie kwestionuje liczby, tylko wniosek.*
- ✖ Wpis kierowcy: „pas złamał mi żebra”. *Jeden przypadek niczego nie pokazuje, a bez pasa obrażenia byłyby zwykle cięższe.*

#### 23. Naukowcy: czekolada odchudza
**Manipulacja** · średnia
Portal: „Przełomowe badanie! Jedz tabliczkę dziennie i chudnij”.
- ✔ Google Scholar: w badaniu wzięło udział 15 osób przez 3 tygodnie.
- ✔ Uczestnicy byli też na diecie o obniżonej kaloryczności.
- ✔ Badanie sfinansował producent słodyczy.
- ○ Pismo publikuje artykuły za opłatą. *Wiele dobrych pism też.*
- ✖ Dziesięć portali podało to samo. *Wszystkie przepisały jeden komunikat prasowy.*
- ✖ Autor ma tytuł profesora. *Tytuł nie naprawia słabego badania.*

#### 24. Woda nie do picia w trzech dzielnicach
**Prawda** · średnia
Post ostrzega przed bakteriami coli w kranie. Ludzie piszą, że to panika.
- ✔ Komunikat Sanepidu z wczoraj wymienia te trzy dzielnice.
- ✔ Wodociągi podają miejsca, gdzie stoją beczkowozy.
- ✔ Wynik badania wody z 16 grudnia przekracza normę.
- ○ Szkoła w jednej z dzielnic zamknęła stołówkę. *Pasuje, ale nie podaje powodu.*
- ✖ Komunikat „woda zdatna do picia”. *Pochodzi z marca 2024 roku.*
- ✖ „Piję od rana i nic mi nie jest”. *To nie badanie.*
- ✖ Wpis Grzegorza Wolnego o wodzie. *Ten sam autor kłamał w sprawie powodzi, ale to nie przesądza o tej informacji.*

#### 25. Wycofano lek na nadciśnienie
**Prawda** · średnia
Zdjęcie pudełka i tekst: „Sprawdź serię, lek wycofany!”. Nazwa leku jest zmyślona.
- ✔ Decyzja GIF wymienia nazwę, dawkę i numery serii.
- ✔ Numer serii z posta zgadza się z decyzją.
- ✔ Producent potwierdził wycofanie.
- ○ Aptekarz w komentarzu potwierdza. *Nie wiadomo, kim jest.*
- ✖ Lek nadal figuruje w rejestrze leków. *Wycofano serie, a nie cały lek.*
- ✖ Apteka internetowa wciąż go sprzedaje. *Ma inną serię.*

#### 26. Ptaki spadły po włączeniu masztu 5G
**Fałsz** · łatwa
Zdjęcie martwych ptaków na ulicy i maszt w tle.
- ✔ TinEye: zdjęcie zrobiono za granicą w Nowy Rok 2021, po pokazie fajerwerków.
- ✔ Mapa nadajników UKE: maszt na zdjęciu ma tylko nadajniki LTE, 5G w tym miejscu nie działa.
- ✔ Powiatowy weterynarz nie miał takiego zgłoszenia.
- ○ Post ma tylko jedno zdjęcie i nie podaje ulicy.
- ✖ W Kamieńcu naprawdę stoi maszt. *Istnienie masztu nie dowodzi wpływu na ptaki.*
- ✖ Petycja przeciw masztowi ma 900 podpisów. *To opinia, a nie dowód.*

#### 27. Głosówka od „koleżanki pielęgniarki”
**Niepotwierdzone** · trudna
„W szpitalu zamknęli oddział, nieznany wirus, media milczą”.
- ✔ Szpital potwierdza wstrzymanie odwiedzin, ale nie podaje przyczyny.
- ✔ Sanepid: „trwają badania, wyniki jutro”.
- ✔ Głosówka ma oznaczenie „Przekazana wiele razy”, a osoba, która ją wysłała, pisze: „dostałam od znajomej”. *Nie wiadomo, kto ją nagrał. Zmiana przy przeglądzie: wcześniej dowodem był sam wniosek, którego nie da się wyciąć.*
- ○ Portal Kamieniec24 cytuje samą głosówkę. *To echo, a nie źródło.*
- ✖ Ta sama treść krążyła w 2020 roku w innym mieście. *Tamta była fałszywa, ale tu odwiedziny naprawdę wstrzymano.*
- ✖ W szpitalu brakuje pielęgniarek, pisze portal. *Nie na temat.*
- *Nauka: „nie wiem jeszcze” to też porządny werdykt.*

#### 28. Zorza polarna nad Kamieńcem
**Prawda** · średnia
Różowo-zielone niebo nad mostem. „Za ładne, to AI”.
- ✔ Dane o aktywności geomagnetycznej: tej nocy była silna burza.
- ✔ Kamera miejska pokazuje to samo niebo o tej samej godzinie.
- ✔ Autor udostępnił oryginalny plik z datą, aparatem i czasem naświetlania 8 s.
- ○ Zorzę widziano tej nocy w innych miastach.
- ✖ Wykrywacz AI: „71% szans na AI”. *Nocne zdjęcia z długim czasem często go mylą.*
- ✖ „Wyszedłem i nic nie widziałem”. *Aparat zbiera więcej światła niż oko.*

### D. Polityka i społeczeństwo

#### 29. „Emeryci mnie nie obchodzą”
**Manipulacja** · średnia
Sześciosekundowe nagranie burmistrza z sesji rady.
- ✔ Pełne nagranie: „Nie mogę powiedzieć, że emeryci mnie nie obchodzą”.
- ✔ Protokół z sesji zawiera całe zdanie.
- ✔ Pierwszy opublikował klip profil kontrkandydata, już przycięty.
- ○ Obraz na początku klipu przeskakuje.
- ✖ Burmistrz nie odpowiedział na pytanie o klip. *Milczenie nie jest przyznaniem się.*
- ✖ Dwa lata temu radni obcięli zniżki seniorom. *To prawda, ale nie dowodzi, że padły te słowa.*

#### 30. Wykres, na którym bezrobocie „wystrzeliło”
**Manipulacja** · średnia
Na wykresie słupek jest pięć razy wyższy niż rok wcześniej.
- ✔ Oś zaczyna się od 5,0%, a nie od zera.
- ✔ Dane GUS: wzrost z 5,1% do 5,5%.
- ✔ Pominięto poprzednie lata, kiedy bezrobocie było wyższe.
- ○ Na wykresie nie ma źródła danych.
- ✖ Liczby na wykresie zgadzają się z GUS. *Liczby tak, rysunek wprowadza w błąd.*
- ✖ Duży zakład zwolnił 80 osób. *Prawda, ale nie tłumaczy wyglądu wykresu.*

#### 31. „Przestępczość wzrosła o 300% po otwarciu ośrodka”
**Manipulacja** · trudna
Post łączy otwarcie ośrodka dla cudzoziemców ze wzrostem przestępczości.
- ✔ Dane policji: chodzi o kradzieże rowerów, wzrost z 1 do 4.
- ✔ Trzy z czterech kradzieży były przed otwarciem ośrodka.
- ✔ Ogólna liczba przestępstw w dzielnicy spadła.
- ○ Policja zatrzymała sprawcę dwóch kradzieży, to mieszkaniec miasta. *Wyjaśnia dwie z czterech.*
- ✖ 300% jest policzone poprawnie. *Przy tak małych liczbach procent nic nie mówi.*
- ✖ Artykuł o bójce przy ośrodku w innym mieście. *Inne miejsce i zdarzenie.*

#### 32. Czołgi jadą na granicę
**Manipulacja** · średnia
Nagranie pociągu z czołgami. „Dziś rano, zaczyna się, nic nie mówią!”
- ✔ Klatka z filmu prowadzi do nagrania z czerwca 2024 roku.
- ✔ Artykuł z 2024 roku: transport na zapowiedziane ćwiczenia.
- ✔ Na nagraniu drzewa są zielone, a jest grudzień.
- ○ Na filmie widać nazwę stacji, Street View ją potwierdza. *Miejsce się zgadza, ale teza dotyczy daty.*
- ✖ Wojsko nie skomentowało nagrania. *Brak komentarza to nie potwierdzenie.*
- ✖ W styczniu planowane są ćwiczenia. *To inne wydarzenie niż na filmie.*

#### 33. Nalot nagrany telefonem
**Fałsz** · średnia
Nocny film z rakietami, podpisany nazwą miasta objętego wojną. To fragment gry komputerowej.
- ✔ Klatka prowadzi do filmu z rozgrywki na YouTube sprzed 3 lat.
- ✔ W rogu widać fragment licznika amunicji, obcięty przy kadrowaniu.
- ✔ Opis oryginału podaje tytuł gry.
- ○ Film ma słabą jakość. *Prawdziwe nagrania też.*
- ✖ Tej nocy w tym mieście naprawdę był alarm. *Alarm był, ale to nie jego nagranie.*
- ✖ Film udostępniło konto z niebieskim znaczkiem. *Znaczek na X można kupić.*

#### 34. Wybory przez dwa dni
**Fałsz** · łatwa
Grafika z logo komisji: „W wyborach do Sejmu w 2027 roku wyborcy Wspólnego Kierunku głosują w poniedziałek, z powodu frekwencji”. Partia jest zmyślona.
*Zmiana przy przeglądzie:* w pierwszej wersji wybory były nieokreślone. Trybunał Konstytucyjny w 2011 roku uznał dwudniowe głosowanie za niezgodne z konstytucją tylko w wyborach do Sejmu, Senatu i na prezydenta. W wyborach samorządowych i do Parlamentu Europejskiego je dopuścił. Dlatego sprawa dotyczy wyborów do Sejmu.
- ✔ PKW: wybory do Sejmu odbywają się w jednym dniu, wolnym od pracy, dla wszystkich wyborców tak samo.
- ✔ Na stronie komisji nie ma takiej grafiki, a jej logo jest stare.
- ✔ Komunikat dementujący grafikę.
- ○ Opublikowało ją anonimowe konto.
- ✖ W 2020 roku zmieniano termin wyborów. *Inne wybory i przyczyna.*
- ✖ W innym kraju głosuje się dwa dni. *To inne prawo.*

#### 35. Poseł zagłosował przeciw dodatkom dla strażaków
**Prawda** · trudna
Tak twierdzi portal. Poseł (postać zmyślona) odpowiada: „Kłamstwo, głosowałem za!”.
- ✔ Wyniki głosowania nad całą ustawą: „przeciw”.
- ✔ Numer druku i głosowania w artykule się zgadza.
- ✔ Stenogram: poseł uzasadnia sprzeciw kosztami.
- ○ Cały jego klub głosował przeciw.
- ✖ Wydruk, który pokazał poseł, z głosem „za”. *Dotyczy poprawki do tej samej ustawy, a nie całości.*
- ✖ Zdjęcie posła ze strażakami. *Nie na temat.*

#### 36. „Tysiące mieszkańców” przeciw ścieżce rowerowej
**Manipulacja** · trudna
Pod wpisem miasta setki oburzonych komentarzy. Portal pisze o „buncie miasta”.
- ✔ 46 kont założono tego samego dnia i piszą prawie to samo.
- ✔ Te same konta komentowały wcześniej sprawy innego miasta.
- ✔ W konsultacjach 71% z 1200 mieszkańców poparło ścieżkę.
- ○ Wiele kont nie ma zdjęcia. *Prawdziwi ludzie też miewają puste profile.*
- ✖ Pani Krystyna naprawdę jest przeciw. *Ma prawo i jest prawdziwa, ale jedna osoba to nie tysiące.*
- ✖ Ścieżka zabierze 30 miejsc parkingowych. *Argument w sporze, ale nie mówi nic o liczbie przeciwników.*

#### 37. Zrzut ekranu: burmistrz aresztowany
**Fałsz** · średnia
Obrazek wygląda jak artykuł z Kamieniec24. „Szybko usunęli, ale mam zrzut!”
- ✔ Burmistrz prowadził dziś sesję, trwa transmisja na żywo.
- ✔ Kamieniec24 pisze, że to przeróbka.
- ✔ Zrzut ma inną czcionkę i podpis dziennikarza, który nie pracuje w portalu.
- ○ Wayback Machine nie ma takiego artykułu. *Nie zapisuje wszystkiego, więc to tylko poszlaka.*
- ✖ Na stronie portalu nie ma tekstu, więc go usunięto. *Albo nigdy go nie było. Brak strony nie potwierdza zrzutu.*
- ✖ W 2022 roku skontrolowano wydatki urzędu. *Inna sprawa, bez zarzutów.*

#### 38. Matura z matematyki znika od 2027 roku
**Fałsz** · łatwa
Grafika krąży po klasowych grupach: „Oficjalnie! Matematyka już nieobowiązkowa”.
- ✔ Informator CKE na 2027 rok: matematyka jest obowiązkowa.
- ✔ Ministerstwo nie ma takiego projektu i odpowiedziało na pytania o grafikę.
- ✔ Pierwszy wpis to profil z memami, z dopiskiem „marzenia”.
- ○ Grafika nie podaje numeru rozporządzenia.
- ✖ Petycja o zniesienie ma 40 tys. podpisów. *Petycja to prośba, a nie decyzja.*
- ✖ Ekspert w wywiadzie popiera zmianę. *To opinia.*

### E. Codzienne i lokalne

#### 39. Jutro nie ma lekcji
**Prawda** · łatwa
Uczniowie rozsyłają zrzut z dziennika: awaria ogrzewania, szkoła zamknięta. Rodzice podejrzewają żart.
- ✔ Komunikat urzędu miasta potwierdza zamknięcie szkoły.
- ✔ Profil szkoły opublikował to samo godzinę wcześniej.
- ✔ Ciepłownia podaje awarię na tej ulicy.
- ○ Zrzut wygląda jak prawdziwy dziennik. *Zrzut łatwo przerobić.*
- ✖ Na stronie szkoły nic o tym nie ma. *Ostatni wpis jest z października, nikt jej nie aktualizuje.*
- ✖ W zeszłym roku uczniowie zrobili taki żart. *Wtedy tak, dziś to prawda.*

#### 40. Puma pod miastem
**Niepotwierdzone** · średnia
Rozmazane zdjęcie dużego kota na skraju lasu.
- ✔ Plik jest oryginalny i z wczoraj, ale zwierzę ma na nim kilkadziesiąt pikseli.
- ✔ Leśnicy: ślady są niewyraźne, ustawiono fotopułapki.
- ✔ Gmina i policja nie mają innych zgłoszeń z tej okolicy. *Brak drugiego świadka. Tu „cisza” się liczy, bo wspiera werdykt Niepotwierdzone, a nie Fałsz.*
- ○ Przyrodnik: „to może być duży kot domowy”. *Sam zaznacza, że nie ma pewności.*
- ○ Na zdjęciu nie ma nic, z czym można porównać wielkość zwierzęcia. *Kotwica na całym zdjęciu. Słaby, bo to obserwacja gracza, a nie źródło.*
- ✖ W pobliskim zoo nie brakuje pumy. *Mogła uciec komuś innemu, to nie wyklucza.*
- ✖ W 2021 roku widziano pumę 300 km dalej. *Inny czas i miejsce.*

#### 41. Zaginęła piętnastolatka
**Manipulacja** · łatwa
Poruszający apel ze zdjęciem i numerem telefonu. 30 tys. udostępnień. **Teza:** „dziewczyna jest teraz zaginiona”. Dane osoby są zmyślone, a ilustracja nie przedstawia prawdziwego dziecka.
- ✔ Policja: dziewczyna odnalazła się w marcu 2023 roku.
- ✔ Pierwszy apel opublikowano w marcu 2023, nowy post nie ma daty.
- ✔ Rodzina prosi, żeby go nie udostępniać.
- ○ Numer z posta jest nieaktywny.
- ✖ Zdjęcie i nazwisko są prawdziwe. *Były prawdziwe, ale sprawa jest zakończona.*
- ✖ Autor ma dobre intencje. *To nie zmienia faktów.*
- *Nauka: stary apel szkodzi osobie, która się odnalazła.*

#### 42. Biały bus porywa dzieci
**Fałsz** · łatwa
Łańcuszek z grupy rodziców: „Kręci się pod szkołami, prześlij dalej!”.
- ✔ Policja: żadnych takich zgłoszeń.
- ✔ Ten sam tekst krążył w 5 miastach, zmienia się tylko nazwa.
- ✔ Najstarsza wersja pochodzi z 2017 roku.
- ○ Tekst nie podaje daty, ulicy ani źródła.
- ✖ Zdjęcie białego busa pod szkołą. *To dostawca ze stołówki, ma logo na drzwiach.*
- ✖ Dyrektorka prosi rodziców o ostrożność. *Napisała to po łańcuszku, nie potwierdza go.*

#### 43. Nikt nie pochwalił jego konia z chleba
**Fałsz** · łatwa
Zdjęcie: 90-letni piekarz i ogromny koń z chleba. „Nikt mi nie pogratulował”.
- ✔ Na zdjęciu dłoń ma sześć palców, a napis na szyldzie to przypadkowe znaki.
- ✔ Ten sam profil ma 30 podobnych „rzeźb”, za każdym razem innego staruszka.
- ✔ Opis profilu: „treści tworzone przez AI”.
- ○ Wykrywacz AI: 93%. *Zgadza się, ale to nadal szacunek.*
- ✖ TinEye nie ma wyników. *Nowe zdjęcie też by ich nie miało.*
- ✖ 50 tys. gratulacji w komentarzach. *Ludzie uwierzyli, to nie dowód.*

#### 44. Opłata za siedzenie na ławce
**Satyra** · średnia
Portal „Wieści z Powiatu” podaje na serio: 2 zł za każde 15 minut na rynku.
*Zmiana przy przeglądzie:* źródłem był Głos Absurdu, czyli ten sam serwis co w obecnej sprawie z kotami. Gracz, który go pamięta, rozwiązałby sprawę bez sprawdzania. Teraz to „Kurier Bzdurny”, który zakładkę „O nas” ma schowaną w stopce.
- ✔ Ten sam tekst ukazał się dzień wcześniej w Kurierze Bzdurnym.
- ✔ Kurier Bzdurny w stopce, w zakładce „O nas”, pisze, że jest satyryczny.
- ✔ „Cytowany” urzędnik to dr inż. Siedzisław Ławecki, w urzędzie nie ma takiej osoby.
- ○ W uchwałach miasta nie ma takiej opłaty.
- ✖ „Wieści z Powiatu” to zwykły portal od 2015 roku. *Prawdziwy portal też może przepisać żart.*
- ✖ Miasto podniosło ceny parkowania. *Prawda, ale to inna opłata.*

#### 45. Ratusz zostanie różowy
**Satyra** · średnia
Artykuł z oficjalnej strony miasta, z wizualizacją. Krąży bez daty.
- ✔ Na stronie miasta widać datę: 1 kwietnia 2025.
- ✔ Dzień później miasto dopisało: „To był nasz żart na prima aprilis”.
- ✔ Kopia w Wayback Machine pokazuje ten dopisek.
- ○ Wizualizację zrobiono w programie graficznym. *Prawdziwe projekty też się tak robi.*
- ✖ Artykuł jest na oficjalnej stronie urzędu. *Jest, i właśnie dlatego żart zadziałał.*
- ✖ Ratusz naprawdę będzie remontowany. *Przetarg dotyczy dachu, a nie koloru.*

#### 46. Trujący dym nad fabryką
**Manipulacja** · trudna
„Dziś o 8 rano! Trują nas, kiedy śpimy”. Zdjęcie ciemnego obłoku nad kominem.
- ✔ SunCalc: cienie na zdjęciu odpowiadają popołudniu, a nie 8 rano.
- ✔ Oryginał z 2022 roku ma jaśniejsze kolory, w nowej wersji obłok przyciemniono.
- ✔ Z tego komina wylatuje para z chłodni, potwierdza to pozwolenie zakładu.
- ○ Stacja pomiarowa: powietrze dziś w normie. *Stoi po drugiej stronie miasta.*
- ✖ Street View pokazuje tę fabrykę. *Miejsce się zgadza, ale nie data i kolor dymu.*
- ✖ Zakład zapłacił karę w 2018 roku. *Za ścieki, a nie za dym.*

#### 47. Dzik w galerii handlowej
**Prawda** · łatwa
Zdjęcie: dzik biega między sklepami. „Na pewno AI”.
- ✔ Straż miejska potwierdza interwencję i godzinę.
- ✔ Drugie zdjęcie, zrobione przez inną osobę z innego miejsca.
- ✔ Wnętrze zgadza się ze zdjęciami galerii w Mapach Google.
- ○ Portal opisał sprawę na podstawie zdjęcia. *Nie dodał niczego własnego.*
- ✖ Podobne zdjęcie dzika z Włoch. *Inne zwierzę i miejsce.*
- ✖ Galeria napisała „zapraszamy na dzikie promocje”. *To żart po fakcie, a nie dowód na reklamę.*

#### 48. Kino „Wisła” do wyburzenia
**Niepotwierdzone** · średnia
„Deweloper kupił kino, w styczniu wchodzą koparki!”
- ✔ Urząd: wniosek o warunki zabudowy złożono, decyzji nie ma.
- ✔ Właściciel: „rozmawiamy z kilkoma firmami, nic nie podpisano”.
- ✔ W wydanych pozwoleniach nie ma zgody na rozbiórkę.
- ○ Kino nie ma repertuaru na styczeń. *W poprzednich latach też publikowało go późno.*
- ✖ Wizualizacja apartamentowca. *Pochodzi z innego miasta, znajdzie ją Google Lens.*
- ✖ Petycja w obronie kina. *Pokazuje obawy, a nie decyzję.*

#### 49. Bomba na budowie, ewakuacja 2000 osób
**Prawda** · trudna
Informacja jest prawdziwa, ale zdjęcie w poście pochodzi z innego miasta. **Teza:** „trwa ewakuacja”.
*Uwaga przy przeglądzie:* to odwrotność powodzi (stare zdjęcie, a tam werdykt Manipulacja). Odpowiedź szefowej musi wprost wyjaśnić różnicę: w powodzi zdjęcie było jedynym dowodem tezy, tutaj teza ma niezależne potwierdzenie. Tej sprawy nie losujemy na tej samej zmianie co powódź, bo wyglądałyby na sprzeczne.
- ✔ Komunikat miasta z dziś: lista ulic i miejsc zbiórki.
- ✔ Policja i wojsko potwierdzają znalezienie niewybuchu.
- ✔ Przewoźnik zmienił trasy autobusów z powodu ewakuacji.
- ○ Zdjęcie w poście jest z 2019 roku z innego miasta. *Warto to zaznaczyć, ale ewakuacja i tak trwa.*
- ✖ Konto autora ma miesiąc. *Nowe konto też może podać prawdę.*
- ✖ Na Street View nie widać budowy. *Zdjęcie jest z sierpnia 2025, budowa ruszyła później.*

#### 50. Miasto dopłaca 8000 zł do wymiany pieca
**Prawda** · średnia
Ulotka wygląda podejrzanie podobnie do fałszywego bonu energetycznego.
- ✔ Program jest na stronie urzędu i w dane.gov.pl, z numerem uchwały.
- ✔ Wniosek składa się w urzędzie albo przez ePUAP, bez danych karty.
- ✔ Uchwała podaje tę samą kwotę i warunki.
- ○ Adres na ulotce prowadzi do `kamieniec.gov.pl`. *Dobry znak, ale ulotka może zawierać błędy.*
- ✖ Ostrzeżenie urzędu przed fałszywym bonem. *Dotyczy innego programu.*
- ✖ „Nikt nie daje pieniędzy za darmo”. *To przeczucie, a nie dowód.*

### F. Dopisane przy przeglądzie

#### 51. Zakaz grillowania w parzyste weekendy
**Satyra** · średnia
Zrzut ekranu wpisu „Urzędu Miasta Kamieniec”: od kwietnia zakaz grillowania na balkonach w parzyste weekendy. Krąży po grupach osiedlowych, a ludzie dzwonią do urzędu. **Teza:** „miasto wprowadza taki zakaz”.
Czego uczy: zrzut ekranu ucina opis konta. W sprawach 44 i 45 żart zdradza portal albo data, tutaj profil.
- ✔ Opis profilu, którego zrzut nie pokazuje: „Konto parodiujące, niezwiązane z Urzędem Miasta”.
- ✔ Prawdziwy profil urzędu ma inną nazwę użytkownika i działa od 2011 roku. Parodia działa od 2023 roku.
- ✔ Inne wpisy parodii to oczywiste żarty, np. „rynek zostanie przemianowany na Plac Gołębi”.
- ○ W BIP nie ma takiej uchwały. *Pasuje, ale brak uchwały nie mówi, że to żart, a nie fałszywka.*
- ✖ Na zrzucie jest herb i nazwa urzędu. *Pozory oficjalności: parodia używa ich celowo.*
- ✖ Radny skomentował wpis z oburzeniem. *Reakcja polityka nie potwierdza, że zakaz istnieje.*

#### 52. Meteoryt spadł pod Kamieńcem
**Niepotwierdzone** · średnia
Nagranie z kamery samochodowej: jasny błysk nad lasem. Post: „Meteoryt spadł pod Kamieńcem, szukajcie kamieni!”. **Teza:** „meteoryt spadł pod Kamieńcem”.
Czego uczy: zjawisko jest prawdziwe, ale wniosek jeszcze nie. Różnica między Niepotwierdzonym a Manipulacją: wniosek nie jest fałszywy, tylko niesprawdzony.
- ✔ Sieć kamer bolidowych zarejestrowała tej nocy jasny bolid nad regionem. Wyliczony tor kończy się „w promieniu 30 km”.
- ✔ Astronomowie z obserwatorium piszą: „spadek możliwy, poszukiwania trwają, nie znaleziono fragmentów”.
- ✔ Godzina na nagraniu zgadza się z godziną bolidu, więc nagranie jest prawdziwe, ale nie pokazuje miejsca spadku.
- ○ Kilka osób z innych miast też widziało błysk. *Potwierdza bolid, a nie spadek pod Kamieńcem.*
- ✖ Zdjęcie „meteorytu” znalezionego w polu. *Zwykły kamień, nie wiadomo skąd. Lens znajduje go w sklepie ogrodniczym.*
- ✖ Wykrywacz AI: „nagranie prawdziwe w 88%”. *Nawet gdyby był pewny, nagranie nie pokazuje miejsca spadku.*
- *Nauka: prawdziwe nagranie nie potwierdza każdego wniosku, który ktoś do niego dopisał.*

## 4. Obecne 4 sprawy: do poprawy

- **Wszystkie cztery** mają dziś po 3–4 dowody i nie spełniają zasady 4 (3–4 trafne, 1–2 słabe, co najmniej 2 błędne). Każdej trzeba dopisać słabe i błędne dowody, a do tego tezę w wiadomości szefowej.
- **Powódź:** Street View ul. Rynkowej jako błędny dowód. Zdjęcie z sierpnia 2025 nie mówi nic o ostatniej nocy. Profil Grzegorza Wolnego jako słaby. Odczyt wodowskazu z 17.12 jako trafny.
- **Powódź, metadane:** Facebook usuwa metadane ze zdjęć, więc plik z posta nie może mieć daty wykonania. Datę pokaże oryginał z artykułu Kamieniec24.
- **Powódź, opis dowodu:** dowód „Brak informacji o powodzi w mediach i komunikatach służb” ma kotwice na komunikacie urzędu o stanie rzeki. Gracz wycina komunikat, a w odpowiedzi szefowej czyta o „braku informacji”. Opis trzeba zmienić na „Komunikat urzędu: stan rzeki poniżej ostrzegawczego, brak podtopień”.
- **Bon:** werdykt zmieni się na „Oszustwo”. Dojdą błędne dowody, np. kłódka i prawdziwy dodatek mieszkaniowy.
- **Bilety:** uchwała ma datę 28.11.2026, czyli sobotę. Zmiana na czwartek 26.11.2026.
- **Koty:** petycja zostaje błędnym dowodem. Dojdzie prawdziwy regulamin przewozu zwierząt jako trafny.
- **Nazwy kotwic:** dziś mają takie same nazwy jak dowody (`powodz-news`). Przy poprawkach zmieniamy je na nazwy opisujące treść (`google:kamieniec.gov.pl/komunikaty/sytuacja-hydrologiczna`) i wpisujemy w `anchors` dowodu.

## 5. Kolejność prac

0. **Zrobione:** Narzędzie Wycinanie, teczka sprawy, niewidoczne kotwice, ocena każdego wycinka w odpowiedzi szefowej.
1. **Zrobione (gałąź `etap-1-mechanika`): Mechanika:** uzasadnienia, trzy poziomy, punkty z sekcji 1, werdykt „Oszustwo”, teza sprawy, zasady losowania zmiany, trzy warstwy internetu (tło, sprawa w toku z nawiązującymi, wyniki-wypełniacze z 404), kotwice „brak” i „obszar obrazu”, test sprawdzający, czy każdy dowód da się znaleźć. Poprawa 4 obecnych spraw. **Rozpisane krok po kroku w [PLAN_MECHANIKI.md](PLAN_MECHANIKI.md)**, do wykonania przed dodawaniem nowych spraw.
2. **Zrobione (gałąź `etap-1-mechanika`): Sprawy bez nowych narzędzi** (wszystkie 21 spraw są w grze; razem z 4 obecnymi pula ma 25 spraw): 16, 17, 20, 26, 27, 34, 36–42, 44, 45, 47–52.
3. **Zrobione: Poczta, telefon, CERT i VirusTotal** oraz sprawy 1–10 (z dekoderem QR, bazą wycieków i kotwicami warunkowymi: pasek adresu, kłódka, nagłówki, zatrzymana klatka, wynik Kalkulatora i SunCalc).
4. **Zrobione: Sklepy i pieniądze:** Trustpilot, rejestry firm, wykaz VAT, historia cen, biblioteka reklam, KNF, sprawy 11–15, 18, 19.
5. **Zrobione: Zdrowie, liczby i wideo:** rejestry zdrowotne, Google Scholar, wykrywacz AI, SunCalc, odtwarzacz wideo, sprawy 21–25, 28–33, 35, 43, 46.

W grze jest całe 56 spraw. Świadome odstępstwa od planu:
- **Pary wycinków nie ma.** W sprawach 3, 25 i 46 wystarcza jeden wycinek, a porównanie opisuje uzasadnienie. Osobny mechanizm byłby trudny do wyjaśnienia i potrzebny tylko w trzech sprawach.
- **Tematy w zmianie:** doszła zasada „najwyżej 2 sprawy o tym samym temacie” (drugi i dalsze `tags`).
- **Sejm** to zwykłe strony w Edge, a nie osobne narzędzie. ISAP nie był potrzebny.
- **Wiadomość szefowej nie podpowiada dowodu:** może wskazać narzędzie, ale nie to, co w nim widać.

Po każdym etapie gra działa i da się w nią grać.

## 6. Źródła faktów

Sprawdzone 17.12.2026. Przed wdrożeniem danej sprawy trzeba jeszcze raz sprawdzić szczegóły.

- Edge i Chrome pokazują jako `xn--…` adres mieszający alfabety, a także nazwę w całości z cyrylicy udającej łacinkę, jeśli końcówka nie jest cyrylicka ani typowa dla stron w cyrylicy (`.ru`, `.ua` itp.). Dokumentacja podaje przykład `аррӏе.com` → `xn--80ak6aa92e.com`, a litery с, о, р, а są na liście liter udających łacinkę: [zasady Chromium](https://chromium.googlesource.com/chromium/src/+/main/docs/idn.md). Według [NASK](https://dns.pl/en/IDN) nazwa w `.pl` musi używać jednego zestawu znaków, dlatego w sprawie 2 jest `.com`.
- Wyłączanie 3G (sprawa 9): T-Mobile w 2023, Orange pod koniec 2025, Play i Plus w latach 2026–2027. Dla 2G nie ma jeszcze konkretnych terminów: [Benchmark](https://www.benchmark.pl/aktualnosci/orange-koniec-3g-t-mobile-play-plus.html), [Spider's Web o Plusie](https://spidersweb.pl/2026/05/plus-3g-koniec-data-ogloszenie-lte-5g.html), [Telepolis o 2G](https://www.telepolis.pl/wiadomosci/t-mobile-wylaczy-im-zasieg-znamy-date).
- Najniższa cena z 30 dni przed obniżką (sprawa 15) obowiązuje w sklepach internetowych i stacjonarnych, a UOKiK karze za jej złe podawanie. Wyjątek: produkt sprzedawany w obniżonej cenie przez całe 30 dni: [PARP](https://www.parp.gov.pl/component/content/article/86157:oznaczenie-obnizek-cen-w-jaki-sposob-zrobic-to-poprawidlowo), [Prawo.pl](https://www.prawo.pl/biznes/implementacja-dyrektywy-omnibus,519842.html).
- Pasy bezpieczeństwa (sprawa 22): według badania KRBRD z 2015 roku zapina je 95% kierowców i 96% pasażerów z przodu: [KRBRD](https://www.krbrd.gov.pl/nowe-dane-dot-stosowania-pasow-bezpieczenstwa-w-polsce/?print=pdf). Nowszych danych nie znalazłem. Na grypę szczepi się około 16% seniorów, dlatego sprawa nie dotyczy już szczepień: [mp.pl](https://www.mp.pl/szczepienia/aktualnosci/353785,szczepienia-seniorow-na-co-nas-stac).
- Głosowanie dwudniowe (sprawa 34): wyrok TK K 9/11 z 20 lipca 2011 r. uznał je za niezgodne z konstytucją w wyborach do Sejmu, Senatu i na prezydenta, a dopuścił w samorządowych i do Parlamentu Europejskiego: [Dz.U. 2011 nr 149 poz. 889](https://eli.gov.pl/eli/DU/2011/889/ogl/pol/pdf), [Wprost](https://www.wprost.pl/254092).
- Biała lista VAT (sprawa 3): płatność powyżej 15 000 zł na konto spoza wykazu oznacza utratę kosztu podatkowego i solidarną odpowiedzialność za VAT. Konto sprawdza się po NIP w wyszukiwarce Ministerstwa Finansów: [EY](https://www.ey.com/pl_pl/insights/tax/biala-lista-podatnikow-vat-co-to-jest), [ifirma](https://www.ifirma.pl/blog/biala-lista-podatnikow-vat-zasady-obowiazki-przedsiebiorcow-platnosci-i-konsekwencje/).
- Facebook usuwa ze zdjęć większość metadanych, w tym datę, aparat i GPS. Zostawia tylko niektóre pola o prawach autorskich: [IPTC](https://iptc.org/news/what-does-facebook-do-with-your-photo-metadata/). W Niemczech sąd w 2016 roku nakazał zachowywać EXIF, ale gra dzieje się w Polsce: [Benchmark](https://www.benchmark.pl/facebook-w-niemczech-usuwanie-metadanych-ze-zdjec-bezprawne-7263453981590081a).
- Limit gotówki 10 tys. euro od 10 lipca 2027: [Money.pl](https://www.money.pl/finanse/nowy-limit-gotowkowy-w-ue-czasu-zostalo-coraz-mniej-7290414622501152a.html), [Gazeta Prawna](https://www.gazetaprawna.pl/biznes/finanse-i-gospodarka/artykuly/11283308,unia-ukroci-popularny-proceder-czy-to-koniec-transakcji-gotowkowych-w.html).
- Przelewy na zbiórkę internetową nie wymagają zgłoszenia: [Warszawa 19115](https://warszawa19115.pl/-/zbiorki-publiczne), [Infor](https://www.infor.pl/prawo/nowosci-prawne/703167,Zbiorka-publiczna-online.html).
- Zgłaszanie SMS-ów na 8080 i lista ostrzeżeń: [gov.pl](https://www.gov.pl/web/baza-wiedzy/coraz-wiecej-prob-wyludzenia-przez-tzw-falszywe-sms-y-zachowaj-czujnosc).
- Suplement to żywność i nie wymaga pozwolenia: [Sanepid Lublin](https://www.gov.pl/web/wsse-lublin/suplementy-diety).

Pozostałe szczegóły dotyczą zmyślonych osób, firm i miejsc albo wiedzy ogólnej. Przed wdrożeniem każdej sprawy trzeba jeszcze sprawdzić w źródłach to, co mówi o prawdziwych instytucjach i przepisach.

Daty w planie sprawdziłem w kalendarzu: 17.12.2026 to czwartek, 28.11.2026 to sobota, 26.11.2026 to czwartek. Rachunki w sprawach 22 (40/5 wobec 60/95, czyli ponad 12 razy częściej) i 31 (z 1 do 4, czyli +300%) się zgadzają.
