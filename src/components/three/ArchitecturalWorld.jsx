import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader, useThree } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import ProjectExhibition3D from './ProjectExhibition3D';

const MODEL_PATH = '/models/AxiaaAvenue.glb';
const TEX_BASE = '/textures/axiaa';
const HDR_PATH = `${TEX_BASE}/golden_sunset.hdr`;
const SKY_BG_PATH = `${TEX_BASE}/golden_sunset_bg.jpg`;

useGLTF.preload(MODEL_PATH);

function prepTiling(tex, rx, ry, isColor, anisotropy) {
  const t = tex.clone();
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = anisotropy;
  t.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.needsUpdate = true;
  return t;
}

/**
 * Loads the approved Blender-exported AxiaaAvenue.glb natively (preserved untouched!)
 * and upgrades runtime PBR maps for:
 *   - Weathered charcoal asphalt, granite ashlar pavers, dusk olive meadow & bark
 *   - High-density veined botanical leaf clusters (sun / mid / deep)
 *   - Deep carved terracotta relief & vivid golden-hour solar glass reflections
 *   - Textured extended ground meadow apron seamlessly dissolving into horizon fog
 */
const AxiaaAvenueGLB = ({ quality, reducedMotion }) => {
  const { scene } = useGLTF(MODEL_PATH);
  const logoMatRef = useRef(null);

  const [
    asphAlb,
    asphNrm,
    asphRgh,
    paverAlb,
    paverNrm,
    paverRgh,
    meadowAlb,
    meadowNrm,
    barkAlb,
    barkNrm,
    leafSun,
    leafMid,
    leafDeep,
  ] = useLoader(THREE.TextureLoader, [
    `${TEX_BASE}/road_asphalt_v5_albedo.jpg`,
    `${TEX_BASE}/road_asphalt_v5_normal.jpg`,
    `${TEX_BASE}/road_asphalt_v5_rough.jpg`,
    `${TEX_BASE}/paver_v5_albedo.jpg`,
    `${TEX_BASE}/paver_v5_normal.jpg`,
    `${TEX_BASE}/paver_v5_rough.jpg`,
    `${TEX_BASE}/meadow_v5_albedo.jpg`,
    `${TEX_BASE}/meadow_v5_normal.jpg`,
    `${TEX_BASE}/bark_v5_albedo.jpg`,
    `${TEX_BASE}/bark_v5_normal.jpg`,
    `${TEX_BASE}/foliage_v5_sun.png`,
    `${TEX_BASE}/foliage_v5_mid.png`,
    `${TEX_BASE}/foliage_v5_deep.png`,
  ]);

  const { createdMaterials, createdTextures, leafTexSet, apronColorTex, apronNormalTex } = useMemo(() => {
    const mats = [];
    const texs = [];
    const seenMat = new Map();
    const aniso = quality.anisotropy || 8;

    const makeTex = (src, rx, ry, isColor) => {
      const t = prepTiling(src, rx, ry, isColor, aniso);
      texs.push(t);
      return t;
    };

    const asphC = makeTex(asphAlb, 2.2, 2.2, true);
    const asphN = makeTex(asphNrm, 2.2, 2.2, false);
    const asphR = makeTex(asphRgh, 2.2, 2.2, false);

    const paverC = makeTex(paverAlb, 1.5, 1.5, true);
    const paverN = makeTex(paverNrm, 1.5, 1.5, false);
    const paverR = makeTex(paverRgh, 1.5, 1.5, false);

    const meadowC = makeTex(meadowAlb, 2.5, 2.5, true);
    const meadowN = makeTex(meadowNrm, 2.5, 2.5, false);

    // Seamless high-scale meadow tiling for the extended ground plane
    const apronC = makeTex(meadowAlb, 28, 28, true);
    const apronN = makeTex(meadowNrm, 28, 28, false);

    const barkC = makeTex(barkAlb, 1.0, 2.0, true);
    const barkN = makeTex(barkNrm, 1.0, 2.0, false);

    const prepLeaf = (src) => {
      const t = src.clone();
      t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = aniso;
      t.needsUpdate = true;
      texs.push(t);
      return t;
    };
    const lSun = prepLeaf(leafSun);
    const lMid = prepLeaf(leafMid);
    const lDeep = prepLeaf(leafDeep);

    const boostTextures = (mat) => {
      ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap'].forEach((k) => {
        const t = mat[k];
        if (t) {
          t.anisotropy = aniso;
          t.needsUpdate = true;
        }
      });
    };

    const enhanceMaterial = (orig, meshName) => {
      if (!orig) return orig;
      const name = orig.name || '';
      const key = `${orig.uuid}::${name}::${quality.enableClearcoat ? 1 : 0}`;
      if (seenMat.has(key)) return seenMat.get(key);

      boostTextures(orig);

      // 1. Upgraded dense botanical alpha-cutout foliage
      if (
        name.startsWith('Leaf_') ||
        name === 'Palm_Frond_Mat' ||
        meshName.includes('Foliage_') ||
        meshName.includes('Palm_Fronds')
      ) {
        const mat = orig.clone();
        if (name === 'Leaf_Sunlit') mat.map = lSun;
        else if (name === 'Leaf_Mid') mat.map = lMid;
        else if (name === 'Leaf_Deep') mat.map = lDeep;
        mat.color = new THREE.Color('#ffffff');
        mat.alphaTest = 0.34;
        mat.transparent = false;
        mat.depthWrite = true;
        mat.side = THREE.DoubleSide;
        mat.roughness = 0.62;
        mat.metalness = 0.0;
        mat.emissive = new THREE.Color(name === 'Leaf_Sunlit' ? '#2c3012' : '#13180b');
        mat.emissiveIntensity = name === 'Leaf_Sunlit' ? 0.32 : 0.16;
        mat.envMapIntensity = 0.42;
        mat.needsUpdate = true;
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 2. Solar-control curtain-wall glass (vivid HDR sunset sky + deep parallax)
      if (name === 'Solar_Glass_Neutral' || name === 'Solar_Glass_CoolBlue') {
        const isCool = name.includes('CoolBlue');
        const mat = new THREE.MeshPhysicalMaterial({
          name: orig.name,
          color: new THREE.Color(isCool ? '#2f455f' : '#434c58'),
          metalness: quality.enableClearcoat ? 0.78 : 0.6,
          roughness: quality.enableClearcoat ? 0.022 : 0.08,
          reflectivity: 1.0,
          ior: 1.54,
          clearcoat: quality.enableClearcoat ? 1.0 : 0.0,
          clearcoatRoughness: 0.014,
          envMapIntensity: quality.enableClearcoat ? 3.05 : 1.75,
          transparent: true,
          opacity: isCool ? 0.74 : 0.70,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 3. Crystal-clear ground-floor storefront glass
      if (name === 'Storefront_Clear_Glass') {
        const mat = new THREE.MeshPhysicalMaterial({
          name: orig.name,
          color: new THREE.Color('#e2e8ee'),
          metalness: 0.25,
          roughness: 0.03,
          reflectivity: 1.0,
          ior: 1.52,
          clearcoat: quality.enableClearcoat ? 1.0 : 0.0,
          clearcoatRoughness: 0.02,
          envMapIntensity: quality.enableClearcoat ? 1.85 : 1.1,
          transparent: true,
          opacity: 0.17,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 4. Context building glass
      if (name === 'Context_Window' || name === 'Context_Window_Lit') {
        const mat = orig.clone();
        mat.roughness = 0.07;
        mat.metalness = 0.68;
        mat.envMapIntensity = 1.65;
        if (name === 'Context_Window_Lit') {
          mat.emissiveIntensity = 0.85;
        }
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 5. Sculpted vehicle automotive clearcoat paint & tinted glass
      if (name.endsWith('_Paint')) {
        const mat = new THREE.MeshPhysicalMaterial({
          name: orig.name,
          color: orig.color ? orig.color.clone() : new THREE.Color('#333333'),
          metalness: 0.74,
          roughness: 0.15,
          clearcoat: quality.enableClearcoat ? 1.0 : 0.0,
          clearcoatRoughness: 0.025,
          envMapIntensity: quality.enableClearcoat ? 1.9 : 1.1,
        });
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }
      if (name === 'Car_Tinted_Glass') {
        const mat = new THREE.MeshPhysicalMaterial({
          name: orig.name,
          color: new THREE.Color('#0c1017'),
          metalness: 0.68,
          roughness: 0.022,
          clearcoat: quality.enableClearcoat ? 1.0 : 0.0,
          clearcoatRoughness: 0.014,
          envMapIntensity: 2.2,
        });
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 6. Upgraded site PBR surfaces
      if (name.includes('Road_Asphalt')) {
        orig.map = asphC;
        orig.normalMap = asphN;
        orig.roughnessMap = asphR;
        orig.color = new THREE.Color('#b6b2ac');
        orig.roughness = 0.94;
        orig.metalness = 0.0;
        if (orig.normalScale) orig.normalScale.set(0.65, 0.65);
        orig.envMapIntensity = 0.42;
      } else if (name === 'Road_Marking_Faded') {
        orig.color = new THREE.Color('#c8c3ba');
        orig.roughness = 0.85;
        orig.metalness = 0.0;
        orig.envMapIntensity = 0.25;
      } else if (name.includes('Granite_Pavers')) {
        orig.map = paverC;
        orig.normalMap = paverN;
        orig.roughnessMap = paverR;
        orig.color = new THREE.Color('#d6cec4');
        orig.roughness = 0.92;
        orig.metalness = 0.0;
        if (orig.normalScale) orig.normalScale.set(0.95, 0.95);
        orig.envMapIntensity = 0.5;
      } else if (name.includes('Meadow_Grass')) {
        orig.map = meadowC;
        orig.normalMap = meadowN;
        orig.color = new THREE.Color('#c8caa4');
        orig.roughness = 0.96;
        orig.metalness = 0.0;
        if (orig.normalScale) orig.normalScale.set(0.45, 0.45);
        orig.envMapIntensity = 0.18;
      } else if (name === 'Tree_Bark') {
        orig.map = barkC;
        orig.normalMap = barkN;
        orig.color = new THREE.Color('#a48d78');
        orig.roughness = 0.94;
        if (orig.normalScale) orig.normalScale.set(1.2, 1.2);
        orig.envMapIntensity = 0.22;
      } else if (name.includes('Terracotta_Jali_Tower')) {
        if (orig.normalScale) orig.normalScale.set(2.4, 2.4);
        orig.envMapIntensity = 0.88;
        orig.roughness = 0.80;
      } else if (name.includes('Terracotta_Fluted_Parapet')) {
        if (orig.normalScale) orig.normalScale.set(1.9, 1.9);
        orig.envMapIntensity = 0.82;
      } else if (
        name === 'Charcoal_Bronze_Metal' ||
        name === 'Anodized_Mullion_Black' ||
        name === 'Aluminum_Glazing_Bead'
      ) {
        orig.envMapIntensity = 1.5;
      } else if (name === 'AXIAA_Gold_Brushed') {
        orig.color = new THREE.Color('#f0a81c');
        orig.emissive = new THREE.Color('#e89408');
        orig.emissiveIntensity = 0.45;
        orig.metalness = 0.72;
        orig.roughness = 0.24;
        logoMatRef.current = orig;
      } else if (name === 'AVENUE_Gold_Cream') {
        orig.emissiveIntensity = 0.58;
      } else if (name === 'AXIAA_Orange_Bar') {
        orig.emissiveIntensity = 0.78;
      } else if (name === 'Warm_LED_Cove') {
        orig.emissiveIntensity = 1.9;
        orig.toneMapped = false;
      } else if (name === 'Fin_LED_Strip') {
        orig.emissiveIntensity = 1.7;
        orig.toneMapped = false;
      } else if (name === 'Office_Ceiling_LED') {
        orig.emissiveIntensity = 2.05;
        orig.toneMapped = false;
      } else if (name === 'Showroom_Downlight') {
        orig.emissiveIntensity = 2.5;
        orig.toneMapped = false;
      }

      orig.needsUpdate = true;
      seenMat.set(key, orig);
      return orig;
    };

    scene.traverse((obj) => {
      if (!obj.isMesh) return;
      const mname = obj.name || '';
      const isGlassMesh =
        mname.includes('Glass') && !mname.includes('Context_') && !mname.includes('Car_');
      const isFlatGround =
        mname.includes('Ground_Horizon_Base') ||
        mname.includes('Boulevard_Asphalt') ||
        mname.includes('Foreground_Grass') ||
        mname.includes('Road_Markings');
      const isEmissiveStrip =
        mname.includes('_LED') || mname.includes('Downlight') || mname.includes('Cove');

      const isHiddenBlossom = mname === 'Blossoms_White' || mname === 'Blossoms_Yellow';
      if (isHiddenBlossom) {
        obj.visible = false;
        return;
      }
      obj.castShadow = quality.shadows && !isGlassMesh && !isFlatGround && !isEmissiveStrip;
      obj.receiveShadow = quality.shadows && !isGlassMesh && !isEmissiveStrip;

      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => enhanceMaterial(m, mname));
      } else {
        obj.material = enhanceMaterial(obj.material, mname);
      }
    });

    return {
      createdMaterials: mats,
      createdTextures: texs,
      leafTexSet: [lSun, lMid, lDeep],
      apronColorTex: apronC,
      apronNormalTex: apronN,
    };
  }, [
    scene,
    quality,
    asphAlb,
    asphNrm,
    asphRgh,
    paverAlb,
    paverNrm,
    paverRgh,
    meadowAlb,
    meadowNrm,
    barkAlb,
    barkNrm,
    leafSun,
    leafMid,
    leafDeep,
  ]);

  useEffect(() => {
    return () => {
      createdMaterials.forEach((m) => m.dispose());
      createdTextures.forEach((t) => t.dispose());
    };
  }, [createdMaterials, createdTextures]);

  useFrame(({ clock }) => {
    if (reducedMotion || !logoMatRef.current) return;
    const t = clock.getElapsedTime();
    logoMatRef.current.emissiveIntensity = 0.5 + Math.sin(t * 0.65) * 0.08;
  });

  return (
    <group>
      <primitive object={scene} />
      {quality.enableHedgeBoost && (
        <LushRoadsideHedges leafTexSet={leafTexSet} reducedMotion={reducedMotion} />
      )}
      {quality.enableBollards && <PromenadeBollards />}
      <ArchitecturalContactShadows />

      {/* Textured seamless meadow ground apron dissolving completely past horizon fog */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-18, -0.025, 10]} receiveShadow>
        <planeGeometry args={[640, 600]} />
        <meshStandardMaterial
          map={apronColorTex}
          normalMap={apronNormalTex}
          normalScale={[0.35, 0.35]}
          color="#b8bd94"
          roughness={0.94}
          metalness={0.0}
          envMapIntensity={0.28}
        />
      </mesh>
    </group>
  );
};

/**
 * Minimalist dark-bronze architectural promenade bollard lamps casting warm
 * golden pools along the boulevard curb (outside building footprint & road lane).
 */
const PromenadeBollards = () => {
  const glowTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
    g.addColorStop(0, 'rgba(255,214,136,0.52)');
    g.addColorStop(0.5, 'rgba(255,190,98,0.18)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => glowTex.dispose(), [glowTex]);

  const positions = useMemo(() => {
    const arr = [];
    for (let x = -18.5; x <= 20.5; x += 4.8) {
      arr.push([x, 0, 1.42]);
    }
    return arr;
  }, []);

  return (
    <group name="Promenade_Bollards">
      {positions.map(([x, y, z], i) => (
        <group key={i} position={[x, y, z]}>
          <mesh position={[0, 0.24, 0]} castShadow>
            <boxGeometry args={[0.06, 0.48, 0.06]} />
            <meshStandardMaterial color="#24201c" roughness={0.4} metalness={0.68} />
          </mesh>
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[0.065, 0.04, 0.065]} />
            <meshStandardMaterial
              color="#ffe5b4"
              emissive="#ffcb72"
              emissiveIntensity={2.2}
              toneMapped={false}
            />
          </mesh>
          <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.044, 0]}>
            <planeGeometry args={[1.15, 1.15]} />
            <meshBasicMaterial
              map={glowTex}
              transparent
              opacity={0.7}
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/**
 * Adds fuller layered botanical shrub clusters seamlessly filling gaps along the
 * opposite boulevard curb hedge and raised median island (preserving the GLB untouched!).
 */
const LushRoadsideHedges = ({ leafTexSet, reducedMotion }) => {
  const swayRef = useRef();

  const clusters = useMemo(() => {
    const arr = [];
    const rand = (n) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
      return s - Math.floor(s);
    };
    for (let i = 0; i < 64; i++) {
      const x = -15.5 + (i / 63) * 34.5 + (rand(i * 3 + 1) - 0.5) * 0.35;
      arr.push({
        pos: [x, 0.22 + rand(i * 5) * 0.12, 7.62 + (rand(i * 7) - 0.5) * 0.22],
        rot: [(rand(i * 11) - 0.5) * 0.25, rand(i * 13) * Math.PI, (rand(i * 17) - 0.5) * 0.2],
        size: 0.56 + rand(i * 19) * 0.28,
        texIdx: i % 3,
      });
    }
    for (let i = 0; i < 24; i++) {
      const x = -0.5 + (i / 23) * 6.3 + (rand(i * 23) - 0.5) * 0.22;
      arr.push({
        pos: [x, 0.36 + rand(i * 29) * 0.10, 5.31 + (rand(i * 31) - 0.5) * 0.32],
        rot: [(rand(i * 37) - 0.5) * 0.25, rand(i * 41) * Math.PI, (rand(i * 43) - 0.5) * 0.2],
        size: 0.52 + rand(i * 47) * 0.24,
        texIdx: (i + 1) % 3,
      });
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    if (reducedMotion || !swayRef.current) return;
    swayRef.current.rotation.z = Math.sin(clock.getElapsedTime() * 0.9) * 0.004;
  });

  return (
    <group ref={swayRef}>
      {clusters.map((c, idx) => (
        <mesh key={idx} position={c.pos} rotation={c.rot} receiveShadow>
          <planeGeometry args={[c.size, c.size * 0.72]} />
          <meshStandardMaterial
            map={leafTexSet[c.texIdx]}
            alphaTest={0.34}
            side={THREE.DoubleSide}
            roughness={0.68}
            envMapIntensity={0.38}
          />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Grounded soft AO contact shadows anchoring the building plinth seam and parked vehicles.
 */
const ArchitecturalContactShadows = () => {
  const contactTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 128;
    c.height = 128;
    const ctx = c.getContext('2d');
    const grad = ctx.createRadialGradient(64, 64, 10, 64, 64, 62);
    grad.addColorStop(0, 'rgba(0,0,0,0.62)');
    grad.addColorStop(0.55, 'rgba(0,0,0,0.28)');
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 128, 128);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => contactTex.dispose(), [contactTex]);

  const carSpots = [
    [12.60, 2.41, 0.21, 1.35, 0.72],
    [8.36, 3.84, -0.05, 1.38, 0.68],
    [5.46, 2.34, 0.03, 1.35, 0.68],
    [1.67, 2.19, 0.28, 1.35, 0.68],
    [0.22, 2.23, 0.24, 1.32, 0.72],
    [-7.14, 2.23, 0.24, 1.32, 0.72],
    [-11.26, 2.19, 0.21, 1.35, 0.68],
  ];

  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.30, 0.042, 0.28]}>
        <planeGeometry args={[27.8, 0.72]} />
        <meshBasicMaterial color="#0e0b08" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[13.87, 0.042, 0.44]}>
        <planeGeometry args={[4.65, 0.72]} />
        <meshBasicMaterial color="#0e0b08" transparent opacity={0.32} depthWrite={false} />
      </mesh>
      {carSpots.map(([x, z, ry, w, d], i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, ry]} position={[x, 0.015, z]}>
          <planeGeometry args={[w, d]} />
          <meshBasicMaterial map={contactTex} transparent opacity={0.78} depthWrite={false} />
        </mesh>
      ))}
    </group>
  );
};

/**
 * Lightweight JPG equirectangular environment map for mobile/low tiers (~99% smaller than 8 MB HDR).
 */
const LightSkyEnvironment = ({ intensity = 1.0 }) => {
  const { scene } = useThree();
  const skyTex = useLoader(THREE.TextureLoader, SKY_BG_PATH);

  useEffect(() => {
    const tex = skyTex.clone();
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.needsUpdate = true;
    const prev = scene.environment;
    const prevIntensity = scene.environmentIntensity;
    scene.environment = tex;
    scene.environmentIntensity = intensity;
    return () => {
      scene.environment = prev;
      scene.environmentIntensity = prevIntensity;
      tex.dispose();
    };
  }, [skyTex, scene, intensity]);

  return null;
};

/**
 * Equirectangular golden-hour sky dome + soft atmospheric sun disk halo sprite
 * aligned to the warm HDR key sun direction.
 */
const GoldenSunsetSkyDome = ({ haloMatRef, reducedMotion = false }) => {
  const domeRef = useRef();
  const skyTex = useLoader(THREE.TextureLoader, SKY_BG_PATH);
  const preparedSky = useMemo(() => {
    const t = skyTex.clone();
    t.colorSpace = THREE.SRGBColorSpace;
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.needsUpdate = true;
    return t;
  }, [skyTex]);

  useEffect(() => () => preparedSky.dispose(), [preparedSky]);

  useFrame(({ clock }) => {
    if (reducedMotion || !domeRef.current) return;
    // Ultra-slow cloud rotation bringing the sky alive without ever feeling busy
    domeRef.current.rotation.y = Math.PI * 0.87 + clock.getElapsedTime() * 0.0022;
  });

  const sunHaloTex = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(128, 128, 4, 128, 128, 126);
    g.addColorStop(0, 'rgba(255, 244, 214, 0.95)');
    g.addColorStop(0.14, 'rgba(255, 208, 134, 0.62)');
    g.addColorStop(0.45, 'rgba(240, 152, 86, 0.16)');
    g.addColorStop(1, 'rgba(240, 152, 86, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => sunHaloTex.dispose(), [sunHaloTex]);

  return (
    <group>
      <mesh ref={domeRef} position={[0, -2, 0]} rotation={[0, Math.PI * 0.87, 0]}>
        <sphereGeometry args={[210, 48, 32]} />
        <meshBasicMaterial
          map={preparedSky}
          side={THREE.BackSide}
          depthWrite={false}
          fog={false}
          toneMapped={false}
        />
      </mesh>
      <sprite position={[-98, 22, -46]} scale={[88, 88, 1]}>
        <spriteMaterial
          ref={haloMatRef}
          map={sunHaloTex}
          transparent
          opacity={0.55}
          depthWrite={false}
          fog={false}
          blending={THREE.AdditiveBlending}
        />
      </sprite>
    </group>
  );
};

/**
 * Subtle drifting golden-hour ambient dust motes floating in warm sunlight.
 */
const AtmosphericMotes = ({ count = 80, reducedMotion }) => {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    const seed = (n) => {
      const s = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
      return s - Math.floor(s);
    };
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (seed(i * 3 + 1) - 0.5) * 68 - 10;
      arr[i * 3 + 1] = 0.4 + seed(i * 3 + 2) * 8.2;
      arr[i * 3 + 2] = -2 + seed(i * 3 + 3) * 28;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (reducedMotion || !ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.008;
    ref.current.position.y = Math.sin(t * 0.24) * 0.16;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#ffe2a8"
        size={0.055}
        transparent
        opacity={0.34}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

const ArchitecturalWorld = ({ quality, reducedMotion = false, progressRef }) => {
  const sunLightRef = useRef();
  const rimLightRef = useRef();
  const hemiLightRef = useRef();
  const fogRef = useRef();
  const bgRef = useRef();
  const sunHaloMatRef = useRef();
  const bollardWarmthRef = useRef();

  // Subtle scroll-linked golden-hour -> amber-twilight -> dusk cinematography
  // (runs inside useFrame with zero React re-renders)
  const colorDayBg = useMemo(() => new THREE.Color('#c89c7c'), []);
  const colorAmberBg = useMemo(() => new THREE.Color('#be8a63'), []);
  const colorGalleryBg = useMemo(() => new THREE.Color('#6f584c'), []);
  const colorDuskBg = useMemo(() => new THREE.Color('#7f6965'), []);
  const scratchBg = useMemo(() => new THREE.Color(), []);

  const sunDayCol = useMemo(() => new THREE.Color('#ffd9a8'), []);
  const sunAmberCol = useMemo(() => new THREE.Color('#ffbe78'), []);
  const sunDuskCol = useMemo(() => new THREE.Color('#ffbe88'), []);
  const scratchSunCol = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const p = THREE.MathUtils.clamp(progressRef?.current ?? 0, 0, 1);
    const t = reducedMotion ? 0 : clock.getElapsedTime();

    // Smooth atmospheric arc: Golden Afternoon -> Warm Raking Amber -> Intimate Gallery Twilight -> Dusk Vista
    let sunX = -24;
    let sunY = 13.0;
    let sunZ = 20;
    let sunIntensity = 3.05;
    let hemiIntensity = 0.92;
    let fogNear = 42;
    let fogFar = 128;

    if (p < 0.44) {
      // Hero -> Architecture -> Tower close-up: sun swings slightly lower for deep terracotta relief
      const u = THREE.MathUtils.smoothstep(p, 0.0, 0.44);
      scratchBg.lerpColors(colorDayBg, colorAmberBg, u);
      scratchSunCol.lerpColors(sunDayCol, sunAmberCol, u);
      sunX = THREE.MathUtils.lerp(-24, -29, u);
      sunY = THREE.MathUtils.lerp(13.5, 9.8, u);
      sunZ = THREE.MathUtils.lerp(20, 15, u);
      sunIntensity = THREE.MathUtils.lerp(3.05, 3.35, u);
      hemiIntensity = THREE.MathUtils.lerp(0.94, 0.8, u);
      fogNear = THREE.MathUtils.lerp(42, 36, u);
      fogFar = THREE.MathUtils.lerp(130, 118, u);
    } else if (p < 0.74) {
      // Transition -> Exhibition Court: calm atmospheric amber-twilight so illuminated gallery monoliths pop
      const u = THREE.MathUtils.smoothstep(p, 0.44, 0.56);
      scratchBg.lerpColors(colorAmberBg, colorGalleryBg, u);
      scratchSunCol.lerpColors(sunAmberCol, sunDuskCol, u);
      sunX = THREE.MathUtils.lerp(-29, -38, u);
      sunY = THREE.MathUtils.lerp(9.8, 10.5, u);
      sunZ = THREE.MathUtils.lerp(15, 22, u);
      sunIntensity = THREE.MathUtils.lerp(3.35, 2.25, u);
      hemiIntensity = THREE.MathUtils.lerp(0.8, 0.72, u);
      fogNear = THREE.MathUtils.lerp(36, 30, u);
      fogFar = THREE.MathUtils.lerp(118, 98, u);
    } else {
      // Return arc -> Brand Story -> Final Enquiry: serene luminous golden-blue dusk
      const u = THREE.MathUtils.smoothstep(p, 0.74, 0.88);
      scratchBg.lerpColors(colorGalleryBg, colorDuskBg, u);
      scratchSunCol.copy(sunDuskCol);
      sunX = THREE.MathUtils.lerp(-38, -22, u);
      sunY = THREE.MathUtils.lerp(10.5, 11.2, u);
      sunZ = THREE.MathUtils.lerp(22, 19, u);
      sunIntensity = THREE.MathUtils.lerp(2.25, 2.85, u);
      hemiIntensity = THREE.MathUtils.lerp(0.72, 0.86, u);
      fogNear = THREE.MathUtils.lerp(30, 42, u);
      fogFar = THREE.MathUtils.lerp(98, 132, u);
    }

    if (bgRef.current) bgRef.current.copy(scratchBg);
    if (fogRef.current) {
      fogRef.current.color.copy(scratchBg);
      fogRef.current.near = fogNear;
      fogRef.current.far = fogFar;
    }
    if (sunLightRef.current) {
      sunLightRef.current.position.set(sunX, sunY, sunZ);
      sunLightRef.current.color.copy(scratchSunCol);
      sunLightRef.current.intensity = sunIntensity;
    }
    if (hemiLightRef.current) {
      hemiLightRef.current.intensity = hemiIntensity;
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = p > 0.7 ? 1.15 : 0.88;
    }
    if (bollardWarmthRef.current) {
      const shimmer = 1 + Math.sin(t * 0.9) * 0.04;
      bollardWarmthRef.current.intensity = (p > 0.65 ? 4.4 : 3.6) * shimmer;
    }
    if (sunHaloMatRef.current) {
      sunHaloMatRef.current.opacity = 0.5 + Math.sin(t * 0.4) * 0.04;
    }
  });

  return (
    <>
      {/* Subtle warm golden-peach horizon haze dissolving edges seamlessly into sunset */}
      <color ref={bgRef} attach="background" args={['#c89c7c']} />
      <fog ref={fogRef} attach="fog" args={['#c89c7c', 42, 130]} />

      {/* Dramatic 360-degree golden-hour sunset cloud dome + sun halo */}
      <GoldenSunsetSkyDome haloMatRef={sunHaloMatRef} reducedMotion={reducedMotion} />

      {/* Adaptive environment lighting: true HDR on desktop, 82 KB JPG equirect on mobile/low tier */}
      {quality.useHdrEnv ? (
        <Environment
          files={HDR_PATH}
          environmentIntensity={quality.envIntensity}
          environmentRotation={[0, Math.PI * 0.87, 0]}
        />
      ) : (
        <LightSkyEnvironment intensity={quality.envIntensity} />
      )}

      {/* Calibrated Golden-Hour Architectural Lighting (warm key sun + cool dusk rim) */}
      <hemisphereLight ref={hemiLightRef} args={['#ffd9b2', '#564d42', 0.92]} />

      <directionalLight
        ref={sunLightRef}
        position={[-24, 13.5, 20]}
        intensity={3.05}
        color="#ffd9a8"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-radius={quality.shadowRadius}
        shadow-camera-near={2}
        shadow-camera-far={95}
        shadow-camera-left={-54}
        shadow-camera-right={28}
        shadow-camera-top={20}
        shadow-camera-bottom={-14}
        shadow-bias={-0.00035}
        shadow-normalBias={0.028}
      />

      {/* Cool dusk sky rim light for rich architectural warm/cool depth */}
      <directionalLight ref={rimLightRef} position={[24, 14, -14]} intensity={0.88} color="#8fb4e8" />

      {/* Subtle grazing rim highlighting the tower terracotta right return & corner showroom */}
      <directionalLight position={[28, 7, 12]} intensity={0.55} color="#f5c690" />

      {/* Soft warm showroom spill bounce onto the granite promenade */}
      <pointLight
        ref={bollardWarmthRef}
        position={[12.2, 1.35, 1.8]}
        color="#ffcf82"
        intensity={3.6}
        distance={9}
        decay={2}
      />
      <pointLight position={[4.5, 1.25, 1.6]} color="#ffd490" intensity={2.6} distance={9.5} decay={2} />
      <pointLight position={[-4.5, 1.25, 1.6]} color="#ffd490" intensity={2.4} distance={9.5} decay={2} />

      {/* Preserved Approved Blender-Exported Axiaa Avenue GLB + v5 PBR Upgrades */}
      <AxiaaAvenueGLB quality={quality} reducedMotion={reducedMotion} />

      {/* Monumental Architectural Exhibition Court: The Capital, Shakti Lake City, Shakti House */}
      <ProjectExhibition3D progressRef={progressRef} reducedMotion={reducedMotion} />

      {/* Subtle drifting sunlit dust motes (desktop only) */}
      {quality.enableMotes && <AtmosphericMotes count={96} reducedMotion={reducedMotion} />}
    </>
  );
};

export default ArchitecturalWorld;
