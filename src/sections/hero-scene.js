// The opening: a workbench with the things of five fields on it, shown twice. Once as a camera
// sees it, once as a model does. The liquid (fx/liquid.js) decides which one each pixel shows.
//
// Five close-ups follow, one for each field. Scrolling pulls a wave up the screen: ahead of it
// is the old photograph, behind it the new one, and inside it what the model makes of both.
import { NearestFilter, Vector2, Vector4 } from 'three';
import { picture } from '../core/files.js';
import { Pass } from '../core/pass.js';
import { Liquid } from '../fx/liquid.js';
import { texture } from '../gl/cutout.js';
import { COMMON } from '../gl/glsl.js';
import { BOXES, NAMES } from './bench.js';
import { Labels } from './labels.js';

export const FIELDS = ['vehicles', 'energy', 'health', 'finance', 'security'];

// The bench in millimeters, as much of it as the pictures show; y runs down.
const BENCH = {
  wide: { x: -330, y: -60, w: 1580, h: 860, things: 510 },
  tall: { x: -60, y: -420, w: 720, h: 1600, things: 384 },
};
const CLOSE = { wide: [2400, 1350], tall: [1200, 2200] };

// Where the lens goes when nobody moves it: places in the picture, as shares of its width and height.
const SPOTS = {
  wide: [
    [[[0.6, 0.745], [0.69, 0.745], [0.668, 0.5]], [[0.58, 0.27], [0.574, 0.455]], [[0.69, 0.27], [0.755, 0.3]], [[0.83, 0.76], [0.845, 0.9]], [[0.875, 0.61], [0.82, 0.53]]],
    [[0.55, 0.245], [0.72, 0.245], [0.69, 0.7], [0.45, 0.88]],
    [[0.785, 0.36], [0.59, 0.77], [0.81, 0.72]],
    [[0.58, 0.88], [0.83, 0.87], [0.81, 0.44]],
    [[0.56, 0.4], [0.74, 0.32], [0.5, 0.72]],
    [[0.71, 0.4], [0.55, 0.82], [0.75, 0.79]],
  ],
  tall: [
    [[[0.24, 0.842], [0.42, 0.842], [0.37, 0.72]], [[0.18, 0.605], [0.15, 0.71]], [[0.42, 0.6], [0.55, 0.6]], [[0.72, 0.87], [0.7, 0.93]], [[0.79, 0.785], [0.68, 0.75]]],
    [[0.33, 0.225], [0.72, 0.225], [0.5, 0.4], [0.22, 0.48]],
    [[0.62, 0.25], [0.3, 0.43], [0.7, 0.42]],
    [[0.32, 0.47], [0.72, 0.475], [0.72, 0.22]],
    [[0.3, 0.33], [0.55, 0.25], [0.18, 0.42]],
    [[0.52, 0.285], [0.3, 0.47], [0.7, 0.45]],
  ],
};

// The field each thing belongs to.
const FIELD = {};
['radar camera us1 us2 plate caliper', 'gpu c18650 c26650 c21700 coin0 coin1 coin2 pole', 'panel steth scope vial slide', 'form paper pen lens', 'news redact tablet']
  .forEach((list, i) => { for (const n of list.split(' ')) FIELD[n] = i; });
const INK = ['#0a226b', '#6b3300', '#6f0a10', '#05432f', '#2a1780'];       // and the dark ink of that field in the drawings

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
export const wide = (w, h) => w / h > 1.1;

/**
 * Hangs a picture on a screen of w by h: [left, top, width, height] in CSS pixels.
 * n: 0 for the bench, 1 to 5 for the close-ups. foot: where the text above the bench ends, on a tall screen.
 */
export function hang(w, h, n, foot = 0) {
  if (wide(w, h)) {
    if (n) {
      const [a, b] = CLOSE.wide, s = Math.max(w / a, h / b);
      return [(w - a * s) * 0.35, (h - b * s) / 2, a * s, b * s];
    }
    // Everything on the bench is in view, and its left edge a little before the middle: the text has the rest.
    const b = BENCH.wide, s = Math.max(Math.min(h / 820, w / 1278), w / b.w, h / b.h), see = w / s, tall = h / s;
    const x = Math.max(b.x, Math.min(b.x + b.w - see, b.things - 0.44 * see)), y = clamp(372 - tall / 2, b.y, b.y + b.h - tall);
    return [(b.x - x) * s, (b.y - y) * s, b.w * s, b.h * s];
  }
  if (n) {
    const [a, b] = CLOSE.tall, s = Math.max(w / a, h / b);
    return [(w - a * s) / 2, 0, a * s, b * s];
  }
  // The empty bench above the things has to hold the text: where it is too short, the picture is a little larger.
  const b = BENCH.tall, s = Math.max(w / b.w, h / b.h, (foot + 16) / (b.things - b.y)), y = clamp(b.things - (foot + 16) / s, b.y, b.y + b.h - h / s);
  return [(w - b.w * s) / 2, (b.y - y) * s, b.w * s, b.h * s];
}

