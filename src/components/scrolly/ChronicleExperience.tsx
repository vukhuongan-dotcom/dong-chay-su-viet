'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowDown,
  ArrowRight,
  BookMarked,
  ChevronDown,
  ChevronUp,
  History,
  Play,
  Sparkles,
} from 'lucide-react';
import { RightTimelineRail } from '@/components/chrome/RightTimelineRail';
import { TopChronicleBar } from '@/components/chrome/TopChronicleBar';
import { EraPageFlipOverlay } from '@/components/scrolly/EraPageFlipOverlay';
import { BattleTacticalStage } from '@/components/visuals/BattleTacticalStage';
import { DynastyTimelineChart } from '@/components/visuals/DynastyTimelineChart';
import { EntityAvatar } from '@/components/visuals/EntityAvatar';
import { EntityDetailDrawer } from '@/components/visuals/EntityDetailDrawer';
import { TerritoryEvolutionMap } from '@/components/visuals/TerritoryEvolutionMap';
import { HISTORICAL_ENTITIES } from '@/data/works/viet-nam-su-luoc/entities';
import { VIET_NAM_SU_LUOC_MANIFEST } from '@/data/works/viet-nam-su-luoc/manifest';
import { FULL_SCENES } from '@/data/works/viet-nam-su-luoc/scenes-full';
import type { EraId, EraOverview, HistoricalEntity } from '@/data/works/viet-nam-su-luoc/types';
import { useActiveScene } from '@/hooks/useActiveScene';
import { type EraTransitionEvent, useSceneStepper } from '@/hooks/useSceneStepper';
import { withBasePath } from '@/lib/assetPath';
import { AdaptiveAudioEngine, type AudioEngineStatus } from '@/lib/audio/AdaptiveAudioEngine';
import {
  runThemeViewTransition,
  type ThemeMode,
  updateMetaThemeColor,
} from '@/lib/themeTransition';

