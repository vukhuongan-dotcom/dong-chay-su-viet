'use client';

import { useEffect } from 'react';
import { UserRound, X } from 'lucide-react';
import type { HistoricalEntity } from '@/data/works/viet-nam-su-luoc/types';

interface EntityDetailDrawerProps {
  entity: HistoricalEntity | null;
  onClose: () => void;
}

export function EntityDetailDrawer({ entity, onClose }: EntityDetailDrawerProps) {
  useEffect(() => {
    if (!entity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entity, onClose]);

  if (!entity) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="entity-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
          <div className="flex items-start gap-3">
            <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
              <UserRound className="h-5 w-5 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
            </div>
            <div>
              <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
                {entity.era} · {entity.years}
              </span>
              <h3
                id="entity-drawer-title"
                className="mt-0.5 font-[family-name:var(--font-display)] text-2xl font-semibold text-[var(--ink-primary)]"
              >
                {entity.name}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">{entity.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)]"
            aria-label="Đóng hồ sơ nhân vật"
            data-testid="entity-drawer-close"
          >
            <X className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <p className="text-sm leading-relaxed text-[var(--ink-primary)]">{entity.roleSummary}</p>

          <div>
            <h4 className="text-xs font-semibold text-[var(--accent-bronze)]">
              Dấu ấn ghi trong Việt Nam Sử Lược
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-secondary)]">
              {entity.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cinnabar)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <blockquote className="rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-3 font-[family-name:var(--font-display)] text-sm italic text-[var(--ink-primary)]">
            “{entity.quote}”
            <footer className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
              — Trần Trọng Kim, {entity.citationLabel}
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
