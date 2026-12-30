// Wires the page to its scenes. Content lives in index.html; this file only adds to it.
import { Stage, hasWebGL } from './core/stage.js';
import { BriefDesk, briefText, home, openingBuild } from './fx/agents.js';
import { Disintegrate } from './fx/disintegrate.js';
import { Painter, Tabletop } from './fx/flip.js';
import { Laptop } from './fx/laptop.js';
import { Momentum } from './fx/momentum.js';
import { Pile } from './fx/pile.js';
import { Tunnel } from './fx/tunnel.js';
import { Wall } from './fx/wall.js';
import THINGS from './gl/things.js';
import { HeroScene, hang, wide } from './sections/hero-scene.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const root = document.documentElement;
const query = new URLSearchParams(location.search);
const coarse = matchMedia('(pointer: coarse)').matches;
const lite = coarse || innerWidth < 760;
/** A small phone on its side is too low for scenes that stay in place while their text goes by. */
const tooLow = () => coarse && innerWidth < 600 && innerHeight < 400 && innerWidth > innerHeight;

const store = {
  get(k, s = localStorage) { try { return s.getItem(k); } catch { return null; } },
  set(k, v, s = localStorage) { try { s.setItem(k, v); } catch { /* private mode */ } },
};

/* Motion: the system setting decides, the switch in the footer overrides it. */
const wantsLess = matchMedia('(prefers-reduced-motion: reduce)');
const motion = {
  still: store.get('motion') ? store.get('motion') === 'off' : wantsLess.matches,
  watchers: [],
  set(still) { this.still = still; root.classList.toggle('still', still); for (const f of this.watchers) f(still); },
};
root.classList.toggle('still', motion.still);

let stage = null;
let building = false;

/** The name stands large on the first screen. The small one in the menu takes over once that is gone. */
const title = () => $('.nav').classList.toggle('is-first', !$('.hero-copy').classList.contains('is-off') && $('.hero-name').getBoundingClientRect().bottom > 34);

/* Navigation ------------------------------------------------------------------ */
function navigation() {
  const nav = $('.nav'), toggle = $('.nav-toggle'), links = $$('#nav-links a[href^="#"]');
  const sections = $$('main > section, .foot');
  const hero = $('.hero');
  let last = scrollY, traveled = 0;

  const open = (yes) => { nav.classList.toggle('is-open', yes); toggle.setAttribute('aria-expanded', String(yes)); toggle.textContent = yes ? 'Close' : 'Menu'; };
  toggle.addEventListener('click', () => open(!nav.classList.contains('is-open')));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) open(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.classList.contains('is-open')) { open(false); toggle.focus(); } });

  const update = () => {
    const y = scrollY, d = y - last;
    last = y;
    traveled = Math.sign(d) === Math.sign(traveled) ? traveled + d : d;
    let middle = sections[0];
    for (const s of sections) if (s.offsetParent && s.getBoundingClientRect().top <= innerHeight * 0.5) middle = s;
    nav.classList.toggle('is-solid', y > hero.offsetHeight - innerHeight - 4);
    title();
    if (y < 60 || traveled < -14) nav.classList.remove('is-away');
    else if (traveled > 14 && !nav.classList.contains('is-open')) nav.classList.add('is-away');
    for (const a of links) {
      if (a.hash === `#${middle.id}`) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    }
  };
  addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(hero);
}

/** Scrolls so that a pinned section sits at progress p. From far away, or if told to, it goes there at once. */
function goTo(track, p, far = false, now = false) {
  const top = track.getBoundingClientRect().top + scrollY + p * (track.offsetHeight - innerHeight);
  scrollTo({ top, behavior: now || motion.still || (far && Math.abs(top - scrollY) > innerHeight * 3) ? 'instant' : 'smooth' });
}

/** Has the page been opened at one of its places? Going back and reloading, the browser returns to where the reader was. */
const arrived = () => !!location.hash && !/^(back_forward|reload)$/.test(performance.getEntriesByType('navigation')[0]?.type);

/* Links to something inside a pinned section have to know how far to scroll: id, and what to do. */
const pinned = new Map();
function inPageLinks() {
  const follow = (hash, now = false) => {
    const go = root.classList.contains('gl') && pinned.get(hash.slice(1));
    if (!go) return false;
    go(now);
    // Reading and tabbing go on from there, as soon as it can be seen.
    const el = document.getElementById(hash.slice(1));
    el.tabIndex = -1;
    let tries = 25;
    const settle = () => { el.focus({ preventScroll: true }); if (document.activeElement !== el && tries--) setTimeout(settle, 80); };
    setTimeout(settle, 60);
    return true;
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const other = location.hash !== a.hash;
    if (other) leave();
    if (!follow(a.hash)) return;             // the browser knows the way, and 'hashchange' follows
    e.preventDefault();
    if (other) { history.pushState(null, '', a.hash); enter(); }
  });

  /* Going back, the browser returns to where the link before had led. The reader wants to be where they had got to,
     so the page keeps the place of every step on the way. */
  const places = new Map();
  let step = 0, place, wide = innerWidth;
  const leave = () => { places.set(step, scrollY); step = 0; };
  const enter = () => {
    step = history.state?.step || Date.now();
    if (!history.state) history.replaceState({ step }, '');
  };
  addEventListener('scroll', () => { if (step) places.set(step, scrollY); }, { passive: true });
  addEventListener('resize', () => { if (innerWidth !== wide) { wide = innerWidth; places.clear(); } });
  addEventListener('popstate', () => { step = 0; place = places.get(history.state?.step); });
  addEventListener('hashchange', () => {
    const typed = !history.state;            // or a link the browser has followed: it jumps first, but does not know how far
    enter();
    if (typed) follow(location.hash, true);
    else if (place !== undefined) scrollTo({ top: place, behavior: 'instant' });
  });
  if (arrived()) requestAnimationFrame(() => follow(location.hash, true));
  enter();
}

/**
 * Turning a phone changes how long every section is. Whoever turns it stays at what they were reading.
 * Returns a function that does something to the whole page and stays there as well.
 */
