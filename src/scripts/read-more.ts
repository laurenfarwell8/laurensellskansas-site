// "Read more" / "Show less" on reviews. The button only shows on a review that is really cut off at this
// screen size, so each one is measured, and measured again when the size or the fonts change.
export const setOpen = (fig: HTMLElement, open: boolean) => {
  const b = fig.querySelector<HTMLButtonElement>('.more');
  if (!b) return;
  fig.classList.toggle('open', open);
  b.setAttribute('aria-expanded', String(open));
  b.textContent = open ? 'Show less' : 'Read more';
  b.setAttribute('aria-label', b.getAttribute('aria-label')!.replace(/^(Read more|Show less)/, b.textContent));
};

export const measure = (fig: HTMLElement) => {
  const p = fig.querySelector<HTMLElement>('blockquote p');
  // An open review shows everything, so there's nothing to measure. One that isn't on screen has no height yet.
  if (!p || !p.offsetHeight || fig.classList.contains('open')) return;
  const rest = fig.querySelector<HTMLElement>('.rest');
  fig.classList.toggle('spills', rest ? !rest.offsetHeight : p.scrollHeight > p.clientHeight + 2);
};

const figs = [...document.querySelectorAll<HTMLButtonElement>('.more')].map((b) => b.closest('figure')!);
for (const fig of figs) {
  fig.querySelector('.more')!.addEventListener('click', () => {
    const open = !fig.classList.contains('open');
    setOpen(fig, open);
    if (!open && fig.getBoundingClientRect().top < 90) fig.scrollIntoView({ block: 'start' });
  });
}
const all = () => figs.forEach(measure);
all();
document.fonts.ready.then(all);
addEventListener('resize', all);
