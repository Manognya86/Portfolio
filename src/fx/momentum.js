// EFFECT 2: OBJECT CLICK MOMENTUM
//
// Skills printed on lithium cells, piled on a window sill on a wet evening. Click one and it takes a real
// impulse at the point you clicked, then hands its momentum on through the pile. Masses
// are those of real cells and gravity is the Moon's, so there is time to watch.
// The physics is in core/physics.js; this file draws it and turns clicks into blows.
import {
  BackSide, BufferAttribute, CanvasTexture, FrontSide, InstancedBufferAttribute, InstancedBufferGeometry, LinearMipmapLinearFilter, Mesh,
  PerspectiveCamera, RepeatWrapping, Scene, ShaderMaterial, Vector2, Vector3, Vector4,
} from 'three';
import { Pass } from '../core/pass.js';
import { Body, World } from '../core/physics.js';
import { photograph } from '../gl/cutout.js';
import { COMMON } from '../gl/glsl.js';
import { hex } from '../gl/light.js';

// Length, diameter (mm) and mass (g) of three common formats.
const FORMATS = { 18650: [65, 18.4, 48], 21700: [70, 21.3, 70], 26650: [65.5, 26.2, 92] };
const FLICK = 44000;          // one click, in g mm/s (0.044 kg m/s)
const FOV = 24;

const FACE = '"Schibsted Grotesk", sans-serif';
const TILE = [512, 150];
const MID = 228;              // the middle of the printed part; the plus sign and the rolled neck take the rest
const COLS = 4;

/** All labels in one texture: red channel is the name, green the small print of a real wrap. */
function atlas(names, formats) {
  const rows = Math.ceil(names.length / COLS);
  const c = document.createElement('canvas');
  c.width = TILE[0] * COLS;
  c.height = TILE[1] * rows;
  const g = c.getContext('2d');
  g.fillStyle = '#000';
  g.fillRect(0, 0, c.width, c.height);
  g.textBaseline = 'alphabetic';
  names.forEach((name, i) => {
    g.save();
    g.translate((i % COLS) * TILE[0], Math.floor(i / COLS) * TILE[1]);
    g.beginPath();
    g.rect(0, 0, ...TILE);
    g.clip();
    // The name, spelled as in the list and as large as the sleeve allows.
    g.textAlign = 'center';
    g.fillStyle = '#f00';
    g.font = `800 90px ${FACE}`;
    const size = Math.min(90, (90 * 384) / g.measureText(name).width);
    g.font = `800 ${size}px ${FACE}`;
    g.fillText(name, MID, 60 + size * 0.35);
    // Format, chemistry and voltage; then what every wrap has to carry.
    g.fillStyle = g.strokeStyle = '#0f0';
    g.textAlign = 'left';
    let x = 36;
    const add = (text, px = 21, y = 131) => { g.font = `600 ${px}px ${FACE}`; g.fillText(text, x, y); x += g.measureText(text).width; };
    add(`${formats[i]}   `);
    if (formats[i] === '26650') { add('LiFePO'); add('4', 14.5, 134.5); add(' 3.2 V'); } else add('Li-ion 3.6 V');
    x = 36;
    add('Rechargeable. Do not short, crush or open.', 9.5, 144);
    g.fillRect(435, 57, 16, 4);
    g.fillRect(441, 51, 4, 16);
    bin(g, 352, 113, 28);
    matrix(g, 390, 112, 30, i);
    g.restore();
  });
  const t = new CanvasTexture(c);
  t.anisotropy = 8;
  t.minFilter = LinearMipmapLinearFilter;
  t.rows = rows;
  return t;
}

/** The crossed-out bin: not to be thrown away. */
function bin(g, x, y, s) {
  g.save();
  g.translate(x, y);
  g.scale(s / 28, s / 28);
  g.lineWidth = 2.2;
  g.beginPath();
  g.moveTo(6, 7); g.lineTo(8.4, 23); g.lineTo(18.6, 23); g.lineTo(21, 7);
  g.moveTo(4, 7); g.lineTo(23, 7);
  g.moveTo(10.5, 4); g.lineTo(16.5, 4);
  g.moveTo(2, 25); g.lineTo(25, 2);
  g.moveTo(2, 2); g.lineTo(25, 25);
  g.stroke();
  g.fillRect(4, 27, 19, 3);
  g.restore();
}

/** Looks like the little square code printed on cells. It holds nothing. */
function matrix(g, x, y, s, seed) {
  const n = 12, d = s / n;
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const h = Math.sin(i * 12.9898 + j * 78.233 + seed * 3.7) * 43758.5453;
    if (i === 0 || j === n - 1 || (j === 0 ? i % 2 === 0 : i === n - 1 ? j % 2 === 1 : h - Math.floor(h) > 0.5)) g.fillRect(x + i * d, y + j * d, d + 0.3, d + 0.3);
  }
}

