// EFFECT 6: AGENTIC BUILD
//
// Labeled agents with their own cursors build things in front of the visitor. They are
// used twice: they lay out the bench when the page opens, and in "A brief for your role"
// they read this page and set a one-page brief from it.
//
// Nothing here talks to a model. Each agent is a short script, and everything it places
// is real page content that was already in the document.

const ARROW = '<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M3 2.6v18.2l4.9-4.6 3.3 7.4 3.7-1.7-3.3-7.2h6.9z" fill="currentColor" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

/** A run of agents that can be hurried to its end at any moment. */
export class Crew {
  constructor(layer) {
    this.layer = layer;
    this.rush = false;
    this.items = new Set();
    this.waiting = new Set();
  }

  agent(name, color, ink) {
    const a = new Agent(this, name, color, ink);
    this.items.add(a.el);
    return a;
  }

  wait(ms) {
    if (this.rush) return Promise.resolve();
    return new Promise((done) => {
      const end = () => { clearTimeout(id); this.waiting.delete(end); done(); };
      const id = setTimeout(end, ms);
      this.waiting.add(end);
    });
  }

  /** Runs f(0..1) every frame for ms. */
  tween(ms, f, curve = ease) {
    return new Promise((done) => {
      const t0 = performance.now();
      const step = () => {
        const t = this.rush ? 1 : Math.min(1, (performance.now() - t0) / ms);
        f(curve(t), t);
        if (t < 1) requestAnimationFrame(step); else done();
      };
      step();
    });
  }

  /** Finish now: every wait and movement resolves at its end state. */
  finish() {
    this.rush = true;
    for (const end of [...this.waiting]) end();
  }

  clear() {
    for (const el of this.items) { el.classList.add('is-gone'); setTimeout(() => el.remove(), 320); }
    this.items.clear();
  }
}

class Agent {
  constructor(crew, name, color, ink = '#fff') {
    this.crew = crew;
    this.x = innerWidth / 2;
    this.y = innerHeight + 60;
    this.el = document.createElement('div');
    this.el.className = 'agent';
    this.el.style.setProperty('--c', color);
    this.el.style.setProperty('--t', ink);
    this.el.innerHTML = `${ARROW}<span></span>`;
    this.tag = this.el.lastChild;
    this.tag.textContent = name;
    this.color = color;
    this.ink = ink;
    crew.layer.append(this.el);
    this.wide = this.tag.offsetWidth;
    this.put(this.x, this.y);
  }

