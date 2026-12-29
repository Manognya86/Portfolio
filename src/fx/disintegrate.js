// EFFECT 3: PARTICLE DISINTEGRATION
//
// Three photographs that cannot hold themselves together. Each one is divided into some ten
// thousand cells, and every cell has a turn: a front runs through the turns, and a cell it has
// passed leaves the picture as a flake. The flake is the very piece of the photograph that is
// missing: the same outline, the same pixels, now tumbling in three dimensions. Under the outer
// layer lies a second photograph, of what is inside, and that goes a moment later.
//
// The front never stands still. It eats its way in, falls back, and the pieces return. Scrolling
// sends it all the way through, and the flakes settle as the next picture.
//
// Nothing is simulated: where a piece is depends only on the clock, the scroll position and the
// pointer, so the page can be scrubbed in either direction.
import {
  BufferAttribute, BufferGeometry, CustomBlending, DataTexture, DoubleSide, FloatType, Mesh, NearestFilter, OneFactor, OneMinusSrcAlphaFactor,
  OrthographicCamera, PlaneGeometry, Points, RGBAFormat, Scene, ShaderMaterial, Vector2, Vector3, Vector4,
} from 'three';
import { picture } from '../core/files.js';
import { Pass } from '../core/pass.js';
import { cutout, photograph, texture } from '../gl/cutout.js';
import { COMMON } from '../gl/glsl.js';

// Everything about a picture is measured in halves of its width, from its middle; y runs down.
// ratio: height over width. depth: how far the depth map reaches. floor: left, top, right and
// bottom of the picture of its shadow. last: the way the front travels.
const THINGS = [
  { name: 'cells', ratio: 0.6099, depth: 0.475, floor: [-1.8128, -1.14976, 1.80072, 1.27295], last: [-0.80, 0.60] },
  { name: 'car', ratio: 0.41505, depth: 1.2157, floor: [-1.9837, -1.19561, 2.24828, 1.15549], last: [-0.94, 0.34] },
  { name: 'tray', ratio: 0.6648, depth: 1.0836, floor: [-1.72512, -1.3352, 1.89677, 1.18719], last: [-0.72, 0.69] },
];
const LEAVE = 0.62, ARRIVE = 0.38;       // the shares of a change during which cells set off, and land
const END = 1.3;                         // where the front has passed everything

const hash = (x, y, z) => {
  let h = Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(z, 1440662683);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
function noise(x, y, z) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), f = (t) => t * t * (3 - 2 * t), a = f(x - i), b = f(y - j), c = f(z - k);
  const at = (p, q, r) => hash(i + p, j + q, k + r), row = (q, r) => at(0, q, r) * (1 - a) + at(1, q, r) * a, side = (r) => row(0, r) * (1 - b) + row(1, r) * b;
  return side(0) * (1 - c) + side(1) * c;
}
const cloud = (x, y, z) => noise(x, y, z) * 0.55 + noise(x * 2.1 + 9, y * 2.1, z * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 5, z * 4.3) * 0.17;
function rng(seed) {
  let s = seed;
  return () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
}

/** One column of a picture's pixels, scaled down to w by h. */
function shrink(image, w, h, half = 0) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const g = c.getContext('2d', { willReadFrequently: true }), W = half ? image.width / 2 : image.width;
  g.imageSmoothingQuality = 'high';
  g.drawImage(image, half ? W : 0, 0, W, image.height, 0, 0, w, h);
  return g.getImageData(0, 0, w, h).data;
}

// ---------------------------------------------------------------------------------------------

const PLACE = /* glsl */ `
uniform float uAcross;              // cells across a picture
vec2 uvOf(vec2 o, float ratio) { return vec2(o.x, o.y / ratio) * .5 + .5; }
// The pointer eats into whatever it touches: the outer layer around it, and what is inside only right under it.
uniform vec3 uTouch; uniform float uReach;
float touched(vec2 px, float layer) { vec2 d = (px - uTouch.xy) / (uReach * mix(1.3, .70, layer)); return uTouch.z * 1.15 * exp(-dot(d, d)); }
`;

