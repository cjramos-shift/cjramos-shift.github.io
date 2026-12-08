import { pixelIcons } from './pixelIcons.js';

// Decorative by design: the control that contains the icon always carries the text label.
// size: any CSS length (number = pixels), including design tokens such as "var(--launcher-icon-size)".
export default function PixelIcon({ name, size }) {
  const { palette, rows } = pixelIcons[name];
  return (
    <svg
      style={{ inlineSize: size, blockSize: size }}
      viewBox={`0 0 ${rows[0].length} ${rows.length}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
    >
      {rows.flatMap((row, rowIndex) =>
        toColorRuns(row).map((run) => (
          <rect
            key={`${rowIndex}-${run.start}`}
            x={run.start}
            y={rowIndex}
            width={run.length}
            height={1}
            fill={toFill(palette[run.colorKey])}
          />
        )),
      )}
    </svg>
  );
}

// Merges neighbouring pixels of the same color into one rectangle (fewer SVG nodes).
export function toColorRuns(row) {
  const runs = [];
  [...row].forEach((colorKey, column) => {
    const lastRun = runs.at(-1);
    if (colorKey === '.') return;
    if (lastRun?.colorKey === colorKey && lastRun.start + lastRun.length === column) lastRun.length += 1;
    else runs.push({ colorKey, start: column, length: 1 });
  });
  return runs;
}

function toFill(colorName) {
  return colorName === 'currentColor' ? 'currentColor' : `var(--color-${colorName})`;
}
