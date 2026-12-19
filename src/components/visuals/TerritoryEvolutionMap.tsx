'use client';

import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Compass } from 'lucide-react';
import type { MapStageId } from '@/data/works/viet-nam-su-luoc/types';
import { withBasePath } from '@/lib/assetPath';

interface MapMarker {
  id: string;
  name: string;
  /** Optional two-line display inside SVG pill to prevent right-edge clipping */
  svgLines?: [string, string];
  cx: number;
  cy: number;
  lx: number;
  ly: number;
  /** 'left' = box sits left of dot (leader attaches to right edge of box); 'right' = box sits right of dot (leader attaches to left edge of box) */
  align: 'left' | 'right';
  detail: string;
  /** Optional historical origin year; hidden when viewing a scene with asOfYear < sinceYear */
  sinceYear?: number;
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

/** Exact mainland coastline mask sampled from vietnam-relief-base.webp (480x640 viewBox) */
const MAINLAND_CLIP_PATH =
  'M 0 0 L 280 0 L 274 105 L 250 120 L 228 135 L 212 150 L 202 165 L 188 180 L 184 195 L 176 210 L 184 225 L 198 240 L 208 255 L 216 270 L 232 285 L 244 300 L 270 320 L 282 340 L 296 360 L 304 380 L 308 400 L 310 420 L 312 440 L 308 460 L 308 480 L 300 500 L 274 520 L 240 540 L 212 560 L 194 580 L 162 600 L 140 606 L 128 570 L 132 530 L 116 510 L 0 510 Z';

/** Representative silhouette per stage used to render subtle dashed outline of previous stage */
const STAGE_OUTLINE_PATHS: Record<MapStageId, string> = {
  'van-lang':
    'M 72 64 Q 150 32 232 68 Q 252 104 236 144 Q 198 182 162 178 Q 108 148 72 64 Z',
  'au-lac':
    'M 64 58 Q 158 26 248 64 Q 262 106 244 152 Q 204 196 158 188 Q 98 152 64 58 Z',
  'bac-thuoc':
    'M 56 54 Q 160 24 256 64 Q 264 112 240 162 Q 210 218 242 268 Q 206 276 174 228 Q 138 174 88 122 Q 52 92 56 54 Z',
  'dai-viet':
    'M 52 50 Q 162 22 258 64 Q 266 114 242 164 Q 212 222 256 286 Q 272 308 248 318 Q 206 296 184 240 Q 144 182 88 124 Q 50 92 52 50 Z',
  'hong-duc-1471':
    'M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 278 312 314 378 L 274 382 Q 254 344 236 302 Q 208 256 182 222 Q 142 174 88 124 Q 50 92 52 50 Z',
  'trinh-nguyen':
    'M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 278 312 314 374 Q 322 414 306 458 Q 272 496 226 516 Q 194 532 164 522 Q 180 492 214 480 Q 254 468 264 432 Q 268 380 250 326 Q 222 280 178 236 Q 144 182 88 124 Q 50 92 52 50 Z',
  'nam-tien-gia-dinh':
    'M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 276 312 312 374 Q 324 418 302 464 Q 262 504 204 532 Q 170 558 144 596 Q 134 566 138 526 Q 168 504 198 486 Q 222 456 236 420 Q 248 358 232 308 Q 198 258 174 216 Q 138 170 88 124 Q 50 92 52 50 Z',
  'dai-nam-ba-ky':
    'M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 216 250 280 Q 276 312 312 374 Q 324 418 302 464 Q 262 504 204 532 Q 170 558 144 596 Q 134 566 138 526 Q 168 504 198 486 Q 222 456 236 420 Q 248 358 232 308 Q 198 258 174 216 Q 138 170 88 124 Q 50 92 52 50 Z',
};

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
        ly: 78,
        align: 'left',
        detail: 'Kinh đô 18 đời Hùng Vương bên ngã ba sông Bạch Hạc.',
      },
      {
        id: 'bac-bo',
        name: 'Châu thổ Bắc Việt',
        cx: 214,
        cy: 118,
        lx: 278,
        ly: 110,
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
        lx: 282,
        ly: 100,
        align: 'right',
        detail: 'Kinh đô Loa Thành năm 255 TCN (Đông Anh, Hà Nội ngày nay).',
      },
      {
        id: 'bach-hac',
        name: 'Vùng trung du cũ',
        cx: 170,
        cy: 90,
        lx: 12,
        ly: 78,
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
        ly: 88,
        align: 'left',
        detail: 'Nơi Hai Bà Trưng phất cờ khởi nghĩa giành độc lập.',
      },
      {
        id: 'luy-lau',
        name: 'Long Biên / Luy Lâu',
        cx: 218,
        cy: 109,
        lx: 278,
        ly: 102,
        align: 'right',
        detail: 'Trung tâm hành chính và khởi nghĩa Lý Bôn (Vạn Xuân 544).',
      },
      {
        id: 'cuu-chan',
        name: 'Cửu Chân / Hoan Châu',
        cx: 186,
        cy: 178,
        lx: 12,
        ly: 180,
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
        ly: 88,
        align: 'left',
        sinceYear: 1010,
        detail: 'Kinh đô do Lý Thái Tổ định đô từ Đại La thành.',
      },
      {
        id: 'hoa-lu',
        name: 'Hoa Lư',
        cx: 204,
        cy: 134,
        lx: 12,
        ly: 140,
        align: 'left',
        detail: 'Cố đô triều Đinh và Tiền Lê (968–1009).',
      },
      {
        id: 'bach-dang',
        name: 'Bạch Đằng & Vân Đồn',
        cx: 242,
        cy: 112,
        lx: 278,
        ly: 104,
        align: 'right',
        detail: 'Phòng tuyến thủy quân đánh bại Nam Hán (938) và Nguyên-Mông (1288).',
      },
      {
        id: 'thuan-hoa',
        name: 'Thuận Hóa',
        cx: 232,
        cy: 274,
        lx: 282,
        ly: 264,
        align: 'right',
        sinceYear: 1306,
        detail: 'Cương vực mở rộng về phía Nam qua các triều Lý – Trần (châu Ô, Lý năm 1306).',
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
      'Sau khởi nghĩa Lam Sơn, vua Lê Thánh Tông chỉnh đốn quốc gia, lập Hồng Đức bản đồ và mở rộng cương vực tới Quảng Nam – đèo Cù Mông (Phú Yên) năm 1471.',
    markers: [
      {
        id: 'dong-kinh',
        name: 'Đông Kinh (Thăng Long)',
        cx: 198,
        cy: 106,
        lx: 10,
        ly: 86,
        align: 'left',
        detail: 'Kinh đô nhà Hậu Lê, trung tâm chính trị và khoa cử cực thịnh.',
      },
      {
        id: 'lam-son',
        name: 'Lam Sơn (Thanh Hóa)',
        cx: 186,
        cy: 158,
        lx: 10,
        ly: 154,
        align: 'left',
        detail: 'Căn cứ địa khởi nghĩa Lam Sơn của Lê Thái Tổ (1418–1427).',
      },
      {
        id: 'thuan-hoa-1471',
        name: 'Thuận Hóa',
        cx: 236,
        cy: 278,
        lx: 286,
        ly: 262,
        align: 'right',
        detail: 'Bàn đạp trọng yếu ở miền Trung kết nối Đông Kinh với vùng đất mới.',
      },
      {
        id: 'cu-mong-1471',
        name: 'Quảng Nam – Cù Mông (1471)',
        svgLines: ['Quảng Nam –', 'Cù Mông (1471)'],
        cx: 302,
        cy: 376,
        lx: 320,
        ly: 378,
        align: 'right',
        detail: 'Đạo thừa tuyên thứ 13 lập năm Hồng Đức thứ 2 (1471), ranh giới tới đèo Cù Mông – núi Đá Bia (Phú Yên).',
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
        lx: 10,
        ly: 86,
        align: 'left',
        detail: 'Vua Lê giữ hư vị, chúa Trịnh cầm quyền từ sông Gianh trở ra Bắc.',
      },
      {
        id: 'song-gianh',
        name: 'Sông Gianh & Lũy Thầy',
        cx: 198,
        cy: 240,
        lx: 272,
        ly: 214,
        align: 'right',
        detail: 'Giới tuyến quân sự suốt gần nửa thế kỷ cùng hệ thống Lũy Thầy do Đào Duy Từ đắp tại Đồng Hới.',
      },
      {
        id: 'phu-xuan-nguyen',
        name: 'Đàng Trong (Phú Xuân)',
        cx: 234,
        cy: 282,
        lx: 272,
        ly: 266,
        align: 'right',
        detail: 'Thủ phủ chúa Nguyễn (Huế), mở mang giao thương Hội An – Gia Định.',
      },
      {
        id: 'gia-dinh-1698',
        name: 'Phủ Gia Định (1698)',
        cx: 210,
        cy: 508,
        lx: 10,
        ly: 498,
        align: 'left',
        sinceYear: 1698,
        detail: 'Nguyễn Hữu Cảnh vào kinh lược năm 1698, đặt dinh Phiên Trấn – Trấn Biên ở phương Nam.',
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
        cx: 234,
        cy: 282,
        lx: 284,
        ly: 264,
        align: 'right',
        detail: 'Trung tâm Đàng Trong và kinh đô Bắc Bình Vương – Hoàng đế Quang Trung.',
      },
      {
        id: 'quy-nhon-nt',
        name: 'Quy Nhơn',
        cx: 298,
        cy: 366,
        lx: 320,
        ly: 364,
        align: 'right',
        detail: 'Đất căn bản của phong trào Tây Sơn (thành Hoàng Đế / Đồ Bàn).',
      },
      {
        id: 'gia-dinh-nt',
        name: 'Gia Định (Sài Gòn)',
        cx: 210,
        cy: 508,
        lx: 10,
        ly: 482,
        align: 'left',
        detail: 'Trung tâm trù phú đồng bằng Nam Bộ, chứng kiến chiến thắng Rạch Gầm – Xoài Mút (1785).',
      },
      {
        id: 'ha-tien-nt',
        name: 'Hà Tiên – Mũi Cà Mau',
        svgLines: ['Hà Tiên –', 'Mũi Cà Mau'],
        cx: 146,
        cy: 532,
        lx: 10,
        ly: 544,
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
        lx: 10,
        ly: 86,
        align: 'left',
        detail: 'Nơi Nguyễn Tri Phương (1873) và Hoàng Diệu (1882) tuẫn tiết giữ thành Hà Nội.',
      },
      {
        id: 'kinh-do-hue',
        name: 'Trung Kỳ – Kinh đô Huế',
        cx: 234,
        cy: 282,
        lx: 274,
        ly: 264,
        align: 'right',
        detail: 'Kinh đô triều Nguyễn (1802–1945) và nơi ban Chiếu Cần Vương năm 1885.',
      },
      {
        id: 'da-nang-1858',
        name: 'Cửa biển Đà Nẵng (1858)',
        cx: 256,
        cy: 308,
        lx: 10,
        ly: 312,
        align: 'left',
        sinceYear: 1858,
        detail: 'Nơi liên quân Pháp – Tây Ban Nha nổ súng mở đầu cuộc xâm lược (1858).',
      },
      {
        id: 'nam-ky',
        name: 'Nam Kỳ (Sài Gòn – Lục Tỉnh)',
        svgLines: ['Nam Kỳ', '(Sài Gòn – Lục Tỉnh)'],
        cx: 206,
        cy: 512,
        lx: 10,
        ly: 512,
        align: 'left',
        detail: 'Vùng đồng bằng Nam Bộ trù phú; từ 1862–1867 sáu tỉnh bị Pháp chiếm làm thuộc địa.',
      },
    ],
  },
};

