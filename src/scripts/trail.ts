// An ink line follows the mouse, with sparks when it reaches a link or a button.
// One canvas on top of the page that lets clicks through. The line takes the colour
// of the text under the mouse, so where they cross it looks as if it were behind.
type Point = { x: number; y: number; time: number; color: string };
type Spark = Point & { source: Element };

const LINE = 260; // milliseconds that the line stays
const SPARK = 420;
const RAYS = 6;

const mouse = matchMedia('(hover: hover) and (pointer: fine)');
const still = matchMedia('(prefers-reduced-motion: reduce)');

const canvas = document.createElement('canvas');
canvas.className = 'trail';
canvas.setAttribute('aria-hidden', 'true');
const pen = canvas.getContext('2d');

let points: Point[] = [];
let sparks: Spark[] = [];
let frame = 0;

function resize() {
  const density = Math.min(devicePixelRatio, 2);
  canvas.width = innerWidth * density;
  canvas.height = innerHeight * density;
  pen?.scale(density, density);
}

function stroke(x1: number, y1: number, x2: number, y2: number) {
  pen!.beginPath();
  pen!.moveTo(x1, y1);
  pen!.lineTo(x2, y2);
  pen!.stroke();
}

function draw(now: number) {
  pen!.clearRect(0, 0, innerWidth, innerHeight);
  points = points.filter((p) => now - p.time < LINE);
  sparks = sparks.filter((s) => now - s.time < SPARK);
  pen!.lineCap = 'round';

  pen!.lineWidth = 2;
  for (const spark of sparks) {
    const progress = (now - spark.time) / SPARK;
    const near = 10 + 26 * progress;
    const far = near + 9 * (1 - progress);
    pen!.strokeStyle = spark.color;
    for (let i = 0; i < RAYS; i++) {
      const cos = Math.cos((i * 2 * Math.PI) / RAYS + 0.4);
      const sin = Math.sin((i * 2 * Math.PI) / RAYS + 0.4);
      stroke(spark.x + cos * near, spark.y + sin * near, spark.x + cos * far, spark.y + sin * far);
    }
  }
  // Sparks stay outside the link or button, so they never cross its text.
  for (const { source } of sparks) {
    const box = source.getBoundingClientRect();
    pen!.clearRect(box.left, box.top, box.width, box.height);
  }
  for (let i = 1; i < points.length; i++) {
    const from = points[i - 1]!;
    const to = points[i]!;
    pen!.strokeStyle = to.color;
    pen!.lineWidth = 2.5 * (1 - (now - to.time) / LINE) + 0.2;
    stroke(from.x, from.y, to.x, to.y);
  }
  // With nothing left to draw, it stops asking for frames.
  frame = points.length || sparks.length ? requestAnimationFrame(draw) : 0;
}

function pointAt(event: PointerEvent, element: Element): Point {
  return {
    x: event.clientX,
    y: event.clientY,
    time: performance.now(),
    color: getComputedStyle(element).color,
  };
}

const active = (event: PointerEvent) =>
  pen && mouse.matches && !still.matches && event.pointerType === 'mouse' && event.target instanceof Element;

addEventListener('pointermove', (event) => {
  if (!active(event)) return;
  if (!canvas.isConnected) {
    document.body.append(canvas);
    resize();
  }
  points.push(pointAt(event, event.target as Element));
  frame ||= requestAnimationFrame(draw);
}, { passive: true });

addEventListener('pointerover', (event) => {
  if (!active(event)) return;
  const target = (event.target as Element).closest('a, button, summary');
  if (!target || target.contains(event.relatedTarget as Node | null)) return;
  sparks.push({ ...pointAt(event, target.parentElement ?? target), source: target });
  frame ||= requestAnimationFrame(draw);
}, { passive: true });

addEventListener('resize', () => canvas.isConnected && resize());
