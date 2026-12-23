export type Block = {
  x: number;
  z: number;
  hw: number;
  hd: number;
  h: number;
  kind?: "stone" | "metal" | "wood";
};

export const WORLD = 45;
export const BEACON = { x: 30, z: -32 };
export const START = { x: -34, z: 28 };
export const CYCLE_SECONDS = 96;
export const FEED_NEED = 6;

/** Colliders. Kept off the start court and the flare court. */
export const BLOCKS: Block[] = [
  // Perimeter
  { x: 0, z: -47.2, hw: 48, hd: 1.3, h: 3.2, kind: "stone" },
  { x: 0, z: 47.2, hw: 48, hd: 1.3, h: 3.2, kind: "stone" },
  { x: -47.2, z: 0, hw: 1.3, hd: 48, h: 3.2, kind: "stone" },
  { x: 47.2, z: 0, hw: 1.3, hd: 48, h: 3.2, kind: "stone" },

  // South camp — lanes north toward the flare
  { x: -22, z: 18, hw: 4.2, hd: 1.1, h: 2.4, kind: "stone" },
  { x: -10, z: 22, hw: 1.3, hd: 3.6, h: 2.8, kind: "wood" },
  { x: 2, z: 16, hw: 3.4, hd: 1.15, h: 1.7, kind: "stone" },
  { x: 16, z: 24, hw: 2.2, hd: 2.2, h: 3.1, kind: "stone" },
  { x: 28, z: 14, hw: 1.2, hd: 5, h: 2.2, kind: "metal" },

  // Mid ruins
  { x: -32, z: 4, hw: 2.4, hd: 5.5, h: 3.4, kind: "stone" },
  { x: -16, z: 2, hw: 4.6, hd: 1.15, h: 2.1, kind: "wood" },
  { x: -2, z: 8, hw: 1.2, hd: 3.2, h: 2.6, kind: "stone" },
  { x: 12, z: 2, hw: 3.2, hd: 3.2, h: 1.8, kind: "metal" },
  { x: 26, z: 8, hw: 1.35, hd: 4.2, h: 3.3, kind: "stone" },
  { x: -24, z: -8, hw: 5.2, hd: 1.15, h: 1.9, kind: "stone" },
  { x: -6, z: -8, hw: 1.45, hd: 3.8, h: 2.7, kind: "wood" },
  { x: 10, z: -4, hw: 4.2, hd: 1.1, h: 2, kind: "stone" },
  { x: 24, z: -10, hw: 2.1, hd: 2.4, h: 2.9, kind: "metal" },
  { x: 38, z: 18, hw: 3.4, hd: 5, h: 3.6, kind: "stone" },
  { x: -40, z: -14, hw: 2.2, hd: 7, h: 2.5, kind: "stone" },

  // North approach — open gate onto the flare
  { x: -14, z: -20, hw: 3.3, hd: 1.15, h: 2.3, kind: "stone" },
  { x: 2, z: -18, hw: 1.25, hd: 4.2, h: 3.2, kind: "stone" },
  { x: 16, z: -22, hw: 3.6, hd: 1.1, h: 1.8, kind: "wood" },
  { x: 36, z: -16, hw: 1.6, hd: 3.4, h: 2.8, kind: "metal" },
  { x: -30, z: -28, hw: 4, hd: 1.2, h: 2, kind: "stone" },
  { x: 8, z: -34, hw: 1.2, hd: 2.6, h: 2.4, kind: "stone" },
];

export const TREES: Array<[number, number]> = [
  [-42, 30],
  [-38, -36],
  [42, 34],
  [40, -40],
  [18, 40],
  [-18, 40],
  [44, -4],
  [-44, 8],
];

export function circleHitsBlock(
  x: number,
  z: number,
  r: number,
  b: Block,
): boolean {
  const cx = Math.max(b.x - b.hw, Math.min(x, b.x + b.hw));
  const cz = Math.max(b.z - b.hd, Math.min(z, b.z + b.hd));
  const dx = x - cx;
  const dz = z - cz;
  return dx * dx + dz * dz < r * r;
}

export function overlapsBlocks(x: number, z: number, r: number): boolean {
  for (const b of BLOCKS) {
    if (circleHitsBlock(x, z, r, b)) return true;
  }
  return false;
}

export function resolveCircle(
  x: number,
  z: number,
  r: number,
): { x: number; z: number } {
  for (let pass = 0; pass < 2; pass++) {
    for (const b of BLOCKS) {
      const cx = Math.max(b.x - b.hw, Math.min(x, b.x + b.hw));
      const cz = Math.max(b.z - b.hd, Math.min(z, b.z + b.hd));
      let dx = x - cx;
      let dz = z - cz;
      let d2 = dx * dx + dz * dz;
      if (d2 >= r * r) continue;
      if (d2 < 1e-8) {
        const px = b.hw + r - Math.abs(x - b.x);
        const pz = b.hd + r - Math.abs(z - b.z);
        if (px < pz) x += Math.sign(x - b.x || 1) * (px + 0.01);
        else z += Math.sign(z - b.z || 1) * (pz + 0.01);
        continue;
      }
      const d = Math.sqrt(d2);
      const push = (r - d) / d;
      x += dx * push;
      z += dz * push;
    }
  }
  const lim = WORLD - 0.4;
  x = Math.max(-lim, Math.min(lim, x));
  z = Math.max(-lim, Math.min(lim, z));
  return { x, z };
}
