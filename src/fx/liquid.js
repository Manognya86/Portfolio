// EFFECT 1: LIQUID CURSOR REVEAL
//
// A real fluid solver on the GPU (Jos Stam's stable fluids). The pointer pushes a
// velocity field, and the velocity carries a dye. Whoever composites the scene cuts
// the dye with a hard threshold, so its edge behaves like a pool of liquid, and
// shows a second picture wherever the dye is.
import { Vector2 } from 'three';
import { Pass, Swap, target } from '../core/pass.js';

const HEAD = /* glsl */ `precision highp float; varying vec2 vUv; uniform vec2 uTexel; uniform float uAspect;`;

const SPLAT = /* glsl */ `${HEAD}
uniform sampler2D tMap; uniform vec2 uA, uB; uniform vec3 uValue; uniform float uRadius, uCap, uGrip, uWobble, uPhase;
void main() {
  // Distance to the segment the pointer traveled, so fast strokes leave no gaps.
  vec2 k = vec2(uAspect, 1.), p = vUv * k, a = uA * k, b = uB * k, ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-8), 0., 1.);
  vec2 q = p - a - ab * t;
  float d = length(q) / uRadius;
  // A resting drop is never quite round.
  if (uWobble > 0.) {
    float w = atan(q.y, q.x);
    d /= 1. + uWobble * (.55 * sin(w * 2. + uPhase * .9) + .45 * sin(w * 3. - uPhase * 1.3) + .25 * sin(w * 5. + uPhase * 1.9));
  }
  float near = exp(-d * d);
  vec3 old = texture2D(tMap, vUv).xyz;
  // A negative grip adds. Otherwise velocity is pulled towards the pointer's own, and dye
  // is topped up to a level: the result is the same at 60 and at 165 frames a second.
  vec3 v = uGrip < 0. ? old + uValue * near : uCap > 0. ? max(old, uValue * near) : mix(old, uValue, near * uGrip);
  gl_FragColor = vec4(uCap > 0. ? clamp(v, 0., uCap) : v, 1.);
}`;

const ADVECT = /* glsl */ `${HEAD}
uniform sampler2D tVel, tMap; uniform float uDt, uKeep, uDrain;
void main() {
  vec2 from = vUv - uDt * texture2D(tVel, vUv).xy * vec2(1. / uAspect, 1.);
  vec3 v = texture2D(tMap, from).xyz * uKeep;
  gl_FragColor = vec4(uDrain > 0. ? max(v - uDrain, 0.) : v, 1.);
}`;

const DIVERGENCE = /* glsl */ `${HEAD}
uniform sampler2D tVel;
void main() {
  float l = texture2D(tVel, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tVel, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tVel, vUv - vec2(0., uTexel.y)).y, t = texture2D(tVel, vUv + vec2(0., uTexel.y)).y;
  gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.);
}`;

const PRESSURE = /* glsl */ `${HEAD}
uniform sampler2D tP, tDiv;
void main() {
  float l = texture2D(tP, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tP, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tP, vUv - vec2(0., uTexel.y)).x, t = texture2D(tP, vUv + vec2(0., uTexel.y)).x;
  gl_FragColor = vec4((l + r + b + t - texture2D(tDiv, vUv).x) * .25, 0., 0., 1.);
}`;

const GRADIENT = /* glsl */ `${HEAD}
uniform sampler2D tP, tVel;
void main() {
  float l = texture2D(tP, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tP, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tP, vUv - vec2(0., uTexel.y)).x, t = texture2D(tP, vUv + vec2(0., uTexel.y)).x;
  gl_FragColor = vec4(texture2D(tVel, vUv).xy - .5 * vec2(r - l, t - b), 0., 1.);
}`;

const SCALE = /* glsl */ `${HEAD}
uniform sampler2D tMap; uniform float uMul; uniform vec3 uAdd;
void main() { gl_FragColor = vec4(texture2D(tMap, vUv).xyz * uMul + uAdd, 1.); }`;

export class Liquid {
  constructor(renderer, { sim = 120, dye = 400, iterations = 16 } = {}) {
    this.gl = renderer;
    this.simH = sim;
    this.dyeH = dye;
    this.iterations = iterations;
    this.aspect = 16 / 9;
    this.velocityKeep = 0.18;   // share of velocity left after one second
    this.dyeKeep = 0.66;        // share of dye left after one second
    this.drain = 0.05;          // constant loss, so puddles close completely
    this.active = 0;            // seconds of activity left before the solver may sleep

    const t = { value: new Vector2() };
    const a = { value: this.aspect };
    this.shared = { uTexel: t, uAspect: a };
    const u = (o) => ({ ...this.shared, ...o });
    const n = () => ({ value: null });
    const f = (v = 0) => ({ value: v });
    this.pSplat = new Pass(SPLAT, u({ tMap: n(), uA: f(new Vector2()), uB: f(new Vector2()), uValue: f([0, 0, 0]), uRadius: f(0.1), uCap: f(0), uGrip: f(-1), uWobble: f(0), uPhase: f(0) }));
    this.pAdvect = new Pass(ADVECT, u({ tVel: n(), tMap: n(), uDt: f(), uKeep: f(1), uDrain: f(0) }));
    this.pDiv = new Pass(DIVERGENCE, u({ tVel: n() }));
    this.pPressure = new Pass(PRESSURE, u({ tP: n(), tDiv: n() }));
    this.pGrad = new Pass(GRADIENT, u({ tP: n(), tVel: n() }));
    this.pScale = new Pass(SCALE, u({ tMap: n(), uMul: f(1), uAdd: f([0, 0, 0]) }));

    this.vel = new Swap(4, 4);
    this.dye = new Swap(4, 4);
    this.prs = new Swap(4, 4, { linear: false });
    this.div = target(4, 4, { linear: false });
    this.resize(this.aspect);
  }

