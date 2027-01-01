export const en = {
  meta: {
    title: 'Néstor Larrea, junior backend and QA developer',
    description:
      'Junior developer in Las Palmas de Gran Canaria. Java backends, Playwright tests and StoryTest AI, a QA agent that writes and runs its own tests.',
  },
  ui: {
    skip: 'Skip to content',
    language: 'Language',
    theme: 'Change theme',
    files: 'Files',
    done: 'Done',
    progress: 'In progress',
    totalDone: 'done',
    totalProgress: 'in progress',
  },
  about: {
    tagline: 'I build backends, and the tests that try to break them.',
    intro:
      'Junior developer in Las Palmas de Gran Canaria. Looking for a backend or QA role, here or remote.',
    cv: 'Download CV',
    email: 'Email me',
  },
  dice: { label: 'Two dice', rolled: 'You rolled', again: 'Roll again' },
  storytest: {
    summary:
      'Give it a URL and a user story. It writes the Playwright tests, runs them and hands you a report.',
    published: 'Published on GitHub',
    code: 'Read the code',
    stack: 'TypeScript, Playwright and the Claude API',
    video:
      'StoryTest AI running in a terminal, then its report: three bugs, each with steps and a screenshot.',
    result:
      'In this run, on a demo shop with bugs planted on purpose, it found the three it was asked to check.',
    howTitle: 'How it works',
    how: [
      'It opens the page and picks the most stable way to find each element.',
      'If a test fails because the test is wrong, it fixes it and tries again, up to twice.',
      'If the app is wrong, it writes the bug report from a screenshot.',
    ],
    mineTitle: 'What I did',
    mine: 'I defined the project and wrote the page explorer. I built the rest with Claude as a pair programmer, then reviewed, tested and debugged it.',
  },
  bugtrack: {
    summary: 'A bug tracker built with Java, Spring Boot and PostgreSQL.',
    published: 'Published on GitHub',
    code: 'Read the code',
    // The speech bubble of the worm only breaks at normal spaces.
    report: 'Found\u00a0a\u00a0bug?',
    form: {
      title: 'Found a bug?',
      intro: 'It goes straight to BugTrack, my own API. I read every report before it appears on the board.',
      name: 'What fails?',
      details: 'What did you do, and what happened?',
      priority: 'How bad is it?',
      priorities: { LOW: 'A detail', MEDIUM: 'Annoying', HIGH: 'Something does not work', CRITICAL: 'I cannot use the page' },
      privacy: 'The report can become public, so leave out personal data.',
      send: 'Send report',
      sending: 'Sending...',
      close: 'Close',
      sent: 'Thank you! Your report is',
      sentNext: 'It will appear on the board when I approve it.',
      invalid: 'Write something in both fields, please.',
      tooMany: 'You have sent several reports in a short time. Try again in an hour.',
      failed: 'The report could not be sent. Try again in a while, or write to me by email.',
    },
    board: {
      title: 'Live bug board',
      intro: 'The real bugs of this website, read from the API right now.',
      columns: { OPEN: 'Open', IN_PROGRESS: 'In progress', RESOLVED: 'Resolved' },
      none: 'None',
      loading: 'Loading the board...',
      failed: 'The board is not available right now.',
      byStorytest: 'Found by StoryTest AI',
    },
    mascot: 'The BugTrack mascot: a coral worm in a detective hat, holding a magnifying glass',
  },
  dungeons: {
    summary:
      'A 2D RPG with turn-based combat, made in Godot by two people as our final project.',
    mine: 'I programmed the gambling system (hence the dice), the dungeons and their hitboxes, and the conversations with characters. The artwork was generated with AI.',
    code: 'Read the code',
  },
  experience: {
    title: 'Experience',
    role: 'Development and QA intern at Inerza',
    when: 'April to June 2026, Las Palmas de Gran Canaria',
    points: [
      'I moved an app from a database file on each computer, passed around by hand, to a shared PostgreSQL database. I had to rework the whole app so the team could use it at the same time.',
      'I tested web apps before release, including e-signature and certificate sign-in, and used Selenium for QA.',
    ],
    educationTitle: 'Education',
    education:
      'Higher Technical Degree in Multiplatform App Development (DAM), IES Ana Luisa Benítez, 2024 to 2026.',
    languages: 'Spanish (native) and English (B2).',
  },
  tech: {
    title: 'Tech I use',
    groups: [
      { name: 'Backend', items: 'Java, Spring Boot, PostgreSQL, SQL, MongoDB' },
      { name: 'Testing', items: 'Playwright, Selenium, Cypress, Vitest' },
      { name: 'Tools', items: 'Git, Docker, GitHub Actions, Node.js' },
      { name: 'Also', items: 'TypeScript, C#, Kotlin, Godot' },
    ],
  },
  contact: {
    title: 'Got a junior role?',
    text: 'Backend or QA, in Gran Canaria or remote. Write to me and I will get back to you.',
    email: 'hello@nlarrea.dev',
    bothCvs: 'Both CVs',
  },
};

export type Copy = typeof en;
