/* ============================================================
   MOTION LIBRARY — every looping motion graphic on the site.
   Plain React (no JSX). Registered as window.Motion.*
   Timing hooks (CSS custom properties, inherited):
     --ps  animation-play-state (fx.js sets 'running' only while on screen)
     --k   duration multiplier (hover sets .55 = faster; reduced motion = 3)
   Colors come only from design-system tokens.
   ============================================================ */
(function () {
  const h = React.createElement;
  const { useState, useEffect, useRef } = React;
  const RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DSIcon = (p) => { const I = window.PortfolioDesignSystem_a1073b && window.PortfolioDesignSystem_a1073b.Icon; return I ? h(I, p) : null; };

  const KF = `
@keyframes mFloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
@keyframes mDrift{0%,100%{transform:translate(0,0)}50%{transform:translate(14px,-18px)}}
@keyframes mSpin{to{transform:rotate(360deg)}}
@keyframes mBlink{0%,49%{opacity:1}50%,100%{opacity:0}}
@keyframes mEq{0%,100%{transform:scaleY(.25)}50%{transform:scaleY(1)}}
@keyframes mPing{0%{transform:scale(1);opacity:.7}100%{transform:scale(2.8);opacity:0}}
@keyframes mLine{0%{clip-path:inset(0 100% 0 0);opacity:1}18%,80%{clip-path:inset(0 0 0 0);opacity:1}92%,100%{clip-path:inset(0 0 0 0);opacity:0}}
@keyframes mPop{0%,8%{transform:scale(.4);opacity:0}18%,82%{transform:scale(1);opacity:1}92%,100%{transform:scale(.9);opacity:0}}
@keyframes mCycle3{0%,30%{opacity:1}34%,96%{opacity:0}100%{opacity:1}}
@keyframes mHi3{0%,30%{background:rgba(192,77,239,.22);color:#fff}34%,100%{background:rgba(255,255,255,0)}}
@keyframes mMorph{0%{border-radius:4px;transform:none;background:var(--violet-500)}10%,30%{border-radius:50%;transform:none}40%,63%{border-radius:50%;transform:translateX(80px)}73%,94%{border-radius:50%;transform:translateX(80px) scale(.8);background:var(--magenta-500)}100%{border-radius:4px;transform:none;background:var(--violet-500)}}
@keyframes mSnap{0%,10%{transform:translateX(-70px);opacity:0}40%,85%{transform:translateX(0);opacity:1}100%{transform:translateX(0);opacity:0}}
@keyframes mCheck{0%,42%{transform:scale(0)}52%,85%{transform:scale(1)}100%{transform:scale(0)}}
@keyframes mStack{0%,5%{transform:translateX(140%);opacity:0}25%,80%{transform:translateX(0);opacity:1}100%{transform:translateX(0);opacity:0}}
@keyframes mTravelR{0%{transform:translateX(var(--a,8%));opacity:0}8%{opacity:1}46%{transform:translateX(var(--b,66%));opacity:1}52%,100%{transform:translateX(var(--b,66%));opacity:0}}
@keyframes mTravelL{0%,50%{transform:translateX(var(--b,66%));opacity:0}56%{opacity:1}92%{transform:translateX(var(--a,8%));opacity:1}100%{transform:translateX(var(--a,8%));opacity:0}}
@keyframes mDrop{0%{transform:translateY(-90px);opacity:0}10%{opacity:1}30%,85%{transform:translateY(0);opacity:1}100%{transform:translateY(0);opacity:0}}
@keyframes mDraw{0%{stroke-dashoffset:100;opacity:1}45%,85%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
@keyframes mGrowX{0%{transform:scaleX(0);opacity:1}40%,85%{transform:scaleX(1);opacity:1}100%{transform:scaleX(1);opacity:0}}
@keyframes mFill{0%{transform:scaleX(0)}75%,100%{transform:scaleX(1)}}
@keyframes mScrollX{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@keyframes mZoom{0%,40%{transform:scale(1)}55%,75%{transform:scale(1.16)}90%,100%{transform:scale(1)}}
@keyframes mFlyCart{0%,30%{transform:translate(0,0) scale(1);opacity:0}34%{opacity:1}56%{transform:translate(var(--x),var(--y)) scale(.3);opacity:1}60%,100%{transform:translate(var(--x),var(--y)) scale(.3);opacity:0}}
@keyframes mBump{0%,55%{transform:scale(1)}61%{transform:scale(1.5)}68%,100%{transform:scale(1)}}
@keyframes mSwapA{0%,57%{opacity:1}60%,97%{opacity:0}100%{opacity:1}}
@keyframes mSwapB{0%,57%{opacity:0}60%,97%{opacity:1}100%{opacity:0}}
@keyframes mKanban{0%,12%{transform:translateX(0)}30%,45%{transform:translateX(calc(100% + 6px))}63%,85%{transform:translateX(calc(200% + 12px))}95%,100%{transform:translateX(calc(200% + 12px));opacity:0}}
@keyframes mBubble{0%{transform:scale(.6);opacity:0}8%,88%{transform:scale(1);opacity:1}96%,100%{transform:scale(1);opacity:0}}
@keyframes mDot{0%,60%,100%{transform:translateY(0);opacity:.4}30%{transform:translateY(-3px);opacity:1}}
@keyframes mPie{0%{stroke-dasharray:0 100;opacity:1}40%,85%{stroke-dasharray:var(--seg) 100;opacity:1}100%{stroke-dasharray:var(--seg) 100;opacity:0}}
@keyframes mFlash{0%,70%{opacity:0}73%{opacity:.85}88%,100%{opacity:0}}
@keyframes mShutter{0%,67%{transform:scale(0)}72%{transform:scale(1)}80%,100%{transform:scale(0)}}
@keyframes mBat{0%,42%{transform:rotate(28deg)}50%{transform:rotate(-38deg)}64%,100%{transform:rotate(28deg)}}
@keyframes mBallX{0%{transform:translateX(4%);opacity:0}6%{opacity:1}46%{transform:translateX(62%)}52%{transform:translateX(60%)}86%{transform:translateX(-4%);opacity:1}92%,100%{transform:translateX(-6%);opacity:0}}
@keyframes mBallY{0%{transform:translateY(-36px)}23%{transform:translateY(16px)}46%{transform:translateY(-6px)}70%{transform:translateY(-44px)}100%{transform:translateY(-36px)}}
@keyframes mLit{0%,18%{background:var(--magenta-500);box-shadow:0 0 12px rgba(213,68,234,.7)}24%,100%{background:var(--ink-500);box-shadow:none}}
@keyframes mNote{0%{transform:translate(0,0) rotate(0);opacity:0}15%{opacity:1}100%{transform:translate(var(--x),-54px) rotate(18deg);opacity:0}}
@keyframes mPlane{0%{offset-distance:0%;opacity:0}6%{opacity:1}90%{opacity:1}100%{offset-distance:100%;opacity:0}}
@keyframes mPage{0%,10%{transform:rotateY(0)}45%,100%{transform:rotateY(-178deg)}}
@keyframes mSwing{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(12deg)}}
@keyframes mStamp{0%{transform:scale(1.9) rotate(-20deg);opacity:0}60%{transform:scale(.92) rotate(0);opacity:1}100%{transform:scale(1) rotate(0);opacity:1}}
@keyframes mShine{0%,55%{transform:translateX(-160%) rotate(20deg)}100%{transform:translateX(260%) rotate(20deg)}}
@keyframes mMouse{0%{transform:translateY(0);opacity:1}70%{transform:translateY(10px);opacity:0}100%{opacity:0}}
@keyframes mIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes mSlideIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:none}}
@keyframes mFlipIn{from{opacity:0;transform:perspective(400px) rotateY(90deg)}to{opacity:1;transform:none}}
@keyframes mFlyIn{from{opacity:0;transform:translate(var(--x),var(--y)) scale(.3)}to{opacity:1;transform:none}}
@keyframes mGrowY1{from{transform:scaleY(0)}to{transform:scaleY(1)}}
@keyframes mGrowX1{from{transform:scaleX(0)}to{transform:scaleX(1)}}
@keyframes mFlyAway{0%{transform:translate(0,0) rotate(0);opacity:1}25%{transform:translate(-12px,8px) rotate(-6deg);opacity:1}100%{transform:translate(240px,-150px) rotate(10deg) scale(.5);opacity:0}}
@keyframes mFadeOut{to{opacity:0;visibility:hidden}}
@keyframes mBrL{from{transform:translateX(-60px);opacity:0}to{transform:none;opacity:1}}
@keyframes mBrR{from{transform:translateX(60px);opacity:0}to{transform:none;opacity:1}}
@keyframes mRise{0%{transform:translateY(0);opacity:0}20%{opacity:.6}100%{transform:translateY(-120px);opacity:0}}
`;
  if (!document.getElementById('motion-kf')) { const s = document.createElement('style'); s.id = 'motion-kf'; s.textContent = KF; document.head.appendChild(s); }

  // A(name, seconds, {d: delay, e: easing, once, run}) -> animation style
  const A = (n, dur, o = {}) => ({
    animation: `${n} calc(${dur}s * var(--k, 1)) ${o.e || 'cubic-bezier(.65,0,.35,1)'} ${o.once ? '1' : 'infinite'} both`,
    animationDelay: `calc(${o.d || 0}s * var(--k, 1))`,
    animationPlayState: o.run ? 'running' : 'var(--ps, paused)',
  });
  const d = (style, ...kids) => h('div', { style }, ...kids);
  const ab = (o) => ({ position: 'absolute', ...o });
  const mono = (sz, col) => ({ font: `500 ${sz}px/1.45 var(--font-mono)`, color: col || 'var(--lav-300)', whiteSpace: 'pre' });
  const Stage = ({ hgt = 120, r = 10, style, children }) => h('div', { 'aria-hidden': true, style: { position: 'relative', width: '100%', height: hgt, overflow: 'hidden', background: 'var(--ink-850)', borderRadius: r, border: '1px solid var(--border-subtle)', boxSizing: 'border-box', ...style } }, children);
  const chip = (txt, extra) => d({ ...mono(10, 'var(--lav-100)'), padding: '3px 7px', borderRadius: 4, background: 'var(--surface-3)', border: '1px solid var(--border-default)', display: 'inline-block', ...extra }, txt);
  const bar = (w, hh, bg, extra) => d({ width: w, height: hh, borderRadius: 3, background: bg || 'var(--ink-600)', ...extra });

  /* ---------------- SKILLS ---------------- */
  function SkillHtml() {
    const L = ['<div class="page">', '  <header></header>', '  <main>', '    <h1>Hi</h1>', '  </main>', '</div>'];
    return h(Stage, null,
      d({ ...ab({ left: 14, top: 10 }) }, L.map((l, i) => h('div', { key: i, style: { ...mono(10, i === 0 || i === 5 ? 'var(--magenta-500)' : 'var(--lav-300)'), ...A('mLine', 4.5, { d: i * 0.3 }) } }, l))),
      d({ ...ab({ right: 14, top: 14, bottom: 14, width: '30%' }), display: 'flex', flexDirection: 'column', gap: 5, padding: 6, border: '1px dashed var(--border-strong)', borderRadius: 6, boxSizing: 'border-box' },
        [['40%', 8, .4], ['100%', 8, .7], ['100%', 30, 1], ['70%', 8, 1.3]].map(([w, hh, dl], i) => h('div', { key: i, style: { width: w, height: hh, borderRadius: 3, background: i === 2 ? 'var(--surface-3)' : 'var(--ink-500)', transformOrigin: 'left', ...A('mGrowX', 4.5, { d: dl }) } }))));
  }
  function SkillCss() {
    const P = ['border-radius: 50%;', 'transform: translateX(80px);', 'background: var(--magenta);'];
    return h(Stage, null,
      d({ ...ab({ left: 14, top: 12 }), display: 'grid' }, P.map((p, i) => h('div', { key: i, style: { gridArea: '1/1', ...mono(10), ...A('mCycle3', 4.5, { d: -i * 1.5, e: 'linear' }) } }, h('span', { style: { color: 'var(--magenta-500)' } }, '.box'), ' { ', p, ' }'))),
      d({ ...ab({ left: 24, bottom: 18, width: 44, height: 44 }), ...A('mMorph', 4.5, { e: 'cubic-bezier(.22,1,.36,1)' }) }),
      d({ ...ab({ left: 24, bottom: 18, width: 128, height: 44 }), border: '1px dashed var(--border-default)', borderRadius: 6, boxSizing: 'border-box' }));
  }
  function SkillJs() {
    const L = [['> const user = await getUser(7)', 'var(--lav-100)'], ['< Promise {<pending>}', 'var(--lav-400)'], ['< { id: 7, name: "RM" }', 'var(--success)'], ['> render(user)  ✓', 'var(--magenta-500)']];
    return h(Stage, null,
      d({ ...ab({ left: 0, right: 0, top: 0, height: 20 }), background: 'var(--ink-700)', display: 'flex', alignItems: 'center', paddingLeft: 10, ...mono(9, 'var(--lav-400)') }, 'console'),
      d({ ...ab({ left: 12, top: 26 }) }, L.map(([t, c], i) => h('div', { key: i, style: { ...mono(10, c), ...A('mLine', 5, { d: i * 0.6 }) } }, t))),
      d({ ...ab({ right: 14, bottom: 12 }), display: 'flex', gap: 6 }, [0, 1, 2, 3].map(i => h('span', { key: i, style: { width: 10, height: 10, borderRadius: 3, ...A('mLit', 2, { d: i * 0.35, e: 'linear' }) } }))));
  }
  function SkillTs() {
    return h(Stage, null,
      d({ ...ab({ left: 14, top: 12 }), ...mono(10) }, h('span', { style: { color: 'var(--magenta-500)' } }, 'type '), 'UserId = number'),
      d({ ...ab({ left: 40, top: 52, width: 96, height: 38 }), border: '1.5px dashed var(--violet-400)', borderRadius: 8, boxSizing: 'border-box' }),
      d({ ...ab({ left: 40, top: 36 }), ...mono(9, 'var(--lav-400)') }, 'id: UserId'),
      d({ ...ab({ left: 52, top: 60 }), ...A('mSnap', 3.6, { e: 'cubic-bezier(.22,1,.36,1)' }) }, chip('42', { background: 'rgba(192,77,239,.16)', borderColor: 'rgba(192,77,239,.45)' })),
      d({ ...ab({ left: 148, top: 60, width: 22, height: 22, borderRadius: '50%' }), background: 'var(--success)', color: 'var(--ink-950)', display: 'grid', placeItems: 'center', font: '800 12px/1 var(--font-body)', ...A('mCheck', 3.6) }, '✓'));
  }
  function SkillReact() {
    return h(Stage, null,
      d({ ...ab({ left: 20, top: 15, width: 90, height: 90 }), ...A('mSpin', 9, { e: 'linear' }) },
        [0, 60, 120].map(r => h('div', { key: r, style: { ...ab({ left: 0, top: 28, width: 90, height: 34 }), border: '1.5px solid var(--violet-400)', borderRadius: '50%', transform: `rotate(${r}deg)`, boxSizing: 'border-box' } })),
        d({ ...ab({ left: 39, top: 39, width: 12, height: 12, borderRadius: '50%' }), background: 'var(--magenta-500)' })),
      d({ ...ab({ right: 16, top: 16, width: '40%', height: 88 }) },
        [['50%', 0, 'App'], ['15%', 50, 'Nav'], ['85%', 50, 'Grid']].map(([x, y, t], i) => h('div', { key: i, style: { ...ab({ left: x, top: y }), translate: '-50% 0', ...A('mPop', 4, { d: i * 0.4 }) } }, chip(`<${t}/>`))),
        h('svg', { width: '100%', height: 88, style: { position: 'absolute', inset: 0 }, viewBox: '0 0 100 88', preserveAspectRatio: 'none' },
          h('path', { d: 'M50 22 L15 50 M50 22 L85 50', stroke: 'var(--border-strong)', strokeWidth: 1, fill: 'none', vectorEffect: 'non-scaling-stroke' }))));
  }
  function SkillNext() {
    return h(Stage, null,
      ['/', '/about', '/blog'].map((p, i) => d({ ...ab({ left: 18 + i * 16, top: 14 + i * 10, width: '46%', height: 64 }), background: 'var(--surface-3)', border: '1px solid var(--border-default)', borderRadius: 6, padding: 8, boxSizing: 'border-box', boxShadow: 'var(--shadow-md)', ...A('mStack', 4, { d: i * 0.35, e: 'cubic-bezier(.22,1,.36,1)' }) },
        d(mono(9, 'var(--lav-100)'), p), bar('70%', 5, 'var(--ink-500)', { marginTop: 6 }), bar('45%', 5, 'var(--ink-500)', { marginTop: 4 }))),
      d({ ...ab({ right: 14, bottom: 12 }), ...A('mPop', 4, { d: 1.2 }) }, chip('SSG ✓ 38ms', { color: 'var(--success)' })));
  }
  function SkillTailwind() {
    const C = ['p-4', 'rounded-2xl', 'bg-violet-500', 'shadow-lg'];
    return h(Stage, null,
      d({ ...ab({ left: 14, top: 14 }), display: 'flex', flexDirection: 'column', gap: 5 }, C.map((c, i) => h('div', { key: i, style: A('mLine', 5, { d: i * 0.55 }) }, chip(c)))),
      d({ ...ab({ right: 28, top: 30, width: 64, height: 60 }), border: '1px solid var(--border-default)', ...A('mTw', 5, { e: 'linear' }) }));
  }
  function SkillNode() {
    return h(Stage, null,
      d({ ...ab({ right: 18, top: 30, width: 56, height: 56, borderRadius: 12 }), background: 'var(--surface-3)', border: '1px solid var(--border-default)', display: 'grid', placeItems: 'center', color: 'var(--lav-100)' }, h(DSIcon, { name: 'server', size: 22 })),
      d({ ...ab({ right: 12, top: 24, width: 68, height: 68, borderRadius: '50%' }), border: '1.5px solid transparent', borderTopColor: 'var(--magenta-500)', boxSizing: 'border-box', ...A('mSpin', 1.4, { e: 'linear' }) }),
      [22, 50, 78].map((y, i) => d({ ...ab({ left: 0, right: 0, top: y }), '--b': '62%', ...A('mTravelR', 2.4, { d: i * 0.5, e: 'linear' }) }, chip('req', { padding: '1px 5px', fontSize: 9 }))),
      d({ ...ab({ left: 0, right: 0, top: 50 }), '--b': '62%', ...A('mTravelL', 2.4, { d: 0.6, e: 'linear' }) }, chip('200', { padding: '1px 5px', fontSize: 9, color: 'var(--success)' })));
  }
  function SkillExpress() {
    const R = [['GET', '/api/projects'], ['POST', '/api/contact'], ['GET', '/api/skills']];
    return h(Stage, null,
      d({ ...ab({ left: 12, top: 12, right: 12 }), display: 'flex', flexDirection: 'column', gap: 5 },
        R.map(([m, p], i) => d({ display: 'flex', gap: 10, alignItems: 'center', padding: '5px 8px', borderRadius: 5, border: '1px solid var(--border-subtle)', ...mono(10), ...A('mHi3', 4.2, { d: -i * 1.4 + 4.2, e: 'linear' }) },
          h('span', { style: { color: m === 'GET' ? 'var(--success)' : 'var(--magenta-500)', width: 30 } }, m), p, h('span', { style: { marginLeft: 'auto', color: 'var(--lav-400)' } }, '→ handler')))));
  }
  function SkillRest() {
    const box = (x, t) => d({ ...ab({ [x]: 14, top: 38, width: 62, height: 44, borderRadius: 8 }), background: 'var(--surface-3)', border: '1px solid var(--border-default)', display: 'grid', placeItems: 'center', ...mono(9, 'var(--lav-100)') }, t);
    return h(Stage, null, box('left', 'client'), box('right', 'server'),
      d({ ...ab({ left: 76, right: 76, top: 59, height: 1 }), borderTop: '1px dashed var(--border-strong)' }),
      d({ ...ab({ left: 70, right: 70, top: 34 }), '--a': '0%', '--b': '78%', ...A('mTravelR', 3, { e: 'linear' }) }, chip('GET /users', { padding: '1px 5px', fontSize: 9 })),
      d({ ...ab({ left: 70, right: 70, top: 70 }), '--a': '0%', '--b': '78%', ...A('mTravelL', 3, { e: 'linear' }) }, chip('200 OK', { padding: '1px 5px', fontSize: 9, color: 'var(--success)' })));
  }
  function SkillMongo() {
    return h(Stage, null,
      d({ ...ab({ left: '20%', right: '20%', bottom: 10, height: 74 }), border: '1.5px solid var(--border-strong)', borderTop: 0, borderRadius: '0 0 10px 10px', boxSizing: 'border-box' }),
      d({ ...ab({ right: 12, top: 10 }), ...mono(9, 'var(--lav-400)') }, 'db.projects'),
      [0, 1, 2].map(i => d({ ...ab({ left: `calc(24% + ${i * 6}px)`, bottom: 14 + i * 21 }), ...A('mDrop', 4.2, { d: i * 0.6, e: 'cubic-bezier(.22,1,.36,1)' }) }, chip(`{ _id: ${i + 1}, title: "…" }`, { fontSize: 9, padding: '2px 6px' }))));
  }
  function SkillMysql() {
    const rows = [['1', 'Asha', 'UI'], ['2', 'Ravi', 'API'], ['3', 'Meera', 'QA']];
    return h(Stage, null,
      d({ ...ab({ left: 12, top: 10 }), ...mono(10), ...A('mLine', 5) }, h('span', { style: { color: 'var(--magenta-500)' } }, 'SELECT'), ' * ', h('span', { style: { color: 'var(--magenta-500)' } }, 'FROM'), ' team;'),
      d({ ...ab({ left: 12, right: 12, top: 34 }), border: '1px solid var(--border-default)', borderRadius: 6, overflow: 'hidden' },
        d({ display: 'grid', gridTemplateColumns: '24px 1fr 1fr', background: 'var(--ink-700)', ...mono(9, 'var(--lav-400)'), padding: '3px 8px' }, 'id', 'name', 'role'),
        rows.map((r, i) => d({ display: 'grid', gridTemplateColumns: '24px 1fr 1fr', borderTop: '1px solid var(--border-subtle)', padding: '3px 8px', ...mono(9, 'var(--lav-100)'), ...A('mLine', 5, { d: 0.8 + i * 0.35 }) }, ...r))));
  }
  function SkillGit() {
    const pd = { pathLength: 100, fill: 'none', strokeWidth: 2, strokeDasharray: 100, strokeLinecap: 'round' };
    return h(Stage, null,
      h('svg', { viewBox: '0 0 240 110', width: '100%', height: '100%', style: { position: 'absolute', inset: 0 } },
        h('path', { d: 'M16 72 L224 72', stroke: 'var(--lav-400)', ...pd, style: A('mDraw', 5, { e: 'linear' }) }),
        h('path', { d: 'M64 72 C84 72 84 34 104 34 L148 34 C168 34 168 72 188 72', stroke: 'var(--magenta-500)', ...pd, style: A('mDraw', 5, { d: 0.6, e: 'linear' }) }),
        [[16, 72, 0], [64, 72, .4], [104, 34, 1], [148, 34, 1.5], [124, 72, 1.3], [188, 72, 2.1], [224, 72, 2.4]].map(([x, y, dl], i) => h('circle', { key: i, cx: x, cy: y, r: 5, fill: y === 34 ? 'var(--magenta-500)' : 'var(--violet-400)', stroke: 'var(--ink-850)', strokeWidth: 2, style: { transformBox: 'fill-box', transformOrigin: 'center', ...A('mPop', 5, { d: dl }) } })),
        h('text', { x: 16, y: 96, fill: 'var(--lav-400)', style: { font: '500 9px var(--font-mono)' } }, 'main'),
        h('text', { x: 104, y: 22, fill: 'var(--magenta-500)', style: { font: '500 9px var(--font-mono)' } }, 'feature/ui')));
  }
  function SkillFigma() {
    return h(Stage, null,
      d({ ...ab({ left: 14, top: 8 }), ...mono(9, 'var(--lav-400)') }, '# Frame 1'),
      d({ ...ab({ left: 14, right: 14, top: 24, bottom: 10 }), border: '1px solid var(--border-strong)', borderRadius: 4 }),
      d({ ...ab({ left: 30, top: 40, width: 70, height: 40, borderRadius: 6 }), background: 'var(--violet-500)', transformOrigin: 'left top', ...A('mGrowX', 5, { e: 'cubic-bezier(.22,1,.36,1)' }) }),
      d({ ...ab({ left: 116, top: 40, width: 40, height: 40, borderRadius: '50%' }), background: 'var(--indigo-500)', ...A('mPop', 5, { d: 0.8 }) }),
      d({ ...ab({ left: 14, right: 14, top: 40, height: 0 }), borderTop: '1px solid var(--magenta-500)', ...A('mGrowX', 5, { d: 1.4 }) }),
      d({ ...ab({ left: 14, right: 14, top: 80, height: 0 }), borderTop: '1px solid var(--magenta-500)', ...A('mGrowX', 5, { d: 1.6 }) }),
      d({ ...ab({ left: 0, top: 0 }), ...A('mCursor', 5) }, h('svg', { width: 14, height: 14, viewBox: '0 0 14 14' }, h('path', { d: 'M1 1 L12 6 L7 7.5 L5 13 Z', fill: 'var(--lav-50)', stroke: 'var(--ink-950)', strokeWidth: 1 }))));
  }
  // extra keyframes used by the skills above
  const KF2 = `@keyframes mTw{0%,12%{transform:scale(.7);border-radius:2px;background:var(--ink-600);box-shadow:none}24%,34%{transform:scale(1);border-radius:2px;background:var(--ink-600)}40%,48%{border-radius:16px;background:var(--ink-600);box-shadow:none}56%,64%{border-radius:16px;background:var(--violet-500);box-shadow:none}72%,92%{border-radius:16px;background:var(--violet-500);box-shadow:0 12px 30px rgba(0,0,0,.6),0 8px 28px rgba(192,77,239,.35)}100%{transform:scale(.7);border-radius:2px;background:var(--ink-600);box-shadow:none}}
@keyframes mCursor{0%{transform:translate(160px,90px)}20%{transform:translate(98px,78px)}40%{transform:translate(150px,74px)}60%{transform:translate(80px,40px)}80%,100%{transform:translate(160px,90px)}}`;
  document.getElementById('motion-kf').textContent += KF2;

  /* ---------------- PROJECT THUMBNAILS ---------------- */
  const Thumb = (props) => h(Stage, { hgt: '100%', r: 0, style: { border: 0 } }, props.children);
  function ProjStreamflix() {
    const posters = Array.from({ length: 12 }, (_, i) => i);
    return h(Thumb, null,
      d({ ...ab({ left: 10, top: 8 }), font: '800 10px/1 var(--font-display)', letterSpacing: '.08em', color: 'var(--magenta-500)' }, 'STREAMFLIX'),
      d({ ...ab({ left: 10, right: 10, top: 24, height: '42%' }), borderRadius: 6, background: 'var(--surface-3)', overflow: 'hidden' },
        d({ ...ab({ right: 0, top: 0, bottom: 0, width: '55%' }), background: 'radial-gradient(closest-side, rgba(60,44,150,.75), rgba(12,2,27,0))', ...A('mFloat', 6) }),
        d({ ...ab({ left: 10, top: '24%' }), display: 'flex', flexDirection: 'column', gap: 5, width: '40%' }, bar('80%', 9, 'var(--lav-100)'), bar('100%', 4), bar('60%', 4), d({ display: 'flex', gap: 4, marginTop: 3 }, bar(28, 10, 'var(--lav-100)'), bar(28, 10, 'var(--ink-500)'))),
        d({ ...ab({ left: 0, right: 0, bottom: 0, height: 3 }), background: 'var(--magenta-500)', transformOrigin: 'left', ...A('mFill', 6, { e: 'linear' }) })),
      d({ ...ab({ left: 10, top: 'calc(42% + 32px)' }), ...mono(8, 'var(--lav-400)') }, 'Trending now'),
      d({ ...ab({ left: 10, bottom: 10, height: '34%' }), display: 'flex', gap: 6, ...A('mScrollX', 14, { e: 'linear' }) },
        posters.map(i => d({ height: '100%', aspectRatio: '2/3', borderRadius: 4, background: i % 3 === 0 ? 'var(--indigo-900)' : i % 3 === 1 ? 'var(--ink-600)' : 'var(--ink-700)', border: '1px solid var(--border-subtle)', flexShrink: 0, ...(i % 6 === 2 ? A('mZoom', 4, { d: i * 0.3 }) : {}) }))));
  }
  function ProjShop() {
    const prods = Array.from({ length: 8 }, (_, i) => i);
    return h(Thumb, null,
      d({ ...ab({ left: 10, right: 10, top: 8 }), display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
        d({ font: '800 10px/1 var(--font-display)', color: 'var(--lav-100)' }, 'ShopSphere'),
        d({ position: 'relative', color: 'var(--lav-100)' }, h(DSIcon, { name: 'briefcase', size: 16 }),
          d({ ...ab({ right: -7, top: -6, width: 14, height: 14, borderRadius: '50%' }), background: 'var(--magenta-500)', display: 'grid', placeItems: 'center', font: '700 8px/1 var(--font-body)', color: '#fff', ...A('mBump', 5) },
            h('span', { style: { gridArea: '1/1', ...A('mSwapA', 5, { e: 'linear' }) } }, '2'), h('span', { style: { gridArea: '1/1', ...A('mSwapB', 5, { e: 'linear' }) } }, '3')))),
      d({ ...ab({ left: 10, top: 30, height: '46%' }), display: 'flex', gap: 8, ...A('mScrollX', 16, { e: 'linear' }) },
        prods.map(i => d({ height: '100%', aspectRatio: '3/4', borderRadius: 6, background: 'var(--surface-3)', border: '1px solid var(--border-subtle)', padding: 5, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 3, flexShrink: 0 },
          d({ flex: 1, borderRadius: 4, background: i % 2 ? 'var(--indigo-900)' : 'var(--ink-600)' }), bar('70%', 4, 'var(--lav-300)'), bar('40%', 4, 'var(--violet-400)')))),
      d({ ...ab({ left: '30%', top: '36%', width: 26, height: 26, borderRadius: 5 }), background: 'var(--violet-500)', '--x': '220%', '--y': '-260%', ...A('mFlyCart', 5) }),
      d({ ...ab({ left: 10, right: 10, bottom: 10 }), display: 'flex', flexDirection: 'column', gap: 5 },
        d({ display: 'flex', justifyContent: 'space-between', ...mono(8, 'var(--lav-400)') }, 'Cart', 'Address', 'Pay'),
        d({ height: 4, borderRadius: 4, background: 'var(--ink-600)', overflow: 'hidden' }, d({ height: '100%', background: 'var(--gradient-brand)', transformOrigin: 'left', ...A('mFill', 5, { e: 'linear' }) }))));
  }
  function ProjTune() {
    return h(Thumb, null,
      d({ ...ab({ left: '7%', top: '12%', width: '34%', aspectRatio: '1', borderRadius: '50%' }), background: 'repeating-radial-gradient(circle, var(--ink-700) 0 3px, var(--ink-800) 3px 6px)', border: '1px solid var(--border-default)', ...A('mSpin', 6, { e: 'linear' }) },
        d({ ...ab({ left: '35%', top: '35%', width: '30%', height: '30%', borderRadius: '50%' }), background: 'var(--violet-500)' }, d({ ...ab({ left: '40%', top: 0, width: '20%', height: '30%' }), background: 'var(--ink-950)' }))),
      d({ ...ab({ left: '48%', right: '7%', top: '14%' }), display: 'flex', flexDirection: 'column', gap: 5 }, bar('80%', 8, 'var(--lav-100)'), bar('50%', 5),
        d({ display: 'flex', alignItems: 'flex-end', gap: 3, height: 28, marginTop: 6 }, Array.from({ length: 9 }, (_, i) => d({ width: 5, height: '100%', borderRadius: 2, background: i % 2 ? 'var(--indigo-500)' : 'var(--magenta-500)', transformOrigin: 'bottom', ...A('mEq', 0.6 + (i % 4) * 0.18, { d: -i * 0.13 }) })))),
      d({ ...ab({ left: '7%', right: '7%', top: '58%' }), height: 3, borderRadius: 3, background: 'var(--ink-600)' }, d({ height: '100%', borderRadius: 3, background: 'var(--lav-100)', transformOrigin: 'left', ...A('mFill', 8, { e: 'linear' }) })),
      d({ ...ab({ left: '7%', right: '7%', top: '66%' }), display: 'flex', flexDirection: 'column', gap: 3 },
        ['01  Midnight Drive', '02  Neon Rain', '03  Low Tide'].map((t, i) => d({ ...mono(8), padding: '2px 5px', borderRadius: 3, ...A('mHi3', 6, { d: -i * 2 + 6, e: 'linear' }) }, t))));
  }
  function ProjSky() {
    const sun = d({ width: 26, height: 26, borderRadius: '50%', background: 'var(--amber-400)', boxShadow: '0 0 18px rgba(245,196,81,.5)' });
    const cloud = (c) => d({ position: 'relative', width: 40, height: 22 }, d({ ...ab({ left: 0, bottom: 0, width: 40, height: 14, borderRadius: 8 }), background: c }), d({ ...ab({ left: 10, top: 0, width: 20, height: 20, borderRadius: '50%' }), background: c }));
    return h(Thumb, null,
      d({ ...ab({ left: '7%', top: '12%', width: 48, height: 44 }), display: 'grid', placeItems: 'center' },
        d({ gridArea: '1/1', ...A('mCycle3', 6, { d: 0, e: 'linear' }) }, sun),
        d({ gridArea: '1/1', ...A('mCycle3', 6, { d: -2, e: 'linear' }) }, cloud('var(--lav-200)')),
        d({ gridArea: '1/1', ...A('mCycle3', 6, { d: -4, e: 'linear' }) }, cloud('var(--lav-400)'), d({ display: 'flex', gap: 6, justifyContent: 'center', marginTop: 2 }, [0, 1, 2].map(i => d({ width: 2, height: 7, borderRadius: 2, background: 'var(--indigo-500)', ...A('mFloat', 0.6, { d: i * 0.2 }) }))))),
      d({ ...ab({ left: 'calc(7% + 60px)', top: '12%' }), display: 'grid' },
        ['24°', '27°', '31°'].map((t, i) => d({ gridArea: '1/1', font: '800 26px/1 var(--font-display)', color: 'var(--lav-50)', ...A('mCycle3', 6, { d: -i * 2, e: 'linear' }) }, t))),
      d({ ...ab({ left: 'calc(7% + 60px)', top: 'calc(12% + 30px)' }), ...mono(8, 'var(--lav-400)') }, 'Chennai · Today'),
      h('svg', { viewBox: '0 0 200 60', preserveAspectRatio: 'none', style: { position: 'absolute', left: '7%', right: '7%', bottom: '18%', width: '86%', height: '32%' } },
        h('polyline', { points: '0,48 33,36 66,40 100,18 133,26 166,10 200,20', fill: 'none', stroke: 'var(--magenta-500)', strokeWidth: 2, pathLength: 100, strokeDasharray: 100, vectorEffect: 'non-scaling-stroke', style: A('mDraw', 6, { e: 'linear' }) })),
      d({ ...ab({ left: '7%', right: '7%', bottom: '7%' }), display: 'flex', justifyContent: 'space-between', ...mono(8, 'var(--lav-400)') }, 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'));
  }
  function ProjTask() {
    const col = (t, n) => d({ flex: 1, minWidth: 0, background: 'var(--ink-800)', borderRadius: 6, padding: 6, display: 'flex', flexDirection: 'column', gap: 5, position: 'relative' },
      d(mono(8, 'var(--lav-400)'), t), ...Array.from({ length: n }, (_, i) => d({ height: 22, borderRadius: 4, background: 'var(--surface-3)', border: '1px solid var(--border-subtle)' })));
    return h(Thumb, null,
      d({ ...ab({ left: 10, top: 8 }), font: '800 10px/1 var(--font-display)', color: 'var(--lav-100)' }, 'TaskNest'),
      d({ ...ab({ left: 10, right: 10, top: 26, bottom: 10 }), display: 'flex', gap: 6 }, col('To Do', 2), col('In Progress', 1), col('Done', 2),
        d({ ...ab({ left: 0, top: 50, width: 'calc((100% - 12px) / 3)' }), padding: '0 6px', boxSizing: 'border-box', zIndex: 2, ...A('mKanban', 6) },
          d({ height: 26, borderRadius: 4, background: 'var(--surface-3)', border: '1px solid var(--violet-400)', boxShadow: 'var(--shadow-glow-brand)', padding: '4px 6px', boxSizing: 'border-box' }, bar('70%', 4, 'var(--lav-100)'), bar('40%', 4, 'var(--magenta-500)', { marginTop: 4 })))));
  }
  function ProjChat() {
    const B = [[0, '60%'], [1, '45%'], [0, '50%'], [1, '35%']];
    return h(Thumb, null,
      d({ ...ab({ left: 0, right: 0, top: 0, height: 28 }), background: 'var(--ink-700)', display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px' },
        d({ width: 14, height: 14, borderRadius: '50%', background: 'var(--indigo-500)' }), d(mono(8, 'var(--lav-100)'), '#general'), d({ width: 6, height: 6, borderRadius: '50%', background: 'var(--success)' })),
      d({ ...ab({ left: 10, right: 10, top: 36 }), display: 'flex', flexDirection: 'column', gap: 6 },
        B.map(([me, w], i) => d({ alignSelf: me ? 'flex-end' : 'flex-start', width: w, display: 'flex', flexDirection: 'column', alignItems: me ? 'flex-end' : 'flex-start', transformOrigin: me ? 'right' : 'left', ...A('mBubble', 7, { d: i * 0.9 }) },
          d({ width: '100%', height: 16, borderRadius: 8, background: me ? 'var(--violet-500)' : 'var(--surface-3)' }),
          me ? d({ ...mono(7, 'var(--indigo-500)'), marginTop: 1 }, '✓✓ read') : null)),
        d({ alignSelf: 'flex-start', display: 'flex', gap: 3, padding: '5px 8px', borderRadius: 8, background: 'var(--surface-3)', ...A('mBubble', 7, { d: 3.6 }) },
          [0, 1, 2].map(i => d({ width: 4, height: 4, borderRadius: '50%', background: 'var(--lav-300)', ...A('mDot', 1, { d: i * 0.15 }) })))));
  }
  function ProjDevfolio() {
    return h(Thumb, null,
      d({ ...ab({ left: 10, top: 10, bottom: 10, width: '38%' }), display: 'flex', flexDirection: 'column', gap: 6 },
        ['Name', 'Role', 'Skills', 'Projects'].map((l, i) => d({ display: 'flex', flexDirection: 'column', gap: 2 }, d(mono(7, 'var(--lav-400)'), l),
          d({ height: 12, borderRadius: 3, border: '1px solid var(--border-default)', padding: 2, boxSizing: 'border-box' }, d({ height: '100%', width: '75%', borderRadius: 2, background: 'var(--lav-300)', transformOrigin: 'left', ...A('mGrowX', 7, { d: i * 0.5 }) }))))),
      d({ ...ab({ right: 10, top: 10, bottom: 10, width: '50%' }), borderRadius: 6, border: '1px solid var(--border-default)', padding: 6, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 5 },
        d({ height: 6, ...A('mPop', 7, { d: 2.2 }) }, bar('40%', 6, 'var(--lav-400)')),
        d({ height: '30%', borderRadius: 4, background: 'var(--indigo-900)', ...A('mPop', 7, { d: 2.6 }) }),
        d({ flex: 1, display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }, [0, 1, 2].map(i => d({ borderRadius: 3, background: 'var(--surface-3)', ...A('mPop', 7, { d: 3 + i * 0.25 }) })))));
  }
  function ProjFin() {
    const T = [['Groceries', '-₹1,240'], ['Salary', '+₹48,000'], ['Metro', '-₹60'], ['Coffee', '-₹180']];
    const segs = [[45, 0, 'var(--violet-500)'], [30, 45, 'var(--indigo-500)'], [25, 75, 'var(--magenta-500)']];
    return h(Thumb, null,
      d({ ...ab({ left: 10, top: 10, width: '52%' }), display: 'flex', flexDirection: 'column', gap: 4 },
        T.map(([n, a], i) => d({ display: 'flex', justifyContent: 'space-between', padding: '4px 6px', borderRadius: 4, background: 'var(--surface-3)', ...mono(8), ...A('mDrop', 6, { d: i * 0.4, e: 'cubic-bezier(.22,1,.36,1)' }) }, n, h('span', { style: { color: a[0] === '+' ? 'var(--success)' : 'var(--lav-100)' } }, a)))),
      h('svg', { viewBox: '0 0 42 42', style: { position: 'absolute', right: '6%', top: '14%', width: '34%', height: '72%', transform: 'rotate(-90deg)' } },
        h('circle', { cx: 21, cy: 21, r: 15.9, fill: 'none', stroke: 'var(--ink-600)', strokeWidth: 6 }),
        segs.map(([s, off, c], i) => h('circle', { key: i, cx: 21, cy: 21, r: 15.9, fill: 'none', stroke: c, strokeWidth: 6, pathLength: 100, strokeDashoffset: -off, style: { '--seg': s, ...A('mPie', 6, { d: 0.3 + i * 0.3 }) } }))));
  }

  /* ---------------- HOBBIES ---------------- */
  const HStage = (p) => h(Stage, { hgt: 110 }, d({ ...ab({ inset: 0 }), display: 'grid', placeItems: 'center' }, p.children), p.over);
  function HobbyPhoto() {
    return h(HStage, { over: d({ ...ab({ inset: 0 }), background: 'var(--lav-50)', ...A('mFlash', 3, { e: 'linear' }) }) },
      d({ position: 'relative', width: 96, height: 60, borderRadius: 10, background: 'var(--surface-3)', border: '1px solid var(--border-default)' },
        d({ ...ab({ left: 12, top: -8, width: 24, height: 8, borderRadius: '4px 4px 0 0' }), background: 'var(--ink-500)' }),
        d({ ...ab({ right: 10, top: 8, width: 8, height: 8, borderRadius: '50%' }), background: 'var(--magenta-500)' }),
        d({ ...ab({ left: 30, top: 12, width: 36, height: 36, borderRadius: '50%' }), background: 'var(--ink-950)', border: '3px solid var(--ink-500)', boxSizing: 'border-box', display: 'grid', placeItems: 'center' },
          d({ width: 12, height: 12, borderRadius: '50%', background: 'var(--indigo-500)' }),
          d({ ...ab({ inset: 0, borderRadius: '50%' }), background: 'var(--ink-700)', ...A('mShutter', 3, { e: 'linear' }) }))));
  }
  function HobbyCricket() {
    return h(Stage, { hgt: 110 },
      d({ ...ab({ left: 0, right: 0, bottom: 14, height: 1 }), background: 'var(--border-default)' }),
      d({ ...ab({ right: '18%', bottom: 14, width: 10, height: 62, borderRadius: '3px 3px 5px 5px', transformOrigin: '50% 100%' }), background: 'var(--lav-200)', ...A('mBat', 2.6) }),
      d({ ...ab({ left: 0, right: 0, top: 56 }), ...A('mBallX', 2.6, { e: 'linear' }) },
        d({ width: 12, height: 12, borderRadius: '50%', background: 'var(--magenta-500)', ...A('mBallY', 2.6, { e: 'linear' }) })));
  }
  function HobbyGaming() {
    return h(HStage, null,
      d({ position: 'relative', width: 120, height: 58, borderRadius: 26, background: 'var(--surface-3)', border: '1px solid var(--border-default)' },
        d({ ...ab({ left: 22, top: 25, width: 22, height: 7, borderRadius: 2 }), background: 'var(--ink-500)' }),
        d({ ...ab({ left: 29.5, top: 18, width: 7, height: 22, borderRadius: 2 }), background: 'var(--ink-500)' }),
        [[82, 14], [94, 26], [82, 38], [70, 26]].map(([x, y], i) => d({ ...ab({ left: x - 5, top: y - 5, width: 10, height: 10, borderRadius: '50%' }), ...A('mLit', 2.4, { d: i * 0.6, e: 'linear' }) }))));
  }
  function HobbyMusic() {
    return h(HStage, null,
      d({ position: 'relative', width: 80, height: 70 },
        d({ ...ab({ left: 6, top: 4, width: 68, height: 68, borderRadius: '50%' }), border: '5px solid var(--lav-300)', borderBottomColor: 'transparent', borderLeftColor: 'transparent', transform: 'rotate(-45deg)', boxSizing: 'border-box' }),
        d({ ...ab({ left: 0, top: 34, width: 16, height: 28, borderRadius: 6 }), background: 'var(--violet-500)' }),
        d({ ...ab({ right: 0, top: 34, width: 16, height: 28, borderRadius: 6 }), background: 'var(--violet-500)' }),
        [['♪', -20, 0], ['♫', 18, 0.7], ['♪', 30, 1.4], ['♫', -32, 2.1]].map(([n, x, dl], i) => d({ ...ab({ left: 34, top: 30 }), '--x': x + 'px', font: '700 16px/1 var(--font-body)', color: i % 2 ? 'var(--magenta-500)' : 'var(--lav-100)', ...A('mNote', 2.8, { d: dl, e: 'ease-out' }) }, n))));
  }
  function HobbyTravel() {
    const path = 'M10 80 C 60 10, 120 100, 210 24';
    return h(HStage, null,
      d({ position: 'relative', width: 220, height: 100 },
        h('svg', { width: 220, height: 100, style: { position: 'absolute', inset: 0 } },
          h('path', { d: path, fill: 'none', stroke: 'var(--border-strong)', strokeWidth: 1.5, strokeDasharray: '3 5' }),
          h('circle', { cx: 10, cy: 80, r: 4, fill: 'var(--lav-300)' }), h('circle', { cx: 210, cy: 24, r: 4, fill: 'var(--magenta-500)' })),
        d({ ...ab({ left: 0, top: 0 }), offsetPath: `path("${path}")`, offsetRotate: 'auto 45deg', color: 'var(--lav-50)', ...A('mPlane', 4, { e: 'ease-in-out' }) }, h(DSIcon, { name: 'send', size: 18 }))));
  }
  function Book({ s = 1 }) {
    const w = 44 * s, hh = 58 * s;
    return d({ position: 'relative', width: w * 2, height: hh, perspective: 400 },
      d({ ...ab({ left: 0, top: 0, width: w, height: hh, borderRadius: '6px 0 0 6px' }), background: 'var(--surface-3)', border: '1px solid var(--border-default)', boxSizing: 'border-box' }),
      d({ ...ab({ left: w, top: 0, width: w, height: hh, borderRadius: '0 6px 6px 0' }), background: 'var(--surface-3)', border: '1px solid var(--border-default)', boxSizing: 'border-box', padding: 6 * s, display: 'flex', flexDirection: 'column', gap: 4 * s }, bar('80%', 3), bar('60%', 3), bar('70%', 3)),
      [0, 1, 2].map(i => d({ ...ab({ left: w, top: 2, width: w - 2, height: hh - 4, borderRadius: '0 4px 4px 0' }), background: i === 1 ? 'var(--ink-600)' : 'var(--ink-500)', transformOrigin: 'left center', ...A('mPage', 3, { d: i * 0.5 }) })));
  }
  function HobbyReading() { return h(HStage, null, h(Book)); }

  /* ---------------- EDUCATION / CERTS ---------------- */
  function EduCap() {
    return h(Stage, { hgt: 72, style: { width: 72, flexShrink: 0 } },
      d({ ...ab({ inset: 0 }), display: 'grid', placeItems: 'center', ...A('mFloat', 3) },
        d({ position: 'relative', width: 50, height: 40 },
          d({ ...ab({ left: 13, top: 14, width: 24, height: 16, borderRadius: '0 0 8px 8px' }), background: 'var(--violet-600)' }),
          d({ ...ab({ left: 5, top: 0, width: 40, height: 40 }), background: 'var(--violet-500)', transform: 'scaleY(.45) rotate(45deg)', borderRadius: 3 }),
          d({ ...ab({ left: 38, top: 9, width: 2, height: 18 }), background: 'var(--magenta-500)', transformOrigin: 'top', ...A('mSwing', 2) }))));
  }
  function EduBook() { return h(Stage, { hgt: 72, style: { width: 72, flexShrink: 0, display: 'grid', placeItems: 'center' } }, h(Book, { s: 0.55 })); }
  function CertBadge({ label = 'CERT' }) {
    return d({ position: 'relative', width: 72, height: 72, ...A('mStamp', 0.8, { once: true, e: 'cubic-bezier(.22,1,.36,1)' }) },
      d({ ...ab({ inset: 0, borderRadius: '50%' }), border: '2px solid var(--violet-400)', background: 'rgba(192,77,239,.14)', overflow: 'hidden', display: 'grid', placeItems: 'center', boxSizing: 'border-box' },
        d({ ...ab({ inset: 6, borderRadius: '50%' }), border: '1px dashed rgba(177,107,220,.6)' }),
        h('span', { style: { font: '700 13px/1 var(--font-mono)', color: 'var(--lav-50)', letterSpacing: '-0.02em' } }, label),
        d({ ...ab({ top: -20, bottom: -20, left: 0, width: 16 }), background: 'rgba(255,255,255,.22)', ...A('mShine', 3.2, { e: 'ease-in-out' }) })));
  }

  /* ---------------- SHARED UI MOTION ---------------- */
  function useInView(ref, cb) {
    useEffect(() => {
      const el = ref.current; if (!el) return;
      if (!('IntersectionObserver' in window)) { cb(); return; }
      const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { cb(); io.disconnect(); } }), { threshold: 0.3 });
      io.observe(el); return () => io.disconnect();
    }, []);
  }
  function Counter({ value = 0, suffix = '', duration = 1600 }) {
    const ref = useRef(null); const [n, setN] = useState(RM ? value : 0);
    useInView(ref, () => {
      if (RM) return setN(value);
      const t0 = performance.now();
      const step = (t) => { const p = Math.min(1, (t - t0) / duration); setN(Math.round(value * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    });
    return h('span', { ref, style: { fontVariantNumeric: 'tabular-nums' } }, n.toLocaleString('en-IN') + suffix);
  }
  function Bar({ value = 0, label }) {
    const ref = useRef(null); const [on, setOn] = useState(false);
    useInView(ref, () => setOn(true));
    return h('div', { ref, role: 'progressbar', 'aria-valuenow': value, 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-label': label || 'Proficiency', style: { height: 6, borderRadius: 6, background: 'var(--ink-600)', overflow: 'hidden' } },
      h('div', { style: { height: '100%', width: value + '%', borderRadius: 6, background: 'var(--gradient-brand)', transformOrigin: 'left', transform: on ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 1.3s cubic-bezier(.22,1,.36,1) .15s' } }));
  }
  function Typewriter({ words = [] }) {
    const [i, setI] = useState(0); const [t, setT] = useState(RM ? (words[0] || '') : ''); const [del, setDel] = useState(false);
    useEffect(() => {
      if (RM || !words.length) return;
      const w = words[i % words.length]; let id;
      if (!del && t === w) id = setTimeout(() => setDel(true), 1700);
      else if (del && t === '') { setDel(false); setI(i + 1); }
      else id = setTimeout(() => setT(del ? w.slice(0, t.length - 1) : w.slice(0, t.length + 1)), del ? 38 : 75);
      return () => clearTimeout(id);
    }, [t, del, i, words]);
    return h('span', null, t, h('span', { style: { display: 'inline-block', width: '.07em', height: '.86em', marginLeft: '.06em', verticalAlign: '-0.06em', background: 'var(--magenta-500)', ...A('mBlink', 1, { e: 'linear', run: true }) } }));
  }
  function PulseDot({ color = 'var(--success)' }) {
    return h('span', { 'aria-hidden': true, style: { position: 'absolute', left: 14, top: 'calc(50% - 3px)', width: 6, height: 6, borderRadius: '50%', background: color, ...A('mPing', 1.8, { e: 'ease-out', run: true }) } });
  }
  function ScrollCue() {
    return d({ width: 22, height: 34, borderRadius: 12, border: '1.5px solid var(--border-strong)', display: 'flex', justifyContent: 'center', paddingTop: 6, boxSizing: 'border-box' },
      d({ width: 3, height: 7, borderRadius: 2, background: 'var(--magenta-500)', ...A('mMouse', 1.8, { e: 'ease-out', run: true }) }));
  }
  function Marquee({ items = [] }) {
    const row = items.concat(items);
    return h('div', { 'aria-hidden': true, style: { overflow: 'hidden', maskImage: 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)', WebkitMaskImage: 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)' } },
      d({ display: 'flex', gap: 28, width: 'max-content', ...A('mScrollX', 40, { e: 'linear' }) }, row.map((t, i) => h('span', { key: i, style: { ...mono(12, 'var(--lav-400)'), display: 'inline-flex', gap: 28 } }, t, h('span', { style: { color: 'var(--magenta-500)' } }, '/')))));
  }
  function PaperPlane() {
    return h(Stage, { hgt: 120, style: { background: 'transparent', border: 0 } },
      d({ ...ab({ left: 'calc(50% - 12px)', top: 48 }), color: 'var(--lav-50)', ...A('mFlyAway', 1.2, { once: true, run: true, e: 'cubic-bezier(.65,0,.35,1)' }) }, h(DSIcon, { name: 'send', size: 24 })),
      d({ ...ab({ left: 'calc(50% - 26px)', top: 34, width: 52, height: 52, borderRadius: '50%' }), background: 'rgba(94,230,168,.12)', border: '1.5px solid var(--success)', color: 'var(--success)', display: 'grid', placeItems: 'center', ...A('mStamp', 0.6, { once: true, run: true, d: 1.1 }) }, h(DSIcon, { name: 'check', size: 24 })));
  }
  function ResumeDoc() {
    return d({ position: 'relative', width: 150, height: 196, ...A('mFloat', 4) },
      d({ ...ab({ inset: 0 }), borderRadius: 10, background: 'var(--surface-3)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-lg)', padding: 16, boxSizing: 'border-box', display: 'flex', flexDirection: 'column', gap: 7 },
        d({ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 6 }, d({ width: 26, height: 26, borderRadius: '50%', background: 'var(--violet-500)' }), d({ flex: 1, display: 'flex', flexDirection: 'column', gap: 4 }, bar('90%', 6, 'var(--lav-100)'), bar('60%', 4))),
        ...['100%', '85%', '92%', '60%', '100%', '78%', '88%', '50%'].map((w, i) => d({ width: w, height: 4, borderRadius: 2, background: i === 4 ? 'var(--magenta-500)' : 'var(--ink-500)', transformOrigin: 'left', ...A('mGrowX', 5, { d: i * 0.25 }) }))),
      d({ ...ab({ right: -14, bottom: -14, width: 40, height: 40, borderRadius: '50%' }), background: 'var(--gradient-brand)', color: '#fff', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-glow-brand)' }, d(A('mFloat', 1.4), h(DSIcon, { name: 'download', size: 18 }))));
  }

  /* ---------------- HERO AMBIENT (floating code + drifting particles + mouse parallax) ---------------- */
  function HeroAmbient() {
    const layers = [useRef(null), useRef(null), useRef(null)];
    useEffect(() => {
      if (RM || !matchMedia('(pointer: fine)').matches) return;
      let raf = 0, mx = 0, my = 0;
      const mv = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; if (!raf) raf = requestAnimationFrame(() => { raf = 0; layers.forEach((r, i) => { if (r.current) r.current.style.transform = `translate3d(${mx * (i + 1) * -14}px, ${my * (i + 1) * -10}px, 0)`; }); }); };
      addEventListener('mousemove', mv); return () => removeEventListener('mousemove', mv);
    }, []);
    const code = [['const dev = "RM";', 6, 10, 0], ['<Portfolio />', 72, 6, 1], ['npm run build', 4, 78, 2], ['{ motion: true }', 58, 88, 1], ['git push origin main', 30, 94, 0], ['=> 60fps', 88, 46, 2], ['useEffect(() => {})', 40, 2, 2]];
    const dots = Array.from({ length: 16 }, (_, i) => [(i * 37) % 100, (i * 61) % 100, i % 3]);
    return h('div', { 'aria-hidden': true, style: { position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' } },
      h('div', { ref: layers[0], style: { position: 'absolute', inset: '-20px', transition: 'transform .6s cubic-bezier(.22,1,.36,1)' } },
        h('div', { style: { position: 'absolute', left: '50%', top: '10%', width: 640, height: 640, background: 'radial-gradient(closest-side, rgba(60,44,150,.7) 0%, rgba(34,27,80,.45) 40%, rgba(12,2,27,0) 70%)' } })),
      [1, 2].map(L => h('div', { key: L, ref: layers[L], style: { position: 'absolute', inset: 0, transition: 'transform .5s cubic-bezier(.22,1,.36,1)' } },
        code.filter(c => c[3] % 2 === L - 1).map(([t, x, y], i) => d({ ...ab({ left: x + '%', top: y + '%' }), ...mono(12, 'var(--lav-500)'), ...A('mFloat', 5 + i, { d: -i, run: true }) }, t)),
        dots.filter(p => p[2] % 2 === L - 1).map(([x, y], i) => d({ ...ab({ left: x + '%', top: y + '%', width: 3, height: 3, borderRadius: '50%' }), background: i % 3 ? 'var(--violet-400)' : 'var(--lav-300)', opacity: 0.5, ...A('mDrift', 7 + (i % 5), { d: -i, run: true }) })))));
  }

  /* ---------------- INTRO LOADER: brackets assemble "RM" ---------------- */
  function Loader({ onDone }) {
    const [out, setOut] = useState(false);
    useEffect(() => {
      let skip = RM; try { skip = skip || sessionStorage.getItem('rm-loaded') === '1'; sessionStorage.setItem('rm-loaded', '1'); } catch (e) {}
      if (skip) { setOut(true); onDone && onDone(); return; }
      const t1 = setTimeout(() => setOut(true), 1900), t2 = setTimeout(() => onDone && onDone(), 2350);
      return () => { clearTimeout(t1); clearTimeout(t2); };
    }, []);
    const run = { run: true, once: true, e: 'cubic-bezier(.22,1,.36,1)' };
    return h('div', { role: 'status', 'aria-label': 'Loading portfolio', style: { position: 'fixed', inset: 0, zIndex: 1000, background: 'var(--ink-950)', display: 'grid', placeItems: 'center', ...(out ? A('mFadeOut', 0.45, run) : {}) } },
      d({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 },
        d({ display: 'flex', alignItems: 'baseline', gap: 10, font: '700 56px/1 var(--font-mono)' },
          h('span', { style: { color: 'var(--magenta-500)', ...A('mBrL', 0.7, run) } }, '<'),
          h('span', { style: { font: '800 64px/1 var(--font-display)', letterSpacing: '-0.035em', color: 'var(--lav-50)', ...A('mStamp', 0.6, { ...run, d: 0.55 }) } }, 'RM'),
          h('span', { style: { color: 'var(--magenta-500)', ...A('mBrR', 0.7, run) } }, '/>')),
        d({ width: 160, height: 2, borderRadius: 2, background: 'var(--ink-600)', overflow: 'hidden' }, d({ height: '100%', background: 'var(--violet-500)', transformOrigin: 'left', ...A('mGrowX1', 1.6, { ...run, d: 0.2, e: 'cubic-bezier(.65,0,.35,1)' }) })),
        d({ ...mono(11, 'var(--lav-400)'), ...A('mIn', 0.5, { ...run, d: 0.8 }) }, 'ranjithkumar.dev')));
  }

  /* ---------------- HERO DEVICE: boot sequence + auto-scrolling mini portfolio ---------------- */
  function HeroScreen({ device = 'desktop', onSelect }) {
    const D = window.PORTFOLIO || {}; const slides = D.heroSlides || [];
    const phone = device === 'phone';
    const BOOT = '> initializing ranjithkumar.dev ...\n> loading modules: react, next, node ✓\n> loading portfolio ✓';
    const [phase, setPhase] = useState(RM ? 'run' : 'boot');
    const [typed, setTyped] = useState('');
    const [i, setI] = useState(0); const [paused, setPaused] = useState(false);
    useEffect(() => {
      if (phase !== 'boot') return;
      if (typed.length >= BOOT.length) { const t = setTimeout(() => setPhase('run'), 600); return () => clearTimeout(t); }
      const t = setTimeout(() => setTyped(BOOT.slice(0, typed.length + 1)), typed.length === 0 ? 2300 : 22);
      return () => clearTimeout(t);
    }, [phase, typed]);
    useEffect(() => {
      if (phase !== 'run' || paused || RM) return;
      const t = setTimeout(() => setI((i + 1) % slides.length), 3600); return () => clearTimeout(t);
    }, [phase, paused, i, slides.length]);
    const cur = slides[i] || {};
    const one = (n, dur, dl, extra) => ({ ...A(n, dur, { once: true, run: true, d: dl, e: 'cubic-bezier(.22,1,.36,1)' }), ...extra });
    const fs = phone ? 9 : 10;
    const head = (title, path) => d({ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: phone ? 8 : 10, ...one('mIn', 0.4, 0) },
      h('span', { style: { font: `800 ${phone ? 15 : 18}px/1 var(--font-display)`, letterSpacing: '-0.02em', color: 'var(--lav-50)' } }, title, h('span', { style: { color: 'var(--magenta-500)' } }, '.')), h('span', { style: mono(fs - 1, 'var(--lav-400)') }, path));
    const card = (extra, ...kids) => d({ background: 'var(--surface-2)', border: '1px solid var(--border-subtle)', borderRadius: 6, padding: phone ? 6 : 8, boxSizing: 'border-box', ...extra }, ...kids);
    const SL = {
      skills: () => [head('Skills', '/skills'), d({ display: 'grid', gridTemplateColumns: `repeat(${phone ? 2 : 4},1fr)`, gap: 6 },
        (D.skills || []).slice(0, 8).map((s, k) => card({ ...one('mFlyIn', 0.7, 0.15 + k * 0.08), '--x': ((k % 4) - 1.5) * 40 + 'px', '--y': (k < 4 ? -60 : 60) + 'px' },
          d({ ...mono(fs, 'var(--lav-100)'), overflow: 'hidden', textOverflow: 'ellipsis' }, s.name), d({ height: 3, borderRadius: 2, background: 'var(--ink-600)', marginTop: 5, overflow: 'hidden' }, d({ width: s.level + '%', height: '100%', background: 'var(--gradient-brand)', transformOrigin: 'left', ...one('mGrowX1', 0.9, 0.6 + k * 0.08) })))))],
      projects: () => [head('Projects', '/projects'), d({ display: 'grid', gridTemplateColumns: phone ? '1fr' : 'repeat(3,1fr)', gap: 8 },
        (D.projects || []).slice(0, 3).map((p, k) => card({ padding: 0, overflow: 'hidden', ...one('mSlideIn', 0.6, 0.15 + k * 0.15) },
          d({ height: phone ? 46 : 58, background: k === 1 ? 'var(--indigo-900)' : 'var(--ink-700)', position: 'relative', overflow: 'hidden' }, d({ ...ab({ left: 6, bottom: 6, right: 6 }), display: 'flex', gap: 3 }, [0, 1, 2, 3].map(j => d({ flex: 1, height: 14, borderRadius: 2, background: 'var(--ink-500)', ...A('mFloat', 2, { d: j * 0.2, run: true }) })))),
          d({ padding: 6, ...mono(fs, 'var(--lav-100)') }, p.title))))],
      experience: () => [head('Experience', '/experience'), d({ position: 'relative', paddingLeft: 16 },
        d({ ...ab({ left: 4, top: 4, bottom: 4, width: 2 }), background: 'var(--violet-400)', transformOrigin: 'top', ...one('mGrowY1', 1.2, 0.1) }),
        (D.experience || []).map((e, k) => d({ position: 'relative', marginBottom: 10, ...one('mIn', 0.5, 0.4 + k * 0.4) },
          d({ ...ab({ left: -16, top: 3, width: 10, height: 10, borderRadius: '50%' }), background: 'var(--magenta-500)', boxShadow: '0 0 0 3px var(--ink-900)' }),
          d({ font: `700 ${fs + 2}px/1.3 var(--font-display)`, color: 'var(--lav-50)' }, e.role), d(mono(fs - 1, 'var(--lav-400)'), e.period))))],
      internships: () => [head('Internships', '/internships'), d({ position: 'relative', display: 'grid', gridTemplateColumns: phone ? '1fr' : '1fr 1fr', gap: 10, paddingTop: 10 },
        d({ ...ab({ left: 0, right: 0, top: 0, height: 2 }), background: 'var(--violet-400)', transformOrigin: 'left', ...one('mGrowX1', 1, 0.1) }),
        (D.internships || []).map((e, k) => card(one('mIn', 0.5, 0.5 + k * 0.3), d({ font: `700 ${fs + 1}px/1.3 var(--font-display)`, color: 'var(--lav-50)' }, e.role), d(mono(fs - 1, 'var(--lav-400)'), e.period))))],
      certifications: () => [head('Certifications', '/certs'), d({ display: 'flex', flexWrap: 'wrap', gap: phone ? 8 : 12, justifyContent: 'center', paddingTop: 4 },
        (D.certifications || []).slice(0, phone ? 4 : 6).map((c, k) => d({ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, ...one('mFlipIn', 0.7, 0.15 + k * 0.15) },
          d({ width: phone ? 38 : 46, height: phone ? 38 : 46, borderRadius: '50%', border: '2px solid var(--violet-400)', background: 'rgba(192,77,239,.14)', display: 'grid', placeItems: 'center', ...mono(fs - 1, 'var(--lav-50)') }, c.short),
          d(mono(fs - 2, 'var(--lav-400)'), c.issuer.split(' ')[0]))))],
      education: () => [head('Education', '/education'), d({ display: 'flex', flexDirection: 'column', gap: 6 },
        (D.education || []).map((e, k) => card({ display: 'flex', justifyContent: 'space-between', gap: 8, ...one('mIn', 0.5, 0.2 + k * 0.25) }, d({ ...mono(fs, 'var(--lav-100)'), whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }, e.degree.replace('Computer Science and Engineering', 'CSE')), d(mono(fs - 1, 'var(--lav-400)'), e.period))))],
      hobbies: () => [head('Hobbies', '/hobbies'), d({ display: 'grid', gridTemplateColumns: `repeat(${phone ? 2 : 3},1fr)`, gap: 6 },
        (D.hobbies || []).map((hb, k) => card({ display: 'flex', alignItems: 'center', gap: 6, ...one('mFlyIn', 0.6, 0.1 + k * 0.1), '--x': '0px', '--y': '30px' }, d({ width: 8, height: 8, borderRadius: '50%', background: k % 2 ? 'var(--indigo-500)' : 'var(--magenta-500)', ...A('mFloat', 1.2, { d: k * 0.15, run: true }) }), d(mono(fs, 'var(--lav-100)'), hb.name))))],
      contact: () => [head('Contact', '/contact'), d({ display: 'flex', flexDirection: 'column', gap: 6 },
        ['Name', 'Email', 'Message'].map((l, k) => d({ display: 'flex', flexDirection: 'column', gap: 3 }, d(mono(fs - 2, 'var(--lav-400)'), l), d({ height: k === 2 ? 22 : 12, borderRadius: 3, border: '1px solid var(--border-default)', padding: 3, boxSizing: 'border-box' }, d({ width: ['55%', '75%', '90%'][k], height: 4, borderRadius: 2, background: 'var(--lav-300)', transformOrigin: 'left', ...one('mGrowX1', 0.5, 0.2 + k * 0.4) })))),
        d({ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }, d({ padding: '4px 10px', borderRadius: 4, background: 'var(--gradient-brand)', ...mono(fs - 1, '#fff'), ...one('mIn', 0.4, 1.5) }, 'Send'), d({ ...mono(fs - 1, 'var(--success)'), ...one('mIn', 0.4, 2.1) }, 'Message sent ✓')))],
    };
    const screen = h('div', { style: { position: 'relative', width: '100%', aspectRatio: phone ? '9 / 18.5' : '16 / 10', borderRadius: phone ? 26 : 8, background: 'var(--ink-900)', overflow: 'hidden', display: 'flex', flexDirection: 'column' } },
      phone ? d({ height: 22, display: 'flex', justifyContent: 'center', alignItems: 'center' }, d({ width: 64, height: 14, borderRadius: 10, background: 'var(--ink-950)' })) :
        d({ height: 24, display: 'flex', alignItems: 'center', gap: 5, padding: '0 10px', background: 'var(--ink-800)', borderBottom: '1px solid var(--border-subtle)', flexShrink: 0 },
          ...[0, 1, 2].map(k => d({ width: 7, height: 7, borderRadius: '50%', background: 'var(--ink-500)' })),
          d({ ...mono(9, 'var(--lav-400)'), marginLeft: 10, flex: 1, overflow: 'hidden' }, phase === 'run' ? `ranjithkumar.dev/#${cur.id || ''}` : 'ranjithkumar.dev'),
          paused && phase === 'run' ? d(mono(9, 'var(--magenta-500)'), '❚❚ paused') : null),
      phase === 'boot'
        ? d({ flex: 1, padding: phone ? 14 : 18, ...mono(phone ? 9 : 11, 'var(--lav-200)'), whiteSpace: 'pre-wrap' }, typed, h('span', { style: { display: 'inline-block', width: 7, height: 13, verticalAlign: -2, background: 'var(--magenta-500)', ...A('mBlink', 0.9, { e: 'linear', run: true }) } }))
        : h('button', { key: cur.id, type: 'button', onClick: () => onSelect && onSelect(cur.id), 'aria-label': `Go to the ${cur.label} section`, style: { flex: 1, minHeight: 0, textAlign: 'left', background: 'none', border: 0, padding: phone ? 12 : 16, cursor: 'pointer', overflow: 'hidden', color: 'inherit', font: 'inherit', display: 'block' } },
            ...(SL[cur.id] ? SL[cur.id]() : [])),
      phase === 'run' ? d({ display: 'flex', justifyContent: 'center', gap: phone ? 6 : 2, padding: phone ? '8px 0 12px' : '6px 8px', borderTop: phone ? 0 : '1px solid var(--border-subtle)', background: phone ? 'transparent' : 'var(--ink-800)', flexWrap: 'wrap', flexShrink: 0 },
        slides.map((s, k) => h('button', { key: s.id, type: 'button', 'aria-label': `Show ${s.label} slide`, 'aria-current': k === i ? 'true' : undefined, onClick: (e) => { e.stopPropagation(); setI(k); },
          style: phone ? { width: k === i ? 16 : 6, height: 6, borderRadius: 6, border: 0, padding: 0, cursor: 'pointer', background: k === i ? 'var(--magenta-500)' : 'var(--ink-500)', transition: 'all .3s cubic-bezier(.22,1,.36,1)' }
            : { border: 0, background: k === i ? 'rgba(192,77,239,.16)' : 'transparent', color: k === i ? 'var(--lav-50)' : 'var(--lav-400)', font: '500 9px/1 var(--font-mono)', padding: '4px 6px', borderRadius: 4, cursor: 'pointer', transition: 'all .22s cubic-bezier(.22,1,.36,1)' } }, phone ? null : s.label))) : null);
    const hov = { onMouseEnter: () => setPaused(true), onMouseLeave: () => setPaused(false), onFocus: () => setPaused(true), onBlur: () => setPaused(false) };
    if (phone) return h('div', { ...hov, style: { width: 'min(270px, 74vw)', margin: '0 auto', padding: 8, borderRadius: 34, background: 'var(--ink-700)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-frame)' } }, screen);
    return h('div', { ...hov, style: { width: '100%', maxWidth: 600, margin: '0 auto' } },
      h('div', { style: { padding: 10, borderRadius: 16, background: 'var(--ink-700)', border: '1px solid var(--border-default)', boxShadow: 'var(--shadow-frame)' } }, screen),
      d({ width: '16%', height: 34, margin: '0 auto', background: 'var(--ink-700)', clipPath: 'polygon(18% 0, 82% 0, 100% 100%, 0 100%)' }),
      d({ width: '38%', height: 8, margin: '0 auto', borderRadius: '6px 6px 2px 2px', background: 'var(--ink-600)', boxShadow: 'var(--shadow-md)' }));
  }

  /* ---- newer hobby cards ---- */
  function HobbyPuzzle() {
    const P = [[0, 0, 0], [1, 0, 0.5], [0, 1, 1], [1, 1, 1.5]];
    return h(HStage, null,
      d({ position: 'relative', width: 76, height: 76 },
        P.map(([x, y, dl], i) => d({ ...ab({ left: x * 38, top: y * 38, width: 36, height: 36, borderRadius: 6 }), background: i === 3 ? 'var(--magenta-500)' : i % 2 ? 'var(--indigo-500)' : 'var(--violet-500)', '--x': (x ? 30 : -30) + 'px', '--y': (y ? 24 : -24) + 'px', ...A('mPiece', 4, { d: dl, e: 'cubic-bezier(.22,1,.36,1)' }) })),
        d({ ...ab({ right: -30, top: 26, width: 22, height: 22, borderRadius: '50%' }), background: 'var(--success)', color: 'var(--ink-950)', display: 'grid', placeItems: 'center', font: '800 12px/1 var(--font-body)', ...A('mCheck', 4, { d: 0.4 }) }, '✓')));
  }
  function HobbySystem() {
    const N = [[20, 50, 'UI'], [100, 20, 'API'], [100, 80, 'Queue'], [180, 50, 'DB']];
    const pd = { pathLength: 100, fill: 'none', strokeWidth: 1.5, strokeDasharray: 100, stroke: 'var(--violet-400)' };
    return h(HStage, null,
      d({ position: 'relative', width: 210, height: 100 },
        h('svg', { width: 210, height: 100, style: { position: 'absolute', inset: 0 } },
          ['M38 50 L82 22', 'M38 50 L82 78', 'M118 22 L162 50', 'M118 78 L162 50'].map((p, i) => h('path', { key: i, d: p, ...pd, style: A('mDraw', 4, { d: 0.3 + i * 0.25, e: 'linear' }) }))),
        N.map(([x, y, t], i) => d({ ...ab({ left: x - 18, top: y - 12 }), ...A('mPop', 4, { d: i * 0.3 }) }, chip(t, { fontSize: 9, padding: '3px 6px' })))));
  }
  function HobbyAI() {
    const L = [[0, [25, 50, 75]], [1, [15, 38, 62, 85]], [2, [50]]];
    const xs = [30, 100, 170];
    const nodes = []; L.forEach(([c, ys]) => ys.forEach((y) => nodes.push([xs[c], y, c])));
    const edges = []; L[0][1].forEach((a) => L[1][1].forEach((b) => edges.push([xs[0], a, xs[1], b]))); L[1][1].forEach((a) => edges.push([xs[1], a, xs[2], 50]));
    return h(HStage, null,
      d({ position: 'relative', width: 200, height: 100 },
        h('svg', { width: 200, height: 100, style: { position: 'absolute', inset: 0 } },
          edges.map(([x1, y1, x2, y2], i) => h('line', { key: i, x1, y1, x2, y2, stroke: 'var(--border-strong)', strokeWidth: 1 })),
          nodes.map(([x, y, c], i) => h('circle', { key: 'n' + i, cx: x, cy: y, r: c === 2 ? 8 : 5, fill: c === 2 ? 'var(--magenta-500)' : 'var(--ink-500)', style: { transformBox: 'fill-box', transformOrigin: 'center', ...A('mNode', 2.4, { d: c * 0.5 + i * 0.05 }) } }))),
        d({ ...ab({ right: -8, top: 0 }), ...mono(9, 'var(--lav-300)'), ...A('mLine', 2.4, { d: 1.1 }) }, 'output ✓')));
  }
  function HobbyMovies() {
    const frames = Array.from({ length: 10 }, (_, i) => i);
    return h(Stage, { hgt: 110 },
      d({ ...ab({ left: 0, top: 22, height: 66 }), display: 'flex', gap: 0, ...A('mScrollX', 8, { e: 'linear' }) },
        frames.concat(frames).map((i, k) => d({ width: 70, height: 66, flexShrink: 0, background: 'var(--ink-700)', borderTop: '6px dashed var(--ink-950)', borderBottom: '6px dashed var(--ink-950)', boxSizing: 'border-box', padding: '6px 5px' },
          d({ width: '100%', height: '100%', borderRadius: 3, background: k % 3 === 0 ? 'var(--indigo-900)' : k % 3 === 1 ? 'var(--ink-600)' : 'var(--ink-500)' })))),
      d({ ...ab({ left: 'calc(50% - 20px)', top: 35, width: 40, height: 40, borderRadius: '50%' }), background: 'var(--gradient-brand)', display: 'grid', placeItems: 'center', boxShadow: 'var(--shadow-glow-brand)', ...A('mBump', 2.4) },
        d({ width: 0, height: 0, marginLeft: 4, borderLeft: '12px solid #fff', borderTop: '8px solid transparent', borderBottom: '8px solid transparent' })));
  }
  document.getElementById('motion-kf').textContent += `@keyframes mPiece{0%,8%{transform:translate(var(--x),var(--y)) rotate(-20deg);opacity:0}30%,85%{transform:none;opacity:1}100%{transform:none;opacity:0}}
@keyframes mNode{0%,100%{transform:scale(1);fill-opacity:.6}20%{transform:scale(1.35);fill-opacity:1}}`;

  window.Motion = {
    SkillHtml, SkillCss, SkillJs, SkillTs, SkillReact, SkillNext, SkillTailwind, SkillNode, SkillExpress, SkillRest, SkillMongo, SkillMysql, SkillGit, SkillFigma,
    ProjStreamflix, ProjShop, ProjTune, ProjSky, ProjTask, ProjChat, ProjDevfolio, ProjFin,
    HobbyPhoto, HobbyCricket, HobbyGaming, HobbyMusic, HobbyTravel, HobbyReading, HobbyPuzzle, HobbySystem, HobbyAI, HobbyMovies,
    EduCap, EduBook, CertBadge, Counter, Bar, Typewriter, PulseDot, ScrollCue, Marquee, PaperPlane, ResumeDoc, HeroAmbient, Loader, HeroScreen,
  };
})();
