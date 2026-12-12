'use client';

import { useState } from 'react';
import { Swords, Waves } from 'lucide-react';
import { BATTLE_TACTICS } from '@/data/works/viet-nam-su-luoc/entities';
import type { BattleId } from '@/data/works/viet-nam-su-luoc/types';

interface BattleTacticalStageProps {
  battleId: BattleId;
}

export function BattleTacticalStage({ battleId }: BattleTacticalStageProps) {
  const [phaseIdx, setPhaseIdx] = useState<number>(0);
  const battle = BATTLE_TACTICS[battleId];
  const currentPhase = battle.phases[phaseIdx] ?? battle.phases[0];

  const tideLabel =
    currentPhase.tideState === 'high'
      ? 'Thủy triều lên cao (cọc chìm)'
      : currentPhase.tideState === 'falling'
        ? 'Triều bắt đầu chuyển dòng'
        : 'Thủy triều rút mạnh (lộ bãi cọc)';

  return (
    <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            Sơ Đồ Chiến Thuật: {battle.name}
          </h3>
        </div>
        <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
          {battle.citationLabel}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3" role="tablist" aria-label="Các pha trận đánh">
        {battle.phases.map((phase, idx) => {
          const active = idx === phaseIdx;
          return (
            <button
              key={phase.step}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPhaseIdx(idx)}
              data-testid={`battle-phase-${battle.id}-${phase.step}`}
              className={`min-h-[44px] rounded-[4px] border px-3 py-2 text-left text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              <span className="tabular-nums font-semibold">Pha {phase.step}:</span>{' '}
              {phase.title.split('—')[0].trim()}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 460 250"
            className="mx-auto h-auto max-h-[160px] w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)] md:max-h-none"
            role="img"
            aria-label={`Diễn biến ${currentPhase.title}`}
          >
            {/* Bờ bắc & bờ nam sông Bạch Đằng */}
            <path d="M 0 0 L 460 0 L 460 58 Q 280 76 140 52 L 0 64 Z" fill="var(--map-land)" />
            <path d="M 0 192 Q 160 176 310 200 L 460 184 L 460 250 L 0 250 Z" fill="var(--map-land)" />

            {/* Bãi cọc ngầm giữa lòng sông */}
            {[170, 195, 220, 245, 270, 295].map((x, idx) => {
              const y = idx % 2 === 0 ? 114 : 138;
              const exposed = currentPhase.tideState === 'low';
              return (
                <g key={x}>
                  <line
                    x1={x}
                    y1={y + 18}
                    x2={x}
                    y2={exposed ? y - 10 : y + 4}
                    stroke={exposed ? 'var(--accent-cinnabar)' : 'var(--accent-bronze)'}
                    strokeWidth={exposed ? '4' : '2.5'}
                    strokeDasharray={exposed ? undefined : '3 3'}
                    opacity={exposed ? 1 : 0.45}
                  />
                  {exposed && (
                    <polygon
                      points={`${x - 4},${y - 8} ${x + 4},${y - 8} ${x},${y - 17}`}
                      fill="var(--accent-cinnabar)"
                    />
                  )}
                </g>
              );
            })}

            {/* Hướng tiến thủy quân đối phương */}
            <path
              d={
                currentPhase.step === 1
                  ? 'M 390 126 L 315 126'
                  : currentPhase.step === 2
                    ? 'M 385 126 L 235 126'
                    : 'M 255 126 L 305 144'
              }
              fill="none"
              stroke="var(--ink-primary)"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />
            <rect
              x={currentPhase.step === 1 ? 330 : currentPhase.step === 2 ? 238 : 250}
              y={114}
              width="34"
              height="18"
              rx="3"
              fill="var(--bg-elevated)"
              stroke="var(--ink-primary)"
              strokeWidth="1.5"
            />
            <text
              x={currentPhase.step === 1 ? 347 : currentPhase.step === 2 ? 255 : 267}
              y={127}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="var(--ink-primary)"
            >
              Địch
            </text>

            {/* Đội hình quân Đại Việt / phục binh hai bờ */}
            <path
              d={
                currentPhase.step === 1
                  ? 'M 95 126 L 155 126'
                  : currentPhase.step === 2
                    ? 'M 155 126 L 90 126'
                    : 'M 90 126 L 210 126'
              }
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="3"
            />
            <rect
              x={currentPhase.step === 1 ? 105 : currentPhase.step === 2 ? 85 : 155}
              y={114}
              width="42"
              height="18"
              rx="3"
              fill="var(--accent-cinnabar)"
            />
            <text
              x={currentPhase.step === 1 ? 126 : currentPhase.step === 2 ? 106 : 176}
              y={127}
              textAnchor="middle"
              fontSize="9.5"
              fontWeight="600"
              fill="var(--accent-cinnabar-ink)"
            >
              Đại Việt
            </text>

            {/* Phục binh hai bờ xuất kích ở Pha 3 */}
            <g style={{ opacity: currentPhase.step === 3 ? 1 : 0.25, transition: 'opacity 300ms ease' }}>
              <path d="M 210 42 L 225 94" stroke="var(--accent-cinnabar)" strokeWidth="2.5" />
              <path d="M 235 208 L 245 154" stroke="var(--accent-cinnabar)" strokeWidth="2.5" />
              <text x="160" y="34" fontSize="10" fontWeight="600" fill="var(--accent-cinnabar)">
                Phục binh bờ Bắc
              </text>
              <text x="180" y="226" fontSize="10" fontWeight="600" fill="var(--accent-cinnabar)">
                Phục binh bờ Nam
              </text>
            </g>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-5">
          <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cinnabar)]">
              <Waves className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>{tideLabel}</span>
            </div>
            <h4 className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
              {currentPhase.title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {currentPhase.summary}
            </p>
            <div className="mt-2.5 border-t border-[var(--border-subtle)] pt-2 text-xs font-medium text-[var(--accent-bronze)]">
              Mấu chốt chiến thuật: {currentPhase.tacticalNote}
            </div>
          </div>

          <div className="text-xs text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--ink-primary)]">Chỉ huy:</span> {battle.commander}
            {' · '}
            <span className="font-medium text-[var(--ink-primary)]">Đối phương:</span> {battle.opponent}
          </div>
        </div>
      </div>
    </div>
  );
}
