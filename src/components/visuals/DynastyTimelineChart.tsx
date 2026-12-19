'use client';

import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { DYNASTY_RECORDS } from '@/data/works/viet-nam-su-luoc/entities';
import type { DynastyPeriodGroup } from '@/data/works/viet-nam-su-luoc/types';

export type DynastyFilterGroup = 'all' | DynastyPeriodGroup;

interface GroupMeta {
  id: DynastyFilterGroup;
  label: string;
  barColor?: string;
  striped?: boolean;
}

const FILTER_TABS: GroupMeta[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'bac-thuoc', label: 'Bắc thuộc', barColor: 'var(--tactic-river)' },
  { id: 'thong-nhat', label: 'Tự chủ Thống nhất', barColor: 'var(--accent-cinnabar)' },
  { id: 'phan-tranh', label: 'Phân tranh', barColor: 'var(--accent-bronze)', striped: true },
  { id: 'can-kim', label: 'Cận kim (1902)', barColor: 'var(--dynasty-can-kim)' },
];

const GROUP_COLOR_MAP: Record<DynastyPeriodGroup, string> = {
  'bac-thuoc': 'var(--tactic-river)',
  'thong-nhat': 'var(--accent-cinnabar)',
  'phan-tranh': 'var(--accent-bronze)',
  'can-kim': 'var(--dynasty-can-kim)',
};

const GROUP_LABEL_MAP: Record<DynastyPeriodGroup, string> = {
  'bac-thuoc': 'Bắc thuộc',
  'thong-nhat': 'Tự chủ Thống nhất',
  'phan-tranh': 'Phân tranh',
  'can-kim': 'Cận kim',
};

/** Các giai đoạn ngoại thuộc kéo dài được tô băng nền mờ để học sinh nhận ra khoảng trống lịch sử */
const INTERREGNUM_BANDS = [
  { id: 'bac-thuoc-2', label: 'Bắc thuộc lần II', start: 43, end: 544 },
  { id: 'bac-thuoc-3', label: 'Bắc thuộc lần III', start: 602, end: 906 },
  { id: 'minh-thuoc', label: 'Minh thuộc', start: 1407, end: 1427 },
];

const SHORT_DYNASTY_THRESHOLD = 50;

function formatYear(year: number): string {
  return year < 0 ? `${Math.abs(year)} TCN` : String(year);
}

interface DynastyTimelineChartProps {
  initialGroup?: DynastyFilterGroup;
  focusDynastyId?: string;
  instanceId?: string;
}

