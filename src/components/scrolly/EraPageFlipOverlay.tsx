'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { EraOverview } from '@/data/works/viet-nam-su-luoc/types';
import { useDialogFocus } from '@/hooks/useDialogFocus';

export interface EraPageFlipOverlayProps {
  era: EraOverview;
  direction: 'forward' | 'backward';
  phase: 'reading' | 'flipping';
  token: number;
  onRequestFlip: () => void;
}

export function EraPageFlipOverlay({
  era,
  direction,
  phase,
  token,
  onRequestFlip,
}: EraPageFlipOverlayProps) {
  const isForward = direction === 'forward';
  const isReading = phase === 'reading';
  const touchStartYRef = useRef<number | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useDialogFocus(isReading, overlayRef, {
    initialFocusSelector: '[data-testid="era-flip-continue-btn"]',
    lockMainInert: false,
  });

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="era-flip-title"
      data-testid="era-page-flip-overlay"
      data-direction={direction}
      data-phase={phase}
      data-to-era={era.id}
      data-flip-token={token}
      aria-hidden={!isReading ? true : undefined}
      onClick={isReading ? onRequestFlip : undefined}
      onTouchStart={(e) => {
        if (isReading && e.touches[0]) {
          touchStartYRef.current = e.touches[0].clientY;
        }
      }}
      onTouchEnd={(e) => {
        if (!isReading || touchStartYRef.current === null || !e.changedTouches[0]) return;
        const dy = touchStartYRef.current - e.changedTouches[0].clientY;
        touchStartYRef.current = null;
        if (isForward ? dy >= 36 : Math.abs(dy) >= 36) {
          onRequestFlip();
        }
      }}
      className={`era-flip-stage fixed inset-x-0 top-[104px] bottom-0 z-[35] flex items-center justify-center overflow-hidden p-4 sm:p-8 md:top-[120px] md:pr-28 lg:pr-32 ${
        isReading ? 'pointer-events-auto cursor-pointer touch-none' : 'pointer-events-none'
      }`}
    >
      <div className="era-flip-backdrop absolute inset-0" />

      <div
        className={`era-flip-spine-shade absolute inset-0 ${
          isForward ? 'era-flip-spine-shade-forward' : 'era-flip-spine-shade-backward'
        }`}
      />

      <div className="era-flip-card-wrap flex items-center justify-center">
        <div
          className={`era-flip-sheet md:w-[min(calc(100dvw-156px),680px)] md:max-w-[min(calc(100dvw-156px),680px)] ${
            isForward ? 'era-flip-sheet-forward' : 'era-flip-sheet-backward'
          }`}
        >
          <div
            data-testid="era-flip-face-front"
            className="era-flip-face era-flip-face-front"
          >
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[8px] p-2.5 sm:p-3.5">
              <div
                className={`era-flip-sheen ${
                  isForward ? 'era-flip-sheen-forward' : 'era-flip-sheen-backward'
                }`}
              />

              <div
                className={`pointer-events-none absolute inset-y-0 w-7 ${
                  isForward
                    ? 'left-0 bg-gradient-to-r from-[rgba(26,25,23,0.16)] to-transparent'
                    : 'right-0 bg-gradient-to-l from-[rgba(26,25,23,0.16)] to-transparent'
                }`}
              />

              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[var(--border-subtle)] px-5 py-6 text-center sm:px-10 sm:py-8">
                <p className="font-[family-name:var(--font-sans)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-bronze)]">
                  Việt Nam Sử Lược · Thời Đại {era.orderRoman}
                </p>

                <h2
                  id="era-flip-title"
                  className="mt-2.5 font-[family-name:var(--font-display)] text-2xl font-semibold leading-tight text-[var(--ink-primary)] sm:text-4xl"
                >
                  {era.title}
                </h2>

                <div className="my-3.5 flex w-36 items-center justify-center gap-2.5 sm:my-4 sm:w-44">
                  <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
                  <span className="h-2 w-2 rotate-45 bg-[var(--accent-cinnabar)]" />
                  <span className="h-[1px] flex-1 bg-[var(--border-subtle)]" />
                </div>

                <p className="tabular-nums text-sm font-medium text-[var(--ink-secondary)] sm:text-base">
                  {era.spanLabel} · {era.chapterCount} chương ({era.pageRange})
                </p>

                <p className="mt-2.5 line-clamp-3 max-w-md text-xs leading-relaxed text-[var(--ink-secondary)] sm:mt-3 sm:line-clamp-none sm:text-sm">
                  {era.summary}
                </p>

                <div className="mt-3 flex items-center gap-3 sm:mt-4">
                  <span className="inline-block rounded-[3px] border border-[var(--accent-cinnabar)] px-2.5 py-1 font-[family-name:var(--font-display)] text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-cinnabar)]">
                    Sử Lược
                  </span>
                </div>

                <div className="mt-4 flex flex-col items-center gap-2 sm:mt-5">
                  <button
                    type="button"
                    data-testid="era-flip-continue-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestFlip();
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[4px] border border-[var(--accent-cinnabar)] bg-[var(--bg-elevated)] px-5 py-2 text-sm font-medium text-[var(--accent-cinnabar)] transition-colors hover:bg-[var(--accent-cinnabar)] hover:text-[var(--accent-cinnabar-ink)]"
                  >
                    {!isForward && (
                      <ArrowLeft className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>{isForward ? 'Mở chương mới' : 'Mở chương trước'}</span>
                    {isForward && (
                      <ArrowRight className="h-4 w-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                    )}
                  </button>
                  <p className="text-xs text-[var(--ink-secondary)]">
                    {isForward
                      ? 'Nhấn hoặc cuộn xuống để lật trang'
                      : 'Nhấn hoặc cuộn để mở chương trước'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div
            data-testid="era-flip-face-back"
            className="era-flip-face era-flip-face-back"
          >
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-[8px] p-2.5 sm:p-3.5">
              <div
                className={`pointer-events-none absolute inset-y-0 w-9 ${
                  isForward
                    ? 'right-0 bg-gradient-to-l from-[rgba(26,25,23,0.18)] to-transparent'
                    : 'left-0 bg-gradient-to-r from-[rgba(26,25,23,0.18)] to-transparent'
                }`}
              />

              <div className="relative flex h-full w-full flex-col items-center justify-center rounded-[4px] border border-[var(--border-subtle)] px-8 py-10 text-center">
                <span className="absolute top-3 left-3 h-2.5 w-2.5 border-t border-l border-[var(--border-subtle)]" />
                <span className="absolute top-3 right-3 h-2.5 w-2.5 border-t border-r border-[var(--border-subtle)]" />
                <span className="absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-[var(--border-subtle)]" />
                <span className="absolute right-3 bottom-3 h-2.5 w-2.5 border-b border-r border-[var(--border-subtle)]" />

                <p className="font-[family-name:var(--font-display)] text-lg font-medium tracking-[0.2em] uppercase text-[var(--ink-secondary)] opacity-45 sm:text-2xl">
                  Việt Nam Sử Lược
                </p>
                <div className="my-3.5 h-[1px] w-28 bg-[var(--border-subtle)] opacity-70" />
                <p className="font-[family-name:var(--font-sans)] text-xs font-semibold tracking-[0.22em] uppercase text-[var(--ink-secondary)] opacity-45">
                  Thời Đại {era.orderRoman}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
