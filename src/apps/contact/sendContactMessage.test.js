import { describe, expect, it, vi } from 'vitest';
import { sendContactMessage } from './sendContactMessage.js';

const ENDPOINT = 'https://script.google.com/macros/s/test/exec';
const submission = { name: 'Ana', email: 'ana@empresa.com', subject: '', message: 'Olá, tudo bem?', locale: 'pt-BR', website: '' };
const jsonResponse = (body, ok = true) => ({ ok, json: async () => body });

describe('sendContactMessage (AD6)', () => {
  it('posts the submission as plain text, with no CORS preflight', async () => {
    const fetchImpl = vi.fn(async () => jsonResponse({ ok: true }));
    await expect(sendContactMessage(submission, { endpoint: ENDPOINT, fetchImpl })).resolves.toEqual({ ok: true });
    const [url, request] = fetchImpl.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    expect(request.method).toBe('POST');
    expect(request.headers['Content-Type']).toBe('text/plain;charset=utf-8');
    expect(request.mode).toBeUndefined();
    expect(JSON.parse(request.body)).toEqual(submission);
  });

  it('reports every failure as a result instead of throwing', async () => {
    const send = (fetchImpl) => sendContactMessage(submission, { endpoint: ENDPOINT, fetchImpl });
    await expect(send(async () => jsonResponse({}, false))).resolves.toEqual({ ok: false, reason: 'http' });
    await expect(send(async () => jsonResponse({ ok: false, error: 'invalid' }))).resolves.toEqual({ ok: false, reason: 'rejected' });
    await expect(send(async () => ({ ok: true, json: async () => JSON.parse('<html>') }))).resolves.toEqual({ ok: false, reason: 'rejected' });
    await expect(send(async () => Promise.reject(new TypeError('Failed to fetch')))).resolves.toEqual({ ok: false, reason: 'network' });
  });

  it('gives up after a timeout', async () => {
    vi.useFakeTimers();
    const fetchImpl = (url, { signal }) =>
      new Promise((resolve, reject) => signal.addEventListener('abort', () => reject(new DOMException('Aborted', 'AbortError'))));
    const result = sendContactMessage(submission, { endpoint: ENDPOINT, fetchImpl });
    await vi.advanceTimersByTimeAsync(15000);
    await expect(result).resolves.toEqual({ ok: false, reason: 'timeout' });
    vi.useRealTimers();
  });

  it('does not send when no endpoint is configured', async () => {
    const fetchImpl = vi.fn();
    await expect(sendContactMessage(submission, { endpoint: '', fetchImpl })).resolves.toEqual({ ok: false, reason: 'not-configured' });
    expect(fetchImpl).not.toHaveBeenCalled();
  });
});
