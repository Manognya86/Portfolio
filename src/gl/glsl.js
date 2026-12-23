// Shared GLSL. Everything on the page is lit by one analytic sky, so the same
// car can be moved between the five lighting conditions by swapping uniforms.

export const COMMON = /* glsl */ `
#define PI 3.14159265359
#define sat(x) clamp(x, 0.0, 1.0)

float hash11(float p) { p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }
vec3 srgb(vec3 c) { c = max(c, 0.); return max(1.055 * pow(c, vec3(.416666667)) - .055, 0.); }
vec3 tonemap(vec3 x) { return sat((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)); }

// Distance color scale used everywhere on the page: near is red, far is blue.
vec3 depthRamp(float t) {
  t = sat(t);
  vec3 a = vec3(.925, .137, .114), b = vec3(.965, .522, .082), y = vec3(1., .780, .125), c = vec3(.055, .640, .443), d = vec3(.067, .341, .871);
  if (t < .25) return mix(a, b, t * 4.);
  if (t < .45) return mix(b, y, (t - .25) * 5.);
  // Yellow to green goes through lime, not mud.
  if (t < .70) return mix(y, c, (t - .45) * 4.) + vec3(.04, .16, -.02) * (1. - abs((t - .575) * 8.));
  return mix(c, d, (t - .70) / .30);
}
`;

/** The lamp over the desk and the wall, from the upper left, and how its light is exposed. Goes with COMMON. */
export const LAMPLIGHT = /* glsl */ `
const vec3 LAMP = vec3(-.4953, .6142, .6142), KEY = vec3(1., .965, .905), FILL = vec3(.135, .148, .180);
// Colors stay as printed until they get close to white.
vec3 expose(vec3 c) {
  float m = max(c.r, max(c.g, c.b)), k = .78;
  if (m > k) c *= (k + (1. - k) * (1. - exp(-(m - k) / (1. - k)))) / m;
  return srgb(c);
}`;

export const FULLSCREEN_VERT = /* glsl */ `
varying vec2 vUv;
void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`;
