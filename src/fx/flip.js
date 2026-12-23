// EFFECT 4: 3D PRODUCT FLIP
//
// Each project is a thing on a table: a tablet, an X-ray film, a newspaper, a print. Its details are
// on its back, and it turns over by itself as soon as someone takes an interest in it. The two faces
// are ordinary DOM elements in a CSS 3D scene, so they scroll and align perfectly and the back stays
// real, selectable text. What is painted on them is not a fixed picture, though: one small WebGL
// context lights paper, film, glass and metal for the exact angle the thing is at, so reflections run
// across it as it turns.
//
//   mouse     it turns over when the pointer comes to it or to its text, and back when the pointer goes
//   touch     it turns over on its way up the screen; a tap turns it the other way
//   keyboard  it turns over when something in it has the focus; Escape turns it back
//   drag      sideways, to spin it by hand; let go with speed and it keeps spinning
import { ColorManagement, LinearSRGBColorSpace, Matrix3, RepeatWrapping, Vector2, Vector3, WebGLRenderer } from 'three';
import { Pass } from '../core/pass.js';
import { photograph } from '../gl/cutout.js';
import { COMMON } from '../gl/glsl.js';
import { STUFF } from '../gl/things.js';

const FRAG = /* glsl */ `
precision highp float;
${COMMON}
${STUFF.map((s, i) => `#define ${s.toUpperCase()} ${i}`).join('\n')}
uniform sampler2D tFront, tHeight, tEnv;
uniform mat3 uRot; uniform vec3 uHand, uKey, uFill, uRoom; uniform vec2 uSize;
uniform float uBack, uEye, uHandOn, uRound; uniform int uStuff;
varying vec2 vUv;

// What a surface sees in a direction: a loft with tall windows, or the bench it lies on.
vec3 world(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  e *= e * e * 38.; e *= min(1., 2.4 / max(max(e.r, e.g), 1e-3));
  return mix(e * uRoom, vec3(.030, .034, .042), smoothstep(.10, -.30, d.z));
}
// Colors stay as printed until they get close to white.
vec3 expose(vec3 c) {
  float m = max(c.r, max(c.g, c.b)), k = .78;
  if (m > k) c *= (k + (1. - k) * (1. - exp(-(m - k) / (1. - k)))) / m;
  return c;
}
float crease(float v, float wide) { return sign(v) * exp(-abs(v) / wide); }
float height(vec2 uv) { return texture2D(tHeight, vec2(uv.x, 1. - uv.y)).r; }

