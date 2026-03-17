export type Vec3 = { x: number; y: number; z: number };

export type Boid = {
  id: number;
  pos: Vec3;
  vel: Vec3;
};

export type BoidParams = {
  maxSpeed: number;
  neighborRadius: number;
  separationDistance: number;
  alignWeight: number;
  cohesionWeight: number;
  separationWeight: number;
  bounds: { x: number; y: number; z: number };
};

const add = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x + b.x, y: a.y + b.y, z: a.z + b.z });
const sub = (a: Vec3, b: Vec3): Vec3 => ({ x: a.x - b.x, y: a.y - b.y, z: a.z - b.z });
const mul = (a: Vec3, k: number): Vec3 => ({ x: a.x * k, y: a.y * k, z: a.z * k });
const len = (v: Vec3) => Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
const norm = (v: Vec3): Vec3 => {
  const l = len(v) || 1;
  return { x: v.x / l, y: v.y / l, z: v.z / l };
};
const clampSpeed = (v: Vec3, max: number): Vec3 => {
  const l = len(v);
  if (l <= max) return v;
  return mul(norm(v), max);
};

export function createBoids(count: number, bounds: { x: number; y: number; z: number }): Boid[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    pos: {
      x: (Math.random() - 0.5) * bounds.x,
      y: (Math.random() - 0.5) * bounds.y,
      z: (Math.random() - 0.5) * bounds.z,
    },
    vel: {
      x: (Math.random() - 0.5) * 0.3,
      y: (Math.random() - 0.5) * 0.3,
      z: (Math.random() - 0.5) * 0.3,
    },
  }));
}

export function stepBoids(boids: Boid[], dt: number, p: BoidParams): Boid[] {
  const n = boids.length;
  const out = new Array<Boid>(n);

  for (let i = 0; i < n; i++) {
    const me = boids[i];
    let align: Vec3 = { x: 0, y: 0, z: 0 };
    let cohesion: Vec3 = { x: 0, y: 0, z: 0 };
    let separation: Vec3 = { x: 0, y: 0, z: 0 };
    let neighbors = 0;

    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      const other = boids[j];
      const d = len(sub(other.pos, me.pos));
      if (d < p.neighborRadius) {
        align = add(align, other.vel);
        cohesion = add(cohesion, other.pos);
        neighbors++;
      }
      if (d < p.separationDistance) {
        separation = add(separation, mul(norm(sub(me.pos, other.pos)), (p.separationDistance - d) / p.separationDistance));
      }
    }

    let acc: Vec3 = { x: 0, y: 0, z: 0 };
    if (neighbors > 0) {
      align = mul(norm(mul(align, 1 / neighbors)), p.alignWeight);
      cohesion = mul(norm(sub(mul(cohesion, 1 / neighbors), me.pos)), p.cohesionWeight);
      separation = mul(separation, p.separationWeight);
      acc = add(add(align, cohesion), separation);
    }

    // boundary steering
    const bx = p.bounds.x / 2,
      by = p.bounds.y / 2,
      bz = p.bounds.z / 2;
    const margin = 0.7;
    if (me.pos.x > bx - margin) acc.x -= 0.8;
    if (me.pos.x < -bx + margin) acc.x += 0.8;
    if (me.pos.y > by - margin) acc.y -= 0.8;
    if (me.pos.y < -by + margin) acc.y += 0.8;
    if (me.pos.z > bz - margin) acc.z -= 0.8;
    if (me.pos.z < -bz + margin) acc.z += 0.8;

    const vel = clampSpeed(add(me.vel, mul(acc, dt)), p.maxSpeed);
    const pos = add(me.pos, mul(vel, dt));

    out[i] = { id: me.id, pos, vel };
  }

  return out;
}
