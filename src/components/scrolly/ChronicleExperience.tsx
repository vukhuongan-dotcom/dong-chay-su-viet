'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  BookMarked,
  ChevronDown,
  ChevronUp,
  History,
  Play,
  Sparkles,
  Swords,
  UserRound,
} from 'lucide-react';
import { RightTimelineRail } from '@/components/chrome/RightTimelineRail';
import { TopChronicleBar } from '@/components/chrome/TopChronicleBar';
import { BattleTacticalStage } from '@/components/visuals/BattleTacticalStage';
import { DynastyTimelineChart } from '@/components/visuals/DynastyTimelineChart';
import { EntityDetailDrawer } from '@/components/visuals/EntityDetailDrawer';
import { TerritoryEvolutionMap } from '@/components/visuals/TerritoryEvolutionMap';
import { HISTORICAL_ENTITIES } from '@/data/works/viet-nam-su-luoc/entities';
import { VIET_NAM_SU_LUOC_MANIFEST } from '@/data/works/viet-nam-su-luoc/manifest';
import { PROTOTYPE_SCENES } from '@/data/works/viet-nam-su-luoc/scenes-prototype';
import type { HistoricalEntity } from '@/data/works/viet-nam-su-luoc/types';
import { useActiveScene } from '@/hooks/useActiveScene';
import { useSceneStepper } from '@/hooks/useSceneStepper';
import { AdaptiveAudioEngine, type AudioEngineStatus } from '@/lib/audio/AdaptiveAudioEngine';

