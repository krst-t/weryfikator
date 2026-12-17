# Weryfikator: plan spraw i dowodów

50 nowych spraw do akceptacji. Razem z 4 obecnymi daje to 54. Nic z tego nie jest jeszcze wdrożone.

**Jak oceniać:** przy każdej sprawie wystarczy dopisać `TAK`, `NIE` albo uwagę. Numery się nie zmienią, nawet jeśli coś odpadnie.

## 1. Zasady

### Trzy rodzaje dowodów

| Znak | Rodzaj | Punkty | Co to znaczy |
|---|---|---|---|
| ✔ | trafny | +30 | rozstrzyga sprawę albo mocno wspiera werdykt |
| ○ | słaby | 0 | prawdziwy i na temat, ale sam niczego nie dowodzi; zajmuje jedno z 3 miejsc |
| ✖ | błędny | −30 i spadek zaufania | nie na temat, z innej daty lub miejsca, albo prowadzi do złego wniosku |

### Uczciwe haczyki
1. Każdy haczyk ma uzasadnienie, które gracz widzi po werdykcie. Jeśli nie da się go napisać w jednym zdaniu, haczyk odpada.
2. Opis dowodu jest neutralny. Nie zdradza, czy dowód jest dobry.
3. Wszystkie trzy rodzaje wyglądają w narzędziach tak samo.
4. Każda sprawa ma 8–12 dowodów, w tym 3–4 trafne, więc samo podświetlenie niczego nie podpowiada.
5. Ten sam typ dowodu raz jest trafny, a raz błędny. Street View nic nie wnosi w sprawie powodzi, ale rozstrzyga sprawę 20. Gracz musi myśleć, a nie zapamiętać „Street View = pułapka”.
6. Do każdego werdyktu da się dojść co najmniej dwiema drogami.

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

### Zmiany w obecnych elementach
- Nowy werdykt **Oszustwo** („ktoś chce wyłudzić pieniądze albo dane”). Dziś takie sprawy trafiłyby do „Fałszu”, a to co innego.
- Uzasadnienie przy każdym dowodzie i trzy poziomy oceny.
- Dowodem może być też: Street View, pojedyncza kopia w Wayback, wpis na profilu, każde pole WHOIS i metadanych.
- Dowód może należeć do kilku spraw i w każdej mieć inną ocenę.
- Strony główne miasta i portalu nie mogą podpowiadać rozwiązań spraw.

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

#### 2. Bank z jedną obcą literą
**Oszustwo** · trudna
Mail „Potwierdź dane logowania” z linkiem do `bаnk-wierny.com`. Litera „а” pochodzi z cyrylicy. W mailu adres wygląda normalnie, a w pasku Edge zmienia się w `xn--…`.
- ✔ Pasek adresu pokazuje `xn--…` zamiast nazwy banku.
- ✔ WHOIS: domena ma 3 dni, a prawdziwa domena banku działa od 2001 roku.
- ✔ Nagłówki: wiadomość nie przeszła kontroli SPF.
- ○ Mail zaczyna się od „Szanowny Kliencie”, bez nazwiska.
- ✖ Strona ma kłódkę i certyfikat. *Kłódka oznacza szyfrowane połączenie, a nie uczciwego właściciela.*
- ✖ VirusTotal: 0 wykryć. *Nowej strony nikt jeszcze nie zgłosił.*
- ✖ WHOIS prawdziwego banku jest w porządku. *Gracz sprawdził adres przepisany ręcznie, czyli inną domenę.*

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
- ✔ Córka odebrała pod starym numerem i niczego nie wysyłała.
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
SMS od operatora: „W styczniu wyłączamy sieć 3G, sprawdź swój telefon”. Wnuczka uważa, że to naciąganie na nowy aparat.
- ✔ Operator ma na stronie harmonogram wyłączania 3G.
- ✔ Portal branżowy opisuje to samo i cytuje rzecznika operatora.
- ✔ Wiadomość nie ma linku ani prośby o dane.
- ○ SMS przyszedł z nazwy operatora. *Nazwę można podrobić, samo to nie wystarczy.*
- ✖ Operator sprzedaje telefony na raty. *Ma w tym interes, ale to nie czyni informacji fałszywą.*
- ✖ Artykuł o wyłączeniu 3G w innym kraju. *Dotyczy innej sieci.*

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
Czytelnik pyta, czy sklep z częściami do rowerów istnieje naprawdę: strona jak z 2008 roku, ocena tylko 3,6. Teza do sprawdzenia: „to legalnie działający sklep”.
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
Post poleca promocję: „Z 899 zł na 269 zł, tylko dziś!”.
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
- ✔ Zaczyna obowiązywać 10 lipca 2027 roku, więc data w poście ma źródło w prawdziwych przepisach.
- ○ Autor posta sprzedaje złote monety. *Ma interes, ale to nie obala tezy.*
- ✖ Sklep w Szwecji nie przyjmuje gotówki. *To decyzja sklepu w innym kraju.*
- ✖ Dane o spadku płatności gotówką w Polsce. *Pokazują zwyczaje, a nie przepisy.*

