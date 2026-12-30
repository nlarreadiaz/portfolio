import { forgetLetters, touchesLetter } from '../lib/letters';

// A brush stroke follows the mouse, as in an anime sword fight. It throws sparks
// when it hits a link, a button or the letters of a title.
// One canvas on top of the page that lets clicks through. The stroke takes the colour
// of the text under it, so where they cross it looks as if it were behind.
type Dot = { x: number; y: number; time: number; width: number; color: string };
type Ray = { angle: number; distance: number; length: number };
type Spark = { x: number; y: number; time: number; color: string; rays: Ray[]; source?: Element };

const LIFE = 340; // milliseconds that the stroke stays
const SPARK = 460;
const DELAY = 38; // how lazily the brush follows the mouse: more is smoother

const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const still = matchMedia('(prefers-reduced-motion: reduce)');

const canvas = document.createElement('canvas');
canvas.className = 'trail';
canvas.setAttribute('aria-hidden', 'true');
const pen = canvas.getContext('2d')!;

let dots: Dot[] = [];
let sparks: Spark[] = [];
let goal: { x: number; y: number } | null = null; // where the mouse is
let head: { x: number; y: number } | null = null; // where the brush is
let width = 0;
let frame = 0;
let last = 0;
let hitLetter = false;
let hitLink: Element | null = null;

function resize() {
  const density = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * density;
  canvas.height = innerHeight * density;
  pen.scale(density, density);
  forgetLetters();
}

function addSpark(x: number, y: number, direction: number, color: string, source?: Element) {
  // Most rays bounce back towards where the brush came from.
  const rays = Array.from({ length: 8 }, () => ({
    angle: direction + Math.PI + (Math.random() - 0.5) * 3.4,
    distance: 16 + Math.random() * 34,
    length: 8 + Math.random() * 16,
  }));
  sparks.push({ x, y, time: last, color, rays, source });
}

/** Moves the brush and looks for something to hit on the way. */
function move(now: number) {
  if (!goal) return;
  head ??= { ...goal };
  const time = Math.min(now - last, 50);
  const part = 1 - Math.exp(-time / DELAY);
  const dx = (goal.x - head.x) * part;
  const dy = (goal.y - head.y) * part;
  const distance = Math.hypot(dx, dy);
  if (distance < 0.2) return;

  const direction = Math.atan2(dy, dx);
  const steps = Math.ceil(distance / 3);
  const start = { ...head };
  for (let i = 1; i <= steps; i++) {
    const x = start.x + (dx * i) / steps;
    const y = start.y + (dy * i) / steps;
    const under = document.elementFromPoint(x, y);
    if (!under) continue;

    const title = under.closest('h1, h2');
    const onLetter = title !== null && touchesLetter(title, x, y);
    if (onLetter && !hitLetter) addSpark(x, y, direction, getComputedStyle(title).color);
    hitLetter = onLetter;

    const link = under.closest('a, button, summary');
    if (link && link !== hitLink) {
      addSpark(x, y, direction, getComputedStyle(link.parentElement ?? link).color, link);
    }
    hitLink = link;
  }
  head = { x: start.x + dx, y: start.y + dy };

  // The faster it goes, the thicker the stroke.
  const speed = distance / Math.max(time, 1);
  width += (Math.min(7, 1.6 + speed * 3.2) - width) * 0.3;
  const under = document.elementFromPoint(head.x, head.y) ?? document.body;
  dots.push({ ...head, time: now, width, color: getComputedStyle(under).color });
}

/** Adds points between the dots, along a curve, so no corner shows. */
function curve(source: Dot[]): Dot[] {
  const result: Dot[] = [];
  for (let i = 0; i < source.length - 1; i++) {
    const a = source[Math.max(i - 1, 0)]!;
    const b = source[i]!;
    const c = source[i + 1]!;
    const d = source[Math.min(i + 2, source.length - 1)]!;
    for (let step = 0; step < 8; step++) {
      const t = step / 8;
      const along = (p: number, q: number, r: number, s: number) =>
        0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t * t + (3 * q - p - 3 * r + s) * t * t * t);
      result.push({
        x: along(a.x, b.x, c.x, d.x),
        y: along(a.y, b.y, c.y, d.y),
        time: b.time + (c.time - b.time) * t,
        width: b.width + (c.width - b.width) * t,
        color: b.color,
      });
    }
  }
  return result;
}

/**
 * Fills a ribbon along the line. `size` multiplies its width, `shift` moves it to
 * one side, and `from` and `to` choose which part of the line it covers.
 */
