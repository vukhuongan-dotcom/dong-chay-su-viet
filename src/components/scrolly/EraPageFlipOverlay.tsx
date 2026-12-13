'use client';

import type { EraOverview } from '@/data/works/viet-nam-su-luoc/types';

export interface EraPageFlipOverlayProps {
  era: EraOverview;
  direction: 'forward' | 'backward';
  token: number;
}

export function EraPageFlipOverlay({
  era,
  direction,
  token,
}: EraPageFlipOverlayProps) {
  const isForward = direction === 'forward';

  return (
    <div
      data-testid="era-page-flip-overlay"
      data-direction={direction}
      data-to-era={era.id}
      data-flip-token={token}
      aria-hidden="true"
      className="era-flip-stage pointer-events-none fixed inset-x-0 top-[104px] bottom-0 z-[35] overflow-hidden md:top-[120px]"
    >
      <div
        className={`era-flip-spine-shade absolute inset-0 ${
          isForward ? 'era-flip-spine-shade-forward' : 'era-flip-spine-shade-backward'
        }`}
      />

      <div
        className={`era-flip-leaf relative flex h-full w-full items-center justify-center px-5 py-6 sm:px-10 ${
          isForward ? 'era-flip-leaf-forward' : 'era-flip-leaf-backward'
        }`}
      >
        <div
          className={`pointer-events-none absolute inset-y-0 w-6 ${
            isForward
              ? 'left-0 bg-gradient-to-r from-[rgba(26,25,23,0.14)] to-transparent'
              : 'right-0 bg-gradient-to-l from-[rgba(26,25,23,0.14)] to-transparent'
          }`}
        />

        <div className="w-full max-w-xl rounded-[6px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)]/92 p-2 shadow-[var(--shadow-panel)]">
          <div className="flex flex-col items-center rounded-[4px] border border-[var(--border-subtle)] px-6 py-7 text-center sm:px-10 sm:py-10">
            <p className="font-[family-name:var(--font-mono)] text-xs font-medium uppercase tracking-[0.22em] text-[var(--accent-bronze)]">
              Việt Nam Sử Lược · Thời Đại {era.orderRoman}
            </p>

            <h2 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl">
              {era.title}
            </h2>

            <div className="my-4 flex w-40 items-center justify-center gap-2.5">
              <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
              <span className="h-2 w-2 rotate-45 bg-[var(--accent-cinnabar)]" />
              <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
            </div>

            <p className="tabular-nums text-sm font-medium text-[var(--ink-secondary)] sm:text-base">
              {era.spanLabel} · {era.chapterCount} chương ({era.pageRange})
            </p>

            <p className="mt-3 hidden max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] sm:block sm:text-sm">
              {era.summary}
            </p>

            <div className="mt-5 flex items-center gap-3">
              <span className="inline-block rounded-[3px] border border-[var(--accent-cinnabar)] px-2.5 py-1 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cinnabar)]">
                Sử Lược
              </span>
            </div>

            <p className="mt-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.16em] text-[var(--ink-secondary)]">
              {isForward ? 'Tiến tới chương sau' : 'Trở lại chương trước'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
