'use client';

import { useCallback, useEffect, useLayoutEffect, useRef } from 'react';
import type { EraId, StoryScene } from '@/data/works/viet-nam-su-luoc/types';
import {
  type HistorySyncMode,
  LAST_SCENE_STORAGE_KEY,
} from '@/hooks/useActiveScene';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const ERA_ORDER: EraId[] = ['era-1', 'era-2', 'era-3', 'era-4', 'era-5'];
const STEPPER_MIN_WIDTH = 1024;
const INNER_BOUNDARY_COOLDOWN_MS = 350;
const INTERACTIVE_KEY_SELECTOR =
  'button, a, input, textarea, select, [role="tab"], [role="slider"], [contenteditable="true"]';

export interface EraTransitionEvent {
  fromEraId: EraId;
  toEraId: EraId;
  direction: 'forward' | 'backward';
  targetSceneId: string;
}

export interface StepToSceneOptions {
  instant?: boolean;
  skipEraFlip?: boolean;
  historyMode?: HistorySyncMode;
}

interface UseSceneStepperOptions {
  allScenes: StoryScene[];
  currentEraScenes: StoryScene[];
  activeEraId: EraId;
  activeSceneId: string;
  setActiveEraId: (eraId: EraId) => void;
  setActiveSceneId: (id: string) => void;
  suppressObserverFor: (ms: number) => void;
  syncUrlHash?: (sceneId: string, mode?: HistorySyncMode) => void;
  onEraTransition?: (event: EraTransitionEvent) => void;
  disabled?: boolean;
}

