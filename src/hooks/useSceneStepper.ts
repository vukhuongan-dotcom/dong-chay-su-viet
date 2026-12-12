'use client';

import { useCallback, useEffect, useRef } from 'react';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';
import { LAST_SCENE_STORAGE_KEY } from '@/hooks/useActiveScene';

interface UseSceneStepperOptions {
  scenes: StoryScene[];
  activeSceneId: string;
  setActiveSceneId: (id: string) => void;
  disabled?: boolean;
}

export function useSceneStepper({
  scenes,
  activeSceneId,
  setActiveSceneId,
  disabled = false,
}: UseSceneStepperOptions) {
  const lockUntilRef = useRef<number>(0);
  const animRafRef = useRef<number | null>(null);
  const activeIdRef = useRef<string>(activeSceneId);

  useEffect(() => {
    activeIdRef.current = activeSceneId;
  }, [activeSceneId]);

  const cancelAnimation = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
  }, []);

  const stepToScene = useCallback(
    (sceneId: string, instant = false) => {
      const el = document.querySelector<HTMLElement>(`section[data-scene-id="${sceneId}"]`);
      if (!el) return;

      setActiveSceneId(sceneId);
      activeIdRef.current = sceneId;
      try {
        window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, sceneId);
      } catch {
        // Ignore storage errors
      }

      const headerOffset = sceneId === scenes[0]?.id ? 0 : 60;
      const rawTop = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      const targetY = Math.max(0, Math.round(rawTop));

      const reduced =
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      cancelAnimation();

      if (instant || reduced) {
        window.scrollTo(0, targetY);
        return;
      }

      const startY = window.scrollY;
      const delta = targetY - startY;
      if (Math.abs(delta) < 2) {
        window.scrollTo(0, targetY);
        return;
      }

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
    [cancelAnimation, scenes, setActiveSceneId]
  );

  useEffect(() => {
    return () => cancelAnimation();
  }, [cancelAnimation]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const isInnerScrollTarget = (target: EventTarget | null): boolean => {
      if (!(target instanceof Element)) return false;
      if (target.closest('[data-allow-inner-scroll="true"]')) return true;
      const tag = target.tagName;
      return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
    };

    const stepByDelta = (dir: 1 | -1) => {
      const idx = scenes.findIndex((s) => s.id === activeIdRef.current);
      const safeIdx = idx === -1 ? 0 : idx;
      const nextIdx = Math.max(0, Math.min(scenes.length - 1, safeIdx + dir));
      if (nextIdx !== safeIdx) {
        stepToScene(scenes[nextIdx].id);
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (window.innerWidth < 768 || disabled) return;
      if (isInnerScrollTarget(e.target)) return;
      if (e.ctrlKey || e.metaKey) return;

      e.preventDefault();
      const now = Date.now();
      if (now < lockUntilRef.current) return;
      if (Math.abs(e.deltaY) < 15) return;

      lockUntilRef.current = now + 650;
      stepByDelta(e.deltaY > 0 ? 1 : -1);
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (window.innerWidth < 768 || disabled) return;
      if (isInnerScrollTarget(e.target)) return;

      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        const now = Date.now();
        if (now < lockUntilRef.current) return;
        lockUntilRef.current = now + 450;
        stepByDelta(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        const now = Date.now();
        if (now < lockUntilRef.current) return;
        lockUntilRef.current = now + 450;
        stepByDelta(-1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        stepToScene(scenes[0].id);
      } else if (e.key === 'End') {
        e.preventDefault();
        stepToScene(scenes[scenes.length - 1].id);
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [disabled, scenes, stepToScene]);

  return { stepToScene };
}