// What is left of a picture.
const REST = {
  vert: /* glsl */ `
    uniform vec4 uPlace; uniform vec2 uView; varying vec2 vO;
    void main() {
      vO = position.xy * vec2(1.02, uPlace.w * 1.03);
      vec2 px = uPlace.xy + vO * uPlace.z;
      gl_Position = vec4(px.x / uView.x * 2. - 1., 1. - px.y / uView.y * 2., 0., 1.);
    }`,
  frag: /* glsl */ `
    precision highp float; precision highp sampler2D;
    uniform sampler2D tSkin, tCore, tDeep, tCells; uniform vec4 uPlace; uniform vec2 uTilt;
    uniform float uRows, uDepth, uLeave, uGrow, uDot;
    varying vec2 vO; ${PLACE}
    float deep(vec2 o) { return (texture2D(tDeep, uvOf(o, uPlace.w)).r * 2. - 1.) * uDepth; }
    // How much of a cell shows, near its border: full unless it is loose or its neighbor has gone.
    float rim(float edge, float t, float there, float gone) {
      float loose = max(1. - smoothstep(0., .05, t - gone), 1. - smoothstep(0., .05, uGrow - t));
      return mix(1., smoothstep(0., uDot * mix(1., 1.9, loose), edge), max(loose, 1. - there));
    }
    void main() {
      vec2 o = vO - uTilt * deep(vO);
      o = vO - uTilt * deep(o);
      vec2 uv = uvOf(o, uPlace.w);
      vec4 skin = texture2D(tSkin, uv), core = texture2D(tCore, uv);
      if (uv != clamp(uv, 0., 1.) || max(skin.a, core.a) < .004) discard;
      // The two nearest cells: the one this point belongs to, and the one next door.
      ivec2 c = ivec2(floor((o + vec2(1., uPlace.w)) * uAcross * .5)), top = ivec2(int(uAcross) - 1, int(uRows) - 1), id = c, by = c;
      float d1 = 9., d2 = 9.; vec4 A = vec4(0.), B = A;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        ivec2 q = clamp(c + ivec2(x, y), ivec2(0), top); vec4 m = texelFetch(tCells, q, 0); vec2 v = o - m.yz; float d = dot(v, v);
        if (d < d1) { if (q != id) { d2 = d1; B = A; by = id; } d1 = d; A = m; id = q; } else if (d < d2 && q != id) { d2 = d; B = m; by = q; }
      }
      float edge = (sqrt(d2) - sqrt(d1)) * .5;
      vec2 a = uPlace.xy + (A.yz + uTilt * A.w) * uPlace.z, b = uPlace.xy + (B.yz + uTilt * B.w) * uPlace.z;
      vec2 gone = uLeave + vec2(touched(a, 0.), touched(a, 1.)), next = uLeave + vec2(touched(b, 0.), touched(b, 1.));
      float on = step(gone.x, A.x) * step(A.x, uGrow), beside = step(next.x, B.x) * step(B.x, uGrow);
      float t = texelFetch(tCells, id + ivec2(0, int(uRows)), 0).x, u = texelFetch(tCells, by + ivec2(0, int(uRows)), 0).x;
      float in1 = step(gone.y, t) * step(t, uGrow), in2 = step(next.y, u) * step(u, uGrow);
      // A broken edge has a thickness: it catches the light above and is dark below.
      float up = dot(normalize(B.yz - A.yz + 1e-6), vec2(-.45, -.89)) * .5 + .5, lip = 1. - smoothstep(uDot * .6, uDot * 2.6, edge);
      skin.rgb += (1. - beside) * lip * skin.a * mix(-.10, .55, up * up);
      skin *= on * rim(edge, A.x, beside, gone.x);
      core.rgb *= mix(.50, 1., smoothstep(0., .05, gone.x - A.x));    // still in the shade of what was above it
      core.rgb += (1. - in2) * lip * core.a * mix(-.22, .30, up * up);
      core *= in1 * rim(edge, t, in2, gone.y);
      gl_FragColor = skin + core * (1. - skin.a);
      if (gl_FragColor.a < .004) discard;
      gl_FragDepth = gl_FragColor.a > .5 ? .5 - A.w * .15 : 1.;
    }`,
};

