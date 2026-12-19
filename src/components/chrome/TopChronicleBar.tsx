'use client';

import {
  type KeyboardEvent as ReactKeyboardEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  AlertCircle,
  BookMarked,
  BookOpen,
  List,
  Loader2,
  Moon,
  Music,
  Pause,
  Play,
  Search,
  Sun,
  Swords,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import audioConfig from '@/data/audio-config.json';
import { EraSwitcherBar } from '@/components/chrome/EraSwitcherBar';
import { EntityAvatar } from '@/components/visuals/EntityAvatar';
import { useDialogFocus } from '@/hooks/useDialogFocus';
import { APP_VERSION } from '@/lib/version';
import type {
  EraId,
  EraOverview,
  HistoricalEntity,
  StoryScene,
} from '@/data/works/viet-nam-su-luoc/types';
import type { AudioEngineStatus } from '@/lib/audio/AdaptiveAudioEngine';

interface TopChronicleBarProps {
  allScenes: StoryScene[];
  eras: EraOverview[];
  sceneCounts: Record<EraId, number>;
  activeEraId: EraId;
  activeScene: StoryScene;
  entities: Record<string, HistoricalEntity>;
  theme: 'light' | 'dark';
  themeSpinTick: number;
  onToggleTheme: (triggerEl?: HTMLElement | null) => void;
  audioStatus: AudioEngineStatus;
  onToggleAudio: () => void;
  onVolumeChange: (val: number) => void;
  onSelectEra: (eraId: EraId) => void;
  onSelectScene: (sceneId: string) => void;
  onSelectEntity: (entity: HistoricalEntity) => void;
  onTocOpenChange?: (open: boolean) => void;
  onOpenBibliography?: () => void;
}

function normalizeVietnamese(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'd')
    .toLowerCase()
    .trim();
}

function getVisualModeLabel(scene: StoryScene): string {
  if (scene.isHero) return 'Mở đầu';
  switch (scene.visualMode) {
    case 'tactical-battle':
      return 'Lược đồ trận';
    case 'territory-map':
      return 'Bản đồ cương vực';
    case 'artwork-map':
      return 'Tranh & Bản đồ';
    case 'dynasty-chart':
      return 'Biểu đồ triều đại';
    case 'epilogue':
      return 'Tổng kết';
    case 'artwork':
    default:
      return scene.audioMood === 'battle' ? 'Trống trận' : 'Tranh tư liệu';
  }
}

