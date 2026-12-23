// A small rigid-body engine for boxes in a plane, written for the skills section.
//
// Contacts are found by separating axes and clipping, then solved with accumulated
// ("sequential") impulses, so momentum handed from one cell to the next is the real
// p = m v, not an animation. Units are millimeters, grams and seconds.

const BETA = 0.18;          // share of overlap corrected per step
const SLOP = 0.25;          // overlap that is tolerated, mm
const BOUNCE_ABOVE = 60;    // mm/s
const REACH = 0.6;          // cells this close are treated as touching, so contacts do not flicker, mm

export class Body {
  constructor({ x = 0, y = 0, angle = 0, hx, hy, mass = Infinity, friction = 0.35, bounce = 0.32 }) {
    this.x = x; this.y = y; this.a = angle;
    this.vx = 0; this.vy = 0; this.w = 0;
    this.hx = hx; this.hy = hy;
    this.mass = mass;
    this.friction = friction;
    this.bounce = bounce;
    this.im = mass === Infinity ? 0 : 1 / mass;
    this.ii = mass === Infinity ? 0 : 3 / (mass * (hx * hx + hy * hy));
    this.r = Math.hypot(hx, hy);
    this.px = this.py = this.pa = Infinity;      // where it was when last checked for rest
  }

  /** Apply an impulse (g mm/s) at a world point. */
  push(px, py, x, y) {
    this.vx += px * this.im;
    this.vy += py * this.im;
    this.w += ((x - this.x) * py - (y - this.y) * px) * this.ii;
  }

  /** World point to local coordinates. */
  local(x, y) {
    const c = Math.cos(this.a), s = Math.sin(this.a), dx = x - this.x, dy = y - this.y;
    return [c * dx + s * dy, -s * dx + c * dy];
  }
}

/** Contact points between two boxes, each { x, y, nx, ny, sep, id }. The normal points from A to B. */
function collide(A, B, out) {
  out.length = 0;
  const dx = B.x - A.x, dy = B.y - A.y;
  if (dx * dx + dy * dy > (A.r + B.r + REACH) ** 2) return out;
  const ca = Math.cos(A.a), sa = Math.sin(A.a), cb = Math.cos(B.a), sb = Math.sin(B.a);
  // Offsets in each frame, and |Ra^T Rb|.
  const dax = ca * dx + sa * dy, day = -sa * dx + ca * dy;
  const dbx = cb * dx + sb * dy, dby = -sb * dx + cb * dy;
  const c = Math.abs(ca * cb + sa * sb), s = Math.abs(ca * sb - sa * cb);
  const fax = Math.abs(dax) - A.hx - (c * B.hx + s * B.hy);
  if (fax > REACH) return out;
  const fay = Math.abs(day) - A.hy - (s * B.hx + c * B.hy);
  if (fay > REACH) return out;
  const fbx = Math.abs(dbx) - B.hx - (c * A.hx + s * A.hy);
  if (fbx > REACH) return out;
  const fby = Math.abs(dby) - B.hy - (s * A.hx + c * A.hy);
  if (fby > REACH) return out;

  // Axis of least overlap, with a small preference for the earlier ones so it does not flicker.
  let axis = 0, best = fax;
  if (fay > 0.95 * best + 0.01 * A.hy) { axis = 1; best = fay; }
  if (fbx > 0.95 * best + 0.01 * B.hx) { axis = 2; best = fbx; }
  if (fby > 0.95 * best + 0.01 * B.hy) { axis = 3; best = fby; }

  const useA = axis < 2;
  const R = useA ? A : B, I = useA ? B : A;               // reference and incident box
  const cr = useA ? ca : cb, sr = useA ? sa : sb;
  const alongX = axis % 2 === 0;
  let nx = alongX ? cr : -sr, ny = alongX ? sr : cr;
  const d = useA ? (alongX ? dax : day) : (alongX ? -dbx : -dby);
  if (d < 0) { nx = -nx; ny = -ny; }                      // out of the reference box, toward the other
  const tx = -ny, ty = nx;
  const hn = alongX ? R.hx : R.hy, ht = alongX ? R.hy : R.hx;

  // The incident face is the one that faces most directly back at us.
  const ci = Math.cos(I.a), si = Math.sin(I.a);
  const ix = -(ci * nx + si * ny), iy = -(-si * nx + ci * ny);
  let p0, p1;
  if (Math.abs(ix) > Math.abs(iy)) {
    const e = Math.sign(ix) * I.hx;
    p0 = [e, -I.hy]; p1 = [e, I.hy];
  } else {
    const e = Math.sign(iy) * I.hy;
    p0 = [-I.hx, e]; p1 = [I.hx, e];
  }
  const toWorld = ([x, y]) => [I.x + ci * x - si * y, I.y + si * x + ci * y];
  let q0 = toWorld(p0), q1 = toWorld(p1);
  let id0 = 1, id1 = 2;
  // Clip that face to the sides of the reference box.
  const front = R.x * nx + R.y * ny + hn;
  const mid = R.x * tx + R.y * ty;
  for (const side of [1, -1]) {
    const lim = side * mid + ht;
    const a0 = side * (q0[0] * tx + q0[1] * ty) - lim, a1 = side * (q1[0] * tx + q1[1] * ty) - lim;
    if (a0 > 0 && a1 > 0) return out;
    if (a0 > 0 || a1 > 0) {
      const t = a0 / (a0 - a1);
      const cut = [q0[0] + (q1[0] - q0[0]) * t, q0[1] + (q1[1] - q0[1]) * t];
      if (a0 > 0) { q0 = cut; id0 = side > 0 ? 3 : 4; } else { q1 = cut; id1 = side > 0 ? 5 : 6; }
    }
  }
  const sgn = useA ? 1 : -1;
  for (const [q, id] of [[q0, id0], [q1, id1]]) {
    const sep = q[0] * nx + q[1] * ny - front;
    if (sep <= REACH) out.push({ x: q[0] - nx * sep, y: q[1] - ny * sep, nx: nx * sgn, ny: ny * sgn, sep, id: axis * 16 + id, pn: 0, pt: 0 });
  }
  return out;
}

