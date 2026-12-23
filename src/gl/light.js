// Colors as written in CSS, turned into amounts of light.
import { Vector3 } from 'three';

const channel = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);

/** '#rrggbb' to a linear-light Vector3. */
export function hex(h, gain = 1) {
  const n = parseInt(h.slice(1), 16);
  return new Vector3(channel((n >> 16) / 255), channel(((n >> 8) & 255) / 255), channel((n & 255) / 255)).multiplyScalar(gain);
}