export function ChronicleExperience() {
  const { activeScene, activeSceneId, savedSceneId, setActiveSceneId } =
    useActiveScene(PROTOTYPE_SCENES);

  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [selectedEntity, setSelectedEntity] = useState<HistoricalEntity | null>(null);
  const [tocOpen, setTocOpen] = useState(false);
  const [bibOpen, setBibOpen] = useState(false);
  const [mobileTabByScene, setMobileTabByScene] = useState<Record<string, 'story' | 'visual'>>({});

  const { stepToScene } = useSceneStepper({
    scenes: PROTOTYPE_SCENES,
    activeSceneId,
    setActiveSceneId,
    disabled: Boolean(selectedEntity) || tocOpen,
  });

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

  const handleToggleTheme = () => {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', next);
    }
  };

  useEffect(() => {
    audioEngineRef.current?.setMood(activeScene.audioMood);
  }, [activeScene.audioMood]);

  const scrollToScene = (sceneId: string) => {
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
    ? PROTOTYPE_SCENES.find((s) => s.id === savedSceneId) ?? null
    : null;

  return (
    <div className="relative w-full bg-[var(--bg-canvas)] text-[var(--ink-primary)]">
      <TopChronicleBar
        scenes={PROTOTYPE_SCENES}
        activeScene={activeScene}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        audioStatus={audioStatus}
        onToggleAudio={() => {
          void audioEngineRef.current?.togglePlayback();
        }}
        onVolumeChange={(v) => audioEngineRef.current?.setVolume(v)}
        onSelectScene={scrollToScene}
        onTocOpenChange={setTocOpen}
      />

      <RightTimelineRail
        scenes={PROTOTYPE_SCENES}
        activeSceneId={activeSceneId}
        onSelectScene={scrollToScene}
      />

      <main className="w-full">
        {PROTOTYPE_SCENES.map((scene) => {
          const isHero = scene.id === 'scene-01';
          const isEpilogue = scene.visualMode === 'epilogue';
          const isCurrent = scene.id === activeSceneId;

          return (
            <section
              key={scene.id}
              id={scene.id}
              data-scene-id={scene.id}
              data-audio-mood={scene.audioMood}
              className="scene-stage relative flex w-full items-center border-b border-[var(--border-subtle)] py-5 md:py-16"
            >
              {scene.artworkSrc && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
                  <img
                    src={scene.artworkSrc}
                    alt={scene.artworkAlt ?? scene.title}
                    loading="eager"
                    decoding="sync"
                    className="h-full w-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{ backgroundColor: 'var(--artwork-scrim)' }}
                  />
                </div>
              )}

              <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 md:pr-28 lg:px-8 lg:pr-32">
                {isHero ? (
                  <div className="grid gap-4 md:gap-8 lg:grid-cols-12 lg:items-center">
                    <div className="reading-panel rounded-[8px] p-4 sm:p-7 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--accent-bronze)]">
                        <span>{VIET_NAM_SU_LUOC_MANIFEST.sourceScopeLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{scene.yearLabel}</span>
                      </div>

                      <h1 className="mt-3 font-[family-name:var(--font-display)] text-4xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-5xl">
                        {scene.title}
                      </h1>

                      <p className="mt-3 text-base leading-relaxed text-[var(--ink-secondary)]">
                        {scene.subtitle}
                      </p>

                      <blockquote className="mt-5 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-3 font-[family-name:var(--font-display)] text-base italic leading-relaxed text-[var(--ink-primary)]">
                        “{scene.citation.verbatimQuote}”
                        <footer className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
                          — Trần Trọng Kim, {scene.citation.part} ({scene.citation.pageLabel})
                        </footer>
                      </blockquote>

                      <div className="mt-6 flex flex-wrap items-center gap-3">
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
                        <Sparkles className="h-4 w-4" strokeWidth={1.5} />
                        <span>Phiên bản Prototype Giai đoạn 1</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                        {scene.narrative}
                      </p>
                      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--ink-secondary)]">
                        <span>Trình diễn: Hồi I &amp; Hồi III (10 phân cảnh)</span>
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
                  <div className="reading-panel rounded-[8px] p-4 sm:p-8">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                      <div>
                        <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
                          {scene.eraLabel} · {scene.yearLabel}
                        </span>
                        <h2 className="mt-1 font-[family-name:var(--font-display)] text-3xl font-semibold text-[var(--ink-primary)]">
                          {scene.title}
                        </h2>
                      </div>
                      <span className="tabular-nums text-xs font-medium text-[var(--ink-secondary)]">
                        Cảnh {String(scene.index).padStart(2, '0')}/10
                      </span>
                    </div>

                    <div className="mt-5 grid gap-6 lg:grid-cols-12">
                      <div className="space-y-4 lg:col-span-5">
                        <p className="text-base leading-relaxed text-[var(--ink-primary)]">
                          {scene.narrative}
                        </p>
                        <blockquote className="rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-3 font-[family-name:var(--font-display)] text-base italic text-[var(--ink-primary)]">
                          “{scene.citation.verbatimQuote}”
                          <footer className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
                            — Trần Trọng Kim, {scene.citation.part} ({scene.citation.pageLabel})
                          </footer>
                        </blockquote>
                      </div>

                      <div className="space-y-3 lg:col-span-7">
                        <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                          Lộ Trình 5 Thời Đại Trong Nguyên Tác Việt Nam Sử Lược
                        </h3>
                        <div className="overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                          <table className="w-full text-left text-xs tabular-nums">
                            <thead>
                              <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-secondary)]">
                                <th className="px-3 py-2 font-medium">Thời đại</th>
                                <th className="px-3 py-2 font-medium">Niên đại</th>
                                <th className="px-3 py-2 font-medium">Số chương</th>
                                <th className="px-3 py-2 font-medium">Trạng thái</th>
                              </tr>
                            </thead>
                            <tbody>
                              {VIET_NAM_SU_LUOC_MANIFEST.eras.map((era) => (
                                <tr
                                  key={era.id}
                                  className="border-b border-[var(--border-subtle)] last:border-b-0 text-[var(--ink-primary)]"
                                >
                                  <td className="px-3 py-2.5 font-medium">
                                    Phần {era.orderRoman}: {era.title}
                                  </td>
                                  <td className="px-3 py-2.5 text-[var(--ink-secondary)]">
                                    {era.spanLabel}
                                  </td>
                                  <td className="px-3 py-2.5">
                                    {era.chapterCount} chương ({era.pageRange})
                                  </td>
                                  <td className="px-3 py-2.5 font-medium">
                                    {era.status === 'active' ? (
                                      <span className="text-[var(--accent-cinnabar)]">
                                        Đã dựng Prototype
                                      </span>
                                    ) : (
                                      <span className="text-[var(--ink-secondary)]">
                                        Lộ trình Giai đoạn 2
                                      </span>
                                    )}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <div className="pt-2">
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
                  <div className="grid gap-4 md:gap-6 lg:grid-cols-12 lg:items-center">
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
                      className={`reading-panel rounded-[8px] p-4 sm:p-6 ${
                        scene.visualMode === 'artwork' ? 'lg:col-span-7' : 'lg:col-span-5'
                      } ${getMobileTab(scene.id) === 'story' ? 'block' : 'hidden md:block'}`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-semibold text-[var(--accent-bronze)]">
                          {scene.eraLabel}
                        </span>
                        <span className="tabular-nums font-medium text-[var(--ink-secondary)]">
                          {scene.yearLabel} · Cảnh {String(scene.index).padStart(2, '0')}/10
                        </span>
                      </div>

                      <h2 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-semibold leading-snug text-[var(--ink-primary)] sm:text-3xl">
                        {scene.title}
                      </h2>

                      <p className="mt-1 text-sm font-medium text-[var(--ink-secondary)]">
                        {scene.subtitle}
                      </p>

                      <p className="mt-4 text-base leading-relaxed text-[var(--ink-primary)]">
                        {scene.narrative}
                      </p>

                      <blockquote className="mt-4 rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-3 font-[family-name:var(--font-display)] text-sm italic leading-relaxed text-[var(--ink-primary)]">
                        “{scene.citation.verbatimQuote}”
                        <footer className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
                          — {scene.citation.part} · {scene.citation.chapter} ({scene.citation.pageLabel})
                        </footer>
                      </blockquote>

                      <div className="mt-4 flex flex-wrap items-center gap-2">
                        {scene.featuredEntityIds.map((eid) => {
                          const ent = HISTORICAL_ENTITIES[eid];
                          if (!ent) return null;
                          return (
                            <button
                              key={eid}
                              type="button"
                              onClick={() => setSelectedEntity(ent)}
                              data-testid={`entity-open-${eid}`}
                              className="inline-flex min-h-[44px] items-center gap-2 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
                            >
                              <UserRound
                                className="h-3.5 w-3.5 text-[var(--accent-cinnabar)]"
                                strokeWidth={1.5}
                                aria-hidden="true"
                              />
                              <span>Hồ sơ: {ent.name}</span>
                            </button>
                          );
                        })}

                        {scene.audioMood === 'battle' && (
                          <span className="inline-flex min-h-[44px] items-center gap-1.5 rounded-[4px] border border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-3 py-2 text-xs font-medium text-[var(--accent-cinnabar)]">
                            <Swords className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                            <span>Âm nhạc: Trống Trận Hào Hùng</span>
                          </span>
                        )}
                      </div>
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
                        <div className="reading-panel rounded-[8px] p-5">
                          <div className="text-xs font-semibold text-[var(--accent-bronze)]">
                            Tâm điểm phân cảnh {isCurrent ? '(Đang hiển thị)' : ''}
                          </div>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                            Khi độc giả cuộn tới khúc Hịch Tướng Sĩ và chiến sự chống quân Nguyên-Mông,
                            bộ máy Web Audio tự động chuyển mượt từ điệu ngũ cung thanh bình sang nhịp
                            trống trận hào hùng trong 1,8 giây.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </section>
          );
        })}
      </main>

      <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-6 text-center text-xs text-[var(--ink-secondary)]">
        <div className="mx-auto max-w-7xl px-4">
          Dòng Chảy Sử Việt · Prototype Giai đoạn 1 (Thời đại I &amp; Thời đại III) · Dựa trên
          nguyên tác <em>Việt Nam Sử Lược</em> của Trần Trọng Kim (tr. 3–237).
        </div>
      </footer>

      <EntityDetailDrawer
        entity={selectedEntity}
        onClose={() => setSelectedEntity(null)}
      />
    </div>
  );
}
