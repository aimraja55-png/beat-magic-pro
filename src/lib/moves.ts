/**
 * 200 DYNAMIC MOVEMENT PRESETS
 *
 * Each preset describes how a photo ENTERS the frame (from a side, a corner, a
 * zoom, a tilt, with or without an elastic overshoot) and then LOCKS perfectly
 * still in its correct place — only a whisper of drift/zoom remains afterwards,
 * so nothing ever looks like camera shake.
 *
 * Presets are parametric, which keeps the catalogue exact (200 entries) while
 * every entry stays a distinct, hand-tunable combination.
 */
export type MoveSpec = {
  name: string;
  /** entry offset as a fraction of frame width/height (0 = already centred) */
  fromX: number;
  fromY: number;
  /** scale multiplier at entry start → at settle */
  z0: number;
  z1: number;
  /** tilt (radians) at entry start, unwinds to 0 */
  rot0: number;
  /** elastic overshoot amount (0 = pure ease-out) */
  bounce: number;
  /** entry blur in px (decays to 0) */
  blur: number;
  /** post-settle micro drift (very small, smooth) */
  drift: { x: number; y: number; z: number };
  /** fraction of the segment spent entering */
  settle: number;
};

const DIRS: { key: string; x: number; y: number }[] = [
  { key: "Right", x: 1, y: 0 },
  { key: "Left", x: -1, y: 0 },
  { key: "Top", x: 0, y: -1 },
  { key: "Bottom", x: 0, y: 1 },
  { key: "Top-Right", x: 0.8, y: -0.8 },
  { key: "Top-Left", x: -0.8, y: -0.8 },
  { key: "Bottom-Right", x: 0.8, y: 0.8 },
  { key: "Bottom-Left", x: -0.8, y: 0.8 },
  { key: "Center", x: 0, y: 0 },
  { key: "Diagonal", x: 0.6, y: 0.6 },
];

const FAMILIES: {
  label: string;
  distance: number;
  z0: number;
  z1: number;
  rot: number;
  bounce: number;
  blur: number;
  settle: number;
}[] = [
  { label: "Slide In", distance: 0.75, z0: 1, z1: 1, rot: 0, bounce: 0, blur: 0, settle: 0.3 },
  { label: "Kinetic Slide", distance: 1, z0: 1.04, z1: 1, rot: 0, bounce: 0, blur: 6, settle: 0.22 },
  { label: "Elastic Entry", distance: 0.6, z0: 1, z1: 1, rot: 0, bounce: 0.6, blur: 0, settle: 0.38 },
  { label: "Bounce Entry", distance: 0.5, z0: 0.94, z1: 1, rot: 0, bounce: 0.9, blur: 0, settle: 0.4 },
  { label: "Zoom In Push", distance: 0.18, z0: 0.62, z1: 1, rot: 0, bounce: 0, blur: 3, settle: 0.34 },
  { label: "Zoom Out Snap", distance: 0.14, z0: 1.55, z1: 1, rot: 0, bounce: 0.2, blur: 4, settle: 0.24 },
  { label: "Tilt Entry", distance: 0.45, z0: 1.05, z1: 1, rot: 0.16, bounce: 0.25, blur: 0, settle: 0.32 },
  { label: "Spin Entry", distance: 0.3, z0: 0.7, z1: 1, rot: 0.5, bounce: 0, blur: 5, settle: 0.36 },
  { label: "Soft Blur Drift", distance: 0.22, z0: 1.1, z1: 1, rot: 0, bounce: 0, blur: 14, settle: 0.4 },
  { label: "Momentum Snap", distance: 0.9, z0: 1.12, z1: 1, rot: 0.06, bounce: 0.35, blur: 8, settle: 0.2 },
  { label: "Arch Glide", distance: 0.55, z0: 1.08, z1: 1, rot: 0.04, bounce: 0.15, blur: 2, settle: 0.34 },
  { label: "Depth Recovery", distance: 0.12, z0: 1.35, z1: 1, rot: 0, bounce: 0.45, blur: 0, settle: 0.3 },
  { label: "Vortex Entry", distance: 0.35, z0: 0.55, z1: 1, rot: 0.85, bounce: 0.1, blur: 7, settle: 0.38 },
  { label: "Pop Out", distance: 0.1, z0: 0.4, z1: 1, rot: 0, bounce: 0.75, blur: 0, settle: 0.28 },
  { label: "Turbo Whip", distance: 1.15, z0: 1.06, z1: 1, rot: 0.1, bounce: 0.2, blur: 12, settle: 0.18 },
  { label: "Gravity Drop", distance: 0.7, z0: 1.02, z1: 1, rot: 0.02, bounce: 0.8, blur: 0, settle: 0.36 },
  { label: "Micro Shift", distance: 0.2, z0: 1.02, z1: 1, rot: 0.03, bounce: 0, blur: 0, settle: 0.26 },
  { label: "Radial Drift", distance: 0.4, z0: 1.18, z1: 1, rot: 0.05, bounce: 0, blur: 4, settle: 0.42 },
  { label: "Sharp Corner Snap", distance: 0.85, z0: 1.1, z1: 1, rot: 0.12, bounce: 0.5, blur: 5, settle: 0.22 },
  { label: "Fluid Flow", distance: 0.5, z0: 1.05, z1: 1, rot: 0, bounce: 0, blur: 3, settle: 0.44 },
];

