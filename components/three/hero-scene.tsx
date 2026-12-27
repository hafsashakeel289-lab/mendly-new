'use client';

import dynamic from 'next/dynamic';
import { Component, useEffect, useState, type ReactNode } from 'react';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';

const ArchitecturalSculpture = dynamic(
  () => import('./architectural-sculpture'),
  {
    ssr: false,
  },
);

function HeroFallbackVisual({ label }: { label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-lg border border-[#F9F4EE]/12 bg-[#143528]/55"
    >
      <svg
        viewBox="0 0 420 340"
        fill="none"
        className="h-auto w-[82%] max-w-[380px]"
        aria-hidden="true"
      >
        <path
          d="M 110 245 L 110 135 L 210 62 L 310 135 L 310 245 Z"
          stroke="#EFB748"
          strokeWidth="2.5"
        />
        <rect
          x="148"
          y="128"
          width="112"
          height="136"
          rx="4"
          fill="#F9F4EE"
          stroke="#DCE5DA"
        />
        <rect x="166" y="152" width="46" height="6" fill="#EFB748" />
        <rect x="166" y="172" width="76" height="4" fill="#C5D1C3" />
        <rect x="166" y="186" width="66" height="4" fill="#C5D1C3" />
        <rect x="166" y="200" width="72" height="4" fill="#C5D1C3" />
        <rect x="166" y="232" width="38" height="10" fill="#EFB748" />
        <circle
          cx="266"
          cy="226"
          r="24"
          fill="#224F3B"
          stroke="#EFB748"
          strokeWidth="2.5"
        />
        <line
          x1="70"
          y1="264"
          x2="350"
          y2="264"
          stroke="#DCE5DA"
          strokeOpacity="0.4"
          strokeWidth="1.5"
        />
      </svg>
    </div>
  );
}

class SceneErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface HeroSceneProps {
  fallbackLabel: string;
}

export function HeroScene({ fallbackLabel }: HeroSceneProps) {
  const prefersReduced = useReducedMotion();
  const [webGlState, setWebGlState] = useState<{
    ready: boolean;
    supported: boolean;
    isSoftwareGl: boolean;
  }>({ ready: false, supported: false, isSoftwareGl: false });

  useEffect(() => {
    let cancelled = false;
    const rafId = window.requestAnimationFrame(() => {
      if (cancelled) return;
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
        if (!gl) {
          setWebGlState({ ready: true, supported: false, isSoftwareGl: false });
          return;
        }

        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const rendererName = String(gl.getParameter(param) || '');
        const isSoftwareGl =
          /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
            rendererName,
          );
        gl.getExtension('WEBGL_lose_context')?.loseContext();

        setWebGlState({ ready: true, supported: true, isSoftwareGl });
      } catch {
        setWebGlState({ ready: true, supported: false, isSoftwareGl: false });
      }
    });

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const fallback = <HeroFallbackVisual label={fallbackLabel} />;

  if (!webGlState.ready || !webGlState.supported) {
    return fallback;
  }

  return (
    <div
      className="relative h-full w-full"
      aria-label={fallbackLabel}
      role="img"
    >
      <SceneErrorBoundary fallback={fallback}>
        <ArchitecturalSculpture
          reducedMotion={prefersReduced}
          isSoftwareGl={webGlState.isSoftwareGl}
        />
      </SceneErrorBoundary>
    </div>
  );
}
