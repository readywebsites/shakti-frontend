import React, { useEffect, useMemo, useRef } from 'react';
import { useFrame, useLoader } from '@react-three/fiber';
import { Environment, useGLTF } from '@react-three/drei';
import * as THREE from 'three';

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
 *   - Soft atmospheric lighting & grounded environmental contact shadows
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

  const { createdMaterials, createdTextures, leafTexSet } = useMemo(() => {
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

      // 1. Upgraded dense botanical alpha-cutout foliage (crisp silhouettes + warm sunlit rim)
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
        // Subtle warm sunset translucency bias so shaded leaves feel organic, never flat black
        mat.emissive = new THREE.Color(name === 'Leaf_Sunlit' ? '#2c3012' : '#13180b');
        mat.emissiveIntensity = name === 'Leaf_Sunlit' ? 0.32 : 0.16;
        mat.envMapIntensity = 0.42;
        mat.needsUpdate = true;
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 2. Solar-control curtain-wall glass (vivid HDR sunset sky + deep interior parallax!)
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
          envMapIntensity: quality.enableClearcoat ? 2.95 : 1.7,
          transparent: true,
          opacity: isCool ? 0.74 : 0.70,
          depthWrite: false,
          side: THREE.DoubleSide,
        });
        mats.push(mat);
        seenMat.set(key, mat);
        return mat;
      }

      // 3. Crystal-clear ground-floor storefront glass (reveals real 3D showroom interiors!)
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

      // 4. Context building glass (subtle dusk sky reflection & warm interior sparkle)
      if (name === 'Context_Window' || name === 'Context_Window_Lit') {
        const mat = orig.clone();
        mat.roughness = 0.07;
        mat.metalness = 0.68;
        mat.envMapIntensity = 1.65;
        if (name === 'Context_Window_Lit') {
          mat.emissiveIntensity = 0.78;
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

      // 6. Upgraded site PBR surfaces: weathered asphalt, staggered granite pavers, olive meadow & bark
      if (name.includes('Road_Asphalt')) {
        orig.map = asphC;
        orig.normalMap = asphN;
        orig.roughnessMap = asphR;
        orig.color = new THREE.Color('#b6b2ac');
        orig.roughness = 0.96; // multiplied with 0.78..0.95 map -> genuine matte weathered road
        orig.metalness = 0.0;
        if (orig.normalScale) orig.normalScale.set(0.62, 0.62);
        orig.envMapIntensity = 0.36;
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
        orig.envMapIntensity = 0.48;
      } else if (name.includes('Meadow_Grass')) {
        orig.map = meadowC;
        orig.normalMap = meadowN;
        orig.color = new THREE.Color('#b9bd9d');
        orig.roughness = 0.97;
        orig.metalness = 0.0;
        if (orig.normalScale) orig.normalScale.set(0.55, 0.55);
        orig.envMapIntensity = 0.16;
      } else if (name === 'Tree_Bark') {
        orig.map = barkC;
        orig.normalMap = barkN;
        orig.color = new THREE.Color('#a48d78');
        orig.roughness = 0.94;
        if (orig.normalScale) orig.normalScale.set(1.2, 1.2);
        orig.envMapIntensity = 0.22;
      } else if (name.includes('Terracotta_Jali_Tower')) {
        if (orig.normalScale) orig.normalScale.set(2.35, 2.35);
        orig.envMapIntensity = 0.85;
        orig.roughness = 0.82;
      } else if (name.includes('Terracotta_Fluted_Parapet')) {
        if (orig.normalScale) orig.normalScale.set(1.85, 1.85);
        orig.envMapIntensity = 0.80;
      } else if (name === 'Charcoal_Bronze_Metal' || name === 'Anodized_Mullion_Black' || name === 'Aluminum_Glazing_Bead') {
        orig.envMapIntensity = 1.45;
      } else if (name === 'AXIAA_Gold_Brushed') {
        orig.color = new THREE.Color('#f0a210');
        orig.emissive = new THREE.Color('#e89408');
        orig.emissiveIntensity = 0.42;
        orig.metalness = 0.68;
        orig.roughness = 0.26;
        logoMatRef.current = orig;
      } else if (name === 'AVENUE_Gold_Cream') {
        orig.emissiveIntensity = 0.52;
      } else if (name === 'AXIAA_Orange_Bar') {
        orig.emissiveIntensity = 0.72;
      } else if (name === 'Warm_LED_Cove') {
        orig.emissiveIntensity = 1.85;
        orig.toneMapped = false;
      } else if (name === 'Fin_LED_Strip') {
        orig.emissiveIntensity = 1.65;
        orig.toneMapped = false;
      } else if (name === 'Office_Ceiling_LED') {
        orig.emissiveIntensity = 2.05;
        orig.toneMapped = false;
      } else if (name === 'Showroom_Downlight') {
        orig.emissiveIntensity = 2.45;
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

      obj.castShadow = quality.shadows && !isGlassMesh && !isFlatGround && !isEmissiveStrip;
      obj.receiveShadow = quality.shadows && !isGlassMesh && !isEmissiveStrip;

      if (Array.isArray(obj.material)) {
        obj.material = obj.material.map((m) => enhanceMaterial(m, mname));
      } else {
        obj.material = enhanceMaterial(obj.material, mname);
      }
    });

    return { createdMaterials: mats, createdTextures: texs, leafTexSet: [lSun, lMid, lDeep] };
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
    logoMatRef.current.emissiveIntensity = 0.42 + Math.sin(clock.getElapsedTime() * 0.72) * 0.05;
  });

  return (
    <group>
      <primitive object={scene} />
      {quality.enableHedgeBoost && (
        <LushRoadsideHedges leafTexSet={leafTexSet} reducedMotion={reducedMotion} />
      )}
      <ArchitecturalContactShadows />
      {/* Seamless extended meadow ground apron preventing far edge visibility on wide mobile hero pullbacks */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.035, 20]} receiveShadow>
        <planeGeometry args={[280, 260]} />
        <meshStandardMaterial color="#3c4623" roughness={0.98} metalness={0.0} envMapIntensity={0.08} />
      </mesh>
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
    // Opposite curb continuous landscaped hedge (world Z ≈ 7.62)
    for (let i = 0; i < 64; i++) {
      const x = -15.5 + (i / 63) * 34.5 + (rand(i * 3 + 1) - 0.5) * 0.35;
      arr.push({
        pos: [x, 0.22 + rand(i * 5) * 0.12, 7.62 + (rand(i * 7) - 0.5) * 0.22],
        rot: [(rand(i * 11) - 0.5) * 0.25, rand(i * 13) * Math.PI, (rand(i * 17) - 0.5) * 0.2],
        size: 0.56 + rand(i * 19) * 0.28,
        texIdx: i % 3,
      });
    }
    // Raised median planter lush fullness (X ≈ -0.5..+5.8, Z ≈ 5.31)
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
      {/* Subtle plinth-to-promenade architectural ambient occlusion strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-2.30, 0.042, 0.28]}>
        <planeGeometry args={[27.8, 0.72]} />
        <meshBasicMaterial color="#0e0b08" transparent opacity={0.28} depthWrite={false} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[13.87, 0.042, 0.44]}>
        <planeGeometry args={[4.65, 0.72]} />
        <meshBasicMaterial color="#0e0b08" transparent opacity={0.32} depthWrite={false} />
      </mesh>
      {/* Soft underbody tire contact shadows for sculpted vehicles */}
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
 * Equirectangular golden-hour sky dome aligned so blazing amber sun clouds
 * glow right behind Axiaa Avenue's left colonnade (matching the HDR reflections 1:1).
 */
