'use client';

import { ChevronDown, ChevronUp, Swords } from 'lucide-react';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';

interface RightTimelineRailProps {
  scenes: StoryScene[];
  totalSceneCount: number;
  activeSceneId: string;
  prevSceneGlobal: StoryScene | null;
  nextSceneGlobal: StoryScene | null;
  onSelectScene: (sceneId: string) => void;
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

  return (
    <aside
      aria-label="Thanh dòng thời gian chuyển cảnh"
      data-testid="right-timeline-rail"
      className="fixed top-[calc(50%+36px)] right-3 z-[36] hidden -translate-y-1/2 flex-col items-center gap-0.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-panel-solid)] px-1.5 py-1.5 shadow-[var(--shadow-panel)] md:flex lg:right-5"
    >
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
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>

      <nav aria-label="Các mốc lịch sử trong Thời đại" className="relative flex flex-col items-end gap-0.5 py-0.5">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 bottom-2.5 right-[11px] w-[1px] bg-[var(--border-subtle)]"
        />

        {scenes.map((scene) => {
          const isCurrent = scene.id === activeSceneId;
          const isBattle = scene.audioMood === 'battle';

          return (
            <div key={scene.id} className="group relative flex items-center">
              <div
                role="tooltip"
                className="pointer-events-none invisible absolute right-full mr-2.5 whitespace-nowrap rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] opacity-0 shadow-[var(--shadow-panel)] transition-opacity group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
              >
                <span className="tabular-nums font-semibold text-[var(--accent-cinnabar)]">
                  Cảnh {String(scene.index).padStart(2, '0')}/{totalSceneCount}
                </span>
                {' · '}
                <span>{scene.title}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectScene(scene.id)}
                data-testid={`timeline-dot-${scene.id}`}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Cảnh ${scene.index}/${totalSceneCount}: ${scene.title} (${scene.yearLabel})`}
                className={`relative z-10 flex items-center justify-end gap-2 rounded-[4px] px-1.5 text-right transition-colors ${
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
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </aside>
  );
}