function keepPlace() {
  const pins = $$('.hero, .research .track, .experience .track');
  const parts = $$('main :is(.hero-copy, .field, .stop, .exp, h2, .project, .also, .framed, .badges li, .more-certs li, .skill-groups > div, .tank, .pile, .wrap > .laptop, .pad, .source-groups, .papers .entries li, .hung li, .roles, .sheet, .contact-text, .calling)');
  const EYE = 0.4;                             // where somebody looks, from the top of the screen
  const free = parts.filter((el) => !el.closest('.hero, .track'));      // what no pinned scene holds
  const stays = (el) => el.matches('.pile, .laptop') && getComputedStyle(el).position === 'sticky';      // beside its list, it says nothing about the place
  let mark = null, wide = root.clientWidth, until = 0, timer = 0, noted = 0, last = 0, gliding = false;
  const note = () => {
    const h = innerHeight, y = h * EYE, pinned = root.classList.contains('gl');
    if (pinned) for (const el of pins) {
      const r = el.getBoundingClientRect(), way = r.height - h;
      if (r.top > y || r.bottom < y) continue;
      // How much of the way has been scrolled; or how much of a screen is still missing before it, or has gone by after it.
      mark = { el, before: Math.max(0, r.top) / h, way: clamp(-r.top / way), after: Math.max(0, h - r.bottom) / h };
      return;
    }
    let near = Infinity;
    for (const el of pinned ? free : parts) {
      const r = el.getBoundingClientRect(), far = Math.max(r.top - y, y - r.bottom, 0);
      if (!r.height || far >= near || stays(el)) continue;
      near = far;
      const share = clamp((y - r.top) / r.height);
      mark = { el, share, gap: y - r.top - share * r.height };
    }
  };
  const back = () => {
    if (!mark || building) return;
    const h = innerHeight, r = mark.el.getBoundingClientRect();
    const by = 'way' in mark ? r.top + mark.way * (r.height - h) + (mark.after - mark.before) * h : r.top + mark.share * r.height + mark.gap - h * EYE;
    if (Math.abs(by) > 1) scrollTo({ top: scrollY + by, behavior: 'instant' });
  };
  addEventListener('scroll', () => {
    const now = performance.now();
    if (now < until || root.clientWidth !== wide) return;  // the browser itself, while the screen turns
    clearTimeout(timer);
    timer = setTimeout(note, 140);
    if (now - noted > 60) { noted = now; note(); }         // the phone may be turned while the page still glides
    last = now;
  }, { passive: true });
  addEventListener('resize', () => {
    const now = performance.now(), w = root.clientWidth, turned = w !== wide;
    if (!turned && now > until) return;                    // only the bars of the browser come and go
    if (now > until) gliding = now - last < 100;           // then it goes on by itself, from the same place
    wide = w;
    if (turned) until = now + 700;
    clearTimeout(timer);
    if (turned || !gliding) back();
    let y = scrollY;
    timer = setTimeout(() => {
      if (until && !gliding) { back(); y = scrollY; }      // some browsers move the page once more when they have finished turning
      timer = setTimeout(() => { if (Math.abs(scrollY - y) > 2) note(); }, 520);
    }, 200);
  });
  for (const n of ['touchstart', 'pointerdown', 'wheel', 'keydown']) addEventListener(n, () => { until = 0; }, { capture: true, passive: true });
  note();
  return (change) => {
    const el = mark && ($('.field.is-on, .stop.is-on, .exp.is-on', mark.el) || mark.el);
    change();
    if (el) scrollTo({ top: scrollY + el.getBoundingClientRect().top - 84, behavior: 'instant' });
    note();
  };
}

/** What has to be made to fit again when the window has got another size. */
const refit = [];
/**
 * A pinned text has the room between the top (or the year) and the switch at the bottom. Where it needs more, because somebody
 * has set larger letters in the browser or the window is very low, it moves a little, and if that is not enough, it gets smaller.
 */
function fitPinned(texts, bar, roof) {
  for (const el of texts) for (const v of ['--up', '--fit']) el.style.removeProperty(v);
  for (const el of texts) {
    const css = getComputedStyle(el), pad = parseFloat(css.paddingTop), low = parseFloat(css.paddingBottom);
    const hangs = css.getPropertyValue('--hangs').trim() === '1';              // it stands on the switch, not around the middle
    const top = roof(hangs), floor = hangs ? el.offsetTop + el.offsetHeight - low : bar.offsetTop - 5, tall = () => el.offsetHeight - pad - low;
    const row = $('.figures', el), wide = () => row && row.scrollWidth > row.clientWidth + 1;      // numbers do not break
    for (let k = 0.96; (tall() > floor - top || wide()) && k > 0.55; k -= 0.04) el.style.setProperty('--fit', k.toFixed(2));
    if (hangs) continue;
    const half = tall() / 2, up = Math.max(top + half, Math.min(floor - half, el.offsetTop)) - el.offsetTop;
    if (Math.abs(up) > 0.5) el.style.setProperty('--up', `${up.toFixed(1)}px`);
  }
}

/** Over how many pixels a pinned scene sinks into the ground: none as long as it fills the screen, more the further it has left. */
const sink = (h, left) => Math.min(h * 0.55, left * 2.4);

/* The bench: liquid reveal, and the five fields --------------------------------------- */
/** Where the text of the first screen ends. On a tall screen the bench begins below it. */
const foot = () => { const c = $('.hero-copy'); return c.offsetTop + c.offsetHeight; };