/** Where the liquid is: field() is above CUT. The names on the pictures ask the same question. */
const LIQUID = /* glsl */ `
uniform sampler2D tDye; uniform vec4 uText; uniform vec2 uFront; uniform float uTime, uAspect, uGuard, uNav;
const float CUT = .30, WAVE = .46;

// The liquid keeps off the text and the navigation, so that both stay readable.
float below(vec2 uv) { return smoothstep(uNav, uNav + .06, 1. - uv.y); }
float guard(vec2 uv) {
  vec2 p = (uv - uText.xy) * vec2(uAspect, 1.);
  float d = length(max(abs(p) - uText.zw, 0.)), a = atan(p.y, p.x), edge = .010 * sin(a * 5. + uTime * .7) + .007 * sin(a * 9. - uTime * 1.1);
  return mix(1., smoothstep(.012, .085, d + edge) * below(uv), uGuard);
}
// How far above the middle of the wave a point is, in screen heights.
float rise(vec2 uv) {
  float x = uv.x * uAspect;
  return uv.y - uFront.x + (noise2(vec2(x * 1.7 + 3., uTime * .16)) - .5) * .20 + (noise2(vec2(x * 4.3, uTime * .33 + 9.)) - .5) * .075 + .022 * sin(x * 2.3 + uTime * .5);
}
float field(vec2 uv) {
  float d = texture2D(tDye, uv).x * guard(uv);
  // The wave is a pool as well, with an edge above and one below.
  return uFront.y > 0. ? max(d, clamp(CUT + (uFront.y * WAVE * .5 - abs(rise(uv))) * 3.4, 0., 1.) * below(uv)) : d;
}
`;

