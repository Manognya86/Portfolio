// EFFECT 5: HYPERSPACE TUNNEL
//
// The aisle of a data hall, walked through at any speed up to light speed. Racks, coolant pipes and
// lamps were path-traced once and unrolled into a single picture; here every pixel looks up where
// its line of sight meets the walls. The polished floor is found the same way, one bounce further,
// so its reflections slide as they should. One number, `warp`, runs from 0 (a walk) to 1: exposure
// time stays the same while speed goes up, so the very lamps overhead are drawn out into lines.
import {
  AdditiveBlending, BufferAttribute, ClampToEdgeWrapping, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry, LinearFilter, LinearMipmapLinearFilter, Mesh, NoBlending,
  PerspectiveCamera, RepeatWrapping, RGBAFormat, Scene, ShaderMaterial, Vector2, WebGLRenderTarget,
} from 'three';
import { picture } from '../core/files.js';
import { Pass } from '../core/pass.js';
import { texture } from '../gl/cutout.js';
import { COMMON } from '../gl/glsl.js';

// The aisle in meters, seen from the eye: half its width, the floor, the ceiling, and how much of it is in the picture before it repeats.
const HALF = 1.25, FLOOR = -1.45, CEIL = 1.3, LONG = 7.2, ROUND = 4 * HALF + 2 * (CEIL - FLOOR);
const WALK = 1.5, TOP = 150;     // meters a second
const AROUND = LONG * 1000;      // where the count of meters starts again

// The picture keeps the fourth root of light, so that lamps and dark corners both fit in it.
const UNPACK = /* glsl */ `
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { vec3 e = texelFetch(tMap, ivec2(gl_FragCoord.xy), 0).rgb; e *= e; gl_FragColor = vec4(e * e * 40., 1.); }`;
// The same tunnel with its whole length averaged: what is left of it at light speed.
const AVERAGE = /* glsl */ `
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { vec3 c = vec3(0.); for (int i = 0; i < 64; i++) c += textureLod(tMap, vec2(vUv.x, (float(i) + .5) / 64.), 1.).rgb; gl_FragColor = vec4(c / 64., 1.); }`;

