'use client';

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { EraId, StoryScene } from '@/data/works/viet-nam-su-luoc/types';

export const LAST_SCENE_STORAGE_KEY = 'dcsv_last_scene_v1';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export type HistorySyncMode = 'push' | 'replace' | 'none';

export interface UseActiveSceneOptions {
  onExternalNavigate?: (sceneId: string) => void;
}

export function resolveSceneFromHash(
  rawHash: string,
  allScenes: StoryScene[]
): StoryScene | null {
  const cleaned = rawHash.replace(/^#/, '').trim().toLowerCase();
  if (!cleaned) return null;

  const byScene = allScenes.find((s) => s.id.toLowerCase() === cleaned);
  if (byScene) return byScene;

  if (/^era-[1-5]$/.test(cleaned)) {
    return allScenes.find((s) => s.eraId === (cleaned as EraId)) ?? null;
  }

  return null;
}

export function useActiveScene(
  allScenes: StoryScene[],
  options: UseActiveSceneOptions = {}
) {
  const [activeEraId, setActiveEraId] = useState<EraId>(allScenes[0]?.eraId ?? 'era-1');
  const [activeSceneId, setActiveSceneId] = useState<string>(allScenes[0]?.id ?? 'scene-01');
  const [savedSceneId, setSavedSceneId] = useState<string | null>(null);
  const [hashScrollTick, setHashScrollTick] = useState(0);

  const suppressObserverUntilRef = useRef<number>(0);
  const pendingHashScrollRef = useRef<string | null>(null);
  const onExternalNavigateRef = useRef(options.onExternalNavigate);
  onExternalNavigateRef.current = options.onExternalNavigate;

  const suppressObserverFor = useCallback((ms: number) => {
    suppressObserverUntilRef.current = Math.max(
      suppressObserverUntilRef.current,
      Date.now() + ms
    );
  }, []);

  const syncUrlHash = useCallback(
    (sceneId: string, mode: HistorySyncMode = 'replace') => {
      if (typeof window === 'undefined' || mode === 'none') return;
      const targetHash = `#${sceneId}`;
      const currentHash = window.location.hash;
      const isInitialScene = sceneId === allScenes[0]?.id;

      if (mode === 'replace' && isInitialScene && !currentHash) {
        return;
      }

      if (currentHash === targetHash) {
        return;
      }

      try {
        const nextUrl = `${window.location.pathname}${window.location.search}${targetHash}`;
        if (mode === 'push') {
          window.history.pushState({ sceneId }, '', nextUrl);
        } else {
          window.history.replaceState({ sceneId }, '', nextUrl);
        }
      } catch {
        // Ignore History API restrictions in sandboxed environments
      }
    },
    [allScenes]
  );

  const currentEraScenes = useMemo(
    () => allScenes.filter((s) => s.eraId === activeEraId),
    [allScenes, activeEraId]
  );

  // Initial mount: load saved progress & resolve deep-link hash (#scene-XX / #era-X) without eraFlip
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LAST_SCENE_STORAGE_KEY);
      if (stored && allScenes.some((s) => s.id === stored) && stored !== allScenes[0]?.id) {
        setSavedSceneId(stored);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }

    if (typeof window === 'undefined') return;
    const hashTarget = resolveSceneFromHash(window.location.hash, allScenes);
    if (hashTarget) {
      suppressObserverFor(850);
      pendingHashScrollRef.current = hashTarget.id;
      setActiveEraId(hashTarget.eraId);
      setActiveSceneId(hashTarget.id);
      setHashScrollTick((n) => n + 1);
      syncUrlHash(hashTarget.id, 'replace');
      try {
        window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, hashTarget.id);
      } catch {
        // Ignore storage write errors
      }
    }
  }, [allScenes, suppressObserverFor, syncUrlHash]);

  // Listen to browser Back/Forward (popstate) and manual hash edits (hashchange)
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const navigateFromLocation = (stateSceneId?: unknown) => {
      let target: StoryScene | null = null;
      if (typeof stateSceneId === 'string') {
        target = allScenes.find((s) => s.id === stateSceneId) ?? null;
      }
      if (!target) {
        target = resolveSceneFromHash(window.location.hash, allScenes);
      }
      if (!target && !window.location.hash) {
        target = allScenes[0] ?? null;
      }
      if (!target) return;

      suppressObserverFor(850);
      onExternalNavigateRef.current?.(target.id);
      pendingHashScrollRef.current = target.id;
      setActiveEraId(target.eraId);
      setActiveSceneId(target.id);
      setHashScrollTick((n) => n + 1);
      try {
        window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, target.id);
      } catch {
        // Ignore storage write errors
      }
    };

    const onPopState = (e: PopStateEvent) => {
      const state = e.state as { sceneId?: string } | null;
      navigateFromLocation(state?.sceneId);
    };

    const onHashChange = () => {
      navigateFromLocation();
    };

    window.addEventListener('popstate', onPopState);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [allScenes, suppressObserverFor]);

  // Commit scroll after target Era DOM is rendered for initial deep-link or Back/Forward
  useIsomorphicLayoutEffect(() => {
    const targetId = pendingHashScrollRef.current;
    if (!targetId) return;
    if (!currentEraScenes.some((s) => s.id === targetId)) return;

    pendingHashScrollRef.current = null;
    const el = document.querySelector<HTMLElement>(`section[data-scene-id="${targetId}"]`);
    if (!el) return;

    const isFirstInEra = currentEraScenes[0]?.id === targetId;
    let targetY = 0;
    if (!isFirstInEra) {
      const headerHeight =
        document.querySelector('header')?.getBoundingClientRect().height ?? 120;
      targetY = Math.max(0, Math.round(el.getBoundingClientRect().top + window.scrollY - headerHeight));
    }
    suppressObserverFor(450);
    window.scrollTo(0, targetY);
  }, [activeEraId, currentEraScenes, hashScrollTick, suppressObserverFor]);

  // Observe active scene on passive scroll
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
          syncUrlHash(bestId, 'replace');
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
  }, [currentEraScenes, syncUrlHash]);

  const activeScene = useMemo(
    () =>
      allScenes.find((s) => s.id === activeSceneId) ??
      currentEraScenes[0] ??
      allScenes[0],
    [allScenes, activeSceneId, currentEraScenes]
  );

  // Update dynamic document.title for screen readers & browser history clarity (AUD-039)
  useEffect(() => {
    if (typeof document === 'undefined' || !activeScene) return;
    if (activeScene.id === allScenes[0]?.id) {
      document.title = 'Dòng Chảy Sử Việt — Triển lãm Việt Nam Sử Lược';
    } else {
      const idx = String(activeScene.index).padStart(2, '0');
      document.title = `Cảnh ${idx}/${allScenes.length}: ${activeScene.title} — Dòng Chảy Sử Việt`;
    }
  }, [activeScene, allScenes]);

  return {
    activeEraId,
    setActiveEraId,
    activeSceneId,
    setActiveSceneId,
    activeScene,
    currentEraScenes,
    savedSceneId,
    suppressObserverFor,
    syncUrlHash,
  };
}