interface TerritoryEvolutionMapProps {
  activeStage: MapStageId;
  asOfYear?: number;
  instanceId?: string;
}

export function TerritoryEvolutionMap({
  activeStage,
  asOfYear,
  instanceId,
}: TerritoryEvolutionMapProps) {
  const reactUid = useId().replace(/:/g, '');
  const uid = instanceId ?? reactUid;

  const [selectedStage, setSelectedStage] = useState<MapStageId | null>(null);
  const [activeMarkerId, setActiveMarkerId] = useState<string | null>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    setSelectedStage(null);
    setActiveMarkerId(null);
  }, [activeStage, asOfYear]);

  const stageKey = selectedStage ?? activeStage;
  const stage = STAGES[stageKey] ?? STAGES['van-lang'];
  const stageIndex = STAGE_ORDER.indexOf(stageKey);
  const prevStageKey = stageIndex > 0 ? STAGE_ORDER[stageIndex - 1] : null;

  // Apply scene temporal filter only when user is viewing the scene's own default stage
  const effectiveAsOfYear = selectedStage === null ? asOfYear : undefined;
  const isUnifiedDaiNam =
    stageKey === 'dai-nam-ba-ky' &&
    effectiveAsOfYear !== undefined &&
    effectiveAsOfYear < 1858;

  const visibleMarkers = useMemo(() => {
    if (effectiveAsOfYear === undefined) return stage.markers;
    const filtered = stage.markers.filter(
      (m) => m.sinceYear === undefined || m.sinceYear <= effectiveAsOfYear,
    );
    const list = filtered.length > 0 ? filtered : stage.markers;
    if (!isUnifiedDaiNam) return list;
    const isBeforeProvinceReform = (effectiveAsOfYear ?? 9999) <= 1831;
    return list.map((m) => {
      if (m.id === 'bac-ky') {
        return {
          ...m,
          name: isBeforeProvinceReform ? 'Bắc Thành (Hà Nội)' : 'Hà Nội & Bắc Hà',
          detail: isBeforeProvinceReform
            ? 'Trung tâm hành chính phía Bắc triều Gia Long, trực thuộc Kinh đô Huế.'
            : 'Trung tâm phía Bắc triều Nguyễn sau cuộc cải cách hành chính chia 31 tỉnh năm 1831.',
        };
      }
      if (m.id === 'kinh-do-hue') {
        return {
          ...m,
          name: 'Kinh đô Huế (Phú Xuân)',
          detail:
            'Kinh đô triều Nguyễn thống nhất toàn cõi; triều Minh Mệnh đổi quốc hiệu thành Đại Nam (1838).',
        };
      }
      if (m.id === 'nam-ky') {
        return {
          ...m,
          name: isBeforeProvinceReform ? 'Gia Định Thành (Nam Bộ)' : 'Lục Tỉnh (Gia Định)',
          svgLines: [isBeforeProvinceReform ? 'Gia Định Thành' : 'Lục Tỉnh', '(vùng Nam Bộ)'] as [string, string],
          detail:
            'Vùng đồng bằng Nam Bộ trù phú thuộc triều Nguyễn quản lý trực tiếp trước biến cố 1858.',
        };
      }
      return m;
    });
  }, [stage.markers, effectiveAsOfYear, isUnifiedDaiNam]);

  const selectedMarker =
    visibleMarkers.find((m) => m.id === activeMarkerId) ?? visibleMarkers[0];

  const headingLabel = isUnifiedDaiNam
    ? `Đại Nam Thống Nhất (tính đến ${effectiveAsOfYear})`
    : effectiveAsOfYear !== undefined
      ? `${stage.label} (mốc ${effectiveAsOfYear})`
      : stage.label;

  const yearsBadge =
    effectiveAsOfYear !== undefined
      ? `Mốc ${effectiveAsOfYear}`
      : stage.years;

  const stageDescription = isUnifiedDaiNam
    ? effectiveAsOfYear && effectiveAsOfYear <= 1820
      ? 'Vua Gia Long thống nhất toàn cõi từ Lạng Sơn tới Hà Tiên, định quốc hiệu Việt Nam (1804) và đóng đô tại Kinh thành Huế.'
      : 'Triều Minh Mệnh chia cả nước làm 31 tỉnh (1831), đổi quốc hiệu thành Đại Nam (1838), khẳng định chủ quyền đất liền và hai quần đảo Hoàng Sa – Trường Sa.'
    : stage.description;

  const showChiemThanh =
    stageKey === 'van-lang' ||
    stageKey === 'au-lac' ||
    stageKey === 'bac-thuoc' ||
    stageKey === 'dai-viet' ||
    stageKey === 'hong-duc-1471';
  const showChanLap =
    stageKey !== 'nam-tien-gia-dinh' && stageKey !== 'dai-nam-ba-ky';

  const activeTabId = `map-tab-${uid}-${stageKey}`;
  const panelId = `map-panel-${uid}`;

  const handleStageKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowRight') nextIdx = (idx + 1) % STAGE_ORDER.length;
    else if (e.key === 'ArrowLeft')
      nextIdx = (idx - 1 + STAGE_ORDER.length) % STAGE_ORDER.length;
    else if (e.key === 'Home') nextIdx = 0;
    else if (e.key === 'End') nextIdx = STAGE_ORDER.length - 1;

    if (nextIdx !== null) {
      e.preventDefault();
      const nextKey = STAGE_ORDER[nextIdx];
      setSelectedStage(nextKey === activeStage ? null : nextKey);
      setActiveMarkerId(null);
      tabRefs.current[nextKey]?.focus();
    }
  };

  return (
    <div className="flex flex-col gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2.5 sm:p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2">
        <div className="flex items-center gap-2">
          <Compass
            className="h-4 w-4 shrink-0 text-[var(--accent-cinnabar)]"
            strokeWidth={1.5}
          />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Bản Đồ Địa Lý &amp; Cương Vực: {headingLabel}
          </span>
        </div>
        <span className="tabular-nums text-xs font-semibold text-[var(--accent-bronze)]">
          {yearsBadge}
        </span>
      </div>

      {/* 8 nút mốc: 1 hàng cuộn ngang gọn trên iPhone để Hoàng Sa & Trường Sa luôn hiện trọn màn hình đầu */}
      <div
        className="flex flex-nowrap gap-1.5 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0"
        role="tablist"
        aria-label="Chọn giai đoạn bản đồ"
      >
        {STAGE_ORDER.map((key, idx) => {
          const item = STAGES[key];
          const isActive = key === stageKey;
          return (
            <button
              key={key}
              ref={(el) => {
                tabRefs.current[key] = el;
              }}
              id={`map-tab-${uid}-${key}`}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={panelId}
              tabIndex={isActive ? 0 : -1}
              data-testid={`map-stage-${key}`}
              onKeyDown={(e) => handleStageKeyDown(e, idx)}
              onClick={() => {
                setSelectedStage(key === activeStage ? null : key);
                setActiveMarkerId(null);
              }}
              className={`touch-target-44 shrink-0 whitespace-nowrap min-h-[44px] md:min-h-[32px] rounded-[4px] border px-2.5 py-1 text-xs font-medium transition-colors ${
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

      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={activeTabId}
        className="grid gap-3 md:grid-cols-12 md:items-center"
      >
        <div className="md:col-span-7">
          <div className="relative mx-auto aspect-[3/4] w-full max-w-[360px] md:max-w-[clamp(290px,42dvh,380px)] overflow-hidden rounded-[4px] border border-[var(--border-subtle)] bg-[var(--map-water)]">
            <img
              src={withBasePath('/images/maps/vietnam-relief-base.webp')}
              alt="Bản đồ địa hình cổ Việt Nam"
              width={600}
              height={800}
              loading="eager"
              fetchPriority="low"
              decoding="async"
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
              role="group"
              aria-label={`Lớp cương vực ${headingLabel} trên bản đồ địa hình Việt Nam`}
            >
              <defs>
                {/* Mặt nạ đường bờ biển đất liền khớp nền địa hình (chống tràn ra Vịnh Bắc Bộ / Biển Đông) */}
                <clipPath id={`mainland-clip-${uid}`}>
                  <path d={MAINLAND_CLIP_PATH} />
                </clipPath>

                {/* Hoa văn gạch chéo phân biệt vùng chính trị thân thiện mù màu */}
                <pattern
                  id={`hatch-polity-b-${uid}`}
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(45)"
                >
                  <line
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="8"
                    stroke="var(--map-polity-b)"
                    strokeWidth="1.6"
                    strokeOpacity="0.45"
                  />
                </pattern>
              </defs>

              {/* Lưới kinh vĩ độ cổ mờ */}
              <g
                stroke="var(--ink-primary)"
                strokeOpacity="0.11"
                strokeWidth="0.7"
                strokeDasharray="3 4"
              >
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
              <g transform="translate(432, 46)" opacity="0.82">
                <circle
                  cx="0"
                  cy="0"
                  r="16"
                  fill="var(--bg-elevated)"
                  fillOpacity="0.88"
                  stroke="var(--accent-bronze)"
                  strokeWidth="1"
                />
                <polygon
                  points="0,-13 3,-3 0,-5 -3,-3"
                  fill="var(--accent-cinnabar)"
                />
                <polygon
                  points="0,13 3,3 0,5 -3,3"
                  fill="var(--ink-secondary)"
                />
                <line
                  x1="-11"
                  y1="0"
                  x2="11"
                  y2="0"
                  stroke="var(--accent-bronze)"
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="-19"
                  textAnchor="middle"
                  fontSize="10"
                  fontWeight="700"
                  fill="var(--ink-primary)"
                >
                  B
                </text>
              </g>

              {/* Lớp cương vực cắt khớp đường bờ biển đất liền */}
              <g clipPath={`url(#mainland-clip-${uid})`}>
                {/* Đường viền đứt nét mờ của mốc liền trước để thấy phần lãnh thổ mở rộng */}
                {prevStageKey && (
                  <path
                    d={STAGE_OUTLINE_PATHS[prevStageKey]}
                    fill="none"
                    stroke="var(--ink-secondary)"
                    strokeOpacity="0.48"
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                )}

                {/* 1. Văn Lang */}
                <path
                  d={STAGE_OUTLINE_PATHS['van-lang']}
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.2"
                  style={{
                    opacity: stageKey === 'van-lang' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                />

                {/* 2. Âu Lạc */}
                <path
                  d={STAGE_OUTLINE_PATHS['au-lac']}
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.2"
                  style={{
                    opacity: stageKey === 'au-lac' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                />

                {/* 3. Bắc Thuộc */}
                <path
                  d={STAGE_OUTLINE_PATHS['bac-thuoc']}
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.2"
                  strokeDasharray="6 4"
                  style={{
                    opacity: stageKey === 'bac-thuoc' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                />

                {/* 4. Đại Việt Lý – Trần */}
                <path
                  d={STAGE_OUTLINE_PATHS['dai-viet']}
                  fill="var(--map-territory)"
                  stroke="var(--map-territory-stroke)"
                  strokeWidth="2.4"
                  style={{
                    opacity: stageKey === 'dai-viet' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                />

                {/* 5. Đại Việt thời Hồng Đức (1471) tới Quảng Nam – Đèo Cù Mông */}
                <g
                  style={{
                    opacity: stageKey === 'hong-duc-1471' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                >
                  <path
                    d={STAGE_OUTLINE_PATHS['hong-duc-1471']}
                    fill="var(--map-territory)"
                    stroke="var(--map-territory-stroke)"
                    strokeWidth="2.4"
                  />
                  {/* Mốc đèo Cù Mông */}
                  <line
                    x1="272"
                    y1="381"
                    x2="310"
                    y2="376"
                    stroke="var(--accent-cinnabar)"
                    strokeWidth="2.2"
                    strokeDasharray="4 3"
                  />
                </g>

                {/* 6. Trịnh – Nguyễn Phân Tranh (dùng token chính trị trung tính + gạch chéo, không dùng --tactic-enemy) */}
                <g
                  style={{
                    opacity: stageKey === 'trinh-nguyen' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                >
                  {/* Đàng Ngoài (Bắc -> Sông Gianh) */}
                  <path
                    d="M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 214 218 236 L 178 236 Q 144 182 88 124 Q 50 92 52 50 Z"
                    fill="var(--map-polity-b)"
                    fillOpacity="0.24"
                    stroke="var(--map-polity-b)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M 52 50 Q 162 22 258 64 Q 266 114 238 162 Q 208 214 218 236 L 178 236 Q 144 182 88 124 Q 50 92 52 50 Z"
                    fill={`url(#hatch-polity-b-${uid})`}
                  />
                  {/* Đàng Trong (Sông Gianh -> Nam Bộ; mốc 1600 dừng ở Thuận Quảng – Phú Yên) */}
                  <path
                    d={
                      effectiveAsOfYear !== undefined && effectiveAsOfYear < 1698
                        ? 'M 178 240 L 218 240 Q 242 276 268 308 Q 290 344 310 388 L 266 392 Q 248 346 226 300 Q 202 268 178 240 Z'
                        : 'M 180 242 L 222 242 Q 246 276 266 304 Q 290 340 314 374 Q 322 414 306 458 Q 272 496 226 516 Q 194 532 164 522 Q 180 492 214 480 Q 254 468 264 432 Q 268 380 250 326 Q 222 280 180 242 Z'
                    }
                    fill="var(--map-polity-a)"
                    fillOpacity="0.22"
                    stroke="var(--map-polity-a)"
                    strokeWidth="2.2"
                  />
                  {/* Sông Gianh & Lũy Thầy */}
                  <path
                    d="M 174 237 Q 196 234 218 238"
                    fill="none"
                    stroke="var(--tactic-river)"
                    strokeWidth="2.8"
                  />
                  <path
                    d="M 192 245 L 222 243"
                    fill="none"
                    stroke="var(--accent-cinnabar)"
                    strokeWidth="2.4"
                    strokeDasharray="3 2"
                  />
                </g>

                {/* 7. Nam Tiến hoàn chỉnh tới Gia Định – Hà Tiên */}
                <g
                  style={{
                    opacity: stageKey === 'nam-tien-gia-dinh' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                >
                  <path
                    d={STAGE_OUTLINE_PATHS['nam-tien-gia-dinh']}
                    fill="var(--map-territory)"
                    stroke="var(--map-territory-stroke)"
                    strokeWidth="2.4"
                  />
                </g>

                {/* 8. Đại Nam (thống nhất khi asOfYear < 1858; chia Ba Kỳ từ 1858+) */}
                <g
                  style={{
                    opacity: stageKey === 'dai-nam-ba-ky' ? 1 : 0,
                    transition: 'opacity 320ms ease',
                  }}
                >
                  {isUnifiedDaiNam ? (
                    <path
                      d={STAGE_OUTLINE_PATHS['dai-nam-ba-ky']}
                      fill="var(--map-polity-a)"
                      fillOpacity="0.24"
                      stroke="var(--map-polity-a)"
                      strokeWidth="2.4"
                    />
                  ) : (
                    <>
                      {/* Bắc Kỳ */}
                      <path
                        d="M 52 50 Q 162 22 258 64 Q 266 114 238 154 L 146 154 Q 100 132 52 50 Z"
                        fill="var(--map-polity-b)"
                        fillOpacity="0.24"
                        stroke="var(--map-polity-b)"
                        strokeWidth="2"
                      />
                      <path
                        d="M 52 50 Q 162 22 258 64 Q 266 114 238 154 L 146 154 Q 100 132 52 50 Z"
                        fill={`url(#hatch-polity-b-${uid})`}
                      />
                      {/* Trung Kỳ */}
                      <path
                        d="M 146 154 L 238 154 Q 208 216 250 280 Q 276 312 312 374 Q 324 418 302 464 L 274 484 L 222 466 Q 248 390 232 308 Q 196 244 146 154 Z"
                        fill="var(--map-polity-a)"
                        fillOpacity="0.22"
                        stroke="var(--map-polity-a)"
                        strokeWidth="2"
                      />
                      {/* Nam Kỳ */}
                      <path
                        d="M 274 484 L 222 466 Q 194 494 140 526 Q 134 566 144 596 Q 178 564 218 526 Q 252 504 274 484 Z"
                        fill="var(--map-polity-c)"
                        fillOpacity="0.28"
                        stroke="var(--map-polity-c)"
                        strokeWidth="2"
                      />
                      {/* Đường phân chia Ba Kỳ */}
                      <line
                        x1="146"
                        y1="154"
                        x2="240"
                        y2="154"
                        stroke="var(--accent-cinnabar)"
                        strokeWidth="1.8"
                        strokeDasharray="5 3"
                      />
                      <line
                        x1="220"
                        y1="466"
                        x2="278"
                        y2="486"
                        stroke="var(--accent-cinnabar)"
                        strokeWidth="1.8"
                        strokeDasharray="5 3"
                      />
                    </>
                  )}
                </g>
              </g>

              {/* Tuyến hải trình Đội Hoàng Sa – Đội Bắc Hải (nằm ngoài clip đất liền) */}
              {stageKey === 'nam-tien-gia-dinh' && (
                <g opacity="0.88">
                  <path
                    d="M 258 308 Q 332 296 392 302"
                    fill="none"
                    stroke="var(--accent-bronze)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 294 466 Q 368 482 426 516"
                    fill="none"
                    stroke="var(--accent-bronze)"
                    strokeWidth="1.6"
                    strokeDasharray="4 4"
                  />
                </g>
              )}

              {/* Nhãn mờ các xứ láng giềng theo giai đoạn lịch sử (AUD-029) */}
              <g
                fontSize="10.5"
                fontStyle="italic"
                fontWeight="500"
                fill="var(--ink-secondary)"
                opacity="0.72"
                style={{
                  fontFamily: 'var(--font-serif), Newsreader, Georgia, serif',
                }}
              >
                <text x="86" y="272">
                  Ai Lao
                </text>
                {showChiemThanh && (
                  <text x="242" y="424">
                    Chiêm Thành
                  </text>
                )}
                {showChanLap && (
                  <text x="96" y="456">
                    Chân Lạp
                  </text>
                )}
              </g>

              {/* Nhãn Biển Đông & Hai Quần Đảo Hoàng Sa - Trường Sa (cỡ chữ rõ nét & chấm đảo lớn hơn) */}
              <text
                x="312"
                y="196"
                fontSize="12.5"
                fontStyle="italic"
                fontWeight="600"
                fill="var(--ink-primary)"
                style={{
                  fontFamily: 'var(--font-serif), Newsreader, Georgia, serif',
                  paintOrder: 'stroke',
                  stroke: 'var(--bg-elevated)',
                  strokeWidth: '2.5px',
                  strokeLinejoin: 'round',
                }}
              >
                Biển Đông
              </text>
              <g>
                <circle cx="392" cy="296" r="3.2" fill="var(--accent-cinnabar)" />
                <circle cx="406" cy="303" r="3.2" fill="var(--accent-cinnabar)" />
                <circle cx="399" cy="311" r="3.2" fill="var(--accent-cinnabar)" />
                <rect
                  x="324"
                  y="320"
                  width="144"
                  height="23"
                  rx="3"
                  fill="var(--bg-elevated)"
                  fillOpacity="0.95"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.9"
                />
                <text
                  x="396"
                  y="335.5"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--ink-primary)"
                >
                  Quần đảo Hoàng Sa
                </text>
              </g>
              <g>
                <circle cx="434" cy="524" r="3.2" fill="var(--accent-cinnabar)" />
                <circle cx="448" cy="532" r="3.2" fill="var(--accent-cinnabar)" />
                <circle cx="439" cy="542" r="3.2" fill="var(--accent-cinnabar)" />
                <rect
                  x="320"
                  y="488"
                  width="148"
                  height="23"
                  rx="3"
                  fill="var(--bg-elevated)"
                  fillOpacity="0.95"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.9"
                />
                <text
                  x="394"
                  y="503.5"
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="600"
                  fill="var(--ink-primary)"
                >
                  Quần đảo Trường Sa
                </text>
              </g>

              {/* Thước tỉ lệ 100 km (góc dưới trái) */}
              <g transform="translate(14, 602)" aria-hidden="true">
                <rect
                  x="0"
                  y="0"
                  width="92"
                  height="24"
                  rx="3"
                  fill="var(--bg-elevated)"
                  fillOpacity="0.9"
                  stroke="var(--border-subtle)"
                  strokeWidth="0.8"
                />
                <line
                  x1="10"
                  y1="16"
                  x2="58"
                  y2="16"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.6"
                />
                <line
                  x1="10"
                  y1="12"
                  x2="10"
                  y2="18"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.4"
                />
                <line
                  x1="58"
                  y1="12"
                  x2="58"
                  y2="18"
                  stroke="var(--ink-primary)"
                  strokeWidth="1.4"
                />
                <text
                  x="63"
                  y="18"
                  fontSize="9.5"
                  fontWeight="600"
                  fill="var(--ink-primary)"
                >
                  100 km
                </text>
              </g>

              {/* Điểm mốc địa danh với leader-line, hỗ trợ bàn phím & nhãn nền đặc không đè chấm mốc */}
              {visibleMarkers.map((marker) => {
                const isSelected = selectedMarker?.id === marker.id;
                const isTwoLine = Boolean(marker.svgLines);
                const maxLineChars = marker.svgLines
                  ? Math.max(marker.svgLines[0].length, marker.svgLines[1].length)
                  : marker.name.length;
                const boxW = Math.max(96, Math.round(maxLineChars * 7.1 + 18));
                const boxH = isTwoLine ? 34 : 25;
                const boxX =
                  marker.align === 'left'
                    ? Math.max(8, marker.lx)
                    : Math.min(marker.lx, 472 - boxW);
                const anchorX = marker.align === 'left' ? boxX + boxW : boxX;
                const anchorY = marker.ly + boxH / 2;

                return (
                  <g
                    key={marker.id}
                    role="button"
                    tabIndex={0}
                    aria-label={`Chọn địa danh ${marker.name}`}
                    className="cursor-pointer focus:outline-none"
                    onClick={() => setActiveMarkerId(marker.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveMarkerId(marker.id);
                      }
                    }}
                  >
                    <line
                      x1={marker.cx}
                      y1={marker.cy}
                      x2={anchorX}
                      y2={anchorY}
                      stroke={
                        isSelected
                          ? 'var(--accent-cinnabar)'
                          : 'var(--ink-secondary)'
                      }
                      strokeWidth={isSelected ? '1.8' : '1.2'}
                    />
                    <circle
                      cx={marker.cx}
                      cy={marker.cy}
                      r={isSelected ? 7 : 5.5}
                      fill={
                        isSelected
                          ? 'var(--accent-cinnabar)'
                          : 'var(--bg-elevated)'
                      }
                      stroke="var(--accent-cinnabar)"
                      strokeWidth="2"
                    />
                    <rect
                      x={boxX}
                      y={marker.ly}
                      width={boxW}
                      height={boxH}
                      rx="3.5"
                      fill="var(--bg-elevated)"
                      fillOpacity="0.97"
                      stroke={
                        isSelected
                          ? 'var(--accent-cinnabar)'
                          : 'var(--border-subtle)'
                      }
                      strokeWidth={isSelected ? '1.6' : '1'}
                    />
                    {marker.svgLines ? (
                      <text
                        x={boxX + boxW / 2}
                        y={marker.ly + 14}
                        textAnchor="middle"
                        fontSize="11"
                        fontWeight={isSelected ? '700' : '600'}
                        fill="var(--ink-primary)"
                      >
                        <tspan x={boxX + boxW / 2}>{marker.svgLines[0]}</tspan>
                        <tspan x={boxX + boxW / 2} dy="13">
                          {marker.svgLines[1]}
                        </tspan>
                      </text>
                    ) : (
                      <text
                        x={boxX + boxW / 2}
                        y={marker.ly + 16.5}
                        textAnchor="middle"
                        fontSize="11.5"
                        fontWeight={isSelected ? '700' : '600'}
                        fill="var(--ink-primary)"
                      >
                        {marker.name}
                      </text>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Chú giải màu chính trị trung tính cho các mốc phân vùng (AUD-026) */}
          {(stageKey === 'trinh-nguyen' ||
            (stageKey === 'dai-nam-ba-ky' && !isUnifiedDaiNam)) && (
            <div className="mx-auto mt-2 flex max-w-[380px] flex-wrap items-center justify-center gap-x-3 gap-y-1 rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-xs text-[var(--ink-secondary)]">
              {stageKey === 'trinh-nguyen' ? (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--map-polity-b)',
                        backgroundImage:
                          'repeating-linear-gradient(45deg, transparent, transparent 2px, var(--map-polity-b) 2px, var(--map-polity-b) 3.5px)',
                      }}
                      aria-hidden="true"
                    />
                    Đàng Ngoài (Lê – Trịnh)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--map-polity-a)',
                        backgroundColor: 'var(--map-polity-a)',
                        opacity: 0.45,
                      }}
                      aria-hidden="true"
                    />
                    Đàng Trong (Chúa Nguyễn)
                  </span>
                </>
              ) : (
                <>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--map-polity-b)',
                        backgroundImage:
                          'repeating-linear-gradient(45deg, transparent, transparent 2px, var(--map-polity-b) 2px, var(--map-polity-b) 3.5px)',
                      }}
                      aria-hidden="true"
                    />
                    Bắc Kỳ (Bảo hộ)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--map-polity-a)',
                        backgroundColor: 'var(--map-polity-a)',
                        opacity: 0.45,
                      }}
                      aria-hidden="true"
                    />
                    Trung Kỳ (Bảo hộ)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      className="h-3 w-3 rounded-[2px] border"
                      style={{
                        borderColor: 'var(--map-polity-c)',
                        backgroundColor: 'var(--map-polity-c)',
                        opacity: 0.5,
                      }}
                      aria-hidden="true"
                    />
                    Nam Kỳ (Thuộc địa)
                  </span>
                </>
              )}
            </div>
          )}
        </div>

        <div className="space-y-2.5 md:col-span-5">
          <div className="rounded-[4px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-3">
            <div className="text-xs font-semibold text-[var(--accent-bronze)]">
              Quốc hiệu
            </div>
            <div className="mt-0.5 text-sm font-semibold text-[var(--ink-primary)]">
              {stage.nationalTitle}
            </div>
            <div className="mt-2 text-xs font-semibold text-[var(--accent-bronze)]">
              Trung tâm / Kinh đô
            </div>
            <div className="mt-0.5 text-sm text-[var(--ink-primary)]">
              {stage.capital}
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {stageDescription}
            </p>
          </div>

          {selectedMarker && (
            <div className="rounded-[4px] border border-[var(--accent-cinnabar)] bg-[var(--bg-elevated)] p-3">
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
