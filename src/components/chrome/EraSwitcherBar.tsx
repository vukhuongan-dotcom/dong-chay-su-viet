'use client';

import { type KeyboardEvent, useEffect, useRef, useState } from 'react';
import type { EraId, EraOverview } from '@/data/works/viet-nam-su-luoc/types';

interface EraSwitcherBarProps {
  eras: EraOverview[];
  activeEraId: EraId;
  sceneCounts: Record<EraId, number>;
  onSelectEra: (eraId: EraId) => void;
}

const ERA_SHORT_LABELS: Record<EraId, string> = {
  'era-1': 'I. Thượng Cổ',
  'era-2': 'II. Bắc Thuộc',
  'era-3': 'III. Tự Chủ',
  'era-4': 'IV. Phân Tranh',
  'era-5': 'V. Cận Kim',
};

export function EraSwitcherBar({
  eras,
  activeEraId,
  sceneCounts,
  onSelectEra,
}: EraSwitcherBarProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Partial<Record<EraId, HTMLButtonElement | null>>>({});
  const [showRightFade, setShowRightFade] = useState(true);

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const updateFade = () => {
      const canScrollRight = el.scrollWidth - el.clientWidth - el.scrollLeft > 4;
      setShowRightFade(canScrollRight);
    };

    updateFade();
    el.addEventListener('scroll', updateFade, { passive: true });
    window.addEventListener('resize', updateFade, { passive: true });
    return () => {
      el.removeEventListener('scroll', updateFade);
      window.removeEventListener('resize', updateFade);
    };
  }, [eras.length]);

  useEffect(() => {
    const activeBtn = tabRefs.current[activeEraId];
    if (!activeBtn || typeof activeBtn.scrollIntoView !== 'function') return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    activeBtn.scrollIntoView({
      inline: 'center',
      block: 'nearest',
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  }, [activeEraId]);

  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (eras.length === 0) return;
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % eras.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + eras.length) % eras.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = eras.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      const targetEra = eras[nextIndex];
      const targetBtn = tabRefs.current[targetEra.id];
      targetBtn?.focus();
    }
  };

  return (
    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div className="relative mx-auto w-full max-w-7xl">
        <div
          ref={listRef}
          role="tablist"
          aria-label="Chọn 5 Thời đại lịch sử"
          data-allow-inner-scroll="true"
          className="flex w-full items-center gap-1.5 overflow-x-auto px-3 py-1.5 sm:px-6"
        >
          {eras.map((era, index) => {
            const isActive = era.id === activeEraId;
            const count = sceneCounts[era.id] ?? 0;

            return (
              <button
                key={era.id}
                ref={(el) => {
                  tabRefs.current[era.id] = el;
                }}
                id={`era-tab-${era.id}`}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls="main-content"
                tabIndex={isActive ? 0 : -1}
                aria-label={`Thời đại ${era.orderRoman}: ${era.title} (${count} phân cảnh)`}
                data-testid={`era-tab-${era.id}`}
                onClick={() => onSelectEra(era.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-2.5 py-1.5 text-xs transition-colors sm:px-3.5 ${
                  isActive
                    ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] font-semibold text-[var(--accent-cinnabar-ink)] shadow-sm'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-medium text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
                }`}
              >
                <span>{ERA_SHORT_LABELS[era.id]}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    isActive ? 'opacity-90' : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {showRightFade && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-9 bg-gradient-to-l from-[var(--bg-surface)] via-[var(--bg-surface)]/80 to-transparent md:hidden"
          />
        )}
      </div>
    </div>
  );
}