// What has come off. Shared by the flakes and the dust.
const LOOSE = /* glsl */ `
precision highp sampler2D;
attribute vec4 aC0, aC1, aC2;                    // column, row and layer in each of the three pictures; a random number. All as parts of 255.
uniform vec3 uA, uB; uniform vec4 uPlaceA, uPlaceB; uniform vec2 uView, uTilt, uRows;
uniform sampler2D tCellsA, tCellsB, tSkinA, tSkinB, tCoreA, tCoreB;
uniform float uS, uTime, uFront, uLeave, uPx, uFling; ${COMMON} ${PLACE}
void cell(sampler2D cells, vec4 c, float rows, out vec2 at, out float z, out float turn) {
  vec4 a = texelFetch(cells, ivec2(c.xy), 0);
  at = a.yz; z = a.w; turn = c.z > .5 ? texelFetch(cells, ivec2(c.x, c.y + rows), 0).x : a.x;
}
// A flow without sources or sinks, so that pieces stream instead of clumping.
vec3 stream(vec3 q) {
  vec3 v = vec3(sin(q.y * 1.9 + q.z * 1.2), sin(q.z * 2.1 + q.x * 1.5), sin(q.x * 1.7 + q.y * 1.3));
  v += .55 * vec3(sin(q.y * 4.6 + 1.7), sin(q.z * 4.2 + 4.1), sin(q.x * 4.9 + 2.3));
  return v + .28 * vec3(sin(q.z * 11. + 3.), sin(q.x * 10. + 1.), sin(q.y * 12. + 5.));
}
// Where a piece has drifted since it broke off: most stay close and keep the shape, a few blow far away.
// since: how long ago its turn came. size: 0 while it is between two rounds.
vec3 drift(vec2 at, float z, float since, float layer, vec4 r, out float size, out float turned) {
  float free = smoothstep(0., .06, since), round = fract(uTime * mix(.04, .10, r.y) + r.z), go = round + since * .9;
  vec3 d = vec3(.88, -.36, .34) * mix(.05, uFling, r.x * r.x * r.x) * pow(go, 1.3);
  d += stream(vec3(at, z) * 1.6 + d * 1.4 + vec3(uTime * .06, uTime * .03, r.w * .5)) * (.012 + .10 * go) * (.25 + r.w);
  size = mix(1., smoothstep(0., .07, round) * smoothstep(1., .5, round), free) * smoothstep(.0, .06, exp(-since * (2.2 + 5. * layer)) - r.w * .92 * free) * (1. - .3 * layer * free);
  turned = free * go;
  return d * free;
}
vec4 cellIn(vec3 u) { return floor((aC0 * u.x + aC1 * u.y + aC2 * u.z) * 255. + .5); }
struct Piece { vec3 at; float k, size, turned, side, near; vec2 homeA, homeB; float layerA, layerB, n; bool out_; };
// grain: how far from the middle of its cell this piece started.
Piece piece(vec4 r, vec2 grain) {
  Piece p; p.out_ = false;
  vec4 a = cellIn(uA), b = cellIn(uB);
  vec2 atA, atB; float zA, zB, tA, tB;
  cell(tCellsA, a, uRows.x, atA, zA, tA); cell(tCellsB, b, uRows.y, atB, zB, tB);
  atA += grain; atB += grain;
  p.homeA = atA; p.homeB = atB; p.layerA = a.z; p.layerB = b.z;
  vec2 A = uPlaceA.xy + (atA + uTilt * zA) * uPlaceA.z, B = uPlaceB.xy + (atB + uTilt * zB) * uPlaceB.z;
  float since = uLeave + touched(A, a.z) - tA, still = uFront + touched(B, b.z) - tB;
  // When it sets off, and when it has to be there: exactly as its cell goes from one picture and appears in the next.
  float go = ${LEAVE} * max(tA - uFront, 0.) / (${END} - uFront) + r.w * .05, land = ${ARRIVE} + ${(1 - ARRIVE).toFixed(2)} * (tB + .1) / ${(END + 0.1).toFixed(1)};
  float m = uS > 0. ? clamp((uS - go) / max(land - go, .2), 0., 1.) : 0.;
  if ((m <= 0. && since <= 0.) || (m >= 1. && still <= 0.)) return p;
  float sA, sB, wA, wB;
  vec3 dA = drift(atA, zA, min(max(since, 0.), .8), a.z, r, sA, wA), dB = drift(atB, zB, min(max(still, 0.), .8), b.z, r, sB, wB);
  float n = m * m * (3. - 2. * m), air = sin(PI * m), k = mix(uPlaceA.z, uPlaceB.z, n);
  vec3 q = mix(vec3(A, zA * uPlaceA.z) + dA * uPlaceA.z, vec3(B, zB * uPlaceB.z) + dB * uPlaceB.z, n);
  q += stream(vec3(atA * 1.1, r.w * .9) + vec3(uS * 1.3, uTime * .05, m * .8)) * air * (.07 + .20 * r.y) * k;
  q += vec3(.42, -.30, .55) * air * air * (.12 + r.x * r.x) * k;
  // Nearer pieces are larger, and further from the middle.
  float away = mix(dA.z * uPlaceA.z, dB.z * uPlaceB.z, n) + air * air * .25 * k, near = 1. / (1. - clamp(away / (3.4 * k), -.5, .6));
  vec2 mid = mix(uPlaceA.xy, uPlaceB.xy, n); q.xy = mid + (q.xy - mid) * near;
  // The pointer parts the cloud.
  vec2 d = q.xy - uTouch.xy; float l = length(d);
  q.xy += d / max(l, 1.) * exp(-l * l / (uReach * uReach * 1.7)) * uReach * .55 * uTouch.z * max(smoothstep(.0, .2, since), air);
  p.size = mix(mix(sA, 1., smoothstep(0., .10, m)), sB, smoothstep(.86, 1., m)) * near;
  p.turned = mix(wA, wB, n) + air * 1.4; p.at = q; p.k = k; p.n = n; p.near = near; p.side = step(.5, m); p.out_ = p.size > .01;
  return p;
}
void put(vec3 q, float k, float size) {
  gl_Position = vec4(q.x / uView.x * 2. - 1., 1. - q.y / uView.y * 2., -clamp(q.z / k * .3, -.98, .98), 1.);
  gl_PointSize = size * uPx;
}
void hide() { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; }
`;