const GoldenSunsetSkyDome = () => {
  const skyTex = useLoader(THREE.TextureLoader, SKY_BG_PATH);
  useMemo(() => {
    skyTex.colorSpace = THREE.SRGBColorSpace;
    skyTex.mapping = THREE.EquirectangularReflectionMapping;
    skyTex.needsUpdate = true;
  }, [skyTex]);

  return (
    <mesh position={[0, -2, 0]} rotation={[0, Math.PI * 0.87, 0]}>
      <sphereGeometry args={[185, 48, 32]} />
      <meshBasicMaterial
        map={skyTex}
        side={THREE.BackSide}
        depthWrite={false}
        fog={false}
        toneMapped={false}
      />
    </mesh>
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
      arr[i * 3] = (seed(i * 3 + 1) - 0.5) * 42;
      arr[i * 3 + 1] = 0.4 + seed(i * 3 + 2) * 7.8;
      arr[i * 3 + 2] = -3 + seed(i * 3 + 3) * 18;
    }
    return arr;
  }, [count]);

  useFrame(({ clock }) => {
    if (reducedMotion || !ref.current) return;
    ref.current.rotation.y = clock.getElapsedTime() * 0.01;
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
        opacity={0.36}
        depthWrite={false}
        sizeAttenuation
      />
    </points>
  );
};

