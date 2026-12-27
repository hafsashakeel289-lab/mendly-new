'use client';

import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';
import { Check, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import {
  registerGsapPlugins,
  ScrollTrigger,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import type { AgentTarget } from '@/components/three/agent-canvas';
import { agentContent, type AgentState } from '@/content/agent';

const DynamicAgentCanvas = dynamic(
  () => import('@/components/three/agent-canvas').then((m) => m.AgentCanvas),
  { ssr: false },
);

interface CapabilityState {
  ready: boolean;
  use3d: boolean;
  isSoftwareGl: boolean;
}

const DEFAULT_STATES: AgentState[] = [
  'hello',
  'listening',
  'thinking',
  'drafting',
  'waiting',
  'done',
  'locked',
];

function isAgentState(value: string | undefined): value is AgentState {
  return Boolean(value && DEFAULT_STATES.includes(value as AgentState));
}

export function MendlyAgent() {
  const prefersReduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [deferredReady, setDeferredReady] = useState(false);
  const [tabHidden, setTabHidden] = useState(false);
  const [activeState, setActiveState] = useState<AgentState>('hello');
  const [capability, setCapability] = useState<CapabilityState>({
    ready: false,
    use3d: false,
    isSoftwareGl: false,
  });

  const targetRef = useRef<AgentTarget>({
    x: agentContent.states.hello.anchorOffsetX,
    y: agentContent.states.hello.anchorOffsetY,
    pointerX: 0,
    pointerY: 0,
  });

  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(agentContent.storageKey) === '1') {
          setHidden(true);
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setDeferredReady(true);
    }, 450);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!deferredReady) return;

    const rafId = window.requestAnimationFrame(() => {
      const isPhone = window.innerWidth < 768;
      const cores = navigator.hardwareConcurrency ?? 4;
      const isWeakDevice = cores <= 2;

      if (prefersReduced || isPhone || isWeakDevice) {
        setCapability({ ready: true, use3d: false, isSoftwareGl: false });
        return;
      }

      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) {
          setCapability({ ready: true, use3d: false, isSoftwareGl: false });
          return;
        }
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        const isSoftwareGl =
          /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        setCapability({ ready: true, use3d: true, isSoftwareGl });
      } catch {
        setCapability({ ready: true, use3d: false, isSoftwareGl: false });
      }
    });

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [deferredReady, prefersReduced]);

  useEffect(() => {
    const onVisibility = () => {
      setTabHidden(document.hidden);
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  useEffect(() => {
    if (hidden || !capability.use3d || tabHidden) return;

    const onPointerMove = (event: PointerEvent) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);
      targetRef.current.pointerX = nx;
      targetRef.current.pointerY = ny;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [hidden, capability.use3d, tabHidden]);

  useEffect(() => {
    if (!deferredReady || hidden) return;

    registerGsapPlugins();
    const anchors = Array.from(
      document.querySelectorAll<HTMLElement>('[data-agent-state]'),
    );
    if (!anchors.length) return;

    const triggers = anchors.map((anchor) => {
      const stateName = anchor.dataset.agentState;
      const activate = () => {
        if (!isAgentState(stateName)) return;
        setActiveState(stateName);
        targetRef.current.x = agentContent.states[stateName].anchorOffsetX;
        targetRef.current.y = agentContent.states[stateName].anchorOffsetY;
      };

      return ScrollTrigger.create({
        trigger: anchor,
        start: 'top 55%',
        end: 'bottom 45%',
        onEnter: activate,
        onEnterBack: activate,
      });
    });

    return () => {
      triggers.forEach((st) => st.kill());
    };
  }, [deferredReady, hidden]);

  const toggleHidden = () => {
    const next = !hidden;
    setHidden(next);
    try {
      window.localStorage.setItem(agentContent.storageKey, next ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  };

  if (!deferredReady) {
    return null;
  }

  const copy = agentContent.states[activeState];

  return (
    <>
      {!hidden ? (
        <>
          {capability.ready && capability.use3d ? (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-20"
            >
              <DynamicAgentCanvas
                activeState={activeState}
                paused={tabHidden}
                isSoftwareGl={capability.isSoftwareGl}
                targetRef={targetRef}
              />
            </div>
          ) : (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed bottom-16 right-6 z-20 flex h-8 w-8 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full bg-[#EFB748]/25" />
              <span className="h-3.5 w-3.5 rounded-full bg-[#EFB748] shadow-[0_0_16px_rgba(239,183,72,0.75)]" />
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none fixed bottom-[4.75rem] right-24 z-30 hidden max-w-[230px] rounded-[16px] border border-[#EFB748]/35 bg-[#0E2A20]/94 px-3.5 py-2.5 text-xs leading-snug text-[#F9F4EE] shadow-[var(--shadow-soft-dark)] transition-opacity duration-300 md:block"
          >
            <div className="flex items-start gap-2">
              {activeState === 'done' ? (
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFB748]" />
              ) : activeState === 'locked' ? (
                <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#EFB748]" />
              ) : (
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#EFB748]" />
              )}
              <div>
                <p>{copy.bubble}</p>
                {activeState === 'waiting' ? (
                  <div className="mt-2 rounded-[10px] border border-[#F9F4EE]/14 bg-[#123326] px-2.5 py-1.5 text-[11px] text-[#DCE5DA]">
                    <p className="font-medium text-[#EFB748]">
                      {agentContent.waitingCard.title}
                    </p>
                    <p>{agentContent.waitingCard.detail}</p>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </>
      ) : null}

      <button
        type="button"
        onClick={toggleHidden}
        aria-pressed={hidden}
        className="fixed bottom-4 right-5 z-40 inline-flex items-center gap-1.5 rounded-full border border-[#F9F4EE]/20 bg-[#0E2A20]/92 px-3 py-1.5 text-[11px] font-medium text-[#F9F4EE] shadow-[var(--shadow-soft-sm)] transition-colors hover:border-[#EFB748]/60 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
      >
        {hidden ? (
          <>
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{agentContent.showLabel}</span>
          </>
        ) : (
          <>
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{agentContent.hideLabel}</span>
          </>
        )}
      </button>
    </>
  );
}