/** The box round what is really written, which is narrower than the elements. */
function written(...els) {
  let l = 1e9, t = 1e9, r = 0, b = 0;
  const range = document.createRange();
  for (const el of els) {
    range.selectNodeContents(el);
    for (const q of range.getClientRects()) if (q.width) { l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
  }
  return r ? { left: l, top: t, width: r - l, height: b - t } : null;
}

/** Returns a function that puts the scene in place once it exists. */
function wireHero() {
  let hero = null, liquid = null;
  const el = $('.hero'), box = $('.hero-stage'), copy = $('.hero-copy'), names = $$('#hero-title a'), panels = $$('.field'), bar = $('.field-nav'), tabs = $$('button', bar), nav = $('.nav');
  const ptr = { x: 0, y: 0, px: 0, py: 0, on: false, idle: 9 };
  const N = panels.length, WAVE = 0.56;       // of the way from one field to the next, how much belongs to the wave
  const LEAD = 0.08, SPAN = N + 0.22;         // the first and the last picture rest a little longer
  let at = 0, was = 0, quiet = 0, halt = null, lens = 0, turn = 0, held = -1, seen = -1, shown = -2, spot = null, text = null, menu = 1;

  addEventListener('pointermove', (e) => {
    if (!ptr.on || ptr.idle > 0.25) { ptr.px = e.clientX; ptr.py = e.clientY; }
    ptr.x = e.clientX;
    ptr.y = e.clientY;
    ptr.on = true;
    ptr.idle = 0;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { ptr.on = false; });
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, (e) => { if (e.pointerType === 'touch') ptr.on = false; }, { passive: true });

  // Pointing at a field in the headline shows what belongs to it. Following the link goes there.
  names.forEach((a, i) => {
    for (const n of ['pointerenter', 'focus']) a.addEventListener(n, () => { held = i; turn = 0; });
    for (const n of ['pointerleave', 'blur']) a.addEventListener(n, () => { held = -1; turn = i * 3.2 + 3.2; });
  });
  const reach = (i) => (i + WAVE + (1 - WAVE) * 0.4 + LEAD) / SPAN;
  panels.forEach((f, i) => pinned.set(f.id, (now) => goTo(el, reach(i), true, now)));
  tabs.forEach((b, i) => b.addEventListener('click', () => goTo(el, reach(i))));

  const show = (i) => {
    if (i === shown) return;
    shown = i;
    copy.classList.toggle('is-off', i !== 0);
    title();
    panels.forEach((f, k) => f.classList.toggle('is-on', k + 1 === i));
    if (i > 0) tabs.forEach((b, k) => b.setAttribute('aria-current', String(k + 1 === i)));
    text = null;
  };
  /** Keeps the liquid off the text, wherever that is just now. */
  const measure = () => {
    const f = panels[shown - 1], top = box.getBoundingClientRect().top;
    if (!text) { const r = f ? written(...f.children) : shown === 0 ? written(...copy.children) : null; text = r && { ...r, top: r.top - top }; }
    // Names in the picture stay away from the row of buttons too, and from the shade behind the text on a tall screen.
    const shade = f && !wide(stage.w, stage.h) && f.getBoundingClientRect();
    // The menu slides away on the way down, and its room at the top goes with it, to just above the screen.
    hero.keep(text && { ...text, top: text.top + top }, 62 * menu - 0.06 * stage.h * (1 - menu), [bar.classList.contains('is-on') && bar.getBoundingClientRect(), shade && { left: 0, width: shade.width, top: shade.top + 34, height: shade.height - 34 }]);
  };
  const fit = () => { if (!hero) return; hero.fit(foot()); text = null; measure(); };
  stage.onResize = fit;
  document.fonts.ready.then(fit);
  // On a tall screen a fifth of it stays with the picture.
  refit.push(() => { fitPinned(panels, bar, (hangs) => (hangs ? box.clientHeight * 0.2 : 8)); text = null; });

  const update = (s, dt) => {
    const { p } = s;
    if (building) {
      copy.style.opacity = copy.style.transform = '';
      at = was = 0;
      show(0);
      if (hero) {
        hero.stop = hero.wave = 0;
        if (menu < 1) { menu = 1; measure(); }                              // replayed from the end of the page
      }
      return;
    }
    // Which picture is up. A wave that is left standing half way runs on to the nearer shore.
    // Whether it is left standing is seen by how far the page has been scrolled, which the picture follows a little later.
    const far = (v) => clamp(v * SPAN - LEAD, 0, N), raw = far(s.raw), i = Math.min(Math.floor(raw), N - 1), f = raw - i;
    quiet = Math.abs(raw - was) > 1e-4 ? 0 : quiet + dt;
    was = raw;
    if (halt && (i !== halt.i || f <= 0 || f >= WAVE || (halt.to > halt.from ? raw < halt.from - 0.04 : raw > halt.from + 0.04))) halt = null;
    if (halt) halt.from = halt.to > halt.from ? Math.max(halt.from, raw) : Math.min(halt.from, raw);
    else if (f > 0 && f < WAVE && quiet > (motion.still ? 0 : 0.2)) halt = { i, from: raw, to: i + (f < WAVE / 2 ? 0 : WAVE) };
    const want = halt ? halt.to : far(p);
    at += (want - at) * (1 - Math.exp(-dt * (halt ? 5.2 : 18)));
    if (Math.abs(want - at) < 0.002) at = want;
    const k = Math.min(Math.floor(at + 1e-6), N - 1), q = clamp((at - k) / WAVE), stop = q >= 0.999 ? k + 1 : k, wave = q >= 0.999 ? 0 : q;

    const out = smooth(0.04, 0.24, at / WAVE);
    copy.style.opacity = String(1 - out);
    copy.style.transform = out ? `translateY(${(-24 * out).toFixed(1)}px)` : '';
    // While somebody scrolls, a text waits until most of the wave has passed. A wave that runs on by itself brings its text along.
    show(wave > (halt ? 0.58 : 0.8) ? stop + 1 : wave < (halt ? 0.4 : stop ? 0.12 : 0.24) ? stop : -1);
    bar.classList.toggle('is-on', at > WAVE * 0.5 && el.getBoundingClientRect().bottom > innerHeight * 0.86);
    if (!hero) return;
    hero.stop = stop;
    hero.wave = wave;
    hero.still = motion.still;
    const there = nav.matches('.is-away:not(:focus-within)') ? 0 : 1;
    menu += (there - menu) * (1 - Math.exp(-dt * (there ? 26 : 11)));     // quickly there, so that no word of it is ever without its shade
    measure();

    // The pointer drags the liquid.
    ptr.idle += dt;
    const W = stage.w, H = stage.h, resting = wave === 0;
    if (ptr.on && ptr.idle < 0.1 && (ptr.x !== ptr.px || ptr.y !== ptr.py)) {
      const inv = 1 / Math.max(dt, 1 / 120);
      const vx = clamp(((ptr.x - ptr.px) / H) * inv, -4, 4), vy = clamp(((ptr.py - ptr.y) / H) * inv, -4, 4);
      liquid.drag(ptr.px / W, 1 - ptr.py / H, ptr.x / W, 1 - ptr.y / H, vx, vy, dt, 1, lite ? 0.115 : 0.105);
      ptr.px = ptr.x;
      ptr.py = ptr.y;
    }
    // Left alone, a lens goes round the things by itself, field by field.
    const auto = resting && (held >= 0 ? stop === 0 : ptr.idle > 2.2 && !motion.still);
    lens += ((auto ? 1 : 0) - lens) * (1 - Math.exp(-dt * (held >= 0 ? 5 : 2.4)));
    if (auto) turn += dt;
    const field = held >= 0 ? held : Math.floor(turn / 3.2) % N;
    if (lens > 0.02 && resting) {
      const [x, y] = hero.spot(stop, Math.floor(turn / (stop ? 2.7 : 1.5)), field), t = hero.time, w = H / W;
      const jump = !spot || spot.stop !== stop || lens < 0.1;
      if (jump) spot = { stop, x, y };
      const ease = 1 - Math.exp(-dt * 3.4), ox = spot.x, oy = spot.y;
      spot.x += (x + Math.sin(t * 0.55) * 0.02 * w - ox) * ease;
      spot.y += (y + Math.sin(t * 0.83 + 1) * 0.014 - oy) * ease;
      const radius = lite ? 0.105 : 0.125;
      liquid.drag(ox, oy, spot.x, spot.y, (spot.x - ox) / w / Math.max(dt, 0.008) * 0.6, ((spot.y - oy) / Math.max(dt, 0.008)) * 0.6, dt, lens, radius, 0.13);
      // Three slow stirrers on the rim keep its edge alive.
      for (let n = 0; n < 3; n++) {
        const a = t * (0.5 + n * 0.13) + n * 2.1, v = Math.sin(t * 1.3 + n * 2) * 0.16;
        const rx = spot.x + Math.cos(a) * radius * 0.95 * w, ry = spot.y + Math.sin(a) * radius * 0.95;
        liquid.drag(rx, ry, rx, ry, Math.cos(a) * 0.1 - Math.sin(a) * v, Math.sin(a) * 0.1 + Math.cos(a) * v, dt, 0, 0.09);
      }
    }
    // The headline marks the field that is being looked at.
    const look = stop || wave ? -1 : held >= 0 ? held : lens > 0.35 && auto ? field : ptr.on && ptr.idle < 1.6 ? hero.fieldAt(ptr.x, ptr.y - box.getBoundingClientRect().top) : -1;
    if (look !== seen) { seen = look; names.forEach((a, n) => a.classList.toggle('is-seen', n === seen)); }
  };

  const section = stage.add({ el, track: el, update, soft: (h, left) => [0, sink(h, left)] });
  section.show = 1;                          // it takes the place of the photograph, which fades on top of it
  return (scene) => {
    hero = scene;
    liquid = hero.liquid;
    stage.attach(section, hero);
    fit();
  };
}

/** Hangs the photograph in the page exactly where the scene will draw it later. */
function photograph() {
  const box = $('.hero-photo'), img = $('img', box);
  const place = () => {
    const [x, y, w, h] = hang(box.clientWidth, $('#gl').clientHeight || box.clientHeight, 0, foot());
    img.style.cssText = `left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${h.toFixed(1)}px;max-width:none`;
  };
  place();
  document.fonts.ready.then(place);
  addEventListener('resize', place);
}

/** Plays the build. `scene` is a promise; `attach` puts it on screen the first time. */
async function opening(scene, attach = () => {}) {
  if (building) return;
  building = true;
  scrollTo(0, 0);
  store.set('built', '1', sessionStorage);
  await openingBuild({ layer: $('#crew'), scene, onScene: attach });
  building = false;
}

/* Research: disintegration -------------------------------------------------------- */
function wireResearch() {
  let dis = null, aim = [0, 0];
  const track = $('.research .track'), stops = $$('.stop'), nav = $$('.stop-nav button'), room = $('.research-stage');
  /** Each picture gets whatever room its text leaves: beside it on wide screens, above it on tall ones. */
  const lid = () => (innerHeight < 560 ? 24 : 64);         // the room of the menu, which a very low screen does not have
  refit.push(() => fitPinned(stops, $('.stop-nav'), (hangs) => (hangs ? lid() + 100 : 8)));
  const place = () => {
    const w = stage.w, h = innerHeight;
    stops.forEach((t, i) => {
      const r = t.getBoundingClientRect();
      if (r.width > w * 0.62) dis.stand(i, 16, lid(), w - 16, t.offsetTop - 12);
      else if (h < 480) dis.stand(i, r.right + 16, 50, w - 16, h - 46);         // a phone on its side
      else dis.stand(i, r.right + 40, 72, w - Math.max(24, w * 0.045), h - 72, h * 0.62);
    });
  };
  const at = (p) => (p < 0.14 ? 0 : p < 0.45 ? (p - 0.14) / 0.31 : p < 0.56 ? 1 : p < 0.87 ? 1 + (p - 0.56) / 0.31 : 2);
  let shown = -1;
  const show = (i) => {
    if (i === shown) return;
    shown = i;
    stops.forEach((s, k) => s.classList.toggle('is-on', k === i));
    nav.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  };
  const reach = [0.02, 0.505, 0.97];
  nav.forEach((b, i) => b.addEventListener('click', () => goTo(track, reach[i])));
  stops.forEach((q, i) => pinned.set(q.id, (now) => goTo(track, reach[i], true, now)));
  motion.watchers.push((still) => { if (dis) dis.still = still; });
  const feel = (e) => {
    if (!dis) return;
    Object.assign(dis.pointer, { x: e.clientX, y: e.clientY, idle: 0 });
    if (e.pointerType === 'mouse') aim = [(e.clientX / stage.w - 0.5) * 2, (e.clientY / innerHeight - 0.5) * 2];
  };
  for (const n of ['pointermove', 'pointerdown']) room.addEventListener(n, feel, { passive: true });
  room.addEventListener('pointerleave', () => { aim = [0, 0]; if (dis) dis.pointer.idle = 9; });
  const update = (s, dt) => {
    const x = at(s.p);
    show(Math.round(x));
    if (!dis) return;
    dis.pos = motion.still ? Math.round(x) : x;
    // The first picture gathers from dust as the section comes in, and the last one leaves the same way.
    const r = s.el.getBoundingClientRect();
    dis.away = motion.still ? 0 : Math.max(1 - smooth(0.1, 0.72, 1 - r.top / innerHeight), smooth(0.04, 0.6, 1 - r.bottom / innerHeight));
    room.classList.toggle('is-leaving', r.bottom < innerHeight * 0.94);
    place();
    dis.scroll = room.getBoundingClientRect().top;
    const k = 1 - Math.exp(-dt * 4);
    dis.turn.x += (aim[0] - dis.turn.x) * k;
    dis.turn.y += (aim[1] - dis.turn.y) * k;
  };
  show(0);
  const section = stage.add({ el: $('.research'), track, update, soft: (h, left) => [h * 0.3, sink(h, left)] });
  return (scene) => { dis = scene; dis.still = motion.still; stage.attach(section, scene); };
}

/* Experience: the data hall ------------------------------------------------------------ */
/** The year as a counter: what all the years share stands still, and the rest turns like a drum. */
function counter(el, first, last) {
  const all = Array.from({ length: first - last + 1 }, (_, i) => String(first - i));
  let k = 0;
  while (k < 3 && all.every((y) => y[k] === all[0][k])) k++;
  el.textContent = all[0].slice(0, k);
  const drum = document.createElement('span');
  drum.className = 'drum';
  const faces = all.map((y) => { const f = document.createElement('i'); f.textContent = y.slice(k); drum.append(f); return f; });
  el.append(drum);
  return (year) => faces.forEach((f, i) => {
    const t = i - (first - year), far = Math.abs(t);           // years from the front of the drum
    f.style.visibility = far < 0.95 ? 'visible' : 'hidden';
    if (far >= 0.95) return;
    f.style.transform = `translateZ(-.86em) rotateX(${(-t * 64).toFixed(2)}deg) translateZ(.86em)`;
    f.style.opacity = (1 - smooth(0.22, 0.95, far)).toFixed(3);
  });
}

/** One step of a critically damped spring: where it is and how fast it moves after dt. */
const spring = (x, v, goal, w, dt) => { const d = x - goal, t = (v + w * d) * dt, e = Math.exp(-w * dt); return [goal + (d + t) * e, (v - w * t) * e]; };

function wireExperience() {
  let tunnel = null;
  const track = $('.experience .track'), room = $('.exp-stage'), cards = $$('.exp'), nav = $$('.year-nav button'), year = $('.exp-year');
  const years = cards.map((c) => +c.dataset.year), n = cards.length;
  const turn = counter(year, years[0], years[n - 1]);

  // The way through the section, in screens: a stretch to read each job, and between two jobs one for the years that pass.
  // The first and the last job can be read on the way in and out as well.
  const reads = years.map((_, i) => (i && i < n - 1 ? 0.62 : 0.42)), gaps = years.slice(1).map((y, i) => 0.18 + 0.23 * (years[i] - y));
  const sum = [...reads, ...gaps].reduce((a, b) => a + b), span = [];
  reads.reduce((from, r, i) => { span.push([from / sum, (from + r) / sum]); return from + r + (gaps[i] || 0); }, 0);
  /** A place in the section as a number: 1 is the second job, 1.5 half way from there to the third. */
  const where = (p) => {
    for (let i = 0; i < n - 1; i++) if (p < span[i + 1][0]) return i + clamp((p - span[i][1]) / (span[i + 1][0] - span[i][1]));
    return n - 1;
  };
  /** The year at such a place. Every year stands still for a moment before the next one comes. */
  const yearAt = (x) => {
    const i = Math.min(Math.floor(x), n - 2), q = (years[i] - years[i + 1]) * clamp((x - i - 0.1) / 0.8), k = Math.floor(q);
    return years[i] - k - smooth(0.14, 0.86, q - k);
  };

  let beside = false;
  // The hall ends in the middle, or to the right of the text where there is room. The year stands there, and the texts come from there.
  const fit = () => {
    const mid = +getComputedStyle(room).getPropertyValue('--at');
    beside = mid > 0.5;
    for (const c of cards) c.style.transformOrigin = `${Math.round(room.clientWidth * mid - c.offsetLeft)}px 50%`;
    if (tunnel) tunnel.aim = mid * 2 - 1;
    fitPinned(cards, $('.year-nav'), () => {
      const css = getComputedStyle(year);
      return beside || css.display === 'none' ? 8 : year.offsetTop + year.offsetHeight / 2 + parseFloat(css.fontSize) * 0.36 + 10;     // where its digits end
    });
  };
  refit.push(fit);

  let at = 0, v = 0, rush = 0, drawn = '', shown = -1;
  const show = () => {
    const hush = 1 - smooth(2, 3.2, rush), state = `${at} ${hush}`;       // whoever rushes past a job does not see its text flash up
    if (state === drawn) return;
    drawn = state;
    turn(yearAt(at));
    cards.forEach((c, k) => {
      const t = at - k, far = Math.abs(t), seen = hush * (1 - smooth(0.03, 0.25, far));          // t is above 0 once the reader has passed it
      c.classList.toggle('is-seen', seen > 0);
      if (!seen) return;
      c.style.setProperty('--seen', seen.toFixed(3));
      c.style.setProperty('--size', (t > 0 ? 1 / (1 - t * 1.5) : 1 / (1 + far * 3)).toFixed(4));
    });
    const i = Math.round(at);
    if (i === shown) return;
    shown = i;
    cards.forEach((c, k) => c.classList.toggle('is-on', k === i));
    nav.forEach((b, k) => b.setAttribute('aria-current', String(k === i)));
  };
  const reach = (i) => (i === 0 ? 0.02 : i === n - 1 ? 0.97 : (span[i][0] + span[i][1]) / 2);
  nav.forEach((b, i) => b.addEventListener('click', () => goTo(track, reach(i))));
  cards.forEach((c, i) => pinned.set(c.id, (now) => goTo(track, reach(i), true, now)));
  addEventListener('pointermove', (e) => { tunnel?.look.set(e.clientX / innerWidth - 0.5, 0.5 - e.clientY / innerHeight); }, { passive: true });

  let seen = false, raw = 0, was = 0, idle = 1, way = 1, then = 0;
  const update = (s, dt) => {
    const now = performance.now(), here = where(s.raw), moved = s.raw - raw;
    raw = s.raw;
    if (moved) { way = Math.sign(moved); idle = 0; } else idle += dt;
    rush += (Math.abs(here - was) / dt - rush) * (1 - Math.exp(-dt * 5));               // jobs a second
    was = here;
    if (motion.still || now - then > 300) { at = Math.round(here); v = rush = 0; } else {     // only just come into view, or no motion wanted
      // The years follow the scroll. Whoever stops between two jobs is taken on to the nearer one, and if they then
      // scroll on the same way, it waits there until they have caught up.
      const rest = idle > 0.22, goal = rest ? clamp(Math.round(here + way * 0.3), 0, n - 1) : way * (at - here) > 0 ? at : here;
      [at, v] = spring(at, v, goal, rest ? 6 : 15, dt);
      if (Math.abs(goal - at) < 4e-4 && Math.abs(v) < 0.01) { at = goal; v = 0; }
    }
    then = now;
    show();
    const left = 1 - s.el.getBoundingClientRect().bottom / innerHeight, top = room.getBoundingClientRect().top;
    room.classList.toggle('is-leaving', left > 0.06);
    year.style.translate = beside && top > 0 ? `0 ${-Math.min(top, innerHeight * 0.4)}px` : '';       // it stays with the hall while the text comes in
    if (!tunnel) return;
    if (!seen) { seen = true; if (!motion.still) tunnel.warp = 1; }
    const i = Math.min(Math.floor(at), n - 2);
    tunnel.pass(v * (years[i] - years[i + 1]));
    // Leaving: everything rushes up into the light.
    tunnel.boost = motion.still ? 0 : smooth(0, 0.62, left);
  };
  show();
  fit();
  const section = stage.add({ el: $('.experience'), track, update, soft: (h, left) => [h * 0.55, sink(h, left)] });
  return (scene) => { tunnel = scene; fit(); stage.attach(section, scene); };
}

/* Open source: the laptop and its pad ------------------------------------------------- */
/** The laptop shows the entry whose key is down. The keys go down by themselves, one after the other, until somebody takes over. */
function wireLaptop() {
  const box = $('.source'), pad = $('.pad', box), keys = $$('.key', pad), rows = $$('.entries li', box), groups = $$('.source-group', box);
  const works = rows.map((li) => $$('.fixes a', li));                         // the links to the single fixes of a large work, in the order of its list on the laptop
  const link = Object.assign(document.createElement('a'), { tabIndex: -1, target: '_blank', rel: 'noopener', draggable: false });       // the screen opens what it shows, like its entry
  const up = (i) => {
    keys.forEach((k, n) => k.classList.toggle('is-down', n === i));
    rows.forEach((li, n) => li.classList.toggle('is-top', n === i));
    for (const g of groups) g.classList.toggle('is-top', g.contains(rows[i]));
  };
  // The fix whose code is on the laptop is marked in the text, and its key has a light for each one that is merged.
  const lights = keys.map((k, i) => {
    const row = $('.lights', k), n = works[i].length;
    if (n) row.innerHTML = `<svg viewBox="0 0 ${n * 3.3 - 1.3} 2">${works[i].map((a, q) => `<circle cx="${q * 3.3 + 1}" cy="1" r="1"/>`).join('')}</svg>`;
    return $$('.lights circle', k);
  });
  const target = (i, k) => (works[i][k] ?? $('a', rows[i])).href;
  const step = (i, open, merged) => {
    link.href = target(i, open);
    works[i].forEach((a, n) => a.classList.toggle('is-up', n === open));
    lights.forEach((row, k) => row.forEach((l, n) => l.classList.toggle('is-lit', k !== i || merged[n])));
  };
  const laptop = new Laptop($('.laptop', box), { still: motion.still, onShow: up, onStep: step });
  $('.laptop-screen', box).append(link);
  keys.forEach((k, i) => k.style.setProperty('--i', i));                      // when the light gets to it as it runs over the pad
  up(0);
  step(0, -1, works[0].map(() => true));
  motion.watchers.push((still) => { laptop.still = still; });

  const free = () => laptop.hold(rows.findIndex((li) => $('a:focus-visible', li)));          // what the keyboard is on stays
  // Who crosses the pad on the way to the text does not want every key on the way: a key counts once the pointer stops on it, or stays on it.
  // The same goes for the links to the single fixes.
  let hand = '', over = null, since = 0, soon = 0;
  const want = (at) => { const i = keys.indexOf(at), n = rows.findIndex((li) => li.contains(at)); if (i < 0) laptop.hold(n, false, works[n].indexOf(at)); else laptop.hold(i); };
  document.addEventListener('pointermove', (e) => {
    const at = `${e.clientX} ${e.clientY}`, moved = at !== hand;              // what comes to lie under a resting pointer while the page is scrolled is not being pointed at
    hand = at;
    if (!moved || e.pointerType !== 'mouse' || !box.contains(e.target)) return;
    const it = e.target.closest('.key, .fixes a');
    if (it !== over) { over = it; since = e.timeStamp; }
    clearTimeout(soon);
    if (it && e.timeStamp - since > 220) return want(it);
    if (e.target.closest('.pad, .source-groups, .laptop-screen')) laptop.hold(laptop.on); else free();
    if (it) soon = setTimeout(() => want(it), 70);
  }, { passive: true });
  box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { over = null; clearTimeout(soon); free(); } });
  // On the screen, each name in the list of a large work opens its own pull request.
  const names = $$('.fix', box);
  const point = (e) => {
    const at = e && document.elementsFromPoint(e.clientX, e.clientY).map((el) => el.closest('.fix')).find((el) => el);
    link.href = target(laptop.on, at ? [...at.parentNode.children].indexOf(at) : laptop.open);
    names.forEach((f) => f.classList.toggle('is-near', f === at && e.pointerType === 'mouse'));
  };
  link.addEventListener('pointermove', point);
  link.addEventListener('pointerdown', point);
  link.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') point(); });
  pad.addEventListener('mousedown', (e) => e.preventDefault());                // a key takes neither the focus nor a selection
  pad.addEventListener('click', (e) => { const i = keys.indexOf(e.target.closest('.key')); clearTimeout(soon); if (i >= 0) laptop.hold(i, true); });
  rows.forEach((li, i) => { li.addEventListener('focusin', (e) => laptop.hold(i, false, works[i].indexOf(e.target))); li.addEventListener('focusout', () => laptop.hold(-1)); });
  // A link to a single fix leads to the same place as one to its entry.
  const measure = () => works.forEach((links, i) => links.forEach((a) => a.style.setProperty('--below', `${a.offsetTop - rows[i].offsetTop}px`)));
  measure();
  new ResizeObserver(measure).observe($('.source-groups', box));
  // A link to one of the entries presses its key, and one to a single fix opens it.
  const asked = () => { const at = document.getElementById(location.hash.slice(1)), i = rows.findIndex((li) => li.contains(at)); if (i >= 0) laptop.hold(i, true, works[i].indexOf(at)); };
  addEventListener('hashchange', asked);
  asked();
}