export function ChronicleExperience() {
  const {
    activeEraId,
    setActiveEraId,
    activeScene,
    activeSceneId,
    setActiveSceneId,
    currentEraScenes,
    savedSceneId,
    suppressObserverFor,
  } = useActiveScene(FULL_SCENES);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [themeSpinTick, setThemeSpinTick] = useState(0);
  const [selectedEntity, setSelectedEntity] = useState<HistoricalEntity | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [bibOpen, setBibOpen] = useState(false);
  const [mobileTabByScene, setMobileTabByScene] = useState<Record<string, 'story' | 'visual'>>({});
  const [eraFlip, setEraFlip] = useState<{
    era: EraOverview;
    direction: 'forward' | 'backward';
    token: number;
    phase: 'reading' | 'flipping';
    openedAt: number;
  } | null>(null);
  const eraFlipRef = useRef(eraFlip);
  eraFlipRef.current = eraFlip;
  const eraFlipTokenRef = useRef(0);
  const eraFlipUnmountTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearEraFlipTimers = useCallback(() => {
    if (eraFlipUnmountTimerRef.current) {
      clearTimeout(eraFlipUnmountTimerRef.current);
      eraFlipUnmountTimerRef.current = null;
    }
  }, []);

  const clearEraFlip = useCallback(() => {
    clearEraFlipTimers();
    eraFlipTokenRef.current += 1;
    setEraFlip(null);
  }, [clearEraFlipTimers]);

  useEffect(() => {
    return () => clearEraFlipTimers();
  }, [clearEraFlipTimers]);

  const startFlipPhase = useCallback(
    (token: number) => {
      const current = eraFlipRef.current;
      if (!current || current.token !== token || current.phase !== 'reading') {
        return;
      }

      clearEraFlipTimers();
      audioEngineRef.current?.playPageTurn(current.direction);
      setEraFlip((prev) =>
        prev && prev.token === token && prev.phase === 'reading'
          ? { ...prev, phase: 'flipping' }
          : prev
      );

      eraFlipUnmountTimerRef.current = setTimeout(() => {
        eraFlipUnmountTimerRef.current = null;
        setEraFlip((prev) => (prev?.token === token ? null : prev));
      }, 1060);
    },
    [clearEraFlipTimers]
  );

  const handleEraTransition = useCallback(
    (ev: EraTransitionEvent) => {
      if (
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        audioEngineRef.current?.playPageTurn(ev.direction);
        return;
      }

      const targetEra = VIET_NAM_SU_LUOC_MANIFEST.eras.find((e) => e.id === ev.toEraId);
      if (!targetEra) return;

      clearEraFlipTimers();

      const token = ++eraFlipTokenRef.current;
      setEraFlip({
        era: targetEra,
        direction: ev.direction,
        token,
        phase: 'reading',
        openedAt: Date.now(),
      });
    },
    [clearEraFlipTimers]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!eraFlip || eraFlip.phase !== 'reading') return;

    const { token, openedAt } = eraFlip;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      if (e.deltaY >= 12 && Date.now() - openedAt >= 650) {
        startFlipPhase(token);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ([' ', 'Enter', 'ArrowDown', 'PageDown', 'Escape'].includes(e.key)) {
        e.preventDefault();
        if (Date.now() - openedAt >= 200) {
          startFlipPhase(token);
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [eraFlip, startFlipPhase]);

  const { stepToScene, stepToEra } = useSceneStepper({
    allScenes: FULL_SCENES,
    currentEraScenes,
    activeEraId,
    activeSceneId,
    setActiveEraId,
    setActiveSceneId,
    suppressObserverFor,
    onEraTransition: handleEraTransition,
    disabled: Boolean(selectedEntity) || tocOpen || Boolean(eraFlip),
  });

  const sceneCounts = useMemo<Record<EraId, number>>(() => {
    const counts: Record<EraId, number> = {
      'era-1': 0,
      'era-2': 0,
      'era-3': 0,
      'era-4': 0,
      'era-5': 0,
    };
    for (const s of FULL_SCENES) {
      counts[s.eraId] = (counts[s.eraId] ?? 0) + 1;
    }
    return counts;
  }, []);

  const { prevSceneGlobal, nextSceneGlobal } = useMemo(() => {
    const idx = FULL_SCENES.findIndex((s) => s.id === activeSceneId);
    const safeIdx = idx === -1 ? 0 : idx;
    return {
      prevSceneGlobal: safeIdx > 0 ? FULL_SCENES[safeIdx - 1] : null,
      nextSceneGlobal: safeIdx < FULL_SCENES.length - 1 ? FULL_SCENES[safeIdx + 1] : null,
    };
  }, [activeSceneId]);

  const nextEraObj = useMemo(() => {
    const eraIdx = VIET_NAM_SU_LUOC_MANIFEST.eras.findIndex((e) => e.id === activeEraId);
    if (eraIdx === -1 || eraIdx >= VIET_NAM_SU_LUOC_MANIFEST.eras.length - 1) {
      return null;
    }
    return VIET_NAM_SU_LUOC_MANIFEST.eras[eraIdx + 1];
  }, [activeEraId]);

  const getMobileTab = (sceneId: string): 'story' | 'visual' =>
    mobileTabByScene[sceneId] ?? 'story';

  const setMobileTab = (sceneId: string, tab: 'story' | 'visual') => {
    setMobileTabByScene((prev) => ({ ...prev, [sceneId]: tab }));
  };

  const audioEngineRef = useRef<AdaptiveAudioEngine | null>(null);
  const [audioStatus, setAudioStatus] = useState<AudioEngineStatus>({
    isReady: false,
    isPlaying: false,
    isLoading: false,
    mood: 'ambient',
    volume: 0.45,
    error: null,
  });

  useEffect(() => {
    const engine = new AdaptiveAudioEngine();
    audioEngineRef.current = engine;
    const unsub = engine.subscribe(setAudioStatus);
    return () => {
      unsub();
      engine.dispose();
      audioEngineRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const syncTheme = () => {
      const current = document.documentElement.getAttribute('data-theme');
      if (current === 'dark' || current === 'light') {
        setTheme(current);
        updateMetaThemeColor(current);
      }
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });
    return () => observer.disconnect();
  }, []);

  const handleToggleTheme = (triggerEl?: HTMLElement | null) => {
    runThemeViewTransition({
      triggerEl,
      applyDomAndReact: (next: ThemeMode, animateIcon: boolean) => {
        flushSync(() => {
          setTheme(next);
          if (animateIcon) {
            setThemeSpinTick((n) => n + 1);
          } else {
            setThemeSpinTick(0);
          }
        });
      },
    });
  };

  useEffect(() => {
    audioEngineRef.current?.setMood(activeScene.audioMood);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-audio-mood', activeScene.audioMood);
    }
  }, [activeScene.audioMood]);

  const scrollToScene = (sceneId: string) => {
    const target = FULL_SCENES.find((s) => s.id === sceneId);
    if (target && target.eraId === activeEraId && eraFlipRef.current) {
      clearEraFlip();
    }
    stepToScene(sceneId);
  };

  const handleStartJourney = async () => {
    await audioEngineRef.current?.startOrResume();
    scrollToScene('scene-02');
  };

  const handleResumeSaved = async () => {
    if (!savedSceneId) return;
    scrollToScene(savedSceneId);
  };

  const savedSceneObj = savedSceneId
    ? FULL_SCENES.find((s) => s.id === savedSceneId) ?? null
    : null;

  return (
    <div className="relative w-full bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <TopChronicleBar
        allScenes={FULL_SCENES}
        eras={VIET_NAM_SU_LUOC_MANIFEST.eras}
        sceneCounts={sceneCounts}
        activeEraId={activeEraId}
        activeScene={activeScene}
        entities={HISTORICAL_ENTITIES}
        theme={theme}
        themeSpinTick={themeSpinTick}
        onToggleTheme={handleToggleTheme}
        audioStatus={audioStatus}
        onToggleAudio={() => {
          void audioEngineRef.current?.togglePlayback();
        }}
        onVolumeChange={(v) => audioEngineRef.current?.setVolume(v)}
        onSelectEra={stepToEra}
        onSelectScene={scrollToScene}
        onSelectEntity={setSelectedEntity}
        onTocOpenChange={setTocOpen}
      />

      {eraFlip && (
        <EraPageFlipOverlay
          key={eraFlip.token}
          era={eraFlip.era}
          direction={eraFlip.direction}
          phase={eraFlip.phase}
          token={eraFlip.token}
          onRequestFlip={() => {
            if (Date.now() - eraFlip.openedAt >= 200) {
              startFlipPhase(eraFlip.token);
            }
          }}
        />
      )}

      <RightTimelineRail
        scenes={currentEraScenes}
        totalSceneCount={FULL_SCENES.length}
        activeSceneId={activeSceneId}
        prevSceneGlobal={prevSceneGlobal}
        nextSceneGlobal={nextSceneGlobal}
        onSelectScene={scrollToScene}
      />

      <main className="w-full" data-active-era={activeEraId}>
        {currentEraScenes.map((scene, idxInEra) => {
          const isHero = scene.isHero === true || scene.id === 'scene-01';
          const isEpilogue = scene.visualMode === 'epilogue';
          const isCurrent = scene.id === activeSceneId;
          const isFirstInEra = idxInEra === 0;
          const isLastInEra = idxInEra === currentEraScenes.length - 1;

          return (
            <section
              key={scene.id}
              id={scene.id}
              data-scene-id={scene.id}
              data-era-id={scene.eraId}
              data-audio-mood={scene.audioMood}
              className="scene-stage relative flex min-h-0 w-full items-center border-b border-[var(--border-subtle)] py-1.5 md:min-h-[calc(100dvh-120px)] md:py-2"
            >
              {scene.artworkSrc && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  <img
                    src={withBasePath(scene.artworkSrc)}
                    alt={scene.artworkAlt ?? scene.title}
                    loading="eager"
                    decoding={isFirstInEra ? 'sync' : 'async'}
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: 'var(--artwork-scrim)' }}
                  />
                </div>
              )}

              <div className="relative z-10 mx-auto w-full max-w-7xl px-3.5 sm:px-6 md:pr-28 lg:px-8 lg:pr-32">
                {isHero ? (
                  <div className="grid gap-3 md:gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="reading-panel rounded-[8px] p-4 sm:p-7 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--accent-bronze)]">
                        <span>{VIET_NAM_SU_LUOC_MANIFEST.sourceScopeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{scene.yearLabel}</span>
                      </div>

                      <h1 className="mt-2.5 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:mt-3 sm:text-5xl">
                        {scene.title}
                      </h1>

                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:mt-3 sm:text-base">
                        {scene.subtitle}
                      </p>

                      <blockquote className="mt-3 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-3.5 py-2.5 font-[family-name:var(--font-display)] text-sm italic leading-relaxed text-[var(--ink-primary)] sm:mt-5 sm:px-4 sm:py-3 sm:text-base">
                        “{scene.citation.verbatimQuote}”
                        <footer className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
                          — Trần Trọng Kim, {scene.citation.part} ({scene.citation.pageLabel})
                        </footer>
                      </blockquote>

                      <div className="mt-4 flex flex-wrap items-center gap-2.5 sm:mt-6 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => {
                            void handleStartJourney();
                          }}
                          data-testid="start-journey-btn"
                          className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] bg-[var(--accent-cinnabar)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-cinnabar-ink)] transition-opacity hover:opacity-90"
                        >
                          <Play className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          <span>Khởi Hành &amp; Bật Nhạc Sử</span>
                        </button>

                        {savedSceneObj && (
                          <button
                            type="button"
                            onClick={() => {
                              void handleResumeSaved();
                            }}
                            data-testid="resume-saved-btn"
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-bronze)]"
                          >
                            <History className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} />
                            <span>
                              Tiếp tục Cảnh {String(savedSceneObj.index).padStart(2, '0')}
                            </span>
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="reading-panel rounded-[8px] p-4 sm:p-5 lg:col-span-5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-cinnabar)]">
                        <Sparkles className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Ấn bản Hoàn chỉnh v1.0.0 — Trọn bộ 53 Chương</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {scene.narrative}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--ink-secondary)] sm:mt-4 sm:pt-3">
                        <span className="tabular-nums">
                          Trình diễn: 5 Thời đại · 53 Chương ({FULL_SCENES.length} phân cảnh)
                        </span>
                        <button
                          type="button"
                          onClick={() => scrollToScene('scene-02')}
                          className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--accent-cinnabar)]"
                        >
                          <span>Cuộn xuống</span>
                          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : isEpilogue ? (
                  <div
                    data-allow-inner-scroll="true"
                    className="reading-panel rounded-[8px] p-2.5 sm:p-6 md:max-h-[calc(100dvh-152px)] md:overflow-y-auto"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--border-subtle)] pb-2 md:gap-2 md:pb-4">
                      <div>
                        <span className="tabular-nums text-[11px] font-medium text-[var(--accent-bronze)] md:text-xs">
                          {scene.eraLabel} · {scene.yearLabel}
                        </span>
                        <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight text-[var(--ink-primary)] sm:text-3xl md:mt-1">
                          {scene.title}
                        </h2>
                      </div>
                      <span className="tabular-nums text-xs font-medium text-[var(--ink-secondary)]">
                        Cảnh {String(scene.index).padStart(2, '0')}/{FULL_SCENES.length}
                      </span>
                    </div>

                    <div className="mt-2 grid gap-2.5 md:mt-5 md:gap-6 lg:grid-cols-12">
                      <div className="space-y-2 md:space-y-4 lg:col-span-5">
                        <p className="text-[12.5px] leading-[1.35] text-[var(--ink-primary)] md:text-base md:leading-relaxed">
                          {scene.narrative}
                        </p>
                        <blockquote className="rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-[family-name:var(--font-display)] text-xs italic leading-[1.35] text-[var(--ink-primary)] md:px-4 md:py-3 md:text-base md:leading-relaxed">
                          “{scene.citation.verbatimQuote}”
                          <footer className="mt-0.5 not-italic font-[family-name:var(--font-sans)] text-[11px] text-[var(--ink-secondary)] md:mt-1.5 md:text-xs">
                            — Trần Trọng Kim, {scene.citation.part} ({scene.citation.pageLabel})
                          </footer>
                        </blockquote>
                      </div>

                      <div className="space-y-1.5 md:space-y-3 lg:col-span-7">
                        <h3 className="text-xs font-semibold text-[var(--ink-primary)] md:text-sm">
                          Lộ Trình 5 Thời Đại Trong Nguyên Tác Việt Nam Sử Lược
                        </h3>
                        <div className="overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                          <table className="w-full text-left text-[11px] tabular-nums md:text-xs">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                                <th className="px-2 py-1 font-medium md:px-3 md:py-2">Thời đại</th>
                                <th className="hidden px-2 py-1 font-medium sm:table-cell md:px-3 md:py-2">
                                  Niên đại
                                </th>
                                <th className="px-2 py-1 font-medium md:px-3 md:py-2">Số chương</th>
                                <th className="px-2 py-1 font-medium md:px-3 md:py-2">Trạng thái</th>
                              </tr>
                            </thead>
                            <tbody>
                              {VIET_NAM_SU_LUOC_MANIFEST.eras.map((era) => (
                                <tr
                                  key={era.id}
                                  className="border-b border-[var(--border-subtle)] last:border-b-0 text-[var(--ink-primary)]"
                                >
                                  <td className="px-2 py-1 font-medium md:px-3 md:py-2.5">
                                    Phần {era.orderRoman}: {era.title}
                                  </td>
                                  <td className="hidden px-2 py-1 text-[var(--ink-secondary)] sm:table-cell md:px-3 md:py-2.5">
                                    {era.spanLabel}
                                  </td>
                                  <td className="px-2 py-1 md:px-3 md:py-2.5">
                                    {era.chapterCount} chương ({era.pageRange})
                                  </td>
                                  <td className="px-2 py-1 font-medium md:px-3 md:py-2.5">
                                    <span className="text-[var(--accent-cinnabar)]">
                                      Hoàn chỉnh ({sceneCounts[era.id]} cảnh)
                                    </span>
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="pt-0.5 md:pt-2">
                          <button
                            type="button"
                            onClick={() => setBibOpen((v) => !v)}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]"
                          >
                            <BookMarked className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} />
                            <span>
                              Xem 26 sách soạn giả dùng kê cứu (tr. 237)
                            </span>
                            {bibOpen ? (
                              <ChevronUp className="h-4 w-4" strokeWidth={1.5} />
                            ) : (
                              <ChevronDown className="h-4 w-4" strokeWidth={1.5} />
                            )}
                          </button>

                          {bibOpen && (
                            <div
                              data-allow-inner-scroll="true"
                              className="mt-3 grid max-h-[260px] gap-4 overflow-y-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 text-xs sm:grid-cols-2"
                            >
                              <div>
                                <div className="font-semibold text-[var(--accent-cinnabar)]">
                                  A. Sách Chữ Nho và Chữ Quốc Ngữ (16)
                                </div>
                                <ul className="mt-2 space-y-1 text-[var(--ink-secondary)]">
                                  {VIET_NAM_SU_LUOC_MANIFEST.bibliography.groupA.map((b) => (
                                    <li key={b}>{b}</li>
                                  ))}
                                </ul>
                              </div>
                              <div>
                                <div className="font-semibold text-[var(--accent-cinnabar)]">
                                  B. Sách Chữ Pháp (10)
                                </div>
                                <ul className="mt-2 space-y-1 text-[var(--ink-secondary)]">
                                  {VIET_NAM_SU_LUOC_MANIFEST.bibliography.groupB.map((b) => (
                                    <li key={b}>{b}</li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid gap-1.5 md:gap-6 lg:grid-cols-12 lg:items-center">
                    <div className="flex gap-2 md:hidden" role="tablist" aria-label="Chế độ xem phân cảnh">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={getMobileTab(scene.id) === 'story'}
                        onClick={() => setMobileTab(scene.id, 'story')}
                        className={`min-h-[44px] flex-1 rounded-[4px] border px-3 py-2 text-xs font-medium transition-colors ${
                          getMobileTab(scene.id) === 'story'
                            ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                        }`}
                      >
                        Câu chuyện
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={getMobileTab(scene.id) === 'visual'}
                        onClick={() => setMobileTab(scene.id, 'visual')}
                        className={`min-h-[44px] flex-1 rounded-[4px] border px-3 py-2 text-xs font-medium transition-colors ${
                          getMobileTab(scene.id) === 'visual'
                            ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                        }`}
                      >
                        {scene.visualMode === 'dynasty-chart'
                          ? 'Biểu đồ Triều đại'
                          : scene.visualMode === 'tactical-battle'
                            ? 'Sơ đồ Trận đánh'
                            : scene.visualMode === 'artwork'
                              ? 'Thông tin Nhạc nền'
                              : 'Bản đồ Cương vực'}
                      </button>
                    </div>

                    <div
                      data-allow-inner-scroll="true"
                      className={`reading-panel rounded-[8px] p-2.5 sm:p-5 md:max-h-[calc(100dvh-152px)] md:overflow-y-auto ${
                        scene.visualMode === 'artwork' ? 'lg:col-span-7' : 'lg:col-span-5'
                      } ${getMobileTab(scene.id) === 'story' ? 'block' : 'hidden md:block'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] md:gap-2 md:text-xs">
                        <span className="font-semibold text-[var(--accent-bronze)]">
                          {scene.eraLabel}
                        </span>
                        <span className="tabular-nums font-medium text-[var(--ink-secondary)]">
                          {scene.yearLabel} · Cảnh {String(scene.index).padStart(2, '0')}/{FULL_SCENES.length}
                        </span>
                      </div>

                      <h2 className="mt-1 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight text-[var(--ink-primary)] sm:text-3xl md:mt-2 md:leading-snug">
                        {scene.title}
                      </h2>

                      <p className="mt-0.5 text-xs font-medium leading-snug text-[var(--ink-secondary)] md:mt-1 md:text-sm">
                        {scene.subtitle}
                      </p>

                      <p className="mt-1.5 text-[12.5px] leading-[1.35] text-[var(--ink-primary)] md:mt-3 md:text-base md:leading-relaxed">
                        {scene.narrative}
                      </p>

                      <blockquote className="mt-1.5 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-[family-name:var(--font-display)] text-xs italic leading-[1.35] text-[var(--ink-primary)] md:mt-3 md:px-4 md:py-2.5 md:text-sm md:leading-relaxed">
                        “{scene.citation.verbatimQuote}”
                        <footer className="mt-0.5 not-italic font-[family-name:var(--font-sans)] text-[11px] text-[var(--ink-secondary)] md:mt-1.5 md:text-xs">
                          — {scene.citation.part} · {scene.citation.chapter} ({scene.citation.pageLabel})
                        </footer>
                      </blockquote>

                      {scene.featuredEntityIds.length > 0 && (
                        <div className="mt-1.5 flex flex-wrap items-center gap-1.5 md:mt-4 md:gap-2">
                          {scene.featuredEntityIds.map((eid) => {
                            const ent = HISTORICAL_ENTITIES[eid];
                            if (!ent) return null;
                            return (
                              <button
                                key={eid}
                                type="button"
                                onClick={() => setSelectedEntity(ent)}
                                data-testid={`entity-open-${eid}`}
                                className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1.5 pr-3 pl-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
                              >
                                <EntityAvatar src={ent.avatarSrc} name={ent.name} size="sm" />
                                <span>Hồ sơ: {ent.name}</span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>

                    <div
                      className={`${
                        scene.visualMode === 'artwork' ? 'lg:col-span-5' : 'lg:col-span-7'
                      } ${getMobileTab(scene.id) === 'visual' ? 'block' : 'hidden md:block'}`}
                    >
                      {(scene.visualMode === 'territory-map' || scene.visualMode === 'artwork-map') &&
                        scene.mapStage && <TerritoryEvolutionMap activeStage={scene.mapStage} />}

                      {scene.visualMode === 'dynasty-chart' && <DynastyTimelineChart />}

                      {scene.visualMode === 'tactical-battle' && scene.battleId && (
                        <BattleTacticalStage battleId={scene.battleId} />
                      )}

                      {scene.visualMode === 'artwork' && (
                        <div className="reading-panel rounded-[8px] p-4 sm:p-5">
                          <div className="text-xs font-semibold text-[var(--accent-bronze)]">
                            Tâm điểm phân cảnh {isCurrent ? '(Đang hiển thị)' : ''}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            {scene.citation.part} — {scene.citation.chapter} ({scene.citation.pageLabel}).
                            {scene.artworkAlt ? ` ${scene.artworkAlt}.` : ''}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {isLastInEra && nextEraObj && (
                  <div className="mt-1.5 flex justify-end md:mt-2.5">
                    <button
                      type="button"
                      onClick={() => stepToEra(nextEraObj.id)}
                      data-testid="next-era-cta"
                      className="reading-panel inline-flex min-h-[44px] md:min-h-[38px] items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-semibold text-[var(--accent-cinnabar)] transition-colors hover:border-[var(--accent-cinnabar)] sm:text-sm"
                    >
                      <span>
                        Tiếp theo: Thời đại {nextEraObj.orderRoman} — {nextEraObj.title}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5 text-center text-xs text-[var(--ink-secondary)]">
        <div className="mx-auto max-w-7xl px-4">
          Dòng Chảy Sử Việt · Ấn bản Hoàn chỉnh v1.0.0 — Trọn bộ 53 Chương ({FULL_SCENES.length}{' '}
          phân cảnh) · Dựa trên nguyên tác <em>Việt Nam Sử Lược</em> của Trần Trọng Kim (tr. 3–237).
        </div>
      </footer>

      <EntityDetailDrawer
        entity={selectedEntity}
        onClose={() => setSelectedEntity(null)}
      />
    </div>
  );
}