  resize(aspect) {
    this.aspect = aspect;
    const w = Math.round(this.simH * aspect);
    this.vel.setSize(w, this.simH);
    this.prs.setSize(w, this.simH);
    this.div.setSize(w, this.simH);
    this.dye.setSize(Math.round(this.dyeH * aspect), this.dyeH);
    this.shared.uTexel.value.set(1 / w, 1 / this.simH);
    this.shared.uAspect.value = aspect;
    if (this.level) this.fill(this.level);
  }

  /** Flood (1) or empty (0) the whole surface. */
  fill(level) {
    this.level = level;
    this.pScale.u.uMul.value = 0;
    for (const [s, v] of [[this.dye, level], [this.vel, 0], [this.prs, 0]]) {
      this.pScale.u.tMap.value = s.read.texture;
      this.pScale.u.uAdd.value = [v, 0, 0];
      this.pScale.render(this.gl, s.write);
      s.flip();
    }
    this.active = 3;
  }

  /** One burst. Positions in uv (0..1, y up), force in screen heights per second. */
  splat(ax, ay, bx, by, fx, fy, amount = 1, radius = 0.07, grip = -1) {
    const p = this.pSplat;
    p.u.uGrip.value = grip;
    p.u.uA.value.set(ax, ay);
    p.u.uB.value.set(bx, by);
    p.u.tMap.value = this.vel.read.texture;
    p.u.uValue.value = [fx, fy, 0];
    p.u.uRadius.value = radius * 1.15;
    p.u.uCap.value = 0;
    p.render(this.gl, this.vel.write);
    this.vel.flip();
    if (amount) {
      p.u.tMap.value = this.dye.read.texture;
      p.u.uValue.value = [amount, 0, 0];
      p.u.uRadius.value = radius;
      p.u.uCap.value = 1;
      p.render(this.gl, this.dye.write);
      this.dye.flip();
    }
    this.active = 6;
  }

  /** Something of this radius moving through the liquid for dt seconds. Call every frame. */
  drag(ax, ay, bx, by, vx, vy, dt, amount = 1, radius = 0.07, wobble = 0) {
    this.phase = (this.phase || 0) + (wobble ? dt : 0);
    this.pSplat.u.uWobble.value = wobble;
    this.pSplat.u.uPhase.value = this.phase;
    this.splat(ax, ay, bx, by, vx, vy, amount, radius, 1 - Math.exp(-dt * 26));
    this.pSplat.u.uWobble.value = 0;
  }

  step(dt) {
    if (this.active <= 0) return;
    this.active -= dt;
    const gl = this.gl;
    const { vel, dye, prs, div } = this;

    this.pDiv.u.tVel.value = vel.read.texture;
    this.pDiv.render(gl, div);

    this.pScale.u.tMap.value = prs.read.texture;
    this.pScale.u.uMul.value = 0.8;
    this.pScale.u.uAdd.value = [0, 0, 0];
    this.pScale.render(gl, prs.write);
    prs.flip();
    this.pPressure.u.tDiv.value = div.texture;
    for (let i = 0; i < this.iterations; i++) {
      this.pPressure.u.tP.value = prs.read.texture;
      this.pPressure.render(gl, prs.write);
      prs.flip();
    }
    this.pGrad.u.tP.value = prs.read.texture;
    this.pGrad.u.tVel.value = vel.read.texture;
    this.pGrad.render(gl, vel.write);
    vel.flip();

    const adv = this.pAdvect;
    adv.u.uDt.value = dt;
    adv.u.tVel.value = vel.read.texture;
    adv.u.tMap.value = vel.read.texture;
    adv.u.uKeep.value = this.velocityKeep ** dt;
    adv.u.uDrain.value = 0;
    adv.render(gl, vel.write);
    vel.flip();
    adv.u.tVel.value = vel.read.texture;
    adv.u.tMap.value = dye.read.texture;
    adv.u.uKeep.value = this.dyeKeep ** dt;
    adv.u.uDrain.value = this.drain * dt;
    adv.render(gl, dye.write);
    dye.flip();
  }

  get passes() { return [this.pSplat, this.pAdvect, this.pDiv, this.pPressure, this.pGrad, this.pScale]; }

  get texture() { return this.dye.read.texture; }
}
