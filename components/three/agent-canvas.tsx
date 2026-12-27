'use client';

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import type { AgentState } from '@/content/agent';

export interface AgentTarget {
  x: number;
  y: number;
  pointerX: number;
  pointerY: number;
}

interface AgentCanvasProps {
  activeState: AgentState;
  paused: boolean;
  isSoftwareGl: boolean;
  targetRef: MutableRefObject<AgentTarget>;
}

const VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vLocalPos = position;
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPos = mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const FRAGMENT_SHADER = `
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uCoreColor;
  uniform vec3 uRimColor;
  uniform vec3 uDeepColor;

  varying vec3 vNormal;
  varying vec3 vViewPos;
  varying vec3 vLocalPos;

  void main() {
    vec3 viewDir = normalize(-vViewPos);
    float fresnel = pow(1.0 - max(0.0, dot(viewDir, vNormal)), 2.35);

    float wave = sin(vLocalPos.x * 5.0 + uTime * 1.4)
      * cos(vLocalPos.y * 4.5 - uTime * 1.1) * 0.5 + 0.5;

    float coreMix = smoothstep(0.0, 1.0, dot(viewDir, vNormal));
    vec3 base = mix(uDeepColor, uCoreColor, coreMix * 0.86 + wave * 0.14);
    vec3 finalColor = mix(base, uRimColor, clamp(fresnel * 1.1 + uPulse * 0.18, 0.0, 1.0));

    float alpha = clamp(0.84 + fresnel * 0.16, 0.0, 1.0);
    gl_FragColor = vec4(finalColor, alpha);
  }
`;

function buildOrbitBuffer(count: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const radius = 0.62 + (i % 3) * 0.14;
    const yOffset = ((i % 5) - 2) * 0.09;
    positions[i * 3] = Math.cos(angle) * radius;
    positions[i * 3 + 1] = yOffset;
    positions[i * 3 + 2] = Math.sin(angle) * radius;
  }
  return positions;
}

function buildTextTrailPositions() {
  return [
    { y: 0.16, w: 0.42, phase: 0 },
    { y: 0.0, w: 0.58, phase: 1.4 },
    { y: -0.16, w: 0.34, phase: 2.7 },
  ];
}