export function DynastyTimelineChart({
  initialGroup = 'all',
  focusDynastyId = 'nha-ly',
  instanceId,
}: DynastyTimelineChartProps) {
  const reactUid = useId().replace(/:/g, '');
  const uid = instanceId ?? reactUid;

  const [activeGroup, setActiveGroup] = useState<DynastyFilterGroup>(initialGroup);
  const [selectedId, setSelectedId] = useState<string>(focusDynastyId);
  const [canScrollMore, setCanScrollMore] = useState<boolean>(false);

  const listRef = useRef<HTMLDivElement | null>(null);
  const rowRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setActiveGroup(initialGroup);
    setSelectedId(focusDynastyId);
  }, [initialGroup, focusDynastyId]);

  const records = useMemo(() => {
    const visible =
      activeGroup === 'all'
        ? DYNASTY_RECORDS
        : DYNASTY_RECORDS.filter((d) => d.periodGroup === activeGroup);
    return visible.length > 0 ? visible : DYNASTY_RECORDS;
  }, [activeGroup]);

  const selected = records.find((d) => d.id === selectedId) ?? records[0];

  const minYear = Math.min(...records.map((d) => d.startYear));
  const maxYear = Math.max(...records.map((d) => d.endYear));
  const totalSpan = Math.max(1, maxYear - minYear);

  const axisTicks = useMemo(() => {
    if (activeGroup === 'all') {
      return [40, 500, 1000, 1500, 1902];
    }
    const mid1 = Math.round(minYear + totalSpan * 0.33);
    const mid2 = Math.round(minYear + totalSpan * 0.67);
    return Array.from(new Set([minYear, mid1, mid2, maxYear]));
  }, [activeGroup, minYear, maxYear, totalSpan]);

  const visibleBands = useMemo(() => {
    return INTERREGNUM_BANDS.map((b) => {
      const s = Math.max(b.start, minYear);
      const e = Math.min(b.end, maxYear);
      if (e <= s) return null;
      return {
        ...b,
        leftPct: ((s - minYear) / totalSpan) * 100,
        widthPct: ((e - s) / totalSpan) * 100,
      };
    }).filter((x): x is NonNullable<typeof x> => x !== null);
  }, [minYear, maxYear, totalSpan]);

  const updateScrollCue = useCallback(() => {
    const el = listRef.current;
    if (!el) return;
    const remaining = el.scrollHeight - el.scrollTop - el.clientHeight;
    setCanScrollMore(remaining > 10);
  }, []);

  // Tự cuộn vùng danh sách nội bộ tới triều đại đang chọn (KHÔNG dùng window.scrollTo)
  useEffect(() => {
    const listEl = listRef.current;
    const rowEl = selected ? rowRefs.current[selected.id] : null;
    if (listEl && rowEl && listEl.scrollHeight > listEl.clientHeight + 4) {
      const targetTop =
        rowEl.offsetTop - Math.max(0, (listEl.clientHeight - rowEl.clientHeight) / 2);
      listEl.scrollTop = Math.max(0, targetTop);
    }
    updateScrollCue();
  }, [selected?.id, activeGroup, records.length, updateScrollCue]);

  const panelId = `dynasty-panel-${uid}`;
  const activeTabId = `dynasty-tab-${uid}-${activeGroup}`;

  const selectGroup = (group: DynastyFilterGroup) => {
    setActiveGroup(group);
    const nextList =
      group === 'all'
        ? DYNASTY_RECORDS
        : DYNASTY_RECORDS.filter((d) => d.periodGroup === group);
    if (nextList.length > 0 && !nextList.some((d) => d.id === selectedId)) {
      setSelectedId(nextList[0].id);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % FILTER_TABS.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + FILTER_TABS.length) % FILTER_TABS.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = FILTER_TABS.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextTab = FILTER_TABS[nextIdx];
      selectGroup(nextTab.id);
      tabRefs.current[nextTab.id]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="flex items-center gap-2">
          <BarChart3
            className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
            strokeWidth={1.5}
          />
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            Biểu Đồ Triều Đại &amp; Thời Kỳ Lịch Sử ({formatYear(minYear)} – {formatYear(maxYear)})
          </h3>
        </div>
        <span className="tabular-nums text-xs text-[var(--ink-secondary)]">
          {records.length} giai đoạn · Bấm để đối chiếu
        </span>
      </div>

      {/* Bộ lọc 5 nhóm chuẩn APG tablist + roving tabIndex (AUD-040, 042) */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc thời kỳ lịch sử">
        {FILTER_TABS.map((tab, idx) => {
          const isActive = tab.id === activeGroup;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              id={`dynasty-tab-${uid}-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              data-testid={`dynasty-filter-${tab.id}`}
              onKeyDown={(e) => handleTabKeyDown(e, idx)}
              onClick={() => selectGroup(tab.id)}
              className={`touch-target-44 inline-flex min-h-[44px] md:min-h-[32px] items-center gap-1.5 rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors ${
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
                    backgroundImage:
                      tab.striped && !isActive
                        ? 'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(255,255,255,0.45) 2px, rgba(255,255,255,0.45) 3.5px)'
                        : undefined,
                  }}
                  aria-hidden="true"
                />
              )}
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={activeTabId} className="flex flex-col gap-1.5">
        {/* Thanh trục năm & chú thích ký hiệu triều ngắn (AUD-025) */}
        <div className="grid grid-cols-12 items-center gap-2 px-2 text-[11px] tabular-nums text-[var(--ink-secondary)]">
          <div className="col-span-7 flex items-center justify-between gap-1 sm:col-span-6">
            <span>Triều đại / Thời gian</span>
            <span className="inline-flex items-center gap-1">
              <span
                className="inline-block h-2 w-2 rounded-full bg-[var(--accent-cinnabar)]"
                aria-hidden="true"
              />
              &lt;50 năm
            </span>
          </div>
          <div className="col-span-5 relative h-4 pr-1.5 sm:col-span-6" aria-hidden="true">
            {axisTicks.map((yr, i) => {
              const pct = ((yr - minYear) / totalSpan) * 100;
              const alignClass =
                i === 0
                  ? 'translate-x-0'
                  : i === axisTicks.length - 1
                    ? '-translate-x-full'
                    : '-translate-x-1/2';
              return (
                <span
                  key={yr}
                  className={`absolute top-0 ${alignClass}`}
                  style={{ left: `${pct}%` }}
                >
                  {formatYear(yr)}
                </span>
              );
            })}
          </div>
        </div>

        {/* Vùng cuộn nội bộ có lớp mờ đáy + chỉ báo cuộn (AUD-011) */}
        <div className="relative">
          <div
            ref={listRef}
            onScroll={updateScrollCue}
            data-allow-inner-scroll="true"
            className="space-y-1 md:max-h-[clamp(160px,calc(100dvh-565px),275px)] md:overflow-y-auto md:pr-1"
          >
            {records.map((dyn) => {
              const duration = Math.max(1, dyn.endYear - dyn.startYear);
              const isShort = duration < SHORT_DYNASTY_THRESHOLD;
              const leftPct = Math.max(
                0,
                Math.min(98, ((dyn.startYear - minYear) / totalSpan) * 100),
              );
              const widthPct = Math.max(
                1.5,
                Math.min(100 - leftPct, (duration / totalSpan) * 100),
              );
              const midPct = Math.max(
                1.5,
                Math.min(
                  98.5,
                  (((dyn.startYear + dyn.endYear) / 2 - minYear) / totalSpan) * 100,
                ),
              );
              const isSelected = dyn.id === selected.id;
              const barColor =
                GROUP_COLOR_MAP[dyn.periodGroup] ?? 'var(--accent-bronze)';
              const isStriped = dyn.periodGroup === 'phan-tranh';

              return (
                <div
                  key={dyn.id}
                  ref={(el) => {
                    rowRefs.current[dyn.id] = el;
                  }}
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
                    className="touch-target-44 col-span-7 flex min-h-[44px] md:min-h-[32px] min-w-0 items-center justify-between gap-2 rounded-[4px] bg-[var(--bg-elevated)] px-1.5 text-left sm:col-span-6"
                  >
                    <span className="truncate text-xs font-medium text-[var(--ink-primary)]">
                      {dyn.name}
                    </span>
                    <span className="shrink-0 tabular-nums text-xs font-medium text-[var(--ink-secondary)]">
                      {duration} năm
                    </span>
                  </button>
                  <div className="col-span-5 min-w-0 pr-1.5 sm:col-span-6" aria-hidden="true">
                    <div className="relative h-3 w-full overflow-hidden rounded-[2px] bg-[var(--bg-surface)]">
                      {/* Băng nền mờ giai đoạn Bắc thuộc / Minh thuộc */}
                      {visibleBands.map((band) => (
                        <div
                          key={band.id}
                          className="absolute top-0 bottom-0 bg-[var(--ink-secondary)] opacity-[0.09]"
                          style={{
                            left: `${band.leftPct}%`,
                            width: `${band.widthPct}%`,
                          }}
                        />
                      ))}

                      {/* Đường kẻ dọc theo mốc trục năm */}
                      {axisTicks.slice(1, -1).map((yr) => {
                        const pct = ((yr - minYear) / totalSpan) * 100;
                        return (
                          <div
                            key={yr}
                            className="absolute top-0 bottom-0 w-px bg-[var(--border-subtle)] opacity-60"
                            style={{ left: `${pct}%` }}
                          />
                        );
                      })}

                      {/* Triều ngắn (< 50 năm): chấm tròn/viên nang trung thực thay vì kẹp thanh 2.5% */}
                      {isShort ? (
                        <div
                          className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-1 ring-[var(--bg-elevated)]"
                          style={{
                            left: `${midPct}%`,
                            backgroundColor: barColor,
                          }}
                        />
                      ) : (
                        <div
                          className="absolute top-0.5 bottom-0.5 rounded-[2px]"
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            backgroundColor: barColor,
                            backgroundImage: isStriped
                              ? 'repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.32) 3px, rgba(255,255,255,0.32) 5px)'
                              : undefined,
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {canScrollMore && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-9 items-end justify-center rounded-b-[4px] bg-gradient-to-t from-[var(--bg-surface)] via-[var(--bg-surface)]/85 to-transparent pb-0.5 md:flex"
              aria-hidden="true"
            >
              <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 text-[11px] font-medium text-[var(--ink-secondary)] shadow-xs">
                ↓ Cuộn xem thêm triều đại
              </span>
            </div>
          )}
        </div>

        {selected && (
          <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 sm:p-3">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-[var(--ink-primary)] sm:text-base">
                {selected.name} ({formatYear(selected.startYear)}–{formatYear(selected.endYear)})
              </span>
              <span className="tabular-nums text-xs font-semibold text-[var(--accent-bronze)]">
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
    </div>
  );
}
