'use client';

import { useEffect, useState } from 'react';
import { Compass } from 'lucide-react';
import type { MapStageId } from '@/data/works/viet-nam-su-luoc/types';
import { withBasePath } from '@/lib/assetPath';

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
  pillLabel: string;
  years: string;
  nationalTitle: string;
  capital: string;
  description: string;
  markers: MapMarker[];
}

const STAGE_ORDER: MapStageId[] = [
  'van-lang',
  'au-lac',
  'bac-thuoc',
  'dai-viet',
  'hong-duc-1471',
  'trinh-nguyen',
  'nam-tien-gia-dinh',
  'dai-nam-ba-ky',
];

const STAGES: Record<MapStageId, TerritoryStageMeta> = {
  'van-lang': {
    id: 'van-lang',
    label: 'Nước Văn Lang',
    pillLabel: 'Văn Lang',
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
        lx: 12,
        ly: 84,
        align: 'left',
        detail: 'Kinh đô 18 đời Hùng Vương bên ngã ba sông Bạch Hạc.',
      },
      {
        id: 'bac-bo',
        name: 'Châu thổ Bắc Việt',
        cx: 214,
        cy: 118,
        lx: 292,
        ly: 118,
        align: 'right',
        detail: 'Vùng đồng bằng nông nghiệp lúa nước sơ khai.',
      },
    ],
  },
  'au-lac': {
    id: 'au-lac',
    label: 'Nước Âu Lạc',
    pillLabel: 'Âu Lạc',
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
        lx: 292,
        ly: 106,
        align: 'right',
        detail: 'Kinh đô Loa Thành năm 255 TCN (Đông Anh, Hà Nội ngày nay).',
      },
      {
        id: 'bach-hac',
        name: 'Vùng trung du cũ',
        cx: 170,
        cy: 90,
        lx: 12,
        ly: 84,
        align: 'left',
        detail: 'Cửa ngõ kết nối miền núi với vùng đồng bằng.',
      },
    ],
  },
  'bac-thuoc': {
    id: 'bac-thuoc',
    label: 'Giao Châu (1.050 Năm Bắc Thuộc)',
    pillLabel: 'Bắc Thuộc',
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
        lx: 12,
        ly: 94,
        align: 'left',
        detail: 'Nơi Hai Bà Trưng phất cờ khởi nghĩa giành độc lập.',
      },
      {
        id: 'luy-lau',
        name: 'Long Biên / Luy Lâu',
        cx: 218,
        cy: 109,
        lx: 292,
        ly: 108,
        align: 'right',
        detail: 'Trung tâm hành chính và khởi nghĩa Lý Bôn (Vạn Xuân 544).',
      },
      {
        id: 'cuu-chan',
        name: 'Cửu Chân / Hoan Châu',
        cx: 186,
        cy: 178,
        lx: 12,
        ly: 184,
        align: 'left',
        detail: 'Địa bàn Bà Triệu và Mai Hắc Đế dấy binh.',
      },
    ],
  },
  'dai-viet': {
    id: 'dai-viet',
    label: 'Đại Việt Thời Lý – Trần',
    pillLabel: 'Đại Việt',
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
        lx: 12,
        ly: 96,
        align: 'left',
        detail: 'Kinh đô do Lý Thái Tổ định đô từ Đại La thành.',
      },
      {
        id: 'hoa-lu',
        name: 'Hoa Lư',
        cx: 204,
        cy: 134,
        lx: 12,
        ly: 142,
        align: 'left',
        detail: 'Cố đô triều Đinh và Tiền Lê.',
      },
      {
        id: 'bach-dang',
        name: 'Bạch Đằng & Vân Đồn',
        cx: 242,
        cy: 112,
        lx: 292,
        ly: 112,
        align: 'right',
        detail: 'Phòng tuyến thủy quân đánh bại Nam Hán (938) và Nguyên-Mông (1288).',
      },
      {
        id: 'thuan-hoa',
        name: 'Thuận Hóa',
        cx: 242,
        cy: 274,
        lx: 292,
        ly: 272,
        align: 'right',
        detail: 'Cương vực mở rộng về phía Nam qua các triều Lý – Trần.',
      },
    ],
  },
  'hong-duc-1471': {
    id: 'hong-duc-1471',
    label: 'Đại Việt Thời Hồng Đức (1471)',
    pillLabel: 'Hồng Đức (1471)',
    years: '1428 – 1527',
    nationalTitle: 'Đại Việt (13 Đạo Thừa Tuyên)',
    capital: 'Đông Kinh (Thăng Long)',
    description:
      'Sau khởi nghĩa Lam Sơn, vua Lê Thánh Tông chỉnh đốn quốc gia, lập Hồng Đức bản đồ và mở rộng cương vực tới Quảng Nam – đèo Cù Mông năm 1471.',
    markers: [
      {
        id: 'dong-kinh',
        name: 'Đông Kinh (Thăng Long)',
        cx: 198,
        cy: 106,
        lx: 12,
        ly: 94,
        align: 'left',
        detail: 'Kinh đô nhà Hậu Lê, trung tâm chính trị và khoa cử cực thịnh.',
      },
      {
        id: 'lam-son',
        name: 'Lam Sơn (Thanh Hóa)',
        cx: 186,
        cy: 158,
        lx: 12,
        ly: 156,
        align: 'left',
        detail: 'Căn cứ địa khởi nghĩa Lam Sơn của Lê Thái Tổ (1418–1427).',
      },
      {
        id: 'thuan-hoa-1471',
        name: 'Thuận Hóa',
        cx: 246,
        cy: 278,
        lx: 292,
        ly: 266,
        align: 'right',
        detail: 'Bàn đạp trọng yếu ở miền Trung kết nối Đông Kinh với vùng đất mới.',
      },
      {
        id: 'cu-mong-1471',
        name: 'Quảng Nam – Cù Mông (1471)',
        cx: 310,
        cy: 376,
        lx: 276,
        ly: 374,
        align: 'right',
        detail: 'Đạo thừa tuyên thứ 13 lập năm Hồng Đức thứ 2 (1471), ranh giới tới đèo Cù Mông.',
      },
    ],
  },
  'trinh-nguyen': {
    id: 'trinh-nguyen',
    label: 'Trịnh – Nguyễn Phân Tranh',
    pillLabel: 'Trịnh – Nguyễn',
    years: '1593 – 1771',
    nationalTitle: 'Đàng Ngoài (Lê – Trịnh) · Đàng Trong (Chúa Nguyễn)',
    capital: 'Thăng Long & Phú Xuân',
    description:
      'Từ sau khi Nguyễn Hoàng vào trấn Thuận Quảng và bảy lần giao chiến bên sông Gianh – Lũy Thầy (Đồng Hới), đất nước chia hai miền Đàng Ngoài – Đàng Trong.',
    markers: [
      {
        id: 'thang-long-trinh',
        name: 'Đàng Ngoài (Thăng Long)',
        cx: 198,
        cy: 106,
        lx: 12,
        ly: 94,
        align: 'left',
        detail: 'Vua Lê giữ hư vị, chúa Trịnh cầm quyền từ sông Gianh trở ra Bắc.',
      },
      {
        id: 'song-gianh',
        name: 'Sông Gianh & Lũy Thầy',
        cx: 218,
        cy: 240,
        lx: 286,
        ly: 222,
        align: 'right',
        detail: 'Giới tuyến quân sự suốt gần nửa thế kỷ cùng hệ thống Lũy Thầy do Đào Duy Từ đắp tại Đồng Hới.',
      },
      {
        id: 'phu-xuan-nguyen',
        name: 'Đàng Trong (Phú Xuân)',
        cx: 248,
        cy: 282,
        lx: 286,
        ly: 274,
        align: 'right',
        detail: 'Thủ phủ chúa Nguyễn từ năm 1687 (Huế), mở mang giao thương Hội An – Gia Định.',
      },
      {
        id: 'gia-dinh-1698',
        name: 'Phủ Gia Định (1698)',
        cx: 210,
        cy: 508,
        lx: 12,
        ly: 500,
        align: 'left',
        detail: 'Nguyễn Hữu Cảnh vào kinh lược, đặt dinh Phiên Trấn – Trấn Biên ở phương Nam.',
      },
    ],
  },
  'nam-tien-gia-dinh': {
    id: 'nam-tien-gia-dinh',
    label: 'Hoàn Chỉnh Cương Vực Phương Nam',
    pillLabel: 'Nam Tiến',
    years: '1698 – 1802',
    nationalTitle: 'Từ Phú Xuân tới Gia Định – Hà Tiên & Biển Đảo',
    capital: 'Phú Xuân · Quy Nhơn · Gia Định',
    description:
      'Các chúa Nguyễn và nhà Tây Sơn mở mang hoàn chỉnh dải đất chữ S tới Gia Định – Hà Tiên – mũi Cà Mau, đồng thời cử Đội Hoàng Sa, Đội Bắc Hải giữ chủ quyền hai quần đảo.',
    markers: [
      {
        id: 'phu-xuan-nt',
        name: 'Phú Xuân (Huế)',
        cx: 248,
        cy: 282,
        lx: 292,
        ly: 272,
        align: 'right',
        detail: 'Trung tâm Đàng Trong và kinh đô Bắc Bình Vương – Hoàng đế Quang Trung.',
      },
      {
        id: 'quy-nhon-nt',
        name: 'Quy Nhơn',
        cx: 306,
        cy: 366,
        lx: 292,
        ly: 372,
        align: 'right',
        detail: 'Đất căn bản của phong trào Tây Sơn (thành Hoàng Đế / Đồ Bàn).',
      },
      {
        id: 'gia-dinh-nt',
        name: 'Gia Định (Sài Gòn)',
        cx: 210,
        cy: 508,
        lx: 12,
        ly: 486,
        align: 'left',
        detail: 'Trung tâm trù phú đồng bằng Nam Bộ, chứng kiến chiến thắng Rạch Gầm – Xoài Mút (1785).',
      },
      {
        id: 'ha-tien-nt',
        name: 'Hà Tiên – Mũi Cà Mau',
        cx: 146,
        cy: 532,
        lx: 12,
        ly: 540,
        align: 'left',
        detail: 'Trấn Hà Tiên do họ Mạc khai phá sáp nhập vào bản đồ Đại Việt thế kỷ XVIII.',
      },
    ],
  },
  'dai-nam-ba-ky': {
    id: 'dai-nam-ba-ky',
    label: 'Đại Nam & Biến Cố Ba Kỳ',
    pillLabel: 'Đại Nam – Ba Kỳ',
    years: '1802 – 1902',
    nationalTitle: 'Việt Nam (1804) → Đại Nam (1838)',
    capital: 'Kinh đô Huế',
    description:
      'Vua Gia Long thống nhất toàn cõi, vua Minh Mệnh đặt quốc hiệu Đại Nam năm 1838; từ 1858–1884 thực dân Pháp xâm lược chia thành Nam Kỳ thuộc địa và Bắc Kỳ, Trung Kỳ bảo hộ.',
    markers: [
      {
        id: 'bac-ky',
        name: 'Bắc Kỳ (Hà Nội)',
        cx: 198,
        cy: 106,
        lx: 12,
        ly: 94,
        align: 'left',
        detail: 'Nơi Nguyễn Tri Phương (1873) và Hoàng Diệu (1882) tuẫn tiết giữ thành Hà Nội.',
      },
      {
        id: 'kinh-do-hue',
        name: 'Trung Kỳ – Kinh đô Huế',
        cx: 248,
        cy: 282,
        lx: 286,
        ly: 272,
        align: 'right',
        detail: 'Kinh đô triều Nguyễn (1802–1945) và nơi ban Chiếu Cần Vương năm 1885.',
      },
      {
        id: 'da-nang-1858',
        name: 'Cửa biển Đà Nẵng (1858)',
        cx: 268,
        cy: 308,
        lx: 12,
        ly: 312,
        align: 'left',
        detail: 'Nơi liên quân Pháp – Tây Ban Nha nổ súng mở đầu cuộc xâm lược (1858).',
      },
      {
        id: 'nam-ky',
        name: 'Nam Kỳ (Sài Gòn – Lục Tỉnh)',
        cx: 206,
        cy: 512,
        lx: 12,
        ly: 522,
        align: 'left',
        detail: 'Ba tỉnh miền Đông (1862) và ba tỉnh miền Tây (1867) bị Pháp chiếm sớm nhất.',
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

  useEffect(() => {
    setSelectedStage(null);
    setActiveMarkerId(null);
  }, [activeStage]);

  const stageKey = selectedStage ?? activeStage;
  const stage = STAGES[stageKey] ?? STAGES['van-lang'];
  const selectedMarker =
    stage.markers.find((m) => m.id === activeMarkerId) ?? stage.markers[0];

  return (
    <div className="flex flex-col gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="flex items-center gap-2">
          <Compass className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]" strokeWidth={1.5} />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Bản Đồ Địa Lý &amp; Cương Vực: {stage.label}
          </span>
        </div>
        <span className="tabular-nums text-xs font-medium text-[var(--accent-bronze)]">
          {stage.years}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Chọn giai đoạn bản đồ">
        {STAGE_ORDER.map((key) => {
          const item = STAGES[key];
          const isActive = key === stageKey;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={isActive}
              data-testid={`map-stage-${key}`}
              onClick={() => {
                setSelectedStage(key === activeStage ? null : key);
                setActiveMarkerId(null);
              }}
              className={`min-h-[44px] md:min-h-[32px] rounded-[4px] border px-2 py-1 text-xs font-medium transition-colors ${
                isActive
                  ? 'border-[var(--accent-cinnabar)] bg-[var(--accent-cinnabar)] text-[var(--accent-cinnabar-ink)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--ink-primary)] hover:border-[var(--accent-bronze)]'
              }`}
            >
              {item.pillLabel}
            </button>
          );
        })}
      </div>

      <div className="grid gap-3 md:grid-cols-12 md:items-center">
        <div className="md:col-span-7">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[360px] md:max-w-[clamp(240px,36dvh,360px)] overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
            <img
              src={withBasePath('/images/maps/vietnam-relief-base.png')}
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
              <g transform="translate(432, 46)" opacity="0.78">
                <circle cx="0" cy="0" r="16" fill="var(--bg-elevated)" fillOpacity="0.86" stroke="var(--accent-bronze)" strokeWidth="1" />
                <polygon points="0,-13 3,-3 0,-5 -3,-3" fill="var(--accent-cinnabar)" />
                <polygon points="0,13 3,3 0,5 -3,3" fill="var(--ink-secondary)" />
                <line x1="-11" y1="0" x2="11" y2="0" stroke="var(--accent-bronze)" strokeWidth="1" />
                <text x="0" y="-19" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--ink-primary)">
                  B
                </text>
              </g>

              {/* 1. Văn Lang */}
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

              {/* 2. Âu Lạc */}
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

              {/* 3. Bắc Thuộc */}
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

              {/* 4. Đại Việt Lý – Trần */}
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

              {/* 5. Đại Việt thời Hồng Đức (1471) tới Quảng Nam – Đèo Cù Mông */}
              <g
                style={{
                  opacity: stageKey === 'hong-duc-1471' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              >
                <path
                  d="M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 278 312 314 378 L 274 382 Q 254 344 236 302 Q 208 256 182 222 Q 142 174 88 124 Q 50 92 52 50 Z"
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.4"
                />
                {/* Mốc đèo Cù Mông */}
                <line
                  x1="276"
                  y1="381"
                  x2="316"
                  y2="377"
                  stroke="var(--accent-cinnabar)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
              </g>

              {/* 6. Trịnh – Nguyễn Phân Tranh (Đàng Ngoài vs Đàng Trong, Sông Gianh & Lũy Thầy) */}
              <g
                style={{
                  opacity: stageKey === 'trinh-nguyen' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              >
                {/* Đàng Ngoài (Bắc -> Sông Gianh) */}
                <path
                  d="M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 214 218 236 L 178 236 Q 144 182 88 124 Q 50 92 52 50 Z"
                  fill="var(--tactic-enemy)"
                  fillOpacity="0.22"
                  stroke="var(--tactic-enemy)"
                  strokeWidth="2.2"
                />
                {/* Đàng Trong (Sông Gianh -> Gia Định) */}
                <path
                  d="M 180 242 L 222 242 Q 246 276 266 304 Q 290 340 314 374 Q 322 414 306 458 Q 272 496 226 516 Q 194 532 164 522 Q 180 492 214 480 Q 254 468 264 432 Q 268 380 250 326 Q 222 280 180 242 Z"
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.2"
                />
                {/* Sông Gianh & Lũy Thầy */}
                <path d="M 176 237 Q 202 234 226 238" fill="none" stroke="var(--tactic-river)" strokeWidth="2.8" />
                <path d="M 204 245 L 230 243" fill="none" stroke="var(--accent-cinnabar)" strokeWidth="2.4" strokeDasharray="3 2" />
              </g>

              {/* 7. Nam Tiến hoàn chỉnh tới Gia Định – Hà Tiên + Hải đảo */}
              <g
                style={{
                  opacity: stageKey === 'nam-tien-gia-dinh' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              >
                <path
                  d="M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 276 312 312 374 Q 324 418 302 464 Q 262 504 204 532 Q 170 558 144 596 Q 134 566 138 526 Q 168 504 198 486 Q 222 456 236 420 Q 248 358 232 308 Q 198 258 174 216 Q 138 170 88 124 Q 50 92 52 50 Z"
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.4"
                />
                {/* Tuyến hải trình Đội Hoàng Sa – Đội Bắc Hải */}
                <path
                  d="M 272 308 Q 336 298 394 304"
                  fill="none"
                  stroke="var(--accent-bronze)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <path
                  d="M 304 460 Q 372 478 426 516"
                  fill="none"
                  stroke="var(--accent-bronze)"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              </g>

              {/* 8. Đại Nam (1802–1838) & Ranh giới Bắc Kỳ – Trung Kỳ – Nam Kỳ */}
              <g
                style={{
                  opacity: stageKey === 'dai-nam-ba-ky' ? 1 : 0,
                  transition: 'opacity 360ms ease',
                }}
              >
                {/* Bắc Kỳ */}
                <path
                  d="M 52 50 Q 162 22 258 64 Q 266 114 238 154 L 146 154 Q 100 132 52 50 Z"
                  fill="var(--tactic-enemy)"
                  fillOpacity="0.2"
                  stroke="var(--tactic-enemy)"
                  strokeWidth="2"
                />
                {/* Trung Kỳ */}
                <path
                  d="M 146 154 L 238 154 Q 208 216 250 280 Q 276 312 312 374 Q 324 418 302 464 L 274 484 L 222 466 Q 248 390 232 308 Q 196 244 146 154 Z"
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2"
                />
                {/* Nam Kỳ */}
                <path
                  d="M 274 484 L 222 466 Q 194 494 140 526 Q 134 566 144 596 Q 178 564 218 526 Q 252 504 274 484 Z"
                  fill="var(--accent-bronze)"
                  fillOpacity="0.26"
                  stroke="var(--accent-bronze)"
                  strokeWidth="2"
                />
                {/* Đường phân chia Ba Kỳ */}
                <line x1="146" y1="154" x2="240" y2="154" stroke="var(--accent-cinnabar)" strokeWidth="1.8" strokeDasharray="5 3" />
                <line x1="220" y1="466" x2="278" y2="486" stroke="var(--accent-cinnabar)" strokeWidth="1.8" strokeDasharray="5 3" />
              </g>

              {/* Nhãn Biển Đông & Hai Quần Đảo Hoàng Sa - Trường Sa */}
              <text x="318" y="200" fontSize="11.5" fontStyle="italic" fontWeight="600" fill="var(--ink-primary)">
                Biển Đông
              </text>
              <g>
                <circle cx="394" cy="300" r="2.2" fill="var(--accent-cinnabar)" />
                <circle cx="406" cy="306" r="2.2" fill="var(--accent-cinnabar)" />
                <circle cx="400" cy="312" r="2.2" fill="var(--accent-cinnabar)" />
                <rect x="336" y="324" width="126" height="20" rx="3" fill="var(--bg-elevated)" fillOpacity="0.92" stroke="var(--border-subtle)" strokeWidth="0.8" />
                <text x="399" y="338" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-primary)">
                  Quần đảo Hoàng Sa
                </text>
              </g>
              <g>
                <circle cx="436" cy="524" r="2.2" fill="var(--accent-cinnabar)" />
                <circle cx="448" cy="532" r="2.2" fill="var(--accent-cinnabar)" />
                <circle cx="440" cy="542" r="2.2" fill="var(--accent-cinnabar)" />
                <rect x="332" y="492" width="132" height="20" rx="3" fill="var(--bg-elevated)" fillOpacity="0.92" stroke="var(--border-subtle)" strokeWidth="0.8" />
                <text x="398" y="506" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--ink-primary)">
                  Quần đảo Trường Sa
                </text>
              </g>

              {/* Điểm mốc địa danh với leader-line & nhãn nền đặc chống đè chữ */}
              {stage.markers.map((marker) => {
                const isSelected = selectedMarker?.id === marker.id;
                const boxW = Math.max(92, marker.name.length * 6.4 + 16);
                const boxX =
                  marker.align === 'left'
                    ? Math.max(8, marker.lx)
                    : Math.min(marker.lx, 472 - boxW);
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
                      fontSize="10"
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
