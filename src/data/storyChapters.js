/**
 * Single source of truth for the 6-chapter continuous scroll storytelling
 * experience for Shakti Corporation — Axiaa Avenue (Vesu, Surat).
 *
 * Verified runtime bounds of Blender-exported v6 AxiaaAvenue.glb
 * (uniformly scaled by 6.40 / 28.70 ≈ 0.2230 so building height = 6.40m):
 *   Main Wing + Tower X: [-16.17 .. +16.17] (Signature Tower X: [+11.57 .. +16.17])
 *   Height Y:            [  0.00 ..  +6.40]
 *   Depth Z:             [ -5.22 ..  +0.31] (front facade faces +Z)
 *   Promenade Z:         [ -0.13 ..  +1.56]
 *   Boulevard Road Z:    [ +1.56 ..  +7.58]
 *
 * Every camera waypoint maintains generous clearance outside the building
 * footprint so the camera never clips through any geometry.
 */

export const STORY_CHAPTERS = [
  {
    id: 'hero',
    navLabel: 'Home',
    index: '00',
    scrollTarget: 0.0,
    visibleRange: [0.0, 0.135],
    peakRange: [0.0, 0.07],
    camPos: [23.2, 2.0, 13.4],
    camTarget: [2.4, 2.95, 0.0],
    fov: 40,
  },
  {
    id: 'overview',
    navLabel: 'Overview',
    index: '01',
    scrollTarget: 0.22,
    visibleRange: [0.145, 0.305],
    peakRange: [0.185, 0.255],
    camPos: [18.6, 3.85, 20.4],
    camTarget: [1.8, 2.95, 0.0],
    fov: 41,
  },
  {
    id: 'architecture',
    navLabel: 'Architecture',
    index: '02',
    scrollTarget: 0.42,
    visibleRange: [0.32, 0.51],
    peakRange: [0.37, 0.46],
    camPos: [20.2, 3.55, 8.2],
    camTarget: [13.6, 3.85, 0.25],
    fov: 38,
  },
  {
    id: 'spaces',
    navLabel: 'Spaces',
    index: '03',
    scrollTarget: 0.62,
    visibleRange: [0.525, 0.705],
    peakRange: [0.575, 0.66],
    camPos: [-3.2, 1.25, 6.3],
    camTarget: [6.4, 1.4, 0.0],
    fov: 42,
  },
  {
    id: 'location',
    navLabel: 'Location',
    index: '04',
    scrollTarget: 0.79,
    visibleRange: [0.72, 0.875],
    peakRange: [0.76, 0.835],
    camPos: [-21.0, 5.8, 14.4],
    camTarget: [2.8, 2.4, -0.5],
    fov: 42,
  },
  {
    id: 'contact',
    navLabel: 'Contact',
    index: '05',
    scrollTarget: 0.96,
    visibleRange: [0.89, 1.0],
    peakRange: [0.935, 1.0],
    camPos: [10.4, 3.9, 22.8],
    camTarget: [0.8, 2.7, 0.0],
    fov: 40,
  },
];

// Silky cinematic spline arcs wrapping Axiaa Avenue without dead stops or clipping.
export const CAMERA_WAYPOINTS = [
  { t: 0.00, pos: [23.2, 2.0, 13.4],  target: [2.4, 2.95, 0.0], fov: 40 },
  { t: 0.11, pos: [20.6, 2.9, 16.6],  target: [2.0, 2.95, 0.0], fov: 40 },
  { t: 0.22, pos: [18.6, 3.85, 20.4], target: [1.8, 2.95, 0.0], fov: 41 },
  { t: 0.33, pos: [20.4, 3.65, 12.6], target: [9.6, 3.45, 0.2], fov: 39 },
  { t: 0.42, pos: [20.2, 3.55, 8.2],  target: [13.6, 3.85, 0.25], fov: 38 },
  { t: 0.51, pos: [7.8, 2.2, 7.8],    target: [8.0, 2.0, 0.0], fov: 40 },
  { t: 0.62, pos: [-3.2, 1.3, 6.6],   target: [6.4, 1.4, 0.0], fov: 42 },
  { t: 0.71, pos: [-13.8, 3.6, 10.8], target: [2.6, 2.1, -0.2], fov: 42 },
  { t: 0.79, pos: [-21.0, 5.8, 14.4], target: [2.8, 2.4, -0.5], fov: 42 },
  { t: 0.89, pos: [-4.2, 4.9, 20.6],  target: [1.6, 2.6, 0.0], fov: 41 },
  { t: 1.00, pos: [10.4, 3.9, 22.8],  target: [0.8, 2.7, 0.0], fov: 40 },
];

export const FREE_VIEW_PRESET = {
  pos: [18.8, 3.2, 15.2],
  target: [2.2, 2.6, 0.0],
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
