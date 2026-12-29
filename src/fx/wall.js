// THE WALL: leadership, and what comes after work
//
// Every role hangs from a steel peg as the badge that goes with it, on a woven lanyard. Below them hang
// the swimming medals, a football in its net and a mridangam. They sway a little by themselves, swing when
// the pointer brushes past, spin when they are clicked, and can be picked up and let go. What is printed on
// the badges is read from the page.
//
// A lanyard is a chain of light points with something heavy at its end (Pendant). Everything is drawn flat,
// in the order in which it hangs and in CSS pixels from the lower left corner of the screen, so there is no
// camera. Each thing keeps to its own box in the page (.hang) and has its own scale, `k` pixels to the millimeter.
import {
  BufferAttribute, BufferGeometry, CanvasTexture, CustomBlending, DoubleSide, DynamicDrawUsage, FrontSide, LinearFilter, LinearMipmapLinearFilter, Matrix3, Mesh,
  OneFactor, OneMinusSrcAlphaFactor, OrthographicCamera, RepeatWrapping, Scene, ShaderMaterial, UnsignedByteType, Vector2, Vector3, Vector4,
} from 'three';
import { Pass, Swap } from '../core/pass.js';
import { photograph } from '../gl/cutout.js';
import { COMMON, LAMPLIGHT } from '../gl/glsl.js';
import { hex } from '../gl/light.js';

const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const G = 4100;               // mm/s²: less than on earth, so that a short lanyard swings as calmly as a long one
const STEP = 1 / 480;         // s
const CLIP = 44.4;            // mm from the end of the ribbon to where the hook goes through the badge
const SHADOW = [0.60, -0.92]; // how far a shadow falls to the right and up, for every mm off the wall
const LIFT = 13;             // mm between the wall and what hangs on a ribbon
const FACE = '"Schibsted Grotesk", sans-serif';

/** The pictures: which part of the wall each one shows, in mm from its peg (or, for the hook, from the end of the ribbon). */
const PICTURES = { drum: [-290, 296, -606, 30], ball: [-140, 140, -560, 30], clip: [-13, 13, -50, 4], peg: [-15, 15, -15, 15] };

/** What hangs in each kind of box. wide, tall: the room it needs, in mm. most: never more pixels to the millimeter. */
const KINDS = {
  badge: { wide: 126, tall: 234, most: 1.45 },
  medals: { wide: 268, tall: 250, most: 1.3 },
  ball: { wide: 262, tall: 548, most: 0.72 },
  drum: { wide: 586, tall: 590, most: 0.72 },
};
const MEDALS = [
  { at: 0.17, long: 0.66, r: 31, relief: 'medal-b', metal: [0.66, 0.40, 0.185], bands: ['#ff9933', '#f4f3ee', '#138808'] },
  { at: 0.5, long: 1, r: 35.5, relief: 'medal-a', metal: [0.62, 0.36, 0.155], bands: ['#ffcb08', '#d3222b'] },
  { at: 0.83, long: 0.78, r: 31, relief: 'medal-b', metal: [0.58, 0.35, 0.165], bands: ['#f4f3ee', '#1157de', '#1157de', '#1157de', '#f4f3ee'] },
];

/* What is printed ------------------------------------------------------------------------------- */
/** One badge, 86 by 122 mm. */
function printed({ role, group, years, name }, ink) {
  const K = 6, c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = 86 * K;
  c.height = 122 * K;
  g.scale(K, K);
  g.textBaseline = 'alphabetic';
  const set = (text, x, y, size, weight, wide = 74) => {
    do { g.font = `${weight} ${size}px ${FACE}`; size *= 0.97; } while (g.measureText(text).width > wide);
    g.fillText(text, x, y);
  };
  g.fillStyle = '#f7f6f2';
  g.fillRect(0, 0, 86, 122);
  g.fillStyle = ink;
  g.fillRect(0, 0, 86, 51);
  // The group, as large as its longest word allows, standing on the lower edge of the field.
  const words = group.split(' '), size = Math.min(11.6, ...words.map((w) => { g.font = `650 10px ${FACE}`; return 740 / g.measureText(w).width; }));
  g.font = `650 ${size}px ${FACE}`;
  const lines = [];
  for (const w of words) {
    const last = lines.at(-1);
    if (last && g.measureText(`${last} ${w}`).width < 74) lines[lines.length - 1] += ` ${w}`; else lines.push(w);
  }
  g.fillStyle = '#ffffff';
  lines.forEach((t, i) => g.fillText(t, 6, 45 - (lines.length - 1 - i) * size * 1.08));
  const [first, ...rest] = name.split(' ');
  g.fillStyle = '#14171d';
  set(first, 5.6, 68.5, 16, 700);
  set(rest.join(' '), 6, 79.5, 9.4, 500);
  g.fillStyle = ink;
  set(role, 6, 106, 10.6, 700);
  g.fillStyle = '#4c5361';
  set(years, 6, 115, 6.6, 500);
  return crisp(new CanvasTexture(c));
}

/** All ribbons in one picture, a row for each: what runs along it from edge to edge. */
const ROW = 40;
function woven(list) {
  const c = document.createElement('canvas'), g = c.getContext('2d');
  c.width = 4;
  c.height = ROW * list.length;
  list.forEach((bands, i) => bands.forEach((b, j) => {
    g.fillStyle = b;
    const h = (ROW - 8) / bands.length, first = j === 0, last = j === bands.length - 1;
    g.fillRect(0, i * ROW + (first ? 0 : 4 + j * h), 4, h + (first ? 4 : 0) + (last ? 4 : 0) + 0.5);
  }));
  const t = new CanvasTexture(c);
  t.generateMipmaps = false;
  t.minFilter = LinearFilter;
  t.flipY = false;
  return t;
}
function crisp(t) {
  t.anisotropy = 8;
  t.minFilter = LinearMipmapLinearFilter;
  t.flipY = false;
  return t;
}

