// Photographs whose background has been cut away.
//
// Each file keeps its color on the left and its coverage on the right, which packs far smaller
// than a picture with transparency. The two halves are put together on the graphics card.
import { LinearFilter, LinearMipmapLinearFilter, NoBlending, Texture, UnsignedByteType, WebGLRenderTarget } from 'three';
import { picture } from '../core/files.js';
import { Pass } from '../core/pass.js';

const JOIN = /* glsl */ `
precision highp float; uniform sampler2D tMap; uniform int uWidth; uniform vec2 uEdge;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  // Compression leaves a trace of coverage where there should be none, most of all at the edges.
  vec2 at = gl_FragCoord.xy, e = min(at, vec2(uWidth, textureSize(tMap, 0).y) - at);
  float a = max(texelFetch(tMap, p + ivec2(uWidth, 0), 0).r * 1.012 - .012, 0.) * smoothstep(uEdge.x, uEdge.y, min(e.x, e.y));
  gl_FragColor = vec4(texelFetch(tMap, p, 0).rgb * a, a);
}`;
let join;

/** A picture as a texture. Its first row is the top one. */
export function texture(image, whole = true) {
  const t = new Texture(image);
  t.flipY = false;
  t.generateMipmaps = whole;
  t.minFilter = whole ? LinearMipmapLinearFilter : LinearFilter;
  t.anisotropy = 4;
  t.needsUpdate = true;
  t.onUpdate = () => { image.close(); t.onUpdate = null; };     // it is on the graphics card now
  return t;
}
export const photograph = async (path) => texture(await picture(path));

/** Joins the halves: color multiplied by coverage, with every smaller size. fade: pixels at the border that thin out. */
export function cutout(gl, image, fade = [1, 5]) {
  join ||= new Pass(JOIN, { tMap: { value: null }, uWidth: { value: 1 }, uEdge: { value: null } }, { blending: NoBlending });
  const w = image.width / 2, h = image.height, t = texture(image, false);
  const out = new WebGLRenderTarget(w, h, { type: UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
  join.u.tMap.value = t;
  join.u.uWidth.value = w;
  join.u.uEdge.value = fade;
  gl.setScissorTest(false);
  join.render(gl, out);
  gl.setRenderTarget(null);
  t.dispose();
  out.texture.size = [w, h];
  return out.texture;
}
