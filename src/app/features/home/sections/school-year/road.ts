/** Geometry of the wavy road, kept free of the DOM so it also renders on the server. */
export interface Road {
  path: string;
  totalLength: number;
  stops: { x: number; y: number; length: number }[];
  pointAt(length: number): { x: number; y: number };
}

const SIDE_PADDING = 34;
const POINTS_PER_STOP = 16;
const MIDDLE_Y = 82;
const WAVE_HEIGHT = 38;
const WAVE_FREQUENCY = 1.15;

export function buildRoad(width: number, stopCount: number): Road {
  const segments = (stopCount - 1) * POINTS_PER_STOP;
  const points: { x: number; y: number; length: number }[] = [];

  for (let k = 0; k <= segments; k++) {
    const x = SIDE_PADDING + ((width - 2 * SIDE_PADDING) * k) / segments;
    const y = MIDDLE_Y + WAVE_HEIGHT * Math.sin((k / POINTS_PER_STOP) * WAVE_FREQUENCY);
    const previous = points[k - 1];
    const length = previous ? previous.length + Math.hypot(x - previous.x, y - previous.y) : 0;
    points.push({ x, y, length });
  }

  return {
    path: points.map(({ x, y }, k) => `${k ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)}`).join(''),
    totalLength: points[segments].length,
    stops: points.filter((_, k) => k % POINTS_PER_STOP === 0),
    pointAt(length) {
      const next = Math.max(
        1,
        points.findIndex((point) => point.length >= length),
      );
      const from = points[next - 1];
      const to = points[next];
      const share = Math.min(1, Math.max(0, (length - from.length) / (to.length - from.length)));
      return { x: from.x + (to.x - from.x) * share, y: from.y + (to.y - from.y) * share };
    },
  };
}