  put(x, y) { this.x = x; this.y = y; this.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`; return this; }

  /** Hangs the name where there is room for it, for a pointer at x, y: below it to the right, or on the other side near an edge. */
  aim(x, y) {
    if (x < 0 || x > innerWidth || y < 0 || y > innerHeight) return;         // on its way off
    const left = x + 25 + this.wide > innerWidth, up = y + 52 > innerHeight;
    const dx = left ? -this.wide - (up ? 23 : 17) : 0, dy = up ? Math.min(-22, innerHeight - 52 - y) : left ? 15 : 0;
    this.tag.style.transform = `translate(${dx}px, ${dy}px)`;
  }

  /** For a pointer that hops from word to word: its name stays below it (above it at the lower edge of the screen) and gives way to the right edge. */
  ride(x, y) {
    const dx = Math.min(0, innerWidth - 27 - this.wide - x), dy = y + 58 > innerHeight ? -50 : Math.min(8, -dx * 0.3);
    this.tag.style.transition = 'none';
    this.tag.style.transform = `translate(${dx}px, ${dy}px)`;
    this.put(x, y);
  }

  /** Moves the way a hand does: along a slight arc, fast in the middle, with `during` called on the way. */
  go(x, y, ms, during) {
    const x0 = this.x, y0 = this.y, dx = x - x0, dy = y - y0, l = Math.hypot(dx, dy) || 1;
    const time = ms ?? Math.min(720, 170 + l * 0.62);
    const bow = Math.min(46, l * 0.10) * (dx * dy > 0 ? 1 : -1);
    this.aim(x, y);
    return this.crew.tween(time, (t) => {
      const b = Math.sin(Math.PI * t) * bow;
      this.put(x0 + dx * t - (dy / l) * b, y0 + dy * t + (dx / l) * b);
      during?.(t);
    });
  }

  async press() {
    this.el.classList.add('is-down');
    await this.crew.wait(90);
    this.el.classList.remove('is-down');
  }

  /** Drags out a box around a rectangle { x, y, w, h } and says its size: mm, if given, else in pixels. bare: without the size. */
  async drag(r, { ms = 620, during, keep = false, mm, bare = false } = {}) {
    await this.go(r.x, r.y);
    this.el.classList.add('is-down');
    const box = document.createElement('div'), size = document.createElement('output');
    box.className = 'agent-box';
    box.classList.toggle('is-low', r.y + r.h + 36 > innerHeight);            // no room for its size underneath
    box.style.setProperty('--c', this.color);
    box.style.setProperty('--t', this.ink);
    box.append(size);
    this.crew.layer.append(box);
    this.crew.items.add(box);
    if (mm && innerWidth < 600) bare = true;                                 // five agents on a phone: their names are enough
    const says = (w, h) => (mm ? `${Math.round((w / r.w) * mm[0])} × ${Math.round((h / r.h) * mm[1])} mm` : `${Math.round(w)} × ${Math.round(h)}`);
    const half = (17 + says(r.w, r.h).length * 7.2) / 2;                      // about half as wide as the size will be
    await this.go(r.x + r.w, r.y + r.h, ms, (t) => {
      const w = Math.max(0, this.x - r.x), h = Math.max(0, this.y - r.y), mid = r.x + w / 2;
      const over = Math.max(0, half + 6 - mid), out = Math.max(0, mid + half + 6 - innerWidth);
      box.style.cssText += `;left:${r.x}px;top:${r.y}px;width:${w}px;height:${h}px;--dx:${over - out}px`;
      size.textContent = says(w, h);
      size.hidden = bare || w / 2 + 15 < half + over || h < 12;      // it would run into the name of the agent
      during?.(t);
    });
    this.el.classList.remove('is-down');
    const drop = () => { this.crew.items.delete(box); box.classList.add('is-gone'); setTimeout(() => box.remove(), 220); };
    if (keep) return drop;
    this.crew.wait(200).then(drop);
    return drop;
  }

  leave(side = 1) {
    return this.go(side > 0 ? innerWidth + 80 : -160, this.y - 60 + Math.random() * 120, 520).then(() => this.el.remove());
  }
}

/** Wraps each word so it can be set one at a time without moving the others. */
export function words(el) {
  if (el.dataset.split) return [...el.querySelectorAll('.w')];
  el.dataset.split = '1';
  const out = [];
  const walk = (node) => {
    for (const n of [...node.childNodes]) {
      if (n.nodeType === 3) {
        const f = document.createDocumentFragment();
        for (const part of n.textContent.split(/(\s+)/)) {
          if (!part) continue;
          if (/^\s+$/.test(part)) { f.append(part); continue; }
          const s = document.createElement('span');
          s.className = 'w';
          s.textContent = part;
          out.push(s);
          f.append(s);
        }
        n.replaceWith(f);
      } else if (n.nodeType === 1) walk(n);
    }
  };
  walk(el);
  return out;
}

const rectOf = (el, pad = 0) => {
  const r = el.getBoundingClientRect();
  return { x: r.left - pad, y: r.top - pad, w: r.width + pad * 2, h: r.height + pad * 2 };
};

/** Sets words one by one with the agent's cursor following the end of the line. */
async function typeOut(crew, agent, el, perWord) {
  const list = words(el);
  for (const w of list) {
    if (!crew.rush) {
      const r = w.getBoundingClientRect(), at = [r.right + 5, r.bottom - 6];
      agent.aim(...at);
      agent.put(...at);
    }
    w.classList.add('is-set');
    await crew.wait(perWord);
  }
}

// Who lays out what: the things of each field, one frame at a time.
const CAST = [
  ['Vehicles', '#1157de', '#fff', [['radar', 'camera', 'us1', 'us2'], ['plate', 'caliper']]],
  ['Energy', '#f68515', '#171006', [['gpu'], ['c18650', 'c26650', 'c21700', 'coin0', 'coin1', 'coin2'], ['pole']]],
  ['Health care', '#d91a15', '#fff', [['panel'], ['steth']]],
  ['Finance', '#0a7a55', '#fff', [['form', 'paper', 'pen']]],
  ['Security', '#6a49e6', '#fff', [['tablet']]],
];

/**
 * The opening. The page starts as a blank sheet. Copy sets the headline straight away; meanwhile
 * the scene compiles. Then five agents, one for each field, lay out the things that belong to it.
 * Last comes Light, who switches on the light panel, and the photograph floods in from there.
 *
 * scene:   a promise of the HeroScene
 * onScene: called once the scene has been set to blank paper and may go on screen
 */
export async function openingBuild({ layer, scene, onScene }) {
  const root = document.documentElement;
  const copy = document.querySelector('.hero-copy');
  const [name, line, who] = ['.hero-name', '.hero-line', '.hero-who'].map((s) => copy.querySelector(s)), names = [...line.querySelectorAll('a')];
  const crew = new Crew(layer);
  const parts = () => copy.querySelectorAll('.w, li');
  [name, line, who].forEach(words);
  for (const w of parts()) w.classList.remove('is-set');
  root.classList.add('is-building');
  root.classList.remove('will-build');

  const skip = document.createElement('button');
  skip.type = 'button';
  skip.className = 'skip-build';
  skip.textContent = 'Skip';
  document.body.append(skip);
  let hurried;
  const early = new Promise((r) => { hurried = r; });
  const hurry = (e) => {
    if (e?.type === 'keydown' && !['Escape', 'Enter', ' ', 'Tab', 'ArrowDown', 'PageDown'].includes(e.key)) return;
    crew.finish();
    hurried(null);
  };
  skip.addEventListener('click', hurry);
  const events = ['keydown', 'wheel', 'touchmove'];
  for (const n of events) addEventListener(n, hurry, { passive: true });
  // The agents belong to this place. Whoever follows a link in the headline leaves them behind.
  const left = () => { if (scrollY > 40) hurry(); };
  addEventListener('scroll', left, { passive: true });

  const W = innerWidth, H = innerHeight, tall = W / H <= 1.1;
  const type = crew.agent('Copy', '#101426').put(-90, H * (tall ? 0.3 : 0.6));
  // Everyone walks on from the nearest edge and waits by the bench for the canvas.
  const cast = CAST.map(([name, c, t, jobs], i) => {
    const a = crew.agent(name, c, t), k = i / (CAST.length - 1);
    a.put(tall ? W * (0.1 + 0.8 * k) : W + 40, tall ? H + 60 : H * (0.12 + 0.72 * k));
    return { a, jobs, i, place: tall ? [W * (0.08 + 0.5 * ((i * 2) % 5) / 4), H * (0.52 + 0.34 * k)] : [W * (0.58 + 0.26 * ((i * 2) % 5) / 4), H * (0.16 + 0.66 * k)] };
  });
  let hero = null, liquid = null, hold = 0;

  try {
    // Copy needs nothing but the document, so the headline is there within a second.
    const written = (async () => {
      const drop = await type.drag(rectOf(copy, 8), { ms: 380, keep: true });
      await typeOut(crew, type, name, 120);
      await typeOut(crew, type, line, 46);
      await typeOut(crew, type, who, 15);
      for (const li of copy.querySelectorAll('li')) {
        const r = li.getBoundingClientRect();
        await type.go(r.right - 6, r.bottom - 8, 90);
        li.classList.add('is-set');
      }
      drop();
      type.leave(-1);
    })();
    cast.forEach((m) => crew.wait(120 + m.i * 90).then(() => m.a.go(...m.place, 640)));

    hero = await Promise.race([scene, early]);
    if (!hero) return;
    liquid = hero.liquid;
    hero.blank = true;
    hero.guard = 0;
    liquid.dyeKeep = 1;
    liquid.drain = 0;
    liquid.fill(1);
    hold = setInterval(() => { liquid.active = 3; }, 500);
    onScene(hero);
    await crew.wait(220);

    // Each frames its things, and they are drawn as it does.
    await Promise.all(cast.map(async ({ a, jobs, i }) => {
      await crew.wait(i * 70);
      names[i]?.classList.add('is-seen');
      for (const job of jobs) {
        const b = hero.boxOf(...job), x = Math.max(8, b.x), y = Math.max(8, b.y), box = { x, y, w: Math.min(W - 8, b.x + b.w) - x, h: Math.min(H - 8, b.y + b.h) - y };
        if (box.w < 24 || box.h < 24) { hero.show(job, 1); continue; }        // not on this screen
        await a.drag(box, { ms: 360 + Math.min(200, box.w * 0.6), mm: b.mm, during: (t) => hero.show(job, t) });
      }
      names[i]?.classList.remove('is-seen');
      crew.wait(140).then(() => a.leave(tall && i < 2 ? -1 : 1));
    }));
    // With the last box out of the way, every thing gets its name.
    await Promise.all([written, crew.wait(380)]);
    hero.labels.quiet = false;
    await crew.wait(160);

    // Light walks up to the light panel and switches it on. The photograph comes in from there.
    const light = crew.agent('Light', '#ffc21a', '#101426').put(W + 50, H * 0.42), panel = hero.boxOf('panel');
    const lx = Math.min(W - 40, panel.x + panel.w * 0.86), ly = panel.y + panel.h * 0.9;
    await light.go(lx, ly, 440);
    await light.press();
    hero.blank = false;
    const cx = lx / W, cy = 1 - ly / H;
    liquid.level = 0.001;                      // the photograph is needed again from here
    liquid.dyeKeep = 0.9;
    // Each word turns light as the dark reaches it. How long that takes was measured on this opening at several sizes.
    for (const [el, b] of [...copy.querySelectorAll('.w, .btn')].map((e) => [e, e.getBoundingClientRect()])) {
      const far = 541 * Math.hypot(b.left + b.width / 2 - lx, (b.top + b.height / 2 - ly) * 1.52) / H;
      el.style.setProperty('--far', `${Math.round(Math.min(930, 25 + far))}ms`);
    }
    copy.classList.add('is-lit');
    await crew.tween(1050, (t, q) => {
      // An opening that spreads from the switch, wider than it is tall.
      if (crew.rush) return;
      const r = 0.05 + 0.5 * q * q + 0.35 * q;
      for (let i = 0; i < 6; i++) {
        const k = (i / 6) * Math.PI * 2 + q * 2;
        const px = cx + (Math.cos(k) * r * 1.25 * H) / W, py = cy + Math.sin(k) * r * 0.8;
        liquid.splat(cx, cy, px, py, Math.cos(k) * 0.5, Math.sin(k) * 0.5, -0.22, 0.05 + r * 0.42);
      }
      liquid.drain = 0.1 + 1.5 * q * q;
    });
    light.leave(1);
    await crew.wait(260);
  } finally {
    clearInterval(hold);
    if (hero) {
      hero.blank = false;
      hero.guard = 1;
      if (crew.rush) liquid.fill(0);
      liquid.level = 0;
      liquid.dyeKeep = 0.66;
      liquid.drain = 0.05;
    }
    for (const w of parts()) w.classList.add('is-set');
    for (const a of names) a.classList.remove('is-seen');
    root.classList.remove('is-building');
    copy.classList.remove('is-lit');
    skip.remove();
    for (const n of events) removeEventListener(n, hurry);
    removeEventListener('scroll', left);
    crew.clear();
  }
}

/* The brief ------------------------------------------------------------------------ */

const ROLES = {
  perception: { title: 'Perception and ADAS engineer', skills: ['PyTorch', 'C++', 'OpenCV', 'Sensor fusion', 'Kalman filters', 'CARLA', 'ROS', 'Python'] },
  ml: { title: 'Machine learning engineer', skills: ['PyTorch', 'TensorFlow', 'FastAPI', 'Docker', 'AWS', 'Airflow', 'MLflow', 'Spark'] },
  llm: { title: 'LLM and retrieval engineer', skills: ['LLMs', 'NLP', 'Transformers', 'PyTorch', 'FastAPI', 'Docker', 'Python'] },
  health: { title: 'Health care AI engineer', skills: ['PyTorch', 'TensorFlow', 'scikit-learn', 'XGBoost', 'OpenCV', 'CNNs', 'Python'] },
  research: { title: 'Researcher', skills: ['PyTorch', 'Python', 'OpenCV', 'Modelica', 'Hypothesis testing', 'CNNs'] },
  data: { title: 'Data scientist', skills: ['Python', 'SQL', 'Pandas', 'XGBoost', 'Time series', 'Hypothesis testing', 'Spark', 'Databricks'] },
};

const clean = (s) => s.replace(/\s+/g, ' ').trim();

/** Reads the page and returns the evidence for a role, best first. All text comes from the page itself. */
export function gather(role) {
  const found = [];
  for (const el of document.querySelectorAll('[data-brief]')) {
    const m = el.dataset.brief.split(' ').map((s) => s.split(':')).find(([r]) => r === role);
    if (!m) continue;
    const item = el.closest('.exp, .stop, .project, .source li'), ours = item.matches('.source li');
    const h = item.querySelector(ours ? 'a' : 'h3');
    const place = ours ? item.closest('.source-group').querySelector('h3') : item.querySelector('.where');       // an entry in Open source stands below the name of the project
    found.push({
      rank: +m[1],
      title: clean(h.textContent),
      place: place ? clean(place.textContent) : '',
      text: clean((el === item ? el.querySelector('[data-line]') : el).textContent),
      figures: el === item ? [...item.querySelectorAll('.figures div')].map((d) => `${clean(d.querySelector('dd').textContent)} ${clean(d.querySelector('dt').textContent)}`) : [],
      id: item.id,
      source: item.classList.contains('exp') ? 'Experience' : item.classList.contains('stop') ? 'Research' : ours ? 'Open source' : 'Projects',
    });
  }
  // Best first, then one entry per place, with everything it has to say. Open source comes on top of the six lines.
  found.sort((a, b) => a.rank - b.rank);
  const work = [];
  let used = 0;
  for (const f of found) {
    const same = work.find((w) => w.id === f.id), extra = f.source === 'Open source';
    if ((used === 6 && !extra) || same?.lines.length === 3) continue;
    if (!extra) used++;
    if (same) same.lines.push(f.text); else work.push({ ...f, lines: [f.text] });
  }
  const papers = [...document.querySelectorAll('[data-paper]')].filter((p) => p.dataset.paper.split(' ').includes(role)).slice(0, 3)
    .map((p) => ({ title: clean(p.querySelector('a').textContent), href: p.querySelector('a').href, note: clean(p.querySelector('p').textContent).split(', first')[0], date: clean(p.querySelector('.when').textContent) }));
  const known = new Set([...document.querySelectorAll('.skill-groups li')].map((l) => clean(l.textContent)));
  return { ...ROLES[role], role, work, papers, skills: ROLES[role].skills.filter((s) => known.has(s)) };
}

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/** Text for the sheet. A word with a hyphen is not cut there, and a year stays with its month. */
const set = (s) => esc(s).replace(/\S*[\p{L}\d][-/][\p{L}\d]\S*/gu, (w) => (w.length > 24 ? w : `<span class="nowrap">${w}</span>`)).replace(/([a-z]) (?=20\d\d\b)/g, '$1&nbsp;');

function sheetHTML(b) {
  const name = clean(document.querySelector('.nav-name').textContent);
  const line = (w) => `<li><b>${esc(w.title)}${w.place ? `, ${esc(w.place.split(',')[0])}` : ''}</b>${w.lines.map((t, i) => `<span class="t">${set(t)}${!i && w.figures.length ? ` ${set(w.figures.join(', '))}.` : ''}</span>`).join(' ')} <a class="src" href="#${w.id}">from ${esc(w.source)}</a></li>`;
  return `
    <div class="block"><h3>${esc(name)}</h3>
      <p class="sheet-role">${esc(b.title)}</p>
      <p class="sheet-links"><a href="mailto:manognya.l2003@gmail.com">manognya.l2003@gmail.com</a>, <span class="nowrap">Dearborn, Michigan</span></p></div>
    <div class="block"><h4>Relevant work</h4><ul>${b.work.map(line).join('')}</ul></div>
    ${b.papers.length ? `<div class="block"><h4>Papers</h4><ul>${b.papers.map((p) => `<li><span class="t">${set(p.title)}${/\?$/.test(p.title) ? '' : '.'} ${set(`${p.note}, ${p.date}`)}.</span> <a class="src" href="${esc(p.href)}" target="_blank" rel="noopener" aria-describedby="new-tab">open</a></li>`).join('')}</ul></div>` : ''}
    <div class="block"><h4>Skills</h4><p class="t">${b.skills.map((s) => esc(s).replace(/ /g, '&nbsp;')).join(', ')}</p></div>
    <div class="block"><h4>Education</h4><p class="t">${set('Master of Science in Artificial Intelligence, University of Michigan-Dearborn, December 2026, GPA 3.9/4. Bachelor of Engineering in AI and Machine Learning, Bangalore Institute of Technology, May 2024, GPA 3.6/4.')}</p></div>`;
}

/** The address of this page, for text that leaves it. On a computer at home that is the published one. */
export const home = () => (/^https?:$/.test(location.protocol) && !/^(localhost|127\.|\[)/.test(location.hostname)
  ? location.origin + location.pathname
  : document.querySelector('link[rel="canonical"]').href);

export function briefText(sheet) {
  const out = [];
  for (const b of sheet.querySelectorAll('.block')) {
    for (const el of b.querySelectorAll('h3, h4, p, li')) {
      if (el.matches('h4')) out.push('', el.textContent.trim());
      else if (el.matches('li')) {
        const t = el.querySelector('b'), src = el.querySelector('.src');
        const url = src ? new URL(src.getAttribute('href'), home()).href : '';
        out.push(`- ${t ? `${clean(t.textContent)}: ` : ''}${[...el.querySelectorAll('.t')].map((q) => clean(q.textContent)).join(' ')}${url && ` (${url})`}`);
      } else out.push(clean(el.textContent));
    }
  }
  return out.join('\n').trim();
}

/** Builds the brief on `sheet`. Returns when it is finished; `reduced` skips the performance. */
export class BriefDesk {
  constructor({ layer, sheet, status, tools, reduced }) {
    Object.assign(this, { layer, sheet, status, tools, reduced });
    this.crew = null;
  }

  /** Puts a brief on the sheet that cannot be seen yet: it only keeps the room. */
  lay(role) {
    this.sheet.innerHTML = sheetHTML(gather(role));
    this.sheet.classList.add('is-laid');
  }

  async build(role) {
    this.crew?.finish();
    await this.running?.catch(() => {});
    this.running = this.run(role);
    return this.running;
  }

  async run(role) {
    const b = gather(role);
    const { sheet, status, tools } = this;
    const done = () => { status.textContent = `The brief is ready: ${b.title}.`; tools.hidden = false; };
    status.textContent = '';
    tools.hidden = true;
    sheet.innerHTML = sheetHTML(b);
    sheet.classList.remove('is-laid');
    const claims = [...sheet.querySelectorAll('li')];
    if (this.reduced()) { done(); return; }

    const crew = new Crew(this.layer);
    this.crew = crew;
    sheet.inert = true;                 // no focus on links that are not there yet
    const blocks = [...sheet.querySelectorAll('.block')];
    const texts = blocks.flatMap((k) => [...k.querySelectorAll('h3, h4, p, li b, .t')]);
    texts.forEach((t) => words(t));
    const links = [...sheet.querySelectorAll('.src')];
    links.forEach((l) => l.classList.add('is-due'));
    // Cursors live in the viewport, so a scroll mid-build sends them home early.
    const y0 = scrollY;
    const onScroll = () => { if (Math.abs(scrollY - y0) > 40) crew.finish(); };
    addEventListener('scroll', onScroll, { passive: true });

    const s = sheet.getBoundingClientRect();
    const reader = crew.agent('Reader', '#1157de').put(s.left - 60, s.top + 40);
    const beside = (x) => (s.right + x + 120 > innerWidth ? innerWidth + 30 : s.right + x);           // or off the screen, where there is no room for the name
    const setter = crew.agent('Setter', '#e51c17').put(beside(40), s.top + 120);
    const checker = crew.agent('Checker', '#0a7a55').put(beside(60), s.top + 320);
    const inView = (r) => r.bottom > 0 && r.top < innerHeight;
    try {
      const ruled = (async () => {
        for (const k of blocks) {
          const r = k.getBoundingClientRect();
          if (!inView(r)) break;
          await reader.drag({ x: r.left - 10, y: r.top - 4, w: Math.min(r.width + 20, innerWidth - r.left), h: Math.min(r.height + 8, innerHeight - r.top - 8) }, { ms: 300, bare: true });
        }
        reader.leave(-1);
      })();
      await crew.wait(260);
      const set = (async () => {
        for (const t of texts) {
          const list = words(t);
          for (let i = 0; i < list.length; i += 2) {
            const w = list[Math.min(i + 1, list.length - 1)];
            if (!crew.rush) {
              const r = w.getBoundingClientRect();
              setter.ride(Math.min(r.right + 4, innerWidth - 12), Math.min(r.bottom - 5, innerHeight - 12));
            }
            list[i].classList.add('is-set');
            w.classList.add('is-set');
            await crew.wait(13);
          }
        }
        setter.leave(1);
      })();
      const checked = (async () => {
        await crew.wait(1100);
        for (const [i, l] of links.entries()) {
          // Wait until the line it belongs to has been set.
          while (!crew.rush && ![...claims[i].querySelectorAll('.t .w')].pop()?.classList.contains('is-set')) await crew.wait(60);
          const r = l.getBoundingClientRect();
          if (!crew.rush && inView(r)) { await checker.go(r.left + r.width * 0.6, r.top + r.height * 0.6, 170); checker.press(); }
          l.classList.remove('is-due');
        }
        checker.leave(1);
      })();
      await Promise.all([ruled, set, checked]);
    } finally {
      removeEventListener('scroll', onScroll);
      sheet.querySelectorAll('.w').forEach((w) => w.classList.add('is-set'));
      links.forEach((l) => l.classList.remove('is-due'));
      sheet.inert = false;
      crew.clear();
      if (this.crew === crew) done();
    }
  }
}