/* Shapes ------------------------------------------------------------------------------------------ */
/** A flat thing with a front, a back and an edge. rim: [x, y, how the edge faces] once round, counterclockwise. */
function solid(rim, thick) {
  const pos = [], nor = [], ix = [], n = rim.length;
  for (const z of [1, -1]) {
    const b = pos.length / 3;
    for (const [x, y] of rim) { pos.push(x, y, (z * thick) / 2); nor.push(0, 0, z); }
    for (let i = 1; i < n - 1; i++) ix.push(b, b + i + (z < 0), b + i + (z > 0));
  }
  const b = pos.length / 3;
  for (const [x, y, nx, ny] of rim) for (const z of [1, -1]) { pos.push(x, y, (z * thick) / 2); nor.push(nx, ny, 0); }
  for (let i = 0; i < n; i++) { const a = b + i * 2, c = b + ((i + 1) % n) * 2; ix.push(a, a + 1, c, c, a + 1, c + 1); }
  return shape(pos, nor, ix);
}
function shape(pos, nor, ix) {
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
  g.setIndex(ix);
  return g;
}
function rounded(x0, x1, y0, y1, r, thick) {
  const rim = [], Q = Math.PI / 2;
  [[x1 - r, y1 - r], [x0 + r, y1 - r], [x0 + r, y0 + r], [x1 - r, y0 + r]].forEach(([x, y], k) => {
    for (let i = 0; i <= 7; i++) { const a = (k + i / 7) * Q, c = Math.cos(a), s = Math.sin(a); rim.push([x + r * c, y + r * s, c, s]); }
  });
  return solid(rim, thick);
}
function round(r, y, thick) {
  return solid(Array.from({ length: 72 }, (_, i) => { const a = (i / 72) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); return [r * c, y + r * s, c, s]; }), thick);
}
const sheet = ([x0, x1, y0, y1]) => shape([x0, y0, 0, x1, y0, 0, x1, y1, 0, x0, y1, 0], [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1], [0, 1, 2, 0, 2, 3]);

/* Drawing ------------------------------------------------------------------------------------------- */
const LIGHT = /* glsl */ `
precision highp float;
${COMMON}
${LAMPLIGHT}
uniform sampler2D tEnv;
// The room that is seen in whatever shines.
vec3 room(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  return e * e * e * 16.;
}
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }`;

const ON_SCREEN = /* glsl */ `
uniform vec2 uScreen, uOff;
vec4 onScreen(vec2 p) { return vec4((p + uOff) / uScreen * 2. - 1., 0., 1.); }`;

// Badges and medals. They turn in space; a slight perspective shows which side is nearer.
const BODY_VERT = /* glsl */ `
${ON_SCREEN}
uniform vec2 uAt; uniform float uK; uniform mat3 uRot; varying vec3 vP, vN, vFace;
void main() {
  vec3 q = uRot * position * uK;
  vP = position; vFace = normal; vN = uRot * normal;
  gl_Position = onScreen(uAt + q.xy * 1300. / (1300. - q.z));
}`;

// The outline of a badge holder, with the slot for the hook. d: mm outside of it
const HOLDER = /* glsl */ `
float holder(vec2 p) { return max(box(p - vec2(0., -62.75), vec2(46., 69.25), 6.), -box(p, vec2(8.5, 2.6), 2.6)); }
float paper(vec2 p) { return box(p - vec2(0., -68.), vec2(43., 61.), 2.5); }`;

const BADGE = /* glsl */ `
${LIGHT}
${HOLDER}
uniform sampler2D tCard; uniform mat3 uRot; uniform float uK; varying vec3 vP, vN, vFace;
void main() {
  vec2 p = vP.xy; vec3 N = normalize(vN), V = vec3(0., 0., 1.);
  if (abs(vFace.z) < .5) {                                                  // the edge: clear plastic, seen from the side
    vec3 c = vec3(.50, .54, .60) * (FILL + KEY * sat(dot(N, LAMP))) * .8 + room(reflect(-V, N), 2.) * .25;
    gl_FragColor = vec4(expose(c), 1.) * .8;
    return;
  }
  float px = 1.2 / uK, d = holder(p), in_ = 1. - smoothstep(-px, 0., d);
  if (in_ <= 0.) discard;
  // Soft plastic is never quite flat.
  vec2 w = (vec2(noise2(p * .034 + 3.), noise2(p * .034 + 17.)) - .5) * .11 + (vec2(noise2(p * .11 + 41.), noise2(p * .11 + 7.)) - .5) * .022;
  // Its welded rim is raised and rounded.
  vec2 e = vec2(.3, 0.), g = vec2(holder(p + e) - holder(p - e), holder(p + e.yx) - holder(p - e.yx)) / .6;
  float rim = smoothstep(-2.2, -.3, d), weld = smoothstep(.55, .0, abs(d + 2.7));
  vec3 n = normalize(N + uRot * vec3(w + g * (rim * .9 - weld * .35), 0.)), R = reflect(-V, n);
  float ndl = sat(dot(n, LAMP)), fres = .045 + .9 * pow(1. - sat(dot(n, V)), 5.);
  vec3 shine = room(R, 1.4) * fres + KEY * (pow(sat(dot(R, LAMP)), 260.) * 1.1 + pow(sat(dot(R, LAMP)), 22.) * .055);
  // Rim and flap let the wall through.
  vec3 c = vec3(.62, .66, .72) * (FILL + KEY * ndl) * (.30 + .70 * rim + .40 * weld); float a = .13 + .26 * rim + .12 * weld;
  float q = paper(p), on = 1. - smoothstep(-px * .5, px * .5, q);
  a = mix(a, .55, (1. - on) * smoothstep(1.4, 0., q) * .6);                // the card throws a hair of shadow into its pocket
  if (on > 0.) {
    vec2 uv = vec2(p.x * vFace.z / 86. + .5, (-7. - p.y) / 122.);
    vec3 ink = lin(texture2D(tCard, uv).rgb), m = normalize(N + uRot * vec3(w * .35, 0.));
    vec3 lit = ink * (FILL * 1.15 + KEY * sat(dot(m, LAMP)) * 1.28) * (.975 + .05 * noise2(p * 5.)) * (1. - .30 * smoothstep(-1.2, 0., q));
    c = mix(c, lit, on); a = mix(a, 1., on);
  }
  gl_FragColor = vec4(expose(c + shine) * a + expose(shine) * (1. - a) * .8, a) * in_;
}`;

