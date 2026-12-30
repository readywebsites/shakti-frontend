import React, { useMemo } from 'react';
import * as THREE from 'three';
import { Text } from '@react-three/drei';

/**
 * Generates a procedural terracotta / brick-jaali texture + bump map
 * so the signature Axiaa Avenue facade has realistic architectural relief.
 */
function useTerracottaTextures() {
  return useMemo(() => {
    const size = 512;
    const colorCanvas = document.createElement('canvas');
    colorCanvas.width = size;
    colorCanvas.height = size;
    const ctx = colorCanvas.getContext('2d');

    const bumpCanvas = document.createElement('canvas');
    bumpCanvas.width = size;
    bumpCanvas.height = size;
    const bCtx = bumpCanvas.getContext('2d');

    // Base terracotta tone
    ctx.fillStyle = '#9b4b33';
    ctx.fillRect(0, 0, size, size);

    bCtx.fillStyle = '#808080';
    bCtx.fillRect(0, 0, size, size);

    const rows = 32;
    const cols = 16;
    const cellW = size / cols;
    const cellH = size / rows;

    for (let r = 0; r < rows; r++) {
      const offset = (r % 2) * (cellW * 0.5);
      for (let c = -1; c <= cols; c++) {
        const x = c * cellW + offset;
        const y = r * cellH;
        const shade = (Math.sin(r * 12.9898 + c * 78.233) * 0.5 + 0.5) * 18 - 9;

        const rCol = Math.min(255, Math.max(0, 155 + shade));
        const gCol = Math.min(255, Math.max(0, 75 + shade * 0.5));
        const bCol = Math.min(255, Math.max(0, 51 + shade * 0.4));

        ctx.fillStyle = `rgb(${rCol | 0}, ${gCol | 0}, ${bCol | 0})`;
        ctx.fillRect(x + 1.5, y + 1.5, cellW - 3, cellH - 3);

        // Mortar / jaali recess
        ctx.strokeStyle = '#6c3120';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + 0.75, y + 0.75, cellW - 1.5, cellH - 1.5);

        bCtx.fillStyle = '#d8d8d8';
        bCtx.fillRect(x + 2, y + 2, cellW - 4, cellH - 4);
        bCtx.fillStyle = '#303030';
        bCtx.fillRect(x, y, cellW, 2);
        bCtx.fillRect(x, y, 2, cellH);
      }
    }

    const colorTex = new THREE.CanvasTexture(colorCanvas);
    colorTex.wrapS = THREE.RepeatWrapping;
    colorTex.wrapT = THREE.RepeatWrapping;
    colorTex.repeat.set(4, 3);
    colorTex.colorSpace = THREE.SRGBColorSpace;

    const bumpTex = new THREE.CanvasTexture(bumpCanvas);
    bumpTex.wrapS = THREE.RepeatWrapping;
    bumpTex.wrapT = THREE.RepeatWrapping;
    bumpTex.repeat.set(4, 3);

    return { colorTex, bumpTex };
  }, []);
}

/**
 * 3D Reconstruction of Axiaa Avenue (Vesu, Surat) based on Shakti Corporation PDF (Page 34).
 * Includes full 4-sided architectural detailing: recessed curtain-wall bays, dark bronze mullions,
 * ground-floor illuminated retail showrooms, signature terracotta jaali tower, and 3D gold signage.
 */