/* Skills: momentum -------------------------------------------------------------------- */
function readCells() {
  // Take turns between the groups, so a small tray still holds a fair mix.
  const groups = $$('.skill-groups > div').map((g) => $$('li', g).map((li) => ({ name: li.textContent.trim(), skin: g.dataset.skin, ink: g.dataset.ink, li })));
  const formats = ['18650', '21700', '18650', '26650', '18650', '21700'];
  const out = [];
  for (let i = 0; i < 13; i++) for (const g of groups) if (g[i]) out.push({ ...g[i], format: formats[out.length % formats.length] });
  return out;
}

function wireSkills(mom, cells) {
  const tank = $('.tank');
  const buttons = new Map();
  for (const c of cells) {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = c.name;
    c.li.replaceChildren(b);
    b.addEventListener('click', () => { mom.start(); mom.kick(c.name); });
    b.addEventListener('pointerenter', () => { mom.hover = mom.cells.find((q) => q.name === c.name); });
    b.addEventListener('pointerleave', () => { mom.hover = null; });
    buttons.set(c.name, b);
  }
  $('.shake').addEventListener('click', () => { mom.start(); mom.shake(); });

  let press = null;
  tank.addEventListener('pointerdown', (e) => { if (!e.button) { press = { x: e.clientX, y: e.clientY, id: e.pointerId, held: false }; } });
  tank.addEventListener('pointermove', (e) => {
    if (press && e.pointerId === press.id) {
      if (!press.held && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 7) {
        press.held = true;
        if (mom.grab(press.x, press.y)) { tank.setPointerCapture(e.pointerId); tank.classList.add('is-holding'); }
      }
      if (press.held) mom.drag(e.clientX, e.clientY);
    } else if (e.pointerType === 'mouse') {
      mom.hover = mom.pick(e.clientX, e.clientY)?.cell || null;
    }
  });
  const end = (e) => {
    if (!press || e.pointerId !== press.id) return;
    if (press.held) mom.release(); else if (e.type === 'pointerup') mom.click(e.clientX, e.clientY);
    press = null;
    tank.classList.remove('is-holding');
  };
  tank.addEventListener('pointerup', end);
  tank.addEventListener('pointercancel', end);
  tank.addEventListener('pointerleave', () => { if (!press) mom.hover = null; });

  const update = () => {
    if (!mom.started && tank.getBoundingClientRect().top < innerHeight * 0.72) mom.start();
  };
  // The window goes down to the sill, and the sill into the ground.
  const box = $('.skills'), below = () => box.offsetHeight - tank.offsetTop - tank.offsetHeight;
  stage.attach(stage.add({ el: box, update, soft: (h) => [h * 0.5, below()] }), mom);
}

