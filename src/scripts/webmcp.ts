// WebMCP: in-page tools for browser agents (https://webmachinelearning.github.io/webmcp/).
// Registered only where the browser exposes the API; elsewhere this does nothing.
// The tools reuse what the page already offers: the waitlist sender and the Markdown twins of pages.
import { submitForm } from './submit';

type ToolResult = { content: { type: 'text'; text: string }[]; isError?: boolean };
type Tool = {
  name: string;
  description: string;
  inputSchema: Record<string, unknown>;
  annotations?: { readOnlyHint?: boolean };
  execute: (input: Record<string, unknown>) => Promise<ToolResult>;
};
type ModelContext = { registerTool: (tool: Tool) => unknown };

const text = (t: string, isError = false): ToolResult => ({ content: [{ type: 'text', text: t }], ...(isError ? { isError } : {}) });
const mdUrl = (path: string) => {
  const p = path.replace(/[?#].*$/, '').replace(/\/+$/, '') || '/';
  return p === '/' ? '/index.md' : `${p}.md`;
};
const fetchMarkdown = async (path: string) => {
  const res = await fetch(mdUrl(path), { headers: { Accept: 'text/markdown' } });
  if (!res.ok) throw new Error(`No page at ${path} (HTTP ${res.status}). Page list: /llms.txt`);
  return res.text();
};

const tools: Tool[] = [
  {
    name: 'zeano_join_waitlist',
    description:
      'Add an email address to the free ZEANO Pocket waitlist (no payment, no obligation). Call only when the user asked to join, gave their own email, and agreed to the privacy policy at /prywatnosc (English: /en/privacy).',
    inputSchema: {
      type: 'object',
      properties: {
        email: { type: 'string', format: 'email', description: "The user's email address." },
        consent: { type: 'boolean', description: 'true only if the user explicitly agreed to be emailed about ZEANO and to the privacy policy.' },
        variant: { type: 'string', enum: ['kreda', 'grafit', 'szalwia'], description: 'Optional preferred finish: Chalk, Graphite or Sage.' },
      },
      required: ['email', 'consent'],
    },
    async execute(input) {
      const email = String(input.email || '').trim();
      if (input.consent !== true) return text('Not sent: the user has to agree to the privacy policy first (consent: true).', true);
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return text('Not sent: that does not look like a valid email address.', true);
      const lang = document.documentElement.lang === 'en' ? 'en' : 'pl';
      const res = await submitForm('waitlist', { email, zgoda: 'on', zrodlo: 'webmcp', jezyk: lang, wariant: String(input.variant || '') });
      if (!res.ok) return text(`Could not sign up right now (${res.error}). The user can use the form at /#zapisz.`, true);
      return text(res.duplicate ? 'This address is already on the waitlist.' : 'Done: the address is on the ZEANO Pocket waitlist. The user will be emailed first when sales open.');
    },
  },
  {
    name: 'zeano_get_page',
    description: 'Get the content of a ZEANO website page as Markdown, e.g. "/" (home), "/urzadzenie" (device), "/sklep" (shop), "/pomoc" (FAQ), "/en/device". Full list in /llms.txt.',
    inputSchema: {
      type: 'object',
      properties: { path: { type: 'string', description: 'Site path starting with "/". Default: the current page.' } },
    },
    annotations: { readOnlyHint: true },
    async execute(input) {
      const path = typeof input.path === 'string' && input.path.startsWith('/') && !input.path.startsWith('//') ? input.path : location.pathname;
      try { return text(await fetchMarkdown(path)); } catch (e) { return text(e instanceof Error ? e.message : 'Not found', true); }
    },
  },
  {
    name: 'zeano_pricing',
    description: 'Price and availability of ZEANO Pocket. The price has not been announced yet; the waitlist is free.',
    inputSchema: { type: 'object', properties: {} },
    annotations: { readOnlyHint: true },
    async execute() {
      const res = await fetch('/pricing.md');
      return res.ok ? text(await res.text()) : text('ZEANO Pocket is not on sale yet and the price has not been announced. The waitlist is free.');
    },
  },
];

export function registerWebMcpTools() {
  const mc = ((document as unknown as { modelContext?: ModelContext }).modelContext ??
    (navigator as unknown as { modelContext?: ModelContext }).modelContext);
  if (!mc || typeof mc.registerTool !== 'function') return;
  for (const tool of tools) {
    try { mc.registerTool(tool); } catch (e) { /* already registered or unsupported shape */ }
  }
}
