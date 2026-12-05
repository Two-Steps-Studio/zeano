// Central content & configuration for the ZEANO website.
// Everything marked PLACEHOLDER is a working assumption to be confirmed by the team.
import { path, t, type Lang } from '../i18n';

// Public site address. Set PUBLIC_SITE_URL when the own domain goes live (e.g. https://zeano.pl).
export const siteUrl = ((import.meta.env.PUBLIC_SITE_URL as string | undefined) || 'https://zeano.vercel.app').replace(/\/$/, '');

// Website owner and rights holder.
export const owner = {
  name: 'Two Steps Studio',
  // PLACEHOLDER - fill in before launch (privacy policy needs the controller's address).
  address: '[adres do uzupełnienia]',
};

export const contact = {
  email: 'kontakt@zeano.pl',   // PLACEHOLDER
  support: 'pomoc@zeano.pl',   // PLACEHOLDER
  press: 'media@zeano.pl',     // PLACEHOLDER
  privacy: 'prywatnosc@zeano.pl', // PLACEHOLDER
};

export function nav(lang: Lang) {
  const n = t(lang).nav;
  return [
    { href: path('device', lang), label: n.device },
    { href: path('shop', lang), label: n.shop },
    { href: path('app', lang), label: n.app },
    { href: path('help', lang), label: n.help },
    { href: path('contact', lang), label: n.contact },
  ];
}

export function footerNav(lang: Lang) {
  const f = t(lang).footer;
  const home = path('home', lang);
  return [
    {
      title: f.products,
      links: [
        { href: path('device', lang), label: 'ZEANO Pocket' },
        { href: path('shop', lang), label: t(lang).nav.shop },
        { href: path('app', lang), label: f.mobileApp },
        { href: `${path('app', lang)}#web`, label: f.webApp },
      ],
    },
    {
      title: f.support,
      links: [
        { href: path('help', lang), label: f.helpCenter },
        { href: `${path('help', lang)}#faq`, label: f.faq },
        { href: path('contact', lang), label: t(lang).nav.contact },
        { href: path('accessibility', lang), label: f.accessibility },
      ],
    },
    {
      title: 'ZEANO',
      links: [
        { href: `${home}#misja`, label: f.about },
        { href: `${home}#zapisz`, label: f.waitlist },
        { href: `${home}#newsletter`, label: f.newsletter },
        { href: path('privacy', lang), label: f.privacy },
      ],
    },
  ];
}

// Device colour variants - PLACEHOLDER names & finishes until industrial design is final.
export type Variant = { id: string; name: Record<Lang, string>; note: Record<Lang, string>; body: string };
export const variants: Variant[] = [
  { id: 'kreda', name: { pl: 'Kreda', en: 'Chalk' }, note: { pl: 'Jasna, ciepła biel', en: 'Light, warm white' }, body: '#ECEBE4' },
  { id: 'grafit', name: { pl: 'Grafit', en: 'Graphite' }, note: { pl: 'Głęboki, matowy grafit', en: 'Deep, matte graphite' }, body: '#3B3C38' },
  { id: 'szalwia', name: { pl: 'Szałwia', en: 'Sage' }, note: { pl: 'Spokojna, miękka zieleń', en: 'Calm, soft green' }, body: '#B9C7AE' },
];

// Waitlist milestone that unlocks purchasing. PLACEHOLDER numbers - replace with live data.
export const waitlist = {
  goal: 5000,
  current: 0, // set from backend once available; 0 hides the absolute count
};

type QA = { cat: string; q: string; a: string };
export const faq: Record<Lang, QA[]> = {
  pl: [
    { cat: 'Urządzenie', q: 'Czym jest ZEANO Pocket?', a: 'ZEANO Pocket to kompaktowe urządzenie, które upraszcza kontakt z bliskimi i dostęp do najważniejszych codziennych funkcji: rozmów, przypomnień, wiadomości od rodziny, radia i pogody. Zaprojektowaliśmy je tak, aby dało się z niego korzystać bez instrukcji.' },
    { cat: 'Urządzenie', q: 'Dla kogo jest ZEANO?', a: 'Dla każdego, kto chce prostszej technologii: dla rodziców i dziadków, dzieci, osób z niepełnosprawnościami, ale też dla osób, które po prostu cenią spokój i dobry design.' },
    { cat: 'Zakup', q: 'Kiedy będzie można kupić ZEANO Pocket?', a: 'Sprzedaż otworzymy, gdy lista oczekujących osiągnie zaplanowany próg. Osoby z listy dostaną informację jako pierwsze i będą mogły zamówić urządzenie przed innymi.' },
    { cat: 'Zakup', q: 'Czy zapis na listę oczekujących zobowiązuje do zakupu?', a: 'Nie. Zapis jest bezpłatny i niezobowiązujący. W każdej chwili możesz się z niego wypisać.' },
    { cat: 'Aplikacja', q: 'Czy potrzebuję smartfona, żeby korzystać z ZEANO?', a: 'Urządzenie działa samodzielnie. Aplikacja mobilna i webowa są dla rodziny - pomagają skonfigurować urządzenie i zadbać o nie na odległość.' },
    { cat: 'Aplikacja', q: 'Na jakich systemach będzie działać aplikacja?', a: 'Aplikacja rodziny działa w przeglądarce na telefonie i komputerze, można ją też dodać do ekranu głównego. Szczegóły podamy przed premierą.' },
    { cat: 'Prywatność', q: 'Co dzieje się z moimi danymi?', a: 'Zbieramy tylko to, co potrzebne, by urządzenie działało i by móc się z Tobą skontaktować. Nie sprzedajemy danych. Szczegóły znajdziesz w polityce prywatności.' },
    { cat: 'Dostępność', q: 'Jak ZEANO wspiera osoby z ograniczeniami?', a: 'Dostępność jest punktem wyjścia projektu: duży tekst, tryb wysokiego kontrastu, pełne słowa zamiast ikon, filtr drżenia dłoni i tryb jednego przycisku.' },
  ],
  en: [
    { cat: 'Device', q: 'What is ZEANO Pocket?', a: 'ZEANO Pocket is a compact device that makes it easier to stay in touch with loved ones and reach the most important everyday functions: calls, reminders, messages from family, radio and weather. It is designed to be used without a manual.' },
    { cat: 'Device', q: 'Who is ZEANO for?', a: 'For anyone who wants simpler technology: parents and grandparents, children, people with disabilities, and anyone who simply values calm and good design.' },
    { cat: 'Buying', q: 'When can I buy ZEANO Pocket?', a: 'Sales will open once the waitlist reaches a planned milestone. People on the list will hear first and can order before anyone else.' },
    { cat: 'Buying', q: 'Does joining the waitlist oblige me to buy?', a: 'No. Joining is free and without obligation. You can leave the list at any time.' },
    { cat: 'App', q: 'Do I need a smartphone to use ZEANO?', a: 'The device works on its own. The mobile and web app are for the family - they help set up the device and look after it from a distance.' },
    { cat: 'App', q: 'Which systems will the app support?', a: 'The family app runs in the browser on phones and computers and can be added to the home screen. We will share details before launch.' },
    { cat: 'Privacy', q: 'What happens to my data?', a: 'We only collect what is needed for the device to work and to contact you. We do not sell data. See the privacy policy for details.' },
    { cat: 'Accessibility', q: 'How does ZEANO support people with limitations?', a: 'Accessibility is the starting point of the design: large text, a high-contrast mode, full words instead of icons, a hand-tremor filter and a one-button mode.' },
  ],
};