const MEDAL = /* glsl */ `
${LIGHT}
uniform sampler2D tRelief; uniform mat3 uRot; uniform vec3 uMetal; uniform vec2 uForm; varying vec3 vP, vN, vFace;
vec3 bronze(vec3 N, float open) {
  vec3 V = vec3(0., 0., 1.), R = reflect(-V, N); float s = sat(dot(R, LAMP));
  // Old bronze: bright where it has been touched, brown in the corners.
  vec3 f = mix(uMetal * vec3(.34, .27, .21), uMetal, smoothstep(.30, .95, open));
  f += (1. - f) * .5 * pow(1. - sat(dot(N, V)), 5.);
  return f * (room(R, 2.7) * 1.05 + FILL * .6 + KEY * (sat(dot(N, LAMP)) * .55 + pow(s, 14.) * .85 + pow(s, 120.) * 1.5)) * pow(open, 1.25);
}
void main() {
  vec3 N = normalize(vN);
#ifdef LOOP
  // The flat eye that the ribbon goes through, cast in one piece with the medal.
  vec2 p = vP.xy, e = vec2(.2, 0.);
#define EYE(p) max(box(p + vec2(0., 1.1), vec2(16., 5.6), 2.8), -box(p, vec2(13.2, 2.), 1.4))
  float d = EYE(p); vec2 g = vec2(EYE(p + e) - EYE(p - e), EYE(p + e.yx) - EYE(p - e.yx)) / .4;
  float a = 1. - smoothstep(-.5, .1, d);
  if (a <= 0.) discard;
  vec3 n = normalize(uRot * vec3(g * smoothstep(-1.5, 0., d) * 1.3, 1.)); if (n.z < 0.) n = -n;
  gl_FragColor = vec4(expose(bronze(n, .85)), 1.) * a;
#else
  if (abs(vFace.z) < .5) { gl_FragColor = vec4(expose(bronze(N, .8)), 1.); return; }
  vec2 q = vec2(vP.x * vFace.z, vP.y - uForm.y) / uForm.x, uv = vec2(q.x, -q.y) * .5 / 1.02 + .5;
  vec3 h = vec3(texture2D(tRelief, vec2(uv.x / 3., uv.y)).r, texture2D(tRelief, vec2((uv.x + 1.) / 3., uv.y)).r, texture2D(tRelief, vec2((uv.x + 2.) / 3., uv.y)).r);
  vec2 s = atanh(clamp(h.xy * 2. - 1., -.985, .985)) * 1.25;                // the slopes, as tools wrote them
  vec3 n = normalize(vec3(-s.x * vFace.z, -s.y, 1.35 * vFace.z));
  gl_FragColor = vec4(expose(bronze(normalize(uRot * n), h.z)), 1.);
#endif
}`;

// Ribbons are strips laid out afresh for every frame. position.z: the scale; aW: across (-1 to 1), along (mm), row of the picture
const RIBBON_VERT = /* glsl */ `
${ON_SCREEN}
attribute vec3 aW; varying vec3 vN, vW;
void main() { vN = normal; vW = aW; gl_Position = onScreen(position.xy + uOff * (position.z - 1.)); }`;

const RIBBON = /* glsl */ `
${LIGHT}
uniform sampler2D tBand; uniform float uRows; varying vec3 vN, vW;
void main() {
  vec3 N = normalize(vN), T = vec3(0., -1., 0.); float back = step(N.z, 0.); if (back > .5) N = -N;
  float u = vW.x, v = vW.y, fine = smoothstep(.9, .3, fwidth(v));
  vec3 base = lin(texture2D(tBand, vec2(.5, (vW.z + .5 + u * .4) / uRows)).rgb);
  // Ribs across the ribbon, and a firmer edge.
  float rib = sin(v * 6.28318 / 1.15), edge = smoothstep(.80, .86, abs(u)) * smoothstep(1., .94, abs(u));
  N = normalize(N + vec3(0., rib * .16 * fine, 0.));
  float ndl = dot(N, LAMP), wrap = sat((ndl + .25) / 1.25);
  vec3 c = base * (FILL * 1.1 + KEY * wrap * 1.05) * (.94 + .06 * rib * fine) * (1. - .16 * edge) * (1. - .22 * back);
  // Woven polyester has a sheen along the threads.
  float tl = dot(T, LAMP), tv = 0., sheen = pow(sat(sqrt(1. - tl * tl) * sqrt(1. - N.y * N.y) * sat(N.z + .15)), 9.);
  c += mix(base, vec3(1.), .35) * KEY * sheen * .13;
  c *= mix(1., .55, smoothstep(12., 0., v));                               // under the head of the peg
  gl_FragColor = vec4(expose(c), 1.);
}`;

// Things that were photographed hanging, and the steel. They turn round their peg. uLean: how much further the shadow is at the lower end
const PICTURE_VERT = /* glsl */ `
${ON_SCREEN}
uniform vec2 uAt, uLean, uTurn; uniform float uK, uThin; uniform vec4 uPart; varying vec2 vUv;
void main() {
  vec2 p = position.xy * vec2(uThin, 1.);
  p = vec2(uTurn.x * p.x - uTurn.y * p.y, uTurn.y * p.x + uTurn.x * p.y) * uK;
  vUv = vec2((position.x - uPart.x) / (uPart.y - uPart.x), (uPart.w - position.y) / (uPart.w - uPart.z));
  gl_Position = onScreen(uAt + p + uLean * max(-position.y, 0.) / max(-uPart.z, 1.));
}`;
const PICTURE = /* glsl */ `
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { gl_FragColor = texture2D(tMap, vUv); }`;

// The shadow of a peg reaches from the wall to where its head is. uBar: that way in px, and how thick the head is
const BAR_VERT = /* glsl */ `
${ON_SCREEN}
uniform vec2 uAt; uniform vec3 uBar; varying vec2 vQ;
void main() {
  float l = length(uBar.xy); vec2 t = uBar.xy / l;
  vQ = vec2(mix(-uBar.z, l + uBar.z, position.x), position.y * uBar.z);
  gl_Position = onScreen(uAt + t * vQ.x + vec2(-t.y, t.x) * vQ.y);
}`;
const BAR = /* glsl */ `
precision highp float; uniform vec3 uBar; varying vec2 vQ;
void main() {
  float l = length(uBar.xy), d = min(length(vQ - vec2(clamp(vQ.x, 0., l), 0.)) - uBar.z * .45, length(vQ - vec2(l, 0.)) - uBar.z);
  gl_FragColor = vec4(1., 0., 0., 1.) * smoothstep(1., -1., d);
}`;

