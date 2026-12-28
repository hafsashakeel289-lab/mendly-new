'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  registerGsapPlugins,
  ScrollTrigger,
} from '@/components/motion/gsap-register';
import { useReducedMotion } from '@/components/motion/use-reduced-motion';
import {
  SparklesIcon,
  type SparklesIconHandle,
} from '@/components/ui/sparkles';
import { agentContent, type AgentState } from '@/content/agent';

const VALID_STATES: AgentState[] = [
  'hello',
  'listening',
  'thinking',
  'drafting',
  'waiting',
  'done',
  'locked',
];

const BUBBLE_DURATION_MS = 4000;
const SPARKLE_RESET_MS = 3100;

function isAgentState(value: string | undefined): value is AgentState {
  return Boolean(value && VALID_STATES.includes(value as AgentState));
}

export function MendlyAgent() {
  const prefersReduced = useReducedMotion();
  const [hidden, setHidden] = useState(false);
  const [ready, setReady] = useState(false);
  const [activeState, setActiveState] = useState<AgentState>('hello');
  const [bubbleVisible, setBubbleVisible] = useState(false);

  const iconRef = useRef<SparklesIconHandle>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const sparkleResetTimerRef = useRef<number | null>(null);
  const activeStateRef = useRef<AgentState>('hello');

  const clearTimers = useCallback(() => {
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current);
      bubbleTimerRef.current = null;
    }
    if (sparkleResetTimerRef.current !== null) {
      window.clearTimeout(sparkleResetTimerRef.current);
      sparkleResetTimerRef.current = null;
    }
  }, []);

  const playSparkleOnce = useCallback(() => {
    if (prefersReduced) {
      return;
    }
    iconRef.current?.startAnimation();
    if (sparkleResetTimerRef.current !== null) {
      window.clearTimeout(sparkleResetTimerRef.current);
    }
    sparkleResetTimerRef.current = window.setTimeout(() => {
      iconRef.current?.stopAnimation();
      sparkleResetTimerRef.current = null;
    }, SPARKLE_RESET_MS);
  }, [prefersReduced]);

  const showBubbleTemporarily = useCallback(() => {
    setBubbleVisible(true);
    if (bubbleTimerRef.current !== null) {
      window.clearTimeout(bubbleTimerRef.current);
    }
    bubbleTimerRef.current = window.setTimeout(() => {
      setBubbleVisible(false);
      bubbleTimerRef.current = null;
    }, BUBBLE_DURATION_MS);
  }, []);

  const triggerSectionState = useCallback(
    (nextState: AgentState) => {
      if (activeStateRef.current === nextState) {
        return;
      }
      activeStateRef.current = nextState;
      setActiveState(nextState);
      playSparkleOnce();
      showBubbleTemporarily();
    },
    [playSparkleOnce, showBubbleTemporarily],
  );

  // Restore saved visibility preference after mount (non-blocking)
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        if (window.localStorage.getItem(agentContent.storageKey) === '1') {
          setHidden(true);
        }
      } catch {
        // Ignore storage errors in restricted contexts
      }
      setReady(true);
    }, 250);

    return () => {
      window.clearTimeout(timer);
    };
  }, []);

  // Show the initial greeting bubble once when revealed, then hide after 4 seconds
  useEffect(() => {
    if (!ready || hidden) {
      return;
    }
    const timer = window.setTimeout(() => {
      showBubbleTemporarily();
    }, 350);

    return () => {
      window.clearTimeout(timer);
      clearTimers();
    };
  }, [ready, hidden, showBubbleTemporarily, clearTimers]);

  // Trigger sparkle once and show cream bubble for 4s when a new section enters view
  useEffect(() => {
    if (!ready || hidden) {
      return;
    }

    registerGsapPlugins();
    const anchors = Array.from(
      document.querySelectorAll<HTMLElement>('[data-agent-state]'),
    );
    if (!anchors.length) {
      return;
    }

    const triggers = anchors.map((anchor) => {
      const stateName = anchor.dataset.agentState;
      const activate = () => {
        if (isAgentState(stateName)) {
          triggerSectionState(stateName);
        }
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
  }, [ready, hidden, triggerSectionState]);

  // Clean up any timers on unmount
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  const toggleHidden = () => {
    const next = !hidden;
    if (next) {
      clearTimers();
      setBubbleVisible(false);
    }
    setHidden(next);
    try {
      window.localStorage.setItem(agentContent.storageKey, next ? '1' : '0');
    } catch {
      // Ignore storage errors
    }
  };

  const handleIconClick = () => {
    playSparkleOnce();
    showBubbleTemporarily();
  };

  const handleIconEnterOrFocus = () => {
    playSparkleOnce();
  };

  const handleIconLeaveOrBlur = () => {
    if (prefersReduced) {
      return;
    }
    if (sparkleResetTimerRef.current !== null) {
      window.clearTimeout(sparkleResetTimerRef.current);
      sparkleResetTimerRef.current = null;
    }
    iconRef.current?.stopAnimation();
  };

  if (!ready) {
    return null;
  }

  const copy = agentContent.states[activeState];

  return (
    <div className="pointer-events-none fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
      {!hidden ? (
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={
            prefersReduced
              ? { duration: 0 }
              : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
          }
          className="flex flex-col items-end gap-2"
        >
          {/* Keep Hide Mendly control accessible right above the icon without moving the circle off bottom-6 right-6 */}
          <button
            type="button"
            onClick={toggleHidden}
            aria-pressed={hidden}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[#F9F4EE]/18 bg-[#0E2A20]/88 px-2.5 py-1 text-[10px] font-medium text-[#F9F4EE]/88 shadow-[0_2px_10px_-2px_rgba(4,14,10,0.3)] transition-colors hover:border-[#EFB748]/55 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
          >
            <EyeOff className="h-3 w-3" aria-hidden="true" />
            <span>{agentContent.hideLabel}</span>
          </button>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Small, cream, one-line bubble beside the icon; fades in and hides after 4s */}
            <AnimatePresence mode="wait">
              {bubbleVisible ? (
                <motion.p
                  key={activeState}
                  aria-hidden="true"
                  initial={
                    prefersReduced ? { opacity: 1 } : { opacity: 0, x: 6 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  exit={
                    prefersReduced ? { opacity: 0 } : { opacity: 0, x: 4 }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="pointer-events-none max-w-[calc(100vw-112px)] truncate rounded-full border border-[#0E2A20]/12 bg-[#F9F4EE] px-3.5 py-2 text-xs font-medium leading-none text-[#0E2A20] shadow-[0_6px_18px_-6px_rgba(14,42,32,0.28)] sm:max-w-none sm:whitespace-nowrap"
                >
                  {copy.bubble}
                </motion.p>
              ) : null}
            </AnimatePresence>

            {/* 48px desktop (44px mobile) real button with Lucide Animated Sparkles icon */}
            <button
              type="button"
              onClick={handleIconClick}
              onMouseEnter={handleIconEnterOrFocus}
              onMouseLeave={handleIconLeaveOrBlur}
              onFocus={handleIconEnterOrFocus}
              onBlur={handleIconLeaveOrBlur}
              aria-label={agentContent.buttonLabel}
              className="pointer-events-auto flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#EFB748]/35 bg-[#14362A] text-[#EFB748] shadow-[0_6px_18px_-6px_rgba(4,14,10,0.45)] transition-colors hover:border-[#EFB748]/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748] sm:h-12 sm:w-12"
            >
              <SparklesIcon
                ref={iconRef}
                size={22}
                aria-hidden="true"
                className="flex h-[22px] w-[22px] items-center justify-center text-[#EFB748]"
              />
            </button>
          </div>
        </motion.div>
      ) : (
        <button
          type="button"
          onClick={toggleHidden}
          aria-pressed={hidden}
          className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-[#F9F4EE]/20 bg-[#0E2A20]/92 px-3 py-1.5 text-[11px] font-medium text-[#F9F4EE] shadow-[var(--shadow-soft-sm)] transition-colors hover:border-[#EFB748]/60 hover:text-[#EFB748] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#EFB748]"
        >
          <Eye className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{agentContent.showLabel}</span>
        </button>
      )}
    </div>
  );
}
