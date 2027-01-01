export {}; // Makes this file a module, so its names stay private.
interface Bug {
  id: number;
  title: string;
  origin: 'WEB' | 'STORYTEST_AI';
  status: string;
}

const board = document.querySelector<HTMLElement>('[data-board]');
const perColumn = 5;
const refreshEvery = 60_000;

if (board) {
  const loading = board.querySelector<HTMLElement>('[data-loading]')!;
  const failed = board.querySelector<HTMLElement>('[data-failed]')!;
  const columns = board.querySelector<HTMLElement>('[data-columns]')!;
  const template = board.querySelector<HTMLTemplateElement>('[data-card]')!;

  const card = (bug: Bug) => {
    const item = template.content.cloneNode(true) as DocumentFragment;
    item.querySelector('[data-number]')!.textContent = `BUG-${bug.id}`;
    // Visitors write these titles. textContent shows them as text, so they can never run as code.
    item.querySelector('[data-title]')!.textContent = bug.title;
    item.querySelector<HTMLElement>('[data-storytest]')!.hidden = bug.origin !== 'STORYTEST_AI';
    return item;
  };

  const show = (bugs: Bug[]) => {
    for (const column of columns.querySelectorAll<HTMLElement>('[data-status]')) {
      const inColumn = bugs.filter((bug) => bug.status === column.dataset.status);
      column.querySelector('[data-count]')!.textContent = String(inColumn.length);
      column.querySelector<HTMLElement>('[data-none]')!.hidden = inColumn.length > 0;
      // The API sends the newest first.
      column.querySelector('ul')!.replaceChildren(...inColumn.slice(0, perColumn).map(card));
    }
  };

  const load = async () => {
    try {
      const response = await fetch(`${board.dataset.board}/public/board`, { signal: AbortSignal.timeout(15_000) });
      if (!response.ok) throw new Error(`The API answered ${response.status}`);
      show((await response.json()) as Bug[]);
      failed.hidden = true;
      columns.hidden = false;
    } catch {
      // If an earlier load worked, its bugs stay on the page.
      failed.hidden = !columns.hidden;
    }
    loading.hidden = true;
  };

  // It asks the API only when the visitor gets close to the board, and then once a minute.
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      load();
      setInterval(() => document.visibilityState === 'visible' && load(), refreshEvery);
    },
    { rootMargin: '600px' },
  );
  observer.observe(board);
}