/* Papers ----------------------------------------------------------------------------------- */
function wirePile(pile) {
  const box = $('.papers'), el = pile.el, rows = $$('[data-page]', box), hrefs = rows.map((li) => $('a', li).href), link = document.createElement('a');
  Object.assign(link, { tabIndex: -1, target: '_blank', rel: 'noopener', draggable: false });      // the page on top opens the paper, like its entry
  el.append(link);
  let beside = false, held = -1, read = -1, idle = 0, size = null, on = -1, marked = -1;
  const fit = () => { beside = getComputedStyle(el).getPropertyValue('--beside').trim() === '1'; pile.both = !beside; };
  fit();
  addEventListener('resize', fit);
  const ask = (i) => { pile.want = i; idle = 0; };
  // An entry that comes to lie under a resting pointer while the page is scrolled is not being pointed at.
  let hand = '';
  $('.entries', box).addEventListener('pointermove', (e) => {
    const place = `${e.clientX} ${e.clientY}`, i = rows.indexOf(e.target.closest('[data-page]'));
    if (e.pointerType === 'mouse' && hand && place !== hand && i >= 0 && i !== held) ask(held = i);
    hand = place;
  });
  $('.entries', box).addEventListener('pointerleave', () => { held = -1; });
  addEventListener('scroll', () => { held = -1; }, { passive: true });
  rows.forEach((li, i) => li.addEventListener('focusin', () => ask(i)));
  el.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') pile.point(e.clientX, e.clientY); });
  el.addEventListener('pointerleave', () => pile.point());
  el.addEventListener('click', (e) => { const i = pile.pick(e.clientX, e.clientY); if (e.target === el && i >= 0) ask(i); });

  const update = (s, dt) => {
    // Beside the list, the pile keeps to the entry that is being read. Above it, it leafs through the papers by itself.
    if (beside) {
      let i = 0;
      rows.forEach((li, k) => { if (li.getBoundingClientRect().top < innerHeight * 0.37) i = k; });
      if (i !== read) { read = i; if (held < 0 && !$('.entries a:focus-visible', box)) ask(i); }
    }
    const there = beside || el.getBoundingClientRect().bottom > innerHeight * 0.1, mark = there ? pile.want : -1;
    if (!beside && there && !motion.still && pile.dealt && held < 0 && (idle += dt) > 4.4) ask((pile.want + 1) % rows.length);
    if (pile.want !== on || mark !== marked) { on = pile.want; marked = mark; link.href = hrefs[on]; rows.forEach((li, k) => li.classList.toggle('is-top', k === mark)); }
    if (pile.size !== size) { size = pile.size; for (const k of ['left', 'top', 'width', 'height']) link.style[k] = `${size[k].toFixed(1)}px`; }
  };
  stage.attach(stage.add({ el: box, update, soft: (h) => [h * 0.2, h * 0.16] }), pile);
}

