'use client';

import { ChevronDown, ChevronUp, Swords } from 'lucide-react';
import type { StoryScene } from '@/data/works/viet-nam-su-luoc/types';

interface RightTimelineRailProps {
  scenes: StoryScene[];
  activeSceneId: string;
  onSelectScene: (sceneId: string) => void;
}

export function RightTimelineRail({
  scenes,
  activeSceneId,
  onSelectScene,
}: RightTimelineRailProps) {
  const activeIndex = Math.max(
    0,
    scenes.findIndex((s) => s.id === activeSceneId)
  );
  const prevScene = activeIndex > 0 ? scenes[activeIndex - 1] : null;
  const nextScene = activeIndex < scenes.length - 1 ? scenes[activeIndex + 1] : null;

  return (
    <aside
      aria-label="Thanh dòng thời gian chuyển cảnh"
      data-testid="right-timeline-rail"
      className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-center gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-panel-solid)] px-1.5 py-2 shadow-[var(--shadow-panel)] md:flex lg:right-5"
    >
      <button
        type="button"
        disabled={!prevScene}
        onClick={() => prevScene && onSelectScene(prevScene.id)}
        data-testid="timeline-prev-btn"
        aria-label="Chuyển lên cảnh trước"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronUp className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>

      <nav aria-label="Các mốc lịch sử" className="relative flex flex-col items-end gap-0.5 py-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-3 bottom-3 right-[11px] w-[1px] bg-[var(--border-subtle)]"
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
                  Cảnh {String(scene.index).padStart(2, '0')}
                </span>
                {' · '}
                <span>{scene.title}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectScene(scene.id)}
                data-testid={`timeline-dot-${scene.id}`}
                aria-current={isCurrent ? 'step' : undefined}
                aria-label={`Cảnh ${scene.index}: ${scene.title} (${scene.yearLabel})`}
                className={`relative z-10 flex min-h-[36px] items-center justify-end gap-2 rounded-[4px] px-1.5 text-right transition-colors ${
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
        disabled={!nextScene}
        onClick={() => nextScene && onSelectScene(nextScene.id)}
        data-testid="timeline-next-btn"
        aria-label="Chuyển xuống cảnh kế tiếp"
        className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-[4px] border border-transparent text-[var(--ink-primary)] transition-colors hover:border-[var(--border-subtle)] hover:bg-[var(--bg-surface)] disabled:cursor-not-allowed disabled:opacity-35"
      >
        <ChevronDown className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
      </button>
    </aside>
  );
}
