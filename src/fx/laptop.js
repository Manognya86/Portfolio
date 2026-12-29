// The laptop in Open source. Its screen shows the change behind the entry that is being read or pointed at, and makes it
// once more: the old lines turn red, the new ones are typed in, and the pull request is merged. Left alone, it goes on to
// the next one that can be seen. It is made of pictures and text, so it needs no WebGL.
//
// The changes stand in index.html as lines of the real diffs. "+++ " names a file, "@@ -old +new @@" says which line follows.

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

/** Sets a diff the way an editor shows it. Returns its lines: { el, kind }, where kind is '-', '+' or ' '. */
function typeset(pre) {
  const lines = [], out = document.createDocumentFragment();
  let old = 0, now = 0, first = true;
  for (const text of pre.textContent.replace(/^\n|\s+$/g, '').split('\n')) {
    if (text.startsWith('+++ ')) { out.append(make('span', 'file', text.slice(4))); first = true; continue; }
    const at = text.match(/^@@ -(\d+) \+(\d+) @@/);
    if (at) {
      [old, now] = [+at[1], +at[2]];
      if (!first) out.append(make('span', 'gap'));
      first = false;
      continue;
    }
    const kind = text[0], number = kind === '-' ? old : now;
    if (kind !== '+') old++;
    if (kind !== '-') now++;
    const el = make('span', `row${kind === '-' ? ' is-out' : kind === '+' ? ' is-in' : ''}`, make('i', '', String(number)), make('span', 'line', paint(text.slice(1))));
    el.style.setProperty('--in', text.slice(1).search(/\S/));             // how far it is indented
    out.append(el);
    lines.push({ el, kind });
  }
  pre.replaceChildren(out);
  return lines;
}

/** Where the letters of a line stand on the screen: one entry for each row that it takes, in pixels from its corner. */
function rowsOf(code) {
  const box = code.getBoundingClientRect(), range = document.createRange(), rows = [], text = code.textContent, skip = text.length - text.trimStart().length;
  range.selectNodeContents(code);
  for (const r of range.getClientRects()) {
    const left = r.left - box.left, right = r.right - box.left, top = r.top - box.top, last = rows.at(-1);
    if (!r.width) continue;
    if (last && top < last.top + r.height / 2) last.right = Math.max(last.right, right); else rows.push({ left, right, top });
  }
  const letter = rows.reduce((sum, r) => sum + r.right - r.left, 0) / text.length;       // all of them are equally wide
  rows[0].left += skip * letter;                                                          // the editor indents by itself
  rows.forEach((r, i) => { r.end = rows[i + 1] ? (r.top + rows[i + 1].top) / 2 + (rows[i + 1].top - r.top) / 2 : box.height; r.letters = Math.max(1, Math.round((r.right - r.left) / letter)); });
  return rows;
}

const REST = 5200;                 // ms for which a finished change stays, before the next one comes
const PACE = 10;                   // ms for each letter

export class Laptop {
  /** el: the laptop. onShow: called with the number of the change that has just come up.
      pick: gets the number of the change whose turn it is, and says which one is to come up instead, if any. */
  constructor(el, { still = false, onShow = () => {}, pick = (i) => i } = {}) {
    this.el = el;
    this.screen = el.querySelector('.laptop-screen');
    this.changes = [...el.querySelectorAll('.change')].map((box) => ({ box, pre: box.querySelector('pre'), state: box.querySelector('.state'), lines: typeset(box.querySelector('pre')) }));
    this.onShow = onShow;
    this.pick = pick;
    this.on = 0;                   // which change is up
    this.lit = false;              // the screen has come on, or is about to
    this.round = 0;                // counts up whenever another one is asked for, which stops the one before
    this.held = -1;                // the entry somebody points at
    this.near = false;             // enough of the screen can be seen
    this.motionless = still;
    this.caret = make('b', 'caret');
    new IntersectionObserver((list) => {
      this.near = list.at(-1).isIntersecting;
      if (!this.near) return;
      if (this.lit) this.rest(); else this.wake();
    }, { threshold: 0.4 }).observe(this.screen);
  }

  get still() { return this.motionless; }
  set still(v) {
    this.motionless = v;
    if (!this.lit) return;
    if (v) { this.round++; clearTimeout(this.timer); this.finish(); } else this.rest();
  }

  /** The screen comes on when somebody gets here, once its pictures are there. One that cannot be had leaves no empty frame. */
  async wake() {
    this.lit = true;
    this.onShow(this.on);
    await Promise.all([...this.el.querySelectorAll('img')].map((i) => i.decode().catch(() => { if (i.complete && !i.naturalWidth) i.remove(); })));
    this.el.classList.add('is-awake');
    this.show(this.on);
  }

