// Short, readable form of a profile URL: "https://www.linkedin.com/in/x/" → "linkedin.com/in/x".
export function displayUrl(url) {
  return url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '');
}
