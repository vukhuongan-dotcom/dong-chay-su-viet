'use client';

import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { MapStageId } from '@/data/works/viet-nam-su-luoc/types';

interface TerritoryStageMeta {
  id: MapStageId;
  label: string;
  years: string;
  nationalTitle: string;
  capital: string;
  description: string;
  markers: { id: string; name: string; x: number; y: number; detail: string }[];
}

const STAGES: Record<MapStageId, TerritoryStageMeta> = {
  'van-lang': {
    id: 'van-lang',
    label: 'Nước Văn Lang',
    years: '2879 – 258 TCN',
    nationalTitle: 'Xích Quỷ → Văn Lang (15 Bộ)',
    capital: 'Phong Châu (Bạch Hạc)',
    description:
      'Cương vực tập trung dọc châu thổ sông Hồng, sông Đà, sông Mã với nền văn minh trống đồng Lạc Việt.',
    markers: [
      { id: 'phong-chau', name: 'Phong Châu', x: 185, y: 122, detail: 'Kinh đô 18 đời Hùng Vương bên ngã ba sông Bạch Hạc.' },
      { id: 'bac-bo', name: 'Châu thổ Bắc Việt', x: 235, y: 150, detail: 'Vùng đồng bằng nông nghiệp lúa nước sơ khai.' },
    ],
  },
  'au-lac': {
    id: 'au-lac',
    label: 'Nước Âu Lạc',
    years: '257 – 207 TCN',
    nationalTitle: 'Âu Lạc (Nhà Thục)',
    capital: 'Phong Khê (Cổ Loa)',
    description:
      'An Dương Vương dời trung tâm xuống đồng bằng Phong Khê, xây thành Cổ Loa xoáy trôn ốc kiên cố.',
    markers: [
      { id: 'co-loa', name: 'Thành Cổ Loa', x: 215, y: 135, detail: 'Kinh đô Loa Thành năm 255 TCN (Đông Anh, Hà Nội ngày nay).' },
      { id: 'bach-hac', name: 'Vùng trung du cũ', x: 175, y: 112, detail: 'Cửa ngõ kết nối miền núi với vùng đồng bằng.' },
    ],
  },
  'bac-thuoc': {
    id: 'bac-thuoc',
    label: 'Giao Châu (1.050 Năm Bắc Thuộc)',
    years: '111 TCN – 938',
    nationalTitle: 'Giao Chỉ · Cửu Chân · Nhật Nam',
    capital: 'Luy Lâu / Đại La',
    description:
      'Từ năm 111 TCN đến chiến thắng Bạch Đằng 938: hơn một nghìn năm liên tiếp vùng lên khởi nghĩa giữ bản sắc Việt.',
    markers: [
      { id: 'me-linh', name: 'Mê Linh (40–43)', x: 196, y: 128, detail: 'Nơi Hai Bà Trưng phất cờ khởi nghĩa giành độc lập.' },
      { id: 'luy-lau', name: 'Long Biên / Luy Lâu', x: 234, y: 142, detail: 'Trung tâm hành chính và khởi nghĩa Lý Bôn (Vạn Xuân 544).' },
      { id: 'cuu-chan', name: 'Cửu Chân / Hoan Châu', x: 218, y: 230, detail: 'Địa bàn Bà Triệu và Mai Hắc Đế dấy binh.' },
    ],
  },
  'dai-viet': {
    id: 'dai-viet',
    label: 'Đại Việt Thời Lý – Trần',
    years: '1010 – 1400',
    nationalTitle: 'Đại Cồ Việt → Đại Việt',
    capital: 'Hoa Lư → Thăng Long (1010)',
    description:
      'Quốc gia thống nhất vững mạnh từ ải Nam Quan tới Thuận Hóa, đánh dấu bởi Chiếu dời đô năm 1010 và ba lần phá quân Nguyên.',
    markers: [
      { id: 'thang-long', name: 'Thăng Long (1010)', x: 215, y: 138, detail: 'Kinh đô do Lý Thái Tổ định đô từ Đại La thành.' },
      { id: 'hoa-lu', name: 'Hoa Lư', x: 212, y: 185, detail: 'Cố đô triều Đinh và Tiền Lê.' },
      { id: 'bach-dang', name: 'Bạch Đằng & Vân Đồn', x: 274, y: 145, detail: 'Phòng tuyến thủy quân đánh bại Nam Hán (938) và Nguyên-Mông (1288).' },
      { id: 'thuan-hoa', name: 'Thuận Hóa', x: 295, y: 318, detail: 'Cương vực mở rộng về phía Nam qua các triều Lý – Trần.' },
    ],
  },
};

interface TerritoryEvolutionMapProps {
  activeStage: MapStageId;
}

