import type { BattleTacticData, DynastyRecord, HistoricalEntity } from './types';

export const HISTORICAL_ENTITIES: Record<string, HistoricalEntity> = {
  'kinh-duong-vuong': {
    id: 'kinh-duong-vuong',
    name: 'Kinh Dương Vương & Lạc Long Quân',
    title: 'Thủy tổ họ Hồng Bàng — Nước Xích Quỷ & Văn Lang',
    era: 'Thượng Cổ Thời Đại',
    years: 'Khoảng 2879 – 258 TCN',
    roleSummary:
      'Người mở đầu truyền thuyết dựng nước: từ Kinh Dương Vương (Lộc Tục) đến Lạc Long Quân – Âu Cơ và các đời Hùng Vương đóng đô ở Phong Châu.',
    highlights: [
      'Quốc hiệu đầu tiên theo tục truyền là Xích Quỷ, sau đổi là Văn Lang chia làm 15 bộ.',
      'Đặt nền tảng quan chế Lạc hầu, Lạc tướng và phong tục thuần hậu ở châu thổ sông Hồng.',
      'Trần Trọng Kim nhấn mạnh cần phân biệt chuyện hoang đường với tinh thần tìm cội nguồn vẻ vang của dân tộc.',
    ],
    quote:
      'Nay được trăm con thì nhà người đem 50 đứa lên núi, còn 50 đứa ta đem xuống bể Nam Hải.',
    sourcePage: 8,
    citationLabel: 'Phần I, Chương I · tr. 8',
  },
  'an-duong-vuong': {
    id: 'an-duong-vuong',
    name: 'An Dương Vương (Thục Phán)',
    title: 'Vua nước Âu Lạc — Người xây thành Cổ Loa',
    era: 'Thượng Cổ Thời Đại',
    years: '257 – 207 TCN',
    roleSummary:
      'Hợp nhất vùng đất cũ của Văn Lang lập nên nước Âu Lạc, dựng kinh đô Phong Khê với tòa thành xoáy trôn ốc Cổ Loa kiên cố bậc nhất cổ sử.',
    highlights: [
      'Cải quốc hiệu thành Âu Lạc, dời trung tâm quyền lực từ vùng đồi trung du xuống đồng bằng Phong Khê (Đông Anh).',
      'Xây Loa Thành năm 255 TCN với các vòng thành đất đắp xoáy trôn ốc kết hợp hào nước phòng thủ.',
      'Chủ quan trước mưu kế hòa thân của Triệu Đà dẫn tới sự sụp đổ của Âu Lạc năm 207 TCN.',
    ],
    quote:
      'Thành ấy cao và từ ngoài vào thì xoáy trôn ốc, cho nên mới gọi là Loa Thành. Hiện nay còn dấu tích ở làng Cổ Loa.',
    sourcePage: 10,
    citationLabel: 'Phần I, Chương II · tr. 10',
  },
  'ngo-quyen': {
    id: 'ngo-quyen',
    name: 'Tiền Ngô Vương (Ngô Quyền)',
    title: 'Người mở kỷ nguyên Tự Chủ trên sông Bạch Đằng',
    era: 'Chuyển giao Bắc Thuộc → Tự Chủ',
    years: '898 – 944 (Trị vì 939 – 944)',
    roleSummary:
      'Tướng tài của Dương Diên Nghệ, người làng Đường Lâm. Năm 938, ông dùng kế cắm cọc gỗ bịt sắt dưới lòng sông Bạch Đằng tiêu diệt thủy quân Nam Hán và thái tử Hoằng Tháo.',
    highlights: [
      'Đoạt lại nền tự chủ sau 1.050 năm Bắc thuộc tính từ thời Hán Vũ Đế.',
      'Năm Kỷ Hợi 939 xưng vương, đóng đô ở Cổ Loa, định triều nghi và quan chế.',
      'Mở đường cho các triều Đinh, Tiền Lê, Lý, Trần nối tiếp xây dựng quốc gia độc lập lâu dài.',
    ],
    quote:
      'Nhờ có tay Ngô Quyền, nước Nam ta mới cởi được ách Bắc thuộc hơn một nghìn năm, và mở đường cho Đinh, Lê, Lý, Trần, về sau này được tự chủ ở cõi Nam vậy.',
    sourcePage: 29,
    citationLabel: 'Phần II, Chương V · tr. 29',
  },
  'ly-thai-to': {
    id: 'ly-thai-to',
    name: 'Lý Thái Tổ (Lý Công Uẩn)',
    title: 'Vị vua khai sáng triều Lý & Kinh đô Thăng Long',
    era: 'Tự Chủ Thời Đại',
    years: '974 – 1028 (Trị vì 1009 – 1028)',
    roleSummary:
      'Từ chức Tả thân vệ Điện tiền Chỉ huy sứ triều Tiền Lê, được Đào Cam Mộc và thiền sư Vạn Hạnh phò tá lên ngôi, thực hiện cuộc dời đô lịch sử năm 1010.',
    highlights: [
      'Nhận thấy Hoa Lư chật hẹp, quyết định dời đô ra La Thành vào tháng 7 năm Thuận Thiên nguyên niên (1010).',
      'Thấy điềm rồng vàng bay lên bèn đổi tên Đại La thành Thăng Long thành.',
      'Mở ra triều đại nhà Lý kéo dài hơn hai thế kỷ ổn định, văn hiến và giữ vững biên cương.',
    ],
    quote:
      'Thái-tổ thấy đất Hoa-lư chật-hẹp không có thể mở-mang ra làm chỗ đô-hội được, bèn định dời đô về La-thành.',
    sourcePage: 39,
    citationLabel: 'Phần III, Chương IV · tr. 39',
  },
  'tran-quoc-tuan': {
    id: 'tran-quoc-tuan',
    name: 'Hưng Đạo Vương (Trần Quốc Tuấn)',
    title: 'Quốc công Tiết chế thống lĩnh quân dân kháng Nguyên-Mông',
    era: 'Tự Chủ Thời Đại (Nhà Trần)',
    years: '1228 – 1300',
    roleSummary:
      'Tổng chỉ huy quân đội Đại Việt trong hai cuộc kháng chiến chống đế quốc Nguyên-Mông (1285 và 1288), soạn Hịch Tướng Sĩ và trực tiếp bày trận Bạch Đằng giang.',
    highlights: [
      'Tháng 10/1283 được phong Tiết chế thống lĩnh 20 vạn quân thủy bộ hội duyệt ở Đông Bộ Đầu.',
      'Soạn Hịch Tướng Sĩ khích lệ tinh thần trung nghĩa, siết chặt kỷ luật quân đội không nhiễu dân.',
      'Chiến lược phòng ngự cơ động: rút lui bảo toàn lực lượng, cắt lương tại Vân Đồn rồi tung đòn quyết định trên sông Bạch Đằng (1288).',
    ],
    quote:
      'Các ngươi phải giữ phép-tắc, đi đâu không được nhiễu dân và phải đồng lòng hết sức đánh giặc, chớ thấy thua mà ngã lòng, chớ thấy được mà tự kiêu.',
    sourcePage: 55,
    citationLabel: 'Phần III, Chương VII · tr. 55',
  },
};

