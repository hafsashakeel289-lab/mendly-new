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

const VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT = `
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec3 uNight;
  uniform vec3 uForest;
  uniform vec3 uGold;
  varying vec2 vUv;

  float wave(vec2 p, float t) {
    return sin(p.x * 3.1 + t) * cos(p.y * 2.4 - t * 0.8) * 0.5 + 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 mouseOffset = (uMouse - 0.5) * 0.14;
    float w1 = wave(uv + mouseOffset, uTime * 0.35);
    float w2 = wave(uv * 1.6 - mouseOffset * 0.7, -uTime * 0.25);

    vec3 col = mix(uNight, uForest, smoothstep(0.25, 0.85, w1) * 0.72);
    float goldBand = smoothstep(0.66, 0.96, w1 * 0.6 + w2 * 0.4);
    col = mix(col, uGold, goldBand * 0.14);

    float vignette = smoothstep(0.95, 0.15, distance(uv, vec2(0.5, 0.38)));
    gl_FragColor = vec4(col, 0.55 * vignette);
  }
`;

function AuroraPlane({
  mouseRef,
}: {
  mouseRef: React.RefObject<{ x: number; y: number }>;
}) {
  const matRef = useRef<THREE.ShaderMaterial | null>(null);

  const { geometry, material } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(2, 2);
    const mat = new THREE.ShaderMaterial({
      vertexShader: VERTEX,
      fragmentShader: FRAGMENT,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uNight: { value: new THREE.Color('#0E2A20') },
        uForest: { value: new THREE.Color('#224F3B') },
        uGold: { value: new THREE.Color('#EFB748') },
      },
    });
    return { geometry: geo, material: mat };
  }, []);

  useEffect(() => {
    matRef.current = material;
    return () => {
      matRef.current = null;
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame((state, rawDelta) => {
    const mat = matRef.current;
    if (!mat) return;
    const dt = Math.min(rawDelta, 0.05);
    mat.uniforms.uTime.value = state.clock.elapsedTime;
    const target = mouseRef.current;
    mat.uniforms.uMouse.value.x = THREE.MathUtils.damp(
      mat.uniforms.uMouse.value.x,
      target.x,
      3,
      dt,
    );
    mat.uniforms.uMouse.value.y = THREE.MathUtils.damp(
      mat.uniforms.uMouse.value.y,
      target.y,
      3,
      dt,
    );
  });

  return <mesh geometry={geometry} material={material} />;
}

class ShaderBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export function ShaderAurora({ className }: { className?: string }) {
  const prefersReduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });
  const [glState, setGlState] = useState({ ready: false, ok: false, paused: false });

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      if (prefersReduced || window.innerWidth < 900) {
        setGlState({ ready: true, ok: false, paused: true });
        return;
      }
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) {
          setGlState({ ready: true, ok: false, paused: true });
          return;
        }
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        setGlState({ ready: true, ok: true, paused: document.hidden });
      } catch {
        setGlState({ ready: true, ok: false, paused: true });
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  useEffect(() => {
    if (!glState.ok || !wrapRef.current) return;

    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        setGlState((prev) =>
          prev.paused === (!visible || document.hidden)
            ? prev
            : { ...prev, paused: !visible || document.hidden },
        );
      },
      { threshold: 0 },
    );

    const onVisibility = () => {
      setGlState((prev) => ({ ...prev, paused: document.hidden }));
    };

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      mouseRef.current.x = e.clientX / window.innerWidth;
      mouseRef.current.y = 1 - e.clientY / window.innerHeight;
    };

    io.observe(wrapRef.current);
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('pointermove', onPointer, { passive: true });
    return () => {
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('pointermove', onPointer);
    };
  }, [glState.ok]);

  if (prefersReduced || !glState.ready || !glState.ok) return null;

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-0 -z-10 hidden min-[900px]:block',
        className,
      )}
    >
      <ShaderBoundary>
        <Canvas
          dpr={[1, 1.5]}
          frameloop={glState.paused ? 'demand' : 'always'}
          gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
          className="h-full w-full"
        >
          <AuroraPlane mouseRef={mouseRef} />
        </Canvas>
      </ShaderBoundary>
    </div>
  );
}