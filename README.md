# ZEANO - strona internetowa

Strona marki **ZEANO** i pierwszego produktu **ZEANO Pocket**: prosta, dostępna technologia do kontaktu z bliskimi.
Wersje językowe: polska (`/`) i angielska (`/en/`).

Właściciel: **Two Steps Studio** - wszelkie prawa zastrzeżone (zob. [LICENSE](LICENSE)).

## Szybki start

Wymagania: **Node.js 22.23+** (wersja w [`.nvmrc`](.nvmrc)).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # gotowa strona w dist/
npm run preview    # podgląd wersji z dist/
npm run check      # build + kontrola jakości (linki, SEO, opisy obrazów, teksty)
```

`dist/` to w pełni statyczna strona - można ją wrzucić na dowolny hosting (Vercel, Netlify, Cloudflare Pages, GitHub Pages, zwykły serwer).
Przy każdym pushu na `main` GitHub Actions buduje stronę i uruchamia kontrolę jakości [`scripts/check-site.mjs`](scripts/check-site.mjs): martwe linki i kotwice, brakujące obrazy, tytuł, opis, canonical, hreflang, obraz OG, jeden H1, opisy obrazów, pauzy (—) i stara nazwa projektu w tekście ([`.github/workflows/build.yml`](.github/workflows/build.yml)).

## Struktura

```
src/
  pages/            trasy: polskie w katalogu głównym, angielskie w en/, wytyczne w marka/
  views/            treść stron - każdy plik ma słownik pl/en na górze
  components/       nagłówek, stopka, logo, render urządzenia, formularze
  layouts/Base.astro   wspólny szablon: SEO, hreflang, Open Graph, JSON-LD
  i18n/index.ts     języki, mapa adresów PL <-> EN, wspólne teksty
  data/
    site.ts         właściciel, kontakt, menu, warianty, FAQ, próg listy
    brand.ts        tokeny marki (kolory, typografia, kształty)
    renders.ts      wyszukiwanie renderów w public/renders
  styles/global.css    zmienne CSS i style bazowe
public/
  renders/          rendery produktu (WebP, wersje 1600 px i 800 px)
  spin/             klatki obrotu 360° do podglądu w sklepie
  og/               obraz do udostępniania linków
brand/
  render/           Blender: render_device.py, batch.sh (ujęcia), spin.sh (obrót 360°), finish*.mjs (WebP)
  sim/              budowa symulatora ekranu firmware na Windows (MSVC)
  ui/               zrzuty ekranów urządzenia z symulatora (źródło ekranów na renderach)
  logo-source.webp, trace-logo.mjs   logo i jego wektoryzacja
  make-seo-assets.mjs                obraz OG i ikony
DECYZJE.md          stan projektu, otwarte decyzje i rzeczy do uzupełnienia
```

## Dla asystentów AI

- `llms.txt`, `llms-full.txt` i wersja Markdown każdej strony (`/urzadzenie.md`, `/en/device.md`, `/index.md`) powstają przy każdym buildzie ([`integrations/agent-docs.mjs`](integrations/agent-docs.mjs)). Strony wskazują je w `<link rel="alternate" type="text/markdown">`.
- Na Vercelu ([`vercel.json`](vercel.json)): żądanie z `Accept: text/markdown` albo od ChatGPT-User / Claude-User / Perplexity-User (bez prośby o HTML) dostaje wersję Markdown; nagłówki `Link` wskazują mapę strony i `llms.txt`; przekierowania `/privacy`, `/contact`, `/about`, `/pricing`, `/shop`.
- Instrukcje dla agentów programistycznych: [AGENTS.md](AGENTS.md).

## Najważniejsze zasady

- **Każdy tekst w dwóch językach.** Treść strony jest w `src/views/*.astro` (obiekt `T` z kluczami `pl` i `en`). Nowa podstrona: widok w `src/views/`, dwa pliki tras (`src/pages/...` i `src/pages/en/...`) oraz wpis w `routes` w `src/i18n/index.ts`.
- **Wytyczne marki** są pod adresem [`/marka`](src/pages/marka/index.astro) (strona wewnętrzna, `noindex`). Tokeny do pobrania: `/marka/tokens.json`.
- **Produkt pokazujemy renderami**, nie rysunkami. Bez długich pauz (tylko zwykły łącznik -), bez małych etykiet nad nagłówkami i ozdobnych badge'y.

## Rendery produktu

Rendery powstają w Blenderze z modelu obudowy (STL) i prawdziwych ekranów z firmware.

| Polecenie | Co robi |
| --- | --- |
| `npm run renders` | wszystkie ujęcia (Blender) i eksport do `public/renders/*.webp` |
| `npm run renders:screens` | seria ekranów (Kreda z przodu) do przełącznika na stronie ZEANO Pocket |
| `npm run renders:hero` | ujęcia hero z ekranami rozmowy, przypomnienia i wiadomości (zmieniają się na stronie głównej) |
| `npm run renders:spin` | obrót 360° (3 kolory × 36 klatek) i eksport do `public/spin/` |
| `npm run renders:web` | tylko ponowny eksport WebP z istniejących plików PNG |
| `npm run seo-assets` | obraz Open Graph i ikony PNG |

Potrzebne: Blender 5.x (ścieżkę można podać w zmiennej `BLENDER`) i pliki modelu obudowy (zmienna `ZEANO_STL`, domyślnie `C:\lumi\hardware\obudowa_v3\podglad3d`).
Surowe pliki PNG (`brand/render/png`, `brand/render/spin`) nie trafiają do repozytorium - można je odtworzyć poleceniami powyżej.

Aktualne ekrany urządzenia: zob. [`brand/sim/README.md`](brand/sim/README.md).

## Formularze

Wszystkie formularze (lista oczekujących, kreator, newsletter, kontakt) wysyłają dane przez jeden moduł: [`src/scripts/submit.ts`](src/scripts/submit.ts).

- Ustaw `PUBLIC_FORMS_ENDPOINT` (plik `.env`, wzór w [`.env.example`](.env.example), albo zmienna w panelu hostingu) - formularze wyślą JSON metodą POST pod ten adres. Pasuje np. Formspree, Basin, webhook Make/Zapier albo własna funkcja.
- Bez tej zmiennej zgłoszenia zostają tylko w przeglądarce (tryb deweloperski).
- Dane: `{ form, page, lang, sentAt, ...pola }`, gdzie `form` to `waitlist`, `newsletter` albo `contact`.
- Wbudowane: ukryte pole antyspamowe, blokada podwójnej wysyłki, komunikat przy błędzie sieci, rozpoznanie powtórnego zapisu tego samego adresu.

## Hosting

Gotowe nagłówki bezpieczeństwa (CSP, blokada ramek, Referrer-Policy, Permissions-Policy, HSTS) i reguły cache:
[`public/_headers`](public/_headers) dla Netlify i Cloudflare Pages oraz [`vercel.json`](vercel.json) dla Vercela. Jeśli formularze mają wysyłać dane do zewnętrznej usługi, CSP już na to pozwala (`connect-src https:`).

## Przed publikacją

Lista w [DECYZJE.md](DECYZJE.md). Najważniejsze: domena (`astro.config.mjs` i `siteUrl` w `src/data/site.ts`), adres Two Steps Studio w polityce prywatności (`owner.address`), adresy e-mail, backend formularzy.
