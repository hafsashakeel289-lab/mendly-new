'use client';

import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import { cn } from '@/lib/utils';

interface OrbSphereProps {
  className?: string;
  size?: 'md' | 'lg';
}

function buildFibonacciSphere(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);
  const gold = new THREE.Color('#EFB748');
  const sage = new THREE.Color('#DCE5DA');
  const forest = new THREE.Color('#4B7D65');
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));

  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = goldenAngle * i;

    positions[i * 3] = Math.cos(theta) * r * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = Math.sin(theta) * r * radius;

    const c = i % 5 === 0 ? gold : i % 2 === 0 ? sage : forest;
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  return { positions, colors };
}

function OrbMesh({
  pointerRef,
}: {
  pointerRef: React.RefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const assets = useMemo(() => {
    const { positions, colors } = buildFibonacciSphere(850, 1.45);
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    pointsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const pointsMat = new THREE.PointsMaterial({
      size: 0.036,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      sizeAttenuation: true,
    });

    const coreGeo = new THREE.SphereGeometry(0.95, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: '#224F3B',
      transparent: true,
      opacity: 0.34,
      depthWrite: false,
    });

    const ringGeo = new THREE.TorusGeometry(1.56, 0.008, 12, 72);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#EFB748',
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
    });

    return { pointsGeo, pointsMat, coreGeo, coreMat, ringGeo, ringMat };
  }, []);

  useEffect(() => {
    return () => {
      assets.pointsGeo.dispose();
      assets.pointsMat.dispose();
      assets.coreGeo.dispose();
      assets.coreMat.dispose();
      assets.ringGeo.dispose();
      assets.ringMat.dispose();
    };
  }, [assets]);

  useFrame((state, rawDelta) => {
    const group = groupRef.current;
    if (!group) return;
    const dt = Math.min(rawDelta, 0.05);
    const t = state.clock.elapsedTime;
    const ptr = pointerRef.current;

    group.rotation.y += dt * 0.22;
    group.rotation.x = THREE.MathUtils.damp(
      group.rotation.x,
      ptr.y * 0.28 + Math.sin(t * 0.4) * 0.08,
      3.5,
      dt,
    );
    group.rotation.z = THREE.MathUtils.damp(group.rotation.z, -ptr.x * 0.18, 3.5, dt);
    const breathe = 1 + Math.sin(t * 1.1) * 0.025;
    group.scale.setScalar(breathe);
  });

  return (
    <group ref={groupRef}>
      <mesh geometry={assets.coreGeo} material={assets.coreMat} />
      <points geometry={assets.pointsGeo} material={assets.pointsMat} />
      <mesh
        geometry={assets.ringGeo}
        material={assets.ringMat}
        rotation={[Math.PI / 2.6, 0.2, 0]}
      />
    </group>
  );
}

class OrbErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function StaticOrbFallback({ size }: { size: 'md' | 'lg' }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        'mx-auto rounded-full blur-md',
        size === 'lg' ? 'h-48 w-48' : 'h-32 w-32',
      )}
      style={{
        backgroundImage:
          'radial-gradient(circle at 38% 35%, rgba(239, 183, 72, 0.65), rgba(34, 79, 59, 0.55) 55%, transparent 76%)',
      }}
    />
  );
}

export function MendlyOrbSphere({ className, size = 'lg' }: OrbSphereProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef({ x: 0, y: 0 });
  const [state, setState] = useState({
    ready: false,
    use3d: false,
    paused: false,
  });

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      if (prefersReduced || window.innerWidth < 900) {
        setState({ ready: true, use3d: false, paused: true });
        return;
      }
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) {
          setState({ ready: true, use3d: false, paused: true });
          return;
        }
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        setState({ ready: true, use3d: true, paused: document.hidden });
      } catch {
        setState({ ready: true, use3d: false, paused: true });
      }
    });

    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  useEffect(() => {
    if (!state.use3d || !containerRef.current) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setState((prev) =>
          prev.paused === (!visible || document.hidden)
            ? prev
            : { ...prev, paused: !visible || document.hidden },
        );
      },
      { threshold: 0 },
    );

    const onVisibility = () => {
      setState((prev) => ({ ...prev, paused: document.hidden }));
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    io.observe(containerRef.current);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [state.use3d]);

  const dim = size === 'lg' ? 'h-64 w-64 sm:h-72 sm:w-72' : 'h-44 w-44';
  const fallback = <StaticOrbFallback size={size} />;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn('relative mx-auto flex items-center justify-center', dim, className)}
    >
      {!state.ready || !state.use3d ? (
        fallback
      ) : (
        <OrbErrorBoundary fallback={fallback}>
          <Canvas
            dpr={[1, 1.5]}
            frameloop={state.paused ? 'demand' : 'always'}
            camera={{ position: [0, 0, 4.2], fov: 40, near: 0.1, far: 20 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }}
            className="h-full w-full"
          >
            <OrbMesh pointerRef={pointerRef} />
          </Canvas>
        </OrbErrorBoundary>
      )}
    </div>
  );
}