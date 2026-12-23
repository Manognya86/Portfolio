// One canvas, fixed behind the page, shared by every scene. The page has one ground, and the
// scene is drawn over it into whatever part of the canvas its section covers. It comes out of
// the ground at the top of the section and sinks back into it at the bottom, so that no scene
// has an edge. Nothing is updated or drawn while its section is off screen.
import { ColorManagement, CustomBlending, LinearSRGBColorSpace, SrcAlphaFactor, Vector2, WebGLRenderer, ZeroFactor } from 'three';
import { Pass } from './pass.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

/** WebGL that can draw these scenes, on a real graphics card. `force` skips the last condition. */
export function hasWebGL(force = false) {
  try {
    const c = document.createElement('canvas');
    const g = c.getContext('webgl2');
    if (!g || !g.getExtension('EXT_color_buffer_float') && !g.getExtension('EXT_color_buffer_half_float')) return false;
    const info = g.getExtension('WEBGL_debug_renderer_info');
    const card = String(g.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : g.RENDERER));
    g.getExtension('WEBGL_lose_context')?.loseContext();
    return force || !/swiftshader|llvmpipe|softpipe|basic render/i.test(card);
  } catch {
    return false;
  }
}

// Multiplies what has been drawn by how much of it is to be seen.
const EDGES = /* glsl */ `
precision highp float; uniform vec2 uEdge, uSoft; uniform float uTall, uShow; varying vec2 vUv;
float ease(float t) { t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
void main() { float y = (1. - vUv.y) * uTall; gl_FragColor = vec4(0., 0., 0., ease((y - uEdge.x) / uSoft.x) * ease((uEdge.y - y) / uSoft.y) * uShow); }`;