const H = 1 / 360;                // one step of the solver, in seconds

export class World {
  constructor({ gravity = 1620 } = {}) {
    this.g = gravity;
    this.bodies = [];
    this.statics = [];
    this.pairs = new Map();
    this.onHit = null;
    this.still = false;         // everything has come to rest, so there is nothing to work out
    this.calm = 0;
    this.owed = 0;              // time that has passed but has not been worked out yet
    this._tmp = [];
  }

  wake() { this.still = false; this.calm = 0; }

  step(dt, iterations = 7) {
    if (this.still || !(dt > 0)) return;      // two frames can carry the same time stamp
    // Steps of the same length on every screen, so a throw feels alike at 60 and at 144 pictures
    // a second. Only a slow computer gets longer ones.
    this.owed += dt;
    const n = Math.min(8, Math.floor(this.owed / H + 1e-6)), h = n < 8 ? H : this.owed / 8;
    for (let k = 0; k < n; k++) this.sub(h, iterations);
    this.owed = n < 8 ? this.owed - n * H : 0;
    // At rest means nothing has gone anywhere for a while. Velocities are no guide to
    // that: in a deep pile the solver always leaves a few millimeters a second unresolved.
    this.calm += dt;
    if (this.calm < 0.4) return;
    this.calm = 0;
    let moved = 0;
    for (const b of this.bodies) {
      moved = Math.max(moved, Math.hypot(b.x - b.px, b.y - b.py) + Math.abs(b.a - b.pa) * b.hx);
      b.px = b.x; b.py = b.y; b.pa = b.a;
    }
    if (moved < 0.7) {
      this.still = true;
      this.owed = 0;
      for (const b of this.bodies) b.vx = b.vy = b.w = 0;
    }
  }

