// jsdom has no matchMedia: tests choose the viewport through this stub.
let isPortableViewport = false;

export function setPortableViewport(isPortable) {
  isPortableViewport = isPortable;
}

export function installMatchMediaStub() {
  window.matchMedia = (query) => ({
    matches: query.includes('max-width') && isPortableViewport,
    media: query,
    addEventListener() {},
    removeEventListener() {},
  });
}
