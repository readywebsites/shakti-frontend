import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_WAYPOINTS, FREE_VIEW_PRESET } from '../../data/storyChapters';

/**
 * Strict signed-clearance building safety envelope so the camera NEVER clips
 * inside Axiaa Avenue, the signature tower, compound wall, or below ground level.
 */
function clampOutsideBuilding(pos, minGroundY = 1.05) {
  pos.y = Math.max(pos.y, minGroundY);

  // Main wing + signature tower keep-out AABB (padded for v6 bounds X:[-16.17..+16.17])
  const minX = -17.3;
  const maxX = 17.4;
  const maxY = 7.3;
  const minZ = -6.2;
  const maxZ = 1.35;

  if (pos.x > minX && pos.x < maxX && pos.y < maxY && pos.z > minZ && pos.z < maxZ) {
    // Push smoothly outward along whichever face is closest
    const dFront = maxZ - pos.z;
    const dRight = maxX - pos.x;
    const dLeft = pos.x - minX;
    const dTop = maxY - pos.y;
    const m = Math.min(dFront, dRight, dLeft, dTop);
    if (m === dFront) pos.z = maxZ + 0.15;
    else if (m === dRight) pos.x = maxX + 0.15;
    else if (m === dLeft) pos.x = minX - 0.15;
    else pos.y = maxY + 0.15;
  }

  // Right-side architectural compound wall keep-out
  if (pos.x >= 16.0 && pos.x <= 21.3 && pos.y < 1.85 && pos.z > -0.15 && pos.z < 1.55) {
    pos.z = 1.65;
  }
}

const PORTRAIT_HERO_POS = new THREE.Vector3(12.8, 5.2, 54.0);
const PORTRAIT_HERO_TGT = new THREE.Vector3(0.4, 2.0, 0.0);

/**
 * Scroll-driven cinematic Catmull-Rom camera rig.
 * Features smooth velocity-adaptive crane damping, dedicated portrait/mobile
 * framing, subtle ambient drift when resting, and strict non-clipping safety bounds.
 */