  sub(h, iterations) {
    const { bodies, statics, pairs } = this;
    for (const b of bodies) {
      // A little drag, and more of it when nearly at rest so piles do not creep.
      const slow = b.vx * b.vx + b.vy * b.vy < 400 ? 3 : 0.12;
      b.vy -= this.g * h;
      b.vx *= 1 - slow * h;
      b.vy *= 1 - 0.12 * h;
      b.w *= 1 - (slow + 0.25) * h;
    }
    // Find contacts, keeping last step's impulses so stacks do not have to be re-solved.
    const live = new Set();
    const pair = (A, B, key) => {
      const c = collide(A, B, this._tmp);
      if (!c.length) return;
      const old = pairs.get(key);
      const list = c.map((q) => {
        const m = old?.list.find((o) => o.id === q.id);
        if (m) { q.pn = m.pn; q.pt = m.pt; }
        return q;
      });
      pairs.set(key, { A, B, list });
      live.add(key);
    };
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) pair(bodies[i], bodies[j], i * 256 + j);
      for (let j = 0; j < statics.length; j++) pair(statics[j], bodies[i], 65536 + i * 16 + j);
    }
    for (const key of pairs.keys()) if (!live.has(key)) pairs.delete(key);
    // Solving from the floor up lets the weight of a pile settle in fewer passes.
    this.order = [...pairs.values()].sort((p, q) => p.list[0].y - q.list[0].y);

    for (const p of pairs.values()) {
      const { A, B } = p;
      const mu = Math.sqrt(A.friction * B.friction), e = Math.max(A.bounce, B.bounce);
      let hit = 0;
      for (const c of p.list) {
        c.rax = c.x - A.x; c.ray = c.y - A.y; c.rbx = c.x - B.x; c.rby = c.y - B.y;
        const an = c.rax * c.ny - c.ray * c.nx, bn = c.rbx * c.ny - c.rby * c.nx;
        c.mn = 1 / (A.im + B.im + A.ii * an * an + B.ii * bn * bn);
        const tx = -c.ny, ty = c.nx;
        const at = c.rax * ty - c.ray * tx, bt = c.rbx * ty - c.rby * tx;
        c.mt = 1 / (A.im + B.im + A.ii * at * at + B.ii * bt * bt);
        const vn = (B.vx - B.w * c.rby - A.vx + A.w * c.ray) * c.nx + (B.vy + B.w * c.rbx - A.vy - A.w * c.rax) * c.ny;
        c.mu = mu;
        hit = Math.max(hit, -vn);
        // Overlapping: part them gently. Not quite touching: allow just enough speed to meet.
        c.push = c.sep > 0 ? -c.sep / h : Math.min((-BETA / h) * Math.min(0, c.sep + SLOP), 260);
        c.bounce = vn < -BOUNCE_ABOVE ? -e * vn : 0;
        this.apply(A, B, c, c.pn, c.pt);
      }
      if (hit > 40) this.onHit?.(A, B, hit, p.list[0]);
    }
    this.solve(iterations, 'push');
    for (const { A, B, list } of pairs.values()) {
      for (const c of list) {
        const gap = c.sep + h * ((B.vx - B.w * c.rby - A.vx + A.w * c.ray) * c.nx + (B.vy + B.w * c.rbx - A.vy - A.w * c.rax) * c.ny);
        c.hold = gap > 0 ? -gap / h : 0;
      }
    }
    for (const b of bodies) {
      b.x += b.vx * h;
      b.y += b.vy * h;
      b.a += b.w * h;
    }
    // Separating overlaps must not add speed: solve again asking only for no approach,
    // then give back the bounce that real collisions are owed.
    this.solve(3, 'hold');
    this.solve(1, 'bounce');
  }

  solve(iterations, goal) {
    for (let it = 0; it < iterations; it++) {
      for (const { A, B, list } of this.order) {
        for (const c of list) {
          if (goal === 'bounce' && (!c.bounce || !c.pn)) continue;
          let rx = B.vx - B.w * c.rby - A.vx + A.w * c.ray, ry = B.vy + B.w * c.rbx - A.vy - A.w * c.rax;
          const pn = Math.max(0, c.pn + c.mn * (c[goal] - (rx * c.nx + ry * c.ny)));
          this.apply(A, B, c, pn - c.pn, 0);
          c.pn = pn;
          rx = B.vx - B.w * c.rby - A.vx + A.w * c.ray; ry = B.vy + B.w * c.rbx - A.vy - A.w * c.rax;
          const lim = c.mu * c.pn;
          const pt = Math.max(-lim, Math.min(lim, c.pt - c.mt * (rx * -c.ny + ry * c.nx)));
          this.apply(A, B, c, 0, pt - c.pt);
          c.pt = pt;
        }
      }
    }
  }

  /** Normal impulse n and tangent impulse t at contact c, on B; the opposite on A. */
  apply(A, B, c, n, t) {
    const px = n * c.nx - t * c.ny, py = n * c.ny + t * c.nx;
    if (A.im) {
      A.vx -= px * A.im; A.vy -= py * A.im; A.w -= (c.rax * py - c.ray * px) * A.ii;
    }
    if (B.im) {
      B.vx += px * B.im; B.vy += py * B.im; B.w += (c.rbx * py - c.rby * px) * B.ii;
    }
  }
}