const DRIFTS: { x: number; y: number; z: number }[] = [
  { x: 0, y: 0, z: 0.5 },
  { x: 0.5, y: 0, z: 0.25 },
  { x: -0.5, y: 0, z: 0.25 },
  { x: 0, y: -0.5, z: 0.35 },
  { x: 0, y: 0.5, z: 0.35 },
  { x: 0.3, y: -0.3, z: 0.4 },
  { x: -0.3, y: 0.3, z: 0.4 },
  { x: 0, y: 0, z: -0.4 },
  { x: 0.2, y: 0.2, z: -0.25 },
  { x: -0.2, y: -0.2, z: 0.6 },
];

/** exactly 200 presets: 20 families x 10 directions */
export const MOVES: MoveSpec[] = FAMILIES.flatMap((f, fi) =>
  DIRS.map((d, di) => {
    const drift = DRIFTS[(fi + di) % DRIFTS.length];
    const sign = (fi + di) % 2 === 0 ? 1 : -1;
    return {
      name: `${f.label} ${d.key}`,
      fromX: d.x * f.distance,
      fromY: d.y * f.distance,
      z0: f.z0,
      z1: f.z1,
      rot0: f.rot * sign,
      bounce: f.bounce,
      blur: f.blur,
      drift,
      settle: f.settle,
    } satisfies MoveSpec;
  }),
);

const easeOutCubic = (x: number) => 1 - Math.pow(1 - x, 3);
const easeOutBack = (x: number, amount: number) => {
  const c1 = 1.2 * amount;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export type MoveDelta = { dx: number; dy: number; scaleMul: number; rot: number; blur: number };

/** entry animation → then the photo is rock-steady in place */
export function applyMove(m: MoveSpec, progress: number, W: number, H: number): MoveDelta {
  const s = Math.max(0, Math.min(1, progress / m.settle));
  const e = m.bounce > 0 ? easeOutBack(s, m.bounce) : easeOutCubic(s);
  const inv = 1 - e;
  const post = progress <= m.settle ? 0 : (progress - m.settle) / (1 - m.settle);
  const soft = easeOutCubic(post);
  return {
    dx: m.fromX * W * inv + m.drift.x * W * 0.022 * soft,
    dy: m.fromY * H * inv + m.drift.y * H * 0.018 * soft,
    scaleMul: (m.z0 + (m.z1 - m.z0) * e) * (1 + m.drift.z * 0.05 * soft),
    rot: m.rot0 * inv,
    blur: m.blur * Math.max(0, inv),
  };
}

/**
 * A shuffled deck so consecutive beats never repeat a movement and each render
 * walks the 200 presets in a different order.
 */
export function makeMoveDeck(salt: number): MoveSpec[] {
  const deck = MOVES.slice();
  let a = salt | 0 || 1;
  const rnd = () => {
    a = (a * 1664525 + 1013904223) | 0;
    return ((a >>> 8) & 0xffffff) / 0x1000000;
  };
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}
