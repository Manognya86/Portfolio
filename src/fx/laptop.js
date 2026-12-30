// The laptop in Open source. Its screen shows what belongs to the entry whose key is down. For a pull request it makes the
// change once more: the old lines turn red, the new ones are typed in, and it is merged. The fixes of a large work stand in
// one list and are opened, made and merged one after the other. It shows an app in use, and for a tool it types a few lines
// and runs them. Left alone, it goes on to the next one. It is made of pictures and text, so it needs no WebGL.
//
// The changes stand in index.html as lines of the real diffs. "+++ " names a file, "@@ -old +new @@" says which line follows,
// and "*** " begins the next fix of a large work, with its number and its name. Lines with ">" are typed without being a
// change, and lines with "<" are what the program printed.

const PARTS = /(#.*)|("[^"]*"|'[^']*')|\b(return|assert|if|else|for|in|is|not|and|or|None)\b|\b(\d[\d.]*)\b|\b([A-Za-z_]\w*)(?=\()/g;
const COLORS = ['note', 'string', 'word', 'number', 'call'];

const make = (tag, name, ...inside) => { const e = document.createElement(tag); if (name) e.className = name; e.append(...inside); return e; };

/** A line of code with its parts in colors. */
function paint(text) {
  const code = make('code');
  let at = 0;
  for (const m of text.matchAll(PARTS)) {
    code.append(text.slice(at, m.index), make('span', COLORS[m.slice(1).findIndex((p) => p !== undefined)], m[0]));
    at = m.index + m[0].length;
  }
  code.append(text.slice(at));
  return code;
}

const ROW = { '-': ' is-out', '+': ' is-in', '<': ' is-said' };

/** Sets a diff the way an editor shows it. Returns it with its lines: { el, kind }, where kind is '-', '+', '>', '<' or ' '. */
function typeset(diff) {
  const lines = [], out = document.createDocumentFragment();
  let old = 1, now = 1, first = true;
  for (const text of diff.replace(/^\n|\s+$/g, '').split('\n')) {
    if (text.startsWith('+++ ')) { out.append(make('span', 'file', text.slice(4))); first = true; continue; }
    const at = text.match(/^@@ -(\d+) \+(\d+) @@/);
    if (at) {
      [old, now] = [+at[1], +at[2]];
      if (!first) out.append(make('span', 'gap'));
      first = false;
      continue;
    }
    const kind = text[0], said = kind === '<', number = said ? '' : kind === '-' ? old : now;
    if (kind !== '+') old++;
    if (kind !== '-' && !said) now++;
    const el = make('span', `row${ROW[kind] ?? ''}`, make('i', '', String(number)), make('span', 'line', said ? make('code', '', text.slice(1)) : paint(text.slice(1))));
    el.style.setProperty('--in', text.slice(1).search(/\S/));             // how far it is indented
    out.append(el);
    lines.push({ el, kind });
  }
  return { out, lines };
}

/** The fixes of a large work, each with its name and, folded below it, its code. A single change has none. */
function fixesOf(diff) {
  return diff.split(/^\*{3} /m).slice(1).map((part) => {
    const cut = part.indexOf('\n'), [, number, name] = part.slice(0, cut).match(/^(#\d+) (.*)/), { out, lines } = typeset(part.slice(cut));
    const code = make('span', 'fix-code', make('span', '', out));
    return { el: make('span', 'fix', make('span', 'fix-name', make('i', '', number), make('span', '', name)), code), code: code.firstChild, lines };
  });
}

/** Where the letters of a line stand on the screen: one entry for each row that it takes, in pixels from its corner. */
function rowsOf(code) {
  const box = code.getBoundingClientRect(), range = document.createRange(), rows = [], text = code.textContent, skip = text.length - text.trimStart().length;
  range.selectNodeContents(code);
  for (const r of range.getClientRects()) {
    const left = r.left - box.left, right = r.right - box.left, top = r.top - box.top, row = rows.find((q) => Math.abs(q.top - top) < r.height / 2);
    if (!r.width) continue;
    if (row) row.right = Math.max(row.right, right); else rows.push({ left, right, top });              // a part in a color of its own comes twice
  }
  const letter = rows.reduce((sum, r) => sum + r.right - r.left, 0) / text.length;       // all of them are equally wide
  rows[0].left += skip * letter;                                                          // the editor indents by itself
  rows.forEach((r, i) => { r.end = rows[i + 1] ? (r.top + rows[i + 1].top) / 2 + (rows[i + 1].top - r.top) / 2 : box.height; r.letters = Math.max(1, Math.round((r.right - r.left) / letter)); });
  return rows;
}

/**
 * What the last picture of an app says about itself, in pixels of the screen: what is typed, and where the score stands. Then
 * how far the page is scrolled, and how far it is if nothing moves.
 */
function plan(app) {
  const img = [...app.querySelectorAll('img')].at(-1), page = app.firstElementChild;
  const from = [...img.parentNode.querySelectorAll('source')].find((s) => matchMedia(s.media).matches) ?? img, { rows, bar, to, still = to ?? 0 } = from.dataset;
  const k = page.clientWidth / from.getAttribute('width'), numbers = (s) => s.trim().split(/\s+/).map((v) => v * k);
  // In percent, so that it stays right in a window of another size.
  const down = (v) => `translateY(${(-100 * Math.max(0, Math.min(v, page.offsetHeight - app.clientHeight))) / page.offsetHeight}%)`;
  return {
    img, page, bar: bar && numbers(bar),
    rows: (rows ? rows.split(',') : []).map((r) => { const [left, top, right, end, n] = numbers(r); return { left, top, right, end, letters: Math.round(n / k) }; }),
    to: down(to ? to * k : Infinity), still: down(still * k),
  };
}

const REST = 5200;                 // ms for which a finished change stays, before the next one comes
const PACE = 10;                   // ms for each letter of code
const FOLD = 380;                  // ms that a fix takes to open, as in the styles
const HAND = 26;                   // ms for each letter that somebody writes in an app

export class Laptop {
  /**
   * el: the laptop. onShow: called with the number of the change that has just come up. onStep: called with that number, with
   * the number of the fix whose code is open (-1 for none), and with a list that says for each fix whether it is merged.
   */
  constructor(el, { still = false, onShow = () => {}, onStep = () => {} } = {}) {
    this.el = el;
    this.screen = el.querySelector('.laptop-screen');
    this.changes = [...el.querySelectorAll('.change')].map((box) => {
      const pre = box.querySelector('pre'), state = box.querySelector('.state'), diff = pre?.textContent ?? '', fixes = fixesOf(diff);
      const { out, lines } = fixes.length ? { out: make('span', 'fix-list', ...fixes.map((f) => f.el)), lines: fixes.flatMap((f) => f.lines) } : typeset(diff);
      pre?.style.setProperty('--n', fixes.length);
      pre?.classList.toggle('is-short', fixes.length < 6);
      pre?.replaceChildren(out);
      return { box, pre, state, end: state.textContent, app: box.querySelector('.app'), lines, fixes, list: fixes.length ? out : null, up: 0 };
    });
    Object.assign(this, { onShow, onStep });
    this.on = 0;                   // which change is up
    this.fix = -1;                 // the one fix of a large work that somebody wants to see
    this.lit = false;              // the screen has come on, or is about to
    this.busy = false;             // something is being typed, merged or scrolled
    this.round = 0;                // counts up whenever another one is asked for, which stops the one before
    this.held = -1;                // the one somebody points at or reads
    this.kept = false;             // its key has been pressed, so it stays also when nobody points at it any more
    this.near = false;             // enough of the screen can be seen
    this.motionless = still;
    this.caret = make('b', 'caret');
    this.open = -1;                // the fix whose code can be seen
    this.finish();
    let was = 0;
    new IntersectionObserver((list) => {
      const seen = list.at(-1).intersectionRatio;
      this.near = seen >= 0.4;
      if (was && !seen) { this.held = -1; this.kept = false; }      // whoever leaves and comes back later sees it go on
      was = seen;
      if (!this.near) return;
      if (this.lit) this.rest(); else this.wake();
    }, { threshold: [0, 0.4] }).observe(this.screen);
    addEventListener('resize', () => { if (this.motionless && this.lit) this.settle(); });
  }

  get still() { return this.motionless; }
  set still(v) {
    this.motionless = v;
    if (!this.lit) return;
    if (v) { this.round++; clearTimeout(this.timer); this.finish(); this.settle(); } else this.rest();
  }

  /** The screen comes on when somebody gets here, once its pictures are there. One that cannot be had leaves no empty frame. */
  async wake() {
    this.lit = true;
    this.onShow(this.on);
    await Promise.all([...this.el.querySelectorAll('.laptop-room > img')].map((i) => i.decode().catch(() => { if (i.complete && !i.naturalWidth) i.remove(); })));
    this.el.classList.add('is-awake');
    this.show(this.on, this.fix);
  }

  /**
   * Types one line, and says whether it got to its end. Text and caret are set in one and the same frame: so the caret
   * stands behind the last letter also on a computer that is busy, where the letters come later.
   */
  type(code, rows, round, pace = PACE) {
    const all = rows.reduce((n, r) => n + r.letters, 0), start = performance.now();
    this.typed = code;
    return new Promise((done) => {
      const step = () => {
        if (round !== this.round) return done(false);
        let n = Math.floor((performance.now() - start) / pace), k = 0;
        if (n >= all) { n = all; code.style.clipPath = ''; }
        while (k < rows.length - 1 && n >= rows[k].letters) n -= rows[k++].letters;
        const r = rows[k], x = r.left + ((r.right - r.left) * n) / r.letters, over = k < rows.length - 1 || n < r.letters;
        // What stands above this row can be seen in full, and this row as far as the caret has got.
        if (over) code.style.clipPath = `polygon(-9px -9px, 9999px -9px, 9999px ${r.top}px, ${x}px ${r.top}px, ${x}px ${r.end}px, -9px ${r.end}px)`;
        Object.assign(this.caret.style, { left: `${x}px`, top: `${r.top}px` });
        if (over) requestAnimationFrame(step); else done(true);
      };
      step();
    });
  }

  /** Every change as it is in the end. */
  finish() {
    this.busy = false;
    this.caret.remove();
    this.cover?.remove();
    if (this.typed) this.typed.style.clipPath = '';
    this.el.classList.remove('is-typing', 'is-merging');
    for (const it of this.changes) {
      const { box, pre, state, end, app, lines, fixes } = it;
      box.classList.remove('is-open');
      state.textContent = end;
      for (const { el } of lines) el.classList.remove('is-due', 'is-old');
      for (const { el } of fixes) { el.classList.add('is-merged'); el.classList.remove('is-unfolded'); }
      this.move(it, 0);
      pre?.scrollTo({ top: 0, behavior: 'instant' });
      if (app) Object.assign(app.firstElementChild.style, { transition: 'none', transform: '' });
    }
  }

  /** If nothing moves, an app shows its first chart, or what somebody has written with the answer. */
  settle() {
    const it = this.changes[this.on];
    if (it.app) { const { page, still } = plan(it.app); page.style.transform = still; }
    this.unfold(it, this.fix < 0 ? this.first(it) : this.fix);
  }

  /** Shows a change, or only one fix (k) of a large work. */
  async show(i, k = -1) {
    const round = ++this.round, it = this.changes[i];
    clearTimeout(this.timer);
    this.finish();
    this.on = i;
    this.fix = k;
    this.changes.forEach((c, k) => c.box.classList.toggle('is-on', k === i));
    this.el.classList.toggle('is-bright', !!it.app);
    this.onShow(i);
    if (this.motionless) return this.settle();
    this.unfold(it, k);
    if (!this.el.classList.contains('is-awake')) return;

    /** Waits, and says whether this change is still the one that is wanted. */
    const wait = (ms) => new Promise((done) => setTimeout(() => done(round === this.round), ms));
    this.busy = true;
    if (!await (it.app ? this.use(it, round, wait) : it.list ? this.merge(it, round, wait) : this.write(it, round, wait))) return;
    this.busy = false;
    this.rest();
  }

  /** Code: a pull request is made and merged, or a program is written and run. */
  async write({ box, pre, state, end, lines }, round, wait) {
    const pull = end === 'Merged';
    if (pull) { box.classList.add('is-open'); state.textContent = 'Open'; }
    for (const { el, kind } of lines) if (kind !== ' ') el.classList.add(kind === '-' ? 'is-old' : 'is-due');
    if (!await wait(900)) return false;
    if (pull) this.el.classList.add('is-typing');
    let before = '';
    for (const { el, kind } of lines) {
      const last = before;
      before = kind;
      if (kind === ' ') { this.follow(pre, el); continue; }
      if (kind === '-') { el.classList.remove('is-old'); if (!await wait(260)) return false; continue; }
      if (kind === '<' && last !== '<' && !await wait(650)) return false;                  // the program runs
      el.classList.remove('is-due');
      const next = el.nextElementSibling, line = el.lastChild, code = line.firstChild;
      this.follow(pre, next?.matches('.row:not(.is-due)') ? next : el);
      if (kind === '<' || !code.textContent) { if (!await wait(60)) return false; continue; }
      const rows = rowsOf(code);
      line.append(this.caret);
      if (!await this.type(code, rows, round) || !await wait(70)) return false;
    }
    if (!await wait(pull ? 750 : 300)) return false;
    this.caret.remove();
    if (!pull) return true;
    box.classList.remove('is-open');
    state.textContent = end;
    this.el.classList.replace('is-typing', 'is-merging');
    if (!await wait(1300)) return false;
    this.el.classList.remove('is-merging');
    return true;
  }

  /** A large work: its fixes are opened, made and merged one after the other. Or only the one that somebody wants to see. */
  async merge(it, round, wait) {
    const { fixes } = it, one = this.fix >= 0, some = one ? [fixes[this.fix]] : fixes, pace = one ? PACE / 2 : Math.max(3, 15 / fixes.length), light = this.el.classList;
    for (const { el, lines } of some) {
      el.classList.remove('is-merged');
      for (const { el: row, kind } of lines) if (kind !== ' ') row.classList.add(kind === '-' ? 'is-old' : 'is-due');
    }
    this.tell(it);
    if (!one && !await wait(1100)) return false;
    for (const fix of some) {
      this.unfold(it, fixes.indexOf(fix));
      light.remove('is-merging');
      light.add('is-typing');
      if (!await wait(FOLD + 220)) return false;                                            // the old code can be seen for a moment
      for (const { el, kind } of fix.lines) {
        if (kind === ' ') continue;
        this.reach(it, fix, el);
        el.classList.remove('is-old', 'is-due');
        if (kind === '-') { if (!await wait(70)) return false; continue; }
        const line = el.lastChild, code = line.firstChild, rows = rowsOf(code);
        line.append(this.caret);
        if (!await this.type(code, rows, round, pace)) return false;
      }
      if (!await wait(one ? 500 : 300)) return false;
      this.caret.remove();
      fix.el.classList.add('is-merged');
      this.tell(it);
      light.replace('is-typing', 'is-merging');
      if (!await wait(one ? 1300 : 480)) return false;
    }
    if (!one) { this.unfold(it, this.first(it)); if (!await wait(1300)) return false; }
    light.remove('is-merging');
    return true;
  }

  /** Where the names in the list of a large work stand while no code is open, and where the last one ends. */
  tops({ fixes }) {
    const tops = [0];
    for (const { el } of fixes) tops.push(tops.at(-1) + el.firstChild.getBoundingClientRect().height);
    return tops;
  }

  /** What a finished work shows: the code of its first fix, which its text is about, if there is room for it below all names. */
  first(it) { return it.list && this.tops(it).at(-1) + it.fixes[0].code.scrollHeight <= it.pre.clientHeight ? 0 : -1; }

  /** Opens the code of one fix of a large work, or of none (-1), and moves the list so far that it can be read. */
  unfold(it, k) {
    const { pre, fixes } = it;
    this.open = k;
    fixes.forEach(({ el }, n) => el.classList.toggle('is-unfolded', n === k));
    if (k >= 0) {
      const tops = this.tops(it), over = tops[Math.min(k + 2, fixes.length)] + fixes[k].code.scrollHeight - pre.clientHeight;       // the name that comes next can be seen as well
      this.move(it, tops.find((top, n) => n === k || top >= over));
    } else this.move(it, 0);
    this.tell(it);
  }

  /** Moves the list of a large work up. In em, so that it stays right in a window of another size. */
  move(it, up) {
    it.up = up;
    if (it.list) it.list.style.transform = up ? `translateY(${-up / parseFloat(getComputedStyle(it.list).fontSize)}em)` : '';
  }

  /** A fix that is longer than the screen moves on, so that this line can be seen. The first line on the screen is always a whole one. */
  reach(it, fix, el) {
    const least = el.offsetTop + el.offsetHeight - it.pre.clientHeight;
    if (least > it.up) this.move(it, [...fix.code.children].find((c) => c.offsetTop >= least)?.offsetTop ?? least);
  }

  /** Says how far a large work has got, on the screen and to the page. */
  tell({ box, state, fixes }) {
    const merged = fixes.map(({ el }) => el.classList.contains('is-merged')), n = merged.filter(Boolean).length;
    if (fixes.length) { box.classList.toggle('is-open', !n); state.textContent = n ? `${n} merged` : `${fixes.length} open`; }
    this.onStep(this.on, this.open, merged);
  }

  /** An app in use: somebody writes in it, if there is anything to write, and scrolls down to the answer. */
  async use({ app }, round, wait) {
    const { img, page, rows, bar, to } = plan(app), px = (v) => `${v}px`;
    if (rows.length) { this.typed = img; img.style.clipPath = 'inset(0 100% 0 0)'; }       // the picture before it lies underneath
    await Promise.all([...page.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
    if (!await wait(rows.length ? 900 : 1700)) return false;
    if (rows.length) {
      page.append(this.caret);
      if (!await this.type(img, rows, round, HAND)) return false;
      img.style.clipPath = `inset(0 0 calc(100% - ${rows.at(-1).end}px) 0)`;                // the answer is still to come
      if (!await wait(500)) return false;
      this.caret.remove();
      this.cover = make('i', 'app-cover');
      Object.assign(this.cover.style, { left: px(bar[0]), top: px(bar[1]), width: px(bar[2] - bar[0]), height: px(bar[3] - bar[1]) });
      page.append(this.cover);
      img.style.clipPath = '';
    }
    Object.assign(page.style, { transition: '', transform: to });
    if (!rows.length) return wait(2600);
    if (!await wait(900)) return false;
    this.cover.classList.add('is-off');                                                   // the score comes in, one block after the other
    if (!await wait(900)) return false;
    this.cover.remove();
    return true;
  }

  /** Scrolls the code so far that this line can be seen. The first line on the screen is always a whole one. */
  follow(pre, el) {
    const least = el.offsetTop + el.offsetHeight - pre.clientHeight;
    if (least > pre.scrollTop) pre.scrollTop = [...pre.children].find((c) => c.offsetHeight && c.offsetTop >= least).offsetTop;
  }

  /** Goes on to the next change after a while, unless somebody is reading this one or nobody is here. */
  rest() {
    clearTimeout(this.timer);
    if (this.motionless || this.held >= 0 || this.busy) return;
    this.timer = setTimeout(() => {
      if (!this.near) return;
      if (document.hidden) this.rest(); else this.show((this.on + 1) % this.changes.length);
    }, REST);
  }

  /**
   * Somebody points at one or reads it, or no longer does (-1): at a whole change, or at one fix (k) of a large work. One whose
   * key has been pressed stays until another one is wanted.
   */
  hold(i, pressed = false, k = -1) {
    const other = i !== this.on || (k < 0 ? pressed && this.fix >= 0 : k !== this.fix);
    if (i < 0 ? this.kept : i === this.held && !pressed && !other) return;
    this.kept = pressed || (this.kept && i === this.on);
    this.held = i;
    if (i < 0) this.rest();
    else if (other || (pressed && !this.busy)) this.show(i, k);
    else clearTimeout(this.timer);
  }
}
