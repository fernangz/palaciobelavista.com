(() => {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;
  const items = Array.from(grid.querySelectorAll('.gallery__item'));
  const mobile = window.matchMedia('(max-width: 47.99rem)');
  let frame = 0;

  const clear = () => {
    grid.classList.remove('is-masonry');
    grid.style.height = '';
    items.forEach((item) => {
      item.style.position = '';
      item.style.width = '';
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
    const cols = window.innerWidth >= 1088 ? 3 : 2;
    const gap = cols === 3 ? 20.8 : 17.6;
    const itemWidth = (width - gap * (cols - 1)) / cols;
    const heights = Array(cols).fill(0);

    grid.classList.add('is-masonry');
    grid.style.height = '0px';
    items.forEach((item) => {
      item.style.position = 'absolute';
      item.style.width = `${itemWidth}px`;
      item.style.left = '0px';
      item.style.top = '0px';
    });

    // Measure after widths are applied; the width/height attributes keep
    // the aspect ratio available even before a lazy image has painted.
    const measured = items.map((item) => item.getBoundingClientRect().height);
    items.forEach((item, i) => {
      const col = i % cols;
      const x = col * (itemWidth + gap);
      const y = heights[col];
      item.style.left = `${x}px`;
      item.style.top = `${y}px`;
      heights[col] += measured[i] + gap;
    });

    grid.style.height = `${Math.max(...heights) - gap}px`;
  };

  const schedule = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(layout);
  };

  const ready = () => {
    schedule();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    items.forEach((item) => {
      const img = item.querySelector('img');
      if (img && !img.complete) img.addEventListener('load', schedule, { once: true });
    });
  };

  window.addEventListener('load', ready);
  window.addEventListener('resize', schedule);
  if (document.readyState === 'complete') ready();
  else document.addEventListener('DOMContentLoaded', ready);
})();
