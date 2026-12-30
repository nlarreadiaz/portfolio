// Knows the exact shape of the letters in a title, so the trail can hit them.
type Mask = { width: number; height: number; alpha: Uint8ClampedArray };

const masks = new Map<Element, Mask | null>();

/** Titles change shape when the window does. */
export function forgetLetters() {
  masks.clear();
}

/** Draws the title on a hidden canvas, letter by letter, where the browser put each one. */
function paint(title: Element): Mask | null {
  const box = title.getBoundingClientRect();
  const width = Math.ceil(box.width);
  const height = Math.ceil(box.height);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const pen = canvas.getContext('2d', { willReadFrequently: true });
  if (!pen || !width || !height) return null;

  const style = getComputedStyle(title);
  // Wide windows enlarge the page with CSS zoom, and the font size does not include it.
  const size = parseFloat(style.fontSize) * (title.currentCSSZoom ?? 1);
  pen.font = `${style.fontWeight} ${size}px ${style.fontFamily}`;
  const ascent = pen.measureText('L').fontBoundingBoxAscent;
  const range = document.createRange();
  const walker = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const text = walker.currentNode.textContent ?? '';
    for (let i = 0; i < text.length; i++) {
      range.setStart(walker.currentNode, i);
      range.setEnd(walker.currentNode, i + 1);
      const letter = range.getBoundingClientRect();
      pen.fillText(text[i]!, letter.left - box.left, letter.top - box.top + ascent);
    }
  }
  const pixels = pen.getImageData(0, 0, width, height).data;
  return { width, height, alpha: pixels.filter((_, i) => i % 4 === 3) };
}

/** True when a point of the window is on the ink of a letter, not in the gap between two. */
export function touchesLetter(title: Element, x: number, y: number): boolean {
  if (!masks.has(title)) masks.set(title, paint(title));
  const mask = masks.get(title);
  if (!mask) return false;
  const box = title.getBoundingClientRect();
  const column = Math.floor(x - box.left);
  const row = Math.floor(y - box.top);
  if (column < 0 || row < 0 || column >= mask.width || row >= mask.height) return false;
  return mask.alpha[row * mask.width + column]! > 128;
}
