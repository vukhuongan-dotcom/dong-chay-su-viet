'use client';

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
  return (
    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]">
      <div
        role="tablist"
        aria-label="Chọn 5 Thời đại lịch sử"
        data-allow-inner-scroll="true"
        className="mx-auto flex w-full max-w-7xl items-center gap-1.5 overflow-x-auto px-3 py-1.5 sm:px-6"
      >
        {eras.map((era) => {
          const isActive = era.id === activeEraId;
          const count = sceneCounts[era.id] ?? 0;

          return (
            <button
              key={era.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Thời đại ${era.orderRoman}: ${era.title} (${count} phân cảnh)`}
              data-testid={`era-tab-${era.id}`}
              onClick={() => onSelectEra(era.id)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors sm:px-3.5 ${
                isActive
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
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
    </div>
  );
}