export const DYNASTY_RECORDS: DynastyRecord[] = [
  {
    id: 'nha-ngo',
    name: 'Nhà Ngô',
    nationalTitle: 'Nam Việt (Vương triều Cổ Loa)',
    capital: 'Cổ Loa',
    startYear: 939,
    endYear: 965,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Ngô Quyền xưng vương sau chiến thắng Bạch Đằng 938; cuối triều xảy ra Loạn 12 sứ quân.',
    sourcePage: 34,
  },
  {
    id: 'nha-dinh',
    name: 'Nhà Đinh',
    nationalTitle: 'Đại Cồ Việt',
    capital: 'Hoa Lư',
    startYear: 968,
    endYear: 980,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Đinh Bộ Lĩnh dẹp 12 sứ quân, xưng Hoàng đế, đặt quốc hiệu Đại Cồ Việt.',
    sourcePage: 35,
  },
  {
    id: 'nha-tien-le',
    name: 'Nhà Tiền Lê',
    nationalTitle: 'Đại Cồ Việt',
    capital: 'Hoa Lư',
    startYear: 980,
    endYear: 1009,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Lê Hoàn phá quân Tống ở Bạch Đằng & Chi Lăng (981), củng cố nền độc lập.',
    sourcePage: 37,
  },
  {
    id: 'nha-ly',
    name: 'Nhà Lý',
    nationalTitle: 'Đại Việt',
    capital: 'Thăng Long',
    startYear: 1010,
    endYear: 1225,
    periodGroup: 'thong-nhat',
    keyHighlight: '215 năm hưng thịnh: dời đô Thăng Long (1010), Lý Thường Kiệt phá Tống, lập Văn Miếu.',
    sourcePage: 38,
  },
  {
    id: 'nha-tran',
    name: 'Nhà Trần',
    nationalTitle: 'Đại Việt',
    capital: 'Thăng Long',
    startYear: 1225,
    endYear: 1400,
    periodGroup: 'thong-nhat',
    keyHighlight: '175 năm hào khí Đông A: ba lần đánh bại quân Nguyên-Mông (1258, 1285, 1288).',
    sourcePage: 48,
  },
  {
    id: 'nha-ho',
    name: 'Nhà Hồ',
    nationalTitle: 'Đại Ngu',
    capital: 'Tây Đô',
    startYear: 1400,
    endYear: 1407,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Cải cách tiền giấy và chế độ; thất bại trước quân Minh dẫn đến 20 năm Minh thuộc.',
    sourcePage: 74,
  },
  {
    id: 'hau-le-so',
    name: 'Nhà Hậu Lê (Thống Nhất)',
    nationalTitle: 'Đại Việt',
    capital: 'Đông Kinh (Thăng Long)',
    startYear: 1428,
    endYear: 1527,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Lê Thái Tổ giành lại nước sau 10 năm Lam Sơn; vua Lê Thánh Tông đưa Đại Việt tới cực thịnh.',
    sourcePage: 95,
  },
  {
    id: 'nam-bac-phan-tranh',
    name: 'Thời Kỳ Nam Bắc Phân Tranh',
    nationalTitle: 'Nhà Mạc / Lê Trung Hưng / Trịnh – Nguyễn / Tây Sơn',
    capital: 'Đông Kinh – Phú Xuân',
    startYear: 1528,
    endYear: 1802,
    periodGroup: 'phan-tranh',
    keyHighlight: '274 năm biến động phân tranh Trịnh–Nguyễn, mở cõi phương Nam và đại phá quân Thanh của Quang Trung.',
    sourcePage: 106,
  },
];

