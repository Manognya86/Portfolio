// A full-screen shader pass, and a pair of render targets that swap.
import {
  BufferAttribute, BufferGeometry, ClampToEdgeWrapping, HalfFloatType, LinearFilter, Mesh, NearestFilter,
  OrthographicCamera, RGBAFormat, Scene, ShaderMaterial, WebGLRenderTarget,
} from 'three';
import { FULLSCREEN_VERT } from '../gl/glsl.js';

const cam = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
const tri = new BufferGeometry();
tri.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));

export class Pass {
  constructor(fragmentShader, uniforms, extra = {}) {
    this.material = new ShaderMaterial({
      vertexShader: FULLSCREEN_VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, ...extra,
    });
    this.u = this.material.uniforms;
    this.scene = new Scene();
    this.mesh = new Mesh(tri, this.material);
    this.mesh.frustumCulled = false;
    this.scene.add(this.mesh);
  }
  /** Compiles without blocking the page. */
  compile(renderer) { return renderer.compileAsync(this.scene, cam); }
  render(renderer, target = null) {
    renderer.setRenderTarget(target);
    renderer.render(this.scene, cam);
  }
}

export function target(w, h, { linear = true, depth = false, samples = 0, type = HalfFloatType, count = 1 } = {}) {
  return new WebGLRenderTarget(Math.max(1, w | 0), Math.max(1, h | 0), {
    type, format: RGBAFormat, depthBuffer: depth, stencilBuffer: false, samples, count,
    minFilter: linear ? LinearFilter : NearestFilter, magFilter: linear ? LinearFilter : NearestFilter,
    wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping, generateMipmaps: false,
  });
}

export class Swap {
  constructor(w, h, opts) {
    this.read = target(w, h, opts);
    this.write = target(w, h, opts);
  }
  flip() { [this.read, this.write] = [this.write, this.read]; }
  setSize(w, h) { this.read.setSize(w, h); this.write.setSize(w, h); }
}
