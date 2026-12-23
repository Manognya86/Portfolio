// The names a model gives to what it recognizes, written over the pictures of the opening.
//
// A name is shown whole or not at all. It comes up once most of it is under the liquid, and it
// stays away from the page's own text. The liquid lives on the graphics card, so that is where
// each name decides: one pixel of a tiny texture for each, holding how far it has faded in.
import { BufferAttribute, BufferGeometry, Camera, CanvasTexture, Mesh, NearestFilter, Scene, ShaderMaterial, Vector4 } from 'three';
import { Pass, Swap } from '../core/pass.js';
import { COMMON } from '../gl/glsl.js';
import { BOXES, LABELS } from './bench.js';

const COUNT = 48;                 // more than there are names in all six pictures together
const PAD = 0.5, TALL = 1.62;     // room beside the words, and the height of a label, in sizes of the type
const SMALL = 12.5, LARGE = 15.5; // the type itself, in CSS pixels
const PLACE = { t: 0, l: 0, c: 0.5, b: 1, r: 1 };
const PRINTED = 'plate c18650 c26650 c21700 pole form paper news redact tablet'.split(' ');     // things with words or a picture of their own
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

const decide = (liquid) => /* glsl */ `
precision highp float;
${COMMON}
${liquid}
uniform sampler2D tWas; uniform vec4 uMid[${COUNT}], uKeep[2]; uniform float uOn[${COUNT}];
uniform float uStop, uQuiet, uFade, uMix, uStep;
float under(vec2 uv) { return smoothstep(CUT - .02, CUT + .08, field(uv)); }
// How far a label is from a rectangle, in screen heights.
float gap(vec4 m, vec4 r) { vec2 d = abs(m.xy - r.xy) * vec2(uAspect, 1.) - m.zw - r.zw; return max(d.x, d.y); }
void main() {
  int i = int(gl_FragCoord.x);
  vec4 m = uMid[i];
  vec2 was = texelFetch(tWas, ivec2(i, 0), 0).xy;
  // Is its picture up at this place? While a wave passes, the next one is up below its middle.
  float over = uFront.y > 0. ? step(rise(m.xy), 0.) : step(.5, uMix), here = uOn[i] == uStop ? 1. - over : uOn[i] == uStop + 1. ? over : 0.;
  if (m.z <= 0. || here < .5) { gl_FragColor = vec4(0.); return; }
  vec2 q = vec2(m.z * .62 / uAspect, m.w * .4);
  float share = (under(m.xy) * 2. + under(m.xy - q) + under(m.xy + q) + under(m.xy + vec2(q.x, -q.y)) + under(m.xy + vec2(-q.x, q.y))) / 6.;
  // Once shown it holds on a little longer, so that a name at the rim does not flicker.
  float on = share > .72 ? 1. : share < .36 ? 0. : was.y;
  on *= step(.004, gap(m, uText)) * step(.004, gap(m, uKeep[0])) * step(.004, gap(m, uKeep[1])) * step(m.y + m.w, 1. - uNav) * step(.5, uFade) * (1. - uQuiet);
  gl_FragColor = vec4(was.x + (on - was.x) * uStep, on, 0., 1.);
}`;

const VERT = /* glsl */ `
attribute vec3 aAt; uniform sampler2D tShown; varying vec2 vAt; varying float vShown;
void main() {
  vAt = aAt.xy;
  vShown = texelFetch(tShown, ivec2(int(aAt.z + .5), 0), 0).x;
  gl_Position = vShown < .004 ? vec4(2., 2., 2., 1.) : vec4(position.xy, 0., 1.);
}`;
const FRAG = /* glsl */ `
precision highp float; uniform sampler2D tNames; varying vec2 vAt; varying float vShown;
void main() { gl_FragColor = vec4(texture2D(tNames, vAt).rgb, vShown); }`;

