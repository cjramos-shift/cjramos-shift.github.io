import { act, screen, waitFor, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { inWindow, renderApp, windowNamed } from '../../test/renderApp.jsx';
import { sendContactMessage } from './sendContactMessage.js';

// Flow tests mock the adapter at the module boundary (AD6), never the network.
vi.mock('./sendContactMessage.js', () => ({ sendContactMessage: vi.fn() }));

const ENDPOINT = 'https://script.google.com/macros/s/test/exec';
const contact = () => inWindow('Contato');
const field = (name) => contact().getByLabelText(name);
const submitButton = () => contact().getByRole('button', { name: 'Enviar mensagem' });
const formStatus = () => within(windowNamed('Contato')).getAllByRole('status').at(-1);

async function fillValidForm(user) {
  await user.type(field('Nome'), '  Ana Souza ');
  await user.type(field('E-mail'), 'ana@empresa.com');
  await user.type(field('Mensagem'), 'Olá! Gostaria de conversar sobre uma vaga.');
}

beforeEach(() => {
  vi.stubEnv('VITE_CONTACT_ENDPOINT', ENDPOINT);
  sendContactMessage.mockReset();
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe('Contact — direct channels (RF13)', () => {
  it('lists e-mail, LinkedIn and GitHub, and copies the e-mail', async () => {
    const user = renderApp({ url: '/#contact' });
    const writeText = vi.fn(async () => {});
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    expect(contact().getByRole('link', { name: 'cjramos96@protonmail.com' })).toBeTruthy();
    expect(contact().getByRole('link', { name: /linkedin\.com\/in\/claudiojcramos/ })).toBeTruthy();
    expect(contact().getByRole('link', { name: /github\.com\/cjramos-shift/ })).toBeTruthy();

    await user.click(contact().getByRole('button', { name: 'Copiar e-mail' }));
    expect(writeText).toHaveBeenCalledWith('cjramos96@protonmail.com');
    expect(contact().getByText('E-mail copiado.')).toBeTruthy();
  });

  it('explains how to copy by hand when the browser refuses', async () => {
    const user = renderApp({ url: '/#contact' });
    const writeText = vi.fn(async () => Promise.reject(new Error('denied')));
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    await user.click(contact().getByRole('button', { name: 'Copiar e-mail' }));
    expect(contact().getByText(/Não foi possível copiar/)).toBeTruthy();
  });

  it('offers only the direct channels while the form has no endpoint', () => {
    vi.stubEnv('VITE_CONTACT_ENDPOINT', '');
    renderApp({ url: '/#contact' });
    expect(contact().getByText(/O formulário estará disponível em breve/)).toBeTruthy();
    expect(contact().queryByRole('button', { name: 'Enviar mensagem' })).toBeNull();
  });
});

describe('Contact — form (RF14)', () => {
  it('shows every problem on submit and focuses the first invalid field, without sending', async () => {
    const user = renderApp({ url: '/#contact' });
    await user.type(field('E-mail'), 'ana@');
    await user.click(submitButton());
    expect(document.activeElement).toBe(field('Nome'));
    expect(field('Nome').getAttribute('aria-invalid')).toBe('true');
    expect(contact().getByText('Informe um e-mail válido, como nome@exemplo.com.')).toBeTruthy();
    expect(contact().getAllByText('Preencha este campo.')).toHaveLength(2);
    expect(sendContactMessage).not.toHaveBeenCalled();
  });

  it('counts the message characters as they are typed (RN-C04)', async () => {
    const user = renderApp({ url: '/#contact' });
    await user.type(field('Mensagem'), 'Olá!');
    expect(contact().getByText('4 de 2000 caracteres')).toBeTruthy();
  });

  it('sends the trimmed fields with the language, then clears the form and blocks a new send for 60 s', async () => {
    vi.useFakeTimers({ shouldAdvanceTime: true });
    sendContactMessage.mockResolvedValue({ ok: true });
    const user = renderApp({ url: '/#contact', userEventOptions: { advanceTimers: vi.advanceTimersByTime } });
    await fillValidForm(user);
    await user.click(submitButton());

    expect(sendContactMessage).toHaveBeenCalledWith({
      name: 'Ana Souza',
      email: 'ana@empresa.com',
      subject: '',
      message: 'Olá! Gostaria de conversar sobre uma vaga.',
      website: '',
      locale: 'pt-BR',
    });
    expect(formStatus().textContent).toMatch(/^Mensagem enviada!/);
    expect(field('Nome').value).toBe('');
    expect(submitButton().disabled).toBe(true);

    await act(async () => {
      await vi.advanceTimersByTimeAsync(50000);
    });
    expect(submitButton().disabled).toBe(true);
    await act(async () => {
      await vi.advanceTimersByTimeAsync(10000);
    });
    await waitFor(() => expect(submitButton().disabled).toBe(false));
  });

  it('keeps the message after a failure and offers the e-mail app (RN-C07)', async () => {
    sendContactMessage.mockResolvedValue({ ok: false, reason: 'network' });
    const user = renderApp({ url: '/#contact' });
    await fillValidForm(user);
    await user.click(submitButton());

    expect(formStatus().textContent).toMatch(/^Não foi possível enviar agora/);
    expect(field('Mensagem').value).toBe('Olá! Gostaria de conversar sobre uma vaga.');
    const fallback = contact().getByRole('link', { name: 'Abrir no aplicativo de e-mail' }).getAttribute('href');
    expect(fallback).toBe(
      `mailto:cjramos96@protonmail.com?subject=${encodeURIComponent('Contato pelo portfólio')}&body=${encodeURIComponent(
        'Olá! Gostaria de conversar sobre uma vaga.\n\nAna Souza\nana@empresa.com',
      )}`,
    );
    expect(submitButton().disabled).toBe(false);
  });

  it('pretends to succeed and sends nothing when the hidden honeypot is filled (RN-C05)', async () => {
    const user = renderApp({ url: '/#contact' });
    await fillValidForm(user);
    await user.type(windowNamed('Contato').querySelector('input[name="website"]'), 'spam.example');
    await user.click(submitButton());
    expect(sendContactMessage).not.toHaveBeenCalled();
    expect(formStatus().textContent).toMatch(/^Mensagem enviada!/);
  });

  it('keeps the draft and translates the errors when the language changes (WM07)', async () => {
    const user = renderApp({ url: '/#contact' });
    await user.type(field('Mensagem'), 'curta');
    await user.click(submitButton());
    const taskbar = screen.getByRole('contentinfo', { name: 'Barra de tarefas' });
    await user.click(within(taskbar).getByRole('button', { name: 'EN – English' }));

    const english = inWindow('Contact');
    expect(english.getByLabelText('Message').value).toBe('curta');
    expect(english.getByText('Use at least 10 characters.')).toBeTruthy();
  });

  it('keeps the draft when Esc is pressed in a field and when the window is minimized', async () => {
    const user = renderApp({ url: '/#contact' });
    await user.type(field('Mensagem'), 'Rascunho importante{Escape}');
    expect(windowNamed('Contato')).toBeTruthy();

    const taskbar = screen.getByRole('contentinfo', { name: 'Barra de tarefas' });
    await user.click(within(taskbar).getByRole('button', { name: 'Contato', pressed: true }));
    expect(screen.queryByRole('dialog', { name: 'Contato' })).toBeNull();
    await user.click(within(taskbar).getByRole('button', { name: 'Contato', pressed: false }));
    expect(field('Mensagem').value).toBe('Rascunho importante');
  });
});
