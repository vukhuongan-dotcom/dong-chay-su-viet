'use client';

import { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import { DYNASTY_RECORDS } from '@/data/works/viet-nam-su-luoc/entities';

export function DynastyTimelineChart() {
  const [selectedId, setSelectedId] = useState<string>('nha-ly');
  const selected = DYNASTY_RECORDS.find((d) => d.id === selectedId) ?? DYNASTY_RECORDS[0];

  const minYear = 939;
  const maxYear = 1802;
  const totalSpan = maxYear - minYear;

  return (
    <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <BarChart3 className="h-4 w-4 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            Biểu Đồ Triều Đại Tự Chủ &amp; Phân Tranh (939 – 1802)
          </h3>
        </div>
        <span className="tabular-nums text-xs text-[var(--ink-secondary)]">
          Bấm vào từng thanh để đối chiếu
        </span>
      </div>

      <div className="space-y-1.5">
        {DYNASTY_RECORDS.map((dyn) => {
          const duration = dyn.endYear - dyn.startYear;
          const leftPct = ((dyn.startYear - minYear) / totalSpan) * 100;
          const widthPct = Math.max(2.2, (duration / totalSpan) * 100);
          const isSelected = dyn.id === selected.id;
          return (
            <div
              key={dyn.id}
              onClick={() => setSelectedId(dyn.id)}
              className={`grid cursor-pointer grid-cols-12 items-center gap-2 rounded-[4px] border bg-[var(--bg-elevated)] px-2 py-1 transition-colors ${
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
                className="col-span-7 flex min-h-[44px] items-center justify-between gap-2 rounded-[4px] bg-[var(--bg-elevated)] px-2 text-left sm:col-span-6"
              >
                <span className="truncate text-xs font-medium text-[var(--ink-primary)]">
                  {dyn.name}
                </span>
                <span className="shrink-0 tabular-nums text-xs font-medium text-[var(--ink-secondary)]">
                  {duration} năm
                </span>
              </button>
              <div className="col-span-5 pr-2 sm:col-span-6" aria-hidden="true">
                <div className="relative h-2.5 w-full rounded-[2px] bg-[var(--bg-surface)]">
                  <div
                    className="absolute top-0 bottom-0 rounded-[2px]"
                    style={{
                      left: `${leftPct}%`,
                      width: `${widthPct}%`,
                      backgroundColor:
                        dyn.periodGroup === 'thong-nhat'
                          ? 'var(--accent-cinnabar)'
                          : 'var(--accent-bronze)',
                    }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <span className="font-[family-name:var(--font-display)] text-base font-semibold text-[var(--ink-primary)]">
            {selected.name} ({selected.startYear}–{selected.endYear})
          </span>
          <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
            Nguyên tác tr. {selected.sourcePage}
          </span>
        </div>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left text-xs tabular-nums">
            <thead>
              <tr className="border-b border-[var(--border-subtle)] text-[var(--ink-secondary)]">
                <th className="py-1.5 pr-3 font-medium">Quốc hiệu</th>
                <th className="py-1.5 pr-3 font-medium">Kinh đô</th>
                <th className="py-1.5 font-medium">Thời gian</th>
              </tr>
            </thead>
            <tbody>
              <tr className="text-[var(--ink-primary)]">
                <td className="py-1.5 pr-3 font-medium">{selected.nationalTitle}</td>
                <td className="py-1.5 pr-3">{selected.capital}</td>
                <td className="py-1.5">
                  {selected.startYear} – {selected.endYear} ({selected.endYear - selected.startYear} năm)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {selected.keyHighlight}
        </p>
      </div>
    </div>
  );
}