const AxiaaAvenue3D = ({ position = [0, 0, -3.2] }) => {
  const bays = 12;
  const bayWidth = 1.15;
  const mainWidth = bays * bayWidth; // 13.8
  const depth = 4.4;

  const { colorTex, bumpTex } = useTerracottaTextures();

  return (
    <group position={position}>
      {/* Ground Plinth / Sidewalk Podium */}
      <mesh position={[0.4, 0.06, 0.25]} receiveShadow>
        <boxGeometry args={[mainWidth + 4.4, 0.12, depth + 1.4]} />
        <meshStandardMaterial color="#2a2927" roughness={0.85} />
      </mesh>

      {/* ==================== LEFT & CENTER COMMERCIAL WING ==================== */}
      <group position={[-1.2, 0, 0]}>
        {/* Recessed Structural Core */}
        <mesh position={[0, 2.75, 0]} castShadow receiveShadow>
          <boxGeometry args={[mainWidth - 0.3, 5.5, depth - 0.35]} />
          <meshStandardMaterial color="#18191d" roughness={0.65} />
        </mesh>

        {/* Ground Floor Illuminated Retail Storefronts (Front & Rear) */}
        <mesh position={[0, 0.72, depth / 2 - 0.1]}>
          <boxGeometry args={[mainWidth - 0.35, 1.32, 0.12]} />
          <meshPhysicalMaterial
            color="#261f18"
            emissive="#ffcf87"
            emissiveIntensity={0.55}
            roughness={0.08}
            metalness={0.2}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 0.72, -depth / 2 + 0.1]}>
          <boxGeometry args={[mainWidth - 0.35, 1.32, 0.12]} />
          <meshPhysicalMaterial
            color="#1c1915"
            emissive="#ffcf87"
            emissiveIntensity={0.28}
            roughness={0.12}
            clearcoat={0.8}
          />
        </mesh>

        {/* Ground Floor Cantilevered Entrance Canopy */}
        <mesh position={[0, 1.42, depth / 2 + 0.32]} castShadow receiveShadow>
          <boxGeometry args={[mainWidth + 0.1, 0.12, 0.75]} />
          <meshStandardMaterial color="#222327" roughness={0.4} metalness={0.55} />
        </mesh>

        {/* 4 Upper Commercial Floors Curtain-Wall Glass (Front & Rear) */}
        <mesh position={[0, 3.15, depth / 2 - 0.08]}>
          <boxGeometry args={[mainWidth - 0.3, 3.45, 0.08]} />
          <meshPhysicalMaterial
            color="#16212b"
            emissive="#c9a96e"
            emissiveIntensity={0.22}
            roughness={0.05}
            metalness={0.3}
            reflectivity={1}
            clearcoat={1}
          />
        </mesh>
        <mesh position={[0, 3.15, -depth / 2 + 0.08]}>
          <boxGeometry args={[mainWidth - 0.3, 3.45, 0.08]} />
          <meshPhysicalMaterial
            color="#141d26"
            emissive="#c9a96e"
            emissiveIntensity={0.14}
            roughness={0.08}
            metalness={0.25}
            clearcoat={0.9}
          />
        </mesh>

        {/* Left Side Elevation Curtain-Wall Glass */}
        <mesh position={[-mainWidth / 2 + 0.08, 2.75, 0]}>
          <boxGeometry args={[0.08, 4.4, depth - 0.5]} />
          <meshPhysicalMaterial
            color="#16212b"
            emissive="#c9a96e"
            emissiveIntensity={0.16}
            roughness={0.06}
            clearcoat={1}
          />
        </mesh>

        {/* Rhythmic Vertical Mullions / Columns (Front & Rear) */}
        {Array.from({ length: bays + 1 }).map((_, i) => {
          const x = -mainWidth / 2 + i * bayWidth;
          return (
            <group key={i}>
              <mesh position={[x, 2.48, depth / 2 + 0.04]} castShadow>
                <boxGeometry args={[0.15, 4.96, 0.24]} />
                <meshStandardMaterial color="#2a2927" roughness={0.42} metalness={0.4} />
              </mesh>
              <mesh position={[x, 2.48, -depth / 2 - 0.04]} castShadow>
                <boxGeometry args={[0.15, 4.96, 0.22]} />
                <meshStandardMaterial color="#2a2927" roughness={0.42} metalness={0.4} />
              </mesh>
            </group>
          );
        })}

        {/* Horizontal Floor Spandrel Beams (Front & Rear) */}
        {[1.42, 2.28, 3.14, 4.0, 4.88].map((y, idx) => (
          <group key={idx}>
            <mesh position={[0, y, depth / 2 + 0.04]} castShadow>
              <boxGeometry args={[mainWidth + 0.12, 0.14, 0.22]} />
              <meshStandardMaterial color="#2e2d2b" roughness={0.48} metalness={0.32} />
            </mesh>
            <mesh position={[0, y, -depth / 2 - 0.04]} castShadow>
              <boxGeometry args={[mainWidth + 0.12, 0.14, 0.2]} />
              <meshStandardMaterial color="#2e2d2b" roughness={0.48} metalness={0.32} />
            </mesh>
          </group>
        ))}

        {/* Signature Terracotta Upper Parapet Band */}
        <mesh position={[0, 5.42, 0]} castShadow receiveShadow>
          <boxGeometry args={[mainWidth + 0.16, 1.0, depth + 0.1]} />
          <meshStandardMaterial
            map={colorTex}
            bumpMap={bumpTex}
            bumpScale={0.04}
            roughness={0.78}
            metalness={0.06}
          />
        </mesh>

        {/* Dark Roof Coping Trim */}
        <mesh position={[0, 5.96, 0]} castShadow>
          <boxGeometry args={[mainWidth + 0.24, 0.1, depth + 0.18]} />
          <meshStandardMaterial color="#1f2024" roughness={0.4} metalness={0.5} />
        </mesh>
      </group>

      {/* ==================== RIGHT-HAND SIGNATURE TERRACOTTA TOWER ==================== */}
      <group position={[mainWidth / 2 - 1.2 + 1.75, 0, 0.12]}>
        {/* Ground Floor Double-Height Showroom */}
        <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.4, 1.7, depth + 0.25]} />
          <meshPhysicalMaterial
            color="#1b2229"
            emissive="#ffcf87"
            emissiveIntensity={0.42}
            roughness={0.08}
            clearcoat={1}
          />
        </mesh>

        {/* Showroom Structural Mullions */}
        {[-1.65, -0.55, 0.55, 1.65].map((x, idx) => (
          <mesh key={idx} position={[x, 0.85, (depth + 0.28) / 2]} castShadow>
            <boxGeometry args={[0.16, 1.7, 0.22]} />
            <meshStandardMaterial color="#232428" roughness={0.4} metalness={0.45} />
          </mesh>
        ))}

        {/* Showroom Fascia Band */}
        <mesh position={[0, 1.72, 0]} castShadow>
          <boxGeometry args={[3.5, 0.22, depth + 0.34]} />
          <meshStandardMaterial color="#232428" roughness={0.45} metalness={0.4} />
        </mesh>

        {/* Upper Terracotta Jaali Monolith */}
        <mesh position={[0, 4.0, 0]} castShadow receiveShadow>
          <boxGeometry args={[3.42, 4.45, depth + 0.28]} />
          <meshStandardMaterial
            map={colorTex}
            bumpMap={bumpTex}
            bumpScale={0.06}
            roughness={0.74}
            metalness={0.08}
          />
        </mesh>

        {/* Dark Coping Trim */}
        <mesh position={[0, 6.28, 0]} castShadow>
          <boxGeometry args={[3.56, 0.14, depth + 0.4]} />
          <meshStandardMaterial color="#1f2024" roughness={0.38} metalness={0.55} />
        </mesh>

        {/* Illuminated 3D Gold Signage: AXIAA AVENUE */}
        <group position={[0, 5.15, (depth + 0.3) / 2 + 0.04]}>
          <Text
            fontSize={0.46}
            letterSpacing={0.14}
            color="#f5d18c"
            anchorX="center"
            anchorY="middle"
          >
            AXIAA
            <meshStandardMaterial
              color="#f5d18c"
              emissive="#ffcf70"
              emissiveIntensity={1.5}
              metalness={0.7}
              roughness={0.2}
            />
          </Text>
          <Text
            position={[0, -0.38, 0]}
            fontSize={0.17}
            letterSpacing={0.28}
            color="#e2cb9f"
            anchorX="center"
            anchorY="middle"
          >
            AVENUE
            <meshStandardMaterial
              color="#e2cb9f"
              emissive="#e2cb9f"
              emissiveIntensity={0.9}
              metalness={0.6}
              roughness={0.25}
            />
          </Text>
          <Text
            position={[0, -0.62, 0]}
            fontSize={0.085}
            letterSpacing={0.12}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            WHERE BUSINESS FINDS ITS VALUE
          </Text>
        </group>
      </group>
    </group>
  );
};

export default AxiaaAvenue3D;
