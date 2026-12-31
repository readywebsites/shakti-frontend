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

  // Main wing + signature tower keep-out AABB (Axiaa bounds X:[-16.30..+16.24])
  const minX = -17.4;
  const maxX = 17.5;
  const maxY = 7.4;
  const minZ = -6.2;
  const maxZ = 1.45;

  if (pos.x > minX && pos.x < maxX && pos.y < maxY && pos.z > minZ && pos.z < maxZ) {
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

const PORTRAIT_HERO_POS = new THREE.Vector3(4.8, 5.2, 70.0);
const PORTRAIT_HERO_TGT = new THREE.Vector3(0.0, 3.8, 0.0);

/**
 * Scroll-driven cinematic Catmull-Rom camera rig connecting Axiaa Avenue
 * through the Project Exhibition Court and back to the final horizon vista.
 * Uses smooth velocity-adaptive crane damping, portrait/tablet responsive framing,
 * subtle ambient drift when resting, and strict non-clipping safety bounds.
 */
const CameraRig = ({
  progressRef,
  postStoryProgressRef,
  postStoryMode = false,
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

  const posCurve = useMemo(() => {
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
    const times = CAMERA_WAYPOINTS.map((wp) => wp.t);
    const fovs = CAMERA_WAYPOINTS.map((wp) => wp.fov);
    return { pCurve, tCurve, times, fovs };
  }, []);

  // Piecewise waypoint-time lookup -> guarantees every waypoint `t` hits its exact target!
  const sampleWaypointCurve = (t, outPos, outTgt) => {
    const { pCurve, tCurve, times, fovs } = posCurve;
    const n = times.length;
    if (t <= times[0]) {
      pCurve.getPoint(0, outPos);
      tCurve.getPoint(0, outTgt);
      return fovs[0];
    }
    if (t >= times[n - 1]) {
      pCurve.getPoint(1, outPos);
      tCurve.getPoint(1, outTgt);
      return fovs[n - 1];
    }
    for (let i = 0; i < n - 1; i++) {
      const t0 = times[i];
      const t1 = times[i + 1];
      if (t >= t0 && t <= t1) {
        const local = (t - t0) / Math.max(t1 - t0, 0.0001);
        const u = (i + local) / (n - 1);
        pCurve.getPoint(u, outPos);
        tCurve.getPoint(u, outTgt);
        const eased = local * local * (3 - 2 * local);
        return THREE.MathUtils.lerp(fovs[i], fovs[i + 1], eased);
      }
    }
    return fovs[0];
  };

  // Desktop subtle pointer parallax for living spatial depth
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
    const initPos = new THREE.Vector3();
    const initTgt = new THREE.Vector3();
    sampleWaypointCurve(0, initPos, initTgt);

    if (aspect < 0.78) {
      initPos.copy(PORTRAIT_HERO_POS);
      initTgt.copy(PORTRAIT_HERO_TGT);
      camera.fov = 68;
      camera.updateProjectionMatrix();
    } else if (aspect < 1.1) {
      const offset = initPos.clone().sub(initTgt).multiplyScalar(1.2);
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

    let targetFov = sampleWaypointCurve(t, scratchPos, scratchTgt);

    // Subtle continuous architectural drift after the initial Axiaa tour so
    // the About manifesto, Legacy overlays, and Final Closing Scene share the same living 3D world.
    if (postStoryMode) {
      const pp = THREE.MathUtils.clamp(postStoryProgressRef?.current || 0, 0, 1);
      const orbitAngle = Math.sin(pp * Math.PI * 1.15) * 0.42;
      const radius = 34.0 + Math.sin(pp * Math.PI) * 5.2;
      const height = 3.6 + Math.sin(pp * Math.PI) * 3.1;
      scratchPos.set(
        Math.sin(orbitAngle + 0.48) * radius,
        height,
        Math.cos(orbitAngle + 0.48) * radius
      );
      scratchTgt.set(
        Math.sin(pp * Math.PI) * -2.2,
        2.95,
        -0.4
      );
      targetFov = 41 + Math.sin(pp * Math.PI) * 2.5;
    }

    // Responsive portrait / tablet camera framing across all chapters
    const aspect = size.width / Math.max(size.height, 1);
    let portraitHeroBlend = 0;
    if (aspect < 0.78) {
      // Pull slightly back for portrait aspect so Axiaa facade AND exhibition monoliths never crop
      const isExhibition = t >= 0.48 && t <= 0.73;
      const pullFactor = isExhibition ? 1.52 : 1.38;
      scratchOff.copy(scratchPos).sub(scratchTgt).multiplyScalar(pullFactor);
      scratchPos.copy(scratchTgt).add(scratchOff);
      scratchPos.y = Math.max(scratchPos.y, isExhibition ? 2.8 : 3.4);
      scratchTgt.y -= isExhibition ? 0.35 : 0.4;

      if (t < 0.18) {
        const u = t / 0.18;
        portraitHeroBlend = 1 - u * u * (3 - 2 * u);
        scratchPos.lerp(PORTRAIT_HERO_POS, portraitHeroBlend);
        scratchTgt.lerp(PORTRAIT_HERO_TGT, portraitHeroBlend);
      }
    } else if (aspect < 1.1) {
      scratchOff.copy(scratchPos).sub(scratchTgt).multiplyScalar(1.2);
      scratchPos.copy(scratchTgt).add(scratchOff);
      scratchPos.y = Math.max(scratchPos.y, 2.5);
    }

    // Subtle pointer parallax (desktop only)
    if (!isMobile && !reducedMotion) {
      scratchPos.x += pointer.current.x * 0.38;
      scratchPos.y -= pointer.current.y * 0.2;
    }

    // Whisper-soft cinema crane drift while alive
    if (allowDrift && !reducedMotion) {
      const et = clock.getElapsedTime();
      scratchPos.x += Math.sin(et * 0.28) * 0.095;
      scratchPos.y += Math.cos(et * 0.22) * 0.045;
      scratchTgt.y += Math.sin(et * 0.19) * 0.02;
    }

    clampOutsideBuilding(scratchPos, aspect < 0.78 ? 1.35 : 1.05);

    if (aspect < 0.78) {
      targetFov = THREE.MathUtils.lerp(targetFov + 14, 68, portraitHeroBlend);
    } else if (aspect < 1.1) {
      targetFov += 6;
    }

    // Weighted cinema dolly damping: silkier at rest, responsive across wide arcs
    const dist = currentPos.current.distanceTo(scratchPos);
    const speed = THREE.MathUtils.clamp(3.2 + dist * 0.11, 3.2, 5.6);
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
      maxDistance={46}
      maxPolarAngle={Math.PI / 2 - 0.05}
      minPolarAngle={0.18}
      target={FREE_VIEW_PRESET.target}
    />
  );
};

export default CameraRig;
