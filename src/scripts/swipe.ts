// Swipe rows. The swiping itself is plain CSS (scroll-snap); this moves the dots, and lets the arrow keys
// go card by card once the row has focus. Rows that don't scroll (desktop) are left alone.
document.querySelectorAll<HTMLElement>('.dots').forEach((dots) => {
  const row = dots.previousElementSibling as HTMLElement;
  const cards = [...row.children] as HTMLElement[];
  const marks = [...dots.children];
  let at = 0;
  let queued = false;
  const left = (c: HTMLElement) => c.offsetLeft - cards[0].offsetLeft;
  const mark = () => {
    queued = false;
    const x = row.scrollLeft;
    const end = x > 0 && x + row.clientWidth >= row.scrollWidth - 4;
    at = end ? cards.length - 1 : cards.reduce((best, c, i) => (Math.abs(left(c) - x) < Math.abs(left(cards[best]) - x) ? i : best), 0);
    marks.forEach((m, i) => m.classList.toggle('on', i === at));
  };
  row.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(mark); } }, { passive: true });
  row.addEventListener('keydown', (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step || e.target !== row || row.tabIndex !== 0) return;
    e.preventDefault();
    const to = cards[Math.max(0, Math.min(cards.length - 1, at + step))];
    row.scrollTo({ left: left(to), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  });
  new ResizeObserver(() => {
    const swipes = getComputedStyle(row).overflowX === 'auto' && row.scrollWidth > row.clientWidth + 4;
    dots.hidden = !swipes;
    if (swipes) {
      row.tabIndex = 0;
      row.setAttribute('role', 'group');
      row.setAttribute('aria-label', `${dots.dataset.label}. Swipe, or use the arrow keys.`);
      mark();
    } else for (const a of ['tabindex', 'role', 'aria-label']) row.removeAttribute(a);
  }).observe(row);
});
