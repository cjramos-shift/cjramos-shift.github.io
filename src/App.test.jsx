import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from './App.jsx';
import { setPortableViewport } from './test/viewport.js';

function renderApp({ url = '/', isPortable = false } = {}) {
  window.history.replaceState(null, '', url);
  window.localStorage.setItem('vaporos.locale', 'pt-BR');
  setPortableViewport(isPortable);
  render(<App />);
  return userEvent.setup();
}

const launcherList = () => screen.getByRole('navigation', { name: 'Programas da área de trabalho' });
const launcher = (name) => within(launcherList()).getByRole('button', { name });
const windowNamed = (name) => screen.getByRole('dialog', { name });

describe('desktop shell', () => {
  it('opens "Sobre mim" first and lists every section as an icon (RF01, RF02)', () => {
    renderApp();
    expect(windowNamed('Sobre mim')).toBeTruthy();
    expect(within(launcherList()).getAllByRole('button')).toHaveLength(6);
  });

  it('opens a section from its link (RF16)', () => {
    renderApp({ url: '/#contact' });
    expect(windowNamed('Contato')).toBeTruthy();
    expect(screen.queryByRole('dialog', { name: 'Sobre mim' })).toBeNull();
  });

  it('opens an app with one click, only once, and writes it to the URL (RF03, RF04, RF16)', async () => {
    const user = renderApp();
    await user.click(launcher('Projetos'));
    await user.click(launcher('Projetos'));
    expect(screen.getAllByRole('dialog', { name: 'Projetos' })).toHaveLength(1);
    expect(window.location.hash).toBe('#projects');
  });

  it('closes the focused window with Esc and returns focus to its icon (§6.8)', async () => {
    const user = renderApp();
    await user.click(launcher('Habilidades'));
    await user.click(screen.getByRole('button', { name: 'Fechar Sobre mim' }));
    expect(document.activeElement).toBe(windowNamed('Habilidades'));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(launcher('Habilidades'));
  });

  it('minimizes and restores a window from the taskbar (RF06)', async () => {
    const user = renderApp();
    const taskbar = screen.getByRole('contentinfo', { name: 'Barra de tarefas' });
    await user.click(within(taskbar).getByRole('button', { name: 'Sobre mim', pressed: true }));
    expect(screen.queryByRole('dialog')).toBeNull();
    await user.click(within(taskbar).getByRole('button', { name: 'Sobre mim', pressed: false }));
    expect(windowNamed('Sobre mim')).toBeTruthy();
  });

  it('lists every section in the Start menu and closes it with Esc (RF07)', async () => {
    const user = renderApp();
    const startButton = screen.getByRole('button', { name: 'Iniciar' });
    await user.click(startButton);
    const startMenu = screen.getByRole('group', { name: 'Menu Iniciar' });
    expect(within(startMenu).getAllByRole('listitem')).toHaveLength(6);
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('group', { name: 'Menu Iniciar' })).toBeNull();
    expect(document.activeElement).toBe(startButton);
  });

  it('opens an app from the Start menu', async () => {
    const user = renderApp();
    await user.click(screen.getByRole('button', { name: 'Iniciar' }));
    await user.click(within(screen.getByRole('group', { name: 'Menu Iniciar' })).getByRole('button', { name: 'Contato' }));
    expect(windowNamed('Contato')).toBeTruthy();
    expect(screen.queryByRole('group', { name: 'Menu Iniciar' })).toBeNull();
  });

  it('moves between icons with the arrow keys', async () => {
    const user = renderApp();
    launcher('Sobre mim').focus();
    await user.keyboard('{ArrowDown}');
    expect(document.activeElement).toBe(launcher('Experiência'));
  });
});

describe('language (RF19)', () => {
  it('switches every label to English without closing windows and remembers the choice', async () => {
    const user = renderApp();
    const taskbar = screen.getByRole('contentinfo', { name: 'Barra de tarefas' });
    await user.click(within(taskbar).getByRole('button', { name: 'EN – English' }));
    expect(windowNamed('About me')).toBeTruthy();
    expect(document.documentElement.lang).toBe('en');
    expect(window.localStorage.getItem('vaporos.locale')).toBe('en');
  });

  it('opens in English from a shared "?lang=en" link', () => {
    renderApp({ url: '/?lang=en#projects' });
    expect(windowNamed('Projects')).toBeTruthy();
  });
});

describe('portable mode (RF15)', () => {
  it('shows name and role on top and opens one app at a time, full screen', async () => {
    const user = renderApp({ url: '/#skills', isPortable: true });
    expect(screen.getByRole('heading', { level: 1, name: 'Cláudio Ramos' })).toBeTruthy();
    expect(screen.queryByRole('contentinfo')).toBeNull();
    expect(screen.queryByRole('button', { name: /Minimizar/ })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Voltar para a área de trabalho' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await user.click(launcher('Projetos'));
    expect(screen.getAllByRole('dialog')).toHaveLength(1);
  });

  it('makes the home screen inert while an app covers it', async () => {
    const user = renderApp({ isPortable: true });
    const header = screen.getByRole('heading', { level: 1 }).closest('header');
    expect(header.hasAttribute('inert')).toBe(true);
    await user.click(screen.getByRole('button', { name: 'Voltar para a área de trabalho' }));
    await waitFor(() => expect(header.hasAttribute('inert')).toBe(false));
  });

  it('closes the open app with the system Back button', async () => {
    const user = renderApp({ isPortable: true });
    await user.click(screen.getByRole('button', { name: 'Voltar para a área de trabalho' }));
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
    await user.click(launcher('Contato'));
    expect(window.location.hash).toBe('#contact');
    await act(async () => window.history.back());
    await waitFor(() => expect(screen.queryByRole('dialog')).toBeNull());
  });
});