/**
 * A cell along x, one unit long and one unit across: sleeve shrunk over a rolled neck, white ring, steel cap.
 * attributes: position, normal, aS (u along, v around, kind)
 */
function cellShape(seg) {
  const pos = [], nor = [], s = [], ix = [];
  // [mm along, mm from the axis, what starts here] on an 18650. 0 sleeve, 1 steel, 2 white ring
  const prof = [
    [0.25, 0, 1], [0.05, 6.6, 1], [0, 7.3, 0], [0.12, 8.2, 0], [0.5, 8.85, 0], [1.2, 9.16, 0], [2.2, 9.2, 0],
    ...[9, 16, 23, 30, 37, 44, 51].map((x) => [x, 9.2, 0]),
    [58.2, 9.2, 0], [59, 9.12, 0], [59.6, 8.8, 0], [60.1, 8.42, 0], [60.7, 8.28, 0], [61.3, 8.42, 0], [61.8, 8.82, 0], [62.4, 9.1, 0], [63.1, 9.17, 0], [63.8, 9.02, 0], [64.25, 8.6, 0], [64.35, 8, 0],
    [64.3, 7.7, 2], [63.9, 7.4, 2], [63.9, 4.7, 1], [64.5, 4.5, 1], [64.95, 4.2, 1], [65.1, 3.7, 1], [65.1, 0, 1],
  ].map(([x, y, k]) => [x / 65 - 0.5, y / 18.4, k]);
  const flat = prof.slice(1).map(([x1, r1], k) => {
    const [x0, r0] = prof[k], l = Math.hypot((x1 - x0) * 3.53, r1 - r0) || 1;       // 3.53: as long as it is across
    return [-(r1 - r0) / l, ((x1 - x0) * 3.53) / l];
  });
  // Bands that meet at a gentle angle share a normal, so highlights run on over the bend.
  const at = (k, j) => {
    const a = flat[k], b = flat[j];
    if (!b || prof[k][2] !== prof[j][2] || a[0] * b[0] + a[1] * b[1] < 0.3) return a;
    const l = Math.hypot(a[0] + b[0], a[1] + b[1]);
    return [(a[0] + b[0]) / l, (a[1] + b[1]) / l];
  };
  for (let k = 0; k < prof.length - 1; k++) {
    const [x0, r0, kind] = prof[k], [x1, r1] = prof[k + 1], n0 = at(k, k - 1), n1 = at(k, k + 1);
    const base = pos.length / 3;
    for (let j = 0; j <= seg; j++) {
      const a = (j / seg) * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a);
      for (const [x, r, [nx, nr]] of [[x0, r0, n0], [x1, r1, n1]]) {
        pos.push(x, r * sn, r * c);
        nor.push(nx, nr * sn, nr * c);
        s.push(x + 0.5, j / seg, kind);
      }
    }
    for (let j = 0; j < seg; j++) { const q = base + j * 2; ix.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
  }
  return { pos: new Float32Array(pos), nor: new Float32Array(nor), s: new Float32Array(s), ix };
}

