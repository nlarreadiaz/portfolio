export {}; // Makes this file a module, so its names stay private.
const openButton = document.querySelector<HTMLButtonElement>('[data-report]');
const dialog = document.querySelector<HTMLDialogElement>('[data-report-dialog]');
const form = dialog?.querySelector('form');

if (openButton && dialog && form) {
  const submit = form.querySelector<HTMLButtonElement>('[type="submit"]')!;
  const sent = dialog.querySelector<HTMLElement>('[data-sent] p')!;
  const number = sent.querySelector<HTMLElement>('[data-number]')!;

  const showError = (name?: string) => {
    for (const error of form.querySelectorAll<HTMLElement>('[data-error]')) error.hidden = error.dataset.error !== name;
  };
  const setSending = (sending: boolean) => {
    submit.disabled = sending;
    submit.querySelector<HTMLElement>('[data-when="ready"]')!.hidden = sending;
    submit.querySelector<HTMLElement>('[data-when="sending"]')!.hidden = !sending;
  };

  openButton.disabled = false;
  openButton.addEventListener('click', () => {
    form.hidden = false;
    sent.hidden = true;
    showError();
    dialog.showModal();
  });
  dialog.querySelector('[data-close]')?.addEventListener('click', () => dialog.close());

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const data = new FormData(form);
    const report = {
      title: String(data.get('title')).trim(),
      description: String(data.get('description')).trim(),
      priority: data.get('priority'),
    };
    if (!report.title || !report.description) return showError('invalid');

    showError();
    setSending(true);
    try {
      const response = await fetch(`${dialog.dataset.api}/public/reports`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(report),
        signal: AbortSignal.timeout(15_000),
      });
      if (response.status === 429) return showError('tooMany');
      if (!response.ok) return showError('failed');
      const bug = (await response.json()) as { id: number };
      number.textContent = `BUG-${bug.id}`;
      form.reset();
      form.hidden = true;
      sent.hidden = false;
    } catch {
      showError('failed'); // No connection, or the API took too long.
    } finally {
      setSending(false);
    }
  });
}
