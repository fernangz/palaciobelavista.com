(() => {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const items = Array.from(grid.querySelectorAll('.gallery__item'));
  const mobile = window.matchMedia('(max-width: 47.99rem)');
  let frame = 0;

  const clear = () => {
    grid.classList.remove('is-rows');
    grid.style.height = '';
    items.forEach((item) => {
      item.style.position = '';
      item.style.width = '';
      item.style.height = '';
      item.style.left = '';
      item.style.top = '';
    });
  };

  const layout = () => {
    if (mobile.matches) {
      clear();
      return;
    }
    const width = grid.clientWidth;
    if (!width) return;

    const desktop = window.innerWidth >= 1088;
    const gap = desktop ? 20.8 : 17.6;
    const target = desktop ? 360 : 300;
    const ratios = items.map((item) => {
      const img = item.querySelector('img');
      const w = Number(img && img.getAttribute('width')) || 1;
      const h = Number(img && img.getAttribute('height')) || 1;
      return w / h;
    });

    // Build justified rows: keep adding images until the row would need to be
    // shorter than the target height to fill the width. Horizontal images get
    // proportionally wider slots; portrait images get narrower ones.
    const rows = [];
    let row = [];
    let ratioSum = 0;
    items.forEach((item, i) => {
      row.push(i);
      ratioSum += ratios[i];
      const available = width - gap * (row.length - 1);
      const height = available / ratioSum;
      if (height <= target) {
        rows.push({ indices: row, height });
        row = [];
        ratioSum = 0;
      }
    });
    if (row.length) {
      const available = width - gap * (row.length - 1);
      rows.push({ indices: row, height: Math.min(target, available / ratioSum) });
    }

    grid.classList.add('is-rows');
    grid.style.height = '0px';
    let y = 0;
    rows.forEach((r) => {
      let x = 0;
      r.indices.forEach((i) => {
        const item = items[i];
        const w = r.height * ratios[i];
        item.style.position = 'absolute';
        item.style.width = `${w}px`;
        item.style.height = `${r.height}px`;
        item.style.left = `${x}px`;
        item.style.top = `${y}px`;
        x += w + gap;
      });
      y += r.height + gap;
    });
    grid.style.height = `${Math.max(0, y - gap)}px`;

    // Lazy images can miss their intersection check when the row layout moves
    // them into view, so promote them once the final positions are known.
    items.forEach((item) => {
      const img = item.querySelector('img');
      if (img && !img.complete) img.loading = 'eager';
    });
  };

  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  };

  const ready = () => {
    schedule();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
  };

  window.addEventListener('load', ready);
  window.addEventListener('resize', schedule);
  if (document.readyState === 'complete') ready();
  else document.addEventListener('DOMContentLoaded', ready);
})();