const DRIVE = /* glsl */ `
precision highp float;
${COMMON}
uniform sampler2D tWall, tMean;
uniform float uTime, uTravel, uWarp, uAspect, uTan, uPixel, uBlur, uRoll, uAim; uniform vec2 uEye;
varying vec2 vUv;
const float HALF = ${HALF.toFixed(3)}, LOW = ${FLOOR.toFixed(3)}, HIGH = ${CEIL.toFixed(3)}, ROUND = ${ROUND.toFixed(3)};
// How far it is along a line of sight to the next side wall, and to the floor or the ceiling.
vec2 reach(vec2 o, vec2 d) { return (mix(vec2(-HALF, LOW), vec2(HALF, HIGH), step(0., d)) - o) / (d + vec2(equal(d, vec2(0.))) * 1e-6); }
// Where it meets the aisle: meters ahead, and the place around it. From the left edge of the floor
// to the right, up the racks, back along the ceiling and down the other racks.
vec2 meet(vec2 o, vec2 d, vec2 k, bool level) {
  float t = level ? k.y : k.x; vec2 h = clamp(o + d * t, vec2(-HALF, LOW), vec2(HALF, HIGH));
  return vec2(t, (level ? (d.y < 0. ? h.x + HALF : 3. * HALF + (HIGH - LOW) - h.x) : (d.x > 0. ? 2. * HALF + h.y - LOW : 4. * HALF + (HIGH - LOW) + HIGH - h.y)) / ROUND);
}
// The light coming from there. wide, deep: how much of the wall, across and along, falls into this pixel.
vec3 light(vec2 m, float wide, float deep) {
  vec2 uv = vec2(m.y, (m.x + uTravel) / ${LONG});
  vec3 near = textureGrad(tWall, uv, vec2(wide / ROUND, 0.), vec2(0., (deep + uBlur) / ${LONG})).rgb;
  return mix(near, textureLod(tMean, vec2(m.y, .5), log2(max(wide / ROUND * 2048., 1.))).rgb, smoothstep(.45, 1.9, uBlur + deep * .22));
}
// Fine lines take their color from where they are: lamps above, status lights at the sides.
vec3 tint(float a) {
  float up = sin(a), side = abs(cos(a));
  return mix(mix(vec3(.30, .46, 1.), vec3(.22, 1., .62), smoothstep(.55, .98, side) * .55), vec3(.86, .93, 1.), smoothstep(.20, .80, up));
}
float streak(float a, float z, float n, float s) {
  float cell = a * n / 6.28318, id = floor(cell);
  float v = noise2(vec2(id * 7.13 + s, z * (.5 + .5 * hash11(id * 1.7 + s)) + uTravel * .11 * (.6 + hash11(id + s) * 1.2)));
  return smoothstep(.62, .98, v) * smoothstep(.5, .12, abs(fract(cell) - .5));
}
// What is seen on one of the four sides.
vec3 surface(vec2 d, vec2 reached, bool level, float px) {
  vec2 m = meet(uEye, d, reached, level);
  float far = m.x, wide = px * far;
  vec3 c = light(m, wide, wide * far / (level ? abs(uEye.y - (d.y < 0. ? LOW : HIGH)) : HALF));
  // The polished floor reflects more the flatter one looks at it, and smears the lamps along the way.
  if (level && d.y < 0. && far < 60.) {
    vec2 at = uEye + d * far, e = vec2(d.x, -d.y), q = reach(at, e);
    float cosine = -d.y / length(vec3(d, 1.)), f = .035 + .965 * pow(1. - cosine, 5.), rough = .035;
    vec2 k = meet(at, e, q, q.y < q.x); float all = far + k.x, lamps = smoothstep(1.25, .8, q.y / q.x);
    // Tiles are never perfectly level: each throws the picture back a hair differently.
    vec2 tile = floor(vec2((at.x + HALF) / .625, (far + uTravel) / .6));
    // Roughness draws a reflection out toward the viewer: a lamp overhead along the aisle, a light in a rack from top to bottom.
    vec3 thrown = light(vec2(k.x + far + (hash12(tile) - .5) * .02 * k.x, k.y + (hash12(tile + 7.) - .5) * .00015 * all),
      px * all + rough * k.x * mix(2.4, .9, lamps), px * all * all / HIGH + rough * mix(.6 * k.x, all * (1. + all * .25), lamps));
    // The holes of the grilles and the joints are darker than what is around them, and throw nothing back.
    float around = dot(textureLod(tWall, vec2(m.y, (far + uTravel) / ${LONG}), log2(float(textureSize(tWall, 0).x) / 64.)).rgb, vec3(1.));
    c = mix(c, thrown, f * .92 * clamp(dot(c, vec3(1.)) / (around * .8 + 1e-4), 0., 1.));
  }
  return c;
}
void main() {
  vec2 d = vec2((vUv.x * 2. - 1. - uAim) * uAspect, vUv.y * 2. - 1.) * uTan;
  float cr = cos(uRoll), sr = sin(uRoll);
  d = mat2(cr, -sr, sr, cr) * d;
  float r = length(d) + 1e-4, px = uPixel * uTan;
  vec2 q = reach(uEye, d);
  float edge = 1. / q.x - 1. / q.y, far = min(q.x, q.y);      // changes evenly across the screen, unlike the distances
  // Along the four edges of the aisle a pixel sees a little of both sides.
  float both = max(.5 - abs(edge) / max(length(vec2(dFdx(edge), dFdy(edge))), 1e-6), 0.);
  vec3 c = surface(d, q, edge < 0., px);
  if (both > .01) c = mix(c, surface(d, q, edge >= 0., px), both);
  // It fades into bright haze, long before the picture runs out of detail.
  float haze = 1. - exp(-far * .022);
  c = mix(c, vec3(.42, .50, .60) * (.12 + .88 * smoothstep(14., 90., far)), haze);
  // Light speed: fine lines between the lamps, and the point where they all come from.
  float a = atan(d.y, d.x), rr = r / uTan * .5;
  if (uWarp > .015) {
    float wz = .55 / rr * mix(1.6, .16, sqrt(uWarp));
    float s = streak(a, wz, 150., 3.) * .5 + streak(a, wz * 1.4, 310., 11.) * .75;
    c = mix(c, c * c * vec3(.70, .82, 1.05), smoothstep(.1, .8, uWarp) * .8) + tint(a) * s * smoothstep(.02, .42, rr) * smoothstep(0., .5, uWarp) * (.10 + 1.05 * uWarp);
    float w2 = uWarp * uWarp, core = exp(-rr * mix(22., 9.5, w2)) + .22 * exp(-rr * mix(30., 3.2, w2));
    c += mix(vec3(.30, .42, .9), vec3(.80, .88, 1.), uWarp) * core * 1.6 * w2;
  }
  c *= vec3(.94, .99, 1.07) * (1.04 - .40 * smoothstep(.35, 1.25, rr));
  c = srgb(tonemap(c * 1.55));
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .016, 1.);
}`;