export function useSceneStepper({
  allScenes,
  currentEraScenes,
  activeEraId,
  activeSceneId,
  setActiveEraId,
  setActiveSceneId,
  suppressObserverFor,
  syncUrlHash,
  onEraTransition,
  disabled = false,
}: UseSceneStepperOptions) {
  const lockUntilRef = useRef<number>(0);
  const lastInnerScrollAtRef = useRef<number>(0);
  const lastWheelAtRef = useRef<number>(0);
  const lastStepAtRef = useRef<number>(0);
  const prevAbsDeltaRef = useRef<number>(0);
  const animRafRef = useRef<number | null>(null);
  const activeIdRef = useRef<string>(activeSceneId);
  const activeEraIdRef = useRef<EraId>(activeEraId);
  const currentEraScenesRef = useRef<StoryScene[]>(currentEraScenes);
  const onEraTransitionRef = useRef(onEraTransition);
  const syncUrlHashRef = useRef(syncUrlHash);
  const pendingScrollRef = useRef<{ sceneId: string; instant: boolean } | null>(null);

  useEffect(() => {
    onEraTransitionRef.current = onEraTransition;
  }, [onEraTransition]);

  useEffect(() => {
    syncUrlHashRef.current = syncUrlHash;
  }, [syncUrlHash]);

  useEffect(() => {
    activeIdRef.current = activeSceneId;
  }, [activeSceneId]);

  useEffect(() => {
    activeEraIdRef.current = activeEraId;
  }, [activeEraId]);

  useEffect(() => {
    currentEraScenesRef.current = currentEraScenes;
  }, [currentEraScenes]);

  const cancelAnimation = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
  }, []);

  const performDomScroll = useCallback(
    (sceneId: string, instant: boolean) => {
      const el = document.querySelector<HTMLElement>(`section[data-scene-id="${sceneId}"]`);
      if (!el) return;

      const isFirstInRenderedEra = currentEraScenesRef.current[0]?.id === sceneId;
      let targetY = 0;

      if (!isFirstInRenderedEra) {
        const headerHeight =
          document.querySelector('header')?.getBoundingClientRect().height ?? 120;
        const rawTop = el.getBoundingClientRect().top + window.scrollY - headerHeight;
        targetY = Math.max(0, Math.round(rawTop));
      }

      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      cancelAnimation();

      if (instant || reduced) {
        suppressObserverFor(350);
        window.scrollTo(0, targetY);
        return;
      }

      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 2) {
        suppressObserverFor(250);
        window.scrollTo(0, targetY);
        return;
      }

      suppressObserverFor(650);
      const duration = 520;
      const startTime = performance.now();

      const tick = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        window.scrollTo(0, startY + delta * eased);
        if (progress < 1) {
          animRafRef.current = requestAnimationFrame(tick);
        } else {
          animRafRef.current = null;
        }
      };

      animRafRef.current = requestAnimationFrame(tick);
    },
    [cancelAnimation, suppressObserverFor]
  );

  const stepToScene = useCallback(
    (sceneId: string, opts: boolean | StepToSceneOptions = false) => {
      const targetScene = allScenes.find((s) => s.id === sceneId);
      if (!targetScene) return;

      const {
        instant = false,
        skipEraFlip = false,
        historyMode = 'push',
      }: StepToSceneOptions = typeof opts === 'boolean' ? { instant: opts } : opts;

      setActiveSceneId(sceneId);
      activeIdRef.current = sceneId;
      syncUrlHashRef.current?.(sceneId, historyMode);

      try {
        window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, sceneId);
      } catch {
        // Ignore storage errors
      }

      if (targetScene.eraId === activeEraIdRef.current) {
        performDomScroll(sceneId, instant);
        return;
      }

      const fromEraId = activeEraIdRef.current;
      const fromIdx = ERA_ORDER.indexOf(fromEraId);
      const toIdx = ERA_ORDER.indexOf(targetScene.eraId);
      const direction: 'forward' | 'backward' = toIdx >= fromIdx ? 'forward' : 'backward';

      suppressObserverFor(700);
      pendingScrollRef.current = { sceneId, instant: true };
      activeEraIdRef.current = targetScene.eraId;
      if (!skipEraFlip) {
        onEraTransitionRef.current?.({
          fromEraId,
          toEraId: targetScene.eraId,
          direction,
          targetSceneId: sceneId,
        });
      }
      setActiveEraId(targetScene.eraId);
    },
    [allScenes, performDomScroll, setActiveEraId, setActiveSceneId, suppressObserverFor]
  );

  const stepToEra = useCallback(
    (eraId: EraId) => {
      const firstScene = allScenes.find((s) => s.eraId === eraId);
      if (!firstScene) return;
      stepToScene(firstScene.id, { instant: true, historyMode: 'push' });
    },
    [allScenes, stepToScene]
  );

  useIsomorphicLayoutEffect(() => {
    const pending = pendingScrollRef.current;
    if (!pending) return;
    if (!currentEraScenes.some((s) => s.id === pending.sceneId)) return;

    pendingScrollRef.current = null;
    performDomScroll(pending.sceneId, pending.instant);
  }, [activeEraId, currentEraScenes, performDomScroll]);

  useEffect(() => {
    return () => cancelAnimation();
  }, [cancelAnimation]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isInnerScrollTarget = (target: EventTarget | null, deltaY?: number): boolean => {
      if (!(target instanceof Element)) return false;
      const tag = target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
      const scroller = target.closest('[data-allow-inner-scroll="true"]');
      if (!scroller) return false;
      const hasOverflow = scroller.scrollHeight > scroller.clientHeight + 2;
      if (!hasOverflow) return false;
      if (deltaY === undefined || deltaY === 0) return true;
      if (deltaY > 0) {
        return scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2;
      }
      return scroller.scrollTop > 2;
    };

    const isInteractiveKeyTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      return Boolean(target.closest(INTERACTIVE_KEY_SELECTOR));
    };

    const shouldYieldToSectionGeometry = (dir: 1 | -1): boolean => {
      const activeSection = document.querySelector<HTMLElement>(
        `section[data-scene-id="${activeIdRef.current}"]`
      );
      if (!activeSection) return false;

      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 120;
      const rect = activeSection.getBoundingClientRect();

      if (dir > 0) {
        return rect.bottom > window.innerHeight + 6;
      }
      return rect.top < headerHeight - 6;
    };

    const stepByDelta = (dir: 1 | -1) => {
      const idx = allScenes.findIndex((s) => s.id === activeIdRef.current);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = Math.max(0, Math.min(allScenes.length - 1, safeIdx + dir));
      if (nextIdx !== safeIdx) {
        stepToScene(allScenes[nextIdx].id, { historyMode: 'push' });
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < STEPPER_MIN_WIDTH || disabled) return;
      if (e.ctrlKey || e.metaKey) return;

      const now = Date.now();
      const absDelta = Math.abs(e.deltaY);
      const wheelGap = now - lastWheelAtRef.current;
      const isContinuousDecay =
        wheelGap < 140 && absDelta <= prevAbsDeltaRef.current + 6;

      if (isInnerScrollTarget(e.target, e.deltaY)) {
        lastInnerScrollAtRef.current = now;
        lastWheelAtRef.current = now;
        prevAbsDeltaRef.current = absDelta;
        return;
      }

      // Absorb trackpad momentum right after an inner scroller hits top/bottom edge (AUD-006)
      if (now - lastInnerScrollAtRef.current < INNER_BOUNDARY_COOLDOWN_MS) {
        e.preventDefault();
        if (isContinuousDecay) {
          lastInnerScrollAtRef.current = now;
        }
        lastWheelAtRef.current = now;
        prevAbsDeltaRef.current = absDelta;
        return;
      }

      const dir: 1 | -1 = e.deltaY >= 0 ? 1 : -1;
      if (shouldYieldToSectionGeometry(dir)) {
        lastWheelAtRef.current = now;
        prevAbsDeltaRef.current = absDelta;
        return;
      }

      e.preventDefault();

      // Absorb residual decaying inertia tail from the previous scene step
      if (now < lockUntilRef.current) {
        if (isContinuousDecay && now - lastStepAtRef.current < 1600) {
          lockUntilRef.current = Math.max(lockUntilRef.current, now + 180);
        }
        lastWheelAtRef.current = now;
        prevAbsDeltaRef.current = absDelta;
        return;
      }

      lastWheelAtRef.current = now;
      prevAbsDeltaRef.current = absDelta;

      if (absDelta < 18) return;

      lastStepAtRef.current = now;
      lockUntilRef.current = now + 650;
      stepByDelta(dir);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < STEPPER_MIN_WIDTH || disabled) return;
      if (isInteractiveKeyTarget(e.target)) return;
      if (isInnerScrollTarget(e.target)) return;

      const isDownKey =
        e.key === 'ArrowDown' || e.key === 'PageDown' || (e.key === ' ' && !e.shiftKey);
      const isUpKey =
        e.key === 'ArrowUp' || e.key === 'PageUp' || (e.key === ' ' && e.shiftKey);

      if (isDownKey) {
        if (shouldYieldToSectionGeometry(1)) return;
        e.preventDefault();
        const now = Date.now();
        if (now < lockUntilRef.current) return;
        lockUntilRef.current = now + 650;
        stepByDelta(1);
      } else if (isUpKey) {
        if (shouldYieldToSectionGeometry(-1)) return;
        e.preventDefault();
        const now = Date.now();
        if (now < lockUntilRef.current) return;
        lockUntilRef.current = now + 650;
        stepByDelta(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        if (allScenes[0]) {
          stepToScene(allScenes[0].id, { historyMode: 'push' });
        }
      } else if (e.key === 'End') {
        e.preventDefault();
        const last = allScenes[allScenes.length - 1];
        if (last) {
          stepToScene(last.id, { historyMode: 'push' });
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [allScenes, disabled, stepToScene]);

  return { stepToScene, stepToEra };
}