// The evening outside, out of focus, seen through a window with rain on it.
const WINDOW = /* glsl */ `
precision highp float;
${COMMON}
uniform sampler2D tView, tDrops; uniform float uTime, uFloor, uTank, uTall, uMm; uniform vec2 uSize; varying vec2 vUv;
uniform vec4 uAxis[BODIES]; uniform float uThick[BODIES]; uniform int uCount;
// p: css px from the middle of the sill, upwards.
vec3 view(vec2 p, float blur) {
  // The far bank stands above the pile; in front of it is water, with the lights in it once more.
  float tall = max(uTank * 2.2, uSize.x * .64), y = p.y - uTank * .40, wet = smoothstep(4., -10., y);
  vec3 c = lin(textureLod(tView, vec2(p.x / (tall * 1.6) + .5, 1. - abs(y) * mix(1., .72, wet) / tall), blur + wet * 3.2).rgb);
  return c * mix(1., .52, wet);
}
// A drop that runs down the glass in fits and starts, and the clear track it leaves. xy: slope, z: water, w: wiped
vec4 run(vec2 p, float wide, float seed) {
  float col = floor(p.x / wide), h = hash11(col * 1.37 + seed), k = hash11(col * 2.91 + seed + 5.);
  float tall = uTall + 260., t = uTime * (.022 + .030 * h) + k * 9., n = floor(t);
  float f = fract(t), y = (f + sin(f * 6.28318 * 7.) * .018 + sin(f * 6.28318 * 3.) * .03) * tall - 130.;
  float r = mix(5., 10.5, hash11(col + n * 3.3 + seed));
  float down = uTall - p.y;                                                     // from the top edge
  float x = (col + .5) * wide + (hash11(col * 5.1 + n) - .5) * (wide - 5. * r) + (noise2(vec2(down * .011, col * 7. + n)) - .5) * 26.;
  vec2 q = vec2(p.x - x, down - y);
  float behind = -q.y;
  // The drop itself, heavier at the bottom.
  vec2 d = q / vec2(r, r * 1.45); d.x *= 1. + .38 * smoothstep(.3, -1., d.y);
  float in1 = 1. - dot(d, d);
  vec4 o = vec4(-d.x, d.y, 1., 1.) * smoothstep(0., .22, in1);
  // Beads left along the track, drying up.
  float w = smoothstep(r * .72, r * .5, abs(q.x)) * smoothstep(0., 12., behind) * smoothstep(tall * .62, tall * .25, behind);
  float step1 = r * 3.4, id = floor(down / step1), b = hash11(id * 3.7 + col + n), br = r * .42 * b * smoothstep(tall * .5, 0., behind);
  vec2 e = vec2(q.x - (b - .5) * r * .5, down - (id + .5) * step1) / max(br, .1);
  float in2 = (1. - dot(e, e)) * step(1., br) * step(r * 1.6, behind);
  o = mix(o, vec4(-e.x, e.y, 1., 1.), smoothstep(0., .4, in2) * (1. - o.z));
  o.w = max(o.w, w);
  return o;
}
void main() {
  vec2 p = vec2((vUv.x - .5) * uSize.x, (vUv.y - uFloor) * uSize.y);
  vec3 c;
  if (p.y >= 0.) {
    vec4 a = run(p, 116., 3.), b = run(p + vec2(57., 0.), 171., 29.);
    if (b.w > a.w) a = b;
    vec3 t = texture2D(tDrops, vec2(p.x, -p.y) / 700.).rgb;
    vec3 d = vec3((t.rg - .5) / .42 * vec2(1., -1.), smoothstep(.25, .75, t.b)) * (1. - a.w);
    d = mix(d, a.xyz, a.z);
    float calm = smoothstep(uTank * 1.30, uTank * .72, p.y);
    // The glass is a little misted, except where a drop has just wiped it.
    c = view(p, 0.) * (.92 + .08 * a.w) + vec3(.0055, .0080, .0120) * (1. - a.w);
    c *= 1. - .34 * exp(-p.y / (uTank * .42));                          // the pile keeps some light out
    if (d.z > .01) {
      // Each drop is a small wide-angle lens: the whole evening is in there, upside down.
      vec2 l = vec2(p.x, mix(uTank * .62, p.y, .22)) + d.xy * uTank * vec2(1.1, .95);
      float edge = dot(d.xy, d.xy);
      vec3 w = view(l, 2.2) * (1.7 - 1.2 * smoothstep(.35, 1.25, edge));
      float glint = pow(sat(dot(normalize(vec3(-d.xy, 1.1)), normalize(vec3(-.45, .72, .8)))), 34.);
      w += vec3(.70, .79, .88) * glint * .55;
      // Behind the text a drop keeps its shape, dark above and light below, but none of its sparkle.
      vec3 hush = c * mix(.66, 1.62, smoothstep(-.85, .8, d.y)) + vec3(.017, .020, .024) * glint;
      c = mix(c, mix(hush, w, calm), d.z);
    }
  } else {
    // The sill: dark and polished, so the window is in it again.
    float d = -p.y / max(uFloor * uSize.y, 1.);
    c = view(vec2(p.x, -p.y * 1.5 + 4.), 1.5 + 3. * sqrt(d)) * mix(.34, .10, d) + vec3(.0045, .0062, .0092);
    c += vec3(.13, .165, .21) * smoothstep(1.6, 0., -p.y);
    // Where a cell touches it, and close by, no light gets in.
    vec2 q = p / uMm; float near = 99.;
    for (int i = 0; i < BODIES; i++) {
      if (i >= uCount) break;
      vec4 a = uAxis[i];
      near = min(near, length(a.xy + a.zw * clamp(dot(q - a.xy, a.zw) / max(dot(a.zw, a.zw), 1.), -1., 1.) - q) - uThick[i]);
    }
    c *= 1. - .92 * exp(-.42 * max(near, 0.));
  }
  c = srgb(min(c, 1.));
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .012, 1.);
}`;

