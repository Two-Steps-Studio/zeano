// ZEANO brand tokens - single source for the guidelines page and /marka/tokens.json.
// Keep in sync with :root variables in src/styles/global.css.

export type Swatch = { name: string; token: string; hex: string; role: string; share?: string };

export const core: Swatch[] = [
  { name: 'Soft White', token: '--soft-white', hex: '#F7F7F4', role: 'Główne tło stron i aplikacji', share: '60%' },
  { name: 'Pure White', token: '--pure-white', hex: '#FFFFFF', role: 'Karty, panele, pola formularzy', share: '15%' },
  { name: 'Mist Grey', token: '--mist', hex: '#E9E9E5', role: 'Linie, obramowania, tła pomocnicze', share: '8%' },
  { name: 'Deep Charcoal', token: '--charcoal', hex: '#242522', role: 'Tekst, logo, główne przyciski', share: '12%' },
  { name: 'Stone Grey', token: '--stone', hex: '#A4A49C', role: 'Elementy dekoracyjne, nieaktywne obrysy (nie do tekstu)', share: '2%' },
  { name: 'Soft Sage', token: '--sage', hex: '#D8DED3', role: 'Akcent: wyróżnione bloki, newsletter, znaczniki', share: '3%' },
];

export const derived: Swatch[] = [
  { name: 'Text Secondary', token: '--text-2', hex: '#5E5F59', role: 'Tekst pomocniczy, opisy, akapity drugiego planu' },
  { name: 'Text Soft', token: '--text-3', hex: '#85857E', role: 'Druga linia dużych nagłówków, podpowiedzi w polach' },
  { name: 'Line Strong', token: '--line-strong', hex: '#D6D6D0', role: 'Mocniejsze linie, obrys pól formularza' },
  { name: 'Sage Deep', token: '--sage-deep', hex: '#9AA693', role: 'Detale na tle Soft Sage, ikony akcentu' },
];

// Colours with a meaning - used only where the meaning applies (device UI, app, statuses).
export const functional: Swatch[] = [
  { name: 'Dzwoń / Tak', token: '--yes', hex: '#2F7A55', role: 'Zielony przycisk urządzenia, potwierdzenia, „odbierz”' },
  { name: 'Rozłącz / Nie', token: '--no', hex: '#B0352D', role: 'Odrzucenie, rozłączenie, błędy' },
  { name: 'Przypomnienie', token: '--accent', hex: '#A96400', role: 'Przypomnienia i ważne informacje (w aplikacji)' },
  { name: 'Ekran urządzenia', token: '--screen', hex: '#0B0D0C', role: 'Tło UI ZEANO Pocket (ciemne kafelki)' },
];

export const finishes = [
  { id: 'kreda', pl: 'Kreda', en: 'Chalk', body: '#ECEBE4', buttons: '#2B2C29' },
  { id: 'grafit', pl: 'Grafit', en: 'Graphite', body: '#3B3C38', buttons: '#1C1D1B' },
  { id: 'szalwia', pl: 'Szałwia', en: 'Sage', body: '#B9C7AE', buttons: '#2B2C29' },
];

export const type = {
  display: { family: 'Manrope', weights: '500 / 600 / 700', use: 'Nagłówki, liczby, nazwy, logo-typografia' },
  body: { family: 'Inter', weights: '400 / 500 / 600', use: 'Tekst, interfejs strony, formularze, przyciski' },
  device: { family: 'Atkinson Hyperlegible', weights: '400 / 700', use: 'Ekran ZEANO Pocket - zaprojektowany dla czytelności' },
  scale: [
    { name: 'Display XL', cls: 'h-xl', size: '44-96 px', lh: '1.04', ls: '-0.035em', sample: 'Przygotuj ZEANO' },
    { name: 'Display L', cls: 'h-l', size: '36-68 px', lh: '1.04', ls: '-0.035em', sample: 'Mniej funkcji.' },
    { name: 'Display M', cls: 'h-m', size: '28-44 px', lh: '1.04', ls: '-0.035em', sample: 'Pierwsza edycja' },
    { name: 'Display S', cls: 'h-s', size: '20-24 px', lh: '1.2', ls: '-0.02em', sample: 'Czytelny ekran' },
    { name: 'Lead', cls: 'lead', size: '17-20 px', lh: '1.55', ls: '0', sample: 'Proste urządzenie do kontaktu z bliskimi.' },
    { name: 'Body', cls: 'body', size: '16 px', lh: '1.6', ls: '0', sample: 'Zielony zawsze znaczy „dzwoń” albo „odbierz”.' },
    { name: 'Small', cls: 'small', size: '13-15 px', lh: '1.5', ls: '0', sample: 'Bezpłatnie i bez zobowiązań.' },
  ],
};

export const shape = {
  radius: [
    { token: '--radius-s', px: 12, use: 'Małe elementy, pola tekstowe w panelach' },
    { token: '--radius-m', px: 20, use: 'Karty treści, opcje wyboru' },
    { token: '--radius-l', px: 32, use: 'Duże karty, wizualizacje' },
    { token: '--radius-xl', px: 44, use: 'Sekcje-bloki (newsletter, dostępność)' },
    { token: 'pill', px: 999, use: 'Przyciski, chipy wyboru, pole e-mail' },
  ],
  layout: { maxWidth: 1320, gutter: '20-56 px', section: '72-168 px', tapTarget: 44 },
  motion: { ease: 'cubic-bezier(.22, .8, .24, 1)', reveal: '1.0-1.2 s', hover: '0.25-0.4 s', float: '7 s' },
};

// WCAG 2.x contrast ratio
const lum = (hex: string) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
export const contrast = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m);
  return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100;
};
export const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(', ');
