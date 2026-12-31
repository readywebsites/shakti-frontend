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
    visibleRange: [0.515, 0.598],
    peakRange: [0.542, 0.578],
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
    visibleRange: [0.594, 0.678],
    peakRange: [0.620, 0.656],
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
    visibleRange: [0.674, 0.758],
    peakRange: [0.700, 0.736],
  },
];

export const STORY_CHAPTERS = [
  {
    id: 'hero',
    navLabel: 'Establishing',
    index: '00',
    scrollTarget: 0.0,
    visibleRange: [0.0, 0.125],
    peakRange: [0.0, 0.06],
    camPos: [19.2, 3.25, 33.8],
    camTarget: [0.4, 3.65, -0.5],
    fov: 41,
  },
  {
    id: 'architecture',
    navLabel: 'Architecture',
    index: '01',
    scrollTarget: 0.21,
    visibleRange: [0.138, 0.278],
    peakRange: [0.175, 0.242],
    camPos: [14.5, 2.75, 19.2],
    camTarget: [1.5, 2.75, -0.2],
    fov: 40,
  },
  {
    id: 'closeup',
    navLabel: 'Tower & Craft',
    index: '02',
    scrollTarget: 0.37,
    visibleRange: [0.292, 0.455],
    peakRange: [0.335, 0.415],
    camPos: [20.4, 3.8, 10.6],
    camTarget: [13.5, 3.75, 0.25],
    fov: 38,
  },
  {
    id: 'showcase',
    navLabel: 'Exhibition',
    index: '03',
    scrollTarget: 0.56,
    visibleRange: [0.515, 0.758],
    peakRange: [0.545, 0.735],
    camPos: [-39.1, 2.45, 27.0],
    camTarget: [-40.5, 2.38, 16.5],
    fov: 40,
  },
  {
    id: 'story',
    navLabel: 'Brand Story',
    index: '04',
    scrollTarget: 0.85,
    visibleRange: [0.785, 0.902],
    peakRange: [0.818, 0.875],
    camPos: [-13.8, 6.4, 32.8],
    camTarget: [1.2, 2.85, -0.5],
    fov: 42,
  },
  {
    id: 'contact',
    navLabel: 'Enquiry',
    index: '05',
    scrollTarget: 0.975,
    visibleRange: [0.915, 1.0],
    peakRange: [0.948, 1.0],
    camPos: [18.2, 3.35, 32.5],
    camTarget: [0.5, 3.25, -0.4],
    fov: 41,
  },
];

// Carefully paced t-parameterized Catmull-Rom waypoints eliminating sudden
// lateral whips and keeping every camera beat balanced like an architectural film.
export const CAMERA_WAYPOINTS = [
  // 0.00 HERO — Wide establishing shot framing complete uncropped Axiaa Avenue
  { t: 0.00, pos: [19.2, 3.25, 33.8],   target: [0.4, 3.65, -0.5],   fov: 41 },
  // 0.10 Slow poised boulevard approach
  { t: 0.10, pos: [17.4, 3.05, 26.8],   target: [1.1, 3.1, -0.35],   fov: 41 },
  // 0.21 ARCHITECTURE — Sculptural three-quarter elevation frame
  { t: 0.21, pos: [14.5, 2.75, 19.2],   target: [1.5, 2.75, -0.2],   fov: 40 },
  // 0.29 Sweeping approach to right signature terracotta tower
  { t: 0.29, pos: [18.8, 3.35, 14.2],   target: [9.8, 3.3, 0.1],     fov: 39 },
  // 0.37 CLOSE-UP A — Terracotta jali tower & brushed-gold AXIAA signage
  { t: 0.37, pos: [20.4, 3.8, 10.6],    target: [13.5, 3.75, 0.25],  fov: 38 },
  // 0.42 Soft descent revealing corner double-height showroom & glazing
  { t: 0.42, pos: [14.2, 2.05, 9.8],    target: [11.2, 2.25, 0.1],   fov: 40 },
  // 0.46 Low cinematic tracking glide along storefronts, canopies & bronze fins
  { t: 0.46, pos: [1.8, 1.75, 9.4],     target: [4.0, 2.05, 0.0],    fov: 41 },
  // 0.51 Graceful west arc gliding past western wing into the Exhibition Court
  { t: 0.51, pos: [-16.8, 3.1, 17.8],   target: [-26.2, 2.35, 13.8], fov: 42 },
  // 0.56 PROJECT SHOWCASE 1 — The Capital (Bhavnagar) centered in gallery
  { t: 0.56, pos: [-26.8, 2.48, 24.4],  target: [-31.0, 2.38, 14.5], fov: 40 },
  // 0.64 PROJECT SHOWCASE 2 — Shakti Lake City (Kamrej, Surat)
  { t: 0.64, pos: [-39.1, 2.48, 27.0],  target: [-40.5, 2.38, 16.5], fov: 40 },
  // 0.72 PROJECT SHOWCASE 3 — Shakti House (Athwagate, Surat)
  { t: 0.72, pos: [-52.6, 2.48, 25.0],  target: [-50.0, 2.38, 14.8], fov: 40 },
  // 0.79 Elevated sweeping golden-dusk pullback returning east toward Axiaa Avenue
  { t: 0.79, pos: [-32.0, 7.6, 36.0],   target: [-6.5, 2.8, 1.5],    fov: 43 },
  // 0.85 BRAND STORY — Monumental wide golden-blue dusk panorama of full building
  { t: 0.85, pos: [-13.8, 6.4, 32.8],   target: [1.2, 2.85, -0.5],   fov: 42 },
  // 0.92 Serene glide across the front illuminated boulevard plaza
  { t: 0.92, pos: [2.8, 4.4, 33.0],     target: [0.8, 3.0, -0.45],   fov: 42 },
  // 1.00 FINAL ENQUIRY — Balanced twilight hero composition framing entire Axiaa Avenue
  { t: 1.00, pos: [18.2, 3.35, 32.5],   target: [0.5, 3.25, -0.4],   fov: 41 },
];

export const FREE_VIEW_PRESET = {
  pos: [18.8, 3.8, 28.5],
  target: [0.8, 2.8, -0.2],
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