export function TerritoryEvolutionMap({ activeStage }: TerritoryEvolutionMapProps) {
  const [selectedStage, setSelectedStage] = useState<MapStageId | null>(null);
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);

  const stageKey = selectedStage ?? activeStage;
  const stage = STAGES[stageKey];
  const selectedMarker =
    stage.markers.find((m) => m.id === activeMarkerId) ?? stage.markers[0];

  return (
    <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Bản Đồ Cương Vực: {stage.label}
          </span>
        </div>
        <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
          {stage.years}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chọn giai đoạn bản đồ">
        {(Object.keys(STAGES) as MapStageId[]).map((key) => {
          const item = STAGES[key];
          const isActive = key === stageKey;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setSelectedStage(key === activeStage ? null : key);
                setActiveMarkerId(null);
              }}
              className={`min-h-[44px] rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              {item.label.replace(' (1.050 Năm Bắc Thuộc)', '')}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <svg
            viewBox="0 0 420 430"
            className="mx-auto h-auto max-h-[190px] w-full rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)] md:max-h-none"
            role="img"
            aria-label={`Bản đồ SVG minh họa cương vực ${stage.label}`}
          >
            {/* Khung lục địa Đông Dương cách điệu */}
            <path
              d="M 55 40 L 295 40 L 315 88 L 288 135 L 265 170 L 262 215 L 310 295 L 352 365 L 330 412 L 240 415 L 185 385 L 160 325 L 125 255 L 70 185 Z"
              fill="var(--map-land)"
              stroke="var(--map-land-stroke)"
              strokeWidth="1.5"
            />

            {/* Hệ thống sông Hồng & sông Mã */}
            <path
              d="M 110 55 Q 175 110 215 138 T 268 165"
              fill="none"
              stroke="var(--accent-bronze)"
              strokeWidth="2"
              strokeOpacity="0.65"
            />
            <path
              d="M 140 165 Q 190 198 228 222"
              fill="none"
              stroke="var(--accent-bronze)"
              strokeWidth="1.5"
              strokeOpacity="0.5"
            />

            {/* Lớp vùng lãnh thổ biến đổi theo từng thời kỳ */}
            <path
              d="M 145 86 C 195 72 252 94 268 138 C 266 172 222 184 182 170 C 145 156 128 118 145 86 Z"
              fill="var(--map-territory)"
              stroke="var(--map-territory-stroke)"
              strokeWidth="2"
              style={{
                opacity: stageKey === 'van-lang' ? 1 : 0.18,
                transition: 'opacity 380ms ease',
              }}
            />

            <path
              d="M 140 78 C 205 62 275 88 282 142 C 276 190 226 206 178 192 C 138 175 124 125 140 78 Z"
              fill="var(--map-territory)"
              stroke="var(--map-territory-stroke)"
              strokeWidth="2"
              style={{
                opacity: stageKey === 'au-lac' ? 1 : 0,
                transition: 'opacity 380ms ease',
              }}
            />

            <path
              d="M 145 78 C 215 65 282 95 280 155 C 272 215 268 258 282 288 C 254 295 215 275 190 228 C 165 182 132 130 145 78 Z"
              fill="var(--map-territory)"
              stroke="var(--map-territory-stroke)"
              strokeWidth="2"
              strokeDasharray="5 4"
              style={{
                opacity: stageKey === 'bac-thuoc' ? 1 : 0,
                transition: 'opacity 380ms ease',
              }}
            />

            <path
              d="M 142 74 C 218 58 292 92 286 156 C 276 225 292 282 318 338 C 288 352 248 326 225 278 C 195 216 130 140 142 74 Z"
              fill="var(--map-territory)"
              stroke="var(--map-territory-stroke)"
              strokeWidth="2.2"
              style={{
                opacity: stageKey === 'dai-viet' ? 1 : 0,
                transition: 'opacity 380ms ease',
              }}
            />

            {/* Điểm mốc địa danh tương tác */}
            {stage.markers.map((marker) => {
              const isSelected = selectedMarker?.id === marker.id;
              return (
                <g key={marker.id}>
                  <circle
                    cx={marker.x}
                    cy={marker.y}
                    r={isSelected ? 7.5 : 5.5}
                    fill={isSelected ? 'var(--accent-cinnabar)' : 'var(--bg-elevated)'}
                    stroke="var(--accent-cinnabar)"
                    strokeWidth="2"
                    className="cursor-pointer"
                    onClick={() => setActiveMarkerId(marker.id)}
                  />
                  <text
                    x={marker.x + 11}
                    y={marker.y + 4}
                    fontSize="11.5"
                    fontWeight={isSelected ? '700' : '500'}
                    fill="var(--ink-primary)"
                    className="cursor-pointer select-none"
                    onClick={() => setActiveMarkerId(marker.id)}
                  >
                    {marker.name}
                  </text>
                </g>
              );
            })}

            <text x="315" y="210" fontSize="11" fill="var(--ink-secondary)">
              Biển Đông
            </text>
          </svg>
        </div>

        <div className="space-y-3 md:col-span-5">
          <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3.5">
            <div className="text-xs font-medium text-[var(--accent-bronze)]">Quốc hiệu</div>
            <div className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
              {stage.nationalTitle}
            </div>
            <div className="mt-2 text-xs font-medium text-[var(--accent-bronze)]">Trung tâm / Kinh đô</div>
            <div className="mt-0.5 text-sm text-[var(--ink-primary)]">{stage.capital}</div>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {stage.description}
            </p>
          </div>

          {selectedMarker && (
            <div className="rounded-[4px] border border-[var(--accent-cinnabar)] bg-[var(--bg-elevated)] p-3.5">
              <div className="text-xs font-semibold text-[var(--accent-cinnabar)]">
                Địa danh đang chọn: {selectedMarker.name}
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[var(--ink-primary)]">
                {selectedMarker.detail}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