const CELL_VERT = /* glsl */ `
attribute vec3 aS; attribute vec4 iPose, iSize; attribute vec3 iSkin, iInk; attribute vec3 iTile;
uniform float uMirror; uniform vec4 uAxis[BODIES]; uniform float uThick[BODIES]; uniform int uCount;
varying vec3 vN, vW, vSkin, vInk; varying vec2 vTile, vUv; varying float vKind, vGlow, vHeight, vWrap, vHeld, vOpen;
void main() {
  // iPose: x, y, angle, roll. iSize: length, diameter, glow, held
  float cr = cos(iPose.w), sr = sin(iPose.w), ca = cos(iPose.z), sa = sin(iPose.z);
  vec3 p = position * vec3(iSize.x, iSize.y, iSize.y), n = normalize(normal * vec3(iSize.y / iSize.x * 3.53, 1., 1.));
  p.yz = vec2(cr * p.y - sr * p.z, sr * p.y + cr * p.z); n.yz = vec2(cr * n.y - sr * n.z, sr * n.y + cr * n.z);
  p.xy = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y); n.xy = vec2(ca * n.x - sa * n.y, sa * n.x + ca * n.y);
  p.xy += iPose.xy;
  // How much of the room this point can see past the sill and the cells around it.
  vOpen = 1. - .62 * (.5 - .5 * n.y) * exp(-max(p.y, 0.) * .085);
  for (int i = 0; i < BODIES; i++) {
    if (i >= uCount) break;
    vec4 a = uAxis[i];
    if (abs(a.x - iPose.x) + abs(a.y - iPose.y) < .01) continue;
    vec3 d = vec3(a.xy + a.zw * clamp(dot(p.xy - a.xy, a.zw) / max(dot(a.zw, a.zw), 1.), -1., 1.), 0.) - p;
    float l = length(d), r = uThick[i];
    vOpen *= 1. - .80 * clamp(dot(n, d) / l + .12, 0., 1.) * min(1., r * r / (l * l));
  }
  p.y *= uMirror; n.y *= uMirror;
  vW = p; vN = n; vKind = aS.z; vUv = aS.xy; vTile = iTile.xy; vSkin = iSkin; vInk = iInk; vGlow = iSize.z; vHeight = p.y; vHeld = iSize.w;
  vWrap = (iSize.y / iSize.x) / (18.4 / 65.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`;

const CELL_FRAG = /* glsl */ `
precision highp float;
${COMMON}
uniform sampler2D tAtlas, tEnv; uniform vec2 uGrid; uniform vec3 uCam; uniform float uMirror, uTop;
varying vec3 vN, vW, vSkin, vInk; varying vec2 vTile, vUv; varying float vKind, vGlow, vHeight, vWrap, vHeld, vOpen;
// The room: two soft lights over the viewer's shoulder, and the city at night all round.
vec3 room(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  return e * e * e * 16.;
}
void main() {
  // Above the tray there is text to read. Cells come into view at its edge.
  float here = max(vHeld, smoothstep(uTop + 4., uTop - 24., vHeight));
  if (here < .01) discard;
  vec3 N = normalize(vN), V = normalize(uCam - vW);
  // Shrunk plastic is never quite straight.
  float sleeved = step(vKind, .5);
  N = normalize(N + (vec3(noise2(vUv * vec2(11., 7.) + vTile * 3.7), noise2(vUv * vec2(17., 9.) + vTile * 5.1 + 9.), .5) - .5) * vec3(.10, .05, 0.) * sleeved);
  vec3 R = reflect(-V, N);
  float fres = pow(1. - sat(dot(N, V)), 5.);
  // The label is on the sleeve twice, the second time the other way round: one of them can always be read.
  float turn = vUv.y * 1.5;
  // Fat cells have more sleeve to spare, so the lettering keeps its shape.
  vec2 q = vec2(vUv.x, .5 - (fract(vUv.y * 2.) - .5) * 1.5 * vWrap);
  float on = step(abs(q.y - .5), .5);
  // The plus sign stays at its end.
  if (vUv.y > .5) { q.y = 1. - q.y; if (q.x < .83) { on *= step(.05, q.x); q.x = MID * 2. / 512. - q.x; } }
  vec2 uv = (vTile + clamp(q, .004, .996)) / uGrid;
  vec2 gx = vec2(dFdx(vUv.x), dFdx(turn) * vWrap) / uGrid, gy = vec2(dFdy(vUv.x), dFdy(turn) * vWrap) / uGrid;
  vec3 t = textureGrad(tAtlas, vec2(uv.x, 1. - uv.y), gx, gy).rgb * on;
  vec3 base = vKind < .5 ? mix(vSkin, vInk, max(t.r, t.g * .86)) : vKind < 1.5 ? vec3(.70, .71, .72) : vec3(.80, .81, .79);
  float metal = step(.5, vKind) * step(vKind, 1.5);
  float key = sat(dot(N, vec3(-.17, .76, .63)) * .82 + .18);
  vec3 lit = mix(vec3(.075, .125, .14), vec3(.25, .33, .35), N.y * .5 + .5) + key * vec3(1., .975, .93) * 1.02;
  float open = vOpen * vOpen;
  vec3 c = base * lit * mix(vOpen, open, .5) * (1. - metal * .72);
  c += room(R, 2.1 - metal * .1) * mix(vec3(.046 + .75 * fres), base * .85, metal) * mix(.12, 1., open);
  c = c * (1. + .55 * vGlow) + mix(vSkin, vec3(1.), .25) * vGlow * (.10 + .5 * fres);
  // Keep the hue of the sleeve while the light rolls off: orange must not turn yellow.
  float l = max(max(c.r, c.g), max(c.b, 1e-4));
  vec3 kept = c * (tonemap(vec3(l)).x / l);
  c = mix(tonemap(c), kept, .7);
  if (uMirror < 0.) {
    gl_FragColor = vec4(srgb(c), exp(vHeight * .050) * .30 * smoothstep(.2, -.6, vHeight));
    return;
  }
  gl_FragColor = vec4(srgb(c), here);
}`;

