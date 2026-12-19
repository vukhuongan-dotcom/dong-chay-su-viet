'use client';

import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { EntityAvatar } from '@/components/visuals/EntityAvatar';
import { useDialogFocus } from '@/hooks/useDialogFocus';
import { formatHistoricalQuote } from '@/lib/version';
import type { HistoricalEntity } from '@/data/works/viet-nam-su-luoc/types';

export interface RelatedSceneRef {
  id: string;
  index: number;
  title: string;
}

interface EntityDetailDrawerProps {
  entity: HistoricalEntity | null;
  onClose: () => void;
  relatedScenes?: RelatedSceneRef[];
  onSelectScene?: (sceneId: string) => void;
}

export function EntityDetailDrawer({
  entity,
  onClose,
  relatedScenes,
  onSelectScene,
}: EntityDetailDrawerProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useDialogFocus(Boolean(entity), dialogRef, {
    initialFocusSelector: '[data-testid="entity-drawer-close"]',
  });

  useEffect(() => {
    if (!entity) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entity, onClose]);

  if (!entity) return null;

  return (
    <div
      ref={dialogRef}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="entity-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88dvh] w-full max-w-xl flex-col overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-canvas)] shadow-[var(--shadow-panel)]">
        <div className="flex shrink-0 items-start justify-between gap-3 border-b border-[var(--border-subtle)] p-4 sm:p-6 sm:pb-4">
          <div className="flex min-w-0 items-start gap-3.5">
            <EntityAvatar
              src={entity.avatarSrc}
              thumbSrc={entity.thumbSrc}
              name={entity.name}
              size="lg"
              priority
            />
            <div className="min-w-0">
              <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
                {entity.era} · {entity.years}
              </span>
              <h3
                id="entity-drawer-title"
                className="mt-0.5 font-[family-name:var(--font-display)] text-xl font-semibold text-[var(--ink-primary)] sm:text-2xl"
              >
                {entity.name}
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">{entity.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)]"
            aria-label="Đóng hồ sơ nhân vật"
            data-testid="entity-drawer-close"
          >
            <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>

        <div
          className="flex-1 space-y-4 overflow-y-auto p-4 sm:p-6 sm:pt-4"
          data-allow-inner-scroll="true"
        >
          <p className="narrative-prose text-sm leading-relaxed text-[var(--ink-primary)]">
            {entity.roleSummary}
          </p>

          <div>
            <h4 className="text-xs font-semibold text-[var(--accent-bronze)]">
              Dấu ấn ghi trong Việt Nam Sử Lược
            </h4>
            <ul className="mt-2 space-y-1.5 text-sm text-[var(--ink-secondary)]">
              {entity.highlights.map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-cinnabar)]"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {relatedScenes && relatedScenes.length > 0 && onSelectScene && (
            <div>
              <h4 className="text-xs font-semibold text-[var(--accent-bronze)]">
                Xuất hiện trong các phân cảnh
              </h4>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {relatedScenes.map((scene) => (
                  <button
                    key={scene.id}
                    type="button"
                    data-testid={`entity-related-scene-${scene.id}`}
                    title={scene.title}
                    aria-label={`Đi tới Cảnh ${String(scene.index).padStart(2, '0')}: ${scene.title}`}
                    onClick={() => {
                      onClose();
                      onSelectScene(scene.id);
                    }}
                    className="touch-target-44 inline-flex min-h-[36px] items-center gap-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-cinnabar)] hover:text-[var(--accent-cinnabar)]"
                  >
                    <span className="tabular-nums font-semibold text-[var(--accent-cinnabar)]">
                      Cảnh {String(scene.index).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <figure className="rounded-[4px] border-l-2 border-[var(--accent-cinnabar)] bg-[var(--bg-surface)] px-4 py-3">
            <blockquote className="font-[family-name:var(--font-display)] text-sm italic text-[var(--ink-primary)]">
              “{formatHistoricalQuote(entity.quote)}”
            </blockquote>
            <figcaption className="mt-1.5 not-italic font-[family-name:var(--font-sans)] text-xs text-[var(--ink-secondary)]">
              — Trần Trọng Kim, {entity.citationLabel}
            </figcaption>
          </figure>
        </div>
      </div>
    </div>
  );
}
