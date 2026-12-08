import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

// Vitest runs from the project root; jsdom's URL class cannot be used with node:fs.
const tokensCss = readFileSync(join(process.cwd(), 'src', 'styles', 'tokens.css'), 'utf8');

const TEXT_MINIMUM = 4.5;
const NON_TEXT_MINIMUM = 3;

const allowedPairs = [
  { foreground: 'ink', background: 'lavender', minimum: TEXT_MINIMUM },
  { foreground: 'ink-muted', background: 'lavender', minimum: TEXT_MINIMUM },
  { foreground: 'white', background: 'blue', minimum: TEXT_MINIMUM },
  { foreground: 'white', background: 'violet', minimum: TEXT_MINIMUM },
  { foreground: 'white', background: 'night', minimum: TEXT_MINIMUM },
  { foreground: 'ink', background: 'pink', minimum: TEXT_MINIMUM },
  { foreground: 'pink-deep', background: 'lavender', minimum: TEXT_MINIMUM },
  { foreground: 'ink', background: 'pink-soft', minimum: TEXT_MINIMUM },
  { foreground: 'ink', background: 'amber', minimum: TEXT_MINIMUM },
  { foreground: 'cyan', background: 'night', minimum: TEXT_MINIMUM },
  { foreground: 'amber', background: 'night', minimum: TEXT_MINIMUM },
  { foreground: 'blue', background: 'lavender', minimum: TEXT_MINIMUM },
  // Phase 3 content: links, company names and meta text on cards, tags and open disclosures.
  { foreground: 'blue', background: 'white', minimum: TEXT_MINIMUM },
  { foreground: 'pink-deep', background: 'white', minimum: TEXT_MINIMUM },
  { foreground: 'violet', background: 'white', minimum: TEXT_MINIMUM },
  { foreground: 'violet', background: 'pink-soft', minimum: TEXT_MINIMUM },
  { foreground: 'ink-muted', background: 'white', minimum: TEXT_MINIMUM },
  { foreground: 'ink-muted', background: 'pink-soft', minimum: TEXT_MINIMUM },
];

// Semantic roles actually used by components (resolved through var(--color-*)).
const semanticRolePairs = [
  { foreground: 'text-primary', background: 'surface-window', minimum: TEXT_MINIMUM },
  { foreground: 'text-secondary', background: 'surface-window', minimum: TEXT_MINIMUM },
  { foreground: 'titlebar-text', background: 'titlebar-background', minimum: TEXT_MINIMUM },
  { foreground: 'text-on-dark', background: 'surface-dark', minimum: TEXT_MINIMUM },
  { foreground: 'focus-on-light', background: 'surface-window', minimum: NON_TEXT_MINIMUM },
  { foreground: 'focus-on-dark', background: 'surface-dark', minimum: NON_TEXT_MINIMUM },
  { foreground: 'titlebar-text', background: 'titlebar-background-inactive', minimum: TEXT_MINIMUM },
  { foreground: 'focus-on-dark', background: 'titlebar-background', minimum: NON_TEXT_MINIMUM },
  { foreground: 'focus-on-dark', background: 'titlebar-background-inactive', minimum: NON_TEXT_MINIMUM },
  { foreground: 'control-text', background: 'control-surface', minimum: TEXT_MINIMUM },
  { foreground: 'selected-text', background: 'selected-surface', minimum: TEXT_MINIMUM },
];

const forbiddenPairs = [
  { foreground: 'white', background: 'pink', minimum: TEXT_MINIMUM },
  { foreground: 'pink', background: 'lavender', minimum: TEXT_MINIMUM },
  { foreground: 'cyan', background: 'lavender', minimum: NON_TEXT_MINIMUM },
  { foreground: 'amber', background: 'lavender', minimum: NON_TEXT_MINIMUM },
  { foreground: 'pink-deep', background: 'pink-soft', minimum: TEXT_MINIMUM },
];

function readPalette() {
  const palette = {};
  for (const [, name, hex] of tokensCss.matchAll(/--color-([a-z-]+):\s*(#[0-9a-f]{6});/gi)) {
    palette[name] = hex;
  }
  return palette;
}

function readSemanticRoles(palette) {
  const roles = {};
  for (const [, role, colorName] of tokensCss.matchAll(/--([a-z-]+):\s*var\(--color-([a-z-]+)\);/gi)) {
    roles[role] = palette[colorName];
  }
  return roles;
}

function relativeLuminance(hex) {
  const channels = [1, 3, 5].map((start) => parseInt(hex.slice(start, start + 2), 16) / 255);
  const [red, green, blue] = channels.map((value) =>
    value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue;
}

function contrastRatio(firstHex, secondHex) {
  const [lighter, darker] = [relativeLuminance(firstHex), relativeLuminance(secondHex)].sort((a, b) => b - a);
  return (lighter + 0.05) / (darker + 0.05);
}

const palette = readPalette();
const semanticRoles = readSemanticRoles(palette);
const describePair = ({ foreground, background, minimum }) => `${foreground} on ${background} (min ${minimum}:1)`;

describe('design token contrast (WCAG 2.x)', () => {
  it.each(allowedPairs.map((pair) => [describePair(pair), pair]))('allows %s', (_, pair) => {
    expect(contrastRatio(palette[pair.foreground], palette[pair.background])).toBeGreaterThanOrEqual(pair.minimum);
  });

  it.each(semanticRolePairs.map((pair) => [describePair(pair), pair]))('uses an accessible %s', (_, pair) => {
    expect(contrastRatio(semanticRoles[pair.foreground], semanticRoles[pair.background])).toBeGreaterThanOrEqual(
      pair.minimum,
    );
  });

  it.each(forbiddenPairs.map((pair) => [describePair(pair), pair]))(
    'keeps %s on the forbidden list because it fails',
    (_, pair) => {
      expect(contrastRatio(palette[pair.foreground], palette[pair.background])).toBeLessThan(pair.minimum);
    },
  );
});
