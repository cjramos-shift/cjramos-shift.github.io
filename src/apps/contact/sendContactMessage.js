import { contactEndpoint } from './contactEndpoint.js';

const TIMEOUT_MS = 15000;

// AD6: the only door between the interface and the Apps Script.
// submission: { name, email, subject, message, locale, website } (website = honeypot, normally empty).
// Resolves to { ok: true } or { ok: false, reason }; it never rejects.
export async function sendContactMessage(submission, { endpoint = contactEndpoint(), fetchImpl = fetch } = {}) {
  if (!endpoint) return failure('not-configured');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    // text/plain keeps it a "simple" request: Apps Script does not answer CORS preflights (§5.4).
    const response = await fetchImpl(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(submission),
      signal: controller.signal,
    });
    if (!response.ok) return failure('http');
    const result = await response.json().catch(() => null);
    return result?.ok === true ? { ok: true } : failure('rejected');
  } catch (error) {
    return failure(error?.name === 'AbortError' ? 'timeout' : 'network');
  } finally {
    clearTimeout(timeout);
  }
}

function failure(reason) {
  return { ok: false, reason };
}
