'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Swords } from 'lucide-react';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';

interface RightTimelineRailProps {
  scenes: StoryScene[];
  totalSceneCount: number;
  activeSceneId: string;
  prevSceneGlobal: StoryScene | null;
  nextSceneGlobal: StoryScene | null;
  onSelectScene: (sceneId: string) => void;
}

interface HoveredTooltipState {
  scene: StoryScene;
  topPx: number;
}

export function RightTimelineRail({
  scenes,
  totalSceneCount,
  activeSceneId,
  prevSceneGlobal,
  nextSceneGlobal,
  onSelectScene,
}: RightTimelineRailProps) {
  const isCompact = scenes.length >= 14;
  const asideRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const dotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [hoveredTooltip, setHoveredTooltip] = useState<HoveredTooltipState | null>(null);

  const activeScene = scenes.find((s) => s.id === activeSceneId) ?? scenes[0] ?? null;
  const activeIndex = activeScene?.index ?? 1;

  useEffect(() => {
    const nav = navRef.current;
    const dot = dotRefs.current[activeSceneId];
    if (!nav || !dot) return;
    if (nav.scrollHeight <= nav.clientHeight + 2) return;
    const targetTop = dot.offsetTop - nav.clientHeight / 2 + dot.clientHeight / 2;
    nav.scrollTop = Math.max(0, Math.round(targetTop));
  }, [activeSceneId, scenes]);

  const showTooltipFor = (scene: StoryScene, el: HTMLElement) => {
    const aside = asideRef.current;
    if (!aside) return;
    const asideRect = aside.getBoundingClientRect();
    const elRect = el.getBoundingClientRect();
    const centerOffset = elRect.top - asideRect.top + elRect.height / 2;
    setHoveredTooltip({ scene, topPx: Math.round(centerOffset) });
  };

  return (
    <>
      <aside
        ref={asideRef}
        aria-label="Thanh dòng thời gian chuyển cảnh"
        data-testid="right-timeline-rail"
        className="fixed top-[calc(50%+54px)] right-3 z-[36] hidden max-h-[calc(100dvh-132px)] -translate-y-1/2 flex-col items-center gap-0.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-panel-solid)] px-1.5 py-1.5 shadow-[var(--shadow-panel)] md:flex lg:right-5"
      >
        {hoveredTooltip && (
          <div
            role="tooltip"
            style={{ top: `${hoveredTooltip.topPx}px` }}
            className="pointer-events-none absolute right-full mr-2.5 -translate-y-1/2 whitespace-nowrap rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] shadow-[var(--shadow-panel)]"
          >
            <span className="tabular-nums font-semibold text-[var(--accent-cinnabar)]">
              Cảnh {String(hoveredTooltip.scene.index).padStart(2, '0')}/{totalSceneCount}
            </span>
            {' · '}
            <span>{hoveredTooltip.scene.title}</span>
          </div>
        )}

        <button
          type="button"
          disabled={!prevSceneGlobal}
          onClick={() => prevSceneGlobal && onSelectScene(prevSceneGlobal.id)}
          data-testid="timeline-prev-btn"
          aria-label={
            prevSceneGlobal
              ? `Chuyển lên Cảnh ${prevSceneGlobal.index}: ${prevSceneGlobal.title}`
              : 'Đã ở cảnh đầu tiên'
          }
          className="touch-target-44 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>

        <nav
          ref={navRef}
          aria-label="Các mốc lịch sử trong Thời đại"
          data-allow-inner-scroll="true"
          onScroll={() => setHoveredTooltip(null)}
          className="relative flex min-h-0 flex-1 flex-col items-end gap-0.5 overflow-y-auto py-0.5"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2.5 bottom-2.5 right-[11px] w-[1px] bg-[var(--border-subtle)]"
          />

          {scenes.map((scene) => {
            const isCurrent = scene.id === activeSceneId;
            const isBattle = scene.audioMood === 'battle';

            return (
              <div key={scene.id} className="relative flex shrink-0 items-center">
                <button
                  ref={(el) => {
                    dotRefs.current[scene.id] = el;
                  }}
                  type="button"
                  onClick={() => onSelectScene(scene.id)}
                  onMouseEnter={(e) => showTooltipFor(scene, e.currentTarget)}
                  onMouseLeave={() =>
                    setHoveredTooltip((prev) => (prev?.scene.id === scene.id ? null : prev))
                  }
                  onFocus={(e) => showTooltipFor(scene, e.currentTarget)}
                  onBlur={() =>
                    setHoveredTooltip((prev) => (prev?.scene.id === scene.id ? null : prev))
                  }
                  data-testid={`timeline-dot-${scene.id}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  aria-label={`Cảnh ${scene.index}/${totalSceneCount}: ${scene.title} (${scene.yearLabel})`}
                  className={`touch-target-44 relative z-10 flex items-center justify-end gap-2 rounded-[4px] px-1.5 text-right transition-colors ${
                    isCompact ? 'min-h-[28px]' : 'min-h-[36px]'
                  } ${
                    isCurrent
                      ? 'bg-[var(--bg-surface)] text-[var(--accent-cinnabar)]'
                      : 'text-[var(--ink-secondary)] hover:bg-[var(--bg-surface)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <span className="tabular-nums text-[11px] font-medium leading-none">
                    {scene.shortYear}
                  </span>

                  <span
                    className={`relative flex h-3 w-3 shrink-0 items-center justify-center rounded-full border ${
                      isCurrent
                        ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)]'
                        : isBattle
                          ? 'border-[var(--accent-cinnabar)] bg-[var(--bg-elevated)]'
                          : 'border-[var(--accent-bronze)] bg-[var(--bg-elevated)]'
                    }`}
                  >
                    {isBattle && !isCurrent && (
                      <Swords
                        className="h-2 w-2 text-[var(--accent-cinnabar)]"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </button>
              </div>
            );
          })}
        </nav>

        <button
          type="button"
          disabled={!nextSceneGlobal}
          onClick={() => nextSceneGlobal && onSelectScene(nextSceneGlobal.id)}
          data-testid="timeline-next-btn"
          aria-label={
            nextSceneGlobal
              ? `Chuyển xuống Cảnh ${nextSceneGlobal.index}: ${nextSceneGlobal.title}`
              : 'Đã ở cảnh cuối cùng'
          }
          className="touch-target-44 inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </aside>

      <nav
        aria-label="Điều hướng nhanh phân cảnh"
        data-testid="mobile-timeline-bar"
        className="fixed right-3 bottom-3 z-[36] flex items-center gap-0.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-panel-solid)] p-1 shadow-[var(--shadow-panel)] md:hidden"
      >
        <button
          type="button"
          disabled={!prevSceneGlobal}
          onClick={() => prevSceneGlobal && onSelectScene(prevSceneGlobal.id)}
          data-testid="mobile-timeline-prev-btn"
          aria-label={
            prevSceneGlobal
              ? `Cảnh trước: Cảnh ${prevSceneGlobal.index} — ${prevSceneGlobal.title}`
              : 'Đã ở cảnh đầu tiên'
          }
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>

        <span
          aria-live="off"
          className="min-w-[48px] px-1 text-center tabular-nums text-xs font-semibold text-[var(--ink-primary)]"
        >
          {String(activeIndex).padStart(2, '0')}/{totalSceneCount}
        </span>

        <button
          type="button"
          disabled={!nextSceneGlobal}
          onClick={() => nextSceneGlobal && onSelectScene(nextSceneGlobal.id)}
          data-testid="mobile-timeline-next-btn"
          aria-label={
            nextSceneGlobal
              ? `Cảnh sau: Cảnh ${nextSceneGlobal.index} — ${nextSceneGlobal.title}`
              : 'Đã ở cảnh cuối cùng'
          }
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </nav>
    </>
  );
}