const COMPOSITE = /* glsl */ `
precision highp float;
${COMMON}
${LIQUID}
#define THINGS ${NAMES.length + 1}
uniform sampler2D tPhotoA, tPlanA, tPhotoB, tPlanB, tIds;
uniform vec4 uRectA, uRectB, uLod, uBench, uBox[THINGS];
uniform vec2 uDyeTexel;
uniform float uBuild, uFade, uBeside, uMix, uDone[THINGS];
varying vec2 vUv;
vec2 at(vec2 uv, vec4 r) { return (vec2(uv.x, 1. - uv.y) - r.xy) / r.zw; }
// soft: how far out of focus, in halvings of the picture.
vec3 photo(vec2 uv, float over, float soft) { return mix(textureLod(tPhotoA, at(uv, uRectA), uLod.x + soft).rgb, textureLod(tPhotoB, at(uv, uRectB), uLod.z + soft).rgb, over); }
float rule(float v, float s, float w, float f) { float d = abs(fract(v / s - .5) - .5) * s; return clamp(w / 2. / f + .5 - d / f, 0., 1.); }
// Squared paper, the same as in the picture: a line every ten millimeters, a stronger one every fifty.
vec3 paper(vec2 t, float f) {
  vec2 mm = uBench.xy + t * uBench.zw;
  float a = max(rule(mm.x, 10., .35, f), rule(mm.y, 10., .35, f)) * .45, b = max(rule(mm.x, 50., .5, f), rule(mm.y, 50., .5, f));
  return mix(vec3(.969, .973, .965), vec3(.831, .859, .886), max(a, b));
}
vec3 plan(vec2 uv, float over, float f) {
  vec2 t = at(uv, uRectA);
  vec3 c = mix(textureLod(tPlanA, t, uLod.y).rgb, textureLod(tPlanB, at(uv, uRectB), uLod.w).rgb, over);
  if (uBuild > 0.) {
    // Things appear one after another, each from its upper left.
    int id = int(texelFetch(tIds, ivec2(clamp(t, 0., .9999) * vec2(textureSize(tIds, 0))), 0).r * 31.875 + .5);
    vec4 b = uBox[id];
    vec2 q = (t - b.xy) / max(b.zw - b.xy, 1e-4), mm = t * uBench.zw;
    float front = uDone[id] * 1.5 - .06 - (q.x * .62 + q.y * .38 + (noise2(mm * .16) - .5) * .05 - (noise2(mm * .7) - .5) * .012);
    if (id > 0 && uDone[id] < .999) c = mix(paper(t, f), c, smoothstep(0., .006, front));
    if (id == 0) c = paper(t, f);
  }
  return c;
}
void main() {
  float d = field(vUv);
  vec2 e = uDyeTexel * 1.5;
  vec2 g = vec2(field(vUv + vec2(e.x, 0.)) - field(vUv - vec2(e.x, 0.)), field(vUv + vec2(0., e.y)) - field(vUv - vec2(0., e.y)));
  float w = max(fwidth(d), .004), mm = fwidth(vUv.x) / uRectA.z * uBench.z;
  float open = smoothstep(CUT - w, CUT + w, d) * uFade;
  // Below the middle of the wave everything belongs to the next picture.
  float over = uFront.y > 0. ? smoothstep(.014, -.014, rise(vUv)) : uMix;
  // The lip of the liquid: a narrow band either side of the cut that bends the view.
  float band = d - CUT;
  float lip = exp(-pow(band / .125, 2.));
  vec2 n = g / (length(g) + .02);
  vec2 bend = -n * lip * .016 * vec2(1. / uAspect, 1.);
  float away = (1. - vUv.y) / max(uNav, .0001);
  vec3 col = photo(vUv + bend * 1.25, over, 5.5 * (1. - smoothstep(.62, 1.9, away)));
  // A little deeper behind the text. Behind the menu the picture is out of focus and falls into shade, bright things most of all, so that nothing runs through the words.
  col *= mix(1., mix(.58, 1., smoothstep(.02, .50, vUv.x)), uBeside);
  col *= mix(.44, 1., smoothstep(.4, 2.2, away));
  col *= min(1., mix(.15, 1., smoothstep(.62, 1.9, away)) / max(max(col.r, max(col.g, col.b)), .001));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .014;
  if (open > .001) {
    vec3 c = plan(vUv + bend * .5, over, mm);
    // Thickness: the photograph casts a soft shadow onto the drawing beneath it.
    c *= 1. - .30 * exp(-max(band, 0.) / .055) * step(0., band);
    col = mix(col, c, open);
  }
  // Surface light catching the raised rim.
  float rim = exp(-pow((band + .045) / .036, 2.)) * smoothstep(.0, .06, length(g)) * uFade;
  float hi = pow(sat(dot(n, normalize(vec2(-.5, .85))) * .5 + .5), 5.);
  col += rim * (hi * vec3(.88, .94, 1.) * .70 + .05) * (1. - open);
  gl_FragColor = vec4(col, 1.);
}`;

export class HeroScene {
  /** lite: a coarser liquid, and fewer pictures in memory, for phones. small: the smaller pictures of the bench. */
  constructor(gl, { lite = false, small = lite } = {}) {
    this.gl = gl;
    this.lite = lite;
    this.small = small;
    this.time = 0;
    this.stop = 0;             // which picture is up, 0 to 5
    this.wave = 0;             // how far the wave that brings the next one has come
    this.guard = 1;            // 1 keeps the liquid off the text
    this.still = false;        // pictures fade into each other instead
    this.foot = 0;
    this.pictures = new Map();
    this.done = new Array(NAMES.length + 1).fill(0);
    this.liquid = new Liquid(gl, lite ? { sim: 84, dye: 260, iterations: 10 } : {});
    this.pass = new Pass(COMPOSITE, {
      tPhotoA: { value: null }, tPlanA: { value: null }, tPhotoB: { value: null }, tPlanB: { value: null }, tDye: { value: null }, tIds: { value: null },
      uRectA: { value: new Vector4(0, 0, 1, 1) }, uRectB: { value: new Vector4(0, 0, 1, 1) }, uLod: { value: new Vector4() }, uText: { value: new Vector4(-1, 0, 0, 0) }, uBench: { value: new Vector4() },
      uBox: { value: this.done.map(() => new Vector4()) }, uDone: { value: this.done }, uDyeTexel: { value: new Vector2() }, uFront: { value: new Vector2() },
      uTime: { value: 0 }, uAspect: { value: 1 }, uGuard: { value: 1 }, uNav: { value: 0.07 }, uBuild: { value: 0 }, uFade: { value: 1 }, uBeside: { value: 1 }, uMix: { value: 0 },
    });
    this.labels = new Labels(gl, LIQUID, this.pass.u, (thing) => INK[FIELD[thing]]);
  }

