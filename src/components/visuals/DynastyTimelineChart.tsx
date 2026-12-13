'use client';

import { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { DYNASTY_RECORDS } from '@/data/works/viet-nam-su-luoc/entities';
import type { DynastyPeriodGroup } from '@/data/works/viet-nam-su-luoc/types';

type FilterGroup = 'all' | DynastyPeriodGroup;

interface GroupMeta {
  id: FilterGroup;
  label: string;
  barColor?: string;
}

const FILTER_TABS: GroupMeta[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'bac-thuoc', label: 'Bắc thuộc', barColor: 'var(--tactic-river)' },
  { id: 'thong-nhat', label: 'Tự chủ Thống nhất', barColor: 'var(--accent-cinnabar)' },
  { id: 'phan-tranh', label: 'Phân tranh', barColor: 'var(--accent-bronze)' },
  { id: 'can-kim', label: 'Cận kim (1902)', barColor: 'var(--tactic-enemy)' },
];

const GROUP_COLOR_MAP: Record<DynastyPeriodGroup, string> = {
  'bac-thuoc': 'var(--tactic-river)',
  'thong-nhat': 'var(--accent-cinnabar)',
  'phan-tranh': 'var(--accent-bronze)',
  'can-kim': 'var(--tactic-enemy)',
};

const GROUP_LABEL_MAP: Record<DynastyPeriodGroup, string> = {
  'bac-thuoc': 'Bắc thuộc',
  'thong-nhat': 'Tự chủ Thống nhất',
  'phan-tranh': 'Phân tranh',
  'can-kim': 'Cận kim',
};

function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} TCN` : String(year);
}

export function DynastyTimelineChart() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>('all');
  const [selectedId, setSelectedId] = useState<string>('nha-ly');

  const visibleRecords =
    activeGroup === 'all'
      ? DYNASTY_RECORDS
      : DYNASTY_RECORDS.filter((d) => d.periodGroup === activeGroup);

  const records = visibleRecords.length > 0 ? visibleRecords : DYNASTY_RECORDS;
  const selected = records.find((d) => d.id === selectedId) ?? records[0];

  const minYear = Math.min(...records.map((d) => d.startYear));
  const maxYear = Math.max(...records.map((d) => d.endYear));
  const totalSpan = Math.max(1, maxYear - minYear);

  return (
    <div className="flex flex-col gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            Biểu Đồ Triều Đại &amp; Thời Kỳ Lịch Sử ({formatYear(minYear)} – {formatYear(maxYear)})
          </h3>
        </div>
        <span className="tabular-nums text-xs text-[var(--ink-secondary)]">
          {records.length} giai đoạn · Bấm để đối chiếu
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc thời kỳ lịch sử">
        {FILTER_TABS.map((tab) => {
          const isActive = tab.id === activeGroup;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`dynasty-filter-${tab.id}`}
              onClick={() => {
                setActiveGroup(tab.id);
                const nextList =
                  tab.id === 'all'
                    ? DYNASTY_RECORDS
                    : DYNASTY_RECORDS.filter((d) => d.periodGroup === tab.id);
                if (nextList.length > 0 && !nextList.some((d) => d.id === selectedId)) {
                  setSelectedId(nextList[0].id);
                }
              }}
              className={`inline-flex min-h-[44px] md:min-h-[32px] items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              {tab.barColor && (
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-[2px]"
                  style={{
                    backgroundColor: isActive ? 'currentColor' : tab.barColor,
                  }}
                  aria-hidden="true"
                />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div
        data-allow-inner-scroll="true"
        className="space-y-1 md:max-h-[clamp(155px,calc(100dvh-565px),275px)] md:overflow-y-auto md:pr-1"
      >
        {records.map((dyn) => {
          const duration = Math.max(1, dyn.endYear - dyn.startYear);
          const leftPct = Math.max(0, Math.min(97.5, ((dyn.startYear - minYear) / totalSpan) * 100));
          const widthPct = Math.max(2.5, Math.min(100 - leftPct, (duration / totalSpan) * 100));
          const isSelected = dyn.id === selected.id;
          return (
            <div
              key={dyn.id}
              onClick={() => setSelectedId(dyn.id)}
              className={`grid cursor-pointer grid-cols-12 items-center gap-2 rounded-[4px] border bg-[var(--bg-elevated)] px-2 py-0.5 transition-colors ${
                isSelected
                  ? 'border-[var(--accent-cinnabar)]'
                  : 'border-[var(--border-subtle)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedId(dyn.id);
                }}
                data-testid={`dynasty-bar-${dyn.id}`}
                className="col-span-7 flex min-h-[44px] md:min-h-[32px] min-w-0 items-center justify-between gap-2 rounded-[4px] bg-[var(--bg-elevated)] px-1.5 text-left sm:col-span-6"
              >
                <span className="truncate text-xs font-medium text-[var(--ink-primary)]">
                  {dyn.name}
                </span>
                <span className="shrink-0 tabular-nums text-xs font-medium text-[var(--ink-secondary)]">
                  {duration} năm
                </span>
              </button>
              <div className="col-span-5 min-w-0 pr-1.5 sm:col-span-6" aria-hidden="true">
                <div className="relative h-2.5 w-full rounded-[2px] bg-[var(--bg-surface)]">
                  <div
                    className="absolute top-0 bottom-0 rounded-[2px]"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      backgroundColor: GROUP_COLOR_MAP[dyn.periodGroup] ?? 'var(--accent-bronze)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {selected && (
        <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 sm:p-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
              {selected.name} ({formatYear(selected.startYear)}–{formatYear(selected.endYear)})
            </span>
            <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
              {GROUP_LABEL_MAP[selected.periodGroup]} · Nguyên tác tr. {selected.sourcePage}
            </span>
          </div>
          <div className="mt-1.5 overflow-x-auto">
            <table className="w-full text-left text-xs tabular-nums">
              <thead>
                <tr className="border-b border-[var(--border-subtle)] text-[var(--ink-secondary)]">
                  <th className="py-1 pr-3 font-medium">Quốc hiệu</th>
                  <th className="py-1 pr-3 font-medium">Kinh đô</th>
                  <th className="py-1 font-medium">Thời gian</th>
                </tr>
              </thead>
              <tbody>
                <tr className="text-[var(--ink-primary)]">
                  <td className="py-1 pr-3 font-medium">{selected.nationalTitle}</td>
                  <td className="py-1 pr-3">{selected.capital}</td>
                  <td className="py-1">
                    {formatYear(selected.startYear)} – {formatYear(selected.endYear)} (
                    {Math.max(1, selected.endYear - selected.startYear)} năm)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {selected.keyHighlight}
          </p>
        </div>
      )}
    </div>
  );
}
