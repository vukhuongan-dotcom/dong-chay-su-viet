'use client';

import type { CSSProperties, ReactNode } from 'react';
import { useId, useRef, useState } from 'react';
import { Swords, Waves } from 'lucide-react';
import { BATTLE_TACTICS } from '@/data/works/viet-nam-su-luoc/entities';
import type { BattleId } from '@/data/works/viet-nam-su-luoc/types';

interface BattleTacticalStageProps {
  battleId: BattleId;
  instanceId?: string;
}

type PhaseSelection = 'all' | 1 | 2 | 3;

interface LegendLineItem {
  kind: 'enemy-thick' | 'enemy-thin' | 'viet-dash' | 'viet-thick' | 'enemy-retreat';
  label: string;
}

interface LegendSymbolItem {
  kind: 'stakes' | 'rampart' | 'mountain' | 'artillery' | 'elephant' | 'star' | 'citadel' | 'border';
  label: string;
}

interface BattleLegendConfig {
  left: LegendLineItem[];
  right: LegendSymbolItem[];
  footerNote: string;
  insetBox: { x: number; y: number; width: number; height: number };
}

const LEGEND_CONFIGS: Record<BattleId, BattleLegendConfig> = {
  'bach-dang-938': {
    left: [
      { kind: 'enemy-thick', label: 'Quân địch tiến đánh đường thủy' },
      { kind: 'enemy-thin', label: 'Cánh quân bộ / hướng chi viện địch' },
      { kind: 'viet-dash', label: 'Quân ta khiêu chiến, đánh nhử địch' },
      { kind: 'viet-thick', label: 'Quân ta chặn đánh và tổng phản công' },
      { kind: 'enemy-retreat', label: 'Quân địch thua chạy rút ra biển' },
    ],
    right: [
      { kind: 'stakes', label: 'Bãi cọc ngầm cửa Bạch Đằng' },
      { kind: 'star', label: 'Nơi quân ta giành thắng lợi' },
      { kind: 'citadel', label: 'Kinh đô (CỔ LOA)' },
      { kind: 'border', label: 'Biên giới đương thời' },
    ],
    footerNote: 'Cửa Bạch Đằng (938)',
    insetBox: { x: 36, y: 18, width: 22, height: 16 },
  },
  'bach-dang-1288': {
    left: [
      { kind: 'enemy-thick', label: 'Quân địch tiến đánh đường thủy' },
      { kind: 'enemy-thin', label: 'Cánh quân bộ / hướng chi viện địch' },
      { kind: 'viet-dash', label: 'Quân ta khiêu chiến, đánh nhử địch' },
      { kind: 'viet-thick', label: 'Quân ta chặn đánh và tổng phản công' },
      { kind: 'enemy-retreat', label: 'Quân địch thua chạy rút ra biển' },
    ],
    right: [
      { kind: 'stakes', label: 'Bãi cọc ngầm cửa Bạch Đằng' },
      { kind: 'star', label: 'Nơi quân ta giành thắng lợi' },
      { kind: 'citadel', label: 'Kinh đô (THĂNG LONG)' },
      { kind: 'border', label: 'Biên giới đương thời' },
    ],
    footerNote: 'Cửa Bạch Đằng (1288)',
    insetBox: { x: 36, y: 18, width: 22, height: 16 },
  },
  'nhu-nguyet-1077': {
    left: [
      { kind: 'enemy-thick', label: 'Quân Tống (Quách Quỳ) tiến xuống' },
      { kind: 'enemy-thin', label: 'Mũi bắc cầu vượt sông Như Nguyệt' },
      { kind: 'viet-dash', label: 'Tập kích phủ đầu & đánh nghi binh' },
      { kind: 'viet-thick', label: 'Quân Đại Việt vượt sông phản công' },
      { kind: 'enemy-retreat', label: 'Quân Tống nghị hòa rút về biên ải' },
    ],
    right: [
      { kind: 'rampart', label: 'Lũy đất & cọc tre phòng tuyến nam ngạn' },
      { kind: 'star', label: 'Đánh mạnh trại Quách Quỳ, mở đường giảng hòa' },
      { kind: 'citadel', label: 'Kinh thành THĂNG LONG' },
      { kind: 'border', label: 'Biên giới Đại Việt – Tống' },
    ],
    footerNote: 'Phòng tuyến Như Nguyệt (1077)',
    insetBox: { x: 34, y: 15, width: 23, height: 16 },
  },
  'chi-lang-1427': {
    left: [
      { kind: 'enemy-thick', label: 'Đạo quân Liễu Thăng tiến qua Pha Lũy' },
      { kind: 'enemy-thin', label: 'Cánh Mộc Thạnh / viện binh Minh' },
      { kind: 'viet-dash', label: 'Quân Lam Sơn giả thua nhử vào ải' },
      { kind: 'viet-thick', label: 'Phục binh đổ ra đánh & truy kích' },
      { kind: 'enemy-retreat', label: 'Quân Minh tháo chạy & rút về Bắc' },
    ],
    right: [
      { kind: 'mountain', label: 'Hiểm địa núi non (Chi Lăng – Mã Yên)' },
      { kind: 'star', label: 'Chém Liễu Thăng & hạ Xương Giang' },
      { kind: 'citadel', label: 'Thành Xương Giang / Đông Quan' },
      { kind: 'border', label: 'Biên giới Đại Việt – Minh' },
    ],
    footerNote: 'Ải Chi Lăng – Xương Giang (1427)',
    insetBox: { x: 35, y: 14, width: 23, height: 17 },
  },
  'rach-gam-1785': {
    left: [
      { kind: 'enemy-thick', label: 'Thủy quân Xiêm (Tiêm La) tiến xuôi sông Tiền' },
      { kind: 'enemy-thin', label: 'Cánh quân bộ Xiêm dọc bờ Bắc' },
      { kind: 'viet-dash', label: 'Tiên phong Tây Sơn nhử vào trận địa' },
      { kind: 'viet-thick', label: 'Thủy quân khóa hai đầu & tổng công' },
      { kind: 'enemy-retreat', label: 'Tàn quân Xiêm chạy bộ thoát thân' },
    ],
    right: [
      { kind: 'artillery', label: 'Trận địa pháo hai bờ & cù lao Thới Sơn' },
      { kind: 'star', label: 'Khu vực tiêu diệt hạm đội Xiêm' },
      { kind: 'citadel', label: 'Trấn Mỹ Tho (hậu cứ Tây Sơn)' },
      { kind: 'border', label: 'Tuyến vây chặn Rạch Gầm – Xoài Mút' },
    ],
    footerNote: 'Sông Tiền – Mỹ Tho (1785)',
    insetBox: { x: 30, y: 112, width: 24, height: 22 },
  },
  'ngoc-hoi-dong-da-1789': {
    left: [
      { kind: 'enemy-thick', label: 'Quân Thanh (Tôn Sĩ Nghị) chiếm đóng' },
      { kind: 'enemy-thin', label: 'Hệ thống đồn lũy bảo vệ Thăng Long' },
      { kind: 'viet-dash', label: 'Đạo vu hồi cắt đường rút phía Đông' },
      { kind: 'viet-thick', label: '5 đạo quân thần tốc Vua Quang Trung' },
      { kind: 'enemy-retreat', label: 'Quân Thanh hoảng loạn vượt Nhị Hà' },
    ],
    right: [
      { kind: 'elephant', label: 'Đồn lũy địch & mũi tiến công voi chiến' },
      { kind: 'star', label: 'Đại thắng Ngọc Hồi & Gò Đống Đa' },
      { kind: 'citadel', label: 'Kinh thành THĂNG LONG' },
      { kind: 'border', label: 'Phòng tuyến Tam Điệp – Biện Sơn' },
    ],
    footerNote: 'Ngọc Hồi – Đống Đa (1789)',
    insetBox: { x: 32, y: 17, width: 22, height: 18 },
  },
};