const FLAKES = {
  vert: /* glsl */ `
    ${LOOSE}
    flat varying ivec2 vCell; flat varying vec4 vInv; flat varying vec4 vHome; flat varying vec3 vLight; flat varying float vHalf;
    void main() {
      vec4 r = vec4(position, aC0.w);
      Piece p = piece(r, vec2(0.));
      vCell = ivec2(0); vInv = vHome = vec4(0.); vLight = vec3(0.); vHalf = 0.;
      if (!p.out_) { hide(); return; }
      bool a = p.side < .5;
      vCell = ivec2(cellIn(a ? uA : uB).xy);
      vHome = vec4(a ? p.homeA : p.homeB, a ? p.layerA : p.layerB, p.side);
      // Turned about an axis of its own.
      vec3 x = normalize(vec3(r.x - .5, r.y - .5, (r.z - .5) * .5) + 1e-3); float g = p.turned * mix(3., 11., r.z), s = sin(g), c = cos(g), i = 1. - c;
      vec3 u = vec3(c + x.x * x.x * i, x.x * x.y * i + x.z * s, x.x * x.z * i - x.y * s), v = vec3(x.x * x.y * i - x.z * s, c + x.y * x.y * i, x.y * x.z * i + x.x * s), n = cross(u, v);
      float det = u.x * v.y - u.y * v.x; det = det < 0. ? min(det, -.16) : max(det, .16);
      float size = p.size * mix(1., .8, sin(PI * p.n));
      vInv = vec4(v.y, -u.y, -v.x, u.x) / det / max(size, .02);
      vec3 f = n.z < 0. ? -n : n, L = normalize(vec3(-.4, -.8, .6)); float lit = dot(f, L) - L.z;
      vLight = vec3(max(1. + lit * .75, .5), pow(max(dot(f, normalize(L + vec3(0., 0., 1.))), 0.), 26.) * .55 * smoothstep(.0, .3, p.turned), step(n.z, 0.));
      float half_ = 1.75 / uAcross * 1.3;                           // no cell reaches further than this from its middle
      vHalf = half_ * max(size, .02);
      put(p.at, p.k, 2. * half_ * size * p.k);
    }`,
  frag: /* glsl */ `
    precision highp float; precision highp sampler2D;
    uniform sampler2D tCellsA, tCellsB, tSkinA, tSkinB, tCoreA, tCoreB; uniform vec4 uPlaceA, uPlaceB; uniform vec2 uRows; uniform vec4 uSizes; ${PLACE}
    flat varying ivec2 vCell; flat varying vec4 vInv; flat varying vec4 vHome; flat varying vec3 vLight; flat varying float vHalf;
    #define NEAREST(cells, ratio, rows) { ivec2 c = ivec2(floor((o + vec2(1., ratio)) * uAcross * .5)), top = ivec2(int(uAcross) - 1, int(rows) - 1); \\
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 q = clamp(c + ivec2(x, y), ivec2(0), top); vec2 v = o - texelFetch(cells, q, 0).yz; float d = dot(v, v); if (d < best) { best = d; id = q; } } }
    void main() {
      vec2 d = mat2(vInv.xy, vInv.zw) * ((gl_PointCoord * 2. - 1.) * vHalf), o = vHome.xy + d;
      if (dot(d, d) > 16. / (uAcross * uAcross)) discard;
      float best = 9.; ivec2 id = ivec2(-1); vec4 t;
      if (vHome.w < .5) {
        NEAREST(tCellsA, uPlaceA.w, uRows.x)
        if (id != vCell) discard;
        vec2 uv = uvOf(o, uPlaceA.w); t = vHome.z > .5 ? textureLod(tCoreA, uv, uSizes.y) : textureLod(tSkinA, uv, uSizes.x);
      } else {
        NEAREST(tCellsB, uPlaceB.w, uRows.y)
        if (id != vCell) discard;
        vec2 uv = uvOf(o, uPlaceB.w); t = vHome.z > .5 ? textureLod(tCoreB, uv, uSizes.w) : textureLod(tSkinB, uv, uSizes.z);
      }
      if (t.a < .4) discard;
      vec3 c = mix(t.rgb / t.a, vec3(.66, .67, .69), vLight.z * .55);          // primer on the back
      gl_FragColor = vec4(clamp(c * vLight.x + vLight.y, 0., 1.), 1.);
    }`,
};

