(() => {
  // ----- nav: solid background after the hero, mobile menu toggle
  const nav = document.querySelector('.nav');
  const toggle = document.querySelector('.nav-toggle');
  const links = document.getElementById('nav-links');

  const onScroll = () => nav.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // ----- gallery filters
  const chips = document.querySelectorAll('.chip');
  const figures = document.querySelectorAll('.masonry figure');
  chips.forEach((chip) => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach((c) => { c.classList.toggle('is-on', c === chip); c.setAttribute('aria-pressed', String(c === chip)); });
    figures.forEach((fig) => { fig.hidden = f !== 'all' && fig.dataset.cat !== f; });
  }));

  // ----- lightbox (gallery and award thumbnails are separate sets)
  const dlg = document.querySelector('.lightbox');
  const lbImg = dlg.querySelector('img');
  const lbCap = dlg.querySelector('figcaption');
  let set = [];
  let idx = 0;

  const captionOf = (btn) => btn.dataset.caption
    || btn.closest('figure')?.querySelector('figcaption')?.textContent
    || btn.querySelector('img')?.alt || '';

  const show = (i) => {
    idx = (i + set.length) % set.length;
    const btn = set[idx];
    lbImg.src = btn.dataset.full;
    lbImg.alt = btn.querySelector('img')?.alt || '';
    lbCap.textContent = captionOf(btn);
  };

  const open = (btn, group) => {
    set = group.filter((b) => !b.closest('figure[hidden]'));
    show(set.indexOf(btn));
    dlg.showModal();
  };

  const galleryBtns = [...document.querySelectorAll('.g-item')];
  const awardBtns = [...document.querySelectorAll('.award-thumb')];
  galleryBtns.forEach((b) => b.addEventListener('click', () => open(b, galleryBtns)));
  awardBtns.forEach((b) => b.addEventListener('click', () => open(b, awardBtns)));

  dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
  dlg.querySelector('.lb-prev').addEventListener('click', () => show(idx - 1));
  dlg.querySelector('.lb-next').addEventListener('click', () => show(idx + 1));
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  // swipe on touch screens
  let x0 = null;
  dlg.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 45) show(idx + (dx < 0 ? 1 : -1));
    x0 = null;
  });
})();