#### 19. Paragon grozy: 486 zł za rybę
**Manipulacja** · łatwa
Zdjęcie dołu paragonu z nadmorskiej smażalni. „Za jedną rybę z frytkami!”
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
- ✔ Street View: pod tym numerem stoi hala magazynowa. *Tu Street View się liczy, bo budynek nie zamienia się w blok.*
- ✔ Dane GUS i inne ogłoszenia: takie mieszkania kosztują tu 2000–2300 zł.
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

#### 22. „60% chorych w szpitalu było zaszczepionych”
**Manipulacja** · trudna
Wykres ma dowodzić, że szczepionka na grypę szkodzi seniorom. Liczba jest prawdziwa, wniosek nie.
- ✔ W tej grupie wiekowej zaszczepiło się 85% osób, więc 60% to mniej, niż wynikałoby z przypadku.
- ✔ Kalkulator: w przeliczeniu na 1000 osób niezaszczepieni trafiali do szpitala prawie 4 razy częściej.
- ✔ Autorzy raportu piszą wprost, że taki wniosek jest błędny.
- ○ Dane dotyczą jednego województwa.
- ✖ Raport potwierdza 60%. *Nikt nie kwestionuje liczby, tylko wniosek.*
- ✖ Wpis: „zaszczepiłem się i byłem chory”. *Jeden przypadek niczego nie pokazuje.*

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
- ✔ Dane UKE: w tym miejscu nie ma czynnego nadajnika 5G.
- ✔ Powiatowy weterynarz nie miał takiego zgłoszenia.
- ○ Post ma tylko jedno zdjęcie i nie podaje ulicy.
- ✖ W Kamieńcu naprawdę stoi maszt. *Istnienie masztu nie dowodzi wpływu na ptaki.*
- ✖ Petycja przeciw masztowi ma 900 podpisów. *To opinia, a nie dowód.*

#### 27. Głosówka od „koleżanki pielęgniarki”
**Niepotwierdzone** · trudna
„W szpitalu zamknęli oddział, nieznany wirus, media milczą”.
- ✔ Szpital potwierdza wstrzymanie odwiedzin, ale nie podaje przyczyny.
- ✔ Sanepid: „trwają badania, wyniki jutro”.
- ✔ Nie wiadomo, kto nagrał wiadomość.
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
Grafika z logo komisji: „Z powodu frekwencji wyborcy Wspólnego Kierunku głosują w poniedziałek”. Partia i wybory są zmyślone.
- ✔ PKW: głosowanie trwa jeden dzień, w niedzielę.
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
- ✔ Na zdjęciu nie ma nic, z czym można porównać wielkość zwierzęcia.
- ○ Przyrodnik: „to może być duży kot domowy”. *Sam zaznacza, że nie ma pewności.*
- ✖ W pobliskim zoo nie brakuje pumy. *Mogła uciec komuś innemu, to nie wyklucza.*
- ✖ W 2021 roku widziano pumę 300 km dalej. *Inny czas i miejsce.*

