/**
 * Single source of truth for the continuous 6-chapter scroll storytelling
 * experience for Shakti Corporation — Axiaa Avenue (Vesu, Surat).
 *
 * Verified runtime bounds of Blender-exported AxiaaAvenue.glb
 * (uniformly scaled by 6.40 / 28.70 ≈ 0.2230 so building height = 6.40m):
 *   Main Wing + Tower X: [-16.30 .. +16.24] (width 32.54m; Tower X: [+11.52 .. +16.24])
 *   Height Y:            [  0.00 ..  +6.40]
 *   Depth Z:             [ -4.98 ..  +0.43] (front facade faces +Z)
 *   Promenade Z:         [ -0.13 ..  +1.56]
 *   Boulevard Road Z:    [ +1.56 ..  +7.58]
 *
 * Project Exhibition Court (real photography monoliths, outside Axiaa Hero frustum):
 *   The Capital:         [-31.0, 0.0, 14.5]  (rotY: +0.34 rad)
 *   Shakti Lake City:    [-40.5, 0.0, 16.5]  (rotY: +0.12 rad)
 *   Shakti House:        [-50.0, 0.0, 14.8]  (rotY: -0.22 rad)
 */

export const EXHIBITION_PROJECTS = [
  {
    id: 'the-capital',
    portfolioId: 4,
    index: '01',
    name: 'The Capital',
    location: 'Bhavnagar, Gujarat',
    type: 'Commercial Development',
    status: 'Completed',
    year: '2015',
    specs: '70,000 Sq. Ft.',
    image: '/assets/pdf/projects/04-the-capital.webp',
    position: [-31.0, 0, 14.5],
    rotationY: 0.34,
    visibleRange: [0.478, 0.562],
    peakRange: [0.502, 0.540],
  },
  {
    id: 'shakti-lake-city',
    portfolioId: 3,
    index: '02',
    name: 'Shakti Lake City',
    location: 'Nansad, Kamrej, Surat',
    type: 'Residential Development',
    status: 'Completed',
    year: '2012',
    specs: '460 Plots',
    image: '/assets/pdf/projects/03-shakti-lake-city.webp',
    position: [-40.5, 0, 16.5],
    rotationY: 0.12,
    visibleRange: [0.560, 0.648],
    peakRange: [0.585, 0.624],
  },
  {
    id: 'shakti-house',
    portfolioId: 5,
    index: '03',
    name: 'Shakti House',
    location: 'Athwagate, Surat',
    type: 'Commercial House',
    status: 'Completed',
    year: '2015',
    specs: '05 Floors • 15,000 Sq. Ft.',
    image: '/assets/pdf/projects/05-shakti-house.webp',
    position: [-50.0, 0, 14.8],
    rotationY: -0.22,
    visibleRange: [0.646, 0.735],
    peakRange: [0.672, 0.710],
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'hero',
    navLabel: 'Hero',
    index: '00',
    scrollTarget: 0.0,
    visibleRange: [0.0, 0.135],
    peakRange: [0.0, 0.07],
    camPos: [21.0, 2.85, 25.0],
    camTarget: [1.6, 2.65, -0.4],
    fov: 43,
  },
  {
    id: 'architecture',
    navLabel: 'Architecture',
    index: '01',
    scrollTarget: 0.21,
    visibleRange: [0.145, 0.295],
    peakRange: [0.18, 0.25],
    camPos: [15.8, 2.9, 16.6],
    camTarget: [1.6, 2.8, -0.2],
    fov: 40,
  },
  {
    id: 'closeup',
    navLabel: 'Close-Up',
    index: '02',
    scrollTarget: 0.37,
    visibleRange: [0.305, 0.458],
    peakRange: [0.34, 0.425],
    camPos: [19.4, 3.65, 8.8],
    camTarget: [13.5, 3.7, 0.2],
    fov: 38,
  },
  {
    id: 'showcase',
    navLabel: 'Showcase',
    index: '03',
    scrollTarget: 0.52,
    visibleRange: [0.468, 0.735],
    peakRange: [0.50, 0.70],
    camPos: [-39.1, 2.45, 26.2],
    camTarget: [-40.5, 2.35, 16.5],
    fov: 41,
  },
  {
    id: 'story',
    navLabel: 'Brand Story',
    index: '04',
    scrollTarget: 0.81,
    visibleRange: [0.745, 0.875],
    peakRange: [0.778, 0.84],
    camPos: [-12.5, 6.2, 27.5],
    camTarget: [1.8, 2.6, -0.5],
    fov: 43,
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    index: '05',
    scrollTarget: 0.96,
    visibleRange: [0.89, 1.0],
    peakRange: [0.935, 1.0],
    camPos: [18.5, 3.2, 25.5],
    camTarget: [1.2, 2.65, -0.4],
    fov: 42,
  },
];

