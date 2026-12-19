'use client';

import {
  type KeyboardEvent as ReactKeyboardEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { flushSync } from 'react-dom';
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  BookMarked,
  BookOpenText,
  ChevronDown,
  ChevronUp,
  Compass,
  History,
  Image as ImageIcon,
  Music,
  Play,
  Sparkles,
  Swords,
} from 'lucide-react';
import audioConfig from '@/data/audio-config.json';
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
import type {
  EraId,
  EraOverview,
  GlossaryEntry,
  HistoricalEntity,
  StoryScene,
} from '@/data/works/viet-nam-su-luoc/types';
import { useActiveScene } from '@/hooks/useActiveScene';
import {
  type EraTransitionEvent,
  type StepToSceneOptions,
  useSceneStepper,
} from '@/hooks/useSceneStepper';
import { withBasePath } from '@/lib/assetPath';
import { AdaptiveAudioEngine, type AudioEngineStatus } from '@/lib/audio/AdaptiveAudioEngine';
import {
  runThemeViewTransition,
  type ThemeMode,
  updateMetaThemeColor,
} from '@/lib/themeTransition';
import {
  APP_VERSION,
  formatHistoricalQuote,
  toResponsiveArtwork768,
} from '@/lib/version';

const AUDIO_TRACKS = audioConfig.tracks as Record<
  string,
  { src: string; label: string; bpm?: number; description?: string }
>;

const QUOTE_COLLAPSE_WORD_LIMIT = 55;

interface ReadingPanelWithFadeProps {
  id?: string;
  role?: string;
  ariaLabelledBy?: string;
  className: string;
  children: ReactNode;
}

function ReadingPanelWithFade({
  id,
  role,
  ariaLabelledBy,
  className,
  children,
}: ReadingPanelWithFadeProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [hasMoreBelow, setHasMoreBelow] = useState(false);

  const checkOverflow = useCallback(() => {
    const el = panelRef.current;
    if (!el) return;
    const overflow = el.scrollHeight > el.clientHeight + 8;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 8;
    setHasMoreBelow(overflow && !atBottom);
  }, []);

  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    checkOverflow();

    el.addEventListener('scroll', checkOverflow, { passive: true });
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(checkOverflow);
      ro.observe(el);
    }
    window.addEventListener('resize', checkOverflow, { passive: true });

    return () => {
      el.removeEventListener('scroll', checkOverflow);
      ro?.disconnect();
      window.removeEventListener('resize', checkOverflow);
    };
  }, [checkOverflow]);

  return (
    <div
      ref={panelRef}
      id={id}
      role={role}
      aria-labelledby={ariaLabelledBy}
      data-allow-inner-scroll="true"
      className={className}
    >
      {children}
      {hasMoreBelow && (
        <div className="pointer-events-none sticky -mx-2.5 -mb-2.5 bottom-0 z-10 hidden items-end justify-center bg-gradient-to-t from-[var(--bg-panel-solid)] via-[var(--bg-panel-solid)]/90 to-transparent pt-6 pb-1.5 sm:-mx-5 sm:-mb-5 md:flex">
          <button
            type="button"
            onClick={() => {
              panelRef.current?.scrollBy({ top: 180, behavior: 'smooth' });
            }}
            className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-cinnabar)] shadow-sm transition-colors hover:border-[var(--accent-cinnabar)]"
          >
            <span aria-hidden="true">↓</span>
            <span>Cuộn đọc tiếp</span>
          </button>
        </div>
      )}
    </div>
  );
}

interface HistoricalQuoteFigureProps {
  verbatimQuote: string;
  caption: string;
  glossary?: GlossaryEntry[];
  className?: string;
  collapsible?: boolean;
}

