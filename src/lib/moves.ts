/**
 * 400 DYNAMIC MOVEMENT PRESETS (exact catalogue)
 *
 * Every entry below is one of the 400 named movements. Each name is parsed into a
 * concrete parametric spec (entry direction, zoom, tilt, elastic bounce, entry blur,
 * post-settle micro drift), so the photo ENTERS the frame with that movement and then
 * LOCKS perfectly still in its correct place — never shaking, never trembling.
 *
 * The whole catalogue is derived once at module load (pure math, no per-frame cost),
 * which keeps rendering zero-lag.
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

/** The exact 400 movement names, in order. */
export const MOVE_NAMES: string[] = `Right Slide In
Left Slide In
Top Drop
Bottom Rise
Center Zoom In
Extreme Zoom Out
Top-Right Corner Entry
Bottom-Left Corner Entry
Tilted Rotation Left
Tilted Rotation Right
Pan to Right
Pan to Left
Diagonal Swing Up
Slow Zoom In
Rapid Zoom Out
Top-Left Corner Slide
Bottom-Right Corner Slide
Micro Tilt Right
Center Pulses
Flip Horizontal
Flip Vertical
Bounce In From Top
Bounce In From Bottom
Snap Zoom In
Snap Zoom Out
Side Tilt Swing
Center to Top Pan
Center to Bottom Pan
Corner Diagonal Zoom
Random Twist
Fast Slide Bottom
Fast Slide Top
Center Pop-Out
Soft Blur Fade-In
Wide Angle Shift
Helix Spin Entry
Diagonal Drop Right
Diagonal Drop Left
Inward Smash Zoom
Outward Smash Zoom
Corner-to-Center Slide
Center-to-Corner Slide
Horizontal Shutter Slide
Vertical Shutter Slide
Staggered Drift Right
Staggered Drift Left
Upper Arch Entry
Lower Arch Entry
Sharp Diagonal Tilt
Subtle Depth Zoom
Quarter Spin Left
Quarter Spin Right
Dynamic Edge Slide
Over-Zoom Recovery
Under-Zoom Push
Fluid Center Wave
Asymmetric Corner Shift
High-Speed Slide Right
High-Speed Slide Left
Gravity Drop Center
Reverse Bounce Top
Reverse Bounce Bottom
Diagonal Corner Snap
Soft Focus Zoom In
Soft Focus Zoom Out
Dual Axis Shift
Linear Flow Right
Linear Flow Left
Center Zoom-Pan Up
Center Zoom-Pan Down
Slant Slide Top-Right
Slant Slide Top-Left
Slant Slide Bottom-Right
Slant Slide Bottom-Left
Micro Bounce Center
In-Vortex Spin
Out-Vortex Spin
Layered Frame Push
Instant Center Cut
Smooth Drift In
Floating Center Drift
Axis Tilt Left
Axis Tilt Right
Zoom-In with Micro-Tilt
Zoom-Out with Micro-Tilt
Vertical Drop Bounce
Horizontal Slide Bounce
Side-to-Center Snap
Top-to-Center Snap
Bottom-to-Center Snap
Radial Drift In
Radial Drift Out
Sharp Edge Pop
Fluid Diagonal Flow
Phase Shift Right
Phase Shift Left
Deep Zoom Recovery
Edge-to-Edge Pan
Center Ripple Shift
Balanced Snap Zoom
Kinetic Right Slide
Kinetic Left Slide
Momentum Top Drop
Momentum Bottom Rise
Elastic Zoom In
Elastic Zoom Out
V-Angle Entry Right
V-Angle Entry Left
Dynamic Tilt Left
Dynamic Tilt Right
Matrix Pan Right
Matrix Pan Left
Whip Diagonal Up
Whip Diagonal Down
In-Glitch Zoom In
In-Glitch Zoom Out
Corner-Slide Top-Right
Corner-Slide Top-Left
Corner-Slide Bottom-Right
Corner-Slide Bottom-Left
Inertia Shift Right
Inertia Shift Left
Smooth Arch Drop
Smooth Arch Rise
Hard Tilt Diagonal
Soft Depth Shift
Counter-Rotation Left
Counter-Rotation Right
Fluid Edge Slide
Snappy Depth Recovery
Push-In Momentum
Pull-Out Momentum
Circular Drift In
Circular Drift Out
Asymmetric Pop Right
Asymmetric Pop Left
Turbo Slide Right
Turbo Slide Left
Gravity Snap Center
Elastic Bounce Top
Elastic Bounce Bottom
Sharp Corner Snap
Soft Zoom-Pulse In
Soft Zoom-Pulse Out
Shift-Axis Right
Shift-Axis Left
Deep Zoom-In Snap
Deep Zoom-Out Snap
Center Wave Drift
Balanced Micro-Tilt
Velocity Right Slide
Velocity Left Slide
Force Top Drop
Force Bottom Rise
Pulse Zoom In
Pulse Zoom Out
Diagonal Vector Right
Diagonal Vector Left
Harmonic Tilt Left
Harmonic Tilt Right
Glide Pan Right
Glide Pan Left
Rapid Diagonal Up
Rapid Diagonal Down
Sharp Edge Zoom-In
Sharp Edge Zoom-Out
Angular Corner Top-Right
Angular Corner Top-Left
Angular Corner Bottom-Right
Angular Corner Bottom-Left
Smooth Inertia Right
Smooth Inertia Left
Curved Arch Drop
Curved Arch Rise
Firm Diagonal Tilt
Subtle Depth Pulse
Axis Counter-Spin Left
Axis Counter-Spin Right
Organic Edge Slide
Quick Depth Recovery
Impact Push-In
Impact Pull-Out
Orbit Drift In
Orbit Drift Out
Dynamic Pop Right
Dynamic Pop Left
Swift Slide Right
Swift Slide Left
Center Snap Gravity
Spring Bounce Top
Spring Bounce Bottom
Precision Corner Snap
Gentle Zoom-Pulse In
Gentle Zoom-Pulse Out
Flow Axis Right
Flow Axis Left
Max Zoom-In Snap
Max Zoom-Out Snap
Rhythmic Center Drift
Ultimate Master Transition
Neon Pulse Shift
Cyber Grid Slide
Quantum Warp In
Quantum Warp Out
Hyper Speed Drop
Hyper Speed Rise
Plasma Flow Right
Plasma Flow Left
Laser Sharp Zoom
Fusion Core Snap
Vortex Edge Slide
Gravity Warp Right
Gravity Warp Left
Supernova Zoom In
Supernova Zoom Out
Echo Chamber Pan
Matrix Rain Drop
Kinetic Wave Rise
Stellar Drift Right
Stellar Drift Left
Alpha Slash Right
Alpha Slash Left
Omega Drop Center
Nexus Spin In
Nexus Spin Out
Prism Refract Slide
Turbo Kinetic Zoom
Sonic Boom Center
Flashpoint Slide Right
Flashpoint Slide Left
Titan Weight Drop
Titan Weight Rise
Spectrum Wave Shift
Apex Predator Pan
Zenith High Rise
Nadir Deep Drop
Eclipse Shadow Slide
Aurora Borealis Flow
Magnetic Pole Shift
Chrono Trigger Zoom
Static Glitch Snap
Reactor Core Pulse
Photon Beam Slide
Neutron Star Spin
Gravity Well Pull
Centrifugal Force Spin
Impulse Vector Right
Impulse Vector Left
Vector Field Shift
Dynamic Shockwave
Atomic Split Right
Atomic Split Left
Molecular Drift In
Molecular Drift Out
Subzero Freeze Snap
Thermal Heat Wave
Lightning Fast Drop
Lightning Fast Rise
Thunder Strike Zoom
Storm Front Pan
Tectonic Plate Shift
Seismic Wave Center
Volcanic Eruption Pop
Tsunami Flow Right
Tsunami Flow Left
Avalanche Top Drop
Blizzard Vortex Spin
Hurricane Spiral In
Tornado Twist Left
Cyclone Axis Shift
Meteorite Impact Zoom
Asteroid Belt Drift
Comet Tail Slide
Galaxy Spin Right
Galaxy Spin Left
Nebula Cloud Fade
Quasar Flash Center
Pulsar Beat Pulse
Black Hole Event Horizon
White Hole Expire
Dark Matter Shift
Antimatter Snap Zoom
Photon Torpedo Slide
Warp Speed Entry
Hyperspace Tunnel Drop
Dimension Rift Right
Dimension Rift Left
Parallel Universe Shift
Reality Bending Zoom
Time Dilation Pan
Chronos Clockwise Spin
Anticlockwise Vortex
Infinite Loop Slide
Möbius Strip Flow
Fractal Zoom Chaos
Hologram Glitch In
Cyberpunk Neon Slide
Synthwave Sunset Pan
Vaporwave Grid Drop
Retro Arcade Snap
Glitch Art Distortion
Pixelate Resolution Shift
Bitcrusher Audio-Visual Sync
Vector Graphics Slide
Polygon Wireframe Zoom
Raytracing Light Bounce
Shader FX Dynamic Flow
GPU Accelerated Snap
Multicore Thread Boost
Render Pipeline Flush
Zero Latency Buffer
Realtime Frame Lock
Memory Cache Clear
Async Worker Process
DOM Virtualization Snap
Canvas Direct Blit
WebGL Hardware Acceleration
FPS Booster Lock
Frame Drop Eliminator
Ultra Smooth Motion
Cinematic Pan Right
Cinematic Pan Left
Hollywood Zoom In
Hollywood Zoom Out
Director Cut Transition
Studio Master Fade
Broadcast Quality Flow
High Bitrate Push
Lossless Codec Lock
Master Moov Atom Fix
Gallery Direct Save
Instant Download Trigger
Seamless Blob Render
Native File Stream
Fast Export Engine
Silent Background Worker
Error Auto-Correction
Crash Proof Guard
Memory Leak Patch
Stable State Machine
Elite Master Cut
Apex Motion Flow
Prime Velocity Shift
Ultimate Kinetic Pop
Supreme Dynamic Slide
Infinite Variation Loop
Radical Edge Snap
Absolute Center Hold
Flawless Execution Drop
Masterpiece Transition
Alpha Wave Right
Alpha Wave Left
Beta Pulse Center
Gamma Ray Zoom
Delta Force Slide
Epsilon Shift Top
Zeta Twist Bottom
Eta Vector Right
Theta Vector Left
Iota Dynamic Drop
Kappa Elastic Rise
Lambda Flow Center
Mu Matrix Pan
Nu Neon Spin
Xi X-Axis Slide
Omicron Orbit Drift
Pi Precision Snap
Rho Radical Pop
Sigma Smooth In
Tau Thermal Wave
Upsilon Ultra Zoom
Phi Phase Shift
Chi Chrono Snap
Psi Plasma Flow
Omega Master Finish
Apex Vortex Spin
Zenith Flash Drop
Nadir Wave Rise
Stellar Core Push
Quantum Leap Snap
Fusion Energy Slide
Nebula Drift Right
Supernova Burst Left
Titan Force Center
Eclipse Shadow Zoom
Aurora Flow Fast
Magnetic Shift Top
Chrono Trigger Drop
Static Glitch Rise
Reactor Core Snap
Photon Beam Right
Neutron Star Left
Gravity Well Drop
Centrifugal Rise
Impulse Vector Fast
Vector Field Slow
Atomic Split Center
Molecular Flow Max
Supreme Zero-Lag Master
Raju Bhaiya Ultimate Engine Lock`
  .split("\n")
  .map((s) => s.trim())
  .filter(Boolean);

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