export class Momentum {
  /**
   * @param cells [{ name, format, skin, ink }]
   * @param tank  the DOM element the cells live in; its bottom edge is the edge of the sill
   */
  constructor(gl, cells, tank, { lite = false, reduced = false } = {}) {
    this.gl = gl;
    this.tank = tank;
    this.reduced = reduced;
    this.time = 0;
    this.cells = cells.map((c) => ({ ...c, body: null, roll: 0, spin: 0, over: 0, glow: 0, on: false }));
    this.world = new World({ gravity: 1620 });
    this.world.onHit = (A, B, speed) => this.hit(A, B, speed);
    this.chain = null;
    this.started = false;
    this.hover = null;
    this.ghosts = [];          // cells on their way out: drawn, but no longer solid

    const n = this.cells.length;
    const shape = cellShape(lite ? 24 : 40);
    const g = new InstancedBufferGeometry();
    g.setAttribute('position', new BufferAttribute(shape.pos, 3));
    g.setAttribute('normal', new BufferAttribute(shape.nor, 3));
    g.setAttribute('aS', new BufferAttribute(shape.s, 3));
    g.setIndex(shape.ix);
    this.pose = new InstancedBufferAttribute(new Float32Array(n * 4), 4);
    this.size = new InstancedBufferAttribute(new Float32Array(n * 4), 4);
    const skin = new Float32Array(n * 3), ink = new Float32Array(n * 3), tile = new Float32Array(n * 3);
    this.cells.forEach((c, i) => {
      const a = hex(c.skin), b = hex(c.ink);
      skin.set([a.x, a.y, a.z], i * 3);
      ink.set([b.x, b.y, b.z], i * 3);
      tile.set([i % COLS, Math.floor(i / COLS), 0], i * 3);
    });
    g.setAttribute('iPose', this.pose);
    g.setAttribute('iSize', this.size);
    g.setAttribute('iSkin', new InstancedBufferAttribute(skin, 3));
    g.setAttribute('iInk', new InstancedBufferAttribute(ink, 3));
    g.setAttribute('iTile', new InstancedBufferAttribute(tile, 3));
    this.geo = g;

    const tAtlas = atlas(this.cells.map((c) => c.name), this.cells.map((c) => c.format));
    this.shared = {
      tAtlas: { value: tAtlas }, tEnv: { value: null }, uGrid: { value: new Vector2(COLS, tAtlas.rows) },
      uCam: { value: new Vector3() }, uTop: { value: 1e4 },      // height of the tray's top edge, in mm
      uAxis: { value: this.cells.map(() => new Vector4()) }, uThick: { value: new Float32Array(n) }, uCount: { value: 0 },
    };
    const make = (mirror) => {
      const m = new Mesh(g, new ShaderMaterial({
        vertexShader: CELL_VERT, fragmentShader: CELL_FRAG, side: mirror < 0 ? BackSide : FrontSide, transparent: true, depthWrite: true,      // a mirror turns every face round
        defines: { BODIES: n, MID: `${MID}.` }, uniforms: { ...this.shared, uMirror: { value: mirror } },
      }));
      m.frustumCulled = false;
      return m;
    };
    this.reflection = make(-1);
    this.reflection.renderOrder = -1;
    this.scene = new Scene();
    this.scene.add(this.reflection, make(1));
    this.camera = new PerspectiveCamera(FOV, 1, 10, 6000);
    this.bg = new Pass(WINDOW, {
      tView: { value: null }, tDrops: { value: null }, uTime: { value: 0 }, uFloor: { value: 0.1 }, uTank: { value: 400 }, uTall: { value: 900 }, uMm: { value: 1 }, uSize: { value: new Vector2(1, 1) },
      uAxis: this.shared.uAxis, uThick: this.shared.uThick, uCount: this.shared.uCount,
    }, { defines: { BODIES: n } });
  }

  /** Fetches the evening, the rain on the window, and the room the cells reflect. */
  async prepare() {
    const [view, drops, room] = await Promise.all(['rain', 'drops', 'env-studio'].map((n) => photograph(`studio/${n}.webp`)));
    drops.wrapS = drops.wrapT = room.wrapS = RepeatWrapping;
    this.bg.u.tView.value = view;
    this.bg.u.tDrops.value = drops;
    this.shared.tEnv.value = room;
    return this;
  }