#### 41. Zaginęła piętnastolatka
**Manipulacja** · łatwa
Poruszający apel ze zdjęciem i numerem telefonu. 30 tys. udostępnień.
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
- ✔ Ten sam tekst ukazał się dzień wcześniej w Głosie Absurdu.
- ✔ Głos Absurdu w zakładce „O nas” pisze, że jest satyryczny.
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
Informacja jest prawdziwa, ale zdjęcie w poście pochodzi z innego miasta. Gracz ocenia tezę: „trwa ewakuacja”.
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

## 4. Obecne 4 sprawy: do poprawy

- **Powódź:** Street View ul. Rynkowej jako błędny dowód. Zdjęcie z sierpnia 2025 nie mówi nic o ostatniej nocy. Profil Grzegorza Wolnego jako słaby. Odczyt wodowskazu z 17.12 jako trafny.
- **Powódź, metadane:** Facebook usuwa metadane ze zdjęć, więc plik z posta nie może mieć daty wykonania. Datę pokaże oryginał z artykułu Kamieniec24.
- **Bon:** werdykt zmieni się na „Oszustwo”. Dojdą błędne dowody, np. kłódka i prawdziwy dodatek mieszkaniowy.
- **Bilety:** uchwała ma datę 28.11.2026, czyli sobotę. Zmiana na czwartek 26.11.2026.
- **Koty:** petycja zostaje błędnym dowodem. Dojdzie prawdziwy regulamin przewozu zwierząt jako trafny.

## 5. Kolejność prac

1. **Mechanika:** uzasadnienia, trzy poziomy, werdykt „Oszustwo”, dowody w nowych miejscach, test sprawdzający, czy każdy dowód da się znaleźć. Poprawa 4 obecnych spraw.
2. **Sprawy bez nowych narzędzi:** 16, 17, 20, 26, 27, 34, 36–42, 44, 45, 47–50.
3. **Poczta, telefon, CERT i VirusTotal** oraz sprawy 1, 2, 4–6, 8–10 (z dekoderem QR i bazą wycieków).
4. **Sklepy i pieniądze:** Trustpilot, rejestry firm, wykaz VAT, historia cen, biblioteka reklam, sprawy 3, 7, 11–13, 15, 18, 19.
5. **Zdrowie, liczby i wideo:** pozostałe narzędzia i sprawy 14, 21–25, 28–33, 35, 43, 46.

Po każdym etapie gra działa i da się w nią grać.

## 6. Źródła faktów

Sprawdzone 17.12.2026. Przed wdrożeniem danej sprawy trzeba jeszcze raz sprawdzić szczegóły.

- Edge i Chrome pokazują adres mieszający alfabet łaciński z cyrylicą jako `xn--…`: [zasady Chromium](https://chromium.googlesource.com/chromium/src/+/main/docs/idn.md). Według [NASK](https://dns.pl/en/IDN) nazwa w `.pl` musi używać jednego zestawu znaków, dlatego w sprawie 2 jest `.com`. Nie sprawdziłem, czy rejestr `.com` przyjąłby taką nazwę.
- Limit gotówki 10 tys. euro od 10 lipca 2027: [Money.pl](https://www.money.pl/finanse/nowy-limit-gotowkowy-w-ue-czasu-zostalo-coraz-mniej-7290414622501152a.html), [Gazeta Prawna](https://www.gazetaprawna.pl/biznes/finanse-i-gospodarka/artykuly/11283308,unia-ukroci-popularny-proceder-czy-to-koniec-transakcji-gotowkowych-w.html).
- Przelewy na zbiórkę internetową nie wymagają zgłoszenia: [Warszawa 19115](https://warszawa19115.pl/-/zbiorki-publiczne), [Infor](https://www.infor.pl/prawo/nowosci-prawne/703167,Zbiorka-publiczna-online.html).
- Zgłaszanie SMS-ów na 8080 i lista ostrzeżeń: [gov.pl](https://www.gov.pl/web/baza-wiedzy/coraz-wiecej-prob-wyludzenia-przez-tzw-falszywe-sms-y-zachowaj-czujnosc).
- Suplement to żywność i nie wymaga pozwolenia: [Sanepid Lublin](https://www.gov.pl/web/wsse-lublin/suplementy-diety).

Reszta opiera się na wiedzy ogólnej i nie była sprawdzana w źródłach, np. usuwanie metadanych przez Facebooka, termin wyborów i zasady wykazu VAT.
