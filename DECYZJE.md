# ZEANO - strona: stan i otwarte decyzje

## Co jest zrobione (v0.1)
Astro (statyczny, wielostronicowy), paleta i fonty z briefu (Manrope + Inter, self-hosted).

| Strona | Ścieżka | Zawartość |
|---|---|---|
| Główna | `/` | Hero z wielkim napisem, misja, 3 cechy (01–03), dla kogo, dostępność, ekosystem, ścieżka „Przygotuj ZEANO dla siebie”, newsletter |
| Urządzenie | `/urzadzenie` | Prezentacja, budowa (anatomia), scenariusze dnia, specyfikacja „w przygotowaniu” |
| Sklep | `/sklep` | Warianty (Kreda/Grafit/Szałwia), zakup wyłączony, pasek progu listy, akcesoria „wkrótce” |
| Przygotuj | `/przygotuj` | 4-krokowy zapis na listę oczekujących z podglądem urządzenia na żywo |
| Aplikacja | `/aplikacja` | Aplikacja mobilna (sklepy „wkrótce”) + webowa (`#web`) |
| Pomoc | `/pomoc` | Wyszukiwarka + filtrowane FAQ |
| Kontakt | `/kontakt` | Formularz + adresy |
| Dostępność, Prywatność, 404 | | strony pomocnicze |

Dostępność: przycisk **AA** (powiększenie tekstu, zapamiętywane), skip-link, focus, `prefers-reduced-motion`, kontrast AA.

## Języki, SEO, prywatność
- **PL/EN**: polski w `/`, angielski w `/en/` (np. `/urzadzenie` ↔ `/en/device`). Mapa adresów i wspólne teksty: `src/i18n/index.ts`; treść stron: `src/views/*.astro` (słownik `pl`/`en` na górze każdego pliku); przełącznik PL/EN w nagłówku.
- **SEO**: tytuły i opisy na każdej stronie w obu językach, `canonical`, `hreflang` (+ `x-default`), Open Graph i Twitter (`public/og/zeano-og.png`), JSON-LD (Organization = Two Steps Studio, marka ZEANO, WebSite, Product na stronie ZEANO Pocket, FAQPage w pomocy), `sitemap.xml` z wersjami językowymi, `robots.txt`, manifest i ikony PNG (`brand/make-seo-assets.mjs`). 404 ma `noindex`.
- **Polityka prywatności**: `src/views/Privacy.astro` (PL/EN). **Przed startem uzupełnić**: adres Two Steps Studio (`owner.address` w `src/data/site.ts`), adres e-mail do spraw danych (`contact.privacy`), listę dostawców (hosting, poczta, narzędzie do newslettera). Tekst warto dać do przejrzenia prawnikowi.

## Wytyczne marki
- Strona `/marka` (wewnętrzna, `noindex`, poza menu i mapą strony): marka, nazewnictwo, logo (wersje, pole ochronne, min. rozmiar, czego nie robić), kolory (paleta, proporcje, kolory funkcyjne, wykończenia, tabela kontrastu WCAG), typografia (Manrope, Inter, Atkinson Hyperlegible na urządzeniu), kształty i siatka, komponenty, rendery, ruch, ton komunikacji (Tak/Nie), dostępność, zasady strony.
- Tokeny do pobrania: `/marka/tokens.json` (dla aplikacji, firmware i narzędzi projektowych). Źródło: `src/data/brand.ts`.
- Do zrobienia przez projektanta: uproszczona wersja znaku do małych rozmiarów (favikona, ikona aplikacji) i oryginalny plik SVG logo.

## Sklep
- Podgląd 360° ZEANO Pocket (`src/components/Spin360.astro`): przeciąganie myszą i palcem, strzałki, suwak, przyciski ujęć (przód, bok z gniazdami, tył, bok z pokrętłem), zmiana koloru z zachowaniem kąta. Klatki: `public/spin/<wariant>/NN.webp` (36 na kolor), generowane `npm run renders:spin`.
- Rozbudowany opis: wstęp, 4 najważniejsze cechy, rozwijane sekcje (w zestawie, co potrafi, dostępność, dane techniczne prototypu).

## Strona ZEANO Pocket
- Przełącznik ekranów (`src/components/ScreenSwitcher.astro`): 8 prawdziwych ekranów z firmware na jednym renderze (zegar, kontakty, rozmowa, przypomnienie, wiadomość, radio, pogoda, wysoki kontrast), obsługa klawiaturą (strzałki, Home, End). Rendery: `npm run renders:screens`.
- Obrót 360° także na stronie produktu (kolor Grafit).
- Sekcja „Dlaczego nie zwykły smartfon?” - uczciwe porównanie sześciu codziennych sytuacji (PL/EN).
- Strona główna: ekran urządzenia w hero spokojnie się zmienia (zegar, rozmowa, przypomnienie, wiadomość); wyłączone przy „ogranicz ruch”.
- Płynne przejścia między podstronami (CSS View Transitions, bez JavaScriptu).
- Na telefonie przyklejony przycisk „Dołącz do listy” (strona główna, ZEANO Pocket, sklep); znika przy formularzach zapisu i stopce.

