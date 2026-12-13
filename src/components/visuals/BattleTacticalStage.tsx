'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import { Swords, Waves } from 'lucide-react';
import { BATTLE_TACTICS } from '@/data/works/viet-nam-su-luoc/entities';
import type { BattleId } from '@/data/works/viet-nam-su-luoc/types';

interface BattleTacticalStageProps {
  battleId: BattleId;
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
      { kind: 'enemy-retreat', label: 'Quân Tống tan vỡ rút về biên ải' },
    ],
    right: [
      { kind: 'rampart', label: 'Lũy đất & cọc tre phòng tuyến nam ngạn' },
      { kind: 'star', label: 'Trận quyết chiến phá trại Quách Quỳ' },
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
      { kind: 'enemy-thick', label: 'Thủy quân Xiêm tiến xuôi sông Tiền' },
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

function renderLegendLine(item: LegendLineItem, battleId: BattleId, y: number): ReactNode {
  switch (item.kind) {
    case 'enemy-thick':
      return (
        <g key={item.label}>
          <line x1="14" y1={y} x2="46" y2={y} stroke="var(--tactic-enemy)" strokeWidth="3.5" markerEnd={`url(#enemy-arrow-${battleId})`} />
          <text x="56" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'enemy-thin':
      return (
        <g key={item.label}>
          <line x1="14" y1={y} x2="46" y2={y} stroke="var(--tactic-enemy)" strokeWidth="2.2" markerEnd={`url(#enemy-arrow-${battleId})`} />
          <text x="56" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'viet-dash':
      return (
        <g key={item.label}>
          <line x1="14" y1={y} x2="46" y2={y} stroke="var(--accent-cinnabar)" strokeWidth="2.5" strokeDasharray="5 3" markerEnd={`url(#viet-arrow-${battleId})`} />
          <text x="56" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'viet-thick':
      return (
        <g key={item.label}>
          <line x1="14" y1={y} x2="46" y2={y} stroke="var(--accent-cinnabar)" strokeWidth="3.5" markerEnd={`url(#viet-arrow-${battleId})`} />
          <text x="56" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'enemy-retreat':
      return (
        <g key={item.label}>
          <line x1="14" y1={y} x2="46" y2={y} stroke="var(--tactic-enemy)" strokeWidth="2.4" strokeDasharray="5 3" markerEnd={`url(#enemy-arrow-${battleId})`} />
          <text x="56" y={y + 3}>{item.label}</text>
        </g>
      );
  }
}

function renderLegendSymbol(item: LegendSymbolItem, y: number): ReactNode {
  switch (item.kind) {
    case 'stakes':
      return (
        <g key={item.label}>
          <g fill="var(--ink-primary)">
            <polygon points={`10,${y + 6} 13,${y - 6} 16,${y + 6}`} />
            <polygon points={`18,${y + 6} 21,${y - 6} 24,${y + 6}`} />
            <polygon points={`26,${y + 6} 29,${y - 6} 32,${y + 6}`} />
          </g>
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'rampart':
      return (
        <g key={item.label}>
          <line x1="10" y1={y + 3} x2="34" y2={y + 3} stroke="var(--accent-cinnabar)" strokeWidth="2.6" />
          <polygon points={`12,${y + 3} 15,${y - 5} 18,${y + 3}`} fill="var(--ink-primary)" />
          <polygon points={`20,${y + 3} 23,${y - 5} 26,${y + 3}`} fill="var(--ink-primary)" />
          <polygon points={`28,${y + 3} 31,${y - 5} 34,${y + 3}`} fill="var(--ink-primary)" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'mountain':
      return (
        <g key={item.label}>
          <polygon points={`10,${y + 5} 17,${y - 6} 24,${y + 5}`} fill="var(--map-land-stroke)" stroke="var(--ink-secondary)" strokeWidth="1" />
          <polygon points={`20,${y + 5} 27,${y - 4} 34,${y + 5}`} fill="var(--map-land-stroke)" stroke="var(--ink-secondary)" strokeWidth="1" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'artillery':
      return (
        <g key={item.label}>
          <circle cx="16" cy={y} r="4.5" fill="var(--accent-cinnabar)" />
          <circle cx="28" cy={y} r="4.5" fill="var(--accent-cinnabar)" />
          <line x1="16" y1={y} x2="22" y2={y - 6} stroke="var(--ink-primary)" strokeWidth="1.8" />
          <line x1="28" y1={y} x2="34" y2={y - 6} stroke="var(--ink-primary)" strokeWidth="1.8" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'elephant':
      return (
        <g key={item.label}>
          <rect x="12" y={y - 5} width="18" height="10" rx="2" fill="var(--tactic-enemy)" fillOpacity="0.24" stroke="var(--tactic-enemy)" strokeWidth="1.4" />
          <circle cx="21" cy={y} r="2.5" fill="var(--accent-cinnabar)" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'star':
      return (
        <g key={item.label}>
          <polygon
            points={`21,${y - 7} 23,${y - 1} 29,${y - 1} 24,${y + 3} 26,${y + 9} 21,${y + 5} 16,${y + 9} 18,${y + 3} 13,${y - 1} 19,${y - 1}`}
            fill="var(--accent-cinnabar)"
          />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'citadel':
      return (
        <g key={item.label}>
          <path d={`M 11 ${y + 6} L 14 ${y - 3} L 28 ${y - 3} L 31 ${y + 6} Z`} fill="var(--accent-cinnabar)" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
    case 'border':
      return (
        <g key={item.label}>
          <line x1="10" y1={y} x2="33" y2={y} stroke="var(--accent-cinnabar)" strokeWidth="1.5" strokeDasharray="5 2 2 2" />
          <text x="40" y={y + 3}>{item.label}</text>
        </g>
      );
  }
}

function VietnamLocatorInset({ box }: { box: { x: number; y: number; width: number; height: number } }) {
  return (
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
      {/* Khung đỏ khoanh vùng chiến sự */}
      <rect
        x={box.x}
        y={box.y}
        width={box.width}
        height={box.height}
        fill="none"
        stroke="var(--accent-cinnabar)"
        strokeWidth="1.3"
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
  );
}

function getStatusLabel(battleId: BattleId, phaseSel: PhaseSelection, tideState: 'high' | 'falling' | 'low'): string {
  if (battleId === 'nhu-nguyet-1077') {
    if (phaseSel === 'all') return 'Toàn cảnh phòng tuyến sông Như Nguyệt (Sông Cầu)';
    if (phaseSel === 1) return 'Thiết lập phòng tuyến nam ngạn & chặn quân Tống';
    if (phaseSel === 2) return 'Phá cầu phao quân Tống — Hào khí "Nam Quốc Sơn Hà"';
    return 'Vượt sông tập kích ban đêm — Phá tan trại Quách Quỳ';
  }
  if (battleId === 'chi-lang-1427') {
    if (phaseSel === 'all') return 'Toàn cảnh chiến dịch Chi Lăng – Xương Giang (1427)';
    if (phaseSel === 1) return 'Nhử Liễu Thăng qua Pha Lũy vào thung lũng Chi Lăng';
    if (phaseSel === 2) return 'Phục binh hai sườn núi — Chém Liễu Thăng tại núi Mã Yên';
    return 'Truy kích Cần Trạm – Phố Cát, hạ Xương Giang & Đông Quan';
  }
  if (battleId === 'rach-gam-1785') {
    if (phaseSel === 'all') return 'Toàn cảnh thế trận thủy – bộ phối hợp trên sông Tiền';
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

export function BattleTacticalStage({ battleId }: BattleTacticalStageProps) {
  const [phaseSel, setPhaseSel] = useState<PhaseSelection>('all');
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

  return (
    <div className="flex flex-col gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="flex items-center gap-2">
          <Swords className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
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
          className={`min-h-[44px] md:min-h-[34px] rounded-[4px] border px-2 py-1 text-center text-xs font-medium transition-colors ${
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
              className={`min-h-[44px] md:min-h-[34px] rounded-[4px] border px-2 py-1 text-left text-xs font-medium transition-colors ${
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

      <div className="flex justify-center overflow-x-auto rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
        <svg
          viewBox="0 0 680 460"
          className="h-auto w-full min-w-[330px] md:max-h-[clamp(210px,calc(100dvh-460px),395px)]"
          role="img"
          aria-label={`Lược đồ quân sự ${battle.name} theo phong cách bản đồ giáo khoa Hình 2`}
        >
          <defs>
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

          {/* 1. Nền biển / thủy hệ cơ bản */}
          <rect x="0" y="0" width="680" height="460" fill="var(--map-water)" />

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
                d="M 0 88 L 222 86 L 284 74 L 348 118 L 420 96 L 492 92 L 502 108 L 448 136 L 422 152 L 380 176 L 346 208 L 304 226 L 274 260 L 246 286 L 236 332 L 222 396 L 210 460 L 0 460 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.5"
              />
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
                <path d="M 200 198 Q 245 204 268 232 L 278 262" strokeWidth="2.6" />
              </g>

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

              <g>
                <path d="M 92 204 L 96 194 L 116 194 L 120 204 Z" fill="var(--accent-cinnabar)" />
                <text x="58" y="218" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  {battleId === 'bach-dang-1288' ? 'THĂNG LONG' : 'CỔ LOA'}
                </text>
              </g>

              <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                <path d="M 556 96 Q 492 128 432 150" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 412 172 Q 368 206 318 228" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                {battleId === 'bach-dang-1288' && (
                  <>
                    <path d="M 278 60 Q 246 86 218 118" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                    <path d="M 378 134 Q 396 150 406 160" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3" markerEnd={`url(#viet-arrow-${battle.id})`} />
                    <polygon points="410,152 413,160 421,160 415,165 417,173 410,168 403,173 405,165 399,160 407,160" fill="var(--accent-cinnabar)" />
                  </>
                )}
              </g>

              <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                <path d="M 308 232 Q 286 238 262 224" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.8" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 288 226 Q 260 220 232 204" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
              </g>

              <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                <g fill="var(--ink-primary)">
                  <polygon points="248,214 252,202 256,214" />
                  <polygon points="256,218 260,206 264,218" />
                  <polygon points="244,224 248,212 252,224" />
                  <polygon points="254,228 258,216 262,228" />
                  <polygon points="262,222 266,210 270,222" />
                </g>
                <path d="M 218 196 Q 238 202 248 210" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 262 174 L 258 202" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.4" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 224 252 L 246 230" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.4" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 272 226 Q 318 228 364 204" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <polygon points="255,204 259,213 268,213 261,219 263,228 255,222 247,228 249,219 242,213 251,213" fill="var(--accent-cinnabar)" />
              </g>
            </>
          )}

          {battleId === 'nhu-nguyet-1077' && (
            <>
              {/* Lãnh thổ phương Bắc (Nhà Tống) & Đại Việt */}
              <path
                d="M 0 0 L 680 0 L 680 88 Q 590 78 518 96 L 444 76 L 352 62 L 278 68 L 194 56 L 98 66 L 0 72 Z"
                fill="var(--bg-surface)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1"
              />
              <path
                d="M 0 72 L 98 66 L 194 56 L 278 68 L 352 62 L 444 76 L 518 96 L 502 128 L 484 188 L 468 244 L 418 276 L 272 282 L 266 460 L 0 460 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.5"
              />
              {/* Dãy núi Tam Đảo & biên ải Quyết Lý */}
              <g fill="var(--map-land-stroke)" fillOpacity="0.45" stroke="var(--ink-secondary)" strokeWidth="0.8">
                <polygon points="82,134 98,108 114,134" />
                <polygon points="104,142 120,116 136,142" />
                <polygon points="252,72 266,52 280,72" />
                <polygon points="296,76 310,56 324,76" />
              </g>
              {/* Biên giới Đại Việt – Tống */}
              <path
                d="M 28 70 Q 140 54 278 68 Q 372 60 492 92"
                fill="none"
                stroke="var(--accent-cinnabar)"
                strokeWidth="1.6"
                strokeDasharray="6 3 2 3"
              />

              {/* Hệ thống sông: Như Nguyệt (Sông Cầu), Thương, Đuống, Nhị Hà, Bạch Đằng */}
              <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                <path d="M 48 104 Q 110 156 178 170 Q 254 182 332 174 Q 376 180 402 208" strokeWidth="3.2" />
                <path d="M 326 68 Q 348 132 398 206" strokeWidth="1.8" />
                <path d="M 142 232 Q 248 218 398 208" strokeWidth="1.7" />
                <path d="M 28 134 Q 88 196 138 240 Q 178 302 214 388" strokeWidth="2.6" />
                <path d="M 402 208 Q 446 218 482 246" strokeWidth="2.4" />
              </g>

              {/* Phòng tuyến lũy đất & cọc tre nam ngạn sông Như Nguyệt */}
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

              {/* Nhãn sông & địa danh */}
              <g fill="var(--ink-secondary)" fontSize="9.5" fontStyle="italic">
                <text x="178" y="158">S. Như Nguyệt (Sông Cầu)</text>
                <text x="150" y="330" transform="rotate(52 150 330)">Nhị Hà (Sông Hồng)</text>
                <text x="234" y="232">S. Đuống</text>
                <text x="348" y="138" transform="rotate(62 348 138)">S. Thương</text>
              </g>

              <g fill="var(--ink-primary)" fontSize="10" fontWeight="600">
                <text x="242" y="50">ẢI QUYẾT LÝ</text>
                <circle cx="278" cy="68" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                <text x="438" y="54">VĨNH AN (KHÂM – LIÊM)</text>
                <circle cx="486" cy="76" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                <text x="410" y="206">VẠN KIẾP</text>
                <circle cx="398" cy="208" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />
                <text x="152" y="208" fontSize="9" fontWeight="600" fill="var(--accent-cinnabar)">
                  Phòng tuyến nam ngạn (cọc tre &amp; lũy đất)
                </text>
              </g>

              <g>
                <path d="M 102 238 L 106 228 L 126 228 L 130 238 Z" fill="var(--accent-cinnabar)" />
                <text x="72" y="254" fontSize="10" fontWeight="700" fill="var(--ink-primary)">
                  THĂNG LONG
                </text>
              </g>

              {/* Pha 1: Quân Tống tiến từ Quyết Lý & chiến dịch đánh phủ đầu Khâm – Liêm */}
              <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                <path d="M 274 74 Q 254 114 238 152" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 326 76 Q 298 118 286 154" fill="none" stroke="var(--tactic-enemy)" strokeWidth="3.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <text x="148" y="114" fontSize="9.5" fontWeight="600" fill="var(--tactic-enemy)">Quân Tống (Quách Quỳ)</text>
                <path d="M 432 204 Q 464 148 480 86" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
              </g>

              {/* Pha 2: Địch bắc cầu phao vượt sông bất thành & Nam Quốc Sơn Hà */}
              <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                <path d="M 220 162 L 222 180" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 282 166 L 282 184" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 134 226 Q 178 206 218 196" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="5 3" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <text x="64" y="284" fontSize="9" fontStyle="italic" fontWeight="600" fill="var(--accent-cinnabar)">
                  Khúc thơ &ldquo;Nam Quốc Sơn Hà&rdquo;
                </text>
              </g>

              {/* Pha 3: Vu hồi Vạn Kiếp & tập kích ban đêm phá trại Quách Quỳ */}
              <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                <path d="M 390 206 Q 348 186 312 178" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 232 190 Q 234 156 242 132" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 262 188 Q 266 154 268 130" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 248 120 Q 264 94 276 74" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <polygon points="252,130 256,139 265,139 258,145 260,154 252,148 244,154 246,145 239,139 248,139" fill="var(--accent-cinnabar)" />
              </g>
            </>
          )}

          {battleId === 'chi-lang-1427' && (
            <>
              {/* Lãnh thổ Minh phía Bắc & Đại Việt */}
              <path
                d="M 0 0 L 680 0 L 680 78 Q 490 54 342 62 Q 210 50 0 70 Z"
                fill="var(--bg-surface)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1"
              />
              <path
                d="M 0 70 Q 210 50 342 62 Q 490 54 532 108 L 494 186 L 442 260 L 270 282 L 266 460 L 0 460 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.5"
              />
              {/* Biên giới Đại Việt – Minh */}
              <path
                d="M 20 68 Q 212 52 344 62 Q 422 60 502 82"
                fill="none"
                stroke="var(--accent-cinnabar)"
                strokeWidth="1.6"
                strokeDasharray="6 3 2 3"
              />
              {/* Hai dãy núi kẹp hẻm ải Chi Lăng & Núi Mã Yên */}
              <g fill="var(--map-land-stroke)" fillOpacity="0.52" stroke="var(--ink-secondary)" strokeWidth="1">
                <path d="M 152 94 Q 198 84 228 114 Q 216 146 164 144 Z" />
                <path d="M 274 96 Q 326 92 344 126 Q 312 152 272 142 Z" />
                <polygon points="260,144 274,122 288,144" />
              </g>

              {/* Hệ thống sông Thương, Sông Cầu, Nhị Hà */}
              <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                <path d="M 326 62 Q 288 86 250 120 Q 222 162 196 208 Q 168 246 178 292" strokeWidth="2.6" />
                <path d="M 92 148 Q 134 212 178 292" strokeWidth="1.8" />
                <path d="M 28 190 Q 74 262 104 338 Q 124 388 156 446" strokeWidth="2.8" />
              </g>

              <g fill="var(--ink-secondary)" fontSize="9.5" fontStyle="italic">
                <text x="208" y="162" transform="rotate(-56 208 162)">Sông Thương</text>
                <text x="58" y="294" transform="rotate(56 58 294)">Nhị Hà (Sông Hồng)</text>
              </g>

              {/* Địa danh chiến dịch */}
              <g fill="var(--ink-primary)" fontSize="9.8" fontWeight="600">
                <text x="342" y="54">ẢI PHA LŨY</text>
                <circle cx="328" cy="62" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                <text x="266" y="92">ẢI CHI LĂNG</text>
                <circle cx="252" cy="102" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                <text x="294" y="138">NÚI MÃ YÊN</text>
                <circle cx="264" cy="134" r="3" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.4" />

                <text x="234" y="176">CẦN TRẠM</text>
                <circle cx="216" cy="174" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                <text x="216" y="212">PHỐ CÁT</text>
                <circle cx="196" cy="210" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                <path d="M 156 250 L 160 240 L 176 240 L 180 250 Z" fill="var(--accent-cinnabar)" />
                <text x="38" y="249">THÀNH XƯƠNG GIANG</text>

                <path d="M 88 332 L 92 322 L 112 322 L 116 332 Z" fill="var(--tactic-enemy)" />
                <text x="32" y="350" fontWeight="700">THÀNH ĐÔNG QUAN</text>
              </g>

              {/* Pha 1: Liễu Thăng vượt Pha Lũy, Trần Lựu nhử vào Chi Lăng */}
              <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                <path d="M 326 66 Q 288 82 256 102" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 122 68 L 128 108" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <text x="54" y="100" fontSize="8.8" fill="var(--tactic-enemy)">Mộc Thạnh (bị chặn)</text>
                <path d="M 262 96 Q 248 118 246 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
              </g>

              {/* Pha 2: Phục binh hai sườn núi chém Liễu Thăng tại Mã Yên */}
              <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                <path d="M 196 122 L 238 130" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 294 124 L 260 132" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <polygon points="248,120 252,128 260,128 254,134 256,142 248,137 240,142 242,134 236,128 244,128" fill="var(--accent-cinnabar)" />
              </g>

              {/* Pha 3: Truy kích Cần Trạm – Phố Cát – Xương Giang & giải phóng Đông Quan */}
              <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                <path d="M 240 144 Q 214 188 182 238" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 134 294 Q 118 308 110 318" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <polygon points="172,232 175,239 183,239 177,244 179,252 172,247 165,252 167,244 161,239 169,239" fill="var(--accent-cinnabar)" />
                <path d="M 268 102 Q 302 80 332 62" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              </g>
            </>
          )}

          {battleId === 'rach-gam-1785' && (
            <>
              {/* Bờ Bắc (Tiền Giang với rạch Rạch Gầm & Xoài Mút) */}
              <path
                d="M 0 0 L 680 0 L 680 112 L 542 126 Q 438 134 352 124 Q 294 118 286 122 L 284 74 L 278 122 Q 212 126 144 126 L 138 72 L 134 126 Q 66 124 0 114 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.4"
              />
              {/* Bờ Nam (Bến Tre) */}
              <path
                d="M 0 212 Q 116 204 226 214 Q 332 224 424 218 L 542 224 L 542 280 L 272 280 L 272 460 L 0 460 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.4"
              />
              {/* Rạch Gầm & Xoài Mút */}
              <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                <path d="M 136 46 Q 138 88 138 128" strokeWidth="3" />
                <path d="M 284 44 Q 282 88 280 124" strokeWidth="3" />
              </g>
              {/* Cù lao Thới Sơn giữa dòng sông Tiền */}
              <path
                d="M 184 170 Q 232 154 296 158 Q 340 164 344 174 Q 312 188 242 186 Q 194 182 184 170 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.4"
              />

              <g fill="var(--ink-secondary)" fontSize="9.5" fontStyle="italic">
                <text x="52" y="172">Sông Tiền Giang</text>
                <text x="206" y="174" fontStyle="normal" fontWeight="600" fill="var(--ink-primary)">CÙ LAO THỚI SƠN</text>
              </g>

              <g fill="var(--ink-primary)" fontSize="10" fontWeight="600">
                <text x="16" y="96">TRÀ TÂN / SA ĐÉC</text>
                <circle cx="32" cy="112" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />

                <text x="66" y="68">RẠCH GẦM</text>
                <circle cx="136" cy="120" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                <text x="294" y="68">XOÀI MÚT</text>
                <circle cx="282" cy="118" r="3.2" fill="var(--bg-elevated)" stroke="var(--accent-cinnabar)" strokeWidth="1.5" />

                <path d="M 378 118 L 382 108 L 398 108 L 402 118 Z" fill="var(--accent-cinnabar)" />
                <text x="408" y="116" fontWeight="700">MỸ THO</text>
              </g>

              {/* Pha 1: Thủy quân Xiêm xuôi sông Tiền & quân Tây Sơn nhử địch */}
              <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                <path d="M 22 146 Q 88 144 150 142" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4.2" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 26 108 Q 78 110 124 114" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 164 144 Q 214 144 264 142" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
              </g>

              {/* Pha 2: Khóa hai đầu Rạch Gầm – Xoài Mút & pháo binh 2 bờ + Thới Sơn */}
              <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                <path d="M 138 66 Q 140 104 148 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 282 64 Q 280 102 272 138" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.6" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <line x1="148" y1="126" x2="148" y2="206" stroke="var(--accent-cinnabar)" strokeWidth="1.6" strokeDasharray="4 3" />
                <line x1="272" y1="124" x2="272" y2="212" stroke="var(--accent-cinnabar)" strokeWidth="1.6" strokeDasharray="4 3" />

                {/* Trận địa pháo 2 bờ & cù lao Thới Sơn */}
                <g fill="var(--accent-cinnabar)">
                  <circle cx="204" cy="122" r="4" />
                  <circle cx="226" cy="122" r="4" />
                  <circle cx="210" cy="162" r="4" />
                  <circle cx="242" cy="162" r="4" />
                  <circle cx="202" cy="210" r="4" />
                  <circle cx="230" cy="212" r="4" />
                </g>
              </g>

              {/* Pha 3: Đánh ập kẹp giữa, tiêu diệt hạm đội Xiêm */}
              <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                <path d="M 158 144 L 194 144" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 264 144 L 228 144" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 212 162 L 212 150" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <polygon points="212,134 216,142 224,142 218,147 220,155 212,150 204,155 206,147 200,142 208,142" fill="var(--accent-cinnabar)" />
                <path d="M 172 134 Q 108 98 46 66" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              </g>
            </>
          )}

          {battleId === 'ngoc-hoi-dong-da-1789' && (
            <>
              {/* Vùng đất Bắc Bộ từ Tam Điệp tới Thăng Long */}
              <path
                d="M 0 0 L 548 0 L 548 112 L 496 156 L 434 218 L 368 278 L 270 282 L 266 460 L 0 460 Z"
                fill="var(--map-land)"
                stroke="var(--map-land-stroke)"
                strokeWidth="1.5"
              />
              {/* Hệ thống sông Nhị Hà, Sông Đáy/Gián, Thái Bình */}
              <g fill="none" stroke="var(--tactic-river)" strokeLinecap="round">
                <path d="M 142 20 Q 204 66 238 108 Q 266 154 282 220" strokeWidth="2.8" />
                <path d="M 118 118 Q 146 218 182 316" strokeWidth="1.8" />
                <path d="M 288 64 Q 332 102 368 142" strokeWidth="1.8" />
              </g>
              {/* Đầm Mực */}
              <ellipse cx="242" cy="170" rx="14" ry="8" fill="var(--map-water)" stroke="var(--tactic-river)" strokeWidth="1" />

              <g fill="var(--ink-secondary)" fontSize="9.5" fontStyle="italic">
                <text x="256" y="138" transform="rotate(64 256 138)">Nhị Hà (Sông Hồng)</text>
                <text x="258" y="174">Đầm Mực</text>
              </g>

              {/* Đồn lũy & kinh đô */}
              <g fill="var(--ink-primary)" fontSize="9.8" fontWeight="600">
                <path d="M 200 88 L 204 78 L 222 78 L 226 88 Z" fill="var(--accent-cinnabar)" />
                <text x="232" y="84" fontWeight="700">THĂNG LONG</text>

                <rect x="148" y="110" width="14" height="10" rx="2" fill="var(--tactic-enemy)" fillOpacity="0.24" stroke="var(--tactic-enemy)" strokeWidth="1.4" />
                <text x="34" y="118">GÒ ĐỐNG ĐA</text>

                <rect x="206" y="162" width="14" height="10" rx="2" fill="var(--tactic-enemy)" fillOpacity="0.24" stroke="var(--tactic-enemy)" strokeWidth="1.4" />
                <text x="128" y="170">ĐỒN NGỌC HỒI</text>

                <circle cx="210" cy="214" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                <text x="158" y="218">HÀ HỒI</text>

                <circle cx="188" cy="286" r="3" fill="var(--bg-elevated)" stroke="var(--ink-primary)" strokeWidth="1.4" />
                <text x="116" y="290">GIÁN KHẨU</text>

                <line x1="148" y1="362" x2="196" y2="362" stroke="var(--accent-cinnabar)" strokeWidth="2.2" strokeDasharray="5 2 2 2" />
                <text x="38" y="366">PHÒNG TUYẾN TAM ĐIỆP</text>

                <text x="358" y="132">HẢI DƯƠNG</text>
                <text x="346" y="72">PHƯỢNG NHÃN</text>
              </g>

              {/* Pha 1: Quân Thanh chiếm Thăng Long & lập phòng tuyến phía Nam */}
              <g style={{ opacity: op(1), transition: 'opacity 280ms ease' }}>
                <path d="M 254 44 Q 230 64 216 78" fill="none" stroke="var(--tactic-enemy)" strokeWidth="4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 206 94 L 164 110" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
                <path d="M 212 94 L 213 158" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.6" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              </g>

              {/* Pha 2: 5 đạo quân thần tốc vượt Gián Khẩu, hạ Hà Hồi & vu hồi */}
              <g style={{ opacity: op(2), transition: 'opacity 280ms ease' }}>
                <path d="M 172 354 Q 186 318 190 292" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 192 280 Q 204 248 208 220" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 164 352 Q 112 246 138 140" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.2" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 212 212 Q 238 196 240 178" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 294 226 Q 338 182 348 136" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.6" strokeDasharray="6 4" markerEnd={`url(#viet-arrow-${battle.id})`} />
              </g>

              {/* Pha 3: Mùng 5 Tết đại phá Ngọc Hồi – Gò Đống Đa, Tôn Sĩ Nghị tháo chạy */}
              <g style={{ opacity: op(3), transition: 'opacity 280ms ease' }}>
                <path d="M 210 208 L 214 174" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="4" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 142 134 L 154 122" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.8" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <path d="M 164 110 L 204 88" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="3.4" markerEnd={`url(#viet-arrow-${battle.id})`} />
                <polygon points="214,154 217,161 224,161 218,166 220,173 214,168 208,173 210,166 204,161 211,161" fill="var(--accent-cinnabar)" />
                <polygon points="155,104 158,111 165,111 159,116 161,123 155,118 149,123 151,116 145,111 152,111" fill="var(--accent-cinnabar)" />
                <path d="M 222 80 Q 256 54 288 32" fill="none" stroke="var(--tactic-enemy)" strokeWidth="2.8" strokeDasharray="6 4" markerEnd={`url(#enemy-arrow-${battle.id})`} />
              </g>
            </>
          )}

          {/* 3. KHUNG BẢN ĐỒ NHỎ VIỆT NAM (INSET MAP) CÓ HOÀNG SA & TRƯỜNG SA */}
          <VietnamLocatorInset box={legendCfg.insetBox} />

          {/* 4. BẢNG CHÚ GIẢI CHUẨN KIỂU HÌNH 2 (GÓC DƯỚI PHẢI) */}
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

            <g fontSize="8.6" fill="var(--ink-primary)">
              {legendCfg.left.map((item, idx) => renderLegendLine(item, battle.id, 42 + idx * 26))}
            </g>

            <g fontSize="8.6" fill="var(--ink-primary)" transform="translate(212, 0)">
              {legendCfg.right.map((item, idx) => renderLegendSymbol(item, 42 + idx * 26))}
              <text x="10" y="149" fontSize="8.2" fontStyle="italic" fill="var(--ink-secondary)">
                {legendCfg.footerNote}
              </text>
            </g>
          </g>
        </svg>
      </div>

      <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-2.5 sm:p-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-cinnabar)]">
            <Waves className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} />
            <span>{statusLabel}</span>
          </div>
          <span className="text-xs text-[var(--ink-secondary)]">
            <span className="font-medium text-[var(--ink-primary)]">Chỉ huy:</span> {battle.commander}
          </span>
        </div>
        <h4 className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
          {phaseSel === 'all' ? `${battle.name} — Thế trận tổng thể` : activePhase.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          {activePhase.summary}
        </p>
        <div className="mt-1.5 border-t border-[var(--border-subtle)] pt-1.5 text-xs font-medium text-[var(--accent-bronze)]">
          Mấu chốt chiến thuật: {activePhase.tacticalNote}
        </div>
      </div>
    </div>
  );
}