/* Leadership, and away from the desk ------------------------------------------------------- */
/** The places on the wall, and what is on each badge: "Treasurer, Student Activities Board" is a role and a group. */
function readWall() {
  const text = (e) => e.textContent.replace(/\s+/g, ' ').trim();
  return $$('.hang').map((el) => {
    const li = el.closest('li'), box = { el, kind: el.dataset.hang, ink: el.dataset.ink };
    if (box.kind === 'badge') {
      const [role, ...group] = text($('b', li)).split(', ');
      box.text = { role, group: group.join(', '), years: (text($('.when', li)).match(/\d{4}/g) || []).join(' to '), name: text($('.nav-name')) };
    }
    return box;
  });
}

function wireWall(wall) {
  const more = $('.more');
  let press = null;
  more.addEventListener('pointerdown', (e) => {
    if (!e.button && e.target.matches('.hang')) press = { x: e.clientX, y: e.clientY, id: e.pointerId, el: e.target, held: false };
  });
  more.addEventListener('pointermove', (e) => {
    if (press && e.pointerId === press.id) {
      if (!press.held && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) {
        press.held = true;
        if (wall.grab(press.x, press.y)) { press.el.setPointerCapture(e.pointerId); more.classList.add('is-holding'); }
      }
      if (press.held) wall.drag(e.clientX, e.clientY);
    } else if (e.pointerType === 'mouse') wall.brush(e.clientX, e.clientY, e.timeStamp);
  });
  const end = (e) => {
    if (!press || e.pointerId !== press.id) return;
    if (press.held) wall.release(); else if (e.type === 'pointerup') wall.knock(e.clientX, e.clientY);
    press = null;
    more.classList.remove('is-holding');
  };
  more.addEventListener('pointerup', end);
  more.addEventListener('pointercancel', end);
  more.addEventListener('pointerleave', () => { wall.last = null; });
  for (const words of $$('.hung li > div')) words.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') wall.nudge($('.hang', words.parentElement)); });
  stage.attach(stage.add({ el: more, soft: (h) => [h * 0.2, h * 0.16] }), wall);
}

