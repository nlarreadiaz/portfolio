import { facesFor, pipPath, sides } from '../lib/dice';

const box = document.querySelector<HTMLElement>('.dice');
const total = document.querySelector<HTMLElement>('[data-total]');
const result = document.querySelector<HTMLElement>('.result');
const button = document.querySelector<HTMLElement>('[data-roll]');
const lines = document.querySelector<SVGElement>('.rays');

let animations: Animation[] = [];

const randomFace = () => 1 + Math.floor(Math.random() * 6);

function show(sum: number) {
  if (!result || !total) return;
  total.textContent = String(sum);
  result.dataset.shown = ''; // the CSS in Dice.astro slides it out
}

function roll() {
  if (!box || !result) return;
  for (const animation of animations) animation.cancel(); // a roll before the last one ended
  const dice = [...box.querySelectorAll<HTMLElement>('.die')];
  const numbers = dice.map(randomFace);

  dice.forEach((die, i) => {
    const faces = facesFor(numbers[i]!);
    for (const side of sides) {
      die.querySelector(`[data-side="${side}"]`)?.setAttribute('d', pipPath(faces[side]));
    }
  });
  const sum = numbers.reduce((a, b) => a + b, 0);
  box.dataset.ready = '';

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return show(sum);

  delete result.dataset.shown;
  animations = [];

  const scale = innerWidth < 900 ? 0.7 : 1;
  const at = (x: number, y: number) => `translate(${x * scale}px, ${y * scale}px)`;
  dice.forEach((die, i) => {
    const timing = { duration: 1250, delay: i * 110, fill: 'backwards' as const };
    const turn = i === 0 ? 1 : -1;
    // The die bounces three times while the cube inside it spins.
    const bounce = die.animate(
      [
        { transform: at(430, -330), easing: 'ease-in' },
        { transform: at(150, 0), offset: 0.38, easing: 'ease-out' },
        { transform: at(80, -110), offset: 0.56, easing: 'ease-in' },
        { transform: at(22, 0), offset: 0.74, easing: 'ease-out' },
        { transform: at(8, -26), offset: 0.84, easing: 'ease-in' },
        { transform: at(0, 0) },
      ],
      timing,
    );
    const spin = die.querySelector('.cube')!.animate(
      [
        { transform: `rotateX(${turn * 720}deg) rotateY(${turn * 270}deg) rotateZ(540deg)` },
        { transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' },
      ],
      { ...timing, easing: 'cubic-bezier(.25,.6,.4,1)' },
    );
    animations.push(bounce, spin);
  });
  lines?.animate(
    [
      { opacity: 0, transform: 'scale(1.35)' },
      { opacity: 1, transform: 'scale(1)' },
    ],
    { duration: 180, delay: 920, fill: 'backwards', easing: 'ease-out' },
  );
  // A cancelled roll ends here with an error, and its total is never shown.
  Promise.all(animations.map((animation) => animation.finished)).then(
    () => show(sum),
    () => {},
  );
}

button?.addEventListener('click', () => {
  // Screen readers announce the total only when the person asks for a roll.
  total?.parentElement?.setAttribute('role', 'status');
  roll();
});
roll();