  /** Compiles the shaders off the main thread. */
  warm() { return Promise.all([this.bg.compile(this.gl), this.gl.compileAsync(this.scene, this.camera)]); }

  setSize(w, h) {
    this.w = w;
    this.h = h;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    const tw = this.tank.clientWidth;
    // Cells keep a readable size: about an eighth of a desktop screen, 40% of a phone.
    this.scale = Math.max(2.2, Math.min(3.4, tw / 545));
    this.shared.uTop.value = this.tank.clientHeight / this.scale;
    const width = tw / this.scale;
    if (width === this.width) return;
    this.width = width;
    // How many cells the sill holds without burying each other: all of them on a wide screen.
    const room = width * Math.min(this.tank.clientHeight / this.scale, 260) * (0.44 + Math.min(width, 545) * 0.00024);
    let used = 0;
    const fits = this.cells.filter((c) => { const f = FORMATS[c.format]; used += f[0] * f[1]; return used < room; });
    this.active = fits.length;
    const W = this.world;
    W.statics = [
      new Body({ x: 0, y: -100, hx: width, hy: 100, friction: 0.45 }),
      new Body({ x: -width / 2 - 97, y: 1500, hx: 100, hy: 3000, friction: 0.15 }),       // 3 mm in from the edge of the screen
      new Body({ x: width / 2 + 97, y: 1500, hx: 100, hy: 3000, friction: 0.15 }),
    ];
    for (const c of this.cells) if (c.body) c.body.x = Math.max(-width / 2 + 34, Math.min(width / 2 - 34, c.body.x));
    if (this.started) this.fill();
    W.wake();
  }

  /** Drop the cells in. Extra ones join if the tray gets wider. */
  fill() {
    const W = this.world;
    let k = 0;
    this.cells.forEach((c, i) => {
      const want = i < this.active;
      if (want && !c.body) {
        this.add(c, (Math.random() - 0.5) * Math.max(10, this.width - 80), 260 + 24 * k++ + (this.tank.clientHeight / this.scale) * 0.7);
      } else if (!want && c.body) {
        W.bodies.splice(W.bodies.indexOf(c.body), 1);
        W.pairs.clear();
        c.body = null;
      }
    });
    W.wake();
  }

  add(c, x, y) {
    const [l, d, m] = FORMATS[c.format];
    const b = new Body({ x, y, angle: (Math.random() - 0.5) * 1.1, hx: l / 2, hy: d / 2, mass: m });
    b.cell = c;
    b.w = (Math.random() - 0.5) * 1.6;
    c.roll = FRONT + (Math.random() - 0.5) * 1.6;      // its name more or less in view
    c.over = c.spin = 0;
    c.body = b;
    this.world.bodies.push(b);
    return b;
  }

  start() {
    if (this.started) return;
    this.started = true;
    this.fill();
    if (this.reduced) this.settle();
  }

  /** With motion off nothing is seen to move: the pile is simply where it ends up. */
  settle() {
    const W = this.world;
    for (let i = 0; i < 900 && !W.still; i++) {
      W.step(1 / 60);
      if (this.chain) this.chain.t += 1 / 60;
    }
    W.still = true;
    W.owed = 0;
    for (const b of W.bodies) b.vx = b.vy = b.w = 0;
    this.ghosts = [];
    this.sorted = -1;
    this.chain = null;
  }

  /** Screen position (CSS px) to the plane the cells move in (mm). */
  toWorld(x, y) {
    const r = this.tank.getBoundingClientRect();
    return [(x - r.left - r.width / 2) / this.scale, (r.bottom - y) / this.scale];
  }

  pick(x, y, slack = 3) {
    const [wx, wy] = this.toWorld(x, y);
    let best = null, bd = slack;
    for (const b of this.world.bodies) {
      const [lx, ly] = b.local(wx, wy);
      const d = Math.max(Math.abs(lx) - b.hx, Math.abs(ly) - b.hy);
      if (d < bd) { bd = d; best = b; }
    }
    return best && { body: best, cell: best.cell, x: wx, y: wy };
  }

  /** Hit a cell at a world point. dir is a unit vector. */
  strike(body, x, y, dx, dy, strength = 1) {
    const J = FLICK * strength;
    body.push(dx * J, dy * J, x, y);
    this.world.wake();
    body.cell.glow = 1;
    this.chain = { set: new Set([body]), t: 0 };
  }

  /** A click: the cell is knocked away from the pointer, and always partly upwards. */
  click(x, y) {
    const p = this.pick(x, y, 6);
    if (!p) { this.wave(x, y); return null; }
    const b = p.body;
    let dx = (b.x - p.x) / b.hx, dy = 0.85 + Math.max(0, (b.y - p.y) / b.hy) * 0.5;
    dx = dx * 0.75 + (Math.random() - 0.5) * 0.12;
    const l = Math.hypot(dx, dy);
    this.strike(b, p.x, p.y, dx / l, dy / l);
    return p.cell;
  }

