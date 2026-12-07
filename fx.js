/* ============================================================
   FX — page-level motion behaviours driven by data-attributes.
   data-reveal[="up|left|right|scale|wipe"]  scroll-triggered reveal (auto-staggered among siblings)
   data-anim         motion graphics run only while on screen (sets --ps)
   data-hoverfast    hover speeds the motion graphic up (sets --k)
   data-draw[="x"]   line scales with scroll progress through its parent
   data-tilt         3D tilt toward cursor (desktop)
   data-magnetic     element drifts toward cursor (desktop)
   data-parallax="n" vertical parallax by factor n
   data-progress     scroll progress bar (scaleX)
   Also: custom cursor on fine pointers. Respects prefers-reduced-motion.
   ============================================================ */
window.FX = (function () {
  let started = false;
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const FINE = matchMedia('(pointer: fine)').matches;
  const EASE = 'cubic-bezier(.22,1,.36,1)';
  const FROM = { up: 'translateY(28px)', left: 'translateX(-32px)', right: 'translateX(32px)', scale: 'scale(.94)' };

  function init() {
    if (started) return; started = true;
    const root = document.documentElement;
    if (RM) root.style.setProperty('--k', '3');

    const show = (el) => { el.style.opacity = '1'; el.style.transform = 'none'; el.style.clipPath = 'inset(0 0 0 0)'; };
    const revealIO = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { show(e.target); revealIO.unobserve(e.target); } }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    const animIO = new IntersectionObserver((es) => es.forEach((e) => e.target.style.setProperty('--ps', e.isIntersecting ? 'running' : 'paused')), { rootMargin: '60px' });

    function scan() {
      document.querySelectorAll('[data-reveal]:not([data-fx])').forEach((el) => {
        el.setAttribute('data-fx', '');
        if (RM) return;
        const kind = el.getAttribute('data-reveal') || 'up';
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.hasAttribute('data-reveal')) : [el];
        const delay = Math.min(sibs.indexOf(el), 8) * 70;
        if (kind === 'wipe') { el.style.clipPath = 'inset(0 100% 0 0)'; el.style.transition = `clip-path .9s ${EASE} ${delay}ms`; }
        else { el.style.opacity = '0'; el.style.transform = FROM[kind] || FROM.up; el.style.transition = `opacity .7s ${EASE} ${delay}ms, transform .7s ${EASE} ${delay}ms`; }
        revealIO.observe(el);
      });
      document.querySelectorAll('[data-anim]:not([data-fxa])').forEach((el) => { el.setAttribute('data-fxa', ''); animIO.observe(el); });
    }
    let pend = false;
    const queue = () => { if (!pend) { pend = true; requestAnimationFrame(() => { pend = false; scan(); }); } };
    scan(); new MutationObserver(queue).observe(document.body, { childList: true, subtree: true });

    // Scroll-linked: progress bar, drawn lines, parallax
    let sraf = 0;
    function onScroll() {
      sraf = 0;
      const vh = innerHeight, max = document.documentElement.scrollHeight - vh;
      const p = max > 0 ? scrollY / max : 0;
      document.querySelectorAll('[data-progress]').forEach((el) => { el.style.transform = `scaleX(${p})`; });
      document.querySelectorAll('[data-draw]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const t = RM ? 1 : Math.max(0, Math.min(1, (vh * 0.75 - r.top) / (r.height || 1)));
        el.style.transform = el.getAttribute('data-draw') === 'x' ? `scaleX(${t})` : `scaleY(${t})`;
      });
      if (!RM) document.querySelectorAll('[data-parallax]').forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        const off = (r.top + r.height / 2 - vh / 2) * parseFloat(el.getAttribute('data-parallax') || '0.2');
        el.style.transform = `translate3d(0, ${off.toFixed(1)}px, 0)`;
      });
    }
    const reqScroll = () => { if (!sraf) sraf = requestAnimationFrame(onScroll); };
    addEventListener('scroll', reqScroll, { passive: true }); addEventListener('resize', reqScroll);
    setInterval(reqScroll, 800); // catches content changes (filters, expanding cards)
    onScroll();

    // Hover speed-up for motion graphics (delegated so filtered/added cards work)
    document.addEventListener('mouseover', (e) => {
      const el = e.target.closest && e.target.closest('[data-hoverfast]');
      if (el && !RM) el.style.setProperty('--k', '.55');
    });
    document.addEventListener('mouseout', (e) => {
      const el = e.target.closest && e.target.closest('[data-hoverfast]');
      if (el && !(e.relatedTarget && el.contains(e.relatedTarget))) el.style.removeProperty('--k');
    });

    if (!FINE || RM) return;

    // Tilt + magnetic
    let tiltEl = null, magEl = null;
    document.addEventListener('mousemove', (e) => {
      const t = e.target.closest ? e.target.closest('[data-tilt]') : null;
      if (tiltEl && tiltEl !== t) { tiltEl.style.transform = ''; }
      tiltEl = t;
      if (t) {
        const r = t.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        t.style.transition = `transform .25s ${EASE}`;
        t.style.transform = `perspective(900px) rotateX(${(-y * 7).toFixed(2)}deg) rotateY(${(x * 7).toFixed(2)}deg)`;
      }
      const m = e.target.closest ? e.target.closest('[data-magnetic]') : null;
      if (magEl && magEl !== m) magEl.style.transform = '';
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transition = `transform .3s ${EASE}`;
        m.style.transform = `translate(${((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1)}px, ${((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1)}px)`;
      }
    });
    document.addEventListener('mouseleave', () => { if (tiltEl) tiltEl.style.transform = ''; if (magEl) magEl.style.transform = ''; tiltEl = magEl = null; });

    // Custom cursor: dot + trailing ring that grows over interactive elements
    const dot = document.createElement('div'), ring = document.createElement('div');
    dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
    Object.assign(dot.style, { position: 'fixed', left: 0, top: 0, width: '6px', height: '6px', margin: '-3px 0 0 -3px', borderRadius: '50%', background: 'var(--magenta-500)', pointerEvents: 'none', zIndex: 9999, opacity: 0, transition: 'opacity .2s' });
    Object.assign(ring.style, { position: 'fixed', left: 0, top: 0, width: '34px', height: '34px', margin: '-17px 0 0 -17px', borderRadius: '50%', border: '1.5px solid var(--violet-400)', pointerEvents: 'none', zIndex: 9998, opacity: 0, transition: `opacity .2s, width .25s ${EASE}, height .25s ${EASE}, margin .25s ${EASE}, background .25s` });
    document.body.append(dot, ring);
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; dot.style.opacity = '1'; ring.style.opacity = '.8'; dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`; });
    document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
    document.addEventListener('mouseover', (e) => {
      const hot = e.target.closest && e.target.closest('a, button, [role="tab"], input, textarea, label, [data-cursor]');
      const s = hot ? 56 : 34;
      ring.style.width = ring.style.height = s + 'px'; ring.style.margin = `-${s / 2}px 0 0 -${s / 2}px`;
      ring.style.background = hot ? 'rgba(192,77,239,.12)' : 'transparent';
    });
    (function loop() { rx += (mx - rx) * 0.2; ry += (my - ry) * 0.2; ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`; requestAnimationFrame(loop); })();
  }
  return { init, RM, FINE };
})();