const LAND_HALO_STYLE: CSSProperties = {
  paintOrder: 'stroke',
  stroke: 'var(--map-land)',
  strokeWidth: '3.2px',
  strokeLinejoin: 'round',
};

const WATER_HALO_STYLE: CSSProperties = {
  paintOrder: 'stroke',
  stroke: 'var(--map-water)',
  strokeWidth: '3px',
  strokeLinejoin: 'round',
};

const RIVER_LABEL_STYLE: CSSProperties = {
  fontFamily: 'var(--font-serif), Newsreader, Georgia, serif',
  paintOrder: 'stroke',
  stroke: 'var(--map-land)',
  strokeWidth: '2.8px',
  strokeLinejoin: 'round',
};

function renderHtmlLegendLineIcon(kind: LegendLineItem['kind']): ReactNode {
  const isEnemy = kind === 'enemy-thick' || kind === 'enemy-thin' || kind === 'enemy-retreat';
  const color = isEnemy ? 'var(--tactic-enemy)' : 'var(--accent-cinnabar)';
  const strokeWidth = kind === 'enemy-thick' || kind === 'viet-thick' ? 3 : 2;
  const dash = kind === 'viet-dash' || kind === 'enemy-retreat' ? '4 2.5' : undefined;

  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 26 14"
      className="shrink-0"
      aria-hidden="true"
    >
      <line
        x1="1"
        y1="7"
        x2="19"
        y2="7"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray={dash}
      />
      <polygon points="18,3 25,7 18,11" fill={color} />
    </svg>
  );
}

function renderHtmlLegendSymbolIcon(kind: LegendSymbolItem['kind']): ReactNode {
  return (
    <svg
      width="26"
      height="14"
      viewBox="0 0 26 14"
      className="shrink-0"
      aria-hidden="true"
    >
      {kind === 'stakes' && (
        <g fill="var(--ink-primary)">
          <polygon points="3,12 6,2 9,12" />
          <polygon points="10,12 13,2 16,12" />
          <polygon points="17,12 20,2 23,12" />
        </g>
      )}
      {kind === 'rampart' && (
        <>
          <line x1="2" y1="11" x2="24" y2="11" stroke="var(--accent-cinnabar)" strokeWidth="2.4" />
          <polygon points="4,11 7,3 10,11" fill="var(--ink-primary)" />
          <polygon points="11,11 14,3 17,11" fill="var(--ink-primary)" />
          <polygon points="18,11 21,3 24,11" fill="var(--ink-primary)" />
        </>
      )}
      {kind === 'mountain' && (
        <>
          <polygon points="2,12 9,2 16,12" fill="var(--map-land-stroke)" stroke="var(--ink-secondary)" strokeWidth="1" />
          <polygon points="11,12 18,4 24,12" fill="var(--map-land-stroke)" stroke="var(--ink-secondary)" strokeWidth="1" />
        </>
      )}
      {kind === 'artillery' && (
        <>
          <circle cx="8" cy="8" r="3.6" fill="var(--accent-cinnabar)" />
          <circle cx="18" cy="8" r="3.6" fill="var(--accent-cinnabar)" />
          <line x1="8" y1="8" x2="13" y2="3" stroke="var(--ink-primary)" strokeWidth="1.6" />
          <line x1="18" y1="8" x2="23" y2="3" stroke="var(--ink-primary)" strokeWidth="1.6" />
        </>
      )}
      {kind === 'elephant' && (
        <>
          <rect
            x="4"
            y="2.5"
            width="18"
            height="9"
            rx="2"
            fill="var(--tactic-enemy)"
            fillOpacity="0.24"
            stroke="var(--tactic-enemy)"
            strokeWidth="1.4"
          />
          <circle cx="13" cy="7" r="2.3" fill="var(--accent-cinnabar)" />
        </>
      )}
      {kind === 'star' && (
        <polygon
          points="13,1 14.8,5.2 19.4,5.2 15.7,7.9 17,12.4 13,9.7 9,12.4 10.3,7.9 6.6,5.2 11.2,5.2"
          fill="var(--accent-cinnabar)"
        />
      )}
      {kind === 'citadel' && (
        <path d="M 4 12 L 7 3 L 19 3 L 22 12 Z" fill="var(--accent-cinnabar)" />
      )}
      {kind === 'border' && (
        <line
          x1="2"
          y1="7"
          x2="24"
          y2="7"
          stroke="var(--accent-cinnabar)"
          strokeWidth="1.8"
          strokeDasharray="5 2 2 2"
        />
      )}
    </svg>
  );
}