// Shadows. Red: of things close to the wall; green: of things that stand out from it.
const DARK = {
  body: /* glsl */ `
precision highp float; float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
${HOLDER}
varying vec3 vP; void main() { gl_FragColor = vec4(1., 0., 0., 1.) * (holder(vP.xy) > 0. ? 0. : paper(vP.xy) < 0. ? 1. : .4); }`,
  full: /* glsl */ `precision highp float; void main() { gl_FragColor = vec4(1., 0., 0., 1.); }`,
  picture: /* glsl */ `
precision highp float; uniform sampler2D tMap; uniform vec2 uFar; varying vec2 vUv;
void main() { float a = texture2D(tMap, vUv).a; gl_FragColor = vec4(uFar * a, 0., a); }`,
};
const BLUR = /* glsl */ `
precision highp float; uniform sampler2D tMap; uniform vec2 uStep; varying vec2 vUv;
void main() {
  vec2 s = vec2(0.); float w = 0.;
  for (int i = -5; i <= 5; i++) {
    float f = float(i), g = exp(-f * f / 9.);
    s += g * vec2(texture2D(tMap, vUv + uStep * f).r, texture2D(tMap, vUv + uStep * f * 2.8).g); w += g;
  }
  gl_FragColor = vec4(s / w, 0., 1.);
}`;

// The wall itself is the ground of the page, in the same light as the one with the certificates: an even light over each
// list of things (uRow: where it begins and is full, where it fades and ends), and more of it behind each of them.
const GROUND = /* glsl */ `
precision highp float;
${COMMON}
#define POOLS 7
uniform sampler2D tShade, tPlaster; uniform vec4 uPool[POOLS], uRow[2]; uniform vec2 uScreen; uniform float uDown; varying vec2 vUv;
void main() {
  vec2 p = vUv * uScreen; float dark = 1.;
  for (int i = 0; i < POOLS; i++) { vec2 d = (p - uPool[i].xy) / uPool[i].zw; dark *= 1. - .66 * pow(max(1. - dot(d, d), 0.), 2.3); }
  for (int i = 0; i < 2; i++) {
    float x = (p.x - uScreen.x * .47) / max(uScreen.x * .62, 560.); vec4 r = uRow[i];
    dark *= 1. - .52 * exp(-1.6 * x * x) * smoothstep(r.x, r.y, p.y) * smoothstep(r.w, r.z, p.y);
  }
  vec2 s = texture2D(tShade, vUv).rg;
  float lit = 1. - dark, shade = (1. - .88 * s.r) * (1. - .80 * s.g);
  float plaster = texture2D(tPlaster, vec2(p.x, uDown - p.y) / 620.).r - .5;
  vec3 room = vec3(.0784, .0902, .1137), lamp = vec3(.349, .380, .435);     // #14171d and #59616f, as in the style sheet
  vec3 c = mix(room, lamp, lit * shade * (1. + plaster * .30)) * (1. - .30 * (1. - shade) * lit);
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy) - .5) / 255., 1.);
}`;

/* Something that hangs --------------------------------------------------------------------------------- */
const FREE = Math.exp(-0.42 * STEP), ROPE = Math.exp(-6 * STEP);

/** A chain from a peg down, in mm from the peg. Its last link is the thing itself, which also turns (yaw) and tips (pitch). */
class Pendant {
  constructor() {
    this.n = 0;
    this.yaw = this.yawV = this.pitch = this.pitchV = 0;
    this.hold = null;
    this.range = [-1e4, 1e4];       // how far to the left and to the right its lower end may swing, in mm
  }

  /** links: from the peg down, { l: length, m: the mass at its lower end, rope: true if it can go slack } */
  hang(links) {
    this.links = links;
    this.n = links.length + 1;
    this.w = [0, ...links.map((q) => 1 / q.m)];
    this.reach = links.reduce((s, q) => s + q.l, 0);
    for (const k of ['x', 'y', 'px', 'py']) this[k] = new Float64Array(this.n);
    this.rest();
  }

  rest() {
    let y = 0;
    this.x.fill(0);
    this.px.fill(0);
    for (let i = 1; i < this.n; i++) this.y[i] = this.py[i] = y -= this.links[i - 1].l;
    this.yaw = this.yawV = this.pitch = this.pitchV = 0;
    this.hold = null;
  }

  /** Swung aside by an angle, without speed. */
  aside(a) {
    const c = Math.cos(a), s = Math.sin(a);
    let l = 0;
    for (let i = 1; i < this.n; i++) { l += this.links[i - 1].l; this.x[i] = this.px[i] = l * s; this.y[i] = this.py[i] = -l * c; }
  }

  /** Adds speed (mm/s) at a point of the thing: 0 its upper end, 1 its lower one. */
  push(t, vx, vy = 0) {
    const b = this.n - 1;
    if (b > 1) { this.px[b - 1] -= vx * STEP * (1 - t); this.py[b - 1] -= vy * STEP * (1 - t); }
    this.px[b] -= vx * STEP * t;
    this.py[b] -= vy * STEP * t;
    this.calm();
  }

  /** Not faster than will take it to the end of its range. */
  calm() {
    const b = this.n - 1, v = (this.x[b] - this.px[b]) / STEP, room = v > 0 ? this.range[1] - this.x[b] : this.x[b] - this.range[0], most = Math.max(room, 0) * Math.sqrt(G / this.reach) * 0.95;
    if (Math.abs(v) > most) for (let i = 1; i <= b; i++) this.px[i] = this.x[i] - ((this.x[i] - this.px[i]) * most) / Math.abs(v);
  }

  /** How fast that point moves. */
  speed(t) {
    const b = this.n - 1, v = (i) => (this.x[i] - this.px[i]) / STEP;
    return v(b - 1) * (1 - t) + v(b) * t;
  }