## Strona aplikacji
- Sekcja „Gotowe w trzech krokach” (Wi-Fi, dodanie do aplikacji, kontakty) z renderami prawdziwych ekranów parowania.
- Uwaga dla firmware: ekran parowania „Krok 2 z 2” nadal pokazuje tekst „Zeskanuj, żeby dodać LUMI do aplikacji rodziny” (`firmware/src/app/Screens.cpp`), podobnie komunikaty w `Setup.cpp` i `App.cpp` - do zmiany na ZEANO. Dlatego na stronie użyty jest ekran kodu QR z ustawień.

## Drobne ulepszenia
- Przycisk „Wyślij bliskim” na stronie ZEANO Pocket i w sklepie: na telefonie otwiera systemowe udostępnianie, na komputerze kopiuje link (`src/components/ShareButton.astro`).
- Podpowiedź drugiej wersji językowej, gdy przeglądarka woli inny język (bez przekierowania, zamknięcie zapamiętywane).
- Rendery na stronie kontaktu (tylko na większych ekranach) i na stronie 404.
- Naprawione menu na telefonie: po przewinięciu strony menu otwierało się tylko jako pasek 24 px (rozmycie tła paska ucinało menu). Rozmycie jest teraz na pseudo-elemencie, a otwarte menu zawsze pokazuje pasek.

## Typografia i układ
- Polska typografia: jednoliterowe słowa (a, i, o, u, w, z) są sklejane z następnym słowem twardą spacją, żeby nie zostawały na końcu wiersza (`src/middleware.ts`, tylko strony PL, przy budowaniu).
- Nagłówki łamane w wyrównane linijki, akapity bez pojedynczego słowa w ostatnim wierszu (`text-wrap`).
- Tablet w pionie (621-900 px): siatki kart też jako karuzele (2 karty na ekran) - strona główna krótsza o ok. 2400 px.
- Styl wydruku: bez nagłówka, stopki i formularzy, linki z adresem (polityka prywatności, wytyczne).

## Wdrożenie
- Strona działa na https://zeano.vercel.app (sprawdzone: wszystkie podstrony PL/EN, rendery, obrót 360°, nagłówki bezpieczeństwa i cache).
- Adres strony (canonical, mapa strony, obrazy do udostępniania): domyślnie `https://zeano.vercel.app`; po podłączeniu własnej domeny ustawić `PUBLIC_SITE_URL` w Vercelu (np. `https://zeano.pl`) i wdrożyć ponownie.
- Poprawione po pierwszym wdrożeniu: CSP blokowała czcionkę wbudowaną w CSS (`font-src data:`), nagłówek `noindex` obejmuje też samą stronę `/marka`.

## Dostępność (audyt axe, 05.12)
- WCAG 2.2 AA + dobre praktyki: 0 problemów na wszystkich 21 stronach (PL, EN, wytyczne, 404).
- Poprawione: kontrast małych numerów w kartach (Stone Grey -> Text Secondary), nazwa przycisku języka zawiera widoczny tekst („EN - English”).

## Gotowość dla asystentów AI (raport orank, 05.12)
- Zrobione: `llms.txt` (opis, kiedy polecać i kiedy nie, jak pomóc użytkownikowi, linki), `llms-full.txt`, wersje `.md` wszystkich stron z linkiem w `<head>`, negocjacja Markdown i wersja dla agentów AI w `vercel.json`, nagłówki `Link`, przekierowania z typowych adresów, pełniejsze JSON-LD organizacji (opis, logo, kontakt, knowsAbout), tytuł strony głównej z opisem produktu, `AGENTS.md`.
- Drugi raport (40/100): reguły w `vercel.json` nie działały, bo na Vercelu istniejący plik (`index.html`) wygrywa z regułą przepisania. Zastąpione przez `middleware.ts` (Vercel Routing Middleware): Markdown pod adresem strony dla `Accept: text/markdown` i agentów AI (Claude-User, ChatGPT-User, Perplexity-User), które nie proszą o HTML; 404 w Markdown. Pliki `.md` mają nagłówek frontmatter (tytuł, opis, canonical, data). Dodane `/pricing.md` (cena nieogłoszona, lista bezpłatna - żeby asystenci nie zmyślali ceny) i sekcja „When to use” w `llms.txt`.
- WebMCP (`src/scripts/webmcp.ts`): w przeglądarkach z WebMCP strona udostępnia agentom narzędzia: zapis na listę (tylko z e-mailem i wyraźną zgodą użytkownika), treść strony w Markdown, cena i dostępność. Gdzie przeglądarka tego nie obsługuje, kod nic nie robi.
- Świadomie pominięte (nie dotyczą strony bez API, logowania i płatności): serwer MCP i MCP Apps, OAuth / auth.md / Web Bot Auth, A2A agent card, ARD i agent-skills, API catalog, NLWeb /ask, Schema Feeds, plugin.json, skills.sh, katalog aplikacji ChatGPT.
- Do zrobienia, gdy będzie możliwe: `sameAs` (profile w mediach społecznościowych, Wikidata), adres firmy w JSON-LD, cena w danych strukturalnych po ogłoszeniu ceny.
- Po wdrożeniu sprawdzić: `curl -H "Accept: text/markdown" https://zeano.vercel.app/` (Markdown) i `curl https://zeano.vercel.app/llms.txt`.

