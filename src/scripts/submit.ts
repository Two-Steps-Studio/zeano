// One place where every form on the site sends its data.
//
// - PUBLIC_FORMS_ENDPOINT set (e.g. in .env or the hosting panel): POST JSON to that URL.
//   Works with Formspree, Basin, Make/Zapier webhooks, a Cloudflare/Vercel function or your own API.
// - Not set: the submission is kept only in this browser (localStorage) - for development and demos.
//
// Payload: { form: 'waitlist' | 'newsletter' | 'contact', page, lang, sentAt, ...fields }

export type FormKind = 'waitlist' | 'newsletter' | 'contact';
export type SubmitResult = { ok: true; duplicate?: boolean } | { ok: false; error: string };

const ENDPOINT = (import.meta.env.PUBLIC_FORMS_ENDPOINT as string | undefined) || '';

export const hasBackend = () => ENDPOINT.length > 0;

const sameEmail = (a: unknown, b: unknown) => String(a || '').trim().toLowerCase() === String(b || '').trim().toLowerCase();

export async function submitForm(kind: FormKind, fields: Record<string, unknown>): Promise<SubmitResult> {
  // spam trap: real people never see or fill the "website" field
  if (fields.website) return { ok: true };
  delete fields.website;

  const payload = {
    form: kind,
    page: location.pathname,
    lang: document.documentElement.lang,
    sentAt: new Date().toISOString(),
    ...fields,
  };

  // remember locally which addresses already signed up, so we don't send twice
  const key = `zeano-${kind}`;
  let list: Record<string, unknown>[] = [];
  try { list = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { list = []; }
  if (kind !== 'contact' && fields.email && list.some((x) => sameEmail(x.email, fields.email))) {
    return { ok: true, duplicate: true };
  }

  if (hasBackend()) {
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
        signal: ctrl.signal,
      });
      if (!res.ok) return { ok: false, error: `HTTP ${res.status}` };
    } catch (e) {
      return { ok: false, error: e instanceof Error ? e.message : 'network' };
    } finally {
      clearTimeout(timer);
    }
  }

  // keep only what is needed to recognise a repeat sign-up (full data only without a backend)
  try {
    list.push(hasBackend() ? { email: fields.email, at: payload.sentAt } : payload);
    localStorage.setItem(key, JSON.stringify(list));
  } catch (e) { /* private mode */ }
  return { ok: true };
}
