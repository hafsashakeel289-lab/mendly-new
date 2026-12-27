'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

function buildParticleBuffers(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const gold = new THREE.Color('#EFB748');
  const sage = new THREE.Color('#DCE5DA');
  const forest = new THREE.Color('#4B7D65');

  let seed = 4219;
  const nextRand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (nextRand() - 0.5) * 14;
    positions[i * 3 + 1] = (nextRand() - 0.5) * 8;
    positions[i * 3 + 2] = (nextRand() - 0.5) * 5;

    const pick = nextRand();
    const color = pick > 0.65 ? gold : pick > 0.3 ? sage : forest;
    colors[i * 3] = color.r;
    colors[i * 3 + 1] = color.g;
    colors[i * 3 + 2] = color.b;
  }

  return { positions, colors };
}

function ParticlePoints({ count }: { count: number }) {
  const pointsRef = useRef<THREE.Points>(null);

  const { geometry, material } = useMemo(() => {
    const { positions, colors } = buildParticleBuffers(count);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const mat = new THREE.PointsMaterial({
      size: 0.048,
      vertexColors: true,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      sizeAttenuation: true,
    });

    return { geometry: geo, material: mat };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y += delta * 0.018;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.08) * 0.04;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}

function ParticlesCanvas({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  return (
    <Canvas
      dpr={isSoftwareGl ? 1 : [1, 1.5]}
      camera={{ position: [0, 0, 6], fov: 50, near: 0.1, far: 30 }}
      gl={{
        antialias: false,
        alpha: true,
        powerPreference: 'low-power',
      }}
      className="h-full w-full"
    >
      <ParticlePoints count={isSoftwareGl ? 42 : 78} />
    </Canvas>
  );
}

class ParticlesErrorBoundary extends Component<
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

const LazyParticlesCanvas = dynamic(() => Promise.resolve(ParticlesCanvas), {
  ssr: false,
});

export function HeroParticles() {
  const prefersReduced = useReducedMotion();
  const [webGl, setWebGl] = useState<{
    ready: boolean;
    supported: boolean;
    isSoftwareGl: boolean;
  }>({ ready: false, supported: false, isSoftwareGl: false });

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        if (!gl) {
          setWebGl({ ready: true, supported: false, isSoftwareGl: false });
          return;
        }
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        const isSoftwareGl =
          /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        setWebGl({ ready: true, supported: true, isSoftwareGl });
      } catch {
        setWebGl({ ready: true, supported: false, isSoftwareGl: false });
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced]);

  if (prefersReduced || !webGl.ready || !webGl.supported) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-85"
    >
      <ParticlesErrorBoundary>
        <LazyParticlesCanvas isSoftwareGl={webGl.isSoftwareGl} />
      </ParticlesErrorBoundary>
    </div>
  );
}
