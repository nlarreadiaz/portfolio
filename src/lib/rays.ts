/** Manga speed lines: thin triangles that point at the centre. Same result on every build. */
export function rays(width: number, height: number, cx: number, cy: number, inner: number, count: number): string {
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const outer = Math.hypot(width, height);
  const point = (r: number, a: number) => `${Math.round(cx + r * Math.cos(a))} ${Math.round(cy + r * Math.sin(a))}`;
  let path = '';
  for (let i = 0; i < count; i++) {
    const angle = (2 * Math.PI * (i + random() * 0.7)) / count;
    const spread = 0.004 + random() * 0.015;
    const start = inner * (0.95 + random() * 0.5);
    path += `M${point(start, angle)}L${point(outer, angle - spread)}L${point(outer, angle + spread)}Z`;
  }
  return path;
}
