// رقم الواتساب بالصيغة الدولية من غير + (مثال: 201xxxxxxxxx)
const WHATSAPP = '201150386690';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

const wa = $('#wa');
if (WHATSAPP) {
  wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('عايز تجربة مجانية لنظام الموارد البشرية')}`;
} else {
  wa.setAttribute('aria-disabled', 'true');
  wa.textContent = 'رقم الواتساب لسه ماتحطش';
}

$('#bars').innerHTML = [88, 91, 86, 93, 90, 72, 89, 92, 94, 87, 91, 76, 93, 91]
  .map((v) => `<i style="--v:${v}%"></i>`).join('');

const app = $('.app');
const view = $('.view');
const APP_W = 1120;
const APP_H = 702;

// Camera: the app transform that brings `el` to the middle of the frame, never showing past the app's edges.
function pose(el) {
  const W = view.clientWidth;
  const H = view.clientHeight;
  let x = 0, y = 0;
  for (let n = el; n !== app; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  const w = el.offsetWidth, h = el.offsetHeight;
  const cover = Math.max(W / APP_W, H / APP_H);
  const scale = Math.max(cover, Math.min((W * 0.94) / w, (H * 0.92) / h, 1.9));
  const clamp = (v, min) => Math.min(0, Math.max(min, v));
  return {
    x: clamp(W / 2 - (x + w / 2) * scale, W - APP_W * scale),
    y: clamp(H / 2 - (y + h / 2) * scale, H - APP_H * scale),
    scale,
  };
}

if (!document.documentElement.classList.contains('anim') || !window.gsap || !window.ScrollTrigger) {
  document.documentElement.classList.remove('anim');
  const fit = () => { app.style.transform = `scale(${view.clientWidth / APP_W})`; };
  fit();
  addEventListener('resize', fit);
} else {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  // the hook plays by itself; everything after it follows the scroll
  gsap.timeline({ defaults: { ease: 'power3.out' } })
    .fromTo('.hook .w', { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.13 }, 0.15)
    .fromTo('.hook p', { opacity: 0 }, { opacity: 1, duration: 0.8 }, 1.1)
    .fromTo('.frame', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 0.1)
    .fromTo('.hint', { opacity: 0 }, { opacity: 1, duration: 0.6 }, 1.4);

  gsap.matchMedia().add({ wide: '(min-width: 900px)', narrow: '(max-width: 899px)' }, (ctx) => buildStory(ctx.conditions.wide));
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}

function buildStory(wide) {
  const frame = $('.frame');
  const stage = $('.stage');
  const caps = $$('.cap');
  const originals = new Map();
  const syncs = []; // animated text, redrawn on every update and after a refresh (which rewinds silently)
  // rewriting unchanged text would force a layout on every scroll frame
  const write = (el, text) => { if (el.textContent !== text) el.textContent = text; };
  const sync = () => syncs.forEach((draw) => draw());
  const vw = () => stage.clientWidth;
  const vh = () => stage.clientHeight;
  const centerX = () => vw() / 2 - (frame.offsetLeft + frame.offsetWidth / 2);
  const bigScale = () => (wide ? Math.min((vw() * 0.88) / frame.offsetWidth, (vh() - 110) / frame.offsetHeight) : 1);
  const bigY = () => (wide ? 64 + (vh() - 64 - frame.offsetHeight * bigScale()) / 2 - frame.offsetTop : 0);

  const tl = gsap.timeline({ onUpdate: sync, defaults: { ease: 'power2.inOut', duration: 0.7 } });

  const cam = (sel, at) => {
    const el = $(sel);
    tl.to(app, { x: () => pose(el).x, y: () => pose(el).y, scale: () => pose(el).scale }, at);
  };
  const capIn = (i, at) => tl.fromTo(caps[i], { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, at);
  const capOut = (i, at) => tl.to(caps[i], { autoAlpha: 0, y: -30, duration: 0.3, ease: 'power2.in' }, at);
  let page = 'dash';
  const go = (next, at) => {
    const item = $(`[data-nav=${next}]`);
    tl.to(`#p-${page}`, { autoAlpha: 0, duration: 0.25 }, at)
      .to(`#p-${next}`, { autoAlpha: 1, duration: 0.25 }, at + 0.1)
      .to('.pill', { y: () => item.offsetTop, duration: 0.4 }, at);
    page = next;
  };
  const show = (sel, at, vars = {}) =>
    tl.fromTo(sel, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: 0.25, ease: 'power2.out', ...vars }, at);
  const type = (sel, at, duration) => {
    const el = $(sel);
    const text = el.textContent;
    originals.set(el, text);
    const p = { n: 0 };
    el.textContent = '';
    tl.to(p, { n: text.length, duration, ease: 'none' }, at);
    syncs.push(() => write(el, text.slice(0, Math.round(p.n))));
  };
  const count = (el, steps) => {
    originals.set(el, el.textContent);
    const p = { v: 0 };
    el.textContent = '0';
    steps.forEach(([v, at, duration]) => tl.to(p, { v, duration, ease: 'none' }, at));
    syncs.push(() => write(el, Math.round(p.v).toLocaleString('en-US')));
  };

  // 0. small tilted page under the hook, growing to fill the screen
  gsap.set(app, pose(wide ? app : $('#f-kpi')));
  tl.fromTo(frame,
    { x: centerX, y: () => vh() * 0.7 - frame.offsetTop, scale: 0.55, rotationX: 32 },
    { x: centerX, y: bigY, scale: bigScale, rotationX: 0, duration: 1.2 }, 0)
    .to('.hook', { autoAlpha: 0, y: () => -vh() * 0.25, duration: 0.6, ease: 'power1.in' }, 0)
    .fromTo('.hexes', { rotation: 0, scale: 0.8 }, { rotation: 60, scale: 1.5, duration: 15, ease: 'none' }, 0)
    .fromTo('.bars i', { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.03 }, 0.5);
  $$('[data-n]').forEach((el) => count(el, [[+el.dataset.n, 0.4, 0.8]]));

  // 1. whole dashboard, steps aside for the first caption
  tl.to(frame, { x: 0, y: 0, scale: 1 }, 1.5);
  capIn(0, 1.9); capOut(0, 2.9);

  // 2. today's numbers
  cam('#f-kpi', 2.9);
  capIn(1, 3.2); capOut(1, 4.4);

  // 3. attendance: a punch lands
  go('att', 4.4); cam('#f-att', 4.4);
  capIn(2, 4.7);
  tl.fromTo('#p-att .rest', { y: -50 }, { y: 0, duration: 0.35 }, 5.1);
  show('.tr.live', 5.2);
  show('.tr.live .pop', 5.5, { stagger: 0.15 });
  capOut(2, 6.4);

  // 4. case proof: photo, AI draft, save
  go('case', 6.4); cam('#f-photo', 6.4);
  capIn(3, 6.7);
  tl.fromTo('.mark', { autoAlpha: 0, scale: 1.4, transformOrigin: '50% 50%' }, { autoAlpha: 1, scale: 1, duration: 0.3 }, 7);
  cam('#f-draft', 7.5);
  type('#t-case', 8, 0.9);
  show('.sev', 8.9);
  show('.saved', 9.15);
  capOut(3, 9.7);

  // 5. assistant over the dashboard
  go('dash', 9.7); cam('#f-bot', 9.7);
  tl.fromTo('.bot', { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0, duration: 0.4 }, 9.9);
  capIn(4, 10);
  show('.msg.me:not(.two-q)', 10.2);
  show('#t-bot', 10.4); type('#t-bot', 10.5, 0.8);
  show('.two-q', 11.4);
  show('#t-bot2', 11.55); type('#t-bot2', 11.6, 0.5);
  capOut(4, 12.5);
  tl.to('.bot', { autoAlpha: 0, y: 40, duration: 0.3 }, 12.5);

  // 6. payslip adds up line by line
  go('pay', 12.6); cam('#f-slip', 12.6);
  capIn(5, 12.9);
  $$('.sr').forEach((row, i) => show(row, 13.1 + i * 0.25));
  count($('#net'), [9000, 9800, 10440, 10320, 10120].map((v, i) => [v, 13.1 + i * 0.25, 0.2]));
  capOut(5, 15);

  // 7. approval, then the trail it leaves
  go('audit', 15); cam('#f-audit', 15);
  capIn(6, 15.3);
  tl.to('.req .abtn', { autoAlpha: 0, scale: 0.85, duration: 0.2 }, 15.8);
  show('.approved', 15.9);
  $$('.log .tr').reverse().forEach((row, i) => show(row, 15.6 + i * 0.2));
  capOut(6, 17);

  // 8. pull back out
  go('dash', 17);
  cam(wide ? '.app' : '#f-kpi', 17);
  tl.to(frame, { x: centerX, y: () => (wide ? 90 : 100) - frame.offsetTop, scale: () => (wide ? Math.min(1, (vh() * 0.66) / frame.offsetHeight) : 0.9) }, 17);
  capIn(7, 17.4);
  tl.to({}, { duration: 0.5 });

  tl.to('.hint', { autoAlpha: 0, duration: 0.3 }, '-=0.6');

  const story = $('.story');
  story.style.height = `${100 + tl.duration() * 62}svh`;
  ScrollTrigger.create({ trigger: story, start: 'top top', end: 'bottom bottom', scrub: wide ? 0.6 : 1.2, animation: tl, invalidateOnRefresh: true, onRefresh: sync });

  return () => {
    story.style.height = '';
    originals.forEach((text, el) => { el.textContent = text; });
  };
}
