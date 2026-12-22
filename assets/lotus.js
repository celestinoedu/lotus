/* Lotus — comportamento compartilhado: menu, vidro adaptativo, entrada ao rolar e efeitos ligados à rolagem. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const header = document.querySelector('header.nav');
  const menuButton = document.querySelector('.menu-button');
  const nav = document.querySelector('.nav-links');

  const setMenu = open => {
    nav?.classList.toggle('open', open);
    header?.classList.toggle('menu-active', open);
    document.body.classList.toggle('menu-open', open);
    menuButton?.setAttribute('aria-expanded', String(open));
    menuButton?.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  menuButton?.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });
  addEventListener('resize', () => { if (innerWidth > 720) setMenu(false); });

  // O menu de vidro assume o tema da seção que está passando por baixo dele.
  const themed = [...document.querySelectorAll('[data-theme]')].filter(el => el !== header);
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', scrollY > 18);
    const probe = 44;
    let theme = 'dark';
    for (const el of themed) {
      const r = el.getBoundingClientRect();
      if (r.top <= probe && r.bottom > probe) theme = el.dataset.theme;
    }
    if (header.dataset.theme !== theme) header.dataset.theme = theme;
  };

  // Entrada ao rolar, com atraso escalonado entre irmãos.
  const revealEls = document.querySelectorAll('.reveal');
  revealEls.forEach(el => {
    if (el.style.getPropertyValue('--d')) return;
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains('reveal'));
    el.style.setProperty('--d', `${Math.min(sibs.indexOf(el), 4) * 0.07}s`);
  });
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -6%' });
  revealEls.forEach(el => io.observe(el));

  // Progresso de rolagem em --p (0 a 1):
  //   data-scroll="enter"   0 quando o topo entra pela base da tela, 1 quando chega a 35% da altura
  //   data-scroll="exit"    0 com o topo no topo da tela, 1 quando o elemento saiu inteiro
  //   data-scroll="through" 0 quando o topo chega ao meio da tela, 1 quando a base chega ao meio
  const clamp = v => Math.max(0, Math.min(1, v));
  const scrollEls = [...document.querySelectorAll('[data-scroll]')];
  const scrubs = [...document.querySelectorAll('.scrub-text')].map(el => {
    const words = el.textContent.trim().split(/\s+/);
    el.setAttribute('aria-label', el.textContent.trim());
    el.textContent = '';
    const spans = words.map((w, i) => {
      const s = document.createElement('span');
      s.className = 'w'; s.setAttribute('aria-hidden', 'true'); s.textContent = w;
      if (i) el.append(' ');
      el.append(s);
      return s;
    });
    return { el, words: spans };
  });

  const progress = (el, mode, vh) => {
    const r = el.getBoundingClientRect();
    if (mode === 'exit') return clamp(-r.top / r.height);
    if (mode === 'through') return clamp((vh / 2 - r.top) / r.height);
    return clamp((vh - r.top) / (vh * 0.65));
  };

  let ticking = false;
  const frame = () => {
    ticking = false;
    updateHeader();
    const vh = innerHeight;
    if (!reduced) scrollEls.forEach(el => el.style.setProperty('--p', progress(el, el.dataset.scroll, vh).toFixed(4)));
    scrubs.forEach(({ el, words }) => {
      const r = el.getBoundingClientRect();
      const p = reduced ? 1 : clamp((vh * 0.85 - r.top) / (r.height + vh * 0.35));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle('on', i < lit));
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  if (reduced) scrollEls.forEach(el => el.style.setProperty('--p', el.dataset.scroll === 'exit' ? 0 : 1));
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  frame();

  // Brilho que segue o ponteiro nos cartões .spot
  if (matchMedia('(pointer: fine)').matches) {
    document.querySelectorAll('.spot').forEach(el => el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - r.left}px`);
      el.style.setProperty('--my', `${e.clientY - r.top}px`);
    }));
  }
})();