## Kontrola jakości
- `npm run check` (i GitHub Actions przy każdym pushu): martwe linki i kotwice, brakujące obrazy i `srcset`, tytuł, opis, canonical, hreflang, obraz OG, jeden H1 na stronę, opisy obrazów, pauzy i stara nazwa projektu w widocznym tekście, kompletność mapy strony. Sprawdzone na celowo zepsutej stronie (wykrywa wszystkie usterki).

## Udostępnianie linków
- Osobne obrazy Open Graph: strona główna `zeano-og.png`, ZEANO Pocket `zeano-og-pocket.png`, sklep `zeano-og-shop.png` (`npm run seo-assets`).

## Jakość (audyt 05.12)
- Brak przewijania w bok na telefonie (wszystkie strony PL/EN), jeden H1 na stronę, poprawna kolejność nagłówków, wszystkie obrazy z opisem.
- Szare dopiski w nagłówkach i podpowiedzi w polach mają kontrast min. 3:1 (WCAG AA dla dużego tekstu).
- Rendery w dwóch rozmiarach (`*-800.webp` dla telefonów, `srcset`), duży obraz z hero wczytywany z wyprzedzeniem tylko na stronie głównej.
- Formularze nie dublują zapisów tego samego adresu.
- Telefon: siatki kart jako poziome karuzele (klasa `.rail`), na stronie produktu render nad nagłówkiem, w kreatorze bez podsumowania nad treścią.

## Placeholdery (do podmiany)
- ~~Logo~~ - **gotowe**: zwektoryzowane z `brand/logo-source.webp` (`brand/trace-logo.mjs`), używane w nagłówku, hero, stopce i favikonie (`src/components/Logo.astro`). Docelowo warto podmienić na oryginalny plik SVG od projektanta.
- ~~Wizualizacja urządzenia~~ - **gotowe**: rendery z Blendera na podstawie modelu LUMI v3 (`C:\lumi\hardware\obudowa_v3\podglad3d`), z prawdziwymi ekranami z firmware. Skrypt: `brand/render/render_device.py` (+ `batch.sh`, `finish.mjs` do WebP). Pliki: `public/renders/<wariant>-<widok>.webp`.
  - Rendery pokazują **prototyp** (126 × 79 × 39 mm). Wersja docelowa (109 × 80 × 23 mm) wymaga eksportu z OpenSCAD (`wariant="docelowy"`) - wtedy wystarczy podmienić STL i puścić `batch.sh`.
- ~~Makiety aplikacji i rysunki~~ - zastąpione renderami urządzenia z prawdziwymi ekranami (UI z 05.12, symulator firmware: `brand/sim/`).
- **Szybki zapis na listę** - `src/components/QuickWaitlist.astro` (e-mail + zgoda) na stronie głównej (#zapisz) i w sklepie; kreator `/przygotuj` jest opcjonalny.
- **Treści, warianty, próg listy, adresy e-mail, FAQ** - `src/data/site.ts`.
- **Formularze** - gotowe do podłączenia usługi: wystarczy ustawić `PUBLIC_FORMS_ENDPOINT` (README, sekcja Formularze). Przetestowane na lokalnej atrapie: zapis, newsletter, kreator, błąd sieci, duplikat. Do wyboru: dostawca (RODO, umowa powierzenia) i ewentualnie double opt-in.

## Otwarte decyzje (od najważniejszej)
1. ~~Forma urządzenia~~ - potwierdzona z projektu LUMI v3 (poziome, ekran 2,8″, 6 przycisków, pokrętło). Do decyzji: czy na stronie pokazywać prototyp, czy poczekać na rendery wersji docelowej.
2. ~~Nazwa produktu~~ - **ZEANO Pocket** (wprowadzona na stronie).
3. **Backend listy oczekujących i newslettera** - wybór dostawcy (np. własne API, Brevo, MailerLite, HubSpot) + RODO/double opt-in.
4. **Próg listy oczekujących** - w kodzie 5 000 (placeholder). Ile i czy pokazywać licznik publicznie?
5. **Funkcje urządzenia** - opisane ogólnie (rozmowy jednym przyciskiem, czytelny ekran, zdalna konfiguracja). Co jest potwierdzone?
6. **Warianty kolorystyczne** - Kreda / Grafit / Szałwia to propozycja.
7. ~~Języki~~ - PL i EN gotowe. UI samego urządzenia na renderach jest po polsku (także na stronie EN).
8. **Domena i adresy e-mail** - teraz `zeano.pl` jako placeholder (ustawiona w `astro.config.mjs` i `siteUrl` w `src/data/site.ts` - od niej zależą canonical, sitemap i OG).

## Uruchomienie
```
npm install
npm run dev      # http://localhost:4321
npm run build    # wynik w dist/
```
