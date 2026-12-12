(() => {
  const dialog = document.getElementById('film-dialog');
  const frame = document.getElementById('film-frame');
  const opener = document.querySelector('[data-film-open]');
  const closeButton = document.querySelector('[data-film-close]');
  const params = new URLSearchParams(location.search);
  const playOnLoad = params.has('play');
  let video = null;
  const base = document.body.dataset.assets || '';

  const lock = () => document.documentElement.classList.add('is-locked');
  const unlock = () => document.documentElement.classList.remove('is-locked');

  const close = () => {
    if (video) {
      video.pause();
      video.removeAttribute('src');
      video.querySelectorAll('source').forEach((s) => s.remove());
      video.load();
      video.remove();
      video = null;
    }
    if (dialog && dialog.open) dialog.close();
  };

  const open = () => {
    if (!dialog || !frame || dialog.open) return;
    video = document.createElement('video');
    video.controls = true;
    video.playsInline = true;
    video.preload = 'metadata';
    video.poster = base + 'assets/video/poster-square-1000.jpg';
    const source = document.createElement('source');
    source.src = base + 'assets/video/palacio-belavista.mp4';
    source.type = 'video/mp4';
    const track = document.createElement('track');
    track.kind = 'captions';
    track.src = base + 'assets/video/palacio-belavista-en.vtt';
    track.srclang = 'en';
    track.label = 'English';
    video.append(source, track);
    if (playOnLoad) video.addEventListener('ended', close, { once: true });
    frame.append(video);
    dialog.showModal();
    lock();
    const attempt = video.play();
    if (attempt) attempt.catch(() => { video.muted = true; video.play().catch(() => {}); });
  };

  if (opener) opener.addEventListener('click', open);
  if (closeButton) closeButton.addEventListener('click', close);
  if (dialog) {
    dialog.addEventListener('click', (e) => { if (e.target === dialog) close(); });
    dialog.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
    dialog.addEventListener('close', () => {
      unlock();
      if (!playOnLoad) return;
      const logo = document.querySelector('.hero__mark img');
      if (logo) {
        setTimeout(() => {
          const top = logo.getBoundingClientRect().top + window.scrollY - 80;
          window.scrollTo({ top: Math.max(0, top), behavior: 'auto' });
        }, 20);
      }
    });
  }

  if (playOnLoad) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => setTimeout(open, 0), { once: true });
    else setTimeout(open, 0);
  }
})();