  step(ax, turn, spring) {
    const { x, y, px, py, w, links, n } = this, h = STEP * STEP;
    for (let i = 1; i < n; i++) {
      const rope = links[i - 1].rope, keep = rope ? ROPE : FREE, vx = (x[i] - px[i]) * keep, vy = (y[i] - py[i]) * keep;
      px[i] = x[i];
      py[i] = y[i];
      x[i] += vx + ax * h * (rope ? 2.2 : 1);
      y[i] += vy - G * h;
    }
    const q = this.hold, b = n - 1;
    if (q) {
      const s = 1 - q.t, dx = (q.x - x[b - 1] * s - x[b] * q.t) * 0.11, dy = (q.y - y[b - 1] * s - y[b] * q.t) * 0.11;
      if (b > 1) { x[b - 1] += dx * s; y[b - 1] += dy * s; }
      x[b] += dx * q.t;
      y[b] += dy * q.t;
    }
    // A slack ribbon still keeps a round shape.
    for (let i = 1; i < n - 1 && links[i].rope; i++) {
      x[i] += ((x[i - 1] + x[i + 1]) / 2 - x[i]) * 0.05;
      y[i] += ((y[i - 1] + y[i + 1]) / 2 - y[i]) * 0.05;
    }
    for (let k = 0; k < 6; k++) {
      for (let j = 0; j < b; j++) {
        const a = k & 1 ? j : b - 1 - j, c = a + 1, dx = x[c] - x[a], dy = y[c] - y[a], l = Math.hypot(dx, dy) || 1e-6;
        if (links[a].rope && l <= links[a].l) continue;
        const f = (l - links[a].l) / l / (w[a] + w[c]);
        x[a] += dx * f * w[a];
        y[a] += dy * f * w[a];
        x[c] -= dx * f * w[c];
        y[c] -= dy * f * w[c];
      }
    }
    const [lo, hi] = this.range;
    if (x[b] < lo || x[b] > hi) { const v = x[b] - px[b]; x[b] = clamp(x[b], lo, hi); px[b] = x[b] + v * 0.2; }
    // The two halves of the ribbon pull whatever has turned back to the front.
    this.yawV += (turn - spring * spring * this.yaw - 0.30 * spring * this.yawV) * STEP;
    this.yaw += this.yawV * STEP;
    this.pitchV += (-90 * this.pitch - 2.6 * this.pitchV) * STEP;
    this.pitch = clamp(this.pitch + this.pitchV * STEP, -0.5, 0.5);
  }

  /** Where the thing hangs from, and how far it leans to the right (radians). */
  body() {
    const a = this.n - 2, dx = this.x[a + 1] - this.x[a], dy = this.y[a + 1] - this.y[a];
    return [this.x[a], this.y[a], Math.atan2(dx, -dy)];
  }
}

/** A value that wanders between -1 and 1. */
const wander = (t) => {
  const i = Math.floor(t), f = t - i, h = (n) => { const s = Math.sin(n * 127.1) * 43758.5453; return (s - Math.floor(s)) * 2 - 1; };
  return h(i) + (h(i + 1) - h(i)) * f * f * (3 - 2 * f);
};

export class Wall {
  /**
   * @param boxes [{ el, kind, ink, text }] the places in the page, from top to bottom. text: what is on a badge
   */
  constructor(gl, boxes, { reduced = false } = {}) {
    this.gl = gl;
    this.reduced = reduced;
    this.time = 0;
    this.owed = 0;
    this.awake = false;
    this.rush = 0;             // how fast the page is being scrolled, px/s
    this.held = this.last = null;
    this.boxes = boxes.map((b) => ({ ...b, w: 0, h: 0, k: 1, left: 0, top: NaN, seen: false, things: [] }));
    this.lists = [...new Set(boxes.map((b) => b.el.closest('.hung')))];
    this.things = [];
    this.cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.scene = new Scene();
    this.dark = new Scene();
    this.screen = { value: new Vector2(1, 1) };
    this.env = { value: null };
    this.none = { value: new Vector2() };
    this.shade = new Swap(4, 4, { type: UnsignedByteType });
    this.blur = new Pass(BLUR, { tMap: { value: null }, uStep: { value: new Vector2() } });
    this.ground = new Pass(GROUND, {
      tShade: { value: null }, tPlaster: { value: null }, uPool: { value: this.boxes.map(() => new Vector4(0, 0, 1, 1)) }, uRow: { value: [new Vector4(0, 1, 1, 0), new Vector4(0, 1, 1, 0)] }, uScreen: this.screen, uDown: { value: 0 },
    });
  }

  async prepare() {
    const names = ['drum', 'ball', 'clip', 'peg', 'medal-a', 'medal-b', 'plaster'];
    const list = await Promise.all([...names.map((n) => photograph(`wall/${n}.webp`)), photograph('studio/env-studio.webp')]);
    const maps = Object.fromEntries(names.map((n, i) => [n, list[i]])), room = list.at(-1);
    room.wrapS = maps.plaster.wrapS = maps.plaster.wrapT = RepeatWrapping;
    this.env.value = room;
    this.ground.u.tPlaster.value = maps.plaster;

    const bands = [], holder = rounded(-46, 46, -132, 6.5, 6, 2.6);
    for (const b of this.boxes) {
      if (b.kind === 'badge') {
        const t = this.thing(b, { at: 0.5, half: 8.2, row: bands.length, hook: true, down: 88, spring: 2.5, z: LIFT });
        bands.push([b.ink]);
        this.picture(t, 'clip', maps.clip, 2);
        this.body(t, holder, BADGE, { tCard: { value: printed(b.text, b.ink) } }, 3, DARK.body);
      } else if (b.kind === 'medals') {
        for (const m of MEDALS) {
          const t = this.thing(b, { ...m, half: 12.2, row: bands.length, down: m.r + 5.2, spring: 3.4, z: LIFT });
          bands.push(m.bands);
          const u = { uMetal: { value: new Vector3(...m.metal) }, tRelief: { value: maps[m.relief] }, uForm: { value: new Vector2(m.r, -m.r - 5.2) } };
          this.body(t, sheet([-18, 18, -8, 6]), `#define LOOP\n${MEDAL}`, u, 0, DARK.full, DoubleSide);
          this.body(t, round(m.r, -m.r - 5.2, 4.2), MEDAL, u, 3, DARK.full);
        }
      } else {
        const drum = b.kind === 'drum', t = this.thing(b, { at: drum ? 0.496 : 0.5, down: drum ? 400 : 395, spring: 3, z: 11, far: drum ? 110 : 130 });
        this.picture(t, b.kind, maps[b.kind], 3);
      }
    }
    for (const t of this.things) this.picture(t, 'peg', maps.peg, 4);
    this.ribbons(bands);
    return this;
  }

  thing(box, how) {
    const t = Object.assign(new Pendant(), how, {
      box, meshes: [], order: this.things.length, seed: this.things.length * 7.31, pegX: 0, pegY: 0, air: 0, turn: 0,
      shift: { value: new Vector2() }, u: { uAt: { value: new Vector2() }, uK: { value: 1 }, uRot: { value: new Matrix3() } },
    });
    box.things.push(t);
    this.things.push(t);
    return t;
  }