const CameraRig = ({
  progressRef,
  freeMode = false,
  isMobile = false,
  reducedMotion = false,
  allowDrift = true,
}) => {
  const { camera, size } = useThree();
  const controlsRef = useRef();
  const currentPos = useRef(new THREE.Vector3(...CAMERA_WAYPOINTS[0].pos));
  const currentTarget = useRef(new THREE.Vector3(...CAMERA_WAYPOINTS[0].target));
  const pointer = useRef({ x: 0, y: 0 });
  const prevFreeMode = useRef(freeMode);

  const { posCurve, targetCurve, fovTrack } = useMemo(() => {
    const pCurve = new THREE.CatmullRomCurve3(
      CAMERA_WAYPOINTS.map((wp) => new THREE.Vector3(...wp.pos)),
      false,
      'centripetal',
      0.5
    );
    const tCurve = new THREE.CatmullRomCurve3(
      CAMERA_WAYPOINTS.map((wp) => new THREE.Vector3(...wp.target)),
      false,
      'centripetal',
      0.5
    );
    const fovs = CAMERA_WAYPOINTS.map((wp) => ({ t: wp.t, fov: wp.fov }));
    return { posCurve: pCurve, targetCurve: tCurve, fovTrack: fovs };
  }, []);

  // Desktop subtle pointer parallax for living spatial feel
  useEffect(() => {
    if (isMobile || reducedMotion) return;
    const onMove = (e) => {
      pointer.current.x = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      pointer.current.y = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [isMobile, reducedMotion]);

  // Smooth handoff entering/exiting Explore 360 mode
  useEffect(() => {
    if (freeMode && !prevFreeMode.current && controlsRef.current) {
      controlsRef.current.target.copy(currentTarget.current);
      controlsRef.current.update();
    } else if (!freeMode && prevFreeMode.current) {
      currentPos.current.copy(camera.position);
    }
    prevFreeMode.current = freeMode;
  }, [freeMode, camera]);

  // Set initial hero framing immediately on mount
  useEffect(() => {
    if (freeMode) return;
    const aspect = size.width / Math.max(size.height, 1);
    const initPos = posCurve.getPointAt(0);
    const initTgt = targetCurve.getPointAt(0);

    if (aspect < 0.78) {
      // Portrait phone hero framing: full facade including right-side terracotta tower visible
      initPos.copy(PORTRAIT_HERO_POS);
      initTgt.copy(PORTRAIT_HERO_TGT);
      camera.fov = 69;
      camera.updateProjectionMatrix();
    } else if (aspect < 1.08) {
      const offset = initPos.clone().sub(initTgt).multiplyScalar(1.18);
      initPos.copy(initTgt).add(offset);
    }

    clampOutsideBuilding(initPos, aspect < 0.78 ? 1.35 : 1.05);
    currentPos.current.copy(initPos);
    currentTarget.current.copy(initTgt);
    camera.position.copy(initPos);
    camera.lookAt(initTgt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scratchPos = useMemo(() => new THREE.Vector3(), []);
  const scratchTgt = useMemo(() => new THREE.Vector3(), []);
  const scratchOff = useMemo(() => new THREE.Vector3(), []);

  useFrame(({ clock }, rawDelta) => {
    if (freeMode) return;

    const delta = Math.min(rawDelta, 0.08);
    const t = THREE.MathUtils.clamp(progressRef.current || 0, 0, 1);

    // Sample spline position & look-at target
    posCurve.getPointAt(t, scratchPos);
    targetCurve.getPointAt(t, scratchTgt);

    // Dedicated responsive mobile / tablet camera framing
    const aspect = size.width / Math.max(size.height, 1);
    let portraitHeroBlend = 0;
    if (aspect < 0.78) {
      scratchOff.copy(scratchPos).sub(scratchTgt).multiplyScalar(1.42);
      scratchPos.copy(scratchTgt).add(scratchOff);
      scratchPos.y = Math.max(scratchPos.y, 3.2);
      scratchTgt.y -= 0.45;
      // Blend smoothly into wide hero composition so complete building + right tower fit at 390x844
      if (t < 0.24) {
        const u = t / 0.24;
        portraitHeroBlend = 1 - u * u * (3 - 2 * u);
        scratchPos.lerp(PORTRAIT_HERO_POS, portraitHeroBlend);
        scratchTgt.lerp(PORTRAIT_HERO_TGT, portraitHeroBlend);
      }
    } else if (aspect < 1.08) {
      scratchOff.copy(scratchPos).sub(scratchTgt).multiplyScalar(1.18);
      scratchPos.copy(scratchTgt).add(scratchOff);
      scratchPos.y = Math.max(scratchPos.y, 2.4);
    }

    // Subtle pointer parallax (desktop only)
    if (!isMobile && !reducedMotion) {
      scratchPos.x += pointer.current.x * 0.42;
      scratchPos.y -= pointer.current.y * 0.22;
    }

    // Whisper-soft cinema crane drift while alive
    if (allowDrift && !reducedMotion) {
      const et = clock.getElapsedTime();
      scratchPos.x += Math.sin(et * 0.34) * 0.09;
      scratchPos.y += Math.cos(et * 0.27) * 0.045;
    }

    // Guaranteed non-clipping building safety clamp
    clampOutsideBuilding(scratchPos, aspect < 0.78 ? 1.35 : 1.05);

    // Interpolate smooth lens FOV across chapters
    let targetFov = 40;
    for (let i = 0; i < fovTrack.length - 1; i++) {
      const a = fovTrack[i];
      const b = fovTrack[i + 1];
      if (t >= a.t && t <= b.t) {
        const u = (t - a.t) / Math.max(b.t - a.t, 0.0001);
        const eased = u * u * (3 - 2 * u);
        targetFov = THREE.MathUtils.lerp(a.fov, b.fov, eased);
        break;
      }
    }
    if (aspect < 0.78) {
      targetFov = THREE.MathUtils.lerp(targetFov + 12, 69, portraitHeroBlend);
    } else if (aspect < 1.08) {
      targetFov += 6;
    }

    // Velocity-adaptive cinematic crane damping (smooth start & glide settle)
    const dist = currentPos.current.distanceTo(scratchPos);
    const speed = THREE.MathUtils.clamp(3.8 + dist * 0.14, 3.8, 6.2);
    const damp = reducedMotion ? 1.0 : 1 - Math.exp(-speed * delta);

    currentPos.current.lerp(scratchPos, damp);
    currentTarget.current.lerp(scratchTgt, damp);
    clampOutsideBuilding(currentPos.current, aspect < 0.78 ? 1.35 : 1.05);

    camera.position.copy(currentPos.current);
    camera.lookAt(currentTarget.current);

    if (Math.abs(camera.fov - targetFov) > 0.02) {
      camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, damp);
      camera.updateProjectionMatrix();
    }
  });

  if (!freeMode) return null;

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enableDamping
      dampingFactor={0.055}
      enablePan={false}
      enableZoom
      minDistance={6.2}
      maxDistance={40}
      maxPolarAngle={Math.PI / 2 - 0.05}
      minPolarAngle={0.18}
      target={FREE_VIEW_PRESET.target}
    />
  );
};

export default CameraRig;