  /** Takes the cell on top of the pile out, to make room. */
  retire() {
    const W = this.world;
    let top = null;
    for (const b of W.bodies) if (b.cell !== this.held?.body.cell && (!top || b.y > top.y)) top = b;
    if (!top) return;
    W.bodies.splice(W.bodies.indexOf(top), 1);
    W.pairs.clear();
    top.cell.body = null;
    this.ghosts.push({ cell: top.cell, x: top.x, y: top.y, a: top.a, size: 1, l: top.hx * 2, d: top.hy * 2 });
  }

  /** From the list or the keyboard: flick the named cell up from underneath, or drop it in if it is not there. */
  kick(name) {
    const c = this.cells.find((q) => q.name === name);
    if (!c) return false;
    if (!c.body) {
      while (this.world.bodies.length >= this.active) this.retire();
      const b = this.add(c, (Math.random() - 0.5) * this.width * 0.5, this.tank.clientHeight / this.scale + 60);
      b.vy = -700;
      this.sorted = -1;
      this.world.wake();
      c.glow = 1;
      this.chain = { set: new Set([b]), t: 0 };
      return true;
    }
    const b = c.body, side = Math.random() < 0.5 ? -1 : 1;
    this.strike(b, b.x + side * b.hx * 0.45, b.y, -side * 0.28, 0.96, 1.15);
    return true;
  }

  /** Clicking between cells sends out a push that fades with distance. */
  wave(x, y, strength = 1) {
    const [wx, wy] = this.toWorld(x, y);
    this.chain = null;
    for (const b of this.world.bodies) {
      const dx = b.x - wx, dy = b.y - wy + 12, l = Math.hypot(dx, dy) || 1;
      const k = strength * Math.exp(-((l / 75) ** 2)) * 0.9;
      if (k > 0.03) b.push((dx / l) * FLICK * k, (dy / l) * FLICK * k + FLICK * k * 0.4, b.x + (Math.random() - 0.5) * b.hx * 0.6, b.y);
    }
    this.world.wake();
  }

  /** Lift the whole tray and let go. */
  shake() {
    this.chain = null;
    for (const b of this.world.bodies) {
      b.push((Math.random() - 0.5) * b.mass * 520, b.mass * (520 + Math.random() * 420), b.x + (Math.random() - 0.5) * b.hx, b.y);
    }
    this.world.wake();
  }

  hit(A, B, speed) {
    const c = this.chain;
    if (!c || c.t > 3 || speed < 40) return;
    const add = (b) => {
      if (!b.cell || c.set.has(b)) return;
      c.set.add(b);
      b.cell.glow = Math.max(b.cell.glow, Math.min(0.75, speed / 500));
    };
    if (c.set.has(A)) add(B); else if (c.set.has(B)) add(A);
  }

  grab(x, y) {
    const p = this.pick(x, y, 6);
    if (!p) return null;
    const [lx, ly] = p.body.local(p.x, p.y);
    this.held = { body: p.body, lx, ly, x: p.x, y: p.y };
    this.chain = null;          // what happens now is no longer the last hit's doing
    this.world.wake();
    return p.cell;
  }

  drag(x, y) { if (this.held) { [this.held.x, this.held.y] = this.toWorld(x, y); this.world.wake(); } }

  release() {
    const h = this.held;
    this.held = null;
    if (!h) return;
    const b = h.body, v = Math.hypot(b.vx, b.vy);
    if (v < 60) return;
    const cap = Math.min(1, 1900 / v);
    b.vx *= cap;
    b.vy *= cap;
    this.chain = { set: new Set([b]), t: 0 };
  }