function AgentSphereScene({
  activeState,
  isSoftwareGl,
  targetRef,
}: {
  activeState: AgentState;
  isSoftwareGl: boolean;
  targetRef: MutableRefObject<AgentTarget>;
}) {
  const rootRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const rippleGroupRef = useRef<THREE.Group>(null);
  const orbitRef = useRef<THREE.Points>(null);
  const trailGroupRef = useRef<THREE.Group>(null);
  const cardGroupRef = useRef<THREE.Group>(null);
  const checkGroupRef = useRef<THREE.Group>(null);
  const shieldRef = useRef<THREE.Mesh>(null);

  const sphereMatRef = useRef<THREE.ShaderMaterial | null>(null);
  const rippleMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const orbitMatRef = useRef<THREE.PointsMaterial | null>(null);
  const trailMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const cardMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const checkMatRef = useRef<THREE.MeshBasicMaterial | null>(null);
  const shieldMatRef = useRef<THREE.MeshBasicMaterial | null>(null);

  const { viewport } = useThree();

  const resources = useMemo(() => {
    const sphereGeo = new THREE.SphereGeometry(
      0.32,
      isSoftwareGl ? 24 : 40,
      isSoftwareGl ? 24 : 40,
    );
    const haloGeo = new THREE.SphereGeometry(0.54, 24, 24);
    const rippleGeo = new THREE.RingGeometry(0.36, 0.39, 48);
    const shieldGeo = new THREE.TorusGeometry(0.58, 0.022, 16, 64);
    const cardGeo = new THREE.PlaneGeometry(0.46, 0.28);
    const trailGeo = new THREE.PlaneGeometry(1, 0.032);
    const checkBarShortGeo = new THREE.BoxGeometry(0.14, 0.036, 0.03);
    const checkBarLongGeo = new THREE.BoxGeometry(0.28, 0.036, 0.03);

    const orbitGeo = new THREE.BufferGeometry();
    orbitGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(buildOrbitBuffer(14), 3),
    );

    const sphereMat = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: true,
      uniforms: {
        uTime: { value: 0 },
        uPulse: { value: 0 },
        uCoreColor: { value: new THREE.Color('#EFB748') },
        uRimColor: { value: new THREE.Color('#FFF0C2') },
        uDeepColor: { value: new THREE.Color('#C7851B') },
      },
    });

    const haloMat = new THREE.MeshBasicMaterial({
      color: '#EFB748',
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const rippleMat = new THREE.MeshBasicMaterial({
      color: '#EFB748',
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const orbitMat = new THREE.PointsMaterial({
      color: '#FFF0C2',
      size: 0.06,
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const trailMat = new THREE.MeshBasicMaterial({
      color: '#F9F4EE',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const cardMat = new THREE.MeshBasicMaterial({
      color: '#F9F4EE',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const checkMat = new THREE.MeshBasicMaterial({
      color: '#0E2A20',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    const shieldMat = new THREE.MeshBasicMaterial({
      color: '#DCE5DA',
      transparent: true,
      opacity: 0,
      depthWrite: false,
    });

    return {
      sphereGeo,
      haloGeo,
      rippleGeo,
      shieldGeo,
      cardGeo,
      trailGeo,
      checkBarShortGeo,
      checkBarLongGeo,
      orbitGeo,
      sphereMat,
      haloMat,
      rippleMat,
      orbitMat,
      trailMat,
      cardMat,
      checkMat,
      shieldMat,
    };
  }, [isSoftwareGl]);

  const trailSpecs = useMemo(() => buildTextTrailPositions(), []);

  useEffect(() => {
    sphereMatRef.current = resources.sphereMat;
    rippleMatRef.current = resources.rippleMat;
    orbitMatRef.current = resources.orbitMat;
    trailMatRef.current = resources.trailMat;
    cardMatRef.current = resources.cardMat;
    checkMatRef.current = resources.checkMat;
    shieldMatRef.current = resources.shieldMat;

    return () => {
      sphereMatRef.current = null;
      rippleMatRef.current = null;
      orbitMatRef.current = null;
      trailMatRef.current = null;
      cardMatRef.current = null;
      checkMatRef.current = null;
      shieldMatRef.current = null;

      resources.sphereGeo.dispose();
      resources.haloGeo.dispose();
      resources.rippleGeo.dispose();
      resources.shieldGeo.dispose();
      resources.cardGeo.dispose();
      resources.trailGeo.dispose();
      resources.checkBarShortGeo.dispose();
      resources.checkBarLongGeo.dispose();
      resources.orbitGeo.dispose();
      resources.sphereMat.dispose();
      resources.haloMat.dispose();
      resources.rippleMat.dispose();
      resources.orbitMat.dispose();
      resources.trailMat.dispose();
      resources.cardMat.dispose();
      resources.checkMat.dispose();
      resources.shieldMat.dispose();
    };
  }, [resources]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const root = rootRef.current;
    if (!root) return;

    const halfW = viewport.width * 0.5;
    const halfH = viewport.height * 0.5;
    const targetWorldX = THREE.MathUtils.clamp(
      targetRef.current.x * halfW,
      halfW - 1.35,
      halfW - 0.85,
    );
    const floatY = Math.sin(t * 1.6) * (activeState === 'hello' ? 0.08 : 0.045);
    const targetWorldY =
      THREE.MathUtils.clamp(
        targetRef.current.y * halfH,
        -halfH + 1.45,
        -halfH + 2.3,
      ) + floatY;

    root.position.x = THREE.MathUtils.damp(root.position.x, targetWorldX, 3.8, dt);
    root.position.y = THREE.MathUtils.damp(root.position.y, targetWorldY, 3.8, dt);

    const isWaiting = activeState === 'waiting';
    const pulseWave = isWaiting ? Math.sin(t * 4.2) * 0.5 + 0.5 : 0;
    const sphereMat = sphereMatRef.current;
    if (sphereMat) {
      sphereMat.uniforms.uTime.value = t;
      sphereMat.uniforms.uPulse.value = THREE.MathUtils.damp(
        sphereMat.uniforms.uPulse.value,
        pulseWave,
        6,
        dt,
      );
    }

    const targetScale = isWaiting ? 1 + pulseWave * 0.09 : 1;
    root.scale.x = THREE.MathUtils.damp(root.scale.x, targetScale, 5, dt);
    root.scale.y = THREE.MathUtils.damp(root.scale.y, targetScale, 5, dt);
    root.scale.z = THREE.MathUtils.damp(root.scale.z, targetScale, 5, dt);

    if (sphereRef.current) {
      const lookX =
        activeState === 'hello' ? targetRef.current.pointerY * 0.25 : 0;
      const lookY =
        activeState === 'hello' ? targetRef.current.pointerX * 0.35 : t * 0.22;
      sphereRef.current.rotation.x = THREE.MathUtils.damp(
        sphereRef.current.rotation.x,
        lookX,
        4,
        dt,
      );
      sphereRef.current.rotation.y = THREE.MathUtils.damp(
        sphereRef.current.rotation.y,
        lookY,
        4,
        dt,
      );
    }

    const rippleMat = rippleMatRef.current;
    if (rippleMat) {
      rippleMat.opacity = THREE.MathUtils.damp(
        rippleMat.opacity,
        activeState === 'listening' ? 0.55 : 0,
        4.5,
        dt,
      );
    }
    if (rippleGroupRef.current) {
      rippleGroupRef.current.children.forEach((child, idx) => {
        const phase = (t * 0.9 + idx * 0.33) % 1;
        const scale = 0.92 + phase * 1.15;
        child.scale.set(scale, scale, 1);
      });
    }

    const orbitMat = orbitMatRef.current;
    if (orbitMat) {
      orbitMat.opacity = THREE.MathUtils.damp(
        orbitMat.opacity,
        activeState === 'thinking' ? 0.92 : 0,
        4.5,
        dt,
      );
    }
    if (orbitRef.current) {
      orbitRef.current.rotation.y += dt * 1.15;
      orbitRef.current.rotation.z = Math.sin(t * 0.8) * 0.22;
    }

    const trailMat = trailMatRef.current;
    if (trailMat) {
      trailMat.opacity = THREE.MathUtils.damp(
        trailMat.opacity,
        activeState === 'drafting' ? 0.65 : 0,
        4.5,
        dt,
      );
    }
    if (trailGroupRef.current) {
      trailGroupRef.current.children.forEach((child, idx) => {
        const spec = trailSpecs[idx];
        child.position.x = -0.62 + Math.sin(t * 1.8 + spec.phase) * 0.08;
      });
    }

    const cardMat = cardMatRef.current;
    if (cardMat) {
      cardMat.opacity = THREE.MathUtils.damp(
        cardMat.opacity,
        isWaiting ? 0.86 : 0,
        4.5,
        dt,
      );
    }
    if (cardGroupRef.current) {
      cardGroupRef.current.position.y = 0.04 + Math.sin(t * 2.2) * 0.03;
      cardGroupRef.current.rotation.z = -0.06 + Math.sin(t * 1.3) * 0.02;
    }

    const checkMat = checkMatRef.current;
    if (checkMat) {
      checkMat.opacity = THREE.MathUtils.damp(
        checkMat.opacity,
        activeState === 'done' ? 0.95 : 0,
        5,
        dt,
      );
    }
    if (checkGroupRef.current) {
      const s = activeState === 'done' ? 1 : 0.7;
      checkGroupRef.current.scale.x = THREE.MathUtils.damp(
        checkGroupRef.current.scale.x,
        s,
        6,
        dt,
      );
      checkGroupRef.current.scale.y = THREE.MathUtils.damp(
        checkGroupRef.current.scale.y,
        s,
        6,
        dt,
      );
    }

    const shieldMat = shieldMatRef.current;
    if (shieldMat) {
      shieldMat.opacity = THREE.MathUtils.damp(
        shieldMat.opacity,
        activeState === 'locked' ? 0.78 : 0,
        4.5,
        dt,
      );
    }
    if (shieldRef.current) {
      shieldRef.current.rotation.y += dt * 0.65;
      shieldRef.current.rotation.x = 0.35 + Math.sin(t * 0.7) * 0.12;
    }
  });

  return (
    <group ref={rootRef} position={[3.2, -1.6, 0]}>
      <mesh geometry={resources.haloGeo} material={resources.haloMat} />
      <mesh
        ref={sphereRef}
        geometry={resources.sphereGeo}
        material={resources.sphereMat}
      />
      <group ref={rippleGroupRef}>
        <mesh geometry={resources.rippleGeo} material={resources.rippleMat} />
        <mesh geometry={resources.rippleGeo} material={resources.rippleMat} />
        <mesh geometry={resources.rippleGeo} material={resources.rippleMat} />
      </group>
      <points
        ref={orbitRef}
        geometry={resources.orbitGeo}
        material={resources.orbitMat}
      />
      <group ref={trailGroupRef}>
        {trailSpecs.map((spec, idx) => (
          <mesh
            key={idx}
            geometry={resources.trailGeo}
            material={resources.trailMat}
            position={[-0.62, spec.y, 0.05]}
            scale={[spec.w, 1, 1]}
          />
        ))}
      </group>
      <group ref={cardGroupRef} position={[-0.66, 0.04, 0.1]}>
        <mesh geometry={resources.cardGeo} material={resources.cardMat} />
      </group>
      <group ref={checkGroupRef} position={[0, 0, 0.35]}>
        <mesh
          geometry={resources.checkBarShortGeo}
          material={resources.checkMat}
          position={[-0.075, -0.025, 0]}
          rotation={[0, 0, -Math.PI / 4]}
        />
        <mesh
          geometry={resources.checkBarLongGeo}
          material={resources.checkMat}
          position={[0.045, 0.015, 0]}
          rotation={[0, 0, Math.PI / 4]}
        />
      </group>
      <mesh
        ref={shieldRef}
        geometry={resources.shieldGeo}
        material={resources.shieldMat}
      />
    </group>
  );
}

class AgentErrorBoundary extends Component<
  { children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function AgentCanvas({
  activeState,
  paused,
  isSoftwareGl,
  targetRef,
}: AgentCanvasProps) {
  return (
    <AgentErrorBoundary>
      <Canvas
        dpr={isSoftwareGl ? 1 : [1, 1.5]}
        frameloop={paused ? 'demand' : 'always'}
        camera={{ position: [0, 0, 6], fov: 42, near: 0.1, far: 30 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'low-power',
        }}
        className="h-full w-full"
      >
        <AgentSphereScene
          activeState={activeState}
          isSoftwareGl={isSoftwareGl}
          targetRef={targetRef}
        />
      </Canvas>
    </AgentErrorBoundary>
  );
}