/** Phóng to >= 1.45× khung định vị Việt Nam + Hoàng Sa & Trường Sa (AUD-002) */
function VietnamLocatorInset({
  box,
}: {
  box: { x: number; y: number; width: number; height: number };
}) {
  const s = 1.46;
  return (
    <g transform="translate(502, 168)">
      <rect
        x="0"
        y="0"
        width="166"
        height="228"
        rx="4"
        fill="var(--map-water)"
        stroke="var(--border-subtle)"
        strokeWidth="1.3"
      />
      {/* Hình chữ S Việt Nam phóng lớn 1.46x */}
      <g transform={`scale(${s})`}>
        <path
          d="M 30 12 L 50 12 L 54 24 L 42 40 L 50 66 L 58 94 L 52 120 L 36 134 L 28 126 L 38 104 L 40 74 L 30 50 L 20 28 Z"
          fill="var(--map-land)"
          stroke="var(--map-land-stroke)"
          strokeWidth="1"
        />
        {/* Khung đỏ khoanh vùng chiến sự */}
        <rect
          x={box.x - 4}
          y={box.y - 2}
          width={box.width}
          height={box.height}
          fill="none"
          stroke="var(--accent-cinnabar)"
          strokeWidth="1.4"
        />
      </g>
      {/* Quần đảo Hoàng Sa & Trường Sa — cỡ chữ 11px rõ nét trên mọi màn hình */}
      <circle cx="114" cy="92" r="2.4" fill="var(--accent-cinnabar)" />
      <circle cx="122" cy="97" r="2.4" fill="var(--accent-cinnabar)" />
      <circle cx="116" cy="103" r="2.4" fill="var(--accent-cinnabar)" />
      <text
        x="118"
        y="119"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--ink-primary)"
        style={WATER_HALO_STYLE}
      >
        QĐ. Hoàng Sa
      </text>

      <circle cx="120" cy="160" r="2.4" fill="var(--accent-cinnabar)" />
      <circle cx="129" cy="165" r="2.4" fill="var(--accent-cinnabar)" />
      <circle cx="123" cy="172" r="2.4" fill="var(--accent-cinnabar)" />
      <text
        x="118"
        y="188"
        textAnchor="middle"
        fontSize="11"
        fontWeight="600"
        fill="var(--ink-primary)"
        style={WATER_HALO_STYLE}
      >
        QĐ. Trường Sa
      </text>
      <text
        x="83"
        y="216"
        textAnchor="middle"
        fontSize="10"
        fontStyle="italic"
        fill="var(--ink-secondary)"
      >
        (Việt Nam)
      </text>
    </g>
  );
}

function getStatusLabel(
  battleId: BattleId,
  phaseSel: PhaseSelection,
  tideState: 'high' | 'falling' | 'low',
): string {
  if (battleId === 'nhu-nguyet-1077') {
    if (phaseSel === 'all') return 'Toàn cảnh phòng tuyến sông Như Nguyệt (Sông Cầu)';
    if (phaseSel === 1) return 'Thiết lập phòng tuyến nam ngạn & chặn quân Tống';
    if (phaseSel === 2) return 'Phá cầu phao quân Tống — Hào khí "Nam Quốc Sơn Hà"';
    return 'Đánh mạnh trại Quách Quỳ, mở đường giảng hòa thu đất';
  }
  if (battleId === 'chi-lang-1427') {
    if (phaseSel === 'all') return 'Toàn cảnh chiến dịch Chi Lăng – Xương Giang (1427)';
    if (phaseSel === 1) return 'Nhử Liễu Thăng qua Pha Lũy vào thung lũng Chi Lăng';
    if (phaseSel === 2) return 'Phục binh hai sườn núi — Chém Liễu Thăng tại núi Mã Yên';
    return 'Truy kích Cần Trạm – Phố Cát, hạ Xương Giang & Đông Quan';
  }
  if (battleId === 'rach-gam-1785') {
    if (phaseSel === 'all') return 'Toàn cảnh thế trận thủy – bộ trên sông Tiền (Xiêm / Tiêm La)';
    if (tideState === 'high') return 'Thủy triều dâng — Nhử thuyền Xiêm vào đoạn sông hẹp';
    if (tideState === 'falling') return 'Khóa đầu – đuôi Rạch Gầm – Xoài Mút, pháo kích từ Thới Sơn';
    return 'Triều rút mạnh — Đánh ập tiêu diệt gần trọn 5 vạn quân Xiêm';
  }
  if (battleId === 'ngoc-hoi-dong-da-1789') {
    if (phaseSel === 'all') return 'Toàn cảnh hành quân thần tốc mùa xuân Kỷ Dậu (1789)';
    if (phaseSel === 1) return 'Hội quân Tam Điệp — Chia 5 đạo tiến công đêm 30 Tết';
    if (phaseSel === 2) return 'Vượt sông Gián, bức hàng Hà Hồi & khóa đường rút phía Đông';
    return 'Mùng 5 Tết đại phá Ngọc Hồi – Gò Đống Đa, tiến vào Thăng Long';
  }

  if (phaseSel === 'all') return 'Toàn cảnh diễn biến chiến dịch (3 pha phối hợp)';
  if (tideState === 'high') return 'Thủy triều lên cao (cọc chìm)';
  if (tideState === 'falling') return 'Triều bắt đầu chuyển dòng';
  return 'Thủy triều rút mạnh (lộ bãi cọc)';
}

const PHASE_ORDER: PhaseSelection[] = ['all', 1, 2, 3];