export const BATTLE_TACTICS: Record<'bach-dang-938' | 'bach-dang-1288', BattleTacticData> = {
  'bach-dang-938': {
    id: 'bach-dang-938',
    name: 'Trận Bạch Đằng Giang (938)',
    year: 938,
    commander: 'Ngô Quyền',
    opponent: 'Thủy quân Nam Hán (Hoằng Tháo)',
    location: 'Cửa sông Bạch Đằng',
    sourcePage: 29,
    citationLabel: 'Phần II, Chương V · tr. 29',
    phases: [
      {
        step: 1,
        title: 'Triều dâng — Cắm cọc & Khiêu chiến',
        tideState: 'high',
        summary:
          'Ngô Quyền sai quân lấy gỗ đầu bịt sắt nhọn cắm ngầm dưới lòng sông Bạch Đằng. Khi nước thủy triều lên ngập hết cọc, quân ta cho thuyền nhẹ ra khiêu chiến.',
        tacticalNote: 'Lợi dụng mực nước dâng che giấu hoàn toàn trận địa cọc ngầm.',
      },
      {
        step: 2,
        title: 'Nhử thủy quân Hoằng Tháo tiến sâu',
        tideState: 'falling',
        summary:
          'Thái tử Hoằng Tháo dẫn chiến thuyền Nam Hán đuổi theo quân ta vượt qua bãi cọc ngầm mà không hay biết bẫy đã giăng sẵn phía sau.',
        tacticalNote: 'Kéo giãn đội hình chiến thuyền lớn của địch vào khu vực lòng sông hẹp.',
      },
      {
        step: 3,
        title: 'Triều rút — Hồi quân đánh ập, bắt Hoằng Tháo',
        tideState: 'low',
        summary:
          'Đúng lúc nước thủy triều rút mạnh, Ngô Quyền tung đại quân đánh ập trở lại. Thuyền Nam Hán lao vào cọc gỗ thủng nát gần hết, Hoằng Tháo bị bắt sống.',
        tacticalNote: 'Chấm dứt 1.050 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ.',
      },
    ],
  },
  'bach-dang-1288': {
    id: 'bach-dang-1288',
    name: 'Đại Thắng Bạch Đằng Giang (1288)',
    year: 1288,
    commander: 'Hưng Đạo Vương Trần Quốc Tuấn',
    opponent: 'Thủy quân Nguyên-Mông (Ô Mã Nhi, Phàn Tiếp)',
    location: 'Hạ lưu sông Bạch Đằng (gần cửa biển)',
    sourcePage: 62,
    citationLabel: 'Phần III, Chương VIII · tr. 62–63',
    phases: [
      {
        step: 1,
        title: 'Cắt lương Vân Đồn — Đóng cọc thượng lưu',
        tideState: 'high',
        summary:
          'Sau khi Trần Khánh Dư phá đoàn thuyền lương ở Vân Đồn và chặn ải Lạng Sơn, Hưng Đạo Vương sai Nguyễn Khoái đi đường tắt đóng cọc gỗ nhọn bịt sắt trên sông Bạch Đằng.',
        tacticalNote: 'Thoát Hoan hết lương, buộc phải chia đường thủy cho Ô Mã Nhi rút về.',
      },
      {
        step: 2,
        title: 'Thủy triều lên — Nhử hạm đội Ô Mã Nhi',
        tideState: 'falling',
        summary:
          'Chờ lúc nước triều dâng che phủ hàng cọc, quân Đại Việt ra khiêu chiến giả thua, nhử đoàn chiến thuyền của Ô Mã Nhi và Phàn Tiếp tiến vào vùng nước hiểm.',
        tacticalNote: 'Phối hợp phục binh hai bên bờ sông Chanh, sông Rút khóa đường thoát.',
      },
      {
        step: 3,
        title: 'Triều xuống — Thuyền giặc vỡ tan, Ô Mã Nhi sa lưới',
        tideState: 'low',
        summary:
          'Nước rút phơi hàng cọc nhọn đâm thủng thuyền giặc, phục binh hai bờ đồng loạt đổ ra đánh. Thủy quân Nguyên đại bại, Ô Mã Nhi và Phàn Tiếp đều bị bắt sống.',
        tacticalNote: 'Thượng hoàng Trần Thánh Tông đề thơ: "Non sông thiên cổ vững âu vàng".',
      },
    ],
  },
};