  get kind() { return wide(this.w, this.h) ? 'wide' : 'tall'; }

  /** Fetches one pair of pictures. Later calls return the same pair. */
  need(n, kind = this.kind) {
    const key = n + kind;
    if (!this.pictures.has(key)) {
      const small = this.small ? '-s' : '', name = n ? `${FIELDS[n - 1]}-${kind}` : `bench-${kind}`;
      const files = n ? [name, `${name}-plan`] : [name + small, `${name}-plan${small}`, `${name}-ids`];
      const pair = { ready: false };
      pair.done = Promise.all(files.map((f) => picture(`bench/${f}.webp`))).then(async (list) => {
        for (const [i, k] of ['photo', 'plan', 'ids'].entries()) {
          if (!list[i]) continue;
          const t = texture(list[i], k !== 'ids');
          if (k === 'ids') t.minFilter = t.magFilter = NearestFilter;
          pair[k] = t;
          t.wide = list[i].width;
          this.gl.initTexture(t);
          await new Promise((r) => setTimeout(r, 12));      // one upload at a time, so that scrolling stays smooth
        }
        pair.ready = true;
        return pair;
      });
      pair.done.catch(() => { this.pictures.delete(key); });
      this.pictures.set(key, pair);
    }
    return this.pictures.get(key);
  }

  /** Fetches what the first screen needs, and prepares the shaders without blocking the page. */
  async warm() {
    await Promise.all([this.need(0).done, this.pass.compile(this.gl), this.labels.compile(this.gl), ...this.liquid.passes.map((p) => p.compile(this.gl))]);
    await document.fonts.load('600 14px "Schibsted Grotesk"').catch(() => {});
    this.place();
  }

  /** The close-ups, one after another, while the first screen is being looked at. A phone keeps the next one only. */
  async drive() {
    for (let n = 1; n <= (this.lite ? 1 : FIELDS.length); n++) await this.need(n).done;
  }

  /** Lets go of the pictures a phone does not need just now. */
  tidy(stop) {
    for (const [key, pair] of this.pictures) {
      const n = parseInt(key, 10);
      if (!pair.ready || (key.endsWith(this.kind) && Math.abs(n - stop) <= 1)) continue;
      for (const k of ['photo', 'plan', 'ids']) pair[k]?.dispose();
      this.pictures.delete(key);
    }
  }

  setSize(w, h, pr) {
    this.w = w;
    this.h = h;
    this.pr = pr;
    const u = this.pass.u;
    u.uAspect.value = w / h;
    if (Math.abs(this.liquid.aspect - w / h) > 0.001 || !this.sized) { this.liquid.resize(w / h); this.sized = true; }
    u.uDyeTexel.value.set(1 / Math.round(this.liquid.dyeH * (w / h)), 1 / this.liquid.dyeH);
    this.need(0);
    this.place();
  }

  /** foot: the lower edge of the text on the first screen, in CSS pixels. */
  fit(foot) { this.foot = foot; this.place(); }

  place() {
    if (!this.w) return;
    this.rects = Array.from({ length: FIELDS.length + 1 }, (_, n) => hang(this.w, this.h, n, this.foot));
    const b = BENCH[this.kind], u = this.pass.u, box = BOXES[this.kind];
    u.uBench.value.set(b.x, b.y, b.w, b.h);
    u.uBeside.value = this.kind === 'wide' ? 1 : 0;
    NAMES.forEach((n, i) => { if (box[n]) u.uBox.value[i + 1].set(...box[n]); });
    this.labels.place(this.w, this.h, this.pr, this.kind, this.rects);
  }

  /**
   * What must stay readable. text: a rectangle in CSS pixels that the liquid keeps off, and nav how far the
   * navigation reaches down. more: up to two rectangles where at least no name may stand.
   */
  keep(text, nav, more = []) {
    const { w, h } = this, pad = 10;
    [this.pass.u.uText.value, ...this.labels.keep].forEach((t, i) => {
      const r = i ? more[i - 1] : text;
      if (r) t.set((r.left + r.width / 2) / w, 1 - (r.top + r.height / 2) / h, (r.width / 2 + pad) / h, (r.height / 2 + pad) / h); else t.set(-9, 0, 0, 0);
    });
    this.pass.u.uNav.value = nav / h;
  }