// Explicitly t-parameterized waypoints — CameraRig maps each waypoint's EXACT `t`
// directly into the Catmull-Rom segment so zero drift or arc-length speedup occurs!
export const CAMERA_WAYPOINTS = [
  // 0.00 HERO — Complete uncropped Axiaa Avenue wide establishing shot
  { t: 0.00, pos: [21.0, 2.85, 25.0],  target: [1.6, 2.65, -0.4],  fov: 43 },
  // 0.11 Smooth dolly forward along boulevard
  { t: 0.11, pos: [18.8, 3.1, 20.6],   target: [1.6, 2.75, -0.3],  fov: 41 },
  // 0.21 ARCHITECTURE — Sculptural three-quarter approach
  { t: 0.21, pos: [15.8, 2.9, 16.6],   target: [1.6, 2.8, -0.2],   fov: 40 },
  // 0.30 Pivot cleanly toward right signature terracotta tower
  { t: 0.30, pos: [20.4, 3.55, 11.8],  target: [11.6, 3.5, 0.2],   fov: 39 },
  // 0.37 CLOSE-UP A — Terracotta jali tower, brushed-gold AXIAA signage & corner showroom
  { t: 0.37, pos: [19.4, 3.65, 8.8],   target: [13.5, 3.7, 0.2],   fov: 38 },
  // 0.43 CLOSE-UP B — Low sweeping glide across ground-floor storefronts & bronze blade fins
  { t: 0.43, pos: [-2.2, 1.55, 7.6],   target: [6.4, 1.85, 0.0],   fov: 42 },
  // 0.48 Graceful arc past western facade toward Exhibition Court
  { t: 0.48, pos: [-19.5, 2.85, 16.8], target: [-28.0, 2.35, 14.0], fov: 42 },
  // 0.52 PROJECT SHOWCASE 1 — The Capital (Bhavnagar) centered cleanly
  { t: 0.52, pos: [-27.4, 2.45, 23.6], target: [-31.0, 2.35, 14.5], fov: 42 },
  // 0.60 PROJECT SHOWCASE 2 — Shakti Lake City (Kamrej, Surat) centered cleanly
  { t: 0.60, pos: [-39.1, 2.45, 26.2], target: [-40.5, 2.35, 16.5], fov: 42 },
  // 0.69 PROJECT SHOWCASE 3 — Shakti House (Athwagate, Surat) centered cleanly
  { t: 0.69, pos: [-52.1, 2.45, 24.4], target: [-50.0, 2.35, 14.8], fov: 42 },
  // 0.75 Smooth pullback arc returning east toward Axiaa Avenue
  { t: 0.75, pos: [-28.0, 6.8, 30.0],  target: [-3.5, 2.6, 0.5],   fov: 44 },
  // 0.81 BRAND STORY — Wide cinematic golden-hour vista framing full Axiaa Avenue
  { t: 0.81, pos: [-12.5, 6.2, 27.5],  target: [1.8, 2.6, -0.5],   fov: 43 },
  // 0.90 Serene glide across front boulevard plaza
  { t: 0.90, pos: [4.2, 4.1, 27.8],    target: [1.4, 2.65, -0.4],  fov: 42 },
  // 1.00 FINAL CTA — Balanced golden-hour architectural composition (full building unobstructed!)
  { t: 1.00, pos: [18.5, 3.2, 25.5],   target: [1.2, 2.65, -0.4],  fov: 42 },
];

export const FREE_VIEW_PRESET = {
  pos: [18.8, 3.6, 21.5],
  target: [1.4, 2.6, -0.2],
};

/** Smooth 0..1 chapter visibility weight with gentle fade-in and fade-out. */
export function getChapterWeight(progress, chapter) {
  const [vMin, vMax] = chapter.visibleRange;
  const [pMin, pMax] = chapter.peakRange;
  if (progress <= vMin && vMin > 0) return 0;
  if (progress >= vMax && vMax < 1) return 0;
  if (progress >= pMin && progress <= pMax) return 1;
  if (progress < pMin) {
    const t = Math.max(0, Math.min(1, (progress - vMin) / Math.max(pMin - vMin, 0.001)));
    return t * t * (3 - 2 * t);
  }
  const t = Math.max(0, Math.min(1, (vMax - progress) / Math.max(vMax - pMax, 0.001)));
  return t * t * (3 - 2 * t);
}

/** Signed glide offset (-1 entering -> 0 centered -> +1 exiting) for parallax text. */
export function getChapterShift(progress, chapter) {
  const [vMin, vMax] = chapter.visibleRange;
  const mid = (vMin + vMax) * 0.5;
  const half = Math.max((vMax - vMin) * 0.5, 0.001);
  return Math.max(-1, Math.min(1, (progress - mid) / half));
}
