// Geometry rules for windows on the desktop (WM04, WM05). Values are CSS pixels.
export const CASCADE_ORIGIN = { x: 24, y: 24 }; // relative to the windows area, beside the icons
export const CASCADE_STEP = 32;
export const CASCADE_LIMIT = 6;
export const MINIMUM_VISIBLE_WIDTH = 96;
export const TITLEBAR_HEIGHT = 48; // --titlebar-height in tokens.css

export function cascadePosition(openWindowCount) {
  const step = (openWindowCount % CASCADE_LIMIT) * CASCADE_STEP;
  return { x: CASCADE_ORIGIN.x + step, y: CASCADE_ORIGIN.y + step };
}

// Keeps enough of the window on screen that its title bar can always be grabbed again.
export function clampWindowPosition(position, { windowWidth, areaWidth, areaHeight }) {
  return {
    x: clamp(position.x, MINIMUM_VISIBLE_WIDTH - windowWidth, areaWidth - MINIMUM_VISIBLE_WIDTH),
    y: clamp(position.y, 0, Math.max(0, areaHeight - TITLEBAR_HEIGHT)),
  };
}

function clamp(value, minimum, maximum) {
  return Math.min(Math.max(value, minimum), maximum);
}
