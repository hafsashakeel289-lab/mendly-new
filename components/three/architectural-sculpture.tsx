'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

interface ArchitecturalSculptureProps {
  reducedMotion: boolean;
  isSoftwareGl: boolean;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(
      size / 2,
      size / 2,
      size * 0.08,
      size / 2,
      size / 2,
      size * 0.48,
    );
    gradient.addColorStop(0, 'rgba(6, 18, 13, 0.62)');
    gradient.addColorStop(0.55, 'rgba(6, 18, 13, 0.24)');
    gradient.addColorStop(1, 'rgba(6, 18, 13, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCardLineTexture(
  bgHex: string,
  lineHex: string,
  accentHex: string,
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle paper border
    ctx.strokeStyle = 'rgba(14, 42, 32, 0.08)';
    ctx.lineWidth = 6;
    ctx.strokeRect(20, 20, canvas.width - 40, canvas.height - 40);

    // Accent bar representing a draft header line
    ctx.fillStyle = accentHex;
    ctx.fillRect(58, 78, 136, 12);

    // Horizontal ruled manuscript lines
    ctx.fillStyle = lineHex;
    const widths = [380, 396, 330, 390, 280, 360, 240];
    widths.forEach((w, i) => {
      ctx.fillRect(58, 142 + i * 50, w, 10);
    });

    // Approval seal line at bottom
    ctx.fillStyle = accentHex;
    ctx.fillRect(58, 520, 110, 24);
    ctx.fillStyle = lineHex;
    ctx.fillRect(190, 527, 130, 10);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

function StudioEnvironment() {
  const getThree = useThree((state) => state.get);

  useEffect(() => {
    const { gl, scene } = getThree();
    const pmrem = new THREE.PMREMGenerator(gl);
    const roomEnv = new RoomEnvironment();
    const envRT = pmrem.fromScene(roomEnv, 0.04);
    const previousEnv = scene.environment;
    scene.environment = envRT.texture;
    roomEnv.dispose();
    pmrem.dispose();

    return () => {
      scene.environment = previousEnv;
      envRT.dispose();
    };
  }, [getThree]);

  return null;
}

function SculptureRig({ reducedMotion, isSoftwareGl }: ArchitecturalSculptureProps) {
  const rootRef = useRef<THREE.Group>(null);
  const cardARef = useRef<THREE.Mesh>(null);
  const cardBRef = useRef<THREE.Mesh>(null);
  const cardCRef = useRef<THREE.Mesh>(null);
  const sealRef = useRef<THREE.Group>(null);

  const assets = useMemo(() => {
    // 1. Pitched roof keyframe silhouette (primary architectural anchor)
    const houseShape = new THREE.Shape();
    houseShape.moveTo(-1.18, 0);
    houseShape.lineTo(1.18, 0);
    houseShape.lineTo(1.18, 1.32);
    houseShape.lineTo(0, 2.28);
    houseShape.lineTo(-1.18, 1.32);
    houseShape.closePath();

    const innerHole = new THREE.Path();
    innerHole.moveTo(-0.98, 0.16);
    innerHole.lineTo(0.98, 0.16);
    innerHole.lineTo(0.98, 1.24);
    innerHole.lineTo(0, 2.04);
    innerHole.lineTo(-0.98, 1.24);
    innerHole.closePath();
    houseShape.holes.push(innerHole);

    const frameGeometry = new THREE.ExtrudeGeometry(houseShape, {
      depth: 0.22,
      bevelEnabled: true,
      bevelThickness: 0.035,
      bevelSize: 0.03,
      bevelSegments: 3,
      curveSegments: 16,
    });
    frameGeometry.center();

    // 2. Stepped architectural plinth
    const plinthShape = new THREE.Shape();
    const pw = 1.95;
    const pd = 1.35;
    const pr = 0.14;
    plinthShape.moveTo(-pw + pr, -pd);
    plinthShape.lineTo(pw - pr, -pd);
    plinthShape.quadraticCurveTo(pw, -pd, pw, -pd + pr);
    plinthShape.lineTo(pw, pd - pr);
    plinthShape.quadraticCurveTo(pw, pd, pw - pr, pd);
    plinthShape.lineTo(-pw + pr, pd);
    plinthShape.quadraticCurveTo(-pw, pd, -pw, pd - pr);
    plinthShape.lineTo(-pw, -pd + pr);
    plinthShape.quadraticCurveTo(-pw, -pd, -pw + pr, -pd);

    const plinthGeometry = new THREE.ExtrudeGeometry(plinthShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 2,
    });
    plinthGeometry.rotateX(Math.PI / 2);
    plinthGeometry.center();

    const plinthCapGeometry = new THREE.BoxGeometry(3.45, 0.05, 2.25);

    // 3. Three layered draft cards (listing, follow-up, local file)
    const cardGeometry = new THREE.BoxGeometry(1.16, 1.44, 0.038);

    // 4. Brass approval seal / key medallion (turned profile via LatheGeometry)
    const sealRingGeometry = new THREE.TorusGeometry(0.32, 0.042, 20, 48);
    const sealCoreGeometry = new THREE.CylinderGeometry(0.24, 0.24, 0.05, 36);
    sealCoreGeometry.rotateX(Math.PI / 2);

    // 5. Slender brass corner posts tying composition together
    const postGeometry = new THREE.CylinderGeometry(0.024, 0.024, 0.72, 16);

    // 6. Soft contact shadow geometry
    const shadowPlaneGeometry = new THREE.PlaneGeometry(5.6, 4.6);
    shadowPlaneGeometry.rotateX(-Math.PI / 2);

    // Procedural textures
    const shadowTex = createContactShadowTexture();
    const cardTexCream = createCardLineTexture('#F9F4EE', '#C7D3C5', '#EFB748');
    const cardTexSage = createCardLineTexture('#DCE5DA', '#99AD9B', '#224F3B');
    const cardTexNight = createCardLineTexture('#163B2D', '#4A6E5D', '#EFB748');

    // PBR Materials with clear roughness & metalness separation
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#EFB748'),
      metalness: 0.88,
      roughness: 0.24,
      clearcoat: 0.35,
      clearcoatRoughness: 0.3,
    });

    const forestMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#224F3B'),
      metalness: 0.08,
      roughness: 0.72,
    });

    const plinthTopMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#133327'),
      metalness: 0.14,
      roughness: 0.54,
    });

    const cardCreamMat = [
      new THREE.MeshStandardMaterial({ color: '#E5DDD2', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#E5DDD2', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#E5DDD2', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#E5DDD2', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ map: cardTexCream, roughness: 0.78, metalness: 0.02 }),
      new THREE.MeshStandardMaterial({ color: '#EFE8DF', roughness: 0.84, metalness: 0.02 }),
    ];

    const cardSageMat = [
      new THREE.MeshStandardMaterial({ color: '#BAC7B8', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#BAC7B8', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#BAC7B8', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ color: '#BAC7B8', roughness: 0.82, metalness: 0.04 }),
      new THREE.MeshStandardMaterial({ map: cardTexSage, roughness: 0.78, metalness: 0.02 }),
      new THREE.MeshStandardMaterial({ color: '#CAD5C8', roughness: 0.84, metalness: 0.02 }),
    ];

    const cardNightMat = [
      new THREE.MeshStandardMaterial({ color: '#0F2B21', roughness: 0.65, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ color: '#0F2B21', roughness: 0.65, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ color: '#0F2B21', roughness: 0.65, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ color: '#0F2B21', roughness: 0.65, metalness: 0.15 }),
      new THREE.MeshStandardMaterial({ map: cardTexNight, roughness: 0.58, metalness: 0.12 }),
      new THREE.MeshStandardMaterial({ color: '#143629', roughness: 0.68, metalness: 0.1 }),
    ];

    const shadowMat = new THREE.MeshBasicMaterial({
      map: shadowTex,
      transparent: true,
      depthWrite: false,
      opacity: 0.65,
    });

    return {
      frameGeometry,
      plinthGeometry,
      plinthCapGeometry,
      cardGeometry,
      sealRingGeometry,
      sealCoreGeometry,
      postGeometry,
      shadowPlaneGeometry,
      shadowTex,
      cardTexCream,
      cardTexSage,
      cardTexNight,
      goldMat,
      forestMat,
      plinthTopMat,
      cardCreamMat,
      cardSageMat,
      cardNightMat,
      shadowMat,
    };
  }, []);

  useEffect(() => {
    return () => {
      assets.frameGeometry.dispose();
      assets.plinthGeometry.dispose();
      assets.plinthCapGeometry.dispose();
      assets.cardGeometry.dispose();
      assets.sealRingGeometry.dispose();
      assets.sealCoreGeometry.dispose();
      assets.postGeometry.dispose();
      assets.shadowPlaneGeometry.dispose();
      assets.shadowTex.dispose();
      assets.cardTexCream.dispose();
      assets.cardTexSage.dispose();
      assets.cardTexNight.dispose();
      assets.goldMat.dispose();
      assets.forestMat.dispose();
      assets.plinthTopMat.dispose();
      assets.shadowMat.dispose();
      assets.cardCreamMat.forEach((m) => m.dispose());
      assets.cardSageMat.forEach((m) => m.dispose());
      assets.cardNightMat.forEach((m) => m.dispose());
    };
  }, [assets]);

  useFrame((state, delta) => {
    if (!rootRef.current || reducedMotion) {
      return;
    }

    const t = state.clock.elapsedTime;
    const targetRotY = -0.34 + state.pointer.x * 0.14 + Math.sin(t * 0.35) * 0.06;
    const targetRotX = 0.09 - state.pointer.y * 0.06;

    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      targetRotY,
      2.6,
      delta,
    );
    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      targetRotX,
      2.6,
      delta,
    );

    if (cardARef.current) {
      cardARef.current.position.y = 1.06 + Math.sin(t * 0.85) * 0.045;
    }
    if (cardBRef.current) {
      cardBRef.current.position.y = 1.18 + Math.sin(t * 0.85 + 1.2) * 0.055;
    }
    if (cardCRef.current) {
      cardCRef.current.position.y = 0.94 + Math.sin(t * 0.85 + 2.4) * 0.04;
    }
    if (sealRef.current) {
      sealRef.current.rotation.z = Math.sin(t * 0.5) * 0.08;
      sealRef.current.position.y = 0.68 + Math.sin(t * 0.9 + 0.6) * 0.035;
    }
  });

  const castShadow = !isSoftwareGl;

  return (
    <group
      ref={rootRef}
      position={[0, -1.05, 0]}
      rotation={[0.09, -0.34, 0]}
    >
      {/* Ground contact shadow plane */}
      <mesh
        geometry={assets.shadowPlaneGeometry}
        material={assets.shadowMat}
        position={[0, -0.02, 0]}
      />

      {/* Stepped architectural plinth resting at y=0 */}
      <mesh
        geometry={assets.plinthGeometry}
        material={assets.forestMat}
        position={[0, 0.12, 0]}
        receiveShadow={castShadow}
        castShadow={castShadow}
      />
      <mesh
        geometry={assets.plinthCapGeometry}
        material={assets.plinthTopMat}
        position={[0, 0.26, 0]}
        receiveShadow={castShadow}
      />

      {/* Slender brass anchor post */}
      <mesh
        geometry={assets.postGeometry}
        material={assets.goldMat}
        position={[-1.4, 0.62, -0.75]}
        castShadow={castShadow}
      />
      <mesh
        geometry={assets.postGeometry}
        material={assets.goldMat}
        position={[1.4, 0.62, -0.75]}
        castShadow={castShadow}
      />

      {/* Pitched-roof architectural keyframe */}
      <mesh
        geometry={assets.frameGeometry}
        material={assets.goldMat}
        position={[0, 1.38, -0.22]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      />

      {/* Back draft card (local files - night green) */}
      <mesh
        ref={cardCRef}
        geometry={assets.cardGeometry}
        material={assets.cardNightMat}
        position={[0.88, 0.94, -0.46]}
        rotation={[0, -0.22, -0.07]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      />

      {/* Middle draft card (follow-up - sage) */}
      <mesh
        ref={cardBRef}
        geometry={assets.cardGeometry}
        material={assets.cardSageMat}
        position={[-0.78, 1.18, 0.06]}
        rotation={[0, 0.24, 0.05]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      />

      {/* Front draft card (listing draft - cream) */}
      <mesh
        ref={cardARef}
        geometry={assets.cardGeometry}
        material={assets.cardCreamMat}
        position={[0.08, 1.06, 0.36]}
        rotation={[-0.06, -0.05, 0]}
        castShadow={castShadow}
        receiveShadow={castShadow}
      />

      {/* Brass approval medallion resting in front of the primary draft */}
      <group ref={sealRef} position={[0.72, 0.68, 0.64]} rotation={[-0.08, -0.18, 0]}>
        <mesh
          geometry={assets.sealRingGeometry}
          material={assets.goldMat}
          castShadow={castShadow}
        />
        <mesh
          geometry={assets.sealCoreGeometry}
          material={assets.forestMat}
          receiveShadow={castShadow}
        />
      </group>
    </group>
  );
}

export default function ArchitecturalSculpture({
  reducedMotion,
  isSoftwareGl,
}: ArchitecturalSculptureProps) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 2]}
      camera={{ position: [0, 1.1, 6.2], fov: 35, near: 0.1, far: 40 }}
      shadows={!isSoftwareGl}
      frameloop={reducedMotion ? 'demand' : 'always'}
      gl={{
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.08,
      }}
      onCreated={({ gl }) => {
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
      className="h-full w-full"
    >
      <fog attach="fog" args={['#0E2A20', 8, 22]} />
      <StudioEnvironment />

      {/* Balanced 3-point warm/cool studio rig */}
      <hemisphereLight args={['#DCE5DA', '#0E2A20', 0.95]} />
      <directionalLight
        position={[4.5, 6.5, 5]}
        intensity={2.4}
        color="#FFE8BA"
        castShadow={!isSoftwareGl}
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0005}
        shadow-normalBias={0.02}
        shadow-camera-left={-3.5}
        shadow-camera-right={3.5}
        shadow-camera-top={3.5}
        shadow-camera-bottom={-3.5}
      />
      <directionalLight
        position={[-4, 2.5, -3.5]}
        intensity={1.1}
        color="#DCE5DA"
      />
      <directionalLight
        position={[0, 3, -5]}
        intensity={0.9}
        color="#EFB748"
      />

      <SculptureRig reducedMotion={reducedMotion} isSoftwareGl={isSoftwareGl} />
    </Canvas>
  );
}