  /** Adds a mesh to the wall, or to the shadows on it. shift: how far it is moved on the screen; order: what hangs in front of what */
  add(t, scene, geometry, vertexShader, fragmentShader, uniforms, { order = 0, shift = this.none, side = FrontSide } = {}) {
    const m = new Mesh(geometry, new ShaderMaterial({
      vertexShader, fragmentShader, uniforms: { ...uniforms, uScreen: this.screen, uOff: shift }, side, transparent: true, depthTest: false, depthWrite: false,
      blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    }));
    m.frustumCulled = false;
    m.matrixAutoUpdate = false;
    m.renderOrder = order + (t ? t.order / 100 : 0);
    scene.add(m);
    t?.meshes.push(m);
  }

  /** A badge or a medal. */
  body(t, geometry, frag, extra, order, dark, side = FrontSide) {
    const u = { ...t.u, tEnv: this.env, ...extra };
    this.add(t, this.scene, geometry, BODY_VERT, frag, u, { order, side });
    this.add(t, this.dark, geometry, BODY_VERT, dark, u, { shift: t.shift, side });
  }

  picture(t, name, map, order) {
    const part = PICTURES[name], g = sheet(part), far = !!t.far && name !== 'peg', u = {
      tMap: { value: map }, uPart: { value: new Vector4(...part) }, uAt: { value: new Vector2() }, uTurn: { value: new Vector2(1, 0) }, uK: { value: 1 }, uThin: { value: 1 },
      uLean: { value: new Vector2() }, uFar: { value: new Vector2(far ? 0 : 1, far ? 1 : 0) }, uBar: { value: new Vector3(0, 1, 1) },
    };
    t[name] = u;
    this.add(t, this.scene, g, PICTURE_VERT, PICTURE, { ...u, uLean: this.none }, { order, side: DoubleSide });
    if (name === 'peg') this.add(t, this.dark, sheet([0, 1, -1, 1]), BAR_VERT, BAR, u, { side: DoubleSide });
    else this.add(t, this.dark, g, PICTURE_VERT, DARK.picture, u, { shift: t.shift, side: DoubleSide });
  }

