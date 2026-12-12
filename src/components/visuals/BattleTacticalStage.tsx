'use client';

import { useState } from 'react';
import { Swords, Waves } from 'lucide-react';
import { BATTLE_TACTICS } from '@/data/works/viet-nam-su-luoc/entities';
import type { BattleId } from '@/data/works/viet-nam-su-luoc/types';

interface BattleTacticalStageProps {
  battleId: BattleId;
}

type PhaseSelection = 'all' | 1 | 2 | 3;

export function BattleTacticalStage({ battleId }: BattleTacticalStageProps) {
  const [phaseSel, setPhaseSel] = useState<PhaseSelection>('all');
  const battle = BATTLE_TACTICS[battleId];
  const activePhase =
    phaseSel === 'all'
      ? battle.phases[2]
      : battle.phases[phaseSel - 1] ?? battle.phases[0];

  const is1288 = battleId === 'bach-dang-1288';
  const capitalLabel = is1288 ? 'THĂNG LONG' : 'CỔ LOA';

  const op = (step: 1 | 2 | 3): number => {
    if (phaseSel === 'all') return 1;
    return phaseSel === step ? 1 : 0.18;
  };

  const tideLabel =
    phaseSel === 'all'
      ? 'Toàn cảnh diễn biến chiến dịch (3 pha phối hợp)'
      : activePhase.tideState === 'high'
        ? 'Thủy triều lên cao (cọc chìm)'
        : activePhase.tideState === 'falling'
          ? 'Triều bắt đầu chuyển dòng'
          : 'Thủy triều rút mạnh (lộ bãi cọc)';

  return (
    <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
            Lược Đồ Chiến Thuật: {battle.name}
          </h3>
        </div>
        <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
          {battle.citationLabel}
        </span>
      </div>

      <div
        className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        role="tablist"
        aria-label="Chế độ xem lược đồ trận đánh"
      >
        <button
          type="button"
          role="tab"
          aria-selected={phaseSel === 'all'}
          onClick={() => setPhaseSel('all')}
          data-testid={`battle-phase-${battle.id}-all`}
          className={`min-h-[44px] rounded-[4px] border px-2.5 py-1.5 text-center text-xs font-medium transition-colors ${
            phaseSel === 'all'
              ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
          }`}
        >
          Toàn cảnh
        </button>

        {battle.phases.map((phase) => {
          const step = phase.step as 1 | 2 | 3;
          const active = phaseSel === step;
          return (
            <button
              key={phase.step}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setPhaseSel(step)}
              data-testid={`battle-phase-${battle.id}-${phase.step}`}
              className={`min-h-[44px] rounded-[4px] border px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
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

      <div className="overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
        <svg
          viewBox="0 0 680 460"
          className="h-auto w-full min-w-[330px]"
          role="img"
          aria-label={`Lược đồ quân sự ${battle.name} theo phong cách bản đồ địa hình Bắc Bộ – Vịnh Bắc Bộ`}
        >
          <defs>
            {/* Mũi tên xanh chàm: quân địch */}
            <marker
              id={`enemy-arrow-${battle.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--tactic-enemy)" />
            </marker>

            {/* Mũi tên đỏ chu sa: quân Đại Việt */}
            <marker
              id={`viet-arrow-${battle.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cinnabar)" />
            </marker>
          </defs>

          {/* 1. Vùng biển Vịnh Bắc Bộ */}
          <rect x="0" y="0" width="680" height="460" fill="var(--map-water)" />

          {/* 2. Vùng đất liền phương Bắc (mờ hơn) & Bắc Bộ Đại Việt */}
          <path
            d="M 0 0 L 680 0 L 680 78 Q 618 76 588 88 L 560 72 Q 528 70 492 92 L 420 96 L 348 118 L 284 74 L 222 86 L 0 90 Z"
            fill="var(--bg-surface)"
            stroke="var(--map-land-stroke)"
            strokeWidth="1"
          />
          <path
            d="M 0 88 L 222 86 L 284 74 L 348 118 L 420 96 L 492 92 L 502 108 L 448 136 L 422 152 L 380 176 L 346 208 L 304 226 L 274 260 L 246 286 L 236 332 L 222 396 L 210 460 L 0 460 Z"
            fill="var(--map-land)"
            stroke="var(--map-land-stroke)"
            strokeWidth="1.5"
          />

          {/* Quần đảo Cát Bà & Cái Bầu – Vân Đồn */}
          <path
            d="M 278 242 Q 294 234 306 244 Q 298 258 282 254 Z"
            fill="var(--map-land)"
            stroke="var(--map-land-stroke)"
            strokeWidth="1.2"
          />
          <path
            d="M 390 158 Q 412 146 426 156 Q 414 172 392 170 Z"
            fill="var(--map-land)"
            stroke="var(--map-land-stroke)"
            strokeWidth="1.2"
          />

          {/* Biên giới quốc gia đứt nét đỏ phía Bắc */}
          <path
            d="M 178 96 Q 225 76 284 74 Q 320 95 348 118 Q 392 104 420 96 Q 465 92 496 106"
            fill="none"
            stroke="var(--accent-cinnabar)"
            strokeWidth="1.5"
            strokeDasharray="6 3 2 3"
          />

          {/* 3. Hệ thống sông Bắc Bộ (màu xanh sông trầm --tactic-river) */}
          <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
            {/* Sông Hồng (Nhị Hà) */}
            <path d="M 38 112 Q 90 185 138 228 Q 176 276 218 338" strokeWidth="2.4" />
            {/* Sông Đáy */}
            <path d="M 108 205 Q 112 275 142 355" strokeWidth="1.5" />
            {/* Sông Đuống */}
            <path d="M 118 206 Q 156 202 184 206" strokeWidth="1.5" />
            {/* Sông Cầu & Sông Thương */}
            <path d="M 135 120 Q 168 164 192 204" strokeWidth="1.5" />
            <path d="M 225 96 Q 214 148 196 196" strokeWidth="1.6" />
            {/* Sông Lục Nam & Sông Thái Bình */}
            <path d="M 274 142 Q 242 172 200 198" strokeWidth="1.4" />
            <path d="M 184 206 Q 216 232 240 264" strokeWidth="1.8" />
            {/* Sông Bạch Đằng (khu vực Vạn Kiếp -> cửa biển) */}
            <path d="M 200 198 Q 245 204 268 232 L 278 262" strokeWidth="2.6" />
          </g>

          {/* Nhãn sông & địa danh cổ */}
          <g fill="var(--ink-secondary)" fontSize="9.5" fontStyle="italic">
            <text x="148" y="294" transform="rotate(52 148 294)">Nhị Hà (Sông Hồng)</text>
            <text x="150" y="198">S. Đuống</text>
            <text x="182" y="236" transform="rotate(34 182 236)">S. Thái Bình</text>
            <text x="234" y="164" transform="rotate(-30 234 164)">S. Lục Nam</text>
            <text x="235" y="242" transform="rotate(48 235 242)">S. Bạch Đằng</text>
          </g>

          <g fill="var(--ink-primary)" fontSize="10" fontWeight="600">
            <text x="562" y="64">KHÂM CHÂU</text>
            <circle cx="568" cy="75" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

            <text x="188" y="68">LẠNG SƠN</text>
            <circle cx="230" cy="78" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

            <text x="128" y="180">VẠN KIẾP</text>
            <circle cx="192" cy="196" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

            <text x="298" y="266" fontSize="9" fontWeight="500">Đảo Cát Bà</text>
            <text x="414" y="178" fontSize="9" fontWeight="500">Đảo Cái Bầu / Vân Đồn</text>
          </g>

          {/* Biểu tượng Kinh đô (Cổ Loa / Thăng Long) & Hoa Lư */}
          <g>
            <path d="M 92 204 L 96 194 L 116 194 L 120 204 Z" fill="var(--accent-cinnabar)" />
            <text x="58" y="218" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
              {capitalLabel}
            </text>
          </g>

          {/* 4. HỆ MŨI TÊN DIỄN BIẾN CHIẾN THUẬT */}

          {/* PHA 1: Quân địch tiến vào (938: đường thủy từ Khâm Châu; 1288: Vân Đồn bị cắt lương / rút đường thủy) */}
          <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
            {/* Đường tiến thủy quân địch từ Khâm Châu qua Cái Bầu – Cát Bà */}
            <path
              d="M 556 96 Q 492 128 432 150"
              fill="none"
              stroke="var(--tactic-enemy)"
              strokeWidth="4.2"
              markerEnd={`url(#enemy-arrow-${battle.id})`}
            />
            <path
              d="M 412 172 Q 368 206 318 228"
              fill="none"
              stroke="var(--tactic-enemy)"
              strokeWidth="4.2"
              markerEnd={`url(#enemy-arrow-${battle.id})`}
            />
            {is1288 && (
              <>
                {/* 1288: Cánh quân bộ Thoát Hoan qua Lạng Sơn & Trần Khánh Dư chặn Vân Đồn */}
                <path
                  d="M 278 60 Q 246 86 218 118"
                  fill="none"
                  stroke="var(--tactic-enemy)"
                  strokeWidth="3.2"
                  markerEnd={`url(#enemy-arrow-${battle.id})`}
                />
                <path
                  d="M 378 134 Q 396 150 406 160"
                  fill="none"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="3"
                  markerEnd={`url(#viet-arrow-${battle.id})`}
                />
                {/* Ngôi sao thắng lợi Vân Đồn */}
                <polygon
                  points="410,152 413,160 421,160 415,165 417,173 410,168 403,173 405,165 399,160 407,160"
                  fill="var(--accent-cinnabar)"
                />
              </>
            )}
          </g>

          {/* PHA 2: Quân ta khiêu chiến nhử địch qua bãi cọc */}
          <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
            <path
              d="M 308 232 Q 286 238 262 224"
              fill="none"
              stroke="var(--tactic-enemy)"
              strokeWidth="3.8"
              markerEnd={`url(#enemy-arrow-${battle.id})`}
            />
            <path
              d="M 288 226 Q 260 220 232 204"
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#viet-arrow-${battle.id})`}
            />
          </g>

          {/* PHA 3: Bãi cọc lộ thiên, phục binh hai bờ phản công & địch tháo chạy */}
          <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
            {/* Cụm bãi cọc ngầm cửa Bạch Đằng */}
            <g fill="var(--ink-primary)">
              <polygon points="248,214 252,202 256,214" />
              <polygon points="256,218 260,206 264,218" />
              <polygon points="244,224 248,212 252,224" />
              <polygon points="254,228 258,216 262,228" />
              <polygon points="262,222 266,210 270,222" />
            </g>

            {/* Chủ lực & phục binh hai bờ đánh ập vào trận địa Bạch Đằng */}
            <path
              d="M 218 196 Q 238 202 248 210"
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="3.6"
              markerEnd={`url(#viet-arrow-${battle.id})`}
            />
            <path
              d="M 262 174 L 258 202"
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="3.4"
              markerEnd={`url(#viet-arrow-${battle.id})`}
            />
            <path
              d="M 224 252 L 246 230"
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="3.4"
              markerEnd={`url(#viet-arrow-${battle.id})`}
            />

            {/* Địch rút chạy đứt nét ra vịnh */}
            <path
              d="M 272 226 Q 318 228 364 204"
              fill="none"
              stroke="var(--tactic-enemy)"
              strokeWidth="2.8"
              strokeDasharray="6 4"
              markerEnd={`url(#enemy-arrow-${battle.id})`}
            />

            {/* Ngôi sao 8 cánh thắng lợi tại Bạch Đằng */}
            <polygon
              points="255,204 259,213 268,213 261,219 263,228 255,222 247,228 249,219 242,213 251,213"
              fill="var(--accent-cinnabar)"
            />
          </g>

          {/* 5. KHUNG BẢN ĐỒ NHỎ VIỆT NAM (INSET MAP) CÓ HOÀNG SA & TRƯỜNG SA */}
          <g transform="translate(556, 118)">
            <rect
              x="0"
              y="0"
              width="112"
              height="156"
              rx="3"
              fill="var(--map-water)"
              stroke="var(--border-subtle)"
              strokeWidth="1.2"
            />
            {/* Hình chữ S Việt Nam thu nhỏ */}
            <path
              d="M 34 14 L 54 14 L 58 26 L 46 42 L 54 68 L 62 96 L 56 122 L 40 136 L 32 128 L 42 106 L 44 76 L 34 52 L 24 30 Z"
              fill="var(--map-land)"
              stroke="var(--map-land-stroke)"
              strokeWidth="1"
            />
            {/* Khung đỏ khoanh vùng chiến sự Đông Bắc */}
            <rect
              x="36"
              y="18"
              width="22"
              height="16"
              fill="none"
              stroke="var(--accent-cinnabar)"
              strokeWidth="1.2"
            />
            {/* Quần đảo Hoàng Sa & Trường Sa */}
            <circle cx="80" cy="64" r="1.4" fill="var(--accent-cinnabar)" />
            <circle cx="85" cy="67" r="1.4" fill="var(--accent-cinnabar)" />
            <circle cx="81" cy="71" r="1.4" fill="var(--accent-cinnabar)" />
            <text x="64" y="81" fontSize="6.5" fontWeight="600" fill="var(--ink-primary)">
              QĐ. Hoàng Sa
            </text>

            <circle cx="84" cy="112" r="1.4" fill="var(--accent-cinnabar)" />
            <circle cx="90" cy="115" r="1.4" fill="var(--accent-cinnabar)" />
            <circle cx="86" cy="120" r="1.4" fill="var(--accent-cinnabar)" />
            <text x="64" y="131" fontSize="6.5" fontWeight="600" fill="var(--ink-primary)">
              QĐ. Trường Sa
            </text>
            <text x="58" y="148" fontSize="6" fontStyle="italic" fill="var(--ink-secondary)">
              (Việt Nam)
            </text>
          </g>

          {/* 6. BẢNG CHÚ GIẢI CHUẨN KIỂU HÌNH 2 (GÓC DƯỚI PHẢI) */}
          <g transform="translate(278, 286)" data-testid="battle-legend">
            <rect
              x="0"
              y="0"
              width="390"
              height="164"
              rx="4"
              fill="var(--bg-elevated)"
              fillOpacity="0.96"
              stroke="var(--border-subtle)"
              strokeWidth="1.2"
            />
            <text
              x="195"
              y="18"
              textAnchor="middle"
              fontSize="10.5"
              fontWeight="700"
              fill="var(--ink-primary)"
            >
              CHÚ GIẢI
            </text>
            <line x1="12" y1="24" x2="378" y2="24" stroke="var(--border-subtle)" strokeWidth="1" />

            {/* Cột trái: Các mũi tên tiến, nhử, phản công, rút */}
            <g fontSize="8.8" fill="var(--ink-primary)">
              <line x1="14" y1="42" x2="46" y2="42" stroke="var(--tactic-enemy)" strokeWidth="3.5" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              <text x="56" y="45">Quân địch tiến đánh đường thủy</text>

              <line x1="14" y1="68" x2="46" y2="68" stroke="var(--tactic-enemy)" strokeWidth="2.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              <text x="56" y="71">Cánh quân bộ / hướng chi viện địch</text>

              <line x1="14" y1="94" x2="46" y2="94" stroke="var(--accent-cinnabar)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd={`url(#viet-arrow-${battle.id})`} />
              <text x="56" y="97">Quân ta khiêu chiến, đánh nhử địch</text>

              <line x1="14" y1="120" x2="46" y2="120" stroke="var(--accent-cinnabar)" strokeWidth="3.5" markerEnd={`url(#viet-arrow-${battle.id})`} />
              <text x="56" y="123">Quân ta chặn đánh và tổng phản công</text>

              <line x1="14" y1="146" x2="46" y2="146" stroke="var(--tactic-enemy)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              <text x="56" y="149">Quân địch thua chạy rút ra biển</text>
            </g>

            {/* Cột phải: Bãi cọc, sao thắng lợi, kinh đô, biên giới */}
            <g fontSize="8.8" fill="var(--ink-primary)" transform="translate(216, 0)">
              <g fill="var(--ink-primary)">
                <polygon points="10,48 13,36 16,48" />
                <polygon points="18,48 21,36 24,48" />
                <polygon points="26,48 29,36 32,48" />
              </g>
              <text x="40" y="45">Bãi cọc ngầm cửa Bạch Đằng</text>

              <polygon
                points="21,61 23,67 29,67 24,71 26,77 21,73 16,77 18,71 13,67 19,67"
                fill="var(--accent-cinnabar)"
              />
              <text x="40" y="71">Nơi quân ta giành thắng lợi</text>

              <path d="M 11 100 L 14 91 L 28 91 L 31 100 Z" fill="var(--accent-cinnabar)" />
              <text x="40" y="97">Kinh đô ({capitalLabel})</text>

              <line x1="10" y1="120" x2="33" y2="120" stroke="var(--accent-cinnabar)" strokeWidth="1.5" strokeDasharray="5 2 2 2" />
              <text x="40" y="123">Biên giới đương thời</text>

              <text x="10" y="149" fontSize="8.2" fontStyle="italic" fill="var(--ink-secondary)">
                Cửa Bạch Đằng ({battle.year})
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cinnabar)]">
            <Waves className="h-3.5 w-3.5" strokeWidth={1.5} />
            <span>{tideLabel}</span>
          </div>
          <span className="text-xs text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--ink-primary)]">Chỉ huy:</span> {battle.commander}
          </span>
        </div>
        <h4 className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
          {phaseSel === 'all' ? `${battle.name} — Thế trận tổng thể` : activePhase.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {activePhase.summary}
        </p>
        <div className="mt-2 border-t border-[var(--border-subtle)] pt-2 text-xs font-medium text-[var(--accent-bronze)]">
          Mấu chốt chiến thuật: {activePhase.tacticalNote}
        </div>
      </div>
    </div>
  );
}
