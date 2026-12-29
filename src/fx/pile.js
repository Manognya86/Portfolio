// THE PILE: papers on the desk
//
// All six papers lie under the lamp. The one whose entry is being read, or pointed at, is drawn out from between
// the others and laid on top, and a marker runs over the author's name on it. Its corners lift where the pointer
// comes near. Every paper is a stapled stack of a few leaves that bend together.
//
// Everything is drawn flat, from the bottom of the pile to the top and in CSS pixels from the lower left corner of
// the screen, so there is neither a camera nor a depth buffer. A leaf is a grid that its shader bends (BENT). The
// shadow of a paper is the same grid with a margin, moved away from the lamp by the height of every place on it.
import { BufferAttribute, BufferGeometry, CustomBlending, Mesh, OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, Scene, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';
import { Pass } from '../core/pass.js';
import { photograph } from '../gl/cutout.js';
import { COMMON, LAMPLIGHT } from '../gl/glsl.js';

const W = 216, H = 279;                  // mm, a sheet of letter paper
const RAD = Math.PI / 180;

/** What is known of each page, by the name of its picture in assets/papers. leaves: how many can be told apart; author: where the name stands that is marked, as parts of the page. */
const PAGES = {
  ranging: { leaves: 5, author: [0.411, 0.2669, 0.589, 0.2795], curl: [10, 2, 3] },
  physics: { leaves: 4, author: [0.413, 0.2583, 0.591, 0.2709], curl: [4, 7, 2] },
  typography: { leaves: 4, author: [0.3643, 0.2226, 0.5749, 0.2377], curl: [9, 2, 5] },
  cells: { leaves: 3, author: [0.1905, 0.2929, 0.4253, 0.3118], curl: [6, 4, 3] },
  bias: { leaves: 3, author: [0.4781, 0.2929, 0.7129, 0.3118], curl: [8, 3, 6] },
  docu: { leaves: 3, author: [0.2912, 0.2007, 0.526, 0.2196], curl: [5, 6, 2] },
};
/** Any other page lies there just the same, only that nothing is marked on it. */
const OTHER = { leaves: 4, curl: [7, 3, 5] };
/** Where the papers lie while another one is on top: how far aside, as parts of the free room, and turned by how many degrees. */
const ASIDE = [[-0.36, 0.52, -6], [0.86, 0.42, 7], [-0.95, -0.16, -10.5], [0.42, -0.95, 3.5], [-0.5, -0.86, -3.6], [0.98, -0.42, 11.5]];
const ON_TOP = [-1.8, 1.5, -1.2, 2, -2.2, 1.3];

/* Shapes ------------------------------------------------------------------------------------------ */
/** A grid over a sheet, in mm from its middle, that reaches `more` mm beyond its edges. */
function grid(nx, ny, more = 0) {
  const pos = [], ix = [];
  // With a margin, the outermost rows are the margin.
  const line = (n, size) => (more ? [-size / 2 - more, ...Array.from({ length: n + 1 }, (_, i) => (i / n - 0.5) * size), size / 2 + more] : Array.from({ length: n + 1 }, (_, i) => (i / n - 0.5) * size));
  const X = line(nx, W), Y = line(ny, H);
  for (const y of Y) for (const x of X) pos.push(x, y, 0);
  for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < X.length - 1; i++) { const a = j * X.length + i, b = a + X.length; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setIndex(ix);
  return g;
}

/* Drawing ------------------------------------------------------------------------------------------- */
// uAt: the middle of the sheet on the screen; uTurn: cosine and sine of its angle; uK: pixels to the millimeter; uSlip: how far
// this leaf lies from the first one, and how much less it bends; uBend: the way in which it is held (-1: by its left edge, 1: by its
// right one), how strongly it bends (1/mm), how high it floats, how much it flutters; uCurl: how high the corners stand (lower right, upper right, lower left)
const BENT = /* glsl */ `
uniform vec2 uScreen, uAt, uTurn; uniform float uK, uTime; uniform vec4 uSlip, uBend; uniform vec3 uCurl; uniform vec2 uSeed;
const vec2 HALF = vec2(${(W / 2).toFixed(1)}, ${(H / 2).toFixed(1)});
const float FAR = 134.65;
void corner(vec2 p, vec2 e, float from, float high, float reach, inout float w, inout vec2 g, inout vec2 back) {
  float s = max(dot(p, e) - from, 0.), c = high / (reach * reach);
  w += c * s * s; g += e * 2. * c * s; back -= e * .667 * c * c * s * s * s;
}
// A place on the sheet, y up: where it is once the paper is bent (z: above the pile), and how the paper faces there.
vec3 bent(vec2 p, out vec3 n) {
  // Paper is never quite flat, and its corners least of all.
  vec2 q1 = vec2(.021, .013), q2 = vec2(-.012, .027), g = vec2(0.), back = vec2(0.); float w = 0.;
  w += .9 * sin(dot(p, q1) + uSeed.x) + .7 * sin(dot(p, q2) + uSeed.y) + 1.6;
  g += .9 * q1 * cos(dot(p, q1) + uSeed.x) + .7 * q2 * cos(dot(p, q2) + uSeed.y);
  float less = uSlip.w;
  corner(p, vec2(.819, -.574), 63.5, uCurl.x * less, 105., w, g, back);
  corner(p, vec2(.8, .6), 80., uCurl.y * less, 90., w, g, back);
  corner(p, vec2(-.8, -.6), 80., uCurl.z * less, 90., w, g, back);
  // Held by one edge it bends along a circle, and the air runs through below it.
  vec2 e = vec2(uBend.x * .978, -.208), f = vec2(-e.y, e.x);
  float a = dot(p, e) + FAR, b = dot(p, f), k = uBend.y * less + 1e-5, t = k * a, air = a / (2. * FAR);
  w += uBend.w * air * sin(a * .036 - uTime * 11.);
  g += e * uBend.w * (.036 * air * cos(a * .036 - uTime * 11.) + sin(a * .036 - uTime * 11.) / (2. * FAR));
  vec3 N = vec3(-sin(t) * e, cos(t)), T = vec3(cos(t) * e, sin(t));
  n = normalize(N - T * dot(g, e) - vec3(f, 0.) * dot(g, f));
  return vec3(e * (sin(t) / k - FAR) + f * b + back, (1. - cos(t)) / k + uBend.z) + N * w;
}
vec2 turned(vec2 p) { return vec2(uTurn.x * p.x - uTurn.y * p.y, uTurn.y * p.x + uTurn.x * p.y); }
vec2 slipped(vec2 p) { vec2 q = p - vec2(-94., 126.); return p + uSlip.xy + vec2(-q.y, q.x) * uSlip.z; }     // round the staple
vec4 onScreen(vec2 p) { return vec4(p / uScreen * 2. - 1., 0., 1.); }`;

const LEAF_VERT = /* glsl */ `
${BENT}
varying vec2 vP, vAt; varying vec3 vN;
void main() {
  vec3 n, q = bent(position.xy, n);
  q.z = max(q.z - (1. - uSlip.w) * 2., 0.);
  vP = position.xy; vN = vec3(turned(n.xy), n.z);
  vAt = uAt + turned(slipped(q.xy)) * uK * 1300. / (1300. - q.z * uK);      // what is higher is nearer
  gl_Position = onScreen(vAt);
}`;

// How much of the light of the lamp gets there.
const POOL = /* glsl */ `
uniform vec4 uPool;
float pool(vec2 p) { vec2 d = (p - uPool.xy) / uPool.zw; return pow(max(1. - dot(d, d), 0.), 2.3); }`;

const LEAF = /* glsl */ `
precision highp float;
${COMMON}
${LAMPLIGHT}
${POOL}
uniform sampler2D tPage; uniform vec4 uName; uniform vec3 uFace; uniform float uK; varying vec2 vP, vAt; varying vec3 vN;     // uFace: is it the first leaf, how far the marker has got, its own number
void main() {
  vec3 N = normalize(vN); vec2 uv = vec2(vP.x / ${W.toFixed(1)} + .5, .5 - vP.y / ${H.toFixed(1)});
  vec3 ink = uFace.x > .5 ? lin(texture2D(tPage, uv, -.7).rgb) : vec3(1.);
  vec3 c = mix(vec3(.026, .027, .032), vec3(.880, .868, .836), ink);
  // Fibers, and a surface that is a little cloudy.
  c *= 1. + (noise2(vP * 3.7) - .5) * .022 + (noise2(vP * .21 + uFace.z * 9.) - .5) * .020;
  if (uFace.y > 0.) {
    // The marker goes over the name from left to right. Its tip is cut at a slant, and it leaves streaks.
    float h = uName.w - uName.y, x = (uv.x - uName.x + h * .5) / (uName.z - uName.x + h), y = (uv.y - uName.y) / h;
    float wob = (noise2(vec2(uv.x * 46., uFace.z)) - .5) * .16, end = uFace.y * 1.03 - (y - .5) * .02;
    float in_ = smoothstep(-.32, -.22, y + wob) * smoothstep(1.30, 1.20, y + wob) * smoothstep(-.002, .008, x) * smoothstep(end, end - .012, x);
    float streak = .90 + .10 * noise2(vec2(uv.x * 14., y * 7. + uFace.z)) + .10 * smoothstep(.03, .0, abs(x - .012));
    c *= mix(vec3(1.), vec3(1.02, .90, .10), in_ * streak);
  }
  vec3 light = FILL * 1.12 + KEY * sat(dot(N, LAMP)) * 1.45;
  light *= .28 + .82 * pool(vAt);
  // The cut edges: a bright hair toward the lamp, a dark one away from it.
  vec2 d = HALF_SHEET - abs(vP); float edge = smoothstep(.75, 0., min(d.x, d.y)), to = d.x < d.y ? -sign(vP.x) : sign(vP.y);
  c *= 1. + edge * (to > 0. ? .05 : -.20) - (uFace.x > .5 ? 0. : .10);
  gl_FragColor = vec4(expose(c * light), 1.);
}`.replace('HALF_SHEET', `vec2(${(W / 2).toFixed(1)}, ${(H / 2).toFixed(1)})`);

// A shadow is sharp where the paper lies on, and the softer the higher the paper is above it.
const DARK_VERT = /* glsl */ `
${BENT}
varying vec2 vP; varying float vZ;
void main() {
  vec2 in_ = clamp(position.xy, -HALF, HALF); vec3 n, q = bent(in_, n);
  vP = position.xy; vZ = q.z;
  gl_Position = onScreen(uAt + (turned(q.xy + position.xy - in_) + vec2(.60, -.92) * (q.z + uSlip.x)) * uK);
}`;
const DARK = /* glsl */ `
precision highp float; uniform float uK; varying vec2 vP; varying float vZ;
void main() {
  vec2 q = abs(vP) - vec2(${(W / 2).toFixed(1)}, ${(H / 2).toFixed(1)}); float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
  float w = .8 / uK + max(vZ, 0.) * .34, dark = (1. - smoothstep(-w, w, d)) * mix(.66, .30, clamp(vZ / 80., 0., 1.));
  dark = max(dark, .20 * exp(-max(d, 0.) / 7.) * smoothstep(40., 26., d));               // where the paper keeps off the light of the room
  gl_FragColor = vec4(0., 0., 0., dark);
}`;

// The desk is the ground of the page, with the lamp above it.
const GROUND = /* glsl */ `
precision highp float;
${COMMON}
${POOL}
uniform vec2 uScreen; varying vec2 vUv;
void main() {
  vec3 room = vec3(.0784, .0902, .1137), lamp = vec3(.349, .380, .435);     // #14171d and #59616f, as in the style sheet
  float t = pool(vUv * uScreen) * .94;
  gl_FragColor = vec4(mix(room, lamp, t) + (hash12(gl_FragCoord.xy) - .5) / 255., 1.);
}`;

/** One step of a critically damped spring. s: [where it is, how fast it moves] */
const pull = (s, goal, w, dt) => { const d = s[0] - goal, t = (s[1] + w * d) * dt, e = Math.exp(-w * dt); s[0] = goal + (d + t) * e; s[1] = (s[1] - w * t) * e; };
const smooth = (a, b, v) => { const t = Math.max(0, Math.min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

export class Pile {
  /**
   * @param el the place in the page where the pile lies
   * @param pages their names in PAGES, in the order of the list
   */
  constructor(gl, el, pages, { reduced = false } = {}) {
    this.gl = gl;
    this.el = el;
    this.reduced = reduced;
    this.time = 0;
    this.want = 0;               // the paper that belongs on top
    this.turns = pages.length;
    this.began = -1;
    this.dealt = false;
    this.seen = false;
    this.size = null;            // where the uppermost page lies in `el`
    this.finger = null;
    this.mid = [0, 0];
    this.box = [0, 0];
    this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new Scene();
    this.shared = { uScreen: { value: new Vector2(1, 1) }, uK: { value: 1 }, uTime: { value: 0 }, uPool: { value: new Vector4(0, 0, 1, 1) } };
    this.ground = new Pass(GROUND, { uScreen: this.shared.uScreen, uPool: this.shared.uPool });
    this.sheets = pages.map((page, i) => ({ page, ...OTHER, ...PAGES[page] })).map((s, i) => ({
      i, ...s, meshes: [], mode: 'wait', start: 0, side: 1, marked: 0, rested: 0,
      turn: pages.length - i, order: pages.length - i,                      // the higher, the nearer to the top: the turn it has been given, and the one it has reached
      x: [0, 0], y: [0, 0], r: [0, 0], bend: [0, 0], high: [0, 0], air: 0, corners: s.curl.map((c) => [c, 0]),
      top: [0, 0, 0], aside: [0, 0, 0],
      u: { uAt: { value: new Vector2() }, uTurn: { value: new Vector2(1, 0) }, uBend: { value: new Vector4(1, 0, 0, 0) }, uCurl: { value: new Vector3() }, uSeed: { value: new Vector2(i * 2.4, i * 1.7 + 1) } },
    }));
  }

  async prepare() {
    const maps = await Promise.all(this.sheets.map((s) => photograph(`papers/${s.page}.webp`)));
    const fine = grid(26, 32), dark = grid(18, 22, 40);
    this.sheets.forEach((s, i) => {
      const add = (geometry, vertexShader, fragmentShader, uniforms) => {
        const m = new Mesh(geometry, new ShaderMaterial({
          vertexShader, fragmentShader, uniforms: { ...this.shared, ...s.u, ...uniforms }, transparent: true, depthTest: false, depthWrite: false,
          blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
        }));
        m.frustumCulled = m.matrixAutoUpdate = false;
        this.scene.add(m);
        s.meshes.push(m);
      };
      add(dark, DARK_VERT, DARK, { uSlip: { value: new Vector4(0.45 * s.leaves, 0, 0, 1) } });
      for (let j = s.leaves - 1; j >= 0; j--) {
        const way = Math.sin(i * 5.1 + j * 2.7);
        add(fine, LEAF_VERT, LEAF, {
          tPage: { value: maps[i] }, uName: { value: new Vector4(...(s.author ?? [0, 0, 1, 1])) }, uFace: j ? { value: new Vector3(0, 0, i + j * 0.37) } : (s.face = { value: new Vector3(1, 0, i) }),
          uSlip: { value: new Vector4(j * 0.42, -j * 0.5, way * j * 0.0011, 1 - j * 0.045) },
        });
      }
    });
    return this;
  }

  /** Compiles the shaders off the main thread. */
  warm() { return Promise.all([this.ground.compile(this.gl), this.gl.compileAsync(this.scene, this.cam)]); }

  setSize(w, h) {
    this.w = w;
    this.h = h;
    this.shared.uScreen.value.set(w, h);
  }

  /** Finds room for the papers in a place of this size. */
  fit(w, h) {
    const wide = Math.min(w * 0.64, (h * 0.80 * W) / H), high = (wide * H) / W, free = [Math.max(0, w - wide * 1.06) / 2, Math.max(0, h - high * 1.04) / 2];
    const first = !this.wide, by = first ? 1 : wide / this.wide;
    this.wide = wide;
    this.high = high;
    this.box = [w, h];
    this.shared.uK.value = wide / W;
    this.size = { left: (w - wide) / 2, top: (h - high) / 2, width: wide, height: high };
    // On a phone, no paper lies closer to the edge of the screen than 16 pixels.
    const room = Math.min(this.mid[0], document.documentElement.clientWidth - this.mid[0]) - 16;
    for (const s of this.sheets) {
      const n = ASIDE.length, [x, y, a] = ASIDE[s.i % n], way = s.i < n ? 1 : -0.85, turned = a * way * RAD;      // from the seventh paper on, mirrored
      const most = Math.max(0, room - this.reach(s, turned));
      s.aside = [Math.max(-most, Math.min(most, x * way * free[0])), y * free[1], turned];
      s.top = [0, 0, ON_TOP[s.i % n] * RAD];
      for (const q of [s.x, s.y]) { q[0] *= by; q[1] *= by; }
    }
    if (this.dealt) return;
    // Nothing lies there yet: the papers wait outside the screen.
    for (const s of this.sheets) { s.x = [this.w - this.mid[0] + wide * 0.8, 0]; s.y = [s.aside[1], 0]; s.r = [s.aside[2] + 0.12, 0]; }
  }

  /** The papers come in one after another, the one that is wanted last. */
  deal() {
    this.dealt = true;
    const order = this.sheets.filter((s) => s.i !== this.want).reverse();
    order.push(this.sheets[this.want]);
    order.forEach((s, k) => { s.turn = s.order = ++this.turns; s.start = this.time + k * 0.13; s.mode = 'wait'; s.side = 1; });
    this.began = this.time + order.length * 0.13;
  }

  /** Without motion everything lies where it belongs. */
  settle() {
    const top = this.sheets[this.want];
    this.dealt = true;
    if (top !== this.first()) top.turn = ++this.turns;
    for (const s of this.sheets) {
      const [x, y, r] = s === top ? s.top : s.aside;
      Object.assign(s, { mode: 'rest', order: s.turn, x: [x, 0], y: [y, 0], r: [r, 0], bend: [0, 0], high: [0, 0], air: 0, corners: s.curl.map((c) => [c, 0]) });
      if (s === top) s.marked = 1;
    }
  }

  /** The paper that lies on top, or will do once it has got there. */
  first() { return this.sheets.reduce((a, b) => (b.turn > a.turn ? b : a)); }

  /** How far a paper reaches to either side of its middle, turned as it is. */
  reach(s, turned = s.r[0]) { return (Math.abs(Math.cos(turned)) * this.wide + Math.abs(Math.sin(turned)) * this.high) / 2; }

  /* The pointer ------------------------------------------------------------------------------------------ */
  point(x, y) { this.finger = x === undefined ? null : [x, y]; }

  /** A place on the screen, in mm from the middle of a paper. */
  local(s, [x, y]) {
    const dx = (x - this.mid[0] - s.x[0]) / this.shared.uK.value, dy = (this.h - y - this.mid[1] - s.y[0]) / this.shared.uK.value, c = Math.cos(s.r[0]), n = Math.sin(s.r[0]);
    return [c * dx + n * dy, c * dy - n * dx];
  }

  /** The number of the uppermost paper at a place on the screen, or -1. */
  pick(x, y) {
    const hit = this.sheets.filter((s) => { const [a, b] = this.local(s, [x, y]); return Math.abs(a) < W / 2 && Math.abs(b) < H / 2; }).sort((a, b) => b.order - a.order)[0];
    return hit ? hit.i : -1;
  }

  /* Every frame -------------------------------------------------------------------------------------------- */
  update(dt) {
    const r = this.el.getBoundingClientRect();
    this.seen = r.width > 0 && r.bottom > -60 && r.top < this.h + 60;
    if (!r.width) return;
    this.mid = [r.left + r.width / 2, this.h - (r.top + r.height / 2)];
    if (Math.abs(r.width - this.box[0]) > 0.5 || Math.abs(r.height - this.box[1]) > 0.5) this.fit(r.width, r.height);
    // The light reaches further than the papers, and goes away with them.
    this.shared.uPool.value.set(this.mid[0] - this.wide * 0.05, this.mid[1] + this.high * 0.05, Math.max(r.width * 0.80, this.wide * 1.15), Math.max(r.height * 0.80, this.high * 0.92));
    if (!this.seen) return;
    if (this.reduced || !dt) this.settle();
    else {
      this.time += dt;
      this.shared.uTime.value = this.time;
      if (!this.dealt && Math.min(r.bottom, this.h) - Math.max(r.top, 0) > r.height * 0.34) this.deal();
      if (this.dealt) { this.next(); for (const s of this.sheets) this.move(s, dt); }
    }
    this.pose();
  }

  /** Sends the wanted paper on its way, if it is not on top yet. */
  next() {
    const s = this.sheets[this.want];
    if (s === this.first() || this.time - this.began < 0.2) return;
    if (s.mode === 'out') { s.turn = ++this.turns; return; }                    // it has not come back yet, and goes further up
    if (s.mode !== 'rest' && Math.abs(s.x[0] - s.aside[0]) > this.wide * 0.1) return;
    Object.assign(s, { mode: 'out', turn: ++this.turns, side: this.both && s.x[0] < -this.wide * 0.1 ? -1 : 1 });
    this.began = this.time;
  }

  move(s, dt) {
    const { wide } = this, top = s === this.first();
    if (s.mode === 'wait') {
      if (this.time < s.start) return;
      s.mode = 'in';
    }
    if (s.mode === 'out') {
      // As far as the pile reaches, and a little further. It comes back once nothing lies on it any more.
      const { side } = s, mine = this.reach(s), rest = this.sheets.filter((q) => q !== s && q.mode !== 'out'), on = this.first();
      const past = Math.max(0, ...rest.map((q) => side * (q === on ? q.top : q.aside)[0] + this.reach(q))) + mine;
      const clear = Math.max(0, ...rest.filter((q) => q.order > s.order).map((q) => side * q.x[0] + this.reach(q))) + mine;
      pull(s.x, side * (past + wide * 0.14), 11.5, dt);
      pull(s.y, s.aside[1] * 0.8 - wide * 0.02, 8, dt);
      pull(s.r, s.aside[2] * 0.5 - s.side * 3 * RAD, 8, dt);
      pull(s.bend, 0.0031, 9, dt);
      pull(s.high, 0, 9, dt);
      if (side * s.x[0] > clear + 2) { s.mode = 'in'; s.order = s.turn; s.rested = 0; }
    } else {
      const [x, y, r] = top ? s.top : s.aside, far = Math.hypot(s.x[0] - x, s.y[0] - y) / wide, coming = s.mode === 'in', w = coming ? 7.6 : 5;
      pull(s.x, x, w, dt);
      pull(s.y, y, w, dt);
      pull(s.r, r, w * 0.85, dt);
      // The hand lets go once the paper is over its place, and it sinks onto a cushion of air.
      pull(s.bend, coming ? 0.0036 * smooth(0.06, 0.7, far) : 0, 8, dt);
      pull(s.high, coming ? 13 * smooth(0.02, 0.4, far) : 0, coming && far > 0.1 ? 12 : 5.5, dt);
      if (coming && far < 0.02 && s.high[0] < 0.5) s.mode = 'rest';
      s.rested = top && far < 0.05 ? s.rested + dt : 0;
      if (s.rested > 0.1) s.marked = Math.min(1, s.marked + dt / 0.55);
    }
    const fast = Math.hypot(s.x[1], s.y[1]) / wide;
    s.air += (Math.min(3.2, fast * 1.3) - s.air) * (1 - Math.exp(-dt * 6));
    // The corners: as they are by themselves, higher near the pointer, and never quite at rest.
    const at = top && this.finger && s.mode !== 'out' ? this.local(s, this.finger) : null, on = at && Math.abs(at[0]) < W / 2 + 12 && Math.abs(at[1]) < H / 2 + 12;
    [[W / 2, -H / 2, 44], [W / 2, H / 2, 34], [-W / 2, -H / 2, 34]].forEach(([cx, cy, most], k) => {
      const near = on ? Math.exp(-((at[0] - cx) ** 2 + (at[1] - cy) ** 2) / 7200) : 0;
      pull(s.corners[k], s.curl[k] + near * most + (on && !k ? 7 : 0) + Math.sin(this.time * (0.6 + k * 0.17) + s.i * 1.9 + k) * 0.7, 7, dt);
    });
  }

  /** Hands the state of everything to the shaders. */
  pose() {
    const list = [...this.sheets].sort((a, b) => a.order - b.order);
    list.forEach((s, rank) => {
      s.meshes.forEach((m, j) => { m.renderOrder = rank * 10 + j; });
      const { u } = s;
      u.uAt.value.set(this.mid[0] + s.x[0], this.mid[1] + s.y[0]);
      u.uTurn.value.set(Math.cos(s.r[0]), Math.sin(s.r[0]));
      u.uBend.value.set(s.side, Math.max(s.bend[0], 0), Math.max(s.high[0], 0), s.air);
      u.uCurl.value.set(...s.corners.map((c) => Math.max(c[0], 0)));
      s.face.value.y = s.author && s.marked > 0 ? s.marked * (2 - s.marked) : 0;
    });
  }

  render({ x, y, w, h }) {
    const { gl } = this;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.ground.render(gl, null);
    if (this.seen && this.dealt) gl.render(this.scene, this.cam);
  }
}