function HistoricalQuoteFigure({
  verbatimQuote,
  caption,
  glossary,
  className = '',
  collapsible = true,
}: HistoricalQuoteFigureProps) {
  const [expanded, setExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const formatted = useMemo(() => formatHistoricalQuote(verbatimQuote), [verbatimQuote]);
  const isLong = useMemo(
    () => collapsible && verbatimQuote.trim().split(/\s+/).length > QUOTE_COLLAPSE_WORD_LIMIT,
    [collapsible, verbatimQuote]
  );
  const hasGlossary = Boolean(glossary && glossary.length > 0);
  const shortCaption = caption.replace(/^—\s*/, '');

  return (
    <div className={className}>
      {/* Mobile (<768px): compact single-row trigger keeps Era V well under 16384px DPR2 Skia ceiling */}
      <div className="md:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="flex min-h-[44px] w-full min-w-0 items-center justify-between gap-2 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-left text-[12.5px] text-[var(--ink-primary)]"
        >
          <span className="min-w-0 flex-1 truncate">
            <span className="font-semibold text-[var(--accent-cinnabar)]">
              Trích nguyên văn{hasGlossary ? ` & chú giải (${glossary!.length})` : ''}
            </span>
            <span className="text-[var(--ink-secondary)]"> · {shortCaption}</span>
          </span>
          {mobileOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
        {mobileOpen && (
          <figure className="mt-1.5 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-2.5 py-2">
            <blockquote className="font-[family-name:var(--font-display)] text-[14.5px] italic leading-[1.55] text-[var(--ink-primary)]">
              “{formatted}”
            </blockquote>
            <figcaption className="mt-1 not-italic font-[family-name:var(--font-sans)] text-[12.5px] leading-snug text-[var(--ink-secondary)]">
              {caption}
            </figcaption>
            {hasGlossary && (
              <dl className="mt-2 space-y-1 border-t border-[var(--border-subtle)] pt-2 text-[12.5px] leading-snug">
                {glossary!.map((entry) => (
                  <div key={entry.term}>
                    <dt className="inline font-semibold text-[var(--ink-primary)]">{entry.term}: </dt>
                    <dd className="inline text-[var(--ink-secondary)]">{entry.meaning}</dd>
                  </div>
                ))}
              </dl>
            )}
          </figure>
        )}
      </div>

      {/* Tablet / Desktop (>=768px): full quote figure always visible */}
      <figure className="hidden rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-2.5 md:block">
        <blockquote
          className={`font-[family-name:var(--font-display)] text-sm italic leading-relaxed text-[var(--ink-primary)] ${
            isLong && !expanded ? 'line-clamp-3' : ''
          }`}
        >
          “{formatted}”
        </blockquote>
        {isLong && (
          <button
            type="button"
            aria-expanded={expanded}
            onClick={() => setExpanded((prev) => !prev)}
            className="touch-target-44 mt-1 inline-flex min-h-[32px] items-center gap-1 text-xs font-medium text-[var(--accent-cinnabar)] underline-offset-2 hover:underline"
          >
            <span>{expanded ? 'Thu gọn trích dẫn' : 'Đọc trọn trích dẫn'}</span>
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        )}
        <figcaption className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs leading-snug text-[var(--ink-secondary)]">
          {caption}
        </figcaption>
      </figure>
    </div>
  );
}

interface GlossaryChipsProps {
  entries: GlossaryEntry[];
}

function GlossaryChips({ entries }: GlossaryChipsProps) {
  const [activeTerm, setActiveTerm] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeEntry = entries.find((e) => e.term === activeTerm) ?? null;
  const previewTerms = entries
    .slice(0, 2)
    .map((e) => e.term)
    .join(', ');

  return (
    <div className="mt-1.5 md:mt-2.5">
      {/* Compact single-row trigger on mobile to stay well within Era V DPR=2 height budget */}
      <div className="md:hidden">
        <button
          type="button"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] w-full items-center justify-between gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-left text-[12.5px] text-[var(--ink-primary)]"
        >
          <span className="truncate">
            <span className="font-semibold text-[var(--accent-bronze)]">
              Chú giải ({entries.length}):
            </span>{' '}
            <span className="text-[var(--ink-secondary)]">
              {previewTerms}
              {entries.length > 2 ? '…' : ''}
            </span>
          </span>
          {mobileOpen ? (
            <ChevronUp className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]" strokeWidth={1.5} aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 shrink-0 text-[var(--ink-secondary)]" strokeWidth={1.5} aria-hidden="true" />
          )}
        </button>
        {mobileOpen && (
          <dl className="mt-1.5 space-y-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2 text-[12.5px] leading-snug">
            {entries.map((entry) => (
              <div key={entry.term}>
                <dt className="inline font-semibold text-[var(--ink-primary)]">{entry.term}: </dt>
                <dd className="inline text-[var(--ink-secondary)]">{entry.meaning}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>

      {/* Inline interactive chips on tablet/desktop */}
      <div className="hidden md:block">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] font-semibold text-[var(--accent-bronze)]">
            Chú giải:
          </span>
          {entries.map((entry) => {
            const isOpen = activeTerm === entry.term;
            return (
              <button
                key={entry.term}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setActiveTerm((prev) => (prev === entry.term ? null : entry.term))}
                className={`touch-target-44 inline-flex min-h-[30px] items-center rounded-[4px] border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                  isOpen
                    ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
                }`}
              >
                {entry.term}
              </button>
            );
          })}
        </div>
        {activeEntry && (
          <div
            role="note"
            className="mt-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs leading-snug text-[var(--ink-secondary)]"
          >
            <span className="font-semibold text-[var(--ink-primary)]">{activeEntry.term}:</span>{' '}
            {activeEntry.meaning}
          </div>
        )}
      </div>
    </div>
  );
}

export function ChronicleExperience() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [themeSpinTick, setThemeSpinTick] = useState(0);
  const [selectedEntity, setSelectedEntity] = useState<HistoricalEntity | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [bibOpen, setBibOpen] = useState(false);
  const [resumeWithAudio, setResumeWithAudio] = useState(false);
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

  const {
    activeEraId,
    setActiveEraId,
    activeScene,
    activeSceneId,
    setActiveSceneId,
    currentEraScenes,
    savedSceneId,
    suppressObserverFor,
    syncUrlHash,
  } = useActiveScene(FULL_SCENES, {
    onExternalNavigate: clearEraFlip,
  });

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

  // Wheel & Keyboard controls while EraPageFlipOverlay is in reading phase (AUD-008)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!eraFlip || eraFlip.phase !== 'reading') return;

    const { token, openedAt, direction } = eraFlip;

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      if (Date.now() - openedAt < 650) return;

      const shouldFlip =
        direction === 'forward' ? e.deltaY >= 12 : Math.abs(e.deltaY) >= 12;
      if (shouldFlip) {
        startFlipPhase(token);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const overlayEl = document.querySelector('[data-testid="era-page-flip-overlay"]');
      const target = e.target;
      const isWithinOverlayOrBody =
        target === document.body ||
        target === document.documentElement ||
        (target instanceof Node && Boolean(overlayEl?.contains(target)));

      if (!isWithinOverlayOrBody) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        clearEraFlip();
        return;
      }

      const allowedKeys =
        direction === 'forward'
          ? [' ', 'Enter', 'ArrowDown', 'PageDown']
          : [' ', 'Enter', 'ArrowDown', 'PageDown', 'ArrowUp', 'PageUp', 'ArrowLeft'];

      if (allowedKeys.includes(e.key)) {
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
  }, [eraFlip, startFlipPhase, clearEraFlip]);

  const { stepToScene, stepToEra } = useSceneStepper({
    allScenes: FULL_SCENES,
    currentEraScenes,
    activeEraId,
    activeSceneId,
    setActiveEraId,
    setActiveSceneId,
    suppressObserverFor,
    syncUrlHash,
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

  const activeIdxInEra = useMemo(() => {
    const idx = currentEraScenes.findIndex((s) => s.id === activeSceneId);
    return idx === -1 ? 0 : idx;
  }, [currentEraScenes, activeSceneId]);

  const nextEraObj = useMemo(() => {
    const eraIdx = VIET_NAM_SU_LUOC_MANIFEST.eras.findIndex((e) => e.id === activeEraId);
    if (eraIdx === -1 || eraIdx >= VIET_NAM_SU_LUOC_MANIFEST.eras.length - 1) {
      return null;
    }
    return VIET_NAM_SU_LUOC_MANIFEST.eras[eraIdx + 1];
  }, [activeEraId]);

  const selectedEntityRelatedScenes = useMemo(() => {
    if (!selectedEntity) return [];
    return FULL_SCENES.filter((s) => s.featuredEntityIds.includes(selectedEntity.id)).map((s) => ({
      id: s.id,
      index: s.index,
      title: s.title,
    }));
  }, [selectedEntity]);

  const getMobileTab = (sceneId: string): 'story' | 'visual' =>
    mobileTabByScene[sceneId] ?? 'story';

  const setMobileTab = (sceneId: string, tab: 'story' | 'visual') => {
    setMobileTabByScene((prev) => ({ ...prev, [sceneId]: tab }));
  };

  const handleMobileTabKeyDown = (
    e: ReactKeyboardEvent<HTMLDivElement>,
    sceneId: string,
    currentTab: 'story' | 'visual'
  ) => {
    let nextTab: 'story' | 'visual' | null = null;
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      nextTab = currentTab === 'story' ? 'visual' : 'story';
    } else if (e.key === 'Home') {
      nextTab = 'story';
    } else if (e.key === 'End') {
      nextTab = 'visual';
    }
    if (!nextTab) return;
    e.preventDefault();
    setMobileTab(sceneId, nextTab);
    const nextBtn = document.getElementById(`${sceneId}-tab-${nextTab}`);
    nextBtn?.focus();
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

  const scrollToScene = useCallback(
    (sceneId: string, opts?: StepToSceneOptions) => {
      const target = FULL_SCENES.find((s) => s.id === sceneId);
      if (target && (target.eraId === activeEraId || opts?.skipEraFlip) && eraFlipRef.current) {
        clearEraFlip();
      }
      stepToScene(sceneId, opts);
    },
    [activeEraId, clearEraFlip, stepToScene]
  );

  const handleOpenBibliography = useCallback(() => {
    setBibOpen(true);
    scrollToScene('scene-56', { instant: true, skipEraFlip: true, historyMode: 'push' });
  }, [scrollToScene]);

  const handleStartJourney = async () => {
    await audioEngineRef.current?.startOrResume();
    scrollToScene('scene-02');
  };

  const handleStartSilent = () => {
    scrollToScene('scene-02');
  };

  const handleResumeSaved = async () => {
    if (!savedSceneId) return;
    if (resumeWithAudio) {
      await audioEngineRef.current?.startOrResume();
    }
    scrollToScene(savedSceneId);
  };

  const savedSceneObj = savedSceneId
    ? FULL_SCENES.find((s) => s.id === savedSceneId) ?? null
    : null;

  const liveAnnouncement = useMemo(() => {
    if (!activeScene) return '';
    return `Cảnh ${String(activeScene.index).padStart(2, '0')}/${FULL_SCENES.length}: ${activeScene.title} — ${activeScene.eraLabel} (${activeScene.yearLabel})`;
  }, [activeScene]);

  const getVisualTabMeta = (scene: StoryScene) => {
    if (scene.visualMode === 'dynasty-chart') {
      return { label: 'Biểu đồ Triều đại', Icon: BarChart3 };
    }
    if (scene.visualMode === 'tactical-battle') {
      return { label: 'Sơ đồ Trận đánh', Icon: Swords };
    }
    if (scene.visualMode === 'artwork') {
      return { label: 'Tranh & Tư liệu', Icon: ImageIcon };
    }
    return { label: 'Bản đồ Cương vực', Icon: Compass };
  };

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
        onOpenBibliography={handleOpenBibliography}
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

      <main
        id="main-content"
        tabIndex={-1}
        className="w-full focus:outline-none"
        data-active-era={activeEraId}
      >
        <h1 className="sr-only">Dòng Chảy Sử Việt — Triển lãm Việt Nam Sử Lược</h1>
        <p className="sr-only" aria-live="polite" aria-atomic="true">
          {liveAnnouncement}
        </p>

        {currentEraScenes.map((scene, idxInEra) => {
          const isHero = scene.isHero === true || scene.id === 'scene-01';
          const isEpilogue = scene.visualMode === 'epilogue';
          const isCurrent = scene.id === activeSceneId;
          const isNearActive = activeEraId === 'era-1' || Math.abs(idxInEra - activeIdxInEra) <= 2;
          const isLastInEra = idxInEra === currentEraScenes.length - 1;
          const artworkSrc1280 = scene.artworkSrc ? withBasePath(scene.artworkSrc) : null;
          const artworkSrc768 = scene.artworkSrc
            ? withBasePath(toResponsiveArtwork768(scene.artworkSrc))
            : null;
          const artworkObjectPosition = scene.artworkFocus ?? '50% 40%';
          const moodTrack =
            AUDIO_TRACKS[scene.audioMood] ?? AUDIO_TRACKS[scene.eraId] ?? AUDIO_TRACKS.ambient;

          return (
            <section
              key={scene.id}
              id={scene.id}
              data-scene-id={scene.id}
              data-era-id={scene.eraId}
              data-audio-mood={scene.audioMood}
              className="scene-stage relative flex min-h-0 w-full items-center border-b border-[var(--border-subtle)] py-1 md:min-h-[calc(100dvh-120px)] md:py-2"
            >
              {artworkSrc1280 && artworkSrc768 && (
                <div
                  className="pointer-events-none absolute inset-0 overflow-hidden"
                  aria-hidden="true"
                >
                  <img
                    src={artworkSrc1280}
                    srcSet={`${artworkSrc768} 768w, ${artworkSrc1280} 1280w`}
                    sizes="100vw"
                    width={1280}
                    height={720}
                    alt=""
                    loading={isNearActive ? 'eager' : 'lazy'}
                    fetchPriority={idxInEra === activeIdxInEra ? 'high' : 'low'}
                    decoding={idxInEra === 0 ? 'sync' : 'async'}
                    style={{ objectPosition: artworkObjectPosition }}
                    className="h-full w-full object-cover"
                  />
                  <div className="scene-artwork-scrim absolute inset-0" />
                </div>
              )}

              <div className="relative z-10 mx-auto w-full max-w-7xl px-3 sm:px-6 md:pr-28 lg:px-8 lg:pr-32">
                {isHero ? (
                  <div className="grid gap-3 md:gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="reading-panel rounded-[8px] p-4 sm:p-7 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--accent-bronze)]">
                        <span>{VIET_NAM_SU_LUOC_MANIFEST.sourceScopeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{scene.yearLabel}</span>
                      </div>

                      <h2 className="mt-2.5 font-[family-name:var(--font-display)] text-3xl font-semibold leading-tight text-[var(--ink-primary)] sm:mt-3 sm:text-5xl">
                        {scene.title}
                      </h2>

                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:mt-3 sm:text-base">
                        {scene.subtitle}
                      </p>

                      <HistoricalQuoteFigure
                        verbatimQuote={scene.citation.verbatimQuote}
                        caption={`— Trần Trọng Kim, ${scene.citation.part} (${scene.citation.pageLabel})`}
                        className="mt-3 sm:mt-5"
                        collapsible={false}
                      />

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

                        <button
                          type="button"
                          onClick={handleStartSilent}
                          data-testid="start-silent-btn"
                          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-bronze)]"
                        >
                          <span>Đọc ngay (không nhạc)</span>
                          <ArrowDown className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} aria-hidden="true" />
                        </button>

                        {savedSceneObj && (
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                void handleResumeSaved();
                              }}
                              data-testid="resume-saved-btn"
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-2.5 text-sm font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
                            >
                              <History className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} aria-hidden="true" />
                              <span>
                                Tiếp tục Cảnh {String(savedSceneObj.index).padStart(2, '0')}
                              </span>
                            </button>

                            <label className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[4px] px-1.5 text-xs text-[var(--ink-secondary)]">
                              <input
                                type="checkbox"
                                checked={resumeWithAudio}
                                onChange={(e) => setResumeWithAudio(e.target.checked)}
                                className="h-4 w-4 accent-[var(--accent-cinnabar)]"
                              />
                              <span>Kèm nhạc sử</span>
                            </label>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="reading-panel rounded-[8px] p-4 sm:p-5 lg:col-span-5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-cinnabar)]">
                        <Sparkles className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                        <span>Ấn bản Hoàn chỉnh v{APP_VERSION} — Trọn bộ 53 Chương</span>
                      </div>
                      <p className="narrative-prose mt-2 text-[15px] leading-[1.6] text-[var(--ink-secondary)] md:text-sm md:leading-relaxed">
                        {scene.narrative}
                      </p>
                      <p className="mt-2.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-[12.5px] leading-snug text-[var(--ink-secondary)] md:text-xs">
                        <strong className="font-semibold text-[var(--ink-primary)]">Mẹo nhanh:</strong>{' '}
                        Cuộn trang hoặc dùng phím <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1 font-sans">↑</kbd>{' '}
                        <kbd className="rounded border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-1 font-sans">↓</kbd> để chuyển từng cảnh; mở <strong>Mục lục</strong> để tra nhanh sự kiện &amp; 32 danh nhân.
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2.5 text-[12.5px] text-[var(--ink-secondary)] sm:mt-4 sm:pt-3 md:text-xs">
                        <span className="tabular-nums">
                          Trình diễn: 5 Thời đại · 53 Chương ({FULL_SCENES.length} phân cảnh)
                        </span>
                        <button
                          type="button"
                          onClick={handleStartSilent}
                          className="inline-flex min-h-[44px] items-center gap-1 font-medium text-[var(--accent-cinnabar)]"
                        >
                          <span>Cuộn xuống</span>
                          <ArrowDown className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : isEpilogue ? (
                  <ReadingPanelWithFade className="reading-panel rounded-[8px] p-2.5 sm:p-6 md:max-h-[calc(100dvh-152px)] md:overflow-y-auto">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-[var(--border-subtle)] pb-2 md:gap-2 md:pb-4">
                      <div>
                        <span className="tabular-nums text-[12.5px] font-medium text-[var(--accent-bronze)] md:text-xs">
                          {scene.eraLabel} · {scene.yearLabel}
                        </span>
                        <h2 className="mt-0.5 font-[family-name:var(--font-display)] text-lg font-semibold leading-tight text-[var(--ink-primary)] sm:text-3xl md:mt-1">
                          {scene.title}
                        </h2>
                      </div>
                      <span className="tabular-nums text-[12.5px] font-medium text-[var(--ink-secondary)] md:text-xs">
                        Cảnh {String(scene.index).padStart(2, '0')}/{FULL_SCENES.length}
                      </span>
                    </div>

                    <div className="mt-2 grid min-w-0 gap-2.5 md:mt-5 md:gap-6 lg:grid-cols-12">
                      <div className="min-w-0 space-y-2 md:space-y-4 lg:col-span-5">
                        <p className="narrative-prose text-[15px] leading-[1.6] text-[var(--ink-primary)] md:text-base md:leading-relaxed">
                          {scene.narrative}
                        </p>
                        <HistoricalQuoteFigure
                          verbatimQuote={scene.citation.verbatimQuote}
                          caption={`— Trần Trọng Kim, ${scene.citation.part} (${scene.citation.pageLabel})`}
                          collapsible={false}
                        />
                      </div>

                      <div className="min-w-0 space-y-1.5 md:space-y-3 lg:col-span-7">
                        <h3 className="text-[13px] font-semibold text-[var(--ink-primary)] md:text-sm">
                          Lộ Trình 5 Thời Đại Trong Nguyên Tác Việt Nam Sử Lược
                        </h3>
                        <div className="overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                          <table className="w-full text-left text-[12px] tabular-nums md:text-xs">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                                <th className="px-2 py-1.5 font-medium md:px-3 md:py-2">Thời đại</th>
                                <th className="hidden whitespace-nowrap px-2 py-1.5 font-medium sm:table-cell md:px-3 md:py-2">
                                  Niên đại
                                </th>
                                <th className="whitespace-nowrap px-2 py-1.5 font-medium md:px-3 md:py-2">
                                  Số chương
                                </th>
                                <th className="whitespace-nowrap px-2 py-1.5 font-medium md:px-3 md:py-2">
                                  Trạng thái
                                </th>
                              </tr>
                            </thead>
                            <tbody>
                              {VIET_NAM_SU_LUOC_MANIFEST.eras.map((era) => (
                                <tr
                                  key={era.id}
                                  className="border-b border-[var(--border-subtle)] last:border-b-0 text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface)]"
                                >
                                  <td className="px-2 py-1.5 font-medium md:px-3 md:py-2">
                                    <button
                                      type="button"
                                      onClick={() => stepToEra(era.id)}
                                      className="touch-target-44 inline-flex min-h-[44px] items-center gap-1 text-left font-medium text-[var(--ink-primary)] hover:text-[var(--accent-cinnabar)] hover:underline md:min-h-[36px]"
                                    >
                                      <span>
                                        Phần {era.orderRoman}: {era.title}
                                      </span>
                                    </button>
                                  </td>
                                  <td className="hidden whitespace-nowrap px-2 py-1.5 text-[var(--ink-secondary)] sm:table-cell md:px-3 md:py-2">
                                    {era.spanLabel}
                                  </td>
                                  <td className="whitespace-nowrap px-2 py-1.5 md:px-3 md:py-2">
                                    {era.chapterCount} chương ({era.pageRange})
                                  </td>
                                  <td className="whitespace-nowrap px-2 py-1.5 font-medium md:px-3 md:py-2">
                                    <span className="inline-flex items-center gap-1.5 text-[var(--ink-primary)]">
                                      <span
                                        className="h-2 w-2 shrink-0 rounded-full bg-[var(--accent-cinnabar)]"
                                        aria-hidden="true"
                                      />
                                      <span>{sceneCounts[era.id]} cảnh</span>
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
                            aria-expanded={bibOpen}
                            aria-controls="dcsv-bibliography-panel"
                            onClick={() => setBibOpen((v) => !v)}
                            className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]"
                          >
                            <BookMarked className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} aria-hidden="true" />
                            <span>
                              Xem 26 sách soạn giả dùng kê cứu (tr. 237)
                            </span>
                            {bibOpen ? (
                              <ChevronUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                            ) : (
                              <ChevronDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                            )}
                          </button>

                          {bibOpen && (
                            <div
                              id="dcsv-bibliography-panel"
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
                  </ReadingPanelWithFade>
                ) : (
                  (() => {
                    const currentMobileTab = getMobileTab(scene.id);
                    const { label: visualTabLabel, Icon: VisualTabIcon } = getVisualTabMeta(scene);

                    return (
                      <div className="grid min-w-0 gap-1.5 md:gap-6 lg:grid-cols-12 lg:items-center">
                        <div
                          className="flex min-w-0 gap-1.5 md:hidden"
                          role="tablist"
                          aria-label="Chế độ xem phân cảnh"
                          onKeyDown={(e) => handleMobileTabKeyDown(e, scene.id, currentMobileTab)}
                        >
                          <button
                            id={`${scene.id}-tab-story`}
                            type="button"
                            role="tab"
                            aria-selected={currentMobileTab === 'story'}
                            aria-controls={`${scene.id}-panel-story`}
                            tabIndex={currentMobileTab === 'story' ? 0 : -1}
                            onClick={() => setMobileTab(scene.id, 'story')}
                            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                              currentMobileTab === 'story'
                                ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                            }`}
                          >
                            <BookOpenText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            <span>Câu chuyện</span>
                          </button>
                          <button
                            id={`${scene.id}-tab-visual`}
                            type="button"
                            role="tab"
                            aria-selected={currentMobileTab === 'visual'}
                            aria-controls={`${scene.id}-panel-visual`}
                            tabIndex={currentMobileTab === 'visual' ? 0 : -1}
                            onClick={() => setMobileTab(scene.id, 'visual')}
                            className={`inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                              currentMobileTab === 'visual'
                                ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]'
                            }`}
                          >
                            <VisualTabIcon className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                            <span>{visualTabLabel}</span>
                          </button>
                        </div>

                        <ReadingPanelWithFade
                          id={`${scene.id}-panel-story`}
                          role="tabpanel"
                          ariaLabelledBy={`${scene.id}-tab-story`}
                          className={`reading-panel min-w-0 rounded-[8px] p-2.5 sm:p-5 md:max-h-[calc(100dvh-152px)] md:overflow-y-auto ${
                            scene.visualMode === 'artwork' ? 'lg:col-span-7' : 'lg:col-span-5'
                          } ${currentMobileTab === 'story' ? 'block' : 'hidden md:block'}`}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1 text-[12.5px] md:gap-2 md:text-xs">
                            <span className="font-semibold text-[var(--accent-bronze)]">
                              {scene.eraLabel}
                            </span>
                            <span className="tabular-nums font-medium text-[var(--ink-secondary)]">
                              {scene.yearLabel} · Cảnh {String(scene.index).padStart(2, '0')}/{FULL_SCENES.length}
                            </span>
                          </div>

                          <h2 className="mt-1 font-[family-name:var(--font-display)] text-[19px] font-semibold leading-[1.25] text-[var(--ink-primary)] sm:text-3xl md:mt-2 md:leading-snug">
                            {scene.title}
                          </h2>

                          <p className="mt-0.5 text-[12.5px] font-medium leading-snug text-[var(--ink-secondary)] md:mt-1 md:text-sm">
                            {scene.subtitle}
                          </p>

                          <p className="narrative-prose mt-1.5 text-[15px] leading-[1.6] text-[var(--ink-primary)] md:mt-3 md:text-base md:leading-relaxed">
                            {scene.narrative}
                          </p>

                          <HistoricalQuoteFigure
                            verbatimQuote={scene.citation.verbatimQuote}
                            caption={`— ${scene.citation.part} · ${scene.citation.chapter} (${scene.citation.pageLabel})`}
                            glossary={scene.glossary}
                            className="mt-1.5 md:mt-3"
                          />

                          {scene.glossary && scene.glossary.length > 0 && (
                            <div className="hidden md:block">
                              <GlossaryChips entries={scene.glossary} />
                            </div>
                          )}

                          {scene.featuredEntityIds.length > 0 && (
                            <div className="mt-1.5 flex flex-wrap items-center gap-1.5 md:mt-3.5 md:gap-2">
                              {scene.featuredEntityIds.map((eid) => {
                                const ent = HISTORICAL_ENTITIES[eid];
                                if (!ent) return null;
                                return (
                                  <button
                                    key={eid}
                                    type="button"
                                    onClick={() => setSelectedEntity(ent)}
                                    data-testid={`entity-open-${eid}`}
                                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-1 pr-2.5 pl-1.5 text-[12.5px] font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] md:gap-2 md:py-1.5 md:pr-3 md:text-xs"
                                  >
                                    <EntityAvatar
                                      src={ent.avatarSrc}
                                      thumbSrc={ent.thumbSrc}
                                      name={ent.name}
                                      size="sm"
                                      priority={isNearActive}
                                      decorative
                                    />
                                    <span>Hồ sơ: {ent.name}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </ReadingPanelWithFade>

                        <div
                          id={`${scene.id}-panel-visual`}
                          role="tabpanel"
                          aria-labelledby={`${scene.id}-tab-visual`}
                          className={`min-w-0 ${
                            scene.visualMode === 'artwork' ? 'lg:col-span-5' : 'lg:col-span-7'
                          } ${currentMobileTab === 'visual' ? 'block' : 'hidden md:block'}`}
                        >
                          {(scene.visualMode === 'territory-map' || scene.visualMode === 'artwork-map') &&
                            scene.mapStage && (
                              <TerritoryEvolutionMap
                                activeStage={scene.mapStage}
                                asOfYear={scene.mapAsOfYear}
                              />
                            )}

                          {scene.visualMode === 'dynasty-chart' && (
                            <DynastyTimelineChart
                              initialGroup={scene.dynastyFocus?.group}
                              focusDynastyId={scene.dynastyFocus?.dynastyId}
                              instanceId={scene.id}
                            />
                          )}

                          {scene.visualMode === 'tactical-battle' && scene.battleId && (
                            <BattleTacticalStage battleId={scene.battleId} />
                          )}

                          {scene.visualMode === 'artwork' && (
                            <div className="reading-panel overflow-hidden rounded-[8px] p-3 sm:p-4">
                              {artworkSrc1280 && artworkSrc768 && (
                                <div className="mb-3 overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                                  <img
                                    src={artworkSrc1280}
                                    srcSet={`${artworkSrc768} 768w, ${artworkSrc1280} 1280w`}
                                    sizes="(max-width: 767px) 92vw, 42vw"
                                    width={1280}
                                    height={720}
                                    alt={scene.artworkAlt ?? scene.title}
                                    loading={isNearActive ? 'eager' : 'lazy'}
                                    decoding="async"
                                    style={{ objectPosition: artworkObjectPosition }}
                                    className="aspect-[16/9] w-full object-cover"
                                  />
                                </div>
                              )}
                              <div className="flex flex-wrap items-center justify-between gap-1.5 text-[12.5px] font-semibold text-[var(--accent-bronze)] md:text-xs">
                                <span>
                                  Tranh &amp; Tư liệu {isCurrent ? '(Đang hiển thị)' : ''}
                                </span>
                                {moodTrack && (
                                  <span className="inline-flex items-center gap-1 font-normal text-[var(--ink-secondary)]">
                                    <Music className="h-3.5 w-3.5 text-[var(--accent-bronze)]" strokeWidth={1.5} aria-hidden="true" />
                                    <span>{moodTrack.label}</span>
                                  </span>
                                )}
                              </div>
                              <p className="mt-1.5 text-[13.5px] leading-relaxed text-[var(--ink-secondary)] md:text-sm">
                                {scene.citation.part} — {scene.citation.chapter} ({scene.citation.pageLabel}).
                                {scene.artworkAlt ? ` ${scene.artworkAlt}.` : ''}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })()
                )}

                {isLastInEra && nextEraObj && (
                  <div className="mt-1.5 flex justify-end md:mt-2.5">
                    <button
                      type="button"
                      onClick={() => stepToEra(nextEraObj.id)}
                      data-testid="next-era-cta"
                      className="reading-panel inline-flex min-h-[44px] items-center gap-2 rounded-[4px] px-4 py-2 text-xs font-semibold text-[var(--accent-cinnabar)] transition-colors hover:border-[var(--accent-cinnabar)] sm:text-sm lg:min-h-[38px]"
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

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5 pb-16 text-center text-xs text-[var(--ink-secondary)] md:pb-5">
        <div className="mx-auto max-w-7xl px-4">
          Dòng Chảy Sử Việt · Ấn bản Hoàn chỉnh v{APP_VERSION} — Trọn bộ 53 Chương ({FULL_SCENES.length}{' '}
          phân cảnh) · Dựa trên nguyên tác <em>Việt Nam Sử Lược</em> của Trần Trọng Kim (tr. 3–237).
        </div>
      </footer>

      <EntityDetailDrawer
        entity={selectedEntity}
        onClose={() => setSelectedEntity(null)}
        relatedScenes={selectedEntityRelatedScenes}
        onSelectScene={(sceneId) => {
          setSelectedEntity(null);
          scrollToScene(sceneId);
        }}
      />
    </div>
  );
}