/* The brief ------------------------------------------------------------------------------ */
function wireBrief() {
  const sheet = $('.sheet'), status = $('.brief [role="status"]'), tools = $('.brief-tools'), roles = $$('.roles button');
  const desk = new BriefDesk({ layer: $('#crew'), sheet, status, tools, reduced: () => motion.still });
  let started = false;
  const choose = (role, scroll) => {
    started = true;
    roles.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.role === role)));
    if (scroll && sheet.getBoundingClientRect().top > innerHeight * 0.6) sheet.scrollIntoView({ block: 'start', behavior: motion.still ? 'auto' : 'smooth' });
    setTimeout(() => desk.build(role), scroll && innerWidth < 900 && !motion.still ? 620 : 0);
  };
  roles.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.addEventListener('click', () => choose(b.dataset.role, innerWidth < 900)); });
  const asked = query.get('for');
  const first = roles.some((b) => b.dataset.role === asked) ? asked : 'perception';
  // The sheet has its full height from the start. The agents come as soon as it reaches the middle of the screen, from below or from above.
  desk.lay(first);
  new IntersectionObserver((l, io) => {
    if (l.some((i) => i.isIntersecting)) { io.disconnect(); if (!started) choose(first, false); }
  }, { rootMargin: '-20% 0px -35%' }).observe(sheet);

  tools.addEventListener('click', async (e) => {
    const act = e.target.closest('button')?.dataset.act;
    if (act === 'print') {
      document.body.classList.add('print-brief');
      // On paper or in a PDF the sources need their full address.
      $$('.src', sheet).forEach((a) => { a.dataset.was = a.getAttribute('href'); a.href = new URL(a.dataset.was, home()).href; });
      print();
    }
    if (act === 'copy') say(e.target, await copyText(briefText(sheet)) ? 'Copied' : 'Copying is blocked here');
  });
  addEventListener('afterprint', () => {
    document.body.classList.remove('print-brief');
    $$('.src[data-was]', sheet).forEach((a) => a.setAttribute('href', a.dataset.was));
  });
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall through */ }
  const t = document.createElement('textarea');
  t.value = text;
  t.style.cssText = 'position:fixed;opacity:0';
  document.body.append(t);
  t.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { /* not allowed */ }
  t.remove();
  return ok;
}

function say(button, text) {
  button.dataset.was ||= button.textContent;
  button.textContent = text;
  clearTimeout(button.timer);
  button.timer = setTimeout(() => { button.textContent = button.dataset.was; }, 1800);
}

/* Footer --------------------------------------------------------------------------------- */
function footer(hero) {              // a promise; nothing without WebGL
  const m = $('.motion');
  const label = () => { m.textContent = motion.still ? 'Resume motion' : 'Pause motion'; m.setAttribute('aria-pressed', String(motion.still)); };
  m.addEventListener('click', () => { motion.set(!motion.still); store.set('motion', motion.still ? 'off' : 'on'); label(); });
  label();
  $('.replay')?.addEventListener('click', () => { scrollTo({ top: 0, behavior: 'instant' }); if (motion.still) { motion.set(false); label(); } setTimeout(() => opening(hero), 120); });
}

/* Start ------------------------------------------------------------------------------------ */
const breathe = () => new Promise((r) => setTimeout(r, 24));
const loadFonts = () => Promise.race([
  Promise.all(['400 40px "Schibsted Grotesk"', '700 40px "Schibsted Grotesk"'].map((f) => document.fonts.load(f))),
  new Promise((r) => setTimeout(r, 2500)),
]);

/**
 * Builds the scenes one after another, nearest to the visitor first. Everything heavy is
 * sliced, and shaders compile off the main thread, so the page stays usable meanwhile.
 */
