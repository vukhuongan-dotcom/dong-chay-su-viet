'use client';

import { useEffect, useState } from 'react';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';

export const LAST_SCENE_STORAGE_KEY = 'dcsv_last_scene_v1';

export function useActiveScene(scenes: StoryScene[]) {
  const [activeSceneId, setActiveSceneId] = useState<string>(scenes[0]?.id ?? 'scene-01');
  const [savedSceneId, setSavedSceneId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(LAST_SCENE_STORAGE_KEY);
      if (stored && scenes.some((s) => s.id === stored) && stored !== scenes[0]?.id) {
        setSavedSceneId(stored);
      }
    } catch {
      // Ignore storage access errors in restricted contexts
    }
  }, [scenes]);

  useEffect(() => {
    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      return;
    }

    const elements = scenes
      .map((s) => document.querySelector<HTMLElement>(`section[data-scene-id="${s.id}"]`))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const id = entry.target.getAttribute('data-scene-id');
          if (id) {
            setActiveSceneId(id);
            try {
              window.localStorage.setItem(LAST_SCENE_STORAGE_KEY, id);
            } catch {
              // Ignore write errors
            }
          }
        }
      },
      {
        rootMargin: '-35% 0px -35% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [scenes]);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[0];

  return {
    activeSceneId,
    activeScene,
    savedSceneId,
    setActiveSceneId,
  };
}
