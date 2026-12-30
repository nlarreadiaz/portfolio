const root = document.documentElement;

function currentTheme() {
  return root.dataset.theme ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
}

function apply(theme: string) {
  root.dataset.theme = theme;
  try {
    localStorage.setItem('theme', theme);
  } catch {
    // Storage can be blocked. The theme still changes for this visit.
  }
}

async function change(button: HTMLElement) {
  const next = currentTheme() === 'dark' ? 'light' : 'dark';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (still || !document.startViewTransition) return apply(next);

  // The browser takes a picture of the page before and after.
  // We show the new one through a circle that grows from the button.
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const transition = document.startViewTransition(() => apply(next));
  try {
    await transition.ready;
    root.animate(
      { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
      { duration: 500, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
    );
  } catch {
    // The browser skipped the animation. The theme has changed anyway.
  }
}

for (const button of document.querySelectorAll<HTMLElement>('.theme')) {
  button.addEventListener('click', () => change(button));
}
