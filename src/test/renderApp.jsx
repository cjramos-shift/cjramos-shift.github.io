import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../App.jsx';
import { setPortableViewport } from './viewport.js';

// Renders the whole desktop at a URL, in a chosen language and viewport; returns a user-event session.
// userEventOptions: e.g. { advanceTimers: vi.advanceTimersByTime } when the test uses fake timers.
export function renderApp({ url = '/', isPortable = false, locale = 'pt-BR', userEventOptions = {} } = {}) {
  window.history.replaceState(null, '', url);
  window.localStorage.setItem('vaporos.locale', locale);
  setPortableViewport(isPortable);
  render(<App />);
  return userEvent.setup(userEventOptions);
}

export const windowNamed = (name) => screen.getByRole('dialog', { name });

export const inWindow = (name) => within(windowNamed(name));
