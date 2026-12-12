'use client';

import { useState } from 'react';
import { Compass } from 'lucide-react';
import type { MapStageId } from '@/data/works/viet-nam-su-luoc/types';

interface MapMarker {
  id: string;
  name: string;
  cx: number;
  cy: number;
  lx: number;
  ly: number;
  align: 'left' | 'right';
  detail: string;
}

interface TerritoryStageMeta {
  id: MapStageId;
  label: string;
  years: string;
  nationalTitle: string;
  capital: string;
  description: string;
  markers: MapMarker[];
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
      {
        id: 'phong-chau',
        name: 'Phong Châu',
        cx: 176,
        cy: 92,
        lx: 16,
        ly: 84,
        align: 'left',
        detail: 'Kinh đô 18 đời Hùng Vương bên ngã ba sông Bạch Hạc.',
      },
      {
        id: 'bac-bo',
        name: 'Châu thổ Bắc Việt',
        cx: 214,
        cy: 118,
        lx: 286,
        ly: 122,
        align: 'right',
        detail: 'Vùng đồng bằng nông nghiệp lúa nước sơ khai.',
      },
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
      {
        id: 'co-loa',
        name: 'Thành Cổ Loa',
        cx: 204,
        cy: 106,
        lx: 286,
        ly: 106,
        align: 'right',
        detail: 'Kinh đô Loa Thành năm 255 TCN (Đông Anh, Hà Nội ngày nay).',
      },
      {
        id: 'bach-hac',
        name: 'Vùng trung du cũ',
        cx: 170,
        cy: 90,
        lx: 16,
        ly: 84,
        align: 'left',
        detail: 'Cửa ngõ kết nối miền núi với vùng đồng bằng.',
      },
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
      {
        id: 'me-linh',
        name: 'Mê Linh (40–43)',
        cx: 192,
        cy: 102,
        lx: 14,
        ly: 96,
        align: 'left',
        detail: 'Nơi Hai Bà Trưng phất cờ khởi nghĩa giành độc lập.',
      },
      {
        id: 'luy-lau',
        name: 'Long Biên / Luy Lâu',
        cx: 218,
        cy: 109,
        lx: 288,
        ly: 110,
        align: 'right',
        detail: 'Trung tâm hành chính và khởi nghĩa Lý Bôn (Vạn Xuân 544).',
      },
      {
        id: 'cuu-chan',
        name: 'Cửu Chân / Hoan Châu',
        cx: 186,
        cy: 178,
        lx: 14,
        ly: 186,
        align: 'left',
        detail: 'Địa bàn Bà Triệu và Mai Hắc Đế dấy binh.',
      },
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
      {
        id: 'thang-long',
        name: 'Thăng Long (1010)',
        cx: 204,
        cy: 107,
        lx: 14,
        ly: 100,
        align: 'left',
        detail: 'Kinh đô do Lý Thái Tổ định đô từ Đại La thành.',
      },
      {
        id: 'hoa-lu',
        name: 'Hoa Lư',
        cx: 204,
        cy: 134,
        lx: 14,
        ly: 144,
        align: 'left',
        detail: 'Cố đô triều Đinh và Tiền Lê.',
      },
      {
        id: 'bach-dang',
        name: 'Bạch Đằng & Vân Đồn',
        cx: 242,
        cy: 112,
        lx: 288,
        ly: 116,
        align: 'right',
        detail: 'Phòng tuyến thủy quân đánh bại Nam Hán (938) và Nguyên-Mông (1288).',
      },
      {
        id: 'thuan-hoa',
        name: 'Thuận Hóa',
        cx: 242,
        cy: 274,
        lx: 288,
        ly: 276,
        align: 'right',
        detail: 'Cương vực mở rộng về phía Nam qua các triều Lý – Trần.',
      },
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
    <div className="flex flex-col gap-3 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 sm:p-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Bản Đồ Địa Lý &amp; Cương Vực: {stage.label}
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
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[380px] overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
            <img
              src="/images/maps/vietnam-relief-base.png"
              alt="Bản đồ địa hình cổ Việt Nam"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ backgroundColor: 'var(--map-overlay-tint)' }}
              aria-hidden="true"
            />

            <svg
              viewBox="0 0 480 640"
              className="absolute inset-0 h-full w-full"
              role="img"
              aria-label={`Lớp cương vực ${stage.label} trên bản đồ địa hình Việt Nam`}
            >
              {/* Lưới kinh vĩ độ cổ mờ */}
              <g stroke="var(--ink-primary)" strokeOpacity="0.12" strokeWidth="0.7" strokeDasharray="3 4">
                <line x1="96" y1="0" x2="96" y2="640" />
                <line x1="192" y1="0" x2="192" y2="640" />
                <line x1="288" y1="0" x2="288" y2="640" />
                <line x1="384" y1="0" x2="384" y2="640" />
                <line x1="0" y1="128" x2="480" y2="128" />
                <line x1="0" y1="256" x2="480" y2="256" />
                <line x1="0" y1="384" x2="480" y2="384" />
                <line x1="0" y1="512" x2="480" y2="512" />
              </g>

              {/* Hoa la bàn cổ góc trên phải */}
              <g transform="translate(432, 46)" opacity="0.75">
                <circle cx="0" cy="0" r="16" fill="var(--bg-elevated)" fillOpacity="0.8" stroke="var(--accent-bronze)" strokeWidth="1" />
                <polygon points="0,-13 3,-3 0,-5 -3,-3" fill="var(--accent-cinnabar)" />
                <polygon points="0,13 3,3 0,5 -3,3" fill="var(--ink-secondary)" />
                <line x1="-11" y1="0" x2="11" y2="0" stroke="var(--accent-bronze)" strokeWidth="1" />
                <text x="0" y="-19" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink-primary)">
                  B
                </text>
              </g>

              {/* 4 lớp vùng cương vực lịch sử (tọa độ chuẩn theo ảnh địa hình) */}
              <path
                d="M 72 64 Q 150 32 232 68 Q 252 104 236 144 Q 198 182 162 178 Q 108 148 72 64 Z"
                fill="var(--map-territory)"
                stroke="var(--map-territory-stroke)"
                strokeWidth="2.2"
                style={{
                  opacity: stageKey === 'van-lang' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              />

              <path
                d="M 64 58 Q 158 26 248 64 Q 262 106 244 152 Q 204 196 158 188 Q 98 152 64 58 Z"
                fill="var(--map-territory)"
                stroke="var(--map-territory-stroke)"
                strokeWidth="2.2"
                style={{
                  opacity: stageKey === 'au-lac' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              />

              <path
                d="M 56 54 Q 160 24 256 64 Q 264 112 240 162 Q 210 218 242 268 Q 206 276 174 228 Q 138 174 88 122 Q 52 92 56 54 Z"
                fill="var(--map-territory)"
                stroke="var(--map-territory-stroke)"
                strokeWidth="2.2"
                strokeDasharray="6 4"
                style={{
                  opacity: stageKey === 'bac-thuoc' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              />

              <path
                d="M 52 50 Q 162 22 258 64 Q 266 114 242 164 Q 212 222 256 286 Q 272 308 248 318 Q 206 296 184 240 Q 144 182 88 124 Q 50 92 52 50 Z"
                fill="var(--map-territory)"
                stroke="var(--map-territory-stroke)"
                strokeWidth="2.4"
                style={{
                  opacity: stageKey === 'dai-viet' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              />

              {/* Nhãn Biển Đông & Hai Quần Đảo Hoàng Sa - Trường Sa */}
              <text x="318" y="232" fontSize="12" fontStyle="italic" fontWeight="600" fill="var(--ink-primary)">
                Biển Đông
              </text>
              <g>
                <rect x="336" y="324" width="126" height="20" rx="3" fill="var(--bg-elevated)" fillOpacity="0.88" stroke="var(--border-subtle)" strokeWidth="0.8" />
                <text x="399" y="338" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-primary)">
                  Quần đảo Hoàng Sa
                </text>
              </g>
              <g>
                <rect x="332" y="492" width="132" height="20" rx="3" fill="var(--bg-elevated)" fillOpacity="0.88" stroke="var(--border-subtle)" strokeWidth="0.8" />
                <text x="398" y="506" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-primary)">
                  Quần đảo Trường Sa
                </text>
              </g>

              {/* Điểm mốc địa danh với leader-line & nhãn nền đặc chống đè chữ */}
              {stage.markers.map((marker) => {
                const isSelected = selectedMarker?.id === marker.id;
                const boxW = Math.max(92, marker.name.length * 6.8 + 14);
                const boxX = marker.align === 'left' ? marker.lx : marker.lx;
                const anchorX = marker.align === 'left' ? boxX + boxW : boxX;

                return (
                  <g
                    key={marker.id}
                    className="cursor-pointer"
                    onClick={() => setActiveMarkerId(marker.id)}
                  >
                    <line
                      x1={marker.cx}
                      y1={marker.cy}
                      x2={anchorX}
                      y2={marker.ly + 11}
                      stroke={isSelected ? 'var(--accent-cinnabar)' : 'var(--ink-secondary)'}
                      strokeWidth={isSelected ? '1.6' : '1.1'}
                    />
                    <circle
                      cx={marker.cx}
                      cy={marker.cy}
                      r={isSelected ? 6.5 : 5}
                      fill={isSelected ? 'var(--accent-cinnabar)' : 'var(--bg-elevated)'}
                      stroke="var(--accent-cinnabar)"
                      strokeWidth="2"
                    />
                    <rect
                      x={boxX}
                      y={marker.ly}
                      width={boxW}
                      height="22"
                      rx="3"
                      fill="var(--bg-elevated)"
                      fillOpacity="0.96"
                      stroke={isSelected ? 'var(--accent-cinnabar)' : 'var(--border-subtle)'}
                      strokeWidth={isSelected ? '1.5' : '1'}
                    />
                    <text
                      x={boxX + boxW / 2}
                      y={marker.ly + 14.5}
                      textAnchor="middle"
                      fontSize="10.5"
                      fontWeight={isSelected ? '700' : '600'}
                      fill="var(--ink-primary)"
                    >
                      {marker.name}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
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
