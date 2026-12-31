import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import * as THREE from 'three';
import { EXHIBITION_PROJECTS } from '../../data/storyChapters';

const FRAME_W = 7.2;
const FRAME_H = 4.05; // exact 16:9 ratio matching verified PDF photography
const FRAME_CENTER_Y = 2.42;

/**
 * Museum-grade outdoor architectural exhibition monoliths displaying Shakti Corporation's
 * verified real project photography (The Capital, Shakti Lake City, Shakti House)
 * directly inside the continuous golden-hour 3D environment — ZERO fake procedural buildings.
 */
const ProjectExhibition3D = ({ progressRef, reducedMotion = false }) => {
  const textures = useLoader(
    THREE.TextureLoader,
    EXHIBITION_PROJECTS.map((p) => p.image)
  );

  const glowTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
    g.addColorStop(0, 'rgba(255, 206, 128, 0.48)');
    g.addColorStop(0.45, 'rgba(226, 186, 112, 0.16)');
    g.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => {
    textures.forEach((tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.needsUpdate = true;
    });
  }, [textures]);

  useEffect(() => {
    return () => glowTex.dispose();
  }, [glowTex]);

  const groupRefs = useRef([]);
  const ledRefs = useRef([]);
  const photoMatRefs = useRef([]);
  const glowMatRefs = useRef([]);

  useFrame(({ clock }) => {
    const p = progressRef?.current ?? 0;
    const t = clock.getElapsedTime();

    EXHIBITION_PROJECTS.forEach((proj, i) => {
      const grp = groupRefs.current[i];
      const led = ledRefs.current[i];
      const photoMat = photoMatRefs.current[i];
      const glowMat = glowMatRefs.current[i];
      const mid = (proj.peakRange[0] + proj.peakRange[1]) * 0.5;
      const dist = Math.abs(p - mid);
      const focus = THREE.MathUtils.clamp(1 - dist / 0.095, 0, 1);
      const smooth = focus * focus * (3 - 2 * focus);

      if (grp) {
        const hoverY = reducedMotion ? 0 : Math.sin(t * 0.5 + i * 1.4) * 0.022 * smooth;
        grp.position.y = hoverY;
      }
      if (led) {
        led.emissiveIntensity = 0.52 + smooth * 1.35;
      }
      if (photoMat) {
        // Active monolith glows crisp & rich; neighboring panels settle softly into twilight
        photoMat.emissiveIntensity = 0.18 + smooth * 0.24;
      }
      if (glowMat) {
        glowMat.opacity = 0.38 + smooth * 0.52;
      }
    });
  });

  return (
    <group name="Shakti_Project_Exhibition_Court">
      {/* Cohesive dark-basalt gallery promenade uniting the three exhibition monoliths */}
      <group name="Exhibition_Walkway" position={[-40.5, 0, 16.4]}>
        <mesh position={[0, 0.012, 0]} receiveShadow>
          <boxGeometry args={[30.5, 0.03, 4.6]} />
          <meshStandardMaterial color="#181512" roughness={0.86} metalness={0.1} envMapIntensity={0.45} />
        </mesh>
        {/* Subtle recessed champagne-gold linear floor guide strip */}
        <mesh position={[0, 0.03, 2.05]}>
          <boxGeometry args={[28.4, 0.01, 0.05]} />
          <meshStandardMaterial
            color="#f5d48e"
            emissive="#e2b45e"
            emissiveIntensity={0.75}
            toneMapped={false}
          />
        </mesh>
        <mesh position={[0, 0.03, -2.05]}>
          <boxGeometry args={[28.4, 0.01, 0.05]} />
          <meshStandardMaterial
            color="#f5d48e"
            emissive="#e2b45e"
            emissiveIntensity={0.45}
            toneMapped={false}
          />
        </mesh>
      </group>

      {EXHIBITION_PROJECTS.map((proj, idx) => (
        <group
          key={proj.id}
          position={proj.position}
          rotation={[0, proj.rotationY, 0]}
        >
          {/* Low stepped dark-basalt architectural plinth anchored into meadow */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[FRAME_W + 1.3, 0.28, 1.45]} />
            <meshStandardMaterial
              color="#1b1815"
              roughness={0.82}
              metalness={0.12}
              envMapIntensity={0.5}
            />
          </mesh>
          <mesh position={[0, 0.31, 0]} castShadow receiveShadow>
            <boxGeometry args={[FRAME_W + 0.65, 0.08, 0.88]} />
            <meshStandardMaterial
              color="#26221e"
              roughness={0.62}
              metalness={0.28}
              envMapIntensity={0.75}
            />
          </mesh>

          {/* Flanking minimalist architectural uplight bollards */}
          {[-FRAME_W * 0.54, FRAME_W * 0.54].map((bx, bi) => (
            <group key={bi} position={[bx, 0, 0.88]}>
              <mesh position={[0, 0.26, 0]} castShadow>
                <boxGeometry args={[0.07, 0.52, 0.07]} />
                <meshStandardMaterial color="#231f1b" roughness={0.38} metalness={0.74} />
              </mesh>
              <mesh position={[0, 0.49, 0]}>
                <boxGeometry args={[0.076, 0.045, 0.076]} />
                <meshStandardMaterial
                  color="#ffe4b0"
                  emissive="#ffca6d"
                  emissiveIntensity={2.0}
                  toneMapped={false}
                />
              </mesh>
            </group>
          ))}

          {/* Soft golden uplight pool spilled onto walkway around plinth */}
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.032, 0.72]}>
            <planeGeometry args={[FRAME_W + 3.2, 4.2]} />
            <meshBasicMaterial
              ref={(el) => (glowMatRefs.current[idx] = el)}
              map={glowTex}
              transparent
              opacity={0.72}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>

          {/* Floating / cantilevered architectural monolith frame */}
          <group ref={(el) => (groupRefs.current[idx] = el)}>
            {/* Twin slender brushed-bronze vertical support fins positioned cleanly behind display */}
            <mesh position={[-FRAME_W * 0.36, 0.42, -0.22]} castShadow>
              <boxGeometry args={[0.16, 0.28, 0.24]} />
              <meshStandardMaterial color="#1f1b17" roughness={0.35} metalness={0.72} />
            </mesh>
            <mesh position={[FRAME_W * 0.36, 0.42, -0.22]} castShadow>
              <boxGeometry args={[0.16, 0.28, 0.24]} />
              <meshStandardMaterial color="#1f1b17" roughness={0.35} metalness={0.72} />
            </mesh>

            {/* Primary structural dark-bronze cabinet backing */}
            <mesh position={[0, FRAME_CENTER_Y, -0.14]} castShadow receiveShadow>
              <boxGeometry args={[FRAME_W + 0.34, FRAME_H + 0.34, 0.24]} />
              <meshStandardMaterial
                color="#1c1814"
                roughness={0.38}
                metalness={0.68}
                envMapIntensity={1.15}
              />
            </mesh>

            {/* Fine recessed champagne-gold LED perimeter reveal */}
            <mesh position={[0, FRAME_CENTER_Y, -0.015]}>
              <boxGeometry args={[FRAME_W + 0.14, FRAME_H + 0.14, 0.025]} />
              <meshStandardMaterial
                ref={(el) => (ledRefs.current[idx] = el)}
                color="#f5d48e"
                emissive="#e6b662"
                emissiveIntensity={0.85}
                roughness={0.25}
                metalness={0.5}
                toneMapped={false}
              />
            </mesh>

            {/* Dark thin inner mat bezel */}
            <mesh position={[0, FRAME_CENTER_Y, -0.005]}>
              <boxGeometry args={[FRAME_W + 0.04, FRAME_H + 0.04, 0.02]} />
              <meshStandardMaterial color="#120f0d" roughness={0.55} metalness={0.2} />
            </mesh>

            {/* Actual verified high-resolution project photography (un-cropped 16:9) */}
            <mesh position={[0, FRAME_CENTER_Y, 0.01]}>
              <planeGeometry args={[FRAME_W, FRAME_H]} />
              <meshStandardMaterial
                ref={(el) => (photoMatRefs.current[idx] = el)}
                map={textures[idx]}
                roughness={0.42}
                metalness={0.04}
                envMapIntensity={0.38}
                emissive="#1e1812"
                emissiveMap={textures[idx]}
                emissiveIntensity={0.28}
              />
            </mesh>

            {/* Subtle architectural rear trim panel for clean 360° silhouette */}
            <mesh position={[0, FRAME_CENTER_Y, -0.27]}>
              <planeGeometry args={[FRAME_W - 0.5, FRAME_H - 0.5]} />
              <meshStandardMaterial color="#27201a" roughness={0.6} metalness={0.45} />
            </mesh>
          </group>
        </group>
      ))}
    </group>
  );
};

export default ProjectExhibition3D;
