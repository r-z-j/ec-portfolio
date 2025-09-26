// Simple, dependency-free lightbox
(() => {
  const backdrop = document.getElementById('lightbox-backdrop');
  if (!backdrop) return;

  const imgEl = backdrop.querySelector('img');
  const capEl = backdrop.querySelector('.lightbox-caption');
  const closeBtn = backdrop.querySelector('.lightbox-close');

  function openLightbox(src, alt) {
    imgEl.src = src;
    imgEl.alt = alt || "";
    capEl.textContent = alt || "";
    backdrop.classList.add('open');
    closeBtn.focus();
  }

  function closeLightbox() {
    backdrop.classList.remove('open');
    imgEl.src = '';
    imgEl.alt = '';
    capEl.textContent = '';
  }

  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-lightbox-src]');
    if (t) {
      e.preventDefault();
      const src = t.getAttribute('data-lightbox-src');
      const alt = t.getAttribute('data-lightbox-alt') || t.getAttribute('alt') || '';
      openLightbox(src, alt);
    }
    if (e.target === backdrop) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && backdrop.classList.contains('open')) {
      closeLightbox();
    }
  });

  closeBtn?.addEventListener('click', closeLightbox);
})();
