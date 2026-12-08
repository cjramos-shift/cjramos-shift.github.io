// The Apps Script URL comes from the build (VITE_CONTACT_ENDPOINT in .env.production). It is public, not a secret.
// Read on each call, so tests can change it with vi.stubEnv.
export function contactEndpoint() {
  return (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim();
}

export function isContactFormConfigured() {
  return contactEndpoint() !== '';
}