/** Writes words on a canvas and returns their width; without a place it only measures. The typeface has no small 4, as in LiFePO₄. */
function write(g, words, size, x, y) {
  let w = 0;
  for (const part of words.split(/(₄)/)) {
    const low = part === '₄', text = low ? '4' : part;
    g.font = `600 ${low ? size * 0.68 : size}px "Schibsted Grotesk", sans-serif`;
    if (y !== undefined) g.fillText(text, x + w, y + (low ? size * 0.16 : 0));
    w += g.measureText(text).width;
  }
  return w;
}

export class Labels {
  /** liquid: shader code that says where the liquid is. uniforms: what it and the pictures use. ink: the color for the name of a thing. */
  constructor(gl, liquid, uniforms, ink) {
    const { tDye, uText, uFront, uTime, uAspect, uGuard, uNav, uFade, uMix } = uniforms;
    const away = () => new Vector4(-9, 0, 0, 0);
    this.gl = gl;
    this.ink = ink;
    this.state = new Swap(COUNT, 1, { linear: false });
    this.mid = Array.from({ length: COUNT }, away);
    this.on = new Float32Array(COUNT);  // the picture each belongs to
    this.keep = [away(), away()];       // more places to stay away from, in the form of uText
    this.pass = new Pass(decide(liquid), {
      tDye, uText, uFront, uTime, uAspect, uGuard, uNav, uFade, uMix,
      tWas: { value: null }, uMid: { value: this.mid }, uOn: { value: this.on }, uKeep: { value: this.keep }, uStop: { value: 0 }, uStep: { value: 0 }, uQuiet: { value: 0 },
    });
    this.names = { tNames: { value: null }, tShown: { value: null } };
    this.mesh = new Mesh(new BufferGeometry(), new ShaderMaterial({ vertexShader: VERT, fragmentShader: FRAG, uniforms: this.names, transparent: true, depthTest: false, depthWrite: false }));
    this.mesh.frustumCulled = false;
    this.scene = new Scene();
    this.scene.add(this.mesh);
    this.camera = new Camera();
  }

  /** No names for now: the things are still being laid out. */
  set quiet(on) { this.pass.u.uQuiet.value = on ? 1 : 0; }

  compile(gl) { return Promise.all([this.pass.compile(gl), gl.compileAsync(this.scene, this.camera)]); }