export class Tunnel {
  constructor(gl, { lite = false } = {}) {
    this.gl = gl;
    this.lite = lite;
    this.warp = 0;
    this.pace = 0;             // the speed that the passing years ask for
    this.heading = 1;          // 1 forward, -1 back
    this.way = 1;              // the same, without a jolt
    this.travel = 0;
    this.time = 0;
    this.boost = 0;            // a floor for the speed, used on the way out
    this.aim = 0;              // where the far end is across the screen: 0 in the middle, 1 on the right edge
    this.eye = new Vector2();
    this.look = new Vector2();
    this.camera = new PerspectiveCamera(66, 1, 0.05, 200);
    this.scene = new Scene();

    // Fine lines, invisible until the speed comes up.
    const n = lite ? 620 : 1700;
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array([-1, 0, 0, 1, 0, 0, 1, 1, 0, -1, 0, 0, 1, 1, 0, -1, 1, 0]), 3));
    const seed = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) seed.set([Math.random() * Math.PI * 2, 0.45 + 0.78 * Math.random() ** 0.7, Math.random(), Math.random()], i * 4);
    g.setAttribute('aSeed', new InstancedBufferAttribute(seed, 4));
    g.instanceCount = n;
    this.u = { uTravel: { value: 0 }, uWarp: { value: 0 }, uTime: { value: 0 }, uPxY: { value: 1 } };
    this.streaks = new Mesh(g, new ShaderMaterial({
      vertexShader: /* glsl */ `
        attribute vec4 aSeed; uniform float uTravel, uWarp, uPxY; varying vec2 vQ; varying vec3 vCol;
        void main() {
          float len = mix(.03, 15., pow(uWarp, 1.6)) * (.4 + aSeed.w * 1.2);
          float depth = 62.;
          float head = mod(aSeed.z * depth + uTravel * (.7 + aSeed.w * .6), depth + len);
          float z = -depth + head;
          vec3 c = vec3(cos(aSeed.x), sin(aSeed.x), 0.) * aSeed.y;
          vec4 a = modelViewMatrix * vec4(c + vec3(0., 0., z), 1.);
          vec4 b = modelViewMatrix * vec4(c + vec3(0., 0., z - len), 1.);
          a.z = min(a.z, -.06); b.z = min(b.z, -.065);
          vec4 pa = projectionMatrix * a, pb = projectionMatrix * b;
          vec2 sa = pa.xy / pa.w, sb = pb.xy / pb.w;
          float asp = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 d = (sa - sb) * vec2(asp, 1.);
          float l = length(d);
          d = l > 1e-5 ? d / l : normalize(c.xy);
          vec4 pp = mix(pb, pa, position.y);
          float dist = mix(-b.z, -a.z, position.y);
          float width = max(mix(.013, .0056, sqrt(uWarp)) * (.35 + aSeed.w * aSeed.w * 1.4) / dist * projectionMatrix[1][1], uPxY * 1.3);
          vec2 off = vec2(-d.y, d.x) * position.x * width;
          pp.xy += off / vec2(asp, 1.) * pp.w;
          gl_Position = pp;
          vQ = position.xy;
          float up = sin(aSeed.x), side = abs(cos(aSeed.x)), pick = fract(aSeed.z * 17.3);
          vec3 green = vec3(.20, 1., .58), white = vec3(.84, .92, 1.), blue = vec3(.28, .42, 1.);
          vCol = mix(mix(blue, green, step(pick, smoothstep(.4, 1., side) * .35)), white, step(pick, .22 + smoothstep(.0, .9, up) * .6));
          float near = smoothstep(.07, 3., -a.z), far = smoothstep(62., 30., -b.z);
          vCol *= near * far * 2.6 * (.25 + aSeed.w) * smoothstep(.03, .45, uWarp);
        }`,
      fragmentShader: /* glsl */ `
        precision highp float; varying vec2 vQ; varying vec3 vCol;
        void main() {
          float side = 1. - abs(vQ.x);
          gl_FragColor = vec4(vCol * side * side * pow(vQ.y, 1.6) * smoothstep(1., .97, vQ.y) * 1.25, 1.);
        }`,
      uniforms: this.u, blending: AdditiveBlending, premultipliedAlpha: true, transparent: true, depthTest: false, depthWrite: false, side: 2,
    }));
    this.streaks.frustumCulled = false;
    this.scene.add(this.streaks);
    this.wall = new Pass(DRIVE, {
      ...this.u, tWall: { value: null }, tMean: { value: null }, uAspect: { value: 1 }, uTan: { value: 0.6 }, uPixel: { value: 0.002 }, uBlur: { value: 0 },
      uEye: { value: this.eye }, uRoll: { value: 0 }, uAim: { value: 0 },
    });
  }

  /** Fetches the picture of the walls and unpacks it into real amounts of light. */
  async prepare() {
    const image = await picture(`studio/${this.lite ? 's-' : ''}aisle.webp`), { gl } = this;
    const make = (w, h, wrapT) => new WebGLRenderTarget(w, h, {
      type: HalfFloatType, format: RGBAFormat, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter, magFilter: LinearFilter,
      wrapS: ClampToEdgeWrapping, wrapT, anisotropy: Math.min(this.lite ? 4 : 8, gl.capabilities.getMaxAnisotropy()),
    });
    const full = make(image.width, image.height, RepeatWrapping), mean = make(image.width, 1, ClampToEdgeWrapping), source = texture(image, false);
    const run = (code, map, to) => {
      const p = new Pass(code, { tMap: { value: map } }, { blending: NoBlending });
      p.render(gl, to);
      p.material.dispose();
    };
    gl.setScissorTest(false);
    run(UNPACK, source, full);
    run(AVERAGE, full.texture, mean);
    gl.setRenderTarget(null);
    source.dispose();
    this.wall.u.tWall.value = full.texture;
    this.wall.u.tMean.value = mean.texture;
    return this;
  }

  warm() { return Promise.all([this.wall.compile(this.gl), this.gl.compileAsync(this.scene, this.camera)]); }

  setSize(w, h, pr) {
    this.w = w;
    this.h = h;
    this.camera.aspect = w / h;
    this.fov = 66 + 42 * Math.max(0, Math.min(0.55, 1 - w / h));        // a wider view where the screen is narrow, or the racks would be out of sight
    this.wall.u.uAspect.value = w / h;
    this.wall.u.uPixel.value = 2 / (h * pr);
    this.u.uPxY.value = 2 / (h * pr);
  }

  /** How many years go by in a second. Less than none: the reader is on the way back. */
  pass(years) {
    this.pace = Math.min(0.94, (Math.abs(years) / 3) ** 0.6);
    if (Math.abs(years) > 0.02) this.heading = Math.sign(years);
  }

  update(dt) {
    this.time += dt;
    const goal = Math.max(this.pace, this.boost);
    this.warp += (goal - this.warp) * (1 - Math.exp(-dt * (goal > this.warp ? 7.5 : 4.2)));
    if (this.warp < 0.002) this.warp = 0;
    if (this.warp < 0.03) this.heading = 1;            // a walk always goes forward
    this.way += (this.heading - this.way) * (1 - Math.exp(-dt * 7));
    const speed = (WALK + TOP * this.warp ** 1.7) * this.way;
    this.travel = (this.travel + dt * speed + AROUND) % AROUND;
    this.eye.x += (this.look.x * 0.5 - this.eye.x) * (1 - Math.exp(-dt * 3));
    this.eye.y += (this.look.y * 0.3 - this.eye.y) * (1 - Math.exp(-dt * 3));
    const roll = Math.sin(this.time * 0.13) * 0.008 + this.warp * 0.10;
    const c = this.camera, w = this.wall.u;
    c.fov = this.fov + 32 * this.warp;
    c.position.set(this.eye.x, this.eye.y, 0);
    c.rotation.z = -roll;
    c.updateProjectionMatrix();
    c.projectionMatrix.elements[8] = -this.aim;
    c.updateMatrixWorld();
    this.u.uTravel.value = this.travel;
    this.u.uWarp.value = this.warp;
    this.u.uTime.value = this.time;
    w.uBlur.value = dt ? Math.abs(speed) / 40 : 0;   // an exposure of a fortieth of a second
    w.uTan.value = Math.tan((c.fov * Math.PI) / 360);
    w.uRoll.value = roll;
    w.uAim.value = this.aim;
  }

  render({ x, y, w, h }) {
    const gl = this.gl;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.wall.render(gl, null);
    if (this.warp > 0.03) gl.render(this.scene, this.camera);
  }
}
