// Languages, localized routes and shared UI strings.
export const locales = ['pl', 'en'] as const;
export type Lang = (typeof locales)[number];
export const defaultLang: Lang = 'pl';

// Page key -> path per language. Polish lives at the root, English under /en.
export const routes = {
  home: { pl: '/', en: '/en/' },
  device: { pl: '/urzadzenie', en: '/en/device' },
  shop: { pl: '/sklep', en: '/en/shop' },
  app: { pl: '/aplikacja', en: '/en/app' },
  help: { pl: '/pomoc', en: '/en/help' },
  contact: { pl: '/kontakt', en: '/en/contact' },
  ready: { pl: '/przygotuj', en: '/en/get-ready' },
  privacy: { pl: '/prywatnosc', en: '/en/privacy' },
  accessibility: { pl: '/dostepnosc', en: '/en/accessibility' },
} as const;
export type RouteKey = keyof typeof routes;

export const path = (key: RouteKey, lang: Lang) => routes[key][lang];

const norm = (p: string) => (p.length > 1 ? p.replace(/\/$/, '') : p);

export function langFromUrl(url: URL): Lang {
  return url.pathname === '/en' || url.pathname.startsWith('/en/') ? 'en' : 'pl';
}

export function routeKeyFromUrl(url: URL): RouteKey | null {
  const p = norm(url.pathname);
  for (const [k, v] of Object.entries(routes)) {
    if (norm(v.pl) === p || norm(v.en) === p) return k as RouteKey;
  }
  return null;
}

/** Same page in the other language (falls back to that language's home). */
export function switchPath(url: URL, to: Lang): string {
  const key = routeKeyFromUrl(url);
  return key ? routes[key][to] : routes.home[to];
}

export const ogLocale: Record<Lang, string> = { pl: 'pl_PL', en: 'en_GB' };

export const ui = {
  pl: {
    skip: 'Przejdź do treści',
    homeLabel: 'ZEANO - strona główna',
    mainNav: 'Główna nawigacja',
    mobileNav: 'Menu mobilne',
    menu: 'Menu',
    textSize: 'Powiększ tekst',
    textSizeSr: 'Powiększ tekst na stronie',
    join: 'Dołącz do listy',
    langLabel: 'Język',
    otherLang: 'English',
    otherLangShort: 'EN',
    nav: { device: 'ZEANO Pocket', shop: 'Sklep', app: 'Aplikacja', help: 'Pomoc', contact: 'Kontakt' },
    footer: {
      tagline: 'Prosta, dostępna technologia, która przybliża ludzi do tego, co ważne.',
      products: 'Produkty', support: 'Wsparcie',
      mobileApp: 'Aplikacja mobilna', webApp: 'Aplikacja webowa',
      helpCenter: 'Centrum pomocy', faq: 'Najczęstsze pytania', accessibility: 'Dostępność',
      about: 'O nas', waitlist: 'Lista oczekujących', newsletter: 'Newsletter', privacy: 'Prywatność',
      rights: 'Wszelkie prawa zastrzeżone.', socialSoon: 'Instagram, LinkedIn i YouTube: wkrótce', brandOf: 'ZEANO jest marką', social: 'Media społecznościowe', soon: 'wkrótce', top: 'Do góry',
    },
    form: {
      email: 'Adres e-mail', emailPh: 'Twój adres e-mail',
      badEmail: 'Wpisz poprawny adres e-mail.', required: 'Uzupełnij wymagane pola.', dup: 'Ten adres jest już zapisany. Nic więcej nie trzeba robić.', error: 'Nie udało się wysłać. Sprawdź połączenie z internetem i spróbuj ponownie.', saved: 'Dziękujemy! Zapisaliśmy Twój adres.',
    },
    quick: {
      submit: 'Zapisz mnie',
      consent: 'Zgadzam się na kontakt w sprawie listy oczekujących i startu sprzedaży.',
      privacy: 'Prywatność',
      success: 'Gotowe - masz miejsce na liście. Napiszemy, gdy otworzymy sprzedaż.',
      more: 'Bezpłatnie i bez zobowiązań. Chcesz pomóc nam dopracować urządzenie?',
      moreLink: 'Odpowiedz na 3 krótkie pytania',
    },
    newsletter: {
      title: 'Krótko i rzadko.', titleSoft: 'Tylko to, co ważne.',
      body: 'Raz w miesiącu: postępy prac nad ZEANO, premiery i zaproszenia do testów. Bez spamu.',
      submit: 'Zapisz się',
      note: 'Zapisując się, akceptujesz', noteLink: 'zasady prywatności', note2: 'Wypiszesz się jednym kliknięciem.',
    },
    device: (name: string) => `ZEANO Pocket w kolorze ${name}`,
  },
  en: {
    skip: 'Skip to content',
    homeLabel: 'ZEANO - home',
    mainNav: 'Main navigation',
    mobileNav: 'Mobile menu',
    menu: 'Menu',
    textSize: 'Larger text',
    textSizeSr: 'Make the text on this site larger',
    join: 'Join the waitlist',
    langLabel: 'Language',
    otherLang: 'Polski',
    otherLangShort: 'PL',
    nav: { device: 'ZEANO Pocket', shop: 'Shop', app: 'App', help: 'Help', contact: 'Contact' },
    footer: {
      tagline: 'Simple, accessible technology that brings people closer to what matters.',
      products: 'Products', support: 'Support',
      mobileApp: 'Mobile app', webApp: 'Web app',
      helpCenter: 'Help centre', faq: 'Frequently asked questions', accessibility: 'Accessibility',
      about: 'About us', waitlist: 'Waitlist', newsletter: 'Newsletter', privacy: 'Privacy',
      rights: 'All rights reserved.', socialSoon: 'Instagram, LinkedIn and YouTube: coming soon', brandOf: 'ZEANO is a brand of', social: 'Social media', soon: 'coming soon', top: 'Back to top',
    },
    form: {
      email: 'Email address', emailPh: 'Your email address',
      badEmail: 'Please enter a valid email address.', required: 'Please fill in the required fields.', dup: 'This address is already signed up. Nothing else to do.', error: 'Sending failed. Please check your internet connection and try again.', saved: 'Thank you! We have saved your address.',
    },
    quick: {
      submit: 'Sign me up',
      consent: 'I agree to be contacted about the waitlist and the start of sales.',
      privacy: 'Privacy',
      success: 'Done - you have a place on the list. We will write when sales open.',
      more: 'Free and with no obligation. Want to help us refine the device?',
      moreLink: 'Answer 3 short questions',
    },
    newsletter: {
      title: 'Short and rare.', titleSoft: 'Only what matters.',
      body: 'Once a month: progress on ZEANO, launches and invitations to test. No spam.',
      submit: 'Subscribe',
      note: 'By subscribing you accept our', noteLink: 'privacy policy', note2: 'Unsubscribe with one click.',
    },
    device: (name: string) => `ZEANO Pocket in ${name}`,
  },
} as const;

export const t = (lang: Lang) => ui[lang];
