# nlarrea.dev

[![Tests](https://github.com/nlarreadiaz/portfolio/actions/workflows/tests.yml/badge.svg)](https://github.com/nlarreadiaz/portfolio/actions/workflows/tests.yml)

My portfolio, in English and Spanish: **[nlarrea.dev](https://nlarrea.dev)**

I am Néstor Larrea, a junior developer in Las Palmas de Gran Canaria looking for a backend or QA role.

[![The home page: Néstor Larrea, junior backend and QA developer](public/og-en.png)](https://nlarrea.dev)

## What is inside

- A static site made with [Astro](https://astro.build) and TypeScript. The pages are plain HTML, and they can be read and used without JavaScript.
- A manga look in black and white. Colour is kept for meaning, such as green for finished projects and yellow for the one in progress.
- Two dice that roll on every visit, a theme that changes in a circle and an ink trail behind the mouse. Visitors who ask for reduced motion get none of the animations.
- A live board with the real bugs of this site, and a worm that lets visitors report one. Both use [BugTrack API](https://github.com/nlarreadiaz/bugtrack-api), my own backend in Java.
- A score of 100 in the four Lighthouse categories on mobile, [measured on the Spanish home page](https://pagespeed.web.dev/analysis/https-nlarrea-dev-es/yxndrxve4tuub261zbedtf?form_factor=mobile) on 30 December 2026.

## Run it

You need the Node.js version in [`.nvmrc`](.nvmrc).

```sh
git clone https://github.com/nlarreadiaz/portfolio.git
cd portfolio
npm install
npm run dev
```

Then open http://localhost:4321.

## Tests

The tests use [Playwright](https://playwright.dev) and run against the built site.

```sh
npx playwright install
npm run build
npm test
```

| File | What it checks |
| --- | --- |
| [`language.spec.ts`](tests/language.spec.ts) | Both languages, and that the site remembers the one you chose |
| [`links.spec.ts`](tests/links.spec.ts) | The links on every page |
| [`cv.spec.ts`](tests/cv.spec.ts) | Each language downloads its own CV |
| [`accessibility.spec.ts`](tests/accessibility.spec.ts) | Accessibility rules, with axe, in both themes |
| [`dice.spec.ts`](tests/dice.spec.ts) | The dice, and that the total matches what they show |
| [`bugtrack.spec.ts`](tests/bugtrack.spec.ts) | The form to report a bug and the live board, without touching the real API |
| [`page.spec.ts`](tests/page.spec.ts) | Theme, screen widths, the 404 page and the site without JavaScript |

GitHub Actions runs them on every push, in Chromium, Firefox, WebKit and an emulated phone.

## Where things are

| Path | What it holds |
| --- | --- |
| [`src/data`](src/data) | All the texts, one file per language, and the facts they share |
| [`src/components`](src/components) | The parts of the page |
| [`src/scripts`](src/scripts) | The JavaScript for the theme, the dice and the mouse trail |
| [`scripts/csp.mjs`](scripts/csp.mjs) | Writes the security policy after each build |
| [`tests`](tests) | The Playwright tests |

TypeScript checks that both languages have the same texts, so a missing translation breaks the build.

## Publishing

Cloudflare builds and publishes every push to `main`. The site is a set of static files with no server code. The browser asks BugTrack API for the bugs.

After each build, a script lists the inline scripts of the pages in a Content Security Policy. The browser then blocks any inline script that is not on the list, and any script from a site that the policy does not name.

## How it was made

I chose the content, the design direction and the technology, and reviewed the result at each step. I built it with Claude as a pair programmer.
