/**
 * Lightweight GPU capability detector for adaptive 3D quality scaling
 * and graceful fallback on weak / software-rendered / low-memory devices.
 */

export function detectGpuProfile() {
  if (typeof window === 'undefined') {
    return { tier: 'high', webgl: true, renderer: 'ssr', isSoftware: false };
  }

  let gl = null;
  try {
    const canvas = document.createElement('canvas');
    gl =
      canvas.getContext('webgl2', { powerPreference: 'high-performance' }) ||
      canvas.getContext('webgl') ||
      canvas.getContext('experimental-webgl');
  } catch {
    gl = null;
  }

  if (!gl) {
    return { tier: 'low', webgl: false, renderer: 'none', isSoftware: true };
  }

  let renderer = 'unknown';
  try {
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) || 'unknown');
    } else {
      renderer = String(gl.getParameter(gl.RENDERER) || 'unknown');
    }
  } catch {
    renderer = 'restricted';
  }

  const maxTex = (() => {
    try {
      return Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096);
    } catch {
      return 2048;
    }
  })();

  const cores = navigator.hardwareConcurrency || 4;
  const mem = navigator.deviceMemory || 8;
  const lower = renderer.toLowerCase();

  // Detect CPU/software WebGL renderers or legacy low-end mobile/integrated GPUs
  const isSoftware =
    lower.includes('swiftshader') ||
    lower.includes('llvmpipe') ||
    lower.includes('softpipe') ||
    lower.includes('microsoft basic render');

  const isLegacyWeak =
    lower.includes('mali-4') ||
    lower.includes('mali-t') ||
    lower.includes('adreno 3') ||
    lower.includes('adreno 4') ||
    lower.includes('powervr') ||
    lower.includes('intel(r) gma') ||
    lower.includes('hd graphics 3000') ||
    lower.includes('hd graphics 4000');

  if (isSoftware || isLegacyWeak || maxTex < 2048 || mem <= 2) {
    return { tier: 'low', webgl: true, renderer, isSoftware };
  }

  const isIntegrated =
    lower.includes('intel') ||
    lower.includes('uhd') ||
    lower.includes('iris') ||
    lower.includes('adreno 5') ||
    lower.includes('adreno 6') ||
    lower.includes('mali-g');

  const isMobileScreen = window.matchMedia?.('(max-width: 767px)').matches;

  if (isIntegrated || isMobileScreen || cores <= 4 || mem <= 4) {
    return { tier: 'medium', webgl: true, renderer, isSoftware: false };
  }

  return { tier: 'high', webgl: true, renderer, isSoftware: false };
}

/**
 * Returns WebGL quality presets tuned for smooth frame pacing on each GPU tier.
 */
export function getQualitySettings(tier, isMobile) {
  if (tier === 'low') {
    return {
      dpr: [1, 1],
      shadows: false,
      shadowMapSize: 512,
      shadowRadius: 1,
      enableMotes: false,
      enableHedgeBoost: false,
      enableClearcoat: false,
      envIntensity: 0.9,
      anisotropy: 2,
    };
  }
  if (tier === 'medium' || isMobile) {
    return {
      dpr: isMobile ? [1, 1.35] : [1, 1.5],
      shadows: true,
      shadowMapSize: isMobile ? 1024 : 2048,
      shadowRadius: 2.5,
      enableMotes: !isMobile,
      enableHedgeBoost: true,
      enableClearcoat: true,
      envIntensity: 1.15,
      anisotropy: isMobile ? 4 : 8,
    };
  }
  return {
    dpr: [1, 2],
    shadows: true,
    shadowMapSize: 2048,
    shadowRadius: 3.5,
    enableMotes: true,
    enableHedgeBoost: true,
    enableClearcoat: true,
    envIntensity: 1.25,
    anisotropy: 8,
  };
}