const DUST = {
  vert: /* glsl */ `
    ${LOOSE}
    attribute vec2 aGrain; varying vec4 vC; varying float vSoft;
    vec3 color(sampler2D skin, sampler2D core, vec2 at, float ratio, float layer) {
      vec2 uv = uvOf(at, ratio); vec4 t = layer > .5 ? textureLod(core, uv, 1.5) : textureLod(skin, uv, 2.);
      return t.rgb / max(t.a, .02);
    }
    void main() {
      vec4 r = vec4(position, aC0.w);
      Piece p = piece(r, aGrain * 1.5 / uAcross);
      vC = vec4(0.); vSoft = 0.;
      if (!p.out_) { hide(); return; }
      vec3 c = mix(color(tSkinA, tCoreA, p.homeA, uPlaceA.w, p.layerA), color(tSkinB, tCoreB, p.homeB, uPlaceB.w, p.layerB), smoothstep(.3, .7, p.n));
      float g = p.turned * mix(6., 26., r.y) + r.z * 40., flash = pow(abs(sin(g)), 14.);
      vC = vec4(clamp(c * (.80 + .36 * sin(g * .7)) + flash * .35, 0., 1.), g);
      float size = (1.0 + 2.3 * r.w * r.w * r.w * r.w) * mix(.55, 1., min(p.k / 330., 1.));
      size = max(size * p.size, .9);
      float lens = step(aGrain.x, -.9945) * smoothstep(.10, .5, p.turned);
      if (lens > 0.) { vSoft = 1.; size = mix(9., 24., r.y) * lens * p.size * min(p.k / 330., 1.); p.at.z = p.k * 2.5; vC.rgb = c; }
      put(p.at, p.k, size);
    }`,
  frag: /* glsl */ `
    precision highp float; varying vec4 vC; varying float vSoft;
    void main() {
      vec2 q = gl_PointCoord * 2. - 1.;
      if (vSoft > .5) { gl_FragColor = vec4(vC.rgb, 1.) * (smoothstep(1., .55, length(q)) * .34); return; }
      // A splinter: a triangle with its own turn.
      float s = sin(vC.w), c = cos(vC.w); q = mat2(c, s, -s, c) * q;
      if (max(abs(q.x) * .866 + q.y * .5, -q.y) > .62) discard;
      gl_FragColor = vec4(vC.rgb, 1.);
    }`,
};

// The bench under a lamp, and the shadow of whatever is standing on it. Where the light ends the ground of the page shows.
const STUDIO = /* glsl */ `
precision highp float; ${COMMON}
uniform sampler2D tFloorA, tFloorB; uniform vec4 uPlaceA, uPlaceB, uRectA, uRectB, uLast; uniform vec2 uView; uniform float uLeave, uGrow, uFront, uReach, uLamp; uniform vec3 uTouch;
varying vec2 vUv;
vec3 shade(sampler2D t, vec4 place, vec4 rect, vec2 last, vec2 px, float gone, float grown) {
  vec2 o = (px - place.xy) / place.z, uv = (o - rect.xy) / (rect.zw - rect.xy);
  if (uv != clamp(uv, 0., 1.)) return vec3(1.);
  // Light gets in through every hole, a little ahead of the front. The lamp is on the upper left, so what
  // throws the shadow is up there too.
  vec2 by = clamp(o - vec2(.26, .02), vec2(-1., -place.w), vec2(1., place.w));
  float turn = dot(by, last) * .5 + .5; vec2 d = (px - uTouch.xy) / (uReach * 1.5);
  vec3 dark = 1. - texture2D(t, uv).rgb;                  // stored as a root, which gives faint shadows more steps
  return mix(vec3(1.), 1. - dark * dark, smoothstep(gone - .42, gone + .26, turn) * (1. - smoothstep(grown - .20, grown + .30, turn)) * (1. - .92 * uTouch.z * exp(-dot(d, d))));
}
void main() {
  float to = smoothstep(.3, .7, uGrow / ${END});
  vec2 px = vec2(vUv.x, 1. - vUv.y) * uView; vec4 at = mix(uPlaceA, uPlaceB, to);
  vec2 s = (px - at.xy - at.z * vec2(.08, .19 * at.w)) / (at.z * vec2(1.24, 1.32 * at.w));
  float pool = exp(-dot(s, s) * 1.05) * uLamp;
  vec3 c = vec3(.345, .372, .418) * (.965 + .07 * noise2(px * .8));
  c *= shade(tFloorA, uPlaceA, uRectA, uLast.xy, px, uLeave, 9.);
  if (uGrow > -.05) c *= shade(tFloorB, uPlaceB, uRectB, uLast.zw, px, uFront, uGrow);
  float a = sat(pool + (hash12(gl_FragCoord.xy) - .5) * .016 * step(.002, pool));
  gl_FragColor = vec4(c * a, a);
}`;