  /** One strip for every half of every ribbon, all in one mesh. */
  ribbons(bands) {
    const list = this.things.filter((t) => t.half), S = (this.along = 22) + 1, n = list.length * 2 * S * 2, ix = [];
    for (let k = 0; k < list.length * 2; k++) for (let i = 0; i < S - 1; i++) { const a = (k * S + i) * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); }
    const g = shape(new Float32Array(n * 3), new Float32Array(n * 3), ix);
    g.setAttribute('aW', new BufferAttribute(new Float32Array(n * 3), 3));
    for (const k of ['position', 'normal', 'aW']) g.attributes[k].setUsage(DynamicDrawUsage);
    this.strips = { list, g };
    this.add(null, this.scene, g, RIBBON_VERT, RIBBON, { tEnv: this.env, tBand: { value: woven(bands) }, uRows: { value: bands.length } }, { order: 1, side: DoubleSide });
    this.add(null, this.dark, g, RIBBON_VERT, DARK.full, {}, { shift: { value: new Vector2(...SHADOW).multiplyScalar(LIFT) }, side: DoubleSide });
  }

  /** Compiles the shaders off the main thread. */
  warm() { return Promise.all([this.ground.compile(this.gl), this.blur.compile(this.gl), this.gl.compileAsync(this.scene, this.cam), this.gl.compileAsync(this.dark, this.cam)]); }

  setSize(w, h) {
    this.w = w;
    this.h = h;
    this.screen.value.set(w, h);
    this.shade.setSize(w / 2, h / 2);
  }

  /** Reads where the boxes are, and hangs things afresh in those that have changed their size. */
  place(dt) {
    let moved = 0;
    for (const [i, b] of this.boxes.entries()) {
      const r = b.el.getBoundingClientRect(), K = KINDS[b.kind];
      if (!r.width) { b.seen = false; continue; }
      if (dt && b.top === b.top) moved = Math.max(moved, Math.min(4000, Math.abs(r.top - b.top) / dt));
      Object.assign(b, { left: r.left, top: r.top });
      const was = b.seen;
      b.seen = r.bottom > -60 && r.top < this.h + 40;
      if (Math.abs(r.width - b.w) > 0.5 || Math.abs(r.height - b.h) > 0.5) {
        const k = Math.min(K.most, r.width / K.wide, r.height / K.tall);
        Object.assign(b, { w: r.width, h: r.height, k });
        for (const t of b.things) this.fit(t, b);
      }
      for (const t of b.things) { t.pegX = b.left + b.w * t.at; t.pegY = this.h - (b.top + 15 * b.k); }
      const p = this.ground.u.uPool.value[i];
      p.set(b.left + b.w / 2, this.h - (b.top + b.h * (b.kind === 'badge' || b.kind === 'medals' ? 0.54 : 0.60)), Math.max(b.w * 0.70, b.h * 0.5), b.h * 0.72);
      if (b.seen && !was && this.awake) this.stir(b);
    }
    for (const [i, e] of this.lists.entries()) {
      const r = e.getBoundingClientRect();
      this.ground.u.uRow.value[i].set(this.h - r.bottom - 70, this.h - r.bottom + 270, this.h - r.top - 150, this.h - r.top + 190);
    }
    // The air that the page moves when it is scrolled.
    this.rush += (moved - this.rush) * (1 - Math.exp(-dt * 6));
  }

  /** The lengths of everything that hangs, for a box of this size. */
  fit(t, b) {
    const room = b.h / b.k - 16;                                   // mm below the peg
    let links;
    if (t.half) {
      const rope = t.hook ? clamp(room - CLIP - 134, 40, 150) : Math.max(60, (room - 2 * 36 - 8) * t.long), N = 8;
      links = Array.from({ length: N }, (_, i) => ({ l: rope / N, m: i === N - 1 ? (t.hook ? 7 : 9) : 1, rope: true }));
      if (t.hook) links.push({ l: CLIP, m: 9 });
      t.rope = N;
    } else links = [];
    links.push({ l: t.down, m: 30 });
    t.hang(links);
    t.range = [-1e4, 1e4];
    if (!t.hook) return;
    // Where a text stands beside a badge, the badge never swings so far that it comes to lie under the text.
    const li = b.el.parentElement, peg = b.left + b.w * t.at, side = (e) => { const q = e?.querySelector('div')?.getBoundingClientRect(); return q && q.top < b.top + b.h && q.bottom > b.top ? q : null; };
    const most = (px) => Math.max(0, (t.reach * (px / b.k - 47)) / (t.reach + 44)), own = side(li), before = side(li.previousElementSibling);
    if (own) t.range[1] = most(own.left - 5 - peg);
    if (before) t.range[0] = -most(peg - before.right - 5);
  }

  /** Something has gone by: everything in a box is set swinging. */
  stir(b, much = 1) {
    if (this.reduced) return;
    b.things.forEach((t) => {
      const side = wander(t.seed + this.time * 0.37) < 0 ? -1 : 1, free = Math.sqrt(G * t.reach) * (t.half ? 0.13 : 0.05);
      t.push(0.8, side * free * much * (0.8 + 0.4 * Math.random()));
      t.yawV += side * (1.6 + Math.random()) * much;
    });
  }

  /** With motion off everything hangs still. */
  settle() { for (const t of this.things) if (t.n) t.rest(); }

  /* The pointer ---------------------------------------------------------------------------------------- */
  /** A place on the screen, in mm from the peg of a thing. */
  local(t, x, y) { return [(x - t.pegX) / t.box.k, (this.h - y - t.pegY) / t.box.k]; }

  /** The thing at a place on the screen: { thing, t: how far down on it, side: -1 its left edge to 1 its right one } */
  pick(x, y, slack = 4) {
    for (let i = this.things.length - 1; i >= 0; i--) {
      const t = this.things[i];
      if (!t.box.seen || !t.n) continue;
      const [mx, my] = this.local(t, x, y), [sx, sy, a] = t.body(), dx = mx - sx, dy = my - sy;
      const u = dx * Math.cos(a) + dy * Math.sin(a), v = dx * Math.sin(a) - dy * Math.cos(a);        // to the right, and down
      const s = slack / t.box.k;
      let half = 0, on = false;
      if (t.hook) { half = 46; on = Math.abs(u) < 46 + s && v > -8 - s && v < 132 + s; } else if (t.half) { half = t.r; on = Math.hypot(u, v - t.down) < t.r + s; } else if (t.box.kind === 'ball') { half = 112; on = Math.hypot(u, v - 395) < 112 + s; } else { half = 270; on = Math.hypot(u / 275, (v - 425) / 150) < 1 + s / 200; }
      if (on) return { thing: t, t: clamp(v / t.down, 0, 1.4), side: clamp(u / half, -1, 1) };
    }
    return null;
  }

  /** The mouse going by takes things along a little. */
  brush(x, y, now) {
    const l = this.last;
    this.last = { x, y, now };
    if (!l || this.reduced || this.held) return this.held?.thing || this.pick(x, y)?.thing;
    const dt = clamp((now - l.now) / 1000, 0.004, 0.05), p = this.pick(x, y);
    if (!p || now - l.now > 200) return p?.thing;
    const t = p.thing, v = clamp((x - l.x) / dt / t.box.k, -1500, 1500), rate = 1 - Math.exp(-dt * (t.half ? 9 : 3.2)), dv = (v - t.speed(p.t)) * rate;
    if (dv * v > 0) {
      t.push(p.t, dv);
      if (t.half) { t.yawV += Math.abs(dv) * 0.0022 * p.side; t.pitchV += Math.abs(dv) * 0.004 * (p.t - 0.5); }
    }
    return t;
  }

  /** A click knocks a thing aside. A badge or a medal that is hit off its middle spins. */
  knock(x, y) {
    const p = this.pick(x, y, 6);
    if (!p || this.reduced) return;
    const t = p.thing, way = Math.abs(p.side) < 0.12 ? (Math.random() < 0.5 ? -1 : 1) : -Math.sign(p.side);
    t.push(Math.max(0.5, p.t), way * (t.half ? 330 : 230));
    t.yawV += p.side * 17 + way * -2;
    t.pitchV -= 2.6;
  }

  /** The words below a thing have the reader's attention. */
  nudge(el) {
    if (this.reduced) return;
    const b = this.boxes.find((q) => q.el === el);
    if (b?.seen) this.stir(b, 0.55);
  }

  grab(x, y) {
    const p = this.pick(x, y, 6);
    if (!p || this.reduced) return false;
    this.held = p;
    this.drag(x, y);
    return true;
  }

  drag(x, y) {
    if (!this.held) return;
    const { thing: t, t: at } = this.held;
    let [mx, my] = this.local(t, x, y);
    const far = Math.hypot(mx, my), reach = t.reach - t.down + t.down * at;       // no further than the ribbon allows
    if (far > reach) { mx *= reach / far; my *= reach / far; }
    mx = clamp(mx, t.range[0], t.range[1]);
    t.hold = { t: at, x: mx, y: my };
  }

  release() {
    const t = this.held?.thing;
    this.held = null;
    if (!t) return;
    t.hold = null;
    const b = t.n - 1, v = Math.hypot(t.x[b] - t.px[b], t.y[b] - t.py[b]) / STEP, cap = Math.min(1, 1500 / Math.max(v, 1));
    for (let i = 1; i <= b; i++) { t.px[i] = t.x[i] - (t.x[i] - t.px[i]) * cap; t.py[i] = t.y[i] - (t.y[i] - t.py[i]) * cap; }
    t.calm();
    t.yawV += (Math.random() - 0.5) * 3;
  }

  /* Every frame -------------------------------------------------------------------------------------------- */
  update(dt, real) {
    this.place(real);
    if (!this.awake) {
      this.awake = true;
      for (const b of this.boxes) if (b.seen) this.stir(b);
    }
    if (dt && !this.reduced) {
      this.time += dt;
      this.owed = Math.min(this.owed + dt, 0.05);
      const T = this.time, near = this.things.filter((t) => t.box.seen && t.n);
      // A draft that comes and goes, and travels along the wall.
      for (const t of near) {
        const q = T * 1.15 - t.pegX * 0.0011, air = 1 + Math.min(this.rush / 900, 2.2);
        t.air = (wander(q) * 0.7 + wander(q * 1.9 + t.seed) * 0.6) * (t.half ? 62 : 26) * air;
        t.turn = (wander(q * 0.8 + t.seed * 1.7) + 0.5 * wander(q * 2.1 + t.seed)) * 1.35 * air;
      }
      while (this.owed >= STEP) {
        this.owed -= STEP;
        for (const t of near) t.step(t.air, t.turn, t.spring);
        this.clink(near);
      }
    }
    this.pose();
  }

  /** Medals side by side knock against each other. */
  clink(list) {
    for (let i = 1; i < list.length; i++) {
      const a = list[i - 1], b = list[i];
      if (!a.r || !b.r) continue;
      const m = a.n - 1, n = b.n - 1, dx = b.x[n] - a.x[m] + (b.pegX - a.pegX) / b.box.k, dy = b.y[n] - a.y[m], l = Math.hypot(dx, dy) || 1, over = a.r + b.r + 0.6 - l;
      if (over <= 0) continue;
      const f = (over / l) * 0.5;
      a.x[m] -= dx * f; a.y[m] -= dy * f;
      b.x[n] += dx * f; b.y[n] += dy * f;
    }
  }

  /** Hands the state of everything to the shaders. */
  pose() {
    const big = this.w >= 760 ? 0.86 : 0.70, [SX, SY] = SHADOW;
    for (const t of this.things) {
      const b = t.box, show = b.seen && !!t.n;
      for (const m of t.meshes) m.visible = show;
      if (!show) continue;
      const k = b.k, X = t.pegX, Y = t.pegY, [sx, sy, a] = t.body();
      t.shift.value.set(SX * t.z * k, SY * t.z * k);
      const c = Math.cos(a), s = Math.sin(a), cy = Math.cos(t.yaw), sn = Math.sin(t.yaw), cp = Math.cos(t.pitch), sp = Math.sin(t.pitch);
      t.u.uAt.value.set(X + sx * k, Y + sy * k);
      t.u.uK.value = k;
      t.u.uRot.value.set(c * cy, c * sn * sp - s * cp, c * sn * cp + s * sp, s * cy, s * sn * sp + c * cp, s * sn * cp - c * sp, -sn, cy * sp, cy * cp);
      if (t.hook) {
        const i = t.rope, l = Math.atan2(sx - t.x[i], -(sy - t.y[i])), q = t.clip;
        q.uAt.value.set(X + (t.x[i] - Math.sin(l) * 2.5) * k, Y + (t.y[i] + Math.cos(l) * 2.5) * k);          // it holds the end of the ribbon
        q.uTurn.value.set(Math.cos(l), Math.sin(l));
        q.uThin.value = (Math.cos(t.yaw) < 0 ? -1 : 1) * Math.hypot(Math.cos(t.yaw), 0.22) / Math.hypot(1, 0.22);
        q.uK.value = k;
      }
      const p = t.ball || t.drum;
      if (p) {
        p.uAt.value.set(X, Y);
        p.uTurn.value.set(c, s);
        p.uK.value = k;
        p.uLean.value.set(SX * t.far * k, SY * t.far * k);
      }
      t.peg.uAt.value.set(X, Y);
      t.peg.uK.value = big;
      t.peg.uBar.value.set(SX * 24 * big, SY * 24 * big, 12 * big);
    }
    this.lay();
  }

  /**
   * Lays out the ribbons. Over its peg a ribbon stands on edge; at the hook it lies flat. So each half turns by a
   * quarter on its way down: the left one to the front, the right one to the back, behind the other.
   */
  lay() {
    const { list, g } = this.strips, { position: P, normal: N, aW: W } = g.attributes, M = this.along;
    let v = 0;
    list.forEach((t) => {
      const show = t.box.seen && t.n, k = t.box.k, n = t.rope;
      for (const side of [1, -1]) {
        for (let i = 0; i <= M; i++, v += 2) {
          if (!show) { for (const q of [v, v + 1]) P.setXYZ(q, -999, -999, 0); continue; }
          // A smooth line through the points of the chain, and the way it runs.
          const s = (i / M) * n, j = Math.min(n - 1, Math.floor(s)), f = s - j, at = (c, m) => c[clamp(m, 0, n)];
          const [px, dx] = curve(at(t.x, j - 1), at(t.x, j), at(t.x, j + 1), at(t.x, j + 2), f), [py, dy] = curve(at(t.y, j - 1), at(t.y, j), at(t.y, j + 1), at(t.y, j + 2), f);
          const l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, u = i / M;            // (nx, ny): across, to the right
          const turn = (side < 0 ? Math.PI / 2 : -Math.PI / 2) - (Math.PI / 2) * u + t.yaw * u, c = Math.cos(turn), sn = Math.sin(turn);
          const off = side * 4.6 * (1 - u) * k, wide = Math.max(Math.abs(c) * t.half * k, 0.55) * (c < 0 ? -1 : 1);
          const x = t.pegX + px * k + nx * off, y = t.pegY + py * k + ny * off;
          P.setXYZ(v, x - nx * wide, y - ny * wide, k);
          P.setXYZ(v + 1, x + nx * wide, y + ny * wide, k);
          for (const q of [v, v + 1]) { N.setXYZ(q, -sn * nx, -sn * ny, c); W.setXYZ(q, q === v ? -1 : 1, u * n * t.links[0].l, t.row); }
        }
      }
    });
    P.needsUpdate = N.needsUpdate = W.needsUpdate = true;
  }

  render({ x, y, w, h }) {
    const { gl, shade, blur } = this;
    gl.setScissorTest(false);
    gl.setRenderTarget(shade.read);
    gl.clear();
    gl.render(this.dark, this.cam);
    for (const step of [[2.0 / this.w, 0], [0, 2.0 / this.h]]) {
      blur.u.tMap.value = shade.read.texture;
      blur.u.uStep.value.set(...step);
      blur.render(gl, shade.write);
      shade.flip();
    }
    const u = this.ground.u;
    u.tShade.value = shade.read.texture;
    u.uDown.value = this.h - this.boxes[0].top;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.ground.render(gl, null);
    gl.render(this.scene, this.cam);
  }
}

/** Catmull-Rom: the place on the curve between b and c, and the way it runs there. */
function curve(a, b, c, d, t) {
  const p = c - a, q = 2 * a - 5 * b + 4 * c - d, r = -a + 3 * b - 3 * c + d;
  return [b + 0.5 * t * (p + t * (q + t * r)), 0.5 * (p + t * (2 * q + 3 * t * r))];
}