export class Stage {
  constructor(canvas, { lite = false } = {}) {
    ColorManagement.enabled = false;
    const gl = new WebGLRenderer({ canvas, alpha: true, antialias: true, stencil: false, powerPreference: 'high-performance' });
    gl.outputColorSpace = LinearSRGBColorSpace;   // every shader does its own tone mapping
    gl.autoClear = false;
    gl.setClearColor(0x000000, 0);
    this.gl = gl;
    this.canvas = canvas;
    this.lite = lite;
    this.edges = new Pass(EDGES, { uEdge: { value: new Vector2() }, uSoft: { value: new Vector2(1, 1) }, uTall: { value: 1 }, uShow: { value: 1 } }, { transparent: true, blending: CustomBlending, blendSrc: ZeroFactor, blendDst: SrcAlphaFactor });
    this.edges.compile(gl).catch(() => {});
    this.sections = [];
    this.ticks = [];
    this.paused = false;        // the visitor's own switch: scenes stop moving on their own
    this.top = Math.min(devicePixelRatio || 1, lite ? 1.6 : 1.75);
    this.ratio = this.top;
    this.slow = 0;
    this.fast = 0;
    this.frames = 0;
    this.since = 0;
    this.mean = 0;
    this.long = 0;
    this.tried = [];            // [sharpness, time between frames] before each step down
    this.wait = 0;
    this.probe = 0;             // frames still to be timed
    this.pixel = new Uint8Array(4);
    this.settled = false;       // true once every scene has been built
    this.last = 0;
    this.running = false;
    this.loop = this.loop.bind(this);
    // The graphics card can take the canvas away (a driver restart, a phone short of memory).
    // If it does not come back, the page carries on as the plain document.
    let lost;
    canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.running = false; lost = setTimeout(() => this.onLost?.(), 1500); });
    canvas.addEventListener('webglcontextrestored', () => { clearTimeout(lost); location.reload(); });
    document.addEventListener('visibilitychange', () => { this.last = 0; });
    let timer;
    addEventListener('resize', () => { clearTimeout(timer); timer = setTimeout(() => this.resize(), 120); });
  }

  /**
   * A section that takes part in the loop. The scene can be attached later: until then
   * the section stands on the bare ground and `update` still moves the text.
   * el: the section; track: a tall element whose scroll position drives `p`;
   * update(section, dt): called every frame while on screen;
   * soft(height, left): over how many pixels the scene appears at the top of the section and
   * disappears at its bottom. left: how far that bottom is above the lower edge of the screen.
   */
  add({ el, track, update, soft = (h) => [h * 0.5, h * 0.5] }) {
    const s = { el, track, update, soft, scene: null, p: 0, raw: 0, fresh: true, on: false, show: 0 };
    this.sections.push(s);
    this.sections.sort((a, b) => a.el.compareDocumentPosition(b.el) & 4 ? -1 : 1);
    return s;
  }

  attach(s, scene) {
    scene.setSize(this.w, this.h, this.ratio);
    s.scene = scene;
    return s;
  }

  start() {
    this.resize();
    this.running = true;
    requestAnimationFrame(this.loop);
  }

  resize(force) {
    const w = this.canvas.clientWidth, h = this.canvas.clientHeight;
    if (!w || !h || (!force && w === this.w && h === this.h)) return;
    this.w = w;
    this.h = h;
    this.gl.setPixelRatio(this.ratio);
    this.gl.setSize(w, h, false);
    for (const s of this.sections) s.scene?.setSize(w, h, this.ratio);
    this.onResize?.();
  }

  /**
   * Trade sharpness for smoothness when drawing runs long, and take it back when there is room.
   * Frames can also come far apart for reasons of the browser's own: a window in the background,
   * a battery saver. So the drawing itself is timed before anything is given up.
   */
  tune(ms) {
    if (this.capped) return;
    if (this.wait > 0) { this.wait -= ms; return; }
    // One long frame is a hiccup; a run of them is a slow machine.
    this.long = ms > 120 ? this.long + 1 : 0;
    this.since += ms;
    if ((++this.frames < 40 && this.since < 1500) || (this.long && this.long < 4)) return;
    this.mean = this.mean ? this.mean + (ms - this.mean) * 0.06 : ms;
    if (ms > 21) { this.slow += Math.max(1, ms / 50); this.fast = 0; } else { this.slow = Math.max(0, this.slow - 0.5); this.fast += ms < 17.6 ? 1 : 0; }
    if (this.slow < 20) this.asked = false;
    const was = this.ratio, top = Math.min(this.top, this.ceiling || this.top);
    if (this.slow > 28) {
      if (!this.asked) { this.asked = true; this.cost = Infinity; this.probe = 3; return; }
      if (this.probe) return;
      const quick = this.cost < this.mean * 0.3;
      if (!quick && this.ratio > 0.75) {
        this.tried.push([this.ratio, this.mean]);
        this.ratio = this.mean > 60 ? 0.75 : Math.max(0.75, this.ratio * 0.82);
        this.ceiling = this.ratio * 1.08;
      } else if (!quick && this.mean > 110 && this.settled) {
        this.running = false;                 // under nine frames a second at its softest: let it go
        this.onLost?.();
        return;
      } else {
        // Either drawing is not what takes the time, or it is as soft as it gets. If the page was
        // just as fast at a sharper setting, go back to that and leave it there.
        const same = this.tried.find(([, m]) => m > this.mean * 0.7 && m < this.mean * 1.07);
        if (same) { this.ratio = same[0]; this.capped = true; } else if (quick || this.settled) this.wait = 10000;
      }
    } else if (this.fast > 900 && this.ratio < top) {
      this.ratio = Math.min(top, this.ratio * 1.08);
    } else return;
    this.asked = false;
    this.slow = this.fast = this.frames = this.since = this.mean = 0;
    if (this.ratio !== was) this.resize(true);
  }

  /** How long this frame's drawing took. Reading a pixel back waits for the graphics card to finish. */
  time(began) {
    const { gl } = this, c = gl.getContext();
    gl.setRenderTarget(null);
    c.readPixels(0, 0, 1, 1, c.RGBA, c.UNSIGNED_BYTE, this.pixel);
    this.cost = Math.min(this.cost, performance.now() - began);
    this.probe--;
  }

  /** Takes the edges off what has just been drawn between y0 and y1, and lets a scene that is late appear slowly. */
  soften(s, r, y0, y1, dt) {
    const { gl, w, h } = this, u = this.edges.u, [a, b] = s.soft(h, Math.max(0, innerHeight - r.bottom));
    s.show = Math.min(1, s.show + dt / 0.7);
    const all = s.show < 1, up = r.top + a > y0, down = r.bottom - b < y1;
    if (!all && !up && !down) return;
    // Two pixels more on either side: a section rarely begins exactly on a pixel, and a row that is missed would be a bright line.
    const from = Math.max(0, (all || up ? y0 : r.bottom - b) - 2), to = Math.min(h, (all || down ? y1 : r.top + a) + 2);
    u.uEdge.value.set(r.top, r.bottom);
    u.uSoft.value.set(Math.max(a, 0.01), Math.max(b, 0.01));
    u.uTall.value = h;
    u.uShow.value = s.show * s.show * (3 - 2 * s.show);
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(0, h - to, w, to - from);
    gl.setViewport(0, 0, w, h);
    this.edges.render(gl, null);
  }

  progress(s, vh) {
    if (!s.track) return 0;
    const r = s.track.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - vh));
  }

  loop(t) {
    if (!this.running) return;
    requestAnimationFrame(this.loop);
    const ms = this.last ? t - this.last : 16.7;
    this.last = t;
    const dt = Math.min(0.05, ms / 1000);
    const { gl, w, h } = this;
    const vh = innerHeight;
    const began = this.probe ? performance.now() : 0;
    let drew = false;
    for (const s of this.sections) {
      const r = s.el.getBoundingClientRect();
      const back = !s.on;
      s.on = r.bottom > 0 && r.top < h;
      s.raw = this.progress(s, vh);
      // Follow the scroll position closely, but without its steps. A section that has just
      // come back into view starts where it is, not where it was left.
      s.p = s.fresh || back || !s.on ? s.raw : s.p + (s.raw - s.p) * (1 - Math.exp(-dt * 11));
      if (Math.abs(s.raw - s.p) < 1e-5) s.p = s.raw;
      s.fresh = false;
      if (s.on) s.update?.(s, dt);
      if (!s.on || !s.scene) { if (s.scene) s.show = 1; continue; }
      if (!drew) { gl.setRenderTarget(null); gl.setScissorTest(false); gl.clear(); }
      s.scene.update(this.paused ? 0 : dt, dt);     // the time for the scene, and the time that really passed
      const y0 = Math.max(0, r.top), y1 = Math.min(h, r.bottom);
      s.scene.render({ x: 0, y: h - y1, w, h: y1 - y0 });
      this.soften(s, r, y0, y1, dt);
      if (!s.live) { s.live = true; s.el.classList.add('has-scene'); }
      drew = true;
    }
    if (!drew && this.drawn) { gl.setRenderTarget(null); gl.setScissorTest(false); gl.clear(); }
    this.drawn = drew;
    if (drew && this.probe) this.time(began);
    for (const f of this.ticks) f(dt);
    if (drew && !document.hidden) this.tune(ms);
    if (!this.ready) { this.ready = true; this.onReady?.(); }
  }
}
