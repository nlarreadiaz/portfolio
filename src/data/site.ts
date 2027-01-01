// Facts that are the same in both languages. Texts live in en.ts and es.ts.
export type Lang = 'en' | 'es';

export const github = 'https://github.com/nlarreadiaz';

export const links = {
  github,
  storytest: `${github}/storytest-ai`,
  bugtrack: `${github}/bugtrack-api`,
  dungeons: `${github}/DungeonsAndGambling`,
  source: `${github}/portfolio`,
};

export const cvFiles: Record<Lang, string> = {
  en: '/cv/Nestor_Larrea_Diaz_Resume_EN.pdf',
  es: '/cv/Nestor_Larrea_Diaz_CV_ES.pdf',
};

export type Status = 'done' | 'progress';

// The side menu. Change a status here and the icon and the totals follow.
export const files: { name: string; section: string; status: Status }[] = [
  { name: 'about.md', section: 'about', status: 'done' },
  { name: 'storytest-ai.ts', section: 'storytest', status: 'done' },
  { name: 'bugtrack-api.java', section: 'bugtrack', status: 'done' },
  { name: 'dungeons-and-gambling.gd', section: 'dungeons', status: 'done' },
  { name: 'experience.md', section: 'experience', status: 'done' },
  { name: 'cv.pdf', section: 'cv', status: 'done' },
  { name: 'contact.json', section: 'contact', status: 'done' },
];

// The "Found a bug?" button and the live board talk to this API (github.com/nlarreadiaz/bugtrack-api).
// Set enabled to false to hide both.
export const bugtrackApi = {
  enabled: true,
  url: 'https://api.nlarrea.dev',
};