export function BattleTacticalStage({ battleId, instanceId }: BattleTacticalStageProps) {
  const reactUid = useId().replace(/:/g, '');
  const uid = instanceId ?? reactUid;

  const [phaseSel, setPhaseSel] = useState<PhaseSelection>('all');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const battle = BATTLE_TACTICS[battleId];
  const activePhase =
    phaseSel === 'all'
      ? battle.phases[2]
      : battle.phases[phaseSel - 1] ?? battle.phases[0];

  const legendCfg = LEGEND_CONFIGS[battleId];

  const op = (step: 1 | 2 | 3): number => {
    if (phaseSel === 'all') return 1;
    return phaseSel === step ? 1 : 0.18;
  };

  const statusLabel = getStatusLabel(battleId, phaseSel, activePhase.tideState);
  const panelId = `battle-panel-${uid}`;
  const activeTabId = `battle-tab-${uid}-${phaseSel}`;

  const handlePhaseKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % PHASE_ORDER.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + PHASE_ORDER.length) % PHASE_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = PHASE_ORDER.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextVal = PHASE_ORDER[nextIdx];
      setPhaseSel(nextVal);
      tabRefs.current[String(nextVal)]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3">
      {/* Header gộp Chỉ huy gọn gàng để vừa khít <= 600px trên Laptop 1280x720 (AUD-024) */}
      <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 border-b border-[var(--border-subtle)] pb-1.5">
        <div className="flex items-center gap-2 min-w-0">
          <Swords
            className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
            strokeWidth={1.5}
          />
          <h3 className="truncate text-sm font-semibold text-[var(--ink-primary)]">
            Lược Đồ Chiến Thuật: {battle.name}
          </h3>
        </div>
        <div className="flex flex-wrap items-center gap-x-2.5 text-xs">
          <span className="text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--ink-primary)]">Chỉ huy:</span>{' '}
            {battle.commander}
          </span>
          <span className="tabular-nums font-semibold text-[var(--accent-bronze)]">
            {battle.citationLabel}
          </span>
        </div>
      </div>

      {/* 4 nút pha chuẩn APG tablist với nhãn shortLabel súc tích (AUD-031, 040, 042) */}
      <div
        className="grid grid-cols-2 gap-1.5 sm:grid-cols-4"
        role="tablist"
        aria-label="Chế độ xem lược đồ trận đánh"
      >
        <button
          ref={(el) => {
            tabRefs.current['all'] = el;
          }}
          id={`battle-tab-${uid}-all`}
          type="button"
          role="tab"
          aria-selected={phaseSel === 'all'}
          aria-controls={panelId}
          tabIndex={phaseSel === 'all' ? 0 : -1}
          onKeyDown={(e) => handlePhaseKeyDown(e, 0)}
          onClick={() => setPhaseSel('all')}
          data-testid={`battle-phase-${battle.id}-all`}
          className={`touch-target-44 min-h-[44px] md:min-h-[34px] rounded-[4px] border px-2 py-1 text-center text-xs font-medium transition-colors ${
            phaseSel === 'all'
              ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
              : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
          }`}
        >
          Toàn cảnh
        </button>

        {battle.phases.map((phase, idx) => {
          const step = phase.step as 1 | 2 | 3;
          const active = phaseSel === step;
          const btnLabel = phase.shortLabel ?? phase.title.split('—')[0].trim();
          return (
            <button
              key={phase.step}
              ref={(el) => {
                tabRefs.current[String(step)] = el;
              }}
              id={`battle-tab-${uid}-${step}`}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls={panelId}
              tabIndex={active ? 0 : -1}
              onKeyDown={(e) => handlePhaseKeyDown(e, idx + 1)}
              onClick={() => setPhaseSel(step)}
              data-testid={`battle-phase-${battle.id}-${phase.step}`}
              className={`touch-target-44 min-h-[44px] md:min-h-[34px] rounded-[4px] border px-2 py-1 text-left text-xs font-medium leading-snug transition-colors ${
                active
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              <span className="tabular-nums font-semibold">Pha {phase.step}:</span>{' '}
              {btnLabel}
            </button>
          );
        })}
      </div>

      <div id={panelId} role="tabpanel" aria-labelledby={activeTabId} className="flex flex-col gap-1.5">
        <div className="flex justify-center overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
          <svg
            viewBox="0 0 680 410"
            className="h-auto w-full min-w-[330px] md:max-h-[clamp(195px,calc(100dvh-475px),330px)]"
            role="img"
            aria-label={`Lược đồ quân sự ${battle.name} theo phong cách bản đồ giáo khoa Hình 2`}
          >
            <defs>
              <marker
                id={`enemy-arrow-${uid}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--tactic-enemy)" />
              </marker>

              <marker
                id={`viet-arrow-${uid}`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--accent-cinnabar)" />
              </marker>

              {/* Vân giấy cổ cực nhẹ (<= 0.05) tăng chiều sâu bản đồ giáo khoa (AUD-055) */}
              <pattern
                id={`paper-grain-${uid}`}
                width="16"
                height="16"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 0 8 H 16 M 8 0 V 16"
                  stroke="var(--ink-primary)"
                  strokeWidth="0.5"
                  strokeOpacity="0.045"
                />
                <circle cx="4" cy="4" r="0.6" fill="var(--ink-primary)" fillOpacity="0.04" />
                <circle cx="12" cy="12" r="0.6" fill="var(--ink-primary)" fillOpacity="0.04" />
              </pattern>
            </defs>

            {/* 1. Nền biển / thủy hệ cơ bản */}
            <rect x="0" y="0" width="680" height="410" fill="var(--map-water)" />

            {/* 2. Bản đồ địa hình & diễn biến riêng cho từng đại chiến */}
            {(battleId === 'bach-dang-938' || battleId === 'bach-dang-1288') && (
              <>
                <path
                  d="M 0 0 L 680 0 L 680 78 Q 618 76 588 88 L 560 72 Q 528 70 492 92 L 420 96 L 348 118 L 284 74 L 222 86 L 0 90 Z"
                  fill="var(--bg-surface)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1"
                />
                <path
                  d="M 0 88 L 222 86 L 284 74 L 348 118 L 420 96 L 492 92 L 502 108 L 448 136 L 422 152 L 380 176 L 346 208 L 304 226 L 274 260 L 246 286 L 236 332 L 222 396 L 218 410 L 0 410 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 284 248 Q 300 240 312 250 Q 304 264 288 260 Z"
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
                <path
                  d="M 178 96 Q 225 76 284 74 Q 320 95 348 118 Q 392 104 420 96 Q 465 92 496 106"
                  fill="none"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="1.5"
                  strokeDasharray="6 3 2 3"
                />

                <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                  <path d="M 38 112 Q 90 185 138 228 Q 176 276 218 338" strokeWidth="2.4" />
                  <path d="M 108 205 Q 112 275 142 355" strokeWidth="1.5" />
                  <path d="M 118 206 Q 156 202 184 206" strokeWidth="1.5" />
                  <path d="M 135 120 Q 168 164 192 204" strokeWidth="1.5" />
                  <path d="M 225 96 Q 214 148 196 196" strokeWidth="1.6" />
                  <path d="M 274 142 Q 242 172 200 198" strokeWidth="1.4" />
                  <path d="M 184 206 Q 216 232 240 264" strokeWidth="1.8" />
                  <path d="M 200 198 Q 245 204 268 232 L 284 268" strokeWidth="2.8" />
                </g>

                <g fill="var(--ink-secondary)" fontSize="10.5" fontStyle="italic" style={RIVER_LABEL_STYLE}>
                  <text x="148" y="302" transform="rotate(52 148 302)">Nhị Hà (Sông Hồng)</text>
                  <text x="142" y="196">S. Đuống</text>
                  <text x="150" y="248" transform="rotate(34 150 248)">S. Thái Bình</text>
                  <text x="234" y="160" transform="rotate(-30 234 160)">S. Lục Nam</text>
                  <text x="228" y="268" transform="rotate(48 228 268)">S. Bạch Đằng</text>
                </g>

                <g fill="var(--ink-primary)" fontSize="11" fontWeight="600" style={LAND_HALO_STYLE}>
                  <text x="556" y="64">KHÂM CHÂU</text>
                  <circle cx="568" cy="75" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="182" y="66">LẠNG SƠN</text>
                  <circle cx="230" cy="78" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="122" y="176">VẠN KIẾP</text>
                  <circle cx="192" cy="196" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />
                  <text x="316" y="270" fontSize="10" fontWeight="600" style={WATER_HALO_STYLE}>Đảo Cát Bà</text>
                  <text x="420" y="184" fontSize="10" fontWeight="600" style={WATER_HALO_STYLE}>
                    Đảo Cái Bầu
                    <tspan x="420" dy="12">Vân Đồn</tspan>
                  </text>
                </g>

                <g>
                  <path d="M 92 204 L 96 194 L 116 194 L 120 204 Z" fill="var(--accent-cinnabar)" />
                  <text x="50" y="220" fontSize="11" fontWeight="700" fill="var(--ink-primary)" style={LAND_HALO_STYLE}>
                    {battleId === 'bach-dang-1288' ? 'THĂNG LONG' : 'CỔ LOA'}
                  </text>
                </g>

                <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                  <path d="M 556 96 Q 492 128 432 150" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 412 172 Q 368 206 322 228" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  {battleId === 'bach-dang-1288' && (
                    <>
                      <path d="M 278 60 Q 246 86 218 118" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.2" markerEnd={`url(#enemy-arrow-${uid})`} />
                      <path d="M 378 134 Q 396 150 406 160" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3" markerEnd={`url(#viet-arrow-${uid})`} />
                      <polygon points="410,152 413,160 421,160 415,165 417,173 410,168 403,173 405,165 399,160 407,160" fill="var(--accent-cinnabar)" />
                    </>
                  )}
                </g>

                <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                  <path d="M 314 234 Q 296 238 282 232" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.6" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 284 218 Q 258 210 232 200" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                </g>

                {/* Giãn cụm cọc ngầm – sao chiến thắng – mũi tên cửa Bạch Đằng (AUD-032) */}
                <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                  <g fill="var(--ink-primary)">
                    <polygon points="246,232 250,219 254,232" />
                    <polygon points="256,238 260,225 264,238" />
                    <polygon points="266,234 270,221 274,234" />
                    <polygon points="274,244 278,231 282,244" />
                    <polygon points="260,248 264,235 268,248" />
                  </g>
                  <path d="M 206 196 Q 226 198 240 204" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.4" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 268 168 L 262 194" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 222 254 L 246 236" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 288 228 Q 332 224 374 202" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  {/* Sao chiến thắng đặt tách nhẹ phía trên hàng cọc để nhìn rõ cả 5 cọc */}
                  <polygon points="256,194 260,203 269,203 262,209 264,218 256,212 248,218 250,209 243,203 252,203" fill="var(--accent-cinnabar)" />
                </g>
              </>
            )}

            {battleId === 'nhu-nguyet-1077' && (
              <>
                <path
                  d="M 0 0 L 680 0 L 680 88 Q 590 78 518 96 L 444 76 L 352 62 L 278 68 L 194 56 L 98 66 L 0 72 Z"
                  fill="var(--bg-surface)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1"
                />
                <path
                  d="M 0 72 L 98 66 L 194 56 L 278 68 L 352 62 L 444 76 L 518 96 L 502 128 L 484 188 L 468 244 L 418 276 L 272 282 L 266 410 L 0 410 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.5"
                />
                <g fill="var(--map-land-stroke)" fillOpacity="0.45" stroke="var(--ink-secondary)" strokeWidth="0.8">
                  <polygon points="82,134 98,108 114,134" />
                  <polygon points="104,142 120,116 136,142" />
                  <polygon points="252,72 266,52 280,72" />
                  <polygon points="296,76 310,56 324,76" />
                </g>
                <path
                  d="M 28 70 Q 140 54 278 68 Q 372 60 492 92"
                  fill="none"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="1.6"
                  strokeDasharray="6 3 2 3"
                />

                <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                  <path d="M 48 104 Q 110 156 178 170 Q 254 182 332 174 Q 376 180 402 208" strokeWidth="3.2" />
                  <path d="M 326 68 Q 348 132 398 206" strokeWidth="1.8" />
                  <path d="M 142 232 Q 248 218 398 208" strokeWidth="1.7" />
                  <path d="M 28 134 Q 88 196 138 240 Q 178 302 214 388" strokeWidth="2.6" />
                  <path d="M 402 208 Q 446 218 482 246" strokeWidth="2.4" />
                </g>

                <path
                  d="M 164 186 Q 248 194 334 188"
                  fill="none"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="2.8"
                />
                <g fill="var(--ink-primary)">
                  <polygon points="178,186 181,176 184,186" />
                  <polygon points="200,188 203,178 206,188" />
                  <polygon points="222,190 225,180 228,190" />
                  <polygon points="246,191 249,181 252,191" />
                  <polygon points="270,190 273,180 276,190" />
                  <polygon points="294,189 297,179 300,189" />
                  <polygon points="318,187 321,177 324,187" />
                </g>

                <g fill="var(--ink-secondary)" fontSize="10.5" fontStyle="italic" style={RIVER_LABEL_STYLE}>
                  <text x="166" y="156">S. Như Nguyệt (Sông Cầu)</text>
                  <text x="150" y="330" transform="rotate(52 150 330)">Nhị Hà (Sông Hồng)</text>
                  <text x="234" y="236">S. Đuống</text>
                  <text x="350" y="138" transform="rotate(62 350 138)">S. Thương</text>
                </g>

                <g fill="var(--ink-primary)" fontSize="11" fontWeight="600" style={LAND_HALO_STYLE}>
                  <text x="236" y="48">ẢI QUYẾT LÝ</text>
                  <circle cx="278" cy="68" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="424" y="54">VĨNH AN (KHÂM – LIÊM)</text>
                  <circle cx="486" cy="76" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="410" y="206">VẠN KIẾP</text>
                  <circle cx="398" cy="208" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />
                  <text x="148" y="212" fontSize="10" fontWeight="600" fill="var(--accent-cinnabar)">
                    Phòng tuyến nam ngạn (cọc tre &amp; lũy đất)
                  </text>
                </g>

                <g>
                  <path d="M 102 238 L 106 228 L 126 228 L 130 238 Z" fill="var(--accent-cinnabar)" />
                  <text x="64" y="256" fontSize="11" fontWeight="700" fill="var(--ink-primary)" style={LAND_HALO_STYLE}>
                    THĂNG LONG
                  </text>
                </g>

                <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                  <path d="M 274 74 Q 254 114 238 152" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 326 76 Q 298 118 286 154" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.2" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <text x="128" y="114" fontSize="10.5" fontWeight="600" fill="var(--tactic-enemy)" style={LAND_HALO_STYLE}>
                    Quân Tống (Quách Quỳ)
                  </text>
                  <path d="M 432 204 Q 464 148 480 86" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                </g>

                <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                  <path d="M 220 162 L 222 180" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 282 166 L 282 184" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 134 226 Q 178 206 218 196" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="5 3" markerEnd={`url(#viet-arrow-${uid})`} />
                  <text x="52" y="286" fontSize="10" fontStyle="italic" fontWeight="600" fill="var(--accent-cinnabar)" style={LAND_HALO_STYLE}>
                    Khúc thơ &ldquo;Nam Quốc Sơn Hà&rdquo;
                  </text>
                </g>

                <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                  <path d="M 390 206 Q 348 186 312 178" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 232 190 Q 234 156 242 132" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 262 188 Q 266 154 268 130" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 248 120 Q 264 94 276 74" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <polygon points="252,130 256,139 265,139 258,145 260,154 252,148 244,154 246,145 239,139 248,139" fill="var(--accent-cinnabar)" />
                </g>
              </>
            )}

            {battleId === 'chi-lang-1427' && (
              <>
                <path
                  d="M 0 0 L 680 0 L 680 78 Q 490 54 342 62 Q 210 50 0 70 Z"
                  fill="var(--bg-surface)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1"
                />
                <path
                  d="M 0 70 Q 210 50 342 62 Q 490 54 532 108 L 494 186 L 442 260 L 270 282 L 266 410 L 0 410 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 20 68 Q 212 52 344 62 Q 422 60 502 82"
                  fill="none"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="1.6"
                  strokeDasharray="6 3 2 3"
                />
                <g fill="var(--map-land-stroke)" fillOpacity="0.52" stroke="var(--ink-secondary)" strokeWidth="1">
                  <path d="M 152 94 Q 198 84 228 114 Q 216 146 164 144 Z" />
                  <path d="M 274 96 Q 326 92 344 126 Q 312 152 272 142 Z" />
                  <polygon points="260,144 274,122 288,144" />
                </g>

                <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                  <path d="M 326 62 Q 288 86 250 120 Q 222 162 196 208 Q 168 246 178 292" strokeWidth="2.6" />
                  <path d="M 92 148 Q 134 212 178 292" strokeWidth="1.8" />
                  <path d="M 28 190 Q 74 262 104 338 Q 120 374 140 406" strokeWidth="2.8" />
                </g>

                <g fill="var(--ink-secondary)" fontSize="10.5" fontStyle="italic" style={RIVER_LABEL_STYLE}>
                  <text x="196" y="168" transform="rotate(-56 196 168)">Sông Thương</text>
                  <text x="52" y="294" transform="rotate(56 52 294)">Nhị Hà (Sông Hồng)</text>
                </g>

                <g fill="var(--ink-primary)" fontSize="10.8" fontWeight="600" style={LAND_HALO_STYLE}>
                  <text x="342" y="54">ẢI PHA LŨY</text>
                  <circle cx="328" cy="62" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                  <text x="274" y="88">ẢI CHI LĂNG</text>
                  <circle cx="252" cy="102" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                  <text x="298" y="138">NÚI MÃ YÊN</text>
                  <circle cx="264" cy="134" r="3" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.4" />

                  <text x="234" y="176">CẦN TRẠM</text>
                  <circle cx="216" cy="174" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                  <text x="216" y="214">PHỐ CÁT</text>
                  <circle cx="196" cy="210" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                  <path d="M 156 250 L 160 240 L 176 240 L 180 250 Z" fill="var(--accent-cinnabar)" />
                  <text x="22" y="249">THÀNH XƯƠNG GIANG</text>

                  <path d="M 88 332 L 92 322 L 112 322 L 116 332 Z" fill="var(--tactic-enemy)" />
                  <text x="24" y="352" fontWeight="700">THÀNH ĐÔNG QUAN</text>
                </g>

                <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                  <path d="M 326 66 Q 288 82 256 102" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 122 68 L 128 108" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <text x="40" y="102" fontSize="9.8" fontWeight="600" fill="var(--tactic-enemy)" style={LAND_HALO_STYLE}>
                    Mộc Thạnh (bị chặn)
                  </text>
                  <path d="M 262 96 Q 248 118 246 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                </g>

                <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                  <path d="M 196 122 L 238 130" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 294 124 L 260 132" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <polygon points="248,120 252,128 260,128 254,134 256,142 248,137 240,142 242,134 236,128 244,128" fill="var(--accent-cinnabar)" />
                </g>

                <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                  <path d="M 240 144 Q 214 188 182 238" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 134 294 Q 118 308 110 318" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${uid})`} />
                  <polygon points="172,232 175,239 183,239 177,244 179,252 172,247 165,252 167,244 161,239 169,239" fill="var(--accent-cinnabar)" />
                  <path d="M 268 102 Q 302 80 332 62" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${uid})`} />
                </g>
              </>
            )}

            {battleId === 'rach-gam-1785' && (
              <>
                <path
                  d="M 0 0 L 680 0 L 680 112 L 542 126 Q 438 134 352 124 Q 294 118 286 122 L 284 74 L 278 122 Q 212 126 144 126 L 138 72 L 134 126 Q 66 124 0 114 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.4"
                />
                <path
                  d="M 0 212 Q 116 204 226 214 Q 332 224 424 218 L 494 224 L 494 410 L 0 410 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.4"
                />
                <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                  <path d="M 136 46 Q 138 88 138 128" strokeWidth="3" />
                  <path d="M 284 44 Q 282 88 280 124" strokeWidth="3" />
                </g>
                <path
                  d="M 184 170 Q 232 154 296 158 Q 340 164 344 174 Q 312 188 242 186 Q 194 182 184 170 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.4"
                />

                <g fill="var(--ink-secondary)" fontSize="10.5" fontStyle="italic" style={WATER_HALO_STYLE}>
                  <text x="42" y="176" style={{ fontFamily: 'var(--font-serif), Newsreader, Georgia, serif' }}>
                    Sông Tiền Giang
                  </text>
                  <text x="200" y="175" fontStyle="normal" fontWeight="600" fill="var(--ink-primary)" style={LAND_HALO_STYLE}>
                    CÙ LAO THỚI SƠN
                  </text>
                </g>

                <g fill="var(--ink-primary)" fontSize="11" fontWeight="600" style={LAND_HALO_STYLE}>
                  <text x="16" y="94">TRÀ TÂN / SA ĐÉC</text>
                  <circle cx="32" cy="112" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                  <text x="58" y="66">RẠCH GẦM</text>
                  <circle cx="136" cy="120" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                  <text x="294" y="66">XOÀI MÚT</text>
                  <circle cx="282" cy="118" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                  <path d="M 378 118 L 382 108 L 398 108 L 402 118 Z" fill="var(--accent-cinnabar)" />
                  <text x="408" y="116" fontWeight="700">MỸ THO</text>
                </g>

                <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                  <path d="M 22 146 Q 88 144 150 142" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4.2" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 26 108 Q 78 110 124 114" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 164 144 Q 214 144 264 142" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                </g>

                <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                  <path d="M 138 66 Q 140 104 148 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 282 64 Q 280 102 272 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${uid})`} />
                  <line x1="148" y1="126" x2="148" y2="206" stroke="var(--accent-cinnabar)" strokeWidth="1.6" strokeDasharray="4 3" />
                  <line x1="272" y1="124" x2="272" y2="212" stroke="var(--accent-cinnabar)" strokeWidth="1.6" strokeDasharray="4 3" />

                  <g fill="var(--accent-cinnabar)">
                    <circle cx="204" cy="122" r="4" />
                    <circle cx="226" cy="122" r="4" />
                    <circle cx="210" cy="162" r="4" />
                    <circle cx="242" cy="162" r="4" />
                    <circle cx="202" cy="210" r="4" />
                    <circle cx="230" cy="212" r="4" />
                  </g>
                </g>

                <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                  <path d="M 158 144 L 194 144" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 264 144 L 228 144" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 212 162 L 212 150" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${uid})`} />
                  <polygon points="212,134 216,142 224,142 218,147 220,155 212,150 204,155 206,147 200,142 208,142" fill="var(--accent-cinnabar)" />
                  <path d="M 172 134 Q 108 98 46 66" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${uid})`} />
                </g>
              </>
            )}

            {battleId === 'ngoc-hoi-dong-da-1789' && (
              <>
                <path
                  d="M 0 0 L 548 0 L 548 112 L 496 156 L 434 218 L 368 278 L 270 282 L 266 410 L 0 410 Z"
                  fill="var(--map-land)"
                  stroke="var(--map-land-stroke)"
                  strokeWidth="1.5"
                />
                <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                  <path d="M 142 20 Q 204 66 238 108 Q 266 154 282 220" strokeWidth="2.8" />
                  <path d="M 118 118 Q 146 218 182 316" strokeWidth="1.8" />
                  <path d="M 288 64 Q 332 102 368 142" strokeWidth="1.8" />
                </g>
                <ellipse cx="246" cy="172" rx="14" ry="8" fill="var(--map-water)" stroke="var(--tactic-river)" strokeWidth="1" />

                {/* Tách nhãn Nhị Hà & Đầm Mực chống chồng chéo (AUD-032) */}
                <g fill="var(--ink-secondary)" fontSize="10.5" fontStyle="italic" style={RIVER_LABEL_STYLE}>
                  <text x="256" y="108" transform="rotate(54 256 108)">Nhị Hà (Sông Hồng)</text>
                  <text x="234" y="194">Đầm Mực</text>
                </g>

                <g fill="var(--ink-primary)" fontSize="10.8" fontWeight="600" style={LAND_HALO_STYLE}>
                  <path d="M 200 88 L 204 78 L 222 78 L 226 88 Z" fill="var(--accent-cinnabar)" />
                  <text x="232" y="84" fontWeight="700">THĂNG LONG</text>

                  <rect x="148" y="110" width="14" height="10" rx="2" fill="var(--tactic-enemy)" fillOpacity="0.24" stroke="var(--tactic-enemy)" strokeWidth="1.4" />
                  <text x="34" y="118">GÒ ĐỐNG ĐA</text>

                  <rect x="206" y="162" width="14" height="10" rx="2" fill="var(--tactic-enemy)" fillOpacity="0.24" stroke="var(--tactic-enemy)" strokeWidth="1.4" />
                  <text x="112" y="170">ĐỒN NGỌC HỒI</text>

                  <circle cx="210" cy="214" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="154" y="218">HÀ HỒI</text>

                  <circle cx="188" cy="286" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                  <text x="114" y="294">GIÁN KHẨU</text>

                  {/* Đặt chữ PHÒNG TUYẾN TAM ĐIỆP gọn dưới nét đứt để không đè nhau */}
                  <line x1="142" y1="360" x2="198" y2="360" stroke="var(--accent-cinnabar)" strokeWidth="2.2" strokeDasharray="5 2 2 2" />
                  <text x="86" y="378">PHÒNG TUYẾN TAM ĐIỆP</text>

                  <text x="358" y="132">HẢI DƯƠNG</text>
                  <text x="346" y="72">PHƯỢNG NHÃN</text>
                </g>

                <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                  <path d="M 254 44 Q 230 64 216 78" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 206 94 L 164 110" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${uid})`} />
                  <path d="M 212 94 L 213 158" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" markerEnd={`url(#enemy-arrow-${uid})`} />
                </g>

                {/* Nới cung vu hồi phía Tây sang trái để không cắt chữ ĐỒN NGỌC HỒI & GIÁN KHẨU */}
                <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                  <path d="M 172 354 Q 186 318 190 292" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 192 280 Q 204 248 208 220" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 158 354 Q 76 250 132 136" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 212 212 Q 236 198 242 182" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 294 226 Q 338 182 348 136" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${uid})`} />
                </g>

                <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                  <path d="M 210 208 L 214 174" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="4" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 140 134 L 152 122" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${uid})`} />
                  <path d="M 164 110 L 204 88" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.4" markerEnd={`url(#viet-arrow-${uid})`} />
                  <polygon points="214,154 217,161 224,161 218,166 220,173 214,168 208,173 210,166 204,161 211,161" fill="var(--accent-cinnabar)" />
                  <polygon points="155,104 158,111 165,111 159,116 161,123 155,118 149,123 151,116 145,111 152,111" fill="var(--accent-cinnabar)" />
                  <path d="M 222 80 Q 256 54 288 32" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${uid})`} />
                </g>
              </>
            )}

            {/* Lớp vân giấy nhẹ <= 0.05 */}
            <rect
              x="0"
              y="0"
              width="680"
              height="410"
              fill={`url(#paper-grain-${uid})`}
              pointerEvents="none"
            />

            {/* 3. KHUNG BẢN ĐỒ NHỎ VIỆT NAM PHÓNG LỚN >= 1.45x CÓ HOÀNG SA & TRƯỜNG SA */}
            <VietnamLocatorInset box={legendCfg.insetBox} />
          </svg>
        </div>

        {/* 4. BẢNG CHÚ GIẢI HTML 2 CỘT 12px SẮC NÉT (AUD-002 — GIỮ data-testid="battle-legend" & "CHÚ GIẢI") */}
        <div
          data-testid="battle-legend"
          className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2"
        >
          <div className="mb-1 flex items-center justify-between border-b border-[var(--border-subtle)] pb-1">
            <span className="text-xs font-bold tracking-wide text-[var(--ink-primary)]">
              CHÚ GIẢI
            </span>
            <span className="text-xs italic text-[var(--ink-secondary)]">
              {legendCfg.footerNote}
            </span>
          </div>
          <div className="grid grid-cols-1 gap-x-4 gap-y-1 text-xs text-[var(--ink-primary)] sm:grid-cols-2">
            <ul className="space-y-0.5">
              {legendCfg.left.map((item) => (
                <li key={item.label} className="flex items-center gap-1.5 leading-snug">
                  {renderHtmlLegendLineIcon(item.kind)}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-0.5">
              {legendCfg.right.map((item) => (
                <li key={item.label} className="flex items-center gap-1.5 leading-snug">
                  {renderHtmlLegendSymbolIcon(item.kind)}
                  <span>{item.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Diễn giải pha gọn gàng vừa khung Laptop 1280x720 */}
        <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cinnabar)]">
            <Waves className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            <span>{statusLabel}</span>
          </div>
          <h4 className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
            {phaseSel === 'all' ? `${battle.name} — Thế trận tổng thể` : activePhase.title}
          </h4>
          <p className="mt-0.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
            {activePhase.summary}
          </p>
          <div className="mt-1 border-t border-[var(--border-subtle)] pt-1 text-xs font-semibold text-[var(--accent-bronze)]">
            Mấu chốt chiến thuật: {activePhase.tacticalNote}
          </div>
        </div>
      </div>
    </div>
  );
}
