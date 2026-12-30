// Pure functions, shared by the page built on the server and the script in the browser.
type Vector = [number, number, number];

export const sides = ['top', 'bottom', 'front', 'back', 'right', 'left'] as const;
export type Side = (typeof sides)[number];

const values = [1, 2, 3, 4, 5, 6];

// Each number points in one direction. Opposite numbers point in opposite ones.
const direction: Record<number, Vector> = {
  1: [1, 0, 0],
  6: [-1, 0, 0],
  2: [0, 1, 0],
  5: [0, -1, 0],
  3: [0, 0, 1],
  4: [0, 0, -1],
};

/** Given the number on top, returns the number on every side, as on a real die. */
export function facesFor(top: number): Record<Side, number> {
  const front = values.find((n) => n !== top && n !== 7 - top)!;
  const [a1, a2, a3] = direction[top]!;
  const [b1, b2, b3] = direction[front]!;
  const cross: Vector = [a2 * b3 - a3 * b2, a3 * b1 - a1 * b3, a1 * b2 - a2 * b1];
  const right = values.find((n) => direction[n]!.every((v, i) => v === cross[i]))!;
  return { top, bottom: 7 - top, front, back: 7 - front, right, left: 7 - right };
}

// Which cells of a 3 x 3 grid have a pip.
const pips: Record<number, number[]> = {
  1: [4],
  2: [2, 6],
  3: [2, 4, 6],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

/** SVG path that draws the pips of a number in a 100 x 100 box. */
export function pipPath(value: number): string {
  return pips[value]!
    .map((cell) => {
      const x = 24 + 26 * (cell % 3);
      const y = 24 + 26 * Math.floor(cell / 3);
      return `M${x - 10} ${y}a10 10 0 1 0 20 0a10 10 0 1 0-20 0Z`;
    })
    .join('');
}