export class Disintegrate {
  constructor(gl, { lite = false } = {}) {
    this.gl = gl;
    this.lite = lite;
    this.across = lite ? 96 : 156;
    this.dust = lite ? 15000 : 62000;
    this.pos = 0;              // 0 batteries, 1 car, 2 server; fractions are in between
    this.time = 5;
    this.age = 0;              // since the first look
    this.still = false;
    this.pointer = { x: 0, y: 0, idle: 9 };
    this.touch = new Vector3(0, 0, 0);
    this.turn = new Vector2();
    this.scroll = 0;           // how far the stage is from the top of the screen
    this.away = 0;             // 1 while the section is only coming in, or has nearly left: all of it is dust
    this.places = THINGS.map(() => ({ x: 0, y: 0, k: 100 }));
    this.camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  /** Fetches the photographs and works out the cells. */
  async prepare(breathe = () => Promise.resolve()) {
    const { gl, across } = this, pre = this.lite ? 's-' : '';
    const rand = rng(20260319);
    this.things = [];
    for (const t of THINGS) {
      const [skin, core, deep, floor] = await Promise.all([picture(`studio/${pre}${t.name}.webp`), picture(`studio/${pre}${t.name}-in.webp`), picture(`studio/${t.name}-z.webp`), photograph(`studio/${t.name}-floor.webp`)]);
      const rows = Math.ceil(across * t.ratio);
      const on = shrink(skin, across, rows, 1), under = shrink(core, across, rows, 1), z = shrink(deep, across, rows);
      await breathe();
      this.things.push({ ...t, rows, ...this.divide(t, rows, on, under, z), tSkin: cutout(gl, skin), tCore: cutout(gl, core), tDeep: texture(deep, false), tFloor: floor });
      await breathe();
    }
    this.scatter(rand);
    await breathe();
    this.build();
    return this;
  }

  /** Gives every cell its middle and its turn. Turns are ranks, so the front always takes the same number at a time. */
  divide(t, rows, on, under, z) {
    const n = this.across, cells = n * rows, data = new Float32Array(cells * 8), raw = new Float32Array(cells), some = [];
    for (let j = 0, i = 0; j < rows; j++) for (let x = 0; x < n; x++, i++) {
      const at = [((x + 0.5 + (hash(x, j, 1) - 0.5) * 0.8) * 2) / n - 1, ((j + 0.5 + (hash(x, j, 2) - 0.5) * 0.8) * 2) / n - t.ratio], deep = (z[i * 4] / 127.5 - 1) * t.depth;
      raw[i] = at[0] * t.last[0] + at[1] * t.last[1] + (cloud(at[0] * 2.3 + 7, at[1] * 2.3 + 7, deep * 1.6 + 7) - 0.5) * 0.82
        + (noise(at[0] * 26, at[1] * 26, 3) - 0.5) * 0.10 + (hash(x, j, 3) - 0.5) * 0.045;
      data.set([0, ...at, deep], i * 4);
      if (on[i * 4] > 30 || under[i * 4] > 30) some.push(raw[i]);
    }
    some.sort((a, b) => a - b);
    const pieces = [];
    for (let i = 0; i < cells; i++) {
      let lo = 0, hi = some.length - 1;
      while (lo < hi) { const m = (lo + hi) >> 1; if (some[m] < raw[i]) lo = m + 1; else hi = m; }
      const x = i % n, y = (i / n) | 0, turn = lo / (some.length - 1), later = Math.min(turn + 0.04 + 0.24 * noise(x / 9, y / 9, 3) * noise(x / 3, y / 3, 9) + 0.02 * hash(x, y, 5), 1.18);
      data[i * 4] = turn;
      data[(cells + i) * 4] = later;
      if (on[i * 4] > 30) pieces.push([x, y, 0, turn]);
      if (under[i * 4] > 30) pieces.push([x, y, 1, later]);
    }
    pieces.sort((a, b) => a[3] - b[3]);
    const map = new DataTexture(data, n, rows * 2, RGBAFormat, FloatType);
    map.minFilter = map.magFilter = NearestFilter;
    map.needsUpdate = true;
    return { pieces, tCells: map };
  }

  /**
   * Hands out the pieces. Both the flakes and the dust are in order of their turn on all three
   * pictures, so the first to leave one picture are the first to land on the next, and fly straight there.
   */
  scatter(rand) {
    const make = (count, pick, grain) => {
      const g = new BufferGeometry(), r = new Uint16Array(count * 4);
      for (let i = 0; i < r.length; i++) r[i] = rand() * 65535;
      const own = Uint8Array.from({ length: count }, () => rand() * 255);
      g.setAttribute('position', new BufferAttribute(r, 4, true));
      this.things.forEach(({ pieces }, k) => {
        const c = new Uint8Array(count * 4);
        for (let i = 0; i < count; i++) {
          const p = pieces[pick(i, count, pieces.length)];
          c[i * 4] = p[0]; c[i * 4 + 1] = p[1]; c[i * 4 + 2] = p[2]; c[i * 4 + 3] = own[i];
        }
        g.setAttribute(`aC${k}`, new BufferAttribute(c, 4, true));     // normalized: plain bytes make some drivers build the shader anew at the first draw
      });
      if (grain) g.setAttribute('aGrain', new BufferAttribute(Int8Array.from({ length: count * 4 }, () => rand() * 254 - 127), 4, true));
      return g;
    };
    const most = Math.max(...this.things.map((t) => t.pieces.length));
    this.flakeShape = make(most, (i, n, m) => Math.floor((i * m) / n));
    // More dust where the front spends its time.
    for (const t of this.things) t.pieces = t.pieces.filter((p, i) => !p[2] || i % 5 === 0);
    this.dustShape = make(this.dust, (i, n, m) => Math.min(m - 1, Math.floor(((i + rand()) / n) ** 1.35 * m)), true);
  }

  build() {
    const own = { uAcross: { value: this.across }, uTouch: { value: this.touch }, uReach: { value: 60 }, uView: { value: new Vector2(1, 1) }, uTilt: { value: new Vector2() } };
    const premult = { transparent: true, side: DoubleSide, blending: CustomBlending, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor };
    this.shared = own;
    this.scene = new Scene();
    const add = (o, order) => { o.frustumCulled = false; o.renderOrder = order; this.scene.add(o); return o; };
    this.rests = this.things.map((t) => {
      const m = add(new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({
        vertexShader: REST.vert, fragmentShader: REST.frag, ...premult,
        uniforms: { ...own, tSkin: { value: t.tSkin }, tCore: { value: t.tCore }, tDeep: { value: t.tDeep }, tCells: { value: t.tCells }, uPlace: { value: new Vector4(0, 0, 100, t.ratio) }, uRows: { value: t.rows }, uDepth: { value: t.depth }, uLeave: { value: 0 }, uGrow: { value: 9 }, uDot: { value: 0.003 } },
      })), 1);
      return m;
    });
    const u = this.lu = {
      ...own, uA: { value: new Vector3() }, uB: { value: new Vector3() }, uPlaceA: { value: new Vector4() }, uPlaceB: { value: new Vector4() }, uRows: { value: new Vector2() }, uSizes: { value: new Vector4() },
      uS: { value: 0 }, uTime: { value: 0 }, uFront: { value: 0 }, uLeave: { value: 0 }, uPx: { value: 1 }, uFling: { value: 1.25 },
    };
    for (const k of ['Cells', 'Skin', 'Core']) for (const s of ['A', 'B']) u[`t${k}${s}`] = { value: this.things[0][`t${k}`] };
    this.flakes = add(new Points(this.flakeShape, new ShaderMaterial({ vertexShader: FLAKES.vert, fragmentShader: FLAKES.frag, uniforms: u })), 2);
    this.specks = add(new Points(this.dustShape, new ShaderMaterial({ vertexShader: DUST.vert, fragmentShader: DUST.frag, uniforms: u, ...premult })), 3);
    this.studio = new Pass(STUDIO, {
      uView: own.uView, uTouch: own.uTouch, uReach: own.uReach, uPlaceA: u.uPlaceA, uPlaceB: u.uPlaceB, uLeave: u.uLeave, uFront: u.uFront, uGrow: { value: -1 }, uLamp: { value: 1 }, uLast: { value: new Vector4() },
      uRectA: { value: new Vector4() }, uRectB: { value: new Vector4() }, tFloorA: { value: this.things[0].tFloor }, tFloorB: { value: this.things[0].tFloor },
    });
  }