async function load(attach, intro) {
  const opts = { lite };
  let driving = null;
  const heroScene = async () => {
    // The scene uses the very picture that is on the page already.
    const hero = new HeroScene(stage.gl, { lite, small: /-s\.webp/.test($('.hero-photo img').currentSrc) });
    hero.foot = foot();
    hero.setSize(stage.w, stage.h, stage.ratio);
    await hero.warm();
    return hero;
  };
  const jobs = [
    ['.hero', async () => { driving = heroScene(); attach.hero(await driving); }],
    ['.research', async () => {
      const dis = new Disintegrate(stage.gl, opts);
      await breathe();
      await dis.prepare(breathe);
      await dis.warm();
      attach.research(dis);
    }],
    ['.experience', async () => {
      const tunnel = await new Tunnel(stage.gl, opts).prepare();
      await tunnel.warm();
      attach.experience(tunnel);
    }],
    ['.papers', async () => {
      const pile = await new Pile(stage.gl, $('.pile'), $$('[data-page]').map((li) => li.dataset.page), { reduced: motion.still }).prepare();
      motion.watchers.push((still) => { pile.reduced = still; });
      await pile.warm();
      wirePile(pile);
    }],
    ['.projects', wireThings],
    ['.skills', async () => {
      const cells = readCells();
      await document.fonts.load('800 90px "Schibsted Grotesk"').catch(() => {});
      const mom = await new Momentum(stage.gl, cells, $('.tank'), { lite, reduced: motion.still }).prepare();
      motion.watchers.push((still) => { mom.reduced = still; });
      await mom.warm();
      wireSkills(mom, cells);
    }],
    ['.more', async () => {
      const wall = await new Wall(stage.gl, readWall(), { reduced: motion.still }).prepare();
      motion.watchers.push((still) => { wall.reduced = still; if (still) wall.settle(); });
      await wall.warm();
      wireWall(wall);
    }],
  ];
  if (intro) {
    jobs.shift();
    let first = null;
    const put = (hero) => { if (!first) attach.hero(first = hero); };
    const scene = driving = heroScene();
    try {
      await opening(scene, put);
      put(await scene);                      // skipped before it was ready
    } catch (e) { console.error(e); plain(); return; }
  }
  const away = (sel) => { const r = $(sel).getBoundingClientRect(); return r.top > innerHeight ? r.top : r.bottom < 0 ? -r.bottom * 2 : 0; };
  while (jobs.length && !root.classList.contains('no-gl')) {
    jobs.sort((a, b) => away(a[0]) - away(b[0]));
    await breathe();
    const [where, make] = jobs.shift();
    try { await make(); } catch (e) {
      // One scene that cannot be drawn leaves its section as plain text. Without the first one, all of them do.
      console.error(e);
      if (where === '.hero') { plain(); return; }
      if (where === '.projects') for (const t of $$('.is-live')) t.classList.replace('is-live', 'is-plain');
      if (where === '.more' || where === '.papers') $(where).classList.add('is-plain');
    }
  }
  root.dataset.ready = 'all';
  stage.settled = true;
  (await driving).drive().catch(console.error);
}

/* Projects, and the business card in the contact section */
async function wireThings() {
  const pr = Math.min(devicePixelRatio || 1, 2), painter = await new Painter().prepare();
  const bench = new Tabletop($('.table'), THINGS, painter, { reduced: motion.still, pixelRatio: pr });
  const desk = new Tabletop($('.contact .wrap'), THINGS, painter, { reduced: motion.still, pixelRatio: pr, light: 'evening' });
  const tables = [bench, desk];
  motion.watchers.push((still) => tables.forEach((t) => { t.reduced = still; }));
  if (query.has('debug')) window.tables = tables;
  stage.ticks.push((dt) => tables.forEach((t) => t.update(dt)));
  addEventListener('scroll', () => tables.forEach((t) => t.scrolled(coarse)), { passive: true });
  addEventListener('resize', () => tables.forEach((t) => t.resize()));
  tables.forEach((t) => t.scrolled(coarse));      // the page may have been opened right here
}

/** Without WebGL, or if the graphics card takes the canvas away: back to the plain document. */
function plain() {
  const here = $$('main > section').find((s) => s.getBoundingClientRect().bottom > innerHeight * 0.5), read = scrollY > 40;
  root.classList.add('no-gl');
  root.classList.remove('gl', 'will-build', 'is-building');
  for (const c of ['has-scene', 'is-live', 'is-lit', 'is-flipped', 'is-off', 'is-seen']) $$(`.${c}`).forEach((e) => e.classList.remove(c));
  for (const e of $$('.hero-copy, .turn-body, .turn-front, .turn-back, .turn-label')) e.removeAttribute('style');
  for (const e of $$('.turn-edge, .turn-body canvas')) e.remove();
  dispatchEvent(new Event('resize'));
  for (const e of $$('.project[tabindex]')) { e.removeAttribute('tabindex'); e.removeAttribute('aria-label'); }
  $('.replay')?.remove();
  if (read) here?.scrollIntoView();        // the page has just become a lot shorter
}

/** Resolves once something is on the screen. Waking the graphics card can take half a second, and holds that up. */
const painted = () => new Promise((done) => {
  requestAnimationFrame(() => setTimeout(done, 250));
  try { new PerformanceObserver(done).observe({ type: 'paint', buffered: true }); } catch { /* the timeout is enough */ }
});

async function start() {
  clearTimeout(window.introTimer);
  navigation();
  for (const a of $$('a[target]')) a.setAttribute('aria-describedby', 'new-tab');
  photograph();
  try { wireLaptop(); } catch (e) { console.error(e); $('.source').classList.remove('has-pad'); $('.laptop').classList.add('is-awake'); $('.pad').hidden = true; }      // then the entries are a list
  wireBrief();
  $('.copy-mail')?.addEventListener('click', async (e) => { const b = e.currentTarget; say(b, await copyText('manognya.l2003@gmail.com') ? 'Copied' : 'Please copy it by hand'); });

  await painted();
  if (query.get('gl') === '0' || tooLow() || !hasWebGL(query.get('gl') === '1')) {
    plain();
    footer();
    keepPlace();
    return;
  }
  root.classList.add('gl');
  // Laid out from the start the way it will be once things can turn.
  for (const t of $$('.table, .contact .wrap')) t.classList.add('is-live');
  if (arrived()) document.getElementById(location.hash.slice(1))?.scrollIntoView();
  // The script in the page's head decided whether this visit starts with the build.
  const intro = root.classList.contains('will-build') && scrollY < 40;
  if (!intro) root.classList.remove('will-build');

  await loadFonts();
  stage = new Stage($('#gl'), { lite });
  stage.resize();
  let hold = (change) => change();
  stage.onLost = () => hold(plain);
  const turned = () => {
    if (building) setTimeout(turned, 400);
    else if (stage.running && tooLow()) { stage.running = false; hold(plain); }
  };
  addEventListener('resize', turned);
  motion.watchers.push((still) => { stage.paused = still; });
  stage.paused = motion.still;
  let put;
  const hero = new Promise((r) => { put = r; });
  const heroIn = wireHero();
  const attach = { hero: (scene) => { heroIn(scene); put(scene); }, research: wireResearch(), experience: wireExperience() };
  const fitAll = () => { if (root.classList.contains('gl')) for (const f of refit) f(); };
  fitAll();
  addEventListener('resize', fitAll);
  document.fonts.ready.then(fitAll);
  hold = keepPlace();
  inPageLinks();
  footer(hero);
  stage.start();
  if (query.has('debug')) window.stage = stage;
  await load(attach, intro);
}

start();