const ArchitecturalWorld = ({ quality, reducedMotion = false }) => {
  return (
    <>
      {/* Subtle warm golden-peach horizon haze melting distant edges seamlessly into sunset */}
      <color attach="background" args={['#c49072']} />
      <fog attach="fog" args={['#c89676', 34, 98]} />

      {/* Dramatic 360-degree golden-hour sunset cloud dome */}
      <GoldenSunsetSkyDome />

      {/* Matching real 2048x1024 equirectangular HDR sunset reflections for solar glass & metals */}
      <Environment
        files={HDR_PATH}
        environmentIntensity={quality.envIntensity}
        environmentRotation={[0, Math.PI * 0.87, 0]}
      />

      {/* Calibrated Golden-Hour Architectural Lighting (warm grazing key sun + cool dusk sky fill) */}
      <hemisphereLight args={['#ffd6ad', '#383029', 0.72]} />

      <directionalLight
        position={[-22, 11.5, 19]}
        intensity={2.95}
        color="#ffd29a"
        castShadow={quality.shadows}
        shadow-mapSize-width={quality.shadowMapSize}
        shadow-mapSize-height={quality.shadowMapSize}
        shadow-radius={quality.shadowRadius}
        shadow-camera-near={2}
        shadow-camera-far={76}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={18}
        shadow-camera-bottom={-10}
        shadow-bias={-0.00035}
        shadow-normalBias={0.025}
      />

      {/* Opposite cool dusk sky rim light for rich architectural warm/cool separation */}
      <directionalLight position={[24, 14, -14]} intensity={0.82} color="#8fb4e8" />

      {/* Subtle grazing rim highlighting the tower terracotta right return & corner showroom */}
      <directionalLight position={[28, 7, 12]} intensity={0.48} color="#f5c690" />

      {/* Soft warm showroom spill bounce onto the granite promenade */}
      <pointLight position={[12.2, 1.35, 1.8]} color="#ffcf82" intensity={3.5} distance={8.5} decay={2} />
      <pointLight position={[4.5, 1.25, 1.6]} color="#ffd490" intensity={2.4} distance={9} decay={2} />
      <pointLight position={[-4.5, 1.25, 1.6]} color="#ffd490" intensity={2.2} distance={9} decay={2} />

      {/* Preserved Approved Blender-Exported Axiaa Avenue GLB + v5 PBR Upgrades */}
      <AxiaaAvenueGLB quality={quality} reducedMotion={reducedMotion} />

      {/* Subtle drifting sunlit dust motes (disabled on mobile / low GPU tier) */}
      {quality.enableMotes && <AtmosphericMotes count={80} reducedMotion={reducedMotion} />}
    </>
  );
};

export default ArchitecturalWorld;