export function TopChronicleBar({
  allScenes,
  eras,
  sceneCounts,
  activeEraId,
  activeScene,
  entities,
  theme,
  themeSpinTick,
  onToggleTheme,
  audioStatus,
  onToggleAudio,
  onVolumeChange,
  onSelectEra,
  onSelectScene,
  onSelectEntity,
  onTocOpenChange,
  onOpenBibliography,
}: TopChronicleBarProps) {
  const [tocOpen, setTocOpen] = useState(false);
  const [tocTab, setTocTab] = useState<'scenes' | 'entities'>('scenes');
  const [searchQuery, setSearchQuery] = useState('');
  const [volumePopoverOpen, setVolumePopoverOpen] = useState(false);

  const tocDialogRef = useRef<HTMLDivElement>(null);
  const tocNavRef = useRef<HTMLDivElement>(null);
  const tocTabScenesRef = useRef<HTMLButtonElement>(null);
  const tocTabEntitiesRef = useRef<HTMLButtonElement>(null);
  const volumePopoverWrapRef = useRef<HTMLDivElement>(null);
  const lastNonZeroVolumeRef = useRef<number>(audioStatus.volume > 0 ? audioStatus.volume : 0.45);

  if (audioStatus.volume > 0) {
    lastNonZeroVolumeRef.current = audioStatus.volume;
  }

  useDialogFocus(tocOpen, tocDialogRef, {
    initialFocusSelector: '[data-testid="toc-search-input"]',
  });

  const updateTocOpen = useCallback(
    (next: boolean) => {
      setTocOpen(next);
      if (next) {
        setVolumePopoverOpen(false);
      } else {
        setSearchQuery('');
        setTocTab('scenes');
      }
      onTocOpenChange?.(next);
    },
    [onTocOpenChange]
  );

  useEffect(() => {
    if (!tocOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        updateTocOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [tocOpen, updateTocOpen]);

  useEffect(() => {
    if (!volumePopoverOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (
        volumePopoverWrapRef.current &&
        e.target instanceof Node &&
        !volumePopoverWrapRef.current.contains(e.target)
      ) {
        setVolumePopoverOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVolumePopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [volumePopoverOpen]);

  const tracks = audioConfig.tracks as Record<
    string,
    { src: string; label: string; bpm?: number; description?: string }
  >;
  const trackInfo =
    tracks[audioStatus.mood] ?? tracks['era-1'] ?? tracks.ambient ?? {
      src: '',
      label: 'Nhạc Sử Việt',
    };

  const normalizedQuery = normalizeVietnamese(searchQuery);

  const groupedMatches = useMemo(() => {
    const matchedScenes = !normalizedQuery
      ? allScenes
      : allScenes.filter((scene) => {
          const entityTokens = scene.featuredEntityIds
            .map((eid) => {
              const ent = entities[eid];
              if (!ent) return '';
              return [ent.name, ...(ent.aliases ?? [])].join(' ');
            })
            .join(' ');
          const haystack = normalizeVietnamese(
            [
              String(scene.index),
              String(scene.index).padStart(2, '0'),
              scene.title,
              scene.subtitle,
              scene.narrative,
              scene.citation.chapter,
              scene.citation.part,
              scene.yearLabel,
              scene.eraLabel,
              entityTokens,
            ].join(' ')
          );
          return haystack.includes(normalizedQuery);
        });

    return eras
      .map((era) => ({
        era,
        scenes: matchedScenes.filter((s) => s.eraId === era.id),
      }))
      .filter((group) => group.scenes.length > 0);
  }, [allScenes, entities, eras, normalizedQuery]);

  const totalMatchCount = useMemo(
    () => groupedMatches.reduce((acc, g) => acc + g.scenes.length, 0),
    [groupedMatches]
  );

  const entityList = useMemo(() => Object.values(entities), [entities]);

  const matchedEntities = useMemo(() => {
    if (!normalizedQuery) return entityList;
    return entityList.filter((ent) => {
      const haystack = normalizeVietnamese(
        [ent.name, ...(ent.aliases ?? []), ent.title, ent.era, ent.years].join(' ')
      );
      return haystack.includes(normalizedQuery);
    });
  }, [entityList, normalizedQuery]);

  useEffect(() => {
    if (!tocOpen || tocTab !== 'scenes' || normalizedQuery) return;
    const rafId = window.requestAnimationFrame(() => {
      const nav = tocNavRef.current;
      if (!nav) return;
      const activeEl = nav.querySelector<HTMLElement>(
        `[data-testid="toc-item-${activeScene.id}"]`
      );
      if (!activeEl) return;
      const navRect = nav.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();
      const targetScrollTop =
        nav.scrollTop + (itemRect.top - navRect.top) - nav.clientHeight / 2 + itemRect.height / 2;
      nav.scrollTop = Math.max(0, Math.round(targetScrollTop));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [tocOpen, tocTab, normalizedQuery, activeScene.id]);

  const handleTocTabKeyDown = (e: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') {
      e.preventDefault();
      let nextTab: 'scenes' | 'entities';
      if (e.key === 'Home') {
        nextTab = 'scenes';
      } else if (e.key === 'End') {
        nextTab = 'entities';
      } else {
        nextTab = tocTab === 'scenes' ? 'entities' : 'scenes';
      }
      setTocTab(nextTab);
      if (nextTab === 'scenes') {
        tocTabScenesRef.current?.focus();
      } else {
        tocTabEntitiesRef.current?.focus();
      }
    }
  };

  const audioButtonLabel = audioStatus.isLoading
    ? `Đang nạp nhạc nền: ${trackInfo.label}`
    : audioStatus.error
      ? `Lỗi tải nhạc nền (${audioStatus.error}). Nhấn để thử lại`
      : audioStatus.isPlaying
        ? `Tạm dừng nhạc nền: ${trackInfo.label}`
        : `Bật nhạc nền: ${trackInfo.label}`;

  const audioButtonText = audioStatus.isLoading
    ? 'Đang nạp nhạc…'
    : audioStatus.error
      ? 'Lỗi nhạc · Thử lại'
      : trackInfo.label;

  return (
    <>
      <header
        className="sticky-chronicle-header sticky top-0 z-40 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
        aria-label="Thanh điều hướng triển lãm lịch sử"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-1.5 sm:px-6 sm:py-2">
          <div className="flex min-w-0 items-center gap-3">
            <a
              href="#scene-01"
              onClick={(e) => {
                e.preventDefault();
                onSelectScene('scene-01');
              }}
              className="flex min-h-[44px] min-w-0 items-center gap-2 rounded-[4px] px-1.5 text-left font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink-primary)] sm:px-2 sm:text-lg"
            >
              <BookOpen
                className="h-5 w-5 shrink-0 text-[var(--accent-cinnabar)]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <span className="truncate">Dòng Chảy Sử Việt</span>
            </a>

            <div className="hidden min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap border-l border-[var(--border-subtle)] pl-3 text-xs text-[var(--ink-secondary)] md:flex">
              <span className="truncate font-medium text-[var(--accent-bronze)]">
                {activeScene.eraLabel}
              </span>
              <span className="shrink-0" aria-hidden="true">
                ·
              </span>
              <span className="shrink-0 tabular-nums font-medium text-[var(--ink-primary)]">
                {activeScene.yearLabel}
              </span>
              <span className="shrink-0" aria-hidden="true">
                ·
              </span>
              <span className="shrink-0 tabular-nums">
                Cảnh {String(activeScene.index).padStart(2, '0')}/{allScenes.length}
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={onToggleAudio}
              aria-busy={audioStatus.isLoading}
              title={audioStatus.error ?? audioButtonLabel}
              className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-2 rounded-[4px] border px-2.5 text-xs font-medium transition-colors sm:px-3 ${
                audioStatus.error
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] text-[var(--accent-cinnabar)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--accent-cinnabar)]'
              }`}
              aria-label={audioButtonLabel}
              data-testid="audio-toggle-btn"
            >
              {audioStatus.error ? (
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : audioStatus.mood === 'battle' ? (
                <Swords
                  className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <Music
                  className="h-4 w-4 shrink-0 text-[var(--accent-bronze)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              <span className="hidden max-w-[150px] truncate lg:inline">{audioButtonText}</span>
              {audioStatus.isLoading ? (
                <Loader2
                  className="h-3.5 w-3.5 shrink-0 animate-spin"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              ) : audioStatus.isPlaying ? (
                <Pause className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Play className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              )}
            </button>

            <div className="hidden min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 xl:flex">
              {audioStatus.volume === 0 ? (
                <VolumeX
                  className="h-4 w-4 text-[var(--ink-secondary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <Volume2
                  className="h-4 w-4 text-[var(--ink-secondary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
              <label htmlFor="dcsv-volume-slider" className="sr-only">
                Âm lượng nhạc nền
              </label>
              <input
                id="dcsv-volume-slider"
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={audioStatus.volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="h-1.5 w-20 cursor-pointer accent-[var(--accent-cinnabar)]"
              />
            </div>

            <div ref={volumePopoverWrapRef} className="relative xl:hidden">
              <button
                type="button"
                onClick={() => setVolumePopoverOpen((prev) => !prev)}
                aria-expanded={volumePopoverOpen}
                aria-controls="dcsv-volume-popover"
                aria-label="Điều chỉnh âm lượng nhạc nền"
                title="Điều chỉnh âm lượng"
                data-testid="volume-popover-btn"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
              >
                {audioStatus.volume === 0 ? (
                  <VolumeX className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                ) : (
                  <Volume2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                )}
              </button>

              {volumePopoverOpen && (
                <div
                  id="dcsv-volume-popover"
                  role="region"
                  aria-label="Điều chỉnh âm lượng"
                  className="absolute right-0 mt-1.5 flex w-56 items-center gap-2 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-2.5 shadow-[var(--shadow-panel)]"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onVolumeChange(audioStatus.volume === 0 ? lastNonZeroVolumeRef.current : 0)
                    }
                    aria-label={audioStatus.volume === 0 ? 'Bỏ tắt tiếng' : 'Tắt tiếng'}
                    className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
                  >
                    {audioStatus.volume === 0 ? (
                      <VolumeX className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Volume2 className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                  <div className="min-w-0 flex-1">
                    <div className="mb-1 flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
                      <label htmlFor="dcsv-volume-slider-popover" className="font-medium">
                        Âm lượng
                      </label>
                      <span className="tabular-nums">{Math.round(audioStatus.volume * 100)}%</span>
                    </div>
                    <input
                      id="dcsv-volume-slider-popover"
                      data-testid="volume-slider-popover"
                      type="range"
                      min={0}
                      max={1}
                      step={0.05}
                      value={audioStatus.volume}
                      onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                      className="h-2 w-full cursor-pointer accent-[var(--accent-cinnabar)]"
                    />
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={(e) => onToggleTheme(e.currentTarget)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
              aria-pressed={theme === 'dark'}
              aria-label="Chế độ giao diện tối"
              title={
                theme === 'dark'
                  ? 'Đang bật Giao diện Tối — Nhấn để chuyển sang Sáng'
                  : 'Đang bật Giao diện Sáng — Nhấn để chuyển sang Tối'
              }
              data-testid="theme-toggle-btn"
            >
              {theme === 'dark' ? (
                <Sun
                  key={`sun-${themeSpinTick}`}
                  className={`h-4 w-4 text-[var(--accent-bronze)]${themeSpinTick > 0 ? ' theme-icon-spin' : ''}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              ) : (
                <Moon
                  key={`moon-${themeSpinTick}`}
                  className={`h-4 w-4 text-[var(--ink-primary)]${themeSpinTick > 0 ? ' theme-icon-spin' : ''}`}
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              )}
            </button>

            <button
              type="button"
              onClick={() => updateTocOpen(true)}
              className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] sm:px-3"
              aria-label={`Mục lục ${allScenes.length} phân cảnh`}
              data-testid="toc-open-btn"
            >
              <List className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
              <span className="hidden sm:inline">Mục lục</span>
            </button>
          </div>
        </div>

        <EraSwitcherBar
          eras={eras}
          activeEraId={activeEraId}
          sceneCounts={sceneCounts}
          onSelectEra={onSelectEra}
        />

        <div className="h-[2px] w-full bg-[var(--border-subtle)]">
          <div
            className="h-full origin-left bg-[var(--accent-cinnabar)] transition-transform duration-300"
            style={{
              transform: `scaleX(${activeScene.index / Math.max(1, allScenes.length)})`,
            }}
          />
        </div>
      </header>

      {tocOpen && (
        <div
          ref={tocDialogRef}
          className="fixed inset-0 z-50 flex justify-end bg-black/45"
          role="dialog"
          aria-modal="true"
          aria-label={`Mục lục ${allScenes.length} phân cảnh`}
          onClick={(e) => {
            if (e.target === e.currentTarget) updateTocOpen(false);
          }}
        >
          <div className="flex h-full w-full max-w-md flex-col border-l border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--border-subtle)] px-5 py-4">
              <div>
                <h2 className="font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink-primary)]">
                  Hành Trình {allScenes.length} Phân Cảnh
                </h2>
                <p className="text-xs text-[var(--ink-secondary)]">
                  Ấn bản Hoàn chỉnh v{APP_VERSION} — 53 Chương · {entityList.length} Danh nhân
                </p>
              </div>
              <button
                type="button"
                onClick={() => updateTocOpen(false)}
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
                aria-label="Đóng mục lục"
                data-testid="toc-close-btn"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="shrink-0 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3">
              <label htmlFor="dcsv-toc-search" className="sr-only">
                Tìm kiếm chương, năm, Thời đại hoặc danh nhân
              </label>
              <div className="relative flex items-center">
                <Search
                  className="pointer-events-none absolute left-3 h-4 w-4 text-[var(--ink-secondary)]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <input
                  id="dcsv-toc-search"
                  type="search"
                  data-testid="toc-search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Tìm chương, sự kiện, năm, danh nhân (không cần dấu)..."
                  className="min-h-[44px] w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] py-2 pr-12 pl-9 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-secondary)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Xóa từ khóa tìm kiếm"
                    className="absolute right-0 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    <X className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                )}
              </div>
              <div className="mt-2.5 flex gap-1.5" role="tablist" aria-label="Chế độ xem mục lục">
                <button
                  ref={tocTabScenesRef}
                  id="toc-tab-scenes-btn"
                  type="button"
                  role="tab"
                  aria-selected={tocTab === 'scenes'}
                  aria-controls="toc-panel-scenes"
                  tabIndex={tocTab === 'scenes' ? 0 : -1}
                  data-testid="toc-tab-scenes"
                  onClick={() => setTocTab('scenes')}
                  onKeyDown={handleTocTabKeyDown}
                  className={`min-h-[44px] flex-1 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                    tocTab === 'scenes'
                      ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
                  }`}
                >
                  Phân cảnh ({allScenes.length})
                </button>
                <button
                  ref={tocTabEntitiesRef}
                  id="toc-tab-entities-btn"
                  type="button"
                  role="tab"
                  aria-selected={tocTab === 'entities'}
                  aria-controls="toc-panel-entities"
                  tabIndex={tocTab === 'entities' ? 0 : -1}
                  data-testid="toc-tab-entities"
                  onClick={() => setTocTab('entities')}
                  onKeyDown={handleTocTabKeyDown}
                  className={`min-h-[44px] flex-1 rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                    tocTab === 'entities'
                      ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
                  }`}
                >
                  Danh nhân ({entityList.length})
                </button>
              </div>
              <div className="mt-1.5 flex items-center justify-between text-[11px] text-[var(--ink-secondary)]">
                <span className="tabular-nums">
                  {tocTab === 'entities'
                    ? normalizedQuery
                      ? `Tìm thấy ${matchedEntities.length}/${entityList.length} danh nhân`
                      : `Trọn bộ ${entityList.length} danh nhân lịch sử`
                    : normalizedQuery
                      ? `Tìm thấy ${totalMatchCount}/${allScenes.length} phân cảnh`
                      : `Đủ 5 Thời đại · ${allScenes.length} phân cảnh`}
                </span>
                <span>Hỗ trợ gõ không dấu</span>
              </div>
            </div>

            <div
              ref={tocNavRef}
              className="flex-1 overflow-y-auto p-4"
              data-allow-inner-scroll="true"
            >
              <div
                role="tabpanel"
                id="toc-panel-entities"
                aria-labelledby="toc-tab-entities-btn"
                hidden={tocTab !== 'entities'}
              >
                {tocTab === 'entities' &&
                  (matchedEntities.length === 0 ? (
                    <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-center">
                      <p className="text-sm font-medium text-[var(--ink-primary)]">
                        Không tìm thấy danh nhân khớp “{searchQuery}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="mt-3 inline-flex min-h-[44px] items-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--accent-cinnabar)]"
                      >
                        Hiển thị toàn bộ {entityList.length} danh nhân
                      </button>
                    </div>
                  ) : (
                    <ul className="grid grid-cols-1 gap-2">
                      {matchedEntities.map((ent) => (
                        <li key={ent.id}>
                          <button
                            type="button"
                            data-testid={`toc-entity-item-${ent.id}`}
                            onClick={() => {
                              updateTocOpen(false);
                              onSelectEntity(ent);
                            }}
                            className="flex min-h-[68px] w-full items-center gap-3 rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2.5 text-left transition-colors hover:border-[var(--accent-cinnabar)]"
                          >
                            <EntityAvatar
                              src={ent.avatarSrc}
                              thumbSrc={ent.thumbSrc}
                              name={ent.name}
                              size="md"
                              decorative
                            />
                            <div className="min-w-0 flex-1">
                              <div className="truncate text-sm font-semibold text-[var(--ink-primary)]">
                                {ent.name}
                              </div>
                              <div className="mt-0.5 line-clamp-1 text-xs text-[var(--ink-secondary)]">
                                {ent.title}
                              </div>
                              <div className="mt-0.5 tabular-nums text-[11px] font-medium text-[var(--accent-bronze)]">
                                {ent.era} · {ent.years}
                              </div>
                            </div>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ))}
              </div>

              <div
                role="tabpanel"
                id="toc-panel-scenes"
                aria-labelledby="toc-tab-scenes-btn"
                hidden={tocTab !== 'scenes'}
              >
                {tocTab === 'scenes' &&
                  (groupedMatches.length === 0 ? (
                    <div className="rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-center">
                      <p className="text-sm font-medium text-[var(--ink-primary)]">
                        Không tìm thấy phân cảnh khớp “{searchQuery}”.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSearchQuery('')}
                        className="mt-3 inline-flex min-h-[44px] items-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-medium text-[var(--accent-cinnabar)]"
                      >
                        Hiển thị toàn bộ {allScenes.length} phân cảnh
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {groupedMatches.map(({ era, scenes }) => (
                        <div key={era.id}>
                          <div className="mb-2 flex items-center justify-between border-b border-[var(--border-subtle)] pb-1.5">
                            <h3 className="text-xs font-semibold text-[var(--accent-bronze)]">
                              Phần {era.orderRoman}: {era.title}
                            </h3>
                            <span className="tabular-nums text-[11px] text-[var(--ink-secondary)]">
                              {scenes.length} cảnh
                            </span>
                          </div>

                          <ul className="space-y-2">
                            {scenes.map((scene) => {
                              const isCurrent = scene.id === activeScene.id;
                              return (
                                <li key={scene.id}>
                                  <button
                                    type="button"
                                    data-testid={`toc-item-${scene.id}`}
                                    aria-current={isCurrent ? 'location' : undefined}
                                    onClick={() => {
                                      updateTocOpen(false);
                                      onSelectScene(scene.id);
                                    }}
                                    className={`flex min-h-[52px] w-full items-start justify-between gap-3 rounded-[4px] border px-3.5 py-2.5 text-left transition-colors ${
                                      isCurrent
                                        ? 'border-[var(--accent-cinnabar)] bg-[var(--bg-surface)]'
                                        : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:border-[var(--accent-bronze)]'
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
                                        <span className="tabular-nums font-semibold text-[var(--accent-cinnabar)]">
                                          {String(scene.index).padStart(2, '0')}
                                        </span>
                                        <span className="tabular-nums">{scene.yearLabel}</span>
                                      </div>
                                      <div className="mt-0.5 text-sm font-medium text-[var(--ink-primary)]">
                                        {scene.title}
                                      </div>
                                      <div className="mt-0.5 truncate text-[11px] text-[var(--ink-secondary)]">
                                        {scene.citation.chapter}
                                      </div>
                                    </div>
                                    <span className="shrink-0 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-1 text-[11px] font-medium text-[var(--ink-secondary)]">
                                      {getVisualModeLabel(scene)}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ))}
              </div>
            </div>

            {onOpenBibliography && (
              <div className="shrink-0 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5">
                <button
                  type="button"
                  data-testid="toc-bibliography-btn"
                  onClick={() => {
                    updateTocOpen(false);
                    onOpenBibliography();
                  }}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] hover:text-[var(--accent-cinnabar)]"
                >
                  <BookMarked className="h-4 w-4 text-[var(--accent-bronze)]" strokeWidth={1.5} aria-hidden="true" />
                  <span>Nguồn kê cứu (26 sách)</span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