  /** Where things on the bench are on the screen, in CSS pixels, and how large they really are in millimeters. */
  boxOf(...names) {
    const [x, y, w, h] = this.rects[0], b = BENCH[this.kind], q = names.map((n) => BOXES[this.kind][n]);
    const l = Math.min(...q.map((v) => v[0])), t = Math.min(...q.map((v) => v[1])), r = Math.max(...q.map((v) => v[2])), d = Math.max(...q.map((v) => v[3]));
    return { x: x + l * w, y: y + t * h, w: (r - l) * w, h: (d - t) * h, mm: [Math.round((r - l) * b.w), Math.round((d - t) * b.h)] };
  }

  /** Lets things appear on the blank paper: a share between 0 and 1. */
  show(names, share) { for (const n of names) this.done[NAMES.indexOf(n) + 1] = share; }
  get blank() { return this.pass.u.uBuild.value > 0; }
  set blank(on) { this.pass.u.uBuild.value = on ? 1 : 0; this.done.fill(on ? 0 : 1); this.labels.quiet = on; }

  /** A place for the lens, in shares of the screen with y up. field: on the bench, one of the five. */
  spot(stop, step, field = 0) {
    const list = stop ? SPOTS[this.kind][stop] : SPOTS[this.kind][0][field], [px, py] = list[step % list.length], [x, y, w, h] = this.rects[stop];
    return [clamp((x + px * w) / this.w, 0.03, 0.97), clamp(1 - (y + py * h) / this.h, 0.04, 0.96)];
  }

  /** Which of the five fields the thing at a place on the screen belongs to, or -1. */
  fieldAt(x, y) {
    const [l, t, w, h] = this.rects[0], q = (x - l) / w, r = (y - t) / h;
    let best = -1, size = 1;
    for (const [n, b] of Object.entries(BOXES[this.kind])) {
      const a = (b[2] - b[0]) * (b[3] - b[1]);
      if (q > b[0] && q < b[2] && r > b[1] && r < b[3] && a < size) { size = a; best = FIELD[n] ?? -1; }
    }
    return best;
  }

  update(dt, real = dt) {
    this.time += dt;
    const u = this.pass.u, { w, h } = this;
    let { stop, wave } = this;
    // Whatever has not arrived yet is waited for at the edge of the picture before it.
    if (!this.need(stop).ready) { stop = this.shown ?? stop; wave = 0; }
    if (wave > 0 && !this.need(stop + 1).ready) wave = 0;
    const a = this.need(stop), b = wave > 0 ? this.need(stop + 1) : a;
    if (!a.ready) return;
    if (stop !== this.shown) {
      this.shown = stop;
      if (stop < FIELDS.length) this.need(stop + 1);
      if (this.lite) this.tidy(stop);
    }
    const rect = (v, r) => v.set(r[0] / w, r[1] / h, r[2] / w, r[3] / h);
    const ra = this.rects[stop], rb = this.rects[wave > 0 ? stop + 1 : stop];
    // How many pixels of a picture fall on one of the screen, less a little for crispness.
    const lod = (t, r) => Math.max(0, Math.log2(t.wide / (r[2] * this.pr)) - 0.25);
    u.tPhotoA.value = a.photo;
    u.tPlanA.value = a.plan;
    u.tPhotoB.value = b.photo;
    u.tPlanB.value = b.plan;
    u.uLod.value.set(lod(a.photo, ra), lod(a.plan, ra), lod(b.photo, rb), lod(b.plan, rb));
    u.tIds.value = a.ids || null;
    rect(u.uRectA.value, ra);
    rect(u.uRectB.value, rb);
    // The middle of the wave starts below the screen and leaves above it.
    u.uFront.value.set(-0.42 + 1.84 * wave, wave > 0 && !this.still ? 1 : 0);
    u.uMix.value = this.still ? wave : 0;
    u.uFade.value = this.still && wave > 0 ? Math.abs(1 - wave * 2) : 1;
    u.uTime.value = this.time;
    u.uGuard.value = this.guard;
    this.liquid.step(dt);
    u.tDye.value = this.liquid.texture;
    this.labels.update(stop, real);
    this.ready = true;
  }

  render({ x, y, w, h }) {
    if (!this.ready) return;
    const { gl } = this;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.pass.render(gl, null);
    this.labels.render();
  }
}