void main() {
  bool back = uBack > .5;
  vec2 uv = back ? vec2(1. - vUv.x, vUv.y) : vUv;             // the same place, seen from the front
  vec2 p = (vUv - .5) * uSize, m = (uv - .5) * uSize;         // in millimeters from the middle
  vec2 q = abs(p) - uSize * .5 + uRound;
  float out_ = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRound, w = max(fwidth(out_), 1e-4), a = 1. - smoothstep(-w, 0., out_);
  if (a <= 0.) discard;
  vec3 ink = lin(texture2D(tFront, vec2(uv.x, 1. - uv.y)).rgb);

  // Nothing that has been handled is perfectly flat.
  vec2 g = (vec2(noise2(m * .011 + 3.1), noise2(m * .011 + 17.7)) - .5) * .20;
  float grain = noise2(m * 3.7) * .6 + noise2(m * 9.1) * .4;
  if (uStuff == TABLET) g = vec2(0.);
  if (uStuff == PHOTO) g *= .55;
  if (uStuff == FILM) g = g * .5 + vec2(.05 * m.x / uSize.x, 0.);
  if (uStuff == CARD) g *= .10;
  if (uStuff == NEWS) {                                       // folded twice, and read
    g += vec2(crease(m.x, 20.) * .13, crease(m.y, 17.) * -.11) + (vec2(noise2(m * .045 + 9.), noise2(m * .045 + 31.)) - .5) * .13;
  }
  if (uStuff == PAPER) g.y += crease(m.y - uSize.y / 6., 15.) * .09 - crease(m.y + uSize.y / 6., 15.) * .09;   // came in an envelope
  if (uStuff == BOOKLET) g.x -= crease(m.x, 13.) * .30;
  if (uStuff == CARD && !back) {
    vec2 e = vec2(.09, 0.) / uSize.x * vec2(1., 1.); float r = uSize.x / uSize.y;
    g += vec2(height(uv - e) - height(uv + e), height(uv - e.yx * r) - height(uv + e.yx * r)) * 1.5;
  }
  vec3 n = normalize(vec3(g.x, back ? -g.y : g.y, 1.));
  vec3 P = uRot * vec3(p / uSize.x * 2., 0.), N = uRot * n, V = normalize(vec3(0., 0., uEye) - P), R = reflect(-V, N);
  float fres = pow(1. - sat(dot(N, V)), 5.);
  vec3 L = uHand - P; float ld = length(L); L /= ld;
  float hand = uHandOn * 1.1 / (1. + ld * ld * 1.5);

  // A lamp on the upper left, and the light the pointer carries.
  vec3 l = normalize(vec3(-5.8, 6., 9.9) - P); float ndl = sat(dot(N, l));
  vec3 light = uFill * (1. + .15 * N.y) + uKey * ndl * .80 + vec3(1., .97, .92) * hand * sat(dot(N, L)) * .42;
  vec3 room = world(R, 1.1);
  float spark = pow(sat(dot(R, l)), 900.) * 9. + pow(sat(dot(R, l)), 60.) * .22 + pow(sat(dot(N, normalize(L + V))), 120.) * hand * .5;
  vec3 c;

  if (uStuff == TABLET && !back) {
    // Black glass with a lit screen behind it, in a thin frame of aluminum.
    float frame = smoothstep(-1.5, -1.0, out_);
    c = ink * .80 + room * (.040 + .75 * fres) + spark * .5;
    c = mix(c, vec3(.42, .43, .45) * light * 1.1 + world(R, 3.5) * .45, frame);
  } else if (uStuff == TABLET) {
    // Blasted aluminum: it smears whatever it reflects.
    vec3 soft = vec3(0.); for (int i = -1; i <= 1; i++) soft += world(normalize(R + vec3(float(i) * .22, float(i) * .13, 0.)), 5.);
    soft *= .333; c = (mix(soft, vec3(dot(soft, vec3(.3, .6, .1))), .5) * .60 + light * .62) * vec3(.80, .815, .84) * (.975 + .05 * grain) + vec3(1., .98, .95) * pow(sat(dot(R, l)), 14.) * .28;
    float eye = length(p - vec2(uSize.x * .5 - 13., uSize.y * .5 - 13.));                // the camera
    c = mix(c, c * .62, smoothstep(6.6, 6.2, eye)); c = mix(c, vec3(.012, .013, .018) + room * .10 + vec3(.05, .07, .16) * smoothstep(2.6, .4, eye), smoothstep(5.2, 4.9, eye));
  } else if (uStuff == FILM) {
    // Film is as clear as its picture is bright: the panel of light it lies on shows through the bones.
    float clear = pow(dot(ink, vec3(.3, .6, .1)), .80);
    c = vec3(.012, .018, .030) + vec3(.90, .97, 1.04) * clear * mix(clear, 1., .55) + world(R, 2.6) * (.020 + .70 * fres) + spark * .5;
  } else {
    vec3 sheet = uStuff == NEWS ? vec3(.80, .755, .66) : uStuff == CARD ? vec3(.008, .011, .026) : uStuff == PHOTO ? vec3(.86, .87, .875) : vec3(.90, .895, .87);
    float behind = uStuff == NEWS ? .16 : uStuff == PAPER ? .07 : 0.;            // print that shines through from the other side
    vec3 base = back ? sheet * mix(vec3(1.), sat(ink / max(max(ink.r, max(ink.g, ink.b)), .001) * dot(ink, vec3(.33)) * 1.3), behind) : ink;
    c = base * light * (.965 + .07 * grain);
    if (uStuff == NEWS || uStuff == PAPER) c += base * uKey * sat(-dot(N, l)) * .22;                                        // thin enough to glow against the light
    if (uStuff == PHOTO && !back) c += room * (.026 + .70 * fres) + spark * .5;
    else c += room * .018 * (1. + 6. * fres);
    if (uStuff == BOOKLET) c *= 1. - .16 * exp(-abs(m.x) / 5.);
  }
  c = expose(c);
  gl_FragColor = vec4(srgb(c) * a, a);
}`;

/** The lamp over the bench, and the one on the desk in the evening. key: its light; fill: what comes back from the room;
    room: how much of the room is seen in whatever shines; hand: how strong the light of the pointer is. */
const LIGHTS = {
  bench: { key: [1.0, 0.965, 0.905], fill: [0.105, 0.112, 0.135], room: [0.27, 0.27, 0.29], hand: 0.7 },
  evening: { key: [1.0, 0.872, 0.725], fill: [0.056, 0.062, 0.08], room: [0.10, 0.09, 0.088], hand: 0.3 },
};

/** One WebGL context shared by every thing; results are copied into each face's own canvas. */
export class Painter {
  constructor() {
    ColorManagement.enabled = false;
    const r = new WebGLRenderer({ alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'high-performance' });
    r.outputColorSpace = LinearSRGBColorSpace;
    r.setClearColor(0x000000, 0);
    r.setPixelRatio(1);
    this.gl = r;
    this.w = this.h = 0;
    this.pass = new Pass(FRAG, {
      tFront: { value: null }, tHeight: { value: null }, tEnv: { value: null }, uRot: { value: new Matrix3() }, uSize: { value: new Vector2() }, uRound: { value: 1 }, uStuff: { value: 0 },
      uKey: { value: new Vector3() }, uFill: { value: new Vector3() }, uRoom: { value: new Vector3() }, uHand: { value: new Vector3(0, 0, 2) },
      uBack: { value: 0 }, uEye: { value: 5 }, uHandOn: { value: 0 },
    }, { transparent: true, premultipliedAlpha: true });
  }

  /** Fetches the room that everything reflects, and compiles the shader off the main thread. */
  async prepare() {
    const [t] = await Promise.all([photograph('studio/env-loft.webp'), this.pass.compile(this.gl)]);
    t.wrapS = RepeatWrapping;
    this.pass.u.tEnv.value = t;
    return this;
  }

  size(w, h) {
    if (w <= this.w && h <= this.h) return;
    this.w = Math.max(w, this.w);
    this.h = Math.max(h, this.h);
    this.gl.setSize(this.w, this.h, false);
  }

  paint(canvas, thing, yaw, back, hand, eye, light) {
    const u = this.pass.u, { spec, tex, pitch } = thing, w = canvas.width, h = canvas.height;
    u.tFront.value = tex.front;
    u.tHeight.value = tex.height || tex.front;
    u.uSize.value.set(...spec.size);
    u.uRound.value = spec.round;
    u.uStuff.value = STUFF.indexOf(spec.stuff);
    u.uBack.value = back ? 1 : 0;
    u.uEye.value = eye;
    u.uHand.value.copy(hand);
    u.uHandOn.value = hand.on * light.hand;
    u.uKey.value.set(...light.key);
    u.uFill.value.set(...light.fill);
    u.uRoom.value.set(...light.room);
    // Same order as the CSS transform: rotateX(pitch) rotateY(yaw). CSS has y pointing down.
    const a = back ? yaw + Math.PI : yaw;
    const ca = Math.cos(a), sa = Math.sin(a), cp = Math.cos(-pitch), sp = Math.sin(-pitch);
    u.uRot.value.set(ca, 0, sa, sp * sa, cp, -sp * ca, -cp * sa, sp, cp * ca);
    this.gl.setViewport(0, 0, w, h);
    this.gl.clear();
    this.pass.render(this.gl, null);
    const g = canvas.getContext('2d');
    g.clearRect(0, 0, w, h);
    g.drawImage(this.gl.domElement, 0, this.gl.domElement.height - h, w, h, 0, 0, w, h);
  }
}

const TAU = Math.PI * 2;
const near = (v, step) => Math.round(v / step) * step;
const COME = 110, GO = 220;          // ms of patience, so that crossing the table does not turn everything on the way

class Thing {
  constructor(el, spec, table) {
    this.el = el;
    this.table = table;
    this.spec = spec;
    this.box = el.querySelector('.turn-box');
    this.body = el.querySelector('.turn-body');
    this.front = el.querySelector('.turn-front');
    this.back = el.querySelector('.turn-back');
    this.shadows = [15, 0].map((least) => { const i = document.createElement('i'); el.querySelector('.turn-shadow').append(i); return { i, least }; });      // the wide one and the tight one
    this.zone = el.matches('.project') ? el : this.box;      // the text of a project belongs to it
    this.over = false;               // the pointer is on it
    this.near = false;               // without a mouse: far enough up the screen to be read
    this.was = false;                // whether anyone was interested when that was last looked into
    this.side = 1;                   // the side the pointer came to: 1 right, -1 left
    this.dir = 1;                    // the edge that was pushed away last, in the same way
    this.turned = -1e4;
    this.canvas = [document.createElement('canvas'), document.createElement('canvas')];
    this.canvas.forEach((c) => c.setAttribute('aria-hidden', 'true'));
    this.front.append(this.canvas[0]);
    this.back.prepend(this.canvas[1]);
    this.yaw = this.vel = this.goal = 0;
    this.pitch = this.pitchGoal = 0;
    this.lean = this.leanGoal = 0;
    this.lift = 0;
    this.damp = 11.4;
    this.seen = this.visible = false;
    this.tex = null;
    this.drag = null;
    this.edges = [];
    this.bind();
    this.state();
  }

  get flipped() { return Math.abs(Math.round(this.goal / Math.PI)) % 2 === 1; }

  /** Fetches what is printed on it, when it is about to be needed. */
  async load() {
    if (this.loading) return;
    this.loading = true;
    try {
      const { front, height } = this.spec, [a, b] = await Promise.all([photograph(`things/${front}.webp`), height ? photograph(`things/${height}.webp`) : null]);
      a.anisotropy = 8;
      await this.table.next();
      this.tex = { front: a, height: b };
      // Painted once on both sides before anyone sees it, so that nothing has to be set up while it swings into view.
      if (!this.visible && !this.seen) {
        this.rect = this.box.getBoundingClientRect();
        for (const yaw of [-Math.PI, 0]) { this.yaw = yaw; this.draw(); }
      }
      this.table.wake();
    } catch (e) { console.error(e); }              // the plain picture stays
  }

  state() { this.el.classList.toggle('is-flipped', this.flipped); }

  /** Is anyone interested in its back? Someone who points at it, tabs to it, scrolls to it or selects text on it. */
  get wanted() {
    const a = document.activeElement, s = getSelection();
    return this.over || this.near || (this.el.contains(a) && a.matches(':focus-visible')) || (!!s && !s.isCollapsed && this.back.contains(s.anchorNode));
  }

  /** Turns it over when someone takes an interest, and back when nobody does any more. */
  check(wait = 0) {
    clearTimeout(this.timer);
    this.timer = setTimeout(() => {
      const w = this.wanted;
      if (this.drag || w === this.was) return;
      this.was = w;
      if (this.hold) { this.hold = false; this.state(); }        // it has not swung round yet, and need not
      else if (w !== this.flipped) this.turn(w ? this.side : -this.dir);
    }, wait);
  }

  /** The side of it that a place on the screen is on. */
  sideOf(x) { const r = this.box.getBoundingClientRect(); return x < r.left + r.width / 2 ? -1 : 1; }

  /** Is this place on the screen on it, or on its text? */
  has(x, y) { const r = this.zone.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }

  /** Without a mouse, things turn over on their way up the screen. The business card waits for a tap. */
  pass() {
    if (this.zone === this.box) return;
    const r = this.box.getBoundingClientRect(), up = (r.top + r.height / 2) / innerHeight < (this.near ? 0.62 : 0.5);
    if (up !== this.near) { this.near = up; this.side = 1; this.check(); }
  }

  /** dir: +1 pushes the right edge away, -1 the left. */
  turn(dir = 1, kick = 5) {
    this.dir = dir;
    this.damp = 11.4;
    this.goal = near(this.goal, Math.PI) + dir * Math.PI;
    if (this.table.reduced) this.yaw = this.goal;
    else this.vel += dir * kick;
    this.turned = performance.now();
    this.state();
    this.table.wake();
  }

  bind() {
    const s = this.box, el = this.el;
    // Whoever comes by keyboard needs something to stop at.
    if (this.zone === el && !el.querySelector('a[href]')) { el.tabIndex = 0; el.setAttribute('aria-label', el.querySelector('h3').textContent.trim()); }
    el.addEventListener('focusin', () => { this.side = 1; this.check(); });
    el.addEventListener('focusout', () => this.check(60));
    s.addEventListener('pointerdown', (e) => {
      // With a mouse the text on the back can be selected. Everything else is there to be taken hold of.
      if (e.button || e.target.closest(e.pointerType === 'touch' ? 'a, button' : 'a, button, li, p')) return;
      this.drag = { id: e.pointerId, x: e.clientX, y: e.clientY, yaw: this.yaw, t: e.timeStamp, from: e.timeStamp, moved: 0, v: 0 };
    });
    const move = (e) => {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.x;
      if (d.moved < 6 && Math.abs(dx) >= 6) { s.setPointerCapture?.(d.id); this.hold = false; }
      d.moved = Math.max(d.moved, Math.abs(dx));
      if (d.moved < 6 || this.table.reduced) return;
      const next = d.yaw + (dx / this.w) * Math.PI * 1.05;
      const dt = Math.max(1, e.timeStamp - d.t) / 1000;
      d.v += ((next - this.yaw) / dt - d.v) * 0.45;
      d.t = e.timeStamp;
      this.yaw = next;
      this.vel = 0;
      this.table.wake();
    };
    const up = (e) => {
      const d = this.drag;
      if (!d || e.pointerId !== d.id) return;
      this.drag = null;
      if (e.type === 'pointercancel') this.goal = near(this.yaw, Math.PI);
      else if (d.moved < 6) this.tap(e, d);
      else if (!this.table.reduced) {
        const speed = e.timeStamp - d.t > 90 ? 0 : Math.max(-26, Math.min(26, d.v));
        this.vel = speed;
        this.damp = 8.6;
        this.goal = near(this.yaw + speed * 0.32, Math.PI);
        this.dir = Math.sign(this.goal - d.yaw) || this.dir;
      }
      this.state();
      this.table.wake();
      // It stays the way it was left for as long as the pointer is on it.
      if (this.over && !this.has(e.clientX, e.clientY)) this.over = false;
      this.check(GO);
    };
    s.addEventListener('pointermove', move);
    s.addEventListener('pointerup', up);
    s.addEventListener('pointercancel', up);
    s.addEventListener('dragstart', (e) => e.preventDefault());
  }

  /** A tap turns it the other way. So does a click, unless the pointer has only just turned it by coming here. */
  tap(e, d) {
    if (e.pointerType !== 'touch' && this.flipped && performance.now() - this.turned < 700) return;
    if (e.pointerType === 'touch' && (e.timeStamp - d.from > 500 || (this.flipped && String(getSelection() ?? '').length))) return;     // selecting text
    clearTimeout(this.timer);
    this.was = this.wanted;
    if (this.hold) this.hold = false; else this.turn(this.sideOf(e.clientX));
  }

  resize(pr) {
    const { size, thick = 0, round } = this.spec;
    this.w = this.box.clientWidth;
    this.h = this.box.clientHeight;
    // The notes on the back must fit at any width. What is too long for the two pages of the booklet would run into a third column.
    const l = this.back.querySelector('.turn-label'), full = () => l.scrollHeight > l.clientHeight + 1 || l.scrollWidth > l.clientWidth + 40;
    l.style.fontSize = '';
    for (let s = parseFloat(getComputedStyle(l).fontSize) - 0.5; s >= 10 && full(); s -= 0.5) l.style.fontSize = `${s}px`;
    const w = Math.max(2, Math.min(1400, Math.round(this.w * pr))), h = Math.max(2, Math.round((w * size[1]) / size[0]));
    if (this.canvas[0].width !== w || this.canvas[0].height !== h) for (const c of this.canvas) { c.width = w; c.height = h; }
    // What is thick gets its sides from a stack of outlines, one behind the other.
    const px = this.w / size[0], deep = (this.deep = thick * px), n = deep < 1 ? 0 : Math.ceil(deep);
    if (this.edges.length !== n) {
      for (const e of this.edges) e.remove();
      this.edges = Array.from({ length: n }, () => { const e = document.createElement('i'); e.className = 'turn-edge'; this.body.prepend(e); return e; });
    }
    this.edges.forEach((e, i) => {
      const k = n < 2 ? 0 : (i / (n - 1)) * 2 - 1, inset = this.spec.stuff === 'tablet' ? (1 - Math.sqrt(1 - 0.92 * k * k)) * deep * 0.42 : 0;
      e.style.cssText = `inset:${inset.toFixed(2)}px;border-radius:${(round * px).toFixed(1)}px;transform:translateZ(${((k * (deep - 0.6)) / 2).toFixed(2)}px)`;
    });
    // Never both sides in one plane, however thin it is: the browser could not tell which of them the pointer is on.
    const off = `translateZ(${Math.max(deep / 2, 0.6).toFixed(2)}px)`;
    this.front.style.transform = off;
    this.back.style.transform = `rotateY(180deg) ${off}`;
    return [w, h];
  }

  /** Swing over from its back the first time it is seen, unless its back is what is wanted. */
  enter(delay) {
    this.seen = true;
    if (this.table.reduced || this.flipped) return;
    this.delay = delay;
    this.yaw = -Math.PI * 1.04;
    this.goal = -Math.PI;
    this.hold = true;
  }

  /**
   * The shadow of a flat thing: a rectangle `a` times as wide, slanted by `b`, blurred by `soft`. Blurring it anew in every
   * frame would keep the graphics card busy, so a picture of a blurred edge (soft.webp, 5 blurs wide) is laid around it.
   */
  cast(a, b, x, y, soft) {
    const wide = Math.abs(a) * this.w, q = (this.w * this.w) / 12;
    for (const { i, least } of this.shadows) {
      const v = Math.hypot(soft, least) ** 2, t = v / (q * a * a + v);         // t: how much of the slant is lost in the blur
      const h = 5 * Math.sqrt(v), u = 5 * Math.sqrt(v + b * b * q * t);
      i.style.inset = `0 ${((this.w - wide) / 2).toFixed(1)}px`;
      i.style.borderImageWidth = `${u.toFixed(1)}px ${h.toFixed(1)}px`;
      i.style.borderImageOutset = `${(u / 2).toFixed(1)}px ${(h / 2).toFixed(1)}px`;
      i.style.transform = `matrix(1, ${((b * a * q) / (q * a * a + v)).toFixed(4)}, 0, 1, ${x.toFixed(1)}, ${y.toFixed(1)})`;
      i.style.opacity = ((least ? 0.5 : 0.72) * (1 - this.lift * 0.45) * Math.tanh((2.12 * wide) / h)).toFixed(3);
    }
  }

  update(dt) {
    if (this.hold) {
      this.delay -= dt;
      if (this.delay <= 0 && this.tex) { this.hold = false; this.goal = 0; this.vel = 3; this.damp = 8.6; }
    }
    if (!this.drag || this.drag.moved < 6) {
      // An underdamped torsion spring: it overshoots a little and settles.
      const steps = Math.max(1, Math.ceil(dt / 0.008));
      const h = dt / steps;
      for (let i = 0; i < steps; i++) {
        this.vel += (-(this.yaw - this.goal) * 66 - this.vel * this.damp) * h;
        this.yaw += this.vel * h;
      }
    }
    const k = 1 - Math.exp(-dt * 9);
    const reading = this.flipped;
    this.pitch += ((reading ? 0 : this.pitchGoal) - this.pitch) * k;
    this.lean += ((reading ? 0 : this.leanGoal) - this.lean) * k;
    const side = Math.max(Math.abs(Math.sin(this.yaw)), Math.min(1, Math.hypot(this.lean, this.pitch) * 1.6) * 0.5);
    this.lift += (side - this.lift) * k;
    const still = !this.drag && !this.hold && Math.abs(this.vel) < 0.004 && Math.abs(this.yaw - this.goal) < 0.0008 && Math.abs(side - this.lift) < 0.002
      && Math.abs(this.pitch - (reading ? 0 : this.pitchGoal)) < 0.0006 && Math.abs(this.lean - (reading ? 0 : this.leanGoal)) < 0.0006;
    if (still) {
      this.yaw = this.goal = near(this.goal, Math.PI) % TAU;
      this.vel = 0;
    }
    return !still;
  }

  draw() {
    const yaw = this.yaw + this.lean, { w, table } = this;
    this.body.style.transform = `translateZ(${(this.lift * 60).toFixed(2)}px) rotateX(${this.pitch.toFixed(5)}rad) rotateY(${yaw.toFixed(5)}rad)`;
    // Light from the upper left. The higher a thing is lifted off the bench, the further and softer its shadow.
    const sx = 0.62, sy = 0.86, off = 2 + this.deep * 0.8 + this.lift * 54, s = Math.sin(yaw);
    this.cast(Math.cos(yaw) - s * sx * 0.5, -s * sy * 0.42, sx * off, sy * off, 1.6 + this.deep * 0.22 + 9 * this.lift);
    if (!this.tex) return;
    const r = this.rect;
    // The pointer (or, on a phone, the scroll position) carries a light across the bench.
    const lx = ((table.at.x - (r.left + r.width / 2)) / r.width) * 2, ly = (-(table.at.y - (r.top + r.height / 2)) / r.width) * 2;
    table.hand.set(lx, ly, 0.75);
    table.hand.on = table.at.on;
    const facing = Math.cos(yaw) >= 0;
    table.painter.paint(this.canvas[facing ? 0 : 1], this, yaw, !facing, table.hand, (1500 / w) * 2, table.light);
    if (!this.lit) { this.lit = true; this.el.classList.add('is-lit'); }
  }
}

export class Tabletop {
  /** things: map from data-thing to what it is, see gl/things.js. light: one of LIGHTS. */
  constructor(root, things, painter, { reduced = false, pixelRatio = 1.5, light = 'bench' } = {}) {
    this.root = root;
    this.reduced = reduced;
    this.pr = pixelRatio;
    this.painter = painter;
    this.light = LIGHTS[light];
    this.hand = new Vector3();
    this.at = { x: innerWidth * 0.5, y: innerHeight * 0.3, on: 0.6 };      // where the light of the pointer is
    this.things = [...root.querySelectorAll('[data-thing]')].map((el) => new Thing(el, things[el.dataset.thing], this));
    this.awake = 0;
    root.classList.add('is-live');

    const near_ = new IntersectionObserver((list) => {
      for (const it of list) if (it.isIntersecting) { near_.unobserve(it.target); this.things.find((q) => q.box === it.target).load(); }
    }, { rootMargin: '90% 0px' });
    this.io = new IntersectionObserver((list) => {
      for (const it of list) {
        const t = this.things.find((q) => q.box === it.target);
        t.visible = it.isIntersecting;
        if (it.isIntersecting && !t.seen && it.intersectionRatio > 0.2) t.enter(0.08 + (this.things.indexOf(t) % 2) * 0.14);
      }
      this.wake();
    }, { rootMargin: '15% 0px', threshold: [0, 0.25] });
    for (const t of this.things) { near_.observe(t.box); this.io.observe(t.box); }

    root.addEventListener('pointermove', (e) => {
      if (e.pointerType === 'touch') return;
      const { x, y } = this.at, moved = e.clientX !== x || e.clientY !== y;
      Object.assign(this.at, { x: e.clientX, y: e.clientY, on: 1 });
      // Only a pointer that moves means something. One that things are scrolled past does not.
      if (moved && !this.things.some((t) => t.drag)) this.point(this.things.find((t) => t.zone.contains(e.target)));
      for (const t of this.things) {
        const r = t.rect;
        if (!r) continue;
        const nx = (e.clientX - (r.left + r.width / 2)) / r.width, ny = (e.clientY - (r.top + r.height / 2)) / r.height;
        const over = Math.abs(nx) < 0.53 && Math.abs(ny) < 0.55 && !this.reduced;
        t.leanGoal = over ? nx * 0.32 : 0;
        t.pitchGoal = over ? ny * 0.2 : 0;
      }
      this.wake();
    }, { passive: true });
    root.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'touch') return;
      this.point(null);
      for (const t of this.things) { t.leanGoal = 0; t.pitchGoal = 0; }
      this.wake();
    });
    document.addEventListener('selectionchange', () => { for (const t of this.things) if (t.was) t.check(GO); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') for (const t of this.things) if (t.flipped && !t.hold) t.turn(-t.dir); });
    this.resize();
  }

  /** The pointer is on this thing now, or on none of them. */
  point(now) {
    for (const t of this.things) {
      if (t.over === (t === now)) continue;
      t.over = t === now;
      if (t.over) t.side = t.sideOf(this.at.x);
      t.check(t.over ? COME : GO);
    }
  }

  wake() { this.awake = 0.5; }

  /** Lets one thing at a time through, each in a frame of its own: handing a picture to the graphics card takes a moment. */
  next() { return (this.line = (this.line ?? Promise.resolve()).then(() => new Promise(requestAnimationFrame))); }

  resize(pr = this.pr) {
    this.pr = pr;
    for (const t of this.things) this.painter.size(...t.resize(pr));
    this.wake();
  }

  /** Called on scroll. Without a mouse, scrolling is what moves the light and turns things over. */
  scrolled(touch) {
    if (touch) {
      Object.assign(this.at, { on: 0.9, x: innerWidth * (0.5 + 0.45 * Math.sin(scrollY / 170)), y: innerHeight * 0.42 });
      for (const t of this.things) t.pass();
    } else if (this.things.some((t) => t.over && !t.drag && !t.has(this.at.x, this.at.y))) this.point(null);
    this.wake();
  }

  /** Draws whatever moves. */
  update(dt) {
    if (this.awake <= 0) return;
    this.awake -= dt;
    for (const t of this.things) {
      if (!t.visible) continue;
      t.rect = t.box.getBoundingClientRect();
      if (t.update(dt)) this.awake = 0.5;
      t.draw();
    }
  }
}