  /** Compiles the shaders off the main thread, and moves the pictures to the graphics card. */
  async warm() {
    await Promise.all([this.studio.compile(this.gl), this.gl.compileAsync(this.scene, this.camera)]);
    for (const t of this.things) for (const k of ['tDeep', 'tCells', 'tFloor']) this.gl.initTexture(t[k]);
  }

  setSize(w, h, pr) {
    this.w = w;
    this.h = h;
    this.pr = pr;
  }

  /** The free area for picture i, in css pixels from the top left of the stage. It is as large as fits. */
  stand(i, x0, y0, x1, y1, most = Infinity) {
    const { ratio } = THINGS[i], k = Math.max(40, Math.min((x1 - x0) / 2, (y1 - y0) / 2 / ratio, most));
    this.places[i] = { x: (x0 + x1) / 2, y: (y0 + y1) / 2, k };
  }

  update(dt, real = dt) {
    this.time += dt;
    this.age += dt;
    const { places: P, things: T, shared: o, lu: u } = this;
    const last = T.length - 1, pos = Math.max(0, Math.min(last, this.pos)), from = Math.min(last, Math.floor(pos + 1e-4)), to = Math.min(last, from + 1);
    let s = pos - from;
    if (s < 1e-3 || to === from) s = 0;
    // The front breathes: nearly whole, then more than half gone, then back. It starts well on its way,
    // so that whoever arrives sees the object come apart within two or three seconds.
    const begin = Math.min(1, this.age / 1.6), wave = 0.5 - 0.5 * Math.cos(((this.age + 2.4) / 14) * Math.PI * 2);
    const calm = this.still ? 0.3 : begin * begin * (3 - 2 * begin) * (0.09 + 0.43 * wave ** 1.5), front = calm + (END - calm) * this.away;
    const leave = s ? front + (END - front) * Math.min(1, s / LEAVE) : front, grow = s ? -0.1 + (END + 0.1) * Math.max(0, (s - ARRIVE) / (1 - ARRIVE)) : -0.1;

    // The pointer: takes hold when it moves, lets go when it rests.
    const p = this.pointer, t = this.touch;
    p.idle += real;
    const hold = p.idle < 0.9 && !this.still ? 1 : 0, ease = 1 - Math.exp(-real * (hold ? 7 : 1.7)), follow = t.z < 0.02 ? 1 : 1 - Math.exp(-real * 9);
    t.x += (p.x - t.x) * follow;
    t.y += (p.y - t.y) * follow;
    t.z += (hold - t.z) * ease;

    o.uView.value.set(this.w, this.h);
    o.uTilt.value.set(-this.turn.x * 0.022, -this.turn.y * 0.012);
    const place = (v, i) => v.set(P[i].x, P[i].y + this.scroll, P[i].k, T[i].ratio);
    this.rests.forEach((m, i) => {
      m.visible = i === from || (i === to && s > ARRIVE);
      if (!m.visible) return;
      place(m.material.uniforms.uPlace.value, i);
      m.material.uniforms.uDot.value = 1 / (P[i].k * this.pr);
      m.material.uniforms.uLeave.value = i === from ? leave : front;
      m.material.uniforms.uGrow.value = i === from ? 9 : grow >= END ? 9 : grow;
    });
    place(u.uPlaceA.value, from);
    place(u.uPlaceB.value, to);
    o.uReach.value = Math.max(44, Math.min(96, P[from].k * 0.2));
    u.uA.value.set(+(from === 0), +(from === 1), +(from === 2));
    u.uB.value.set(+(to === 0), +(to === 1), +(to === 2));
    u.uRows.value.set(T[from].rows, T[to].rows);
    for (const k of ['Cells', 'Skin', 'Core']) { u[`t${k}A`].value = T[from][`t${k}`]; u[`t${k}B`].value = T[to][`t${k}`]; }
    // Which of the smaller sizes of each picture has one pixel for one pixel of the screen.
    const lod = (i, k) => Math.max(0, Math.log2(T[i][k].size[0] / (2 * P[i].k * this.pr)));
    u.uSizes.value.set(lod(from, 'tSkin'), lod(from, 'tCore'), lod(to, 'tSkin'), lod(to, 'tCore'));
    u.uS.value = s;
    u.uTime.value = this.time;
    u.uFront.value = front;
    u.uLeave.value = leave;
    u.uPx.value = this.pr;
    const f = this.studio.u;
    f.uGrow.value = s ? grow : -0.1;
    f.uLamp.value = 1 - 0.8 * this.away;
    f.uRectA.value.set(...T[from].floor);
    f.uRectB.value.set(...T[to].floor);
    f.uLast.value.set(...T[from].last, ...T[to].last);
    f.tFloorA.value = T[from].tFloor;
    f.tFloorB.value = T[to].tFloor;
  }

  render({ x, y, w, h }) {
    const gl = this.gl;
    gl.setRenderTarget(null);
    gl.setScissorTest(true);
    gl.setScissor(x, y, w, h);
    gl.setViewport(0, 0, this.w, this.h);
    this.studio.render(gl, null);
    gl.clearDepth();
    gl.render(this.scene, this.camera);
  }
}