  /**
   * Writes all names for a screen of w by h CSS pixels, pr screen pixels to each, and finds room for them.
   * rects: where each picture hangs, in CSS pixels.
   */
  place(w, h, pr, kind, rects) {
    const W = Math.round(w * pr), H = Math.round(h * pr), edge = Math.round(6 * pr), apart = Math.round(2 * pr), wide = 2048;
    const c = document.createElement('canvas'), g = c.getContext('2d'), list = [];
    let id = 0, x = 0, y = 0, row = 0;
    this.mid.forEach((m) => m.set(-9, 0, 0, 0));
    LABELS[kind].forEach(({ unit, list: names }, n) => {
      const [left, top, across, down] = rects[n].map((v) => v * pr), size = Math.round(clamp(unit * rects[n][2], SMALL, LARGE) * pr), taken = [];
      const things = n ? [] : Object.entries(BOXES[kind]).map(([name, [a, b, r, d]]) => [name, left + a * across, top + b * down, left + r * across, top + d * down]);
      for (const [words, px, py, corner, thing, turned] of names) {
        const k = id++, long = Math.ceil(write(g, words, size) + size * PAD * 2), tall = Math.round(size * TALL), bw = turned ? tall : long, bh = turned ? long : tall;
        const ax = left + px * across, ay = top + py * down;
        if (ax < -bw || ax > W + bw || ay < 0 || ay > H) continue;       // the thing is not on the screen
        const at = (dx, dy) => [clamp(Math.round(ax - bw * PLACE[corner[1]] + dx), edge, W - edge - bw), clamp(Math.round(ay - bh * PLACE[corner[0]] + dy), edge, H - edge - bh)];
        // Free: it touches no other name and hides no print on another thing. If it had to move, it stays clear of
        // other things altogether, and hides little of its own.
        const free = ([l, t], i) => taken.every(([a, b, r, d]) => l > r + apart || l + bw < a - apart || t > d + apart || t + bh < b - apart)
          && things.every(([name, a, b, r, d]) => {
            const over = Math.max(0, Math.min(r, l + bw) - Math.max(a, l)) * Math.max(0, Math.min(d, t + bh) - Math.max(b, t)), all = (r - a) * (d - b);
            if (!i) return name === thing || !PRINTED.includes(name) || over < Math.min(all, bw * bh) * 0.3;
            return name === thing ? over < all * (PRINTED.includes(name) ? 0.02 : 0.2) : name === 'panel' || over < bw * bh * 0.12;
          });
        // Where it was meant to be, or the nearest place that is free.
        const spot = [[0, 0], [0, -bh - apart], [0, bh + apart], [bw / 2, 0], [-bw / 2, 0], [bw / 2, -bh - apart], [-bw / 2, bh + apart]].map(([dx, dy]) => at(dx, dy)).find(free);
        if (!spot) continue;
        taken.push([spot[0], spot[1], spot[0] + bw, spot[1] + bh]);
        if (x + bw > wide) { x = 0; y += row + 2; row = 0; }
        list.push({ k, words, turned, size, tall, bw, bh, left: spot[0], top: spot[1], x, y, ink: this.ink(thing) });
        x += bw + 2;
        row = Math.max(row, bh);
        this.mid[k].set((spot[0] + bw / 2) / W, 1 - (spot[1] + bh / 2) / H, bw / 2 / H, bh / 2 / H);
        this.on[k] = n;
      }
    });
    c.width = wide;
    c.height = y + row;
    const pos = new Float32Array(list.length * 12), at = new Float32Array(list.length * 12), ix = [];
    list.forEach((q, i) => {
      g.fillStyle = q.ink;
      g.fillRect(q.x, q.y, q.bw, q.bh);
      g.save();
      g.translate(q.x, q.y + (q.turned ? q.bh : 0));
      if (q.turned) g.rotate(-Math.PI / 2);
      g.fillStyle = '#fff';
      write(g, q.words, q.size, Math.round(q.size * PAD), Math.round(q.tall * 0.705));
      g.restore();
      [[0, 0], [1, 0], [0, 1], [1, 1]].forEach(([a, b], v) => {
        pos.set([((q.left + a * q.bw) / W) * 2 - 1, 1 - ((q.top + b * q.bh) / H) * 2, 0], (i * 4 + v) * 3);
        at.set([(q.x + a * q.bw) / wide, (q.y + b * q.bh) / c.height, q.k], (i * 4 + v) * 3);
      });
      ix.push(i * 4, i * 4 + 2, i * 4 + 1, i * 4 + 1, i * 4 + 2, i * 4 + 3);
    });
    const geo = new BufferGeometry();
    geo.setAttribute('position', new BufferAttribute(pos, 3));
    geo.setAttribute('aAt', new BufferAttribute(at, 3));
    geo.setIndex(ix);
    this.mesh.geometry.dispose();
    this.mesh.geometry = geo;
    const t = new CanvasTexture(c);
    t.flipY = false;
    t.generateMipmaps = false;
    t.minFilter = t.magFilter = NearestFilter;                           // one pixel of the canvas is one of the screen
    this.names.tNames.value?.dispose();
    this.names.tNames.value = t;
  }

  /** stop: the picture that is up. dt: seconds since the last time. */
  update(stop, dt) {
    const u = this.pass.u;
    u.uStop.value = stop;
    u.uStep.value = 1 - Math.exp(-dt * 13);
    u.tWas.value = this.state.read.texture;
    this.pass.render(this.gl, this.state.write);
    this.state.flip();
  }

  /** Draws over what is already there. */
  render() {
    this.names.tShown.value = this.state.read.texture;
    this.gl.render(this.scene, this.camera);
  }
}