  /**
   * Types one line, and says whether it got to its end. Text and caret are set in one and the same frame: so the caret
   * stands behind the last letter also on a computer that is busy, where the letters come later.
   */
  type(code, rows, round) {
    const all = rows.reduce((n, r) => n + r.letters, 0), start = performance.now();
    this.typed = code;
    return new Promise((done) => {
      const step = () => {
        if (round !== this.round) return done(false);
        let n = Math.floor((performance.now() - start) / PACE), k = 0;
        if (n >= all) { n = all; code.style.clipPath = ''; }
        while (k < rows.length - 1 && n >= rows[k].letters) n -= rows[k++].letters;
        const r = rows[k], x = r.left + ((r.right - r.left) * n) / r.letters, over = k < rows.length - 1 || n < r.letters;
        // What stands above this row can be seen in full, and this row as far as the caret has got.
        if (over) code.style.clipPath = `polygon(-9px -9px, 999px -9px, 999px ${r.top}px, ${x}px ${r.top}px, ${x}px ${r.end}px, -9px ${r.end}px)`;
        Object.assign(this.caret.style, { left: `${x}px`, top: `${r.top}px` });
        if (over) requestAnimationFrame(step); else done(true);
      };
      step();
    });
  }

  /** Every change as it is in the end. */
  finish() {
    this.caret.remove();
    if (this.typed) this.typed.style.clipPath = '';
    this.el.classList.remove('is-typing', 'is-merging');
    for (const { box, pre, state, lines } of this.changes) {
      box.classList.remove('is-open');
      state.textContent = 'Merged';
      for (const { el } of lines) el.classList.remove('is-due', 'is-old');
      pre.scrollTo({ top: 0, behavior: 'instant' });
    }
  }

  async show(i) {
    const round = ++this.round, { box, pre, state, lines } = this.changes[i];
    clearTimeout(this.timer);
    this.finish();
    this.on = i;
    this.changes.forEach((c, k) => c.box.classList.toggle('is-on', k === i));
    this.onShow(i);
    if (this.motionless || !this.el.classList.contains('is-awake')) return;

    /** Waits, and says whether this change is still the one that is wanted. */
    const wait = (ms) => new Promise((done) => setTimeout(() => done(round === this.round), ms));
    box.classList.add('is-open');
    state.textContent = 'Open';
    for (const { el, kind } of lines) if (kind !== ' ') el.classList.add(kind === '+' ? 'is-due' : 'is-old');
    if (!await wait(900)) return;
    this.el.classList.add('is-typing');
    for (const { el, kind } of lines) {
      if (kind === ' ') { this.follow(pre, el); continue; }
      if (kind === '-') { el.classList.remove('is-old'); if (!await wait(260)) return; continue; }
      el.classList.remove('is-due');
      const next = el.nextElementSibling;
      this.follow(pre, next?.matches('.row:not(.is-due)') ? next : el);
      const line = el.lastChild, rows = rowsOf(line.firstChild);
      line.append(this.caret);
      if (!await this.type(line.firstChild, rows, round) || !await wait(70)) return;
    }
    if (!await wait(750)) return;
    this.caret.remove();
    box.classList.remove('is-open');
    state.textContent = 'Merged';
    this.el.classList.replace('is-typing', 'is-merging');
    if (!await wait(1300)) return;
    this.el.classList.remove('is-merging');
    this.rest();
  }

  /** Scrolls the code so far that this line can be seen. The first line on the screen is always a whole one. */
  follow(pre, el) {
    const least = el.offsetTop + el.offsetHeight - pre.clientHeight;
    if (least > pre.scrollTop) pre.scrollTop = [...pre.children].find((c) => c.offsetHeight && c.offsetTop >= least).offsetTop;
  }

  /** Goes on to the next change after a while, unless somebody is reading this one or nobody is here. */
  rest() {
    clearTimeout(this.timer);
    if (this.motionless || this.held >= 0 || this.el.matches('.is-typing, .is-merging') || this.changes[this.on].box.matches('.is-open')) return;
    this.timer = setTimeout(() => {
      if (!this.near) return;
      const i = this.pick((this.on + 1) % this.changes.length);
      if (i !== this.on && this.held < 0 && !document.hidden) this.show(i); else this.rest();
    }, REST);
  }

  /** The page has been scrolled: another change comes up if this one's entry has gone. */
  look() {
    const i = this.lit && this.near && this.held < 0 ? this.pick(this.on) : this.on;
    if (i !== this.on) this.show(i);
  }

  /** An entry is being pointed at, or none is any more (-1). Whoever only crosses the list does not turn everything on the way. */
  hold(i) {
    if (i === this.held) return;
    this.held = i;
    clearTimeout(this.soon);
    if (i < 0) this.rest();
    else if (i === this.on) clearTimeout(this.timer);
    else this.soon = setTimeout(() => this.show(i), 110);
  }
}
