'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { EraId, StoryScene } from '@/data/works/viet-nam-su-luoc/types';

export const LAST_SCENE_STORAGE_KEY = 'dcsv_last_scene_v1';

export function useActiveScene(allScenes: StoryScene[]) {
  const [activeEraId, setActiveEraId] = useState<EraId>(allScenes[0]?.eraId ?? 'era-1');
  const [activeSceneId, setActiveSceneId] = useState<string>(allScenes[0]?.id ?? 'scene-01');
  const [savedSceneId, setSavedSceneId] = useState<string | null>(null);
  const suppressObserverUntilRef = useRef<number>(0);

  const suppressObserverFor = useCallback((ms: number) => {
    suppressObserverUntilRef.current = Math.max(
      suppressObserverUntilRef.current,
      Date.now() + ms
    );
  }, []);

  const currentEraScenes = useMemo(
    () => allScenes.filter((s) => s.eraId === activeEraId),
    [allScenes, activeEraId]
  );

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LAST_SCENE_STORAGE_KEY);
      if (stored && allScenes.some((s) => s.id === stored) && stored !== allScenes[0]?.id) {
        setSavedSceneId(stored);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [allScenes]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = currentEraScenes
      .map((s) => document.querySelector<HTMLElement>(`section[data-scene-id="${s.id}"]`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < suppressObserverUntilRef.current) {
          return;
        }

        let bestId: string | null = null;
        let bestRatio = -1;

        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute('data-scene-id');
          if (id && entry.intersectionRatio >= bestRatio) {
            bestRatio = entry.intersectionRatio;
            bestId = id;
          }
        }

        if (bestId) {
          setActiveSceneId(bestId);
          try {
            window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, bestId);
          } catch {
            // Ignore write errors
          }
        }
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: [0, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [currentEraScenes]);

  const activeScene = useMemo(
    () =>
      allScenes.find((s) => s.id === activeSceneId) ??
      currentEraScenes[0] ??
      allScenes[0],
    [allScenes, activeSceneId, currentEraScenes]
  );

  return {
    activeEraId,
    setActiveEraId,
    activeSceneId,
    setActiveSceneId,
    activeScene,
    currentEraScenes,
    savedSceneId,
    suppressObserverFor,
  };
}