  update(dt, real = dt) {
    this.time += dt;
    if (!this.started) return;
    const W = this.world;
    if (this.reduced) {
      // A cell in the hand still follows the hand.
      dt = this.held ? real : 0;
      if (!this.held && !W.still) this.settle();
    }
    if (this.held) {
      // A stiff, damped string from the cell to the pointer.
      const { body: b, lx, ly, x, y } = this.held;
      const c = Math.cos(b.a), s = Math.sin(b.a);
      const rx = c * lx - s * ly, ry = s * lx + c * ly;
      const vx = (x - b.x - rx) * 13, vy = (y - b.y - ry) * 13;
      const k = 1 - Math.exp(-dt * 26);
      const px = (vx - (b.vx - b.w * ry)) * k * b.mass * 0.8, py = (vy - (b.vy + b.w * rx) + W.g * dt) * k * b.mass * 0.8;
      b.push(px, py, b.x + rx, b.y + ry);
      b.w *= Math.exp(-dt * 4);
    }
    if (!W.still) W.step(Math.min(dt, 1 / 30));
    if (this.chain && ((this.chain.t += dt) > 3 || W.still)) this.chain = null;
    // Drawn where they are now, which is a moment after the solver's last step.
    const P = this.pose.array, S = this.size.array, ahead = dt ? W.owed : 0, { x: eye, z: far } = this.camera.position;
    W.bodies.forEach((b, i) => {
      const c = b.cell;
      // Cells roll against the wall behind them as they move sideways to their length.
      const across = -Math.sin(b.a) * b.vx + Math.cos(b.a) * b.vy;
      const want = (-across / b.hy) * 0.55;
      c.spin += (want - c.spin) * (1 - Math.exp(-dt * 7));
      c.roll += c.spin * dt;
      // As one comes to rest its name turns to the viewer, who sees a cell near the edge of the screen from the side.
      const slow = Math.exp(-Math.abs(across) / 30);
      const up = Math.cos(b.a);
      if (Math.abs(up) > 0.1) c.over = up < 0 ? Math.PI : 0;      // the copy that is the right way up
      const front = FRONT + c.over - Math.atan2(-Math.sin(b.a) * (eye - b.x) + Math.cos(b.a) * far * 0.18, far);
      const face = Math.round((c.roll - front) / (Math.PI * 2)) * Math.PI * 2 + front;
      if (dt) c.roll += (face - c.roll) * (1 - Math.exp(-dt * 5 * slow)); else if (this.reduced) c.roll = face;
      c.glow *= Math.exp(-real * 2.6);
      const lit = this.hover === c ? 0.35 : 0;
      P.set([b.x + b.vx * ahead, b.y + b.vy * ahead, b.a + b.w * ahead, c.roll], i * 4);
      c.held = (c.held || 0) + ((this.held?.body === b ? 1 : 0) - (c.held || 0)) * (1 - Math.exp(-real * 7));
      S.set([b.hx * 2, b.hy * 2, Math.max(c.glow, lit), c.held], i * 4);
    });
    const solid = W.bodies.length;
    for (const g of this.ghosts) g.size *= Math.exp(-dt * 11);
    if (this.ghosts.some((g) => g.size < 0.03)) { this.ghosts = this.ghosts.filter((g) => g.size >= 0.03); this.sorted = -1; }
    this.ghosts.forEach((g, i) => {
      P.set([g.x, g.y, g.a, g.cell.roll], (solid + i) * 4);
      S.set([g.l * g.size, g.d * g.size, 0.6, 0], (solid + i) * 4);
    });
    // Instances follow the order of world.bodies, so skins and labels must too.
    const total = Math.min(this.cells.length, solid + this.ghosts.length);
    this.geo.instanceCount = total;
    // Where every cell is, so that each can darken where it faces another.
    const { uAxis, uThick, uCount } = this.shared;
    uCount.value = solid;
    W.bodies.forEach((b, i) => {
      const half = b.hx - b.hy * 0.4;
      uAxis.value[i].set(b.x, b.y, Math.cos(b.a) * half, Math.sin(b.a) * half);
      uThick.value[i] = b.hy;
    });
    if (this.sorted !== total) this.sort();
    this.pose.needsUpdate = this.size.needsUpdate = true;
  }

  sort() {
    const g = this.geo;
    const shown = [...this.world.bodies, ...this.ghosts].slice(0, this.cells.length);
    this.sorted = shown.length;
    shown.forEach(({ cell: c }, i) => {
      const k = this.cells.indexOf(c);
      const a = hex(c.skin), q = hex(c.ink);
      g.attributes.iSkin.array.set([a.x, a.y, a.z], i * 3);
      g.attributes.iInk.array.set([q.x, q.y, q.z], i * 3);
      g.attributes.iTile.array.set([k % COLS, Math.floor(k / COLS), 0], i * 3);
    });
    for (const k of ['iSkin', 'iInk', 'iTile']) g.attributes[k].needsUpdate = true;
  }

  render({ x, y, w, h }) {
    const gl = this.gl;
    const r = this.tank.getBoundingClientRect();
    const ox = r.left + r.width / 2, oy = r.bottom;
    const c = this.camera;
    c.position.set((this.w / 2 - ox) / this.scale, (oy - this.h / 2) / this.scale, this.h / this.scale / 2 / Math.tan((FOV * Math.PI) / 360));
    c.updateMatrixWorld();
    this.shared.uCam.value.copy(c.position);
    const u = this.bg.u;
    u.uTime.value = this.time;
    u.uSize.value.set(this.w, this.h);
    u.uFloor.value = 1 - oy / this.h;
    u.uMm.value = this.scale;
    u.uTank.value = r.height;
    u.uTall.value = oy - this.tank.parentElement.getBoundingClientRect().top;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.bg.render(gl, null);
    gl.clearDepth();
    if (this.started) gl.render(this.scene, c);
  }
}

// The label is centered a quarter of the way round; this roll brings it to face +z.
const FRONT = Math.PI / 2;