/** Turn a movement NAME into its concrete motion parameters. */
function specFromName(name: string, i: number): MoveSpec {
  const n = name.toLowerCase();
  const has = (...w: string[]) => w.some((x) => n.includes(x));

  // ---- direction ----
  let dx = 0;
  let dy = 0;
  if (has("right")) dx = 1;
  if (has("left")) dx = -1;
  if (has("top", "drop", "down", "gravity", "rain", "avalanche", "fall")) dy = -1;
  if (has("bottom", "rise", "up", "lift")) dy = dy === -1 ? 0 : 1;
  if (has("top") && has("bottom")) dy = -1;
  if (dx !== 0 && dy !== 0) { dx *= 0.8; dy *= 0.8; }
  if (has("diagonal", "slant", "corner", "angular", "vector") && dx === 0 && dy === 0) {
    dx = i % 2 === 0 ? 0.7 : -0.7;
    dy = i % 4 < 2 ? -0.7 : 0.7;
  }

  // ---- travel distance ----
  let distance = 0.5;
  if (has("micro", "subtle", "gentle", "precision", "balanced", "hold")) distance = 0.16;
  if (has("slow", "soft", "smooth", "fluid", "organic", "floating", "drift")) distance = 0.34;
  if (has("fast", "rapid", "high-speed", "turbo", "swift", "velocity", "hyper", "lightning", "whip", "sonic")) distance = 1.0;
  if (has("extreme", "max", "ultimate", "supreme", "absolute", "titan", "force", "impact", "smash", "boom")) distance = 0.85;
  if (has("zoom") && !has("slide", "pan", "drift")) distance = Math.min(distance, 0.2);
  if (has("center") && !has("to")) distance = Math.min(distance, 0.22);

  // ---- zoom ----
  let z0 = 1.06;
  const zoomOut = has("zoom out", "zoom-out", "pull-out", "pull out", "outward", "expire", "recovery", "over-zoom");
  const zoomIn = has("zoom in", "zoom-in", "push-in", "push in", "inward", "under-zoom", "leap", "warp in", "smash zoom", "deep zoom");
  if (zoomIn) z0 = has("max", "extreme", "deep", "supernova", "smash") ? 0.5 : 0.68;
  else if (zoomOut) z0 = has("max", "extreme", "deep") ? 1.6 : 1.4;
  else if (has("pop", "pulse")) z0 = 0.6;
  else if (has("blur", "fade", "nebula", "hologram")) z0 = 1.12;

  // ---- rotation / spin ----
  let rot = 0;
  if (has("tilt", "slant", "swing", "axis")) rot = 0.14;
  if (has("rotation", "twist", "spin", "helix", "vortex", "spiral", "orbit", "flip", "centrifugal", "möbius", "mobius", "clockwise")) rot = 0.55;
  if (has("quarter")) rot = 0.42;
  if (has("micro", "subtle", "gentle", "balanced")) rot = Math.min(rot, 0.05);

  // ---- bounce ----
  let bounce = 0;
  if (has("bounce", "elastic", "spring", "reverse")) bounce = 0.8;
  else if (has("snap", "pop", "recovery", "impact", "shockwave", "strike", "boom")) bounce = 0.4;
  else if (has("momentum", "inertia", "kinetic", "gravity")) bounce = 0.28;

  // ---- entry blur ----
  let blur = 0;
  if (has("blur", "fade", "nebula", "cloud", "soft focus", "hologram", "glitch", "pixelate", "distortion")) blur = 12;
  else if (has("fast", "rapid", "turbo", "whip", "hyper", "warp", "lightning", "velocity", "swift", "high-speed")) blur = 8;
  else if (has("smooth", "fluid", "flow", "glide", "drift", "wave")) blur = 3;

  // ---- settle timing (always ends locked, never shaking) ----
  let settle = 0.32;
  if (has("instant", "snap", "cut", "fast", "rapid", "turbo", "whip", "lightning", "hyper", "swift")) settle = 0.2;
  if (has("slow", "soft", "smooth", "gentle", "floating", "drift", "cinematic", "fade")) settle = 0.42;

  const drift = DRIFTS[i % DRIFTS.length];
  const sign = i % 2 === 0 ? 1 : -1;

  return {
    name,
    fromX: dx * distance,
    fromY: dy * distance,
    z0,
    z1: 1,
    rot0: rot * sign,
    bounce,
    blur,
    drift,
    settle,
  };
}

/** exactly 400 presets, one per catalogue name */
export const MOVES: MoveSpec[] = MOVE_NAMES.map(specFromName);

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
    dx: m.fromX * W * inv + m.drift.x * W * 0.02 * soft,
    dy: m.fromY * H * inv + m.drift.y * H * 0.016 * soft,
    scaleMul: (m.z0 + (m.z1 - m.z0) * e) * (1 + m.drift.z * 0.045 * soft),
    rot: m.rot0 * inv,
    blur: m.blur * Math.max(0, inv),
  };
}

/**
 * A shuffled deck so consecutive beats never repeat a movement and each render
 * walks all 400 presets in a different order.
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