function ribbon(line: Dot[], now: number, alpha: number, size: number, shift = 0, from = 0, to = 1) {
  const first = Math.floor(from * (line.length - 1));
  const end = Math.floor(to * (line.length - 1));
  if (end - first < 2) return;
  const left: [number, number][] = [];
  const right: [number, number][] = [];
  for (let i = first; i <= end; i++) {
    const dot = line[i]!;
    const before = line[Math.max(i - 1, 0)]!;
    const after = line[Math.min(i + 1, line.length - 1)]!;
    const long = Math.hypot(after.x - before.x, after.y - before.y) || 1;
    const nx = -(after.y - before.y) / long;
    const ny = (after.x - before.x) / long;
    const place = (i - first) / (end - first);
    const fresh = Math.max(0, 1 - (now - dot.time) / LIFE);
    // Thin at the tail, full near the front, and a sharp tip.
    const half = (dot.width * size * fresh * Math.min(1, place * 3, (1 - place) * 4)) / 2;
    const away = shift * dot.width * fresh;
    left.push([dot.x + nx * (away + half), dot.y + ny * (away + half)]);
    right.push([dot.x + nx * (away - half), dot.y + ny * (away - half)]);
  }
  pen.globalAlpha = alpha;
  // One piece per colour, for when the brush goes from a white area to a black one.
  let begin = 0;
  for (let i = 1; i < left.length; i++) {
    const color = line[first + begin]!.color;
    if (i < left.length - 1 && line[first + i]!.color === color) continue;
    pen.fillStyle = color;
    pen.beginPath();
    for (let j = begin; j <= i; j++) pen.lineTo(...left[j]!);
    for (let j = i; j >= begin; j--) pen.lineTo(...right[j]!);
    pen.fill();
    begin = i;
  }
  pen.globalAlpha = 1;
}

function drawSpark(spark: Spark, now: number) {
  const progress = (now - spark.time) / SPARK;
  const out = 1 - (1 - progress) ** 3;
  pen.fillStyle = spark.color;
  for (const { angle, distance, length } of spark.rays) {
    const cos = Math.cos(angle);
    const sin = Math.sin(angle);
    const near = 4 + distance * out;
    const far = near + length * (1 - progress);
    const thick = 2.2 * (1 - progress);
    pen.beginPath();
    pen.moveTo(spark.x + cos * near - sin * thick, spark.y + sin * near + cos * thick);
    pen.lineTo(spark.x + cos * far, spark.y + sin * far);
    pen.lineTo(spark.x + cos * near + sin * thick, spark.y + sin * near - cos * thick);
    pen.fill();
  }
  // A four-pointed flash at the moment of the hit.
  const flash = 20 * Math.max(0, 1 - progress * 2.2);
  pen.beginPath();
  for (let i = 0; i < 8; i++) {
    const radius = i % 2 ? flash * 0.16 : flash;
    pen.lineTo(spark.x + radius * Math.cos((i * Math.PI) / 4), spark.y + radius * Math.sin((i * Math.PI) / 4));
  }
  pen.fill();
}

function draw(now: number) {
  move(now);
  last = now;
  dots = dots.filter((dot) => now - dot.time < LIFE);
  sparks = sparks.filter((spark) => now - spark.time < SPARK);

  pen.clearRect(0, 0, innerWidth, innerHeight);
  for (const spark of sparks) drawSpark(spark, now);
  // Sparks stay outside the link or button, so they never cross its text.
  for (const { source } of sparks) {
    if (!source) continue;
    const box = source.getBoundingClientRect();
    pen.clearRect(box.left, box.top, box.width, box.height);
  }

  const line = curve(dots);
  // The glow: many faint layers, each narrower, so it fades out softly.
  for (let size = 7; size > 1.5; size -= 0.7) ribbon(line, now, 0.035, size);
  // The edges: a thin line on each side, of different lengths.
  ribbon(line, now, 0.6, 0.24, 1.5, 0.15, 0.94);
  ribbon(line, now, 0.6, 0.24, -1.5, 0.35, 0.86);
  // The stroke itself.
  ribbon(line, now, 1, 1);

  // With nothing left to draw, it stops asking for frames.
  frame = dots.length || sparks.length ? requestAnimationFrame(draw) : 0;
}

addEventListener(
  'pointermove',
  (event) => {
    if (!mouse.matches || still.matches || event.pointerType !== 'mouse') return;
    if (!canvas.isConnected) {
      document.body.append(canvas);
      resize();
    }
    goal = { x: event.clientX, y: event.clientY };
    if (!frame) {
      last = performance.now();
      frame = requestAnimationFrame(draw);
    }
  },
  { passive: true },
);

// Coming back through another side must not draw a line across the page.
document.documentElement.addEventListener('pointerleave', () => {
  goal = null;
  head = null;
});
addEventListener('resize', () => canvas.isConnected && resize());
