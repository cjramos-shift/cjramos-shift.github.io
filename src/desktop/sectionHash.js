// Section links (RF16, ND-20): "#projects" ↔ app id "projects". Ids are English and language-neutral.
export function sectionHashFor(appId) {
  return appId ? `#${appId}` : '';
}

export function appIdFromHash(hash, knownAppIds) {
  const candidate = decodeURIComponent((hash ?? '').replace(/^#/, ''));
  return knownAppIds.includes(candidate) ? candidate : null;
}
