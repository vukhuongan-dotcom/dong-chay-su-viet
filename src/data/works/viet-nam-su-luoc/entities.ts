import type {
  BattleId,
  BattleTacticData,
  DynastyRecord,
  HistoricalEntity,
} from './types';

export const HISTORICAL_ENTITIES: Record<string, HistoricalEntity> = {
  'kinh-duong-vuong': {
    id: 'kinh-duong-vuong',
    name: 'Kinh Dương Vương & Lạc Long Quân',
    title: 'Thủy tổ họ Hồng Bàng — Nước Xích Quỷ & Văn Lang',
    era: 'Thời Đại I · Thượng Cổ',
    years: 'Khoảng 2879 – 258 TCN',
    roleSummary:
      'Người mở đầu truyền thuyết dựng nước: từ Kinh Dương Vương (Lộc Tục) đến Lạc Long Quân – Âu Cơ và 18 đời Hùng Vương đóng đô ở Phong Châu, chia nước Văn Lang thành 15 bộ.',
    highlights: [
      'Quốc hiệu đầu tiên theo tục truyền là Xích Quỷ, sau Lạc Long Quân phong con trưởng làm Hùng Vương, đặt quốc hiệu Văn Lang chia làm 15 bộ.',
      'Đặt quan chế Lạc hầu, Lạc tướng, Quan Lang, Mị Nương, Bồ Chính, mở nền văn minh châu thổ sông Hồng.',
      'Trần Trọng Kim nhắc độc giả phân biệt truyền thuyết hoang đường với ý thức tìm cội nguồn vẻ vang của dân tộc.',
    ],
    quote:
      'Lạc Long Quân bảo Âu Cơ rằng: "Ta là dòng dõi Long Quân, nhà ngươi là dòng dõi thần tiên, ăn ở lâu với nhau không được; nay được trăm con thì nhà người đem 50 đứa lên núi, còn 50 đứa ta đem xuống bể Nam Hải".',
    sourcePage: 8,
    citationLabel: 'Phần I, Chương I · tr. 8',
  },
  'an-duong-vuong': {
    id: 'an-duong-vuong',
    name: 'An Dương Vương (Thục Phán)',
    title: 'Vua nước Âu Lạc — Người xây thành Cổ Loa',
    era: 'Thời Đại I · Thượng Cổ',
    years: '257 – 207 TCN',
    roleSummary:
      'Hợp nhất Văn Lang lập nên nước Âu Lạc, dời trung tâm xuống đồng bằng Phong Khê và xây dựng Loa Thành ba vòng xoáy trôn ốc kiên cố bậc nhất cổ sử.',
    highlights: [
      'Cải quốc hiệu thành Âu Lạc, đóng đô ở Phong Khê (Đông Anh) — bước chuyển từ trung du xuống đồng bằng.',
      'Năm 255 TCN xây Loa Thành cao rộng, từ ngoài vào xoáy trôn ốc gắn với truyền thuyết nỏ thần Kim Quy.',
      'Chủ quan trước mưu kế hòa thân của Triệu Đà dẫn tới biến cố mất Âu Lạc năm 208–207 TCN.',
    ],
    quote:
      'Hai năm sau là năm bính ngọ (255 trước Tây Lịch), An Dương Vương xây Loa Thành. Thành ấy cao và từ ngoài vào thì xoáy trôn ốc, cho nên mới gọi là Loa Thành.',
    sourcePage: 10,
    citationLabel: 'Phần I, Chương II · tr. 10',
  },
  'trieu-vu-vuong': {
    id: 'trieu-vu-vuong',
    name: 'Triệu Vũ Vương (Triệu Đà)',
    title: 'Người lập nước Nam Việt ở Phiên Ngung',
    era: 'Thời Đại I · Thượng Cổ',
    years: '207 – 137 TCN',
    roleSummary:
      'Quan úy quận Nam Hải nhân buổi nhà Tần suy yếu đã sáp nhập Âu Lạc, lập nước Nam Việt đóng đô tại Phiên Ngung, giữ thế tự chủ trước nhà Tây Hán suốt hơn 70 năm.',
    highlights: [
      'Năm 207 TCN đánh bại An Dương Vương, sáp nhập Âu Lạc vào Nam Hải lập quốc hiệu Nam Việt.',
      'Từng xưng Nam Việt Hoàng đế đối trọng với Lữ Hậu, sau hòa hiếu với Hán Văn Đế để giữ yên cõi Nam.',
      'Góp phần đưa thiết chế, luật lệ và văn tự phương Bắc truyền sâu vào đất Giao Chỉ.',
    ],
    quote:
      'Triệu Đà đánh được An-dương-vương rồi, sáp-nhập nước Âu-lạc vào quận Nam-hải, lập thành một nước gọi là Nam-Việt, tự xưng làm vua, tức là Vũ-vương, đóng đô ở Phiên-ngung, gần thành Quảng-châu bây giờ.',
    sourcePage: 14,
    citationLabel: 'Phần I, Chương IV · tr. 14',
  },
  'trung-nu-vuong': {
    id: 'trung-nu-vuong',
    name: 'Trưng Nữ Vương (Trưng Trắc & Trưng Nhị)',
    title: 'Hai vị nữ anh hùng đầu tiên dựng nền tự chủ',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '40 – 43',
    roleSummary:
      'Con gái Lạc tướng huyện Mê Linh, phất cờ khởi nghĩa năm 40 đánh đuổi thái thú Tô Định, thu phục 65 thành trì từ Giao Chỉ đến Cửu Chân, Nhật Nam và Hợp Phố.',
    highlights: [
      'Nổi dậy báo thù nhà nợ nước sau khi Tô Định giết Thi Sách, đánh bật chính quyền Đông Hán.',
      'Xưng vương, đóng đô tại Mê Linh, giữ nền độc lập suốt ba năm khiến triều Hán lo sợ.',
      'Khi thế cô trước danh tướng Mã Viện ở Lãng Bạc – Cẩm Khê, hai bà tuẫn tiết trên sông Hát Giang ngày mồng 6 tháng 2 năm Quý Mão (43).',
    ],
    quote:
      'Hai bà họ Trưng làm vua được 3 năm, nhưng lấy cái tài-trí người đàn bà mà dấy được nghĩa lớn như thế, khiến cho vua tôi nhà Hán phải lo sợ, ấy cũng đủ để cái tiếng thơm về muôn đời.',
    sourcePage: 19,
    citationLabel: 'Phần II, Chương II · tr. 19',
  },
  'ba-trieu': {
    id: 'ba-trieu',
    name: 'Bà Triệu (Triệu Thị Chinh)',
    title: 'Nhụy Kiều Tướng Quân khởi nghĩa chống Đông Ngô',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '226 – 248',
    roleSummary:
      'Nữ tướng quận Cửu Chân tụ nghĩa hơn một nghìn tráng sĩ trên núi, năm 248 mặc áo giáp vàng cưỡi voi đánh đuổi quan lại tàn ác của nhà Đông Ngô.',
    highlights: [
      'Để lại lời thề khí phách: cưỡi cơn gió mạnh, đạp đường sóng dữ, chém cá tràng kình ở bể Đông.',
      'Được nghĩa quân tôn làm chủ, cầm cự với thứ sử Lục Dận suốt năm sáu tháng.',
      'Tuẫn tiết ở xã Bồ Điền năm 23 tuổi; về sau Lý Nam Đế sai lập miếu thờ tại Phú Điền (Thanh Hóa).',
    ],
    quote:
      'Tôi muốn cưỡi cơn gió mạnh, đạp đường sóng dữ, chém cá tràng-kình ở bể đông chứ không thèm bắt-chước người đời cúi đầu cong lưng để làm tì-thiếp người ta.',
    sourcePage: 21,
    citationLabel: 'Phần II, Chương III · tr. 21',
  },
  'ly-nam-de': {
    id: 'ly-nam-de',
    name: 'Lý Nam Đế (Lý Bôn)',
    title: 'Người dựng nước Vạn Xuân & niên hiệu Thiên Đức',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '503 – 548 (Trị vì 544 – 548)',
    roleSummary:
      'Hào kiệt đất Thái Bình (Phong Châu) đánh đuổi thứ sử tàn bạo Tiêu Tư nhà Lương, đánh bại Lâm Ấp ở Cửu Đức và năm 544 tự xưng Nam Việt Đế, lập quốc hiệu Vạn Xuân.',
    highlights: [
      'Đuổi Tiêu Tư về Tàu, chiếm giữ thành Long Biên năm 541–542.',
      'Năm Giáp Tý (544) xưng Hoàng đế, đặt quốc hiệu Vạn Xuân, niên hiệu Thiên Đức, lập triều đình văn võ.',
      'Khi quân Trần Bá Tiên nhà Lương tiến đánh, ông kiên cường chống giữ rồi trao binh quyền cho Triệu Quang Phục.',
    ],
    quote:
      'Năm Giáp Tí (544) đời nhà Lương bên Tàu, ông Lý Bôn tự xưng là Nam Việt Đế, đặt quốc hiệu là Vạn Xuân, niên hiệu là Thiên Đức, rồi phong cho Triệu Túc làm thái phó, Tinh Thiều làm tướng văn, và Phạm Tu là tướng võ.',
    sourcePage: 23,
    citationLabel: 'Phần II, Chương IV · tr. 23',
  },
  'trieu-quang-phuc': {
    id: 'trieu-quang-phuc',
    name: 'Triệu Việt Vương (Triệu Quang Phục)',
    title: 'Dạ Trạch Vương dùng chiến thuật du kích khôi phục Long Biên',
    era: 'Thời Đại II · Bắc Thuộc',
    years: 'Trị vì 549 – 571',
    roleSummary:
      'Tả tướng quân của Lý Nam Đế, lui quân về đầm lầy Dạ Trạch dùng thuyền độc mộc đánh đêm tiêu hao quân Trần Bá Tiên, rồi thu phục lại thành Long Biên.',
    highlights: [
      'Khai thác địa thế đầm lầy Dạ Trạch (Khoái Châu) đánh du kích ban đêm cướp lương giặc.',
      'Năm 549 xưng Việt Vương, đánh tan Dương Sân thu phục kinh thành Long Biên.',
      'Giữ nền tự chủ cho nước Vạn Xuân hơn hai mươi năm trước khi bị Lý Phật Tử đánh úp.',
    ],
    quote:
      'Triệu Quang Phục vào ở đấy, ngày nấp ẩn, tối thì cho lính chở thuyền độc mộc ra đánh quân của Trần Bá Tiên, cướp lấy lương thực về nuôi quân sĩ.',
    sourcePage: 24,
    citationLabel: 'Phần II, Chương IV · tr. 24',
  },
  'mai-hac-de': {
    id: 'mai-hac-de',
    name: 'Mai Hắc Đế (Mai Thúc Loan)',
    title: 'Vua Đen khởi nghĩa Hoan Châu chống nhà Đường',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '722',
    roleSummary:
      'Người huyện Thiên Lộc (Hà Tĩnh) căm phẫn ách bóc lột của An Nam Đô hộ phủ nhà Đường, dựng căn cứ ở Hoan Châu (Nam Đàn), xưng Hoàng đế và liên kết Lâm Ấp, Chân Lạp.',
    highlights: [
      'Chiêu mộ nghĩa dũng xây thành đắp lũy tại vùng Vệ Sơn (Nghệ An), xưng Mai Hắc Đế năm 722.',
      'Kết hiếu với Lâm Ấp và Chân Lạp tạo thế liên minh chống quân Đường.',
      'Để lại đền thờ và thành cũ tại Nam Đàn như biểu tượng quật khởi vùng Hoan Châu.',
    ],
    quote:
      'Năm Nhâm Tuất (722) là năm Khai Nguyên thứ 10 về đời vua Huyền Tông nhà Đường, ở Hoan Châu có một người tên là Mai Thúc Loan nổi lên chống cự với quân nhà Đường.',
    sourcePage: 26,
    citationLabel: 'Phần II, Chương V · tr. 26',
  },
  'phung-hung': {
    id: 'phung-hung',
    name: 'Bố Cái Đại Vương (Phùng Hưng)',
    title: 'Anh hùng Đường Lâm hạ phủ Đô hộ nhà Đường',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '791',
    roleSummary:
      'Người quận Đường Lâm (Sơn Tây) khởi binh đánh phủ thành An Nam Đô hộ khi Cao Chính Bình đánh sưu thuế nặng nề, chiếm giữ phủ thành và được dân tôn làm Bố Cái Đại Vương.',
    highlights: [
      'Năm Tân Mùi (791) dẫn nghĩa quân hạ phủ Đô hộ, khiến Cao Chính Bình lo sợ mà chết.',
      'Dân chúng cảm mộ công đức, lập đền thờ và suy tôn hiệu Bố Cái Đại Vương (cha mẹ của dân).',
      'Quê hương Đường Lâm của ông cũng là nơi sinh ra Ngô Quyền hơn một thế kỷ sau.',
    ],
    quote:
      'Dân ái mộ Phùng Hưng mới lập đền thờ và tôn lên làm Bố Cái Đại Vương, bởi vì ta gọi cha là bố, mẹ là cái, nghĩa là tôn Phùng Hưng lên làm cha mẹ.',
    sourcePage: 26,
    citationLabel: 'Phần II, Chương V · tr. 26',
  },
  'khuc-thua-du': {
    id: 'khuc-thua-du',
    name: 'Khúc Thừa Dụ',
    title: 'Người mở nền tự chủ họ Khúc tại Giao Châu',
    era: 'Thời Đại II · Bắc Thuộc',
    years: '906 – 907',
    roleSummary:
      'Hào trưởng đất Hồng Châu (Hải Dương) tính khoan hòa thương dân; nhân buổi nhà Đường suy vi năm 906, ông được suy tôn làm Tĩnh Hải Tiết Độ Sứ, đặt nền tự quản cho người Việt.',
    highlights: [
      'Năm Bính Dần (906) nắm quyền Tiết Độ Sứ ở Giao Châu, khéo léo buộc nhà Đường công nhận.',
      'Mở đầu ba đời họ Khúc (Thừa Dụ – Hạo – Thừa Mỹ) cải cách lộ phủ, thuế khóa và tự trị.',
      'Tạo tiền đề trực tiếp cho Dương Diên Nghệ và Ngô Quyền đánh đổ hoàn toàn ách Bắc thuộc.',
    ],
    quote:
      'Khúc Thừa Dụ vốn là một người hào phú trong xứ, mà tính lại khoan hòa, hay thương người, cho nên có nhiều người kính phục.',
    sourcePage: 28,
    citationLabel: 'Phần II, Chương V · tr. 28',
  },
  'ngo-quyen': {
    id: 'ngo-quyen',
    name: 'Tiền Ngô Vương (Ngô Quyền)',
    title: 'Người mở kỷ nguyên Tự Chủ trên sông Bạch Đằng',
    era: 'Thời Đại II → III · Bạch Đằng 938',
    years: '898 – 944 (Trị vì 939 – 944)',
    roleSummary:
      'Tướng tài quê Đường Lâm; năm 938 trừ nghịch thần Kiều Công Tiện, bày trận cọc gỗ bịt sắt dưới lòng sông Bạch Đằng tiêu diệt hạm đội Nam Hán và thái tử Hoằng Tháo.',
    highlights: [
      'Chấm dứt trọn vẹn 1.050 năm Bắc thuộc kể từ thời Hán Vũ Đế.',
      'Năm Kỷ Hợi (939) xưng vương, đóng đô ở Cổ Loa, định triều nghi và quan chế.',
      'Mở đường cho Đinh, Lê, Lý, Trần nối tiếp xây dựng quốc gia độc lập lâu dài.',
    ],
    quote:
      'Ngô Quyền trong thì giết được nghịch thần, báo thù cho chủ, ngoài thì phá được cường địch, bảo toàn cho nước, thật là một người trung nghĩa lưu danh thiên cổ, mà cũng nhờ có tay Ngô Quyền, nước Nam ta mới cởi được ách Bắc thuộc hơn một nghìn năm, và mở đường cho Đinh, Lê, Lý, Trần, về sau này được tự chủ ở cõi Nam vậy.',
    sourcePage: 29,
    citationLabel: 'Phần II, Chương V · tr. 29',
  },
  'dinh-tien-hoang': {
    id: 'dinh-tien-hoang',
    name: 'Đinh Tiên Hoàng (Đinh Bộ Lĩnh)',
    title: 'Vạn Thắng Vương dẹp 12 sứ quân, lập nước Đại Cồ Việt',
    era: 'Thời Đại III · Tự Chủ',
    years: '924 – 979 (Trị vì 968 – 979)',
    roleSummary:
      'Người động Hoa Lư thuở nhỏ lấy bông lau làm cờ tập trận, lớn lên dẹp yên loạn Thập nhị Sứ quân chỉ trong một năm, lên ngôi Hoàng đế và đặt quốc hiệu Đại Cồ Việt.',
    highlights: [
      'Năm Mậu Thìn (968) lên ngôi Hoàng đế, đóng đô Hoa Lư, đặt niên hiệu Thái Bình (970).',
      'Đặt phẩm hàm văn võ, tổ chức quân đội quy mô lớn và giữ hình luật nghiêm minh.',
      'Sai sứ thông hiếu với nhà Tống để bảo vệ chủ quyền vững chắc cho nước Đại Cồ Việt.',
    ],
    quote:
      'Tiên-hoàng xây cung-điện, chế triều-nghi, định phẩm-hàm quan văn quan võ, phong cho Nguyễn Bặc làm Định quốc công, Lê Hoàn làm Thập-đạo tướng-quân, và phong cho con là Đinh Liễn làm Nam-việt-vương.',
    sourcePage: 35,
    citationLabel: 'Phần III, Chương II · tr. 35',
  },
  'le-dai-hanh': {
    id: 'le-dai-hanh',
    name: 'Lê Đại Hành (Lê Hoàn)',
    title: 'Vị vua phá Tống bình Chiêm, bảo vệ non sông Đại Cồ Việt',
    era: 'Thời Đại III · Tự Chủ',
    years: '941 – 1005 (Trị vì 980 – 1005)',
    roleSummary:
      'Thập đạo Tướng quân triều Đinh được quân sĩ suy tôn lên ngôi trước nguy cơ xâm lăng của nhà Tống năm 980; ông dùng mưu chém Hầu Nhân Bảo ở Chi Lăng, đẩy lui thủy quân Lưu Trừng.',
    highlights: [
      'Năm Tân Tỵ (981) phá tan hai đạo quân thủy bộ nhà Tống, giữ vững bờ cõi Đại Cồ Việt.',
      'Khéo léo ngoại giao trả tù binh để đình chiến với Bắc Tống, tạo hòa bình lâu dài.',
      'Thân chinh bình Chiêm và dẹp các động nổi loạn, khiến thanh thế Đại Cồ Việt lừng lẫy.',
    ],
    quote:
      'Nhân khi vua nhà Đinh còn trẻ tuổi, và lại có quân nhà Tống sang xâm, quân-sĩ tôn Lê Hoàn lên làm vua, tức là Đại-hành Hoàng-đế, niên-hiệu là Thiên-phúc, Hưng-thống (989-993), và Ứng-thiên (994-1005).',
    sourcePage: 37,
    citationLabel: 'Phần III, Chương III · tr. 37',
  },
  'ly-thai-to': {
    id: 'ly-thai-to',
    name: 'Lý Thái Tổ (Lý Công Uẩn)',
    title: 'Vị vua khai sáng triều Lý & Kinh đô Thăng Long',
    era: 'Thời Đại III · Tự Chủ',
    years: '974 – 1028 (Trị vì 1009 – 1028)',
    roleSummary:
      'Từ Tả thân vệ Điện tiền Chỉ huy sứ triều Tiền Lê, được Đào Cam Mộc và thiền sư Vạn Hạnh phò tá lên ngôi, thực hiện cuộc dời đô lịch sử ra Thăng Long năm 1010.',
    highlights: [
      'Tháng 7 năm Thuận Thiên nguyên niên (1010) dời đô từ Hoa Lư chật hẹp ra Đại La.',
      'Lấy điềm rồng vàng bay lên đổi tên Đại La thành Thăng Long thành.',
      'Mở đầu triều đại nhà Lý 216 năm ổn định, văn hiến và trọng dân.',
    ],
    quote:
      'Thái-tổ thấy đất Hoa-lư chật-hẹp không có thể mở-mang ra làm chỗ đô-hội được, bèn định dời đô về La-thành. Tháng 7 năm Thuận-thiên nguyên-niên (1010), thì khởi sự dời đô.',
    sourcePage: 39,
    citationLabel: 'Phần III, Chương IV · tr. 39',
  },
  'ly-thuong-kiet': {
    id: 'ly-thuong-kiet',
    name: 'Thái Úy Lý Thường Kiệt',
    title: 'Danh tướng phá Tống bình Chiêm, lập phòng tuyến Như Nguyệt',
    era: 'Thời Đại III · Tự Chủ',
    years: '1019 – 1105',
    roleSummary:
      'Bậc danh tướng kiệt xuất triều Lý quê phường Thái Hòa (Thăng Long): chủ động đánh Khâm – Liêm – Ung Châu (1075), rồi chặn đứng đại quân Quách Quỳ trên sông Như Nguyệt (1077).',
    highlights: [
      'Thực hiện đòn "tiên phát chế nhân" sang đất Tống năm 1075 để phá thế bao vây của Vương An Thạch.',
      'Lập phòng tuyến sông Như Nguyệt (Sông Cầu) cùng bài thơ thần "Nam quốc sơn hà" cổ vũ ba quân.',
      'Bắc đánh Tống, nam bình Chiêm đến tuổi ngoài 70 vẫn giữ trọn ba châu biên cương.',
    ],
    quote:
      'Ông là người ở phường Thái-hoà, huyện Thọ-xương (thành phố Hà-nội), có tướng tài, tinh thao-lược, bắc đánh Tống, nam bình Chiêm, thật là một người danh-tướng nước ta vậy.',
    sourcePage: 44,
    citationLabel: 'Phần III, Chương IV · tr. 44',
  },
  'tran-thai-tong': {
    id: 'tran-thai-tong',
    name: 'Trần Thái Tông (Trần Cảnh)',
    title: 'Vị vua khai sáng triều Trần & chiến thắng Đông Bộ Đầu',
    era: 'Thời Đại III · Tự Chủ',
    years: '1218 – 1277 (Trị vì 1225 – 1258)',
    roleSummary:
      'Lên ngôi năm 1225, chấn hưng luật pháp, chia 12 lộ, lập lệ đinh điền và năm 1258 trực tiếp phản công ở Đông Bộ Đầu đánh tan cuộc xâm lược Mông Cổ lần thứ nhất.',
    highlights: [
      'Đặt nền hành chính 12 lộ, định sổ đinh tiểu hoàng nam – đại hoàng nam và thuế thân hợp lý.',
      'Năm 1258 chờ quân Mông Cổ mệt mỏi, phản công tại Đông Bộ Đầu đuổi giặc về Vân Nam.',
      'Khởi xướng lệ nhường ngôi làm Thái Thượng Hoàng để dạy bảo thế tử và tránh tranh đoạt.',
    ],
    quote:
      'Được ít lâu quân Mông-cổ ở nước Nam không quen thủy-thổ xem ra bộ mỏi-mệt. Thái-tông mới tiến binh lên đánh ở Đông-bộ-đầu.',
    sourcePage: 52,
    citationLabel: 'Phần III, Chương VI · tr. 52',
  },
  'tran-quoc-tuan': {
    id: 'tran-quoc-tuan',
    name: 'Hưng Đạo Vương (Trần Quốc Tuấn)',
    title: 'Quốc công Tiết chế thống lĩnh quân dân kháng Nguyên-Mông',
    era: 'Thời Đại III · Tự Chủ (Nhà Trần)',
    years: '1228 – 1300',
    roleSummary:
      'Tổng chỉ huy quân đội Đại Việt trong hai cuộc kháng chiến chống đế quốc Nguyên-Mông (1285 và 1288), soạn Hịch Tướng Sĩ và trực tiếp bày trận Bạch Đằng giang.',
    highlights: [
      'Năm 1283 nhận chức Tiết chế thống lĩnh 20 vạn quân thủy bộ hội duyệt ở Đông Bộ Đầu.',
      'Soạn Hịch Tướng Sĩ giữ nghiêm quân kỷ: đi đâu không được nhiễu dân, đồng lòng đánh giặc.',
      'Lời trối sâu sắc gửi Trần Anh Tông: lúc bình phải khoan sức cho dân làm kế sâu rễ bền gốc.',
    ],
    quote:
      'Các vương-hầu và các tướng-sĩ, ai nấy phải cần giữ phép-tắc, đi đâu không được nhiễu dân và phải đồng lòng hết sức đánh giặc, chớ thấy thua mà ngã lòng, chớ thấy được mà tự kiêu, việc quân có luật, phép nước không thân, các ngươi phải giữ',
    sourcePage: 55,
    citationLabel: 'Phần III, Chương VII · tr. 55',
  },
  'ho-quy-ly': {
    id: 'ho-quy-ly',
    name: 'Hồ Quý Ly',
    title: 'Vua khai sáng nhà Hồ & thành Tây Đô',
    era: 'Thời Đại III · Tự Chủ',
    years: '1336 – 1407',
    roleSummary:
      'Chính trị gia nhiều cải cách (hạn điền, hạn nô, tiền giấy, thi cử thực dụng, xây thành đá Tây Đô) nhưng việc thoán ngôi nhà Trần làm mất lòng dân trước họa xâm lăng nhà Minh.',
    highlights: [
      'Đặt quốc hiệu Đại Ngu (1400), xây thành đá Tây Đô và sửa đổi hàng loạt chế độ kinh tế – võ bị.',
      'Phát hành tiền giấy Thông Bảo Hội Sao và chấn chỉnh hộ tịch tăng quân số phòng thủ.',
      'Trần Trọng Kim khen tài kinh tế nhưng phê bình việc thoán đoạt khiến lòng người ly tán.',
    ],
    quote:
      'Xem công việc của Hồ Quý Ly làm thì không phải là một người tầm thường, nhưng tiếc thay một người có tài kinh tế như thế, mà giả sử cứ giúp nhà Trần cho có thủy chung, thì dẫu giặc Minh có thế mạnh đến đâu đi nữa, cũng chưa hầu dễ đã cướp được nước Nam',
    sourcePage: 77,
    citationLabel: 'Phần III, Chương XI · tr. 77',
  },
  'le-thai-to': {
    id: 'le-thai-to',
    name: 'Lê Thái Tổ (Lê Lợi)',
    title: 'Bình Định Vương khởi nghĩa Lam Sơn, dựng triều Hậu Lê',
    era: 'Thời Đại III · Tự Chủ',
    years: '1385 – 1433 (Trị vì 1428 – 1433)',
    roleSummary:
      'Hào kiệt đất Lam Sơn (Thanh Hóa) nếm mật nằm gai suốt mười năm chống giặc Minh (1418–1427), phá tan viện binh Liễu Thăng ở Chi Lăng – Xương Giang và mở triều Hậu Lê.',
    highlights: [
      'Mùa xuân Mậu Tuất (1418) dựng cờ khởi nghĩa ở Lam Sơn, ba lần gian nan rút về núi Chí Linh.',
      'Sau chiến thắng Chi Lăng mở đường hiếu sinh cấp thuyền ngựa cho quân Vương Thông về nước.',
      'Năm 1428 lên ngôi Hoàng đế, đặt phép Quân điền và chấn hưng Quốc Tử Giám.',
    ],
    quote:
      'Làm trai sinh ở trên đời, nên giúp nạn lớn, lập công to, để tiếng thơm muôn đời, chứ sao lại chịu bo bo làm đầy tớ người ta!',
    sourcePage: 84,
    citationLabel: 'Phần III, Chương XIV · tr. 84',
  },
  'nguyen-trai': {
    id: 'nguyen-trai',
    name: 'Ức Trai Nguyễn Trãi',
    title: 'Bậc quân sư mưu lược & tác giả Bình Ngô Đại Cáo',
    era: 'Thời Đại III · Tự Chủ',
    years: '1380 – 1442',
    roleSummary:
      'Tiến sĩ năm 1400, mang lời dặn trả thù nhà rửa thẹn nước của cha Nguyễn Phi Khanh tìm vào Lỗi Giang dâng sách Bình Ngô, dùng mưu công tâm hạ hàng loạt thành lũy Minh.',
    highlights: [
      'Làm tham mưu bên Bình Định Vương từ Lỗi Giang, soạn thư dụ hàng khiến nhiều thành Minh tự mở cửa.',
      'Khắc họa chân lý nhân nghĩa bất hủ trong Bình Ngô Đại Cáo năm 1428.',
      'Được phong Quan phục hầu đứng đầu hàng công thần văn học triều Lê Thái Tổ.',
    ],
    quote:
      'Việc nhân nghĩa cốt ở yên dân, quân điếu phạt chỉ vì khử bạo. Như nước Việt từ trước, vốn xưng văn hiến đã lâu.',
    sourcePage: 92,
    citationLabel: 'Phần III, Chương XIV · tr. 92',
  },
  'le-thanh-tong': {
    id: 'le-thanh-tong',
    name: 'Vua Lê Thánh Tông (Lê Tư Thành)',
    title: 'Minh quân thời thịnh thế Hồng Đức (1460 – 1497)',
    era: 'Thời Đại III · Tự Chủ',
    years: '1442 – 1497 (Trị vì 1460 – 1497)',
    roleSummary:
      'Đưa chế độ quân chủ Đại Việt lên đỉnh cao văn trị và võ công: cải tổ hành chính 13 đạo, ban hành Luật Hồng Đức, lập Tao Đàn, vẽ bản đồ Hồng Đức và mở cõi tới Phú Yên.',
    highlights: [
      'Chia cả nước thành 13 đạo thừa tuyên, lập ba ty Đô – Thừa – Hiến kiểm soát lẫn nhau.',
      'Sai Ngô Sĩ Liên soạn Đại Việt Sử Ký, lập bia Tiến sĩ và xướng họa Quỳnh Uyển Cửu Ca.',
      'Giữ biên cương bất khả xâm phạm: một phân núi, một tấc sông của Thái Tổ không thể mất.',
    ],
    quote:
      'Ta phải giữ-gìn cho cẩn-thận, đừng để cho ai lấy mất một phân núi, một tấc sông của vua Thái-tổ để lại.',
    sourcePage: 102,
    citationLabel: 'Phần III, Chương XV · tr. 102',
  },
  'mac-dang-dung': {
    id: 'mac-dang-dung',
    name: 'Mạc Đăng Dung',
    title: 'Người lập nhà Mạc, mở đầu thời kỳ Nam Bắc Triều',
    era: 'Thời Đại IV · Phân Tranh',
    years: '1483 – 1541 (Trị vì 1527 – 1529)',
    roleSummary:
      'Từ võ quan Đô lực sĩ nắm binh quyền cuối triều Lê sơ, năm 1527 cướp ngôi lập nhà Mạc, làm bùng phát cuộc chiến Nam–Bắc Triều kéo dài hơn sáu mươi năm.',
    highlights: [
      'Năm Đinh Hợi (1527) ép Lê Cung Hoàng nhường ngôi, mở triều Mạc ở Thăng Long.',
      'Trước áp lực quân Minh năm 1540 phải tự trói ra cửa Nam Quan xin hàng và cắt đất 5 động.',
      'Làm khởi phát phong trào phù Lê trung hưng do Nguyễn Kim và Trịnh Kiểm lãnh đạo.',
    ],
    quote:
      'Năm đinh-hợi (1527) Mạc đăng Dung cướp ngôi nhà Lê lên làm vua, đặt niên-hiệu là Minh-đức.',
    sourcePage: 114,
    citationLabel: 'Phần IV, Chương II · tr. 114',
  },
  'nguyen-binh-khiem': {
    id: 'nguyen-binh-khiem',
    name: 'Trạng Trình Nguyễn Bỉnh Khiêm',
    title: 'Trình Quốc Công — Bậc trí giả thời Nam Bắc phân tranh',
    era: 'Thời Đại IV · Phân Tranh',
    years: '1491 – 1585',
    roleSummary:
      'Danh sĩ bậc nhất thế kỷ XVI cáo quan về trí sĩ ở Trung Am (Hải Dương), đưa ra những lời khuyên chiến lược định hình cục diện Lê–Mạc và gợi mở đường Nam tiến cho Nguyễn Hoàng.',
    highlights: [
      'Khuyên Trịnh Kiểm giữ nghĩa phù Lê ("Giữ chùa thờ Phật thì ăn oản") để thu phục lòng dân.',
      'Chỉ lối sinh tồn cho họ Nguyễn vào trấn phương Nam qua tám chữ "Hoành sơn nhất đái, vạn đại dung thân".',
      'Trở thành biểu tượng trí tuệ siêu việt giữa thế cuộc chia rẽ thế kỷ XVI.',
    ],
    quote:
      'Ông ấy bảo rằng : "Hoành-sơn nhất đái, vạn đại dung thân " nghĩa là một dãy Hoành-sơn99 kia có thể yên thân được muôn đời.',
    sourcePage: 120,
    citationLabel: 'Phần IV, Chương III · tr. 120',
  },
  'nguyen-hoang': {
    id: 'nguyen-hoang',
    name: 'Chúa Tiên Nguyễn Hoàng',
    title: 'Đoan Quận Công mở nền cơ nghiệp Đàng Trong ở Thuận – Quảng',
    era: 'Thời Đại IV · Phân Tranh',
    years: '1525 – 1613',
    roleSummary:
      'Con trai Nguyễn Kim, năm 1558 xin vào trấn thủ Thuận Hóa rồi kiêm lĩnh Quảng Nam, chiêu hiền đãi sĩ và mở mang phủ Phú Yên năm 1611, đặt nền móng cho sự nghiệp họ Nguyễn.',
    highlights: [
      'Năm Mậu Ngọ (1558) vào đóng dinh Ái Tử (Quảng Trị), thu dùng hào kiệt và an ủi dân chúng.',
      'Năm 1600 rút hẳn về Thuận Hóa, xây dựng căn bản kinh tế – quân sự ở Đàng Trong.',
      'Năm 1611 lập phủ Phú Yên, mở đầu tiến trình khai phá vùng đất phương Nam.',
    ],
    quote:
      'Nguyễn Hoàng là một người khôn-ngoan mà lại có lòng nhân-đức, thu-dùng hào-kiệt, yên-ủi nhân-dân, cho nên lòng người ai cũng mến-phục.',
    sourcePage: 120,
    citationLabel: 'Phần IV, Chương III · tr. 120',
  },
  'dao-duy-tu': {
    id: 'dao-duy-tu',
    name: 'Lộc Khê Hầu Đào Duy Từ',
    title: 'Quân sư xây Lũy Thầy, giúp chúa Nguyễn giữ vững Đàng Trong',
    era: 'Thời Đại IV · Phân Tranh',
    years: '1572 – 1634',
    roleSummary:
      'Người Thanh Hóa học rộng tài cao nhưng bị cấm thi vì xuất thân nhà xướng hát, bèn vào Nam phò tá chúa Sãi Nguyễn Phúc Nguyên, thiết kế đồn Trường Dục và hệ thống Lũy Thầy.',
    highlights: [
      'Làm bài Ngọa Long Cương tự ví mình với Gia Cát Lượng, được Trần Đức Hòa tiến cử lên chúa Sãi.',
      'Lập đồn Trường Dục và xây Trường thành Nhật Lệ (Lũy Thầy) khóa chặt đường tiến quân họ Trịnh.',
      'Hiến kế trả sắc dụ vua Lê năm 1630, xác lập thế tự chủ hoàn toàn của Đàng Trong.',
    ],
    quote:
      'Những người ấy giúp chúa Nguyễn, bày mưu định kế, luyện tập quân lính, xây đồn đắp lũy để chống với quân họ Trịnh101.',
    sourcePage: 123,
    citationLabel: 'Phần IV, Chương IV · tr. 123',
  },
  'quang-trung': {
    id: 'quang-trung',
    name: 'Vua Quang Trung (Nguyễn Huệ)',
    title: 'Bình Tây Sát Bắc — Anh hùng áo vải đại phá quân Xiêm & quân Thanh',
    era: 'Thời Đại IV · Phân Tranh',
    years: '1753 – 1792 (Trị vì 1788 – 1792)',
    roleSummary:
      'Thiên tài quân sự kiệt xuất của phong trào Tây Sơn: đại thắng Rạch Gầm – Xoài Mút (1785), dứt nghiệp chúa Trịnh (1786) và hành quân thần tốc đại phá 20 vạn quân Thanh mùa xuân Kỷ Dậu (1789).',
    highlights: [
      'Phá 5 vạn quân Xiêm tại Rạch Gầm – Xoài Mút (1785) bảo vệ đất Gia Định.',
      'Lên ngôi Hoàng đế niên hiệu Quang Trung, chỉ trong 5 ngày Tết Kỷ Dậu quét sạch 20 vạn quân Tôn Sĩ Nghị.',
      'Trọng dụng Ngô Thì Nhậm, Nguyễn Thiệp, dựng Phượng Hoàng Trung Đô và chấn hưng chữ Nôm.',
    ],
    quote:
      'ông Nguyễn Huệ mới lên ngôi Hoàng Đế, truyền hịch đi các nơi, đường đường chính chính, đem quân ra đánh một trận phá 20 vạn quân Tàu, tướng nhà Thanh là Tôn Sĩ Nghị phải bỏ cả ấn tín mà chạy, làm cho vua tôi nước Tàu khiếp sợ, tướng sĩ nhà Thanh thất đảm.',
    sourcePage: 153,
    citationLabel: 'Phần IV, Chương XI · tr. 153',
  },
  'gia-long': {
    id: 'gia-long',
    name: 'Vua Gia Long (Nguyễn Phúc Ánh)',
    title: 'Thế Tổ Cao Hoàng Đế — Người thống nhất giang sơn năm 1802',
    era: 'Thời Đại IV → V · Cận Kim',
    years: '1762 – 1820 (Trị vì 1802 – 1820)',
    roleSummary:
      'Sau 24 năm gian nan phục quốc ở Gia Định và Phú Quốc, năm 1802 Nguyễn Phúc Ánh nhất thống Nam – Bắc, định quốc hiệu Việt Nam, đóng đô tại Huế và ban hành Hoàng Việt Luật Lệ.',
    highlights: [
      'Khai khẩn điền thổ, lập sở đồn điền đưa vùng đất Gia Định trở nên trù phú bậc nhất.',
      'Năm Nhâm Tuất (1802) lên ngôi đặt niên hiệu Gia Long, đặt quốc hiệu Việt Nam.',
      'Thống nhất đất nước từ Lạng Sơn tới Hà Tiên, dựng kinh thành Huế và đắp đê trị thủy.',
    ],
    quote:
      'Khi việc đánh dẹp xong rồi, ngài xưng đế hiệu, đặt quốc hiệu là Việt Nam, đóng Kinh đô ở Phú Xuân, tức là thành Huế bây giờ.',
    sourcePage: 169,
    citationLabel: 'Phần V, Chương I · tr. 169',
  },
  'minh-menh': {
    id: 'minh-menh',
    name: 'Vua Minh Mệnh (Nguyễn Phúc Đảm)',
    title: 'Thánh Tổ Nhân Hoàng Đế — Cải cách hành chính & Quốc hiệu Đại Nam',
    era: 'Thời Đại V · Cận Kim',
    years: '1791 – 1841 (Trị vì 1820 – 1841)',
    roleSummary:
      'Vị vua cần mẫn tinh thông Nho học, lập Nội Các và Cơ Mật Viện, bỏ trấn đặt 31 tỉnh toàn quốc năm 1831, mở khoa thi Hội – Đình và đưa cương vực Đại Nam tới độ rộng lớn nhất.',
    highlights: [
      'Năm 1831 chia toàn quốc làm 31 tỉnh đặt Tổng đốc, Tuần phủ, Bố chính, Án sát.',
      'Lập Nội Các (1829), Cơ Mật Viện (1834) và Tôn Nhân Phủ (1836) hoàn chỉnh bộ máy trung ương.',
      'Chủ trương cấm đạo Gia Tô nghiêm ngặt nhưng thiếu thông hiểu biến chuyển thời thế phương Tây.',
    ],
    quote:
      'Vua Thánh Tổ là một ông vua có tư chất minh mẫn, có tính hiếu học và lại hay làm; phàm có việc gì, ngài cũng xem xét đến, và có châu phê rồi mới được thi hành.',
    sourcePage: 176,
    citationLabel: 'Phần V, Chương II · tr. 176',
  },
  'tu-duc': {
    id: 'tu-duc',
    name: 'Vua Tự Đức (Nguyễn Phúc Hồng Nhậm)',
    title: 'Dực Tông Anh Hoàng Đế — Bi kịch vương triều trước sóng gió phương Tây',
    era: 'Thời Đại V · Cận Kim',
    years: '1829 – 1883 (Trị vì 1847 – 1883)',
    roleSummary:
      'Ông vua hiếu học, văn hay chữ tốt và rất có hiếu với thái hậu Từ Dụ, nhưng trị vì trong bối cảnh nội loạn triền miên, triều thần bảo thủ không kịp duy tân khi Pháp nổ súng xâm lược.',
    highlights: [
      'Cần cù xem sách phê sớ đến khuya, soạn Tự Học Diễn Ca và Thập Điều bằng chữ Nôm.',
      'Suốt 36 năm trị vì đối diện liên tiếp họa xâm lăng Nam Kỳ (1858–1867) và Bắc Kỳ (1873, 1882).',
      'Qua đời năm Quý Mùi (1883) ngay trước bước ngoặt mất quyền tự chủ của triều Nguyễn.',
    ],
    quote:
      'Nay xem các nguyên bản trong Các, thì thấy có nhiều tờ phiến ngài phê dài hơn của các quan tâu. Chữ đã tốt mà văn lại hay, ai cũng kinh cái tài của ngài.',
    sourcePage: 196,
    citationLabel: 'Phần V, Chương V · tr. 196',
  },
  'nguyen-tri-phuong': {
    id: 'nguyen-tri-phuong',
    name: 'Nguyễn Tri Phương',
    title: 'Lão thần trung liệt ba triều tại Đà Nẵng, Gia Định & Hà Nội',
    era: 'Thời Đại V · Cận Kim',
    years: '1800 – 1873',
    roleSummary:
      'Vị danh tướng thanh bạch xuất thân lại điển, trải qua ba triều Minh Mệnh – Thiệu Trị – Tự Đức, kiên cường chỉ huy giữ Đà Nẵng (1858), đại đồn Chí Hòa (1861) và thành Hà Nội (1873).',
    highlights: [
      'Lập phòng tuyến Liên Trì – Hải Châu kìm chân liên quân Pháp – Tây Ban Nha ở Đà Nẵng.',
      'Năm 1873 cùng con trai là phò mã Nguyễn Lâm giữ cửa Đông và cửa Nam thành Hà Nội.',
      'Khi thành vỡ và bị bắt thương nặng, ông cự tuyệt thuốc men, nhịn ăn mà tuẫn tiết.',
    ],
    quote:
      'Ông Nguyễn tri Phương nghĩ mình là một bậc lão-thần thờ vua đã trải ba triều, đánh nam dẹp bắc đã qua mấy phen, nay chẳng may vì việc nước mà bị thương, đến nỗi phải bị bắt, ông quyết chí không chịu buộc thuốc và nhịn ăn mà chết.',
    sourcePage: 212,
    citationLabel: 'Phần V, Chương IX · tr. 212',
  },
  'hoang-dieu': {
    id: 'hoang-dieu',
    name: 'Tổng Đốc Hoàng Diệu',
    title: 'Vị tổng đốc tuẫn tiết giữ khí tiết thành Hà Nội năm 1882',
    era: 'Thời Đại V · Cận Kim',
    years: '1828 – 1882',
    roleSummary:
      'Tổng đốc Hà Ninh khi đại tá Henri Rivière đem quân ra Bắc Kỳ lần thứ hai; dù nhận tối hậu thư hạn ba giờ giải binh sáng mồng 8 tháng 3 năm Nhâm Ngọ (1882), ông vẫn kiên quyết giữ thành đến phút cuối.',
    highlights: [
      'Chủ động sửa sang thành trì phòng bị khi nhận thấy ý đồ đánh chiếm của quân Pháp.',
      'Khi thành Hà Nội thất thủ lúc 11 giờ trưa, ông trèo lên cây thắt cổ tuẫn tiết giữ trọn tiết nghĩa.',
      'Gương trung nghĩa của ông được người đời truyền tụng qua bài Chính Khí Ca.',
    ],
    quote:
      'Đúng 8 giờ thì quân Pháp khởi sự đánh thành, 11 giờ thì thành đổ. Ông Hoàng Diệu trèo lên cây thắt cổ mà tự tận, còn các quan thì bỏ chạy cả.',
    sourcePage: 218,
    citationLabel: 'Phần V, Chương XI · tr. 218',
  },
  'phan-dinh-phung': {
    id: 'phan-dinh-phung',
    name: 'Đình Nguyên Phan Đình Phùng',
    title: 'Lãnh tụ phong trào Cần Vương căn cứ Vũ Quang – Hương Khê',
    era: 'Thời Đại V · Cận Kim',
    years: '1847 – 1895',
    roleSummary:
      'Đình nguyên Tiến sĩ đời Tự Đức, từng dũng cảm phản đối việc Tôn Thất Thuyết và Nguyễn Văn Tường phế lập vua Dục Đức; sau hưởng ứng Chiếu Cần Vương, lập căn cứ Vũ Quang kháng Pháp suốt mười năm.',
    highlights: [
      'Dám đứng dậy can ngăn giữa triều khi quyền thần đổi di chiếu năm 1883, chấp nhận bị cách chức.',
      'Tại căn cứ Vũ Quang (Hương Khê), tự tổ chức đúc súng kiểu 1874 và luyện quân có kỷ luật.',
      'Kiên cường giữ vững ngọn cờ Cần Vương đến khi lâm bệnh mất cuối năm 1895.',
    ],
    quote:
      'Riêng ông Phan đình Phùng thì về ở đồn điền ở Vũ-quang về phía bắc huyện Hương-khê, thuộc tỉnh Nghệ-tĩnh, rồi cho người đi sang Tầu, sang Tiêm, học đúc súng đúc đạn, để đợi ngày khởi sự.',
    sourcePage: 233,
    citationLabel: 'Phần V, Chương XV · tr. 233',
  },
};

export const DYNASTY_RECORDS: DynastyRecord[] = [
  {
    id: 'trung-vuong',
    name: 'Trưng Nữ Vương',
    nationalTitle: 'Mê Linh (65 Thành Trì)',
    capital: 'Mê Linh',
    startYear: 40,
    endYear: 43,
    periodGroup: 'bac-thuoc',
    keyHighlight: 'Hai Bà Trưng phất cờ đánh đuổi Tô Định, dựng nền tự chủ đầu tiên trong thời Bắc thuộc.',
    sourcePage: 18,
  },
  {
    id: 'nha-tien-ly',
    name: 'Nhà Tiền Lý',
    nationalTitle: 'Vạn Xuân',
    capital: 'Long Biên / Dạ Trạch / Phong Châu',
    startYear: 544,
    endYear: 602,
    periodGroup: 'bac-thuoc',
    keyHighlight: 'Lý Nam Đế lập nước Vạn Xuân (544); Triệu Việt Vương kiên trì đánh du kích từ Dạ Trạch.',
    sourcePage: 23,
  },
  {
    id: 'ho-khuc-duong',
    name: 'Họ Khúc & Dương Diên Nghệ',
    nationalTitle: 'Tĩnh Hải Quân (Tự Chủ)',
    capital: 'Đại La',
    startYear: 906,
    endYear: 938,
    periodGroup: 'bac-thuoc',
    keyHighlight: 'Khúc Thừa Dụ, Khúc Hạo và Dương Diên Nghệ gây dựng nền tự quản mở đường cho Bạch Đằng 938.',
    sourcePage: 28,
  },
  {
    id: 'nha-ngo',
    name: 'Nhà Ngô',
    nationalTitle: 'Vương triều Cổ Loa',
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
    keyHighlight: '216 năm hưng thịnh: dời đô Thăng Long (1010), Lý Thường Kiệt phá Tống, giữ vững bờ cõi.',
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
    keyHighlight: 'Cải cách tiền giấy, binh chế và thành Tây Đô; thất bại trước quân Minh mở đầu 20 năm Minh thuộc.',
    sourcePage: 74,
  },
  {
    id: 'nha-hau-tran',
    name: 'Nhà Hậu Trần',
    nationalTitle: 'Đại Việt (Kháng Minh)',
    capital: 'Mô Độ / Nghệ An / Hóa Châu',
    startYear: 1407,
    endYear: 1413,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Giản Định Đế thắng trận Bô Cô; Trùng Quang Đế và Đặng Dung kiên cường kháng chiến.',
    sourcePage: 78,
  },
  {
    id: 'hau-le-so',
    name: 'Nhà Hậu Lê (Sơ)',
    nationalTitle: 'Đại Việt',
    capital: 'Đông Kinh (Thăng Long)',
    startYear: 1428,
    endYear: 1527,
    periodGroup: 'thong-nhat',
    keyHighlight: 'Lê Thái Tổ giải phóng đất nước sau 10 năm Lam Sơn; Lê Thánh Tông đưa triều đại tới cực thịnh.',
    sourcePage: 95,
  },
  {
    id: 'nha-mac',
    name: 'Nhà Mạc (Bắc Triều)',
    nationalTitle: 'Đại Việt (Đông Đô – Cao Bằng)',
    capital: 'Thăng Long',
    startYear: 1527,
    endYear: 1592,
    periodGroup: 'phan-tranh',
    keyHighlight: 'Mạc Đăng Dung chiếm ngôi nhà Lê, đối đầu Nam Triều Lê Trung Hưng suốt hơn 60 năm.',
    sourcePage: 114,
  },
  {
    id: 'le-trung-hung-trinh',
    name: 'Lê Trung Hưng & Chúa Trịnh',
    nationalTitle: 'Đại Việt (Đàng Ngoài)',
    capital: 'Tây Đô → Thăng Long',
    startYear: 1533,
    endYear: 1786,
    periodGroup: 'phan-tranh',
    keyHighlight: 'Nguyễn Kim và Trịnh Kiểm dựng lại nhà Lê; họ Trịnh nắm Phủ Liêu 216 năm ở Đàng Ngoài.',
    sourcePage: 107,
  },
  {
    id: 'chua-nguyen',
    name: 'Chúa Nguyễn (Đàng Trong)',
    nationalTitle: 'Quảng Nam Quốc / Đàng Trong',
    capital: 'Ái Tử → Phú Xuân',
    startYear: 1558,
    endYear: 1777,
    periodGroup: 'phan-tranh',
    keyHighlight: 'Từ Nguyễn Hoàng vào Thuận Hóa, dựng Lũy Thầy giữ Đàng Trong và mở cõi trọn Nam Bộ.',
    sourcePage: 120,
  },
  {
    id: 'nha-tay-son',
    name: 'Nhà Nguyễn Tây Sơn',
    nationalTitle: 'Đại Việt (Phú Xuân)',
    capital: 'Quy Nhơn → Phú Xuân',
    startYear: 1778,
    endYear: 1802,
    periodGroup: 'phan-tranh',
    keyHighlight: 'Quang Trung đại phá quân Xiêm (1785), dứt họ Trịnh (1786) và quét sạch 20 vạn quân Thanh (1789).',
    sourcePage: 152,
  },
  {
    id: 'trieu-nguyen-doc-lap',
    name: 'Triều Nguyễn (Độc Lập)',
    nationalTitle: 'Việt Nam → Đại Nam',
    capital: 'Phú Xuân (Huế)',
    startYear: 1802,
    endYear: 1883,
    periodGroup: 'can-kim',
    keyHighlight: 'Gia Long thống nhất sơn hà (1802), Minh Mệnh lập 31 tỉnh; đối mặt sóng gió xâm lược từ 1858.',
    sourcePage: 169,
  },
  {
    id: 'trieu-nguyen-bao-ho',
    name: 'Triều Nguyễn (Thời Bảo Hộ & Cần Vương)',
    nationalTitle: 'Đại Nam (Bắc – Trung – Nam Kỳ)',
    capital: 'Huế',
    startYear: 1883,
    endYear: 1902,
    periodGroup: 'can-kim',
    keyHighlight: 'Hòa ước 1883–1884, biến cố Kinh thành Huế & Chiếu Cần Vương (1885), kháng chiến Phan Đình Phùng.',
    sourcePage: 220,
  },
];

export const BATTLE_TACTICS: Record<BattleId, BattleTacticData> = {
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
          'Đúng lúc nước thủy triều rút mạnh, Ngô Quyền tung đại quân đánh ập trở lại. Thuyền Nam Hán lao vào cọc gỗ thủng nát gần hết, Hoằng Tháo bị bắt đem giết.',
        tacticalNote: 'Chấm dứt 1.050 năm Bắc thuộc, mở ra kỷ nguyên độc lập tự chủ.',
      },
    ],
  },
  'nhu-nguyet-1077': {
    id: 'nhu-nguyet-1077',
    name: 'Phòng Tuyến Sông Như Nguyệt (1077)',
    year: 1077,
    commander: 'Thái Úy Lý Thường Kiệt',
    opponent: 'Quân Tống (Quách Quỳ, Triệu Tiết)',
    location: 'Sông Như Nguyệt (Sông Cầu, Bắc Ninh)',
    sourcePage: 43,
    citationLabel: 'Phần III, Chương IV · tr. 43',
    phases: [
      {
        step: 1,
        title: 'Tiên phát chế nhân & Dựng lũy nam ngạn',
        tideState: 'high',
        summary:
          'Sau khi đánh phủ đầu sang Khâm, Liêm, Ung Châu (1075), Lý Thường Kiệt rút về dựng phòng tuyến vững chắc dọc nam ngạn sông Như Nguyệt bảo vệ Thăng Long.',
        tacticalNote: 'Buộc đại quân Quách Quỳ phải dừng bước ở bắc ngạn sông Cầu.',
      },
      {
        step: 2,
        title: 'Đón đánh trên sông & Đọc thơ thần giữ sĩ khí',
        tideState: 'falling',
        summary:
          'Quân Tống chặt gỗ làm máy bắn đá sang như mưa. Lý Thường Kiệt cho đọc bốn câu thơ "Nam quốc sơn hà Nam đế cư" cổ vũ quân sĩ chặn đứng mọi đợt vượt sông.',
        tacticalNote: 'Đoàn kết tinh thần ba quân khi chiến sự giằng co quyết liệt.',
      },
      {
        step: 3,
        title: 'Khốn địch bằng chướng địa — Giảng hòa thu đất',
        tideState: 'low',
        summary:
          'Hơn 8 vạn quân Tống đóng nơi lam chướng chết quá nửa không tiến lên được; Lý triều chủ động sai sứ nghị hòa để Quách Quỳ rút quân, sau đòi lại châu Quảng Nguyên.',
        tacticalNote: 'Bảo toàn kinh đô và giữ vững chủ quyền Đại Việt bằng cả võ lược lẫn ngoại giao.',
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
        tacticalNote: 'Phối hợp phục binh hai bên bờ khóa chặt đường rút ra biển.',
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
  'chi-lang-1427': {
    id: 'chi-lang-1427',
    name: 'Chiến Thắng Chi Lăng – Xương Giang (1427)',
    year: 1427,
    commander: 'Lê Lợi, Lê Sát, Trần Nguyên Hãn',
    opponent: 'Viện binh nhà Minh (Liễu Thăng, Mộc Thạnh)',
    location: 'Ải Chi Lăng – Núi Mã Yên – Thành Xương Giang',
    sourcePage: 90,
    citationLabel: 'Phần III, Chương XIV · tr. 89–90',
    phases: [
      {
        step: 1,
        title: 'Vây thành diệt viện — Mai phục ải Chi Lăng',
        tideState: 'high',
        summary:
          'Bình Định Vương không vội công thành Đông Quan mà dùng kế "dĩ dật đãi lao", sai Lê Sát, Lưu Nhân Chú đem 1 vạn quân và 5 voi phục sẵn tại ải Chi Lăng.',
        tacticalNote: 'Trần Lựu giả thua rút lui liên tiếp từ Pha Lũy để nhử Liễu Thăng khinh địch.',
      },
      {
        step: 2,
        title: 'Chém Liễu Thăng ở núi Đảo Mã Pha (Mã Yên)',
        tideState: 'falling',
        summary:
          'Ngày 18–20 tháng 9 năm Đinh Mùi (1427), Liễu Thăng chỉ đem 100 kỵ binh đuổi theo lọt vào chỗ bùn lầy, bị phục binh ta đổ ra chém chết ngay tại núi Mã Yên.',
        tacticalNote: 'Thừa thắng chém Lương Minh, ép Lý Khánh tự vẫn và cắt rời đường tiến quân Minh.',
      },
      {
        step: 3,
        title: 'Phá Xương Giang — Thu phục Vương Thông cầu hòa',
        tideState: 'low',
        summary:
          'Hoàng Phúc, Thôi Tụ chạy về Xương Giang nhưng thành đã bị Trần Nguyên Hãn hạ trước; quân ta vây đánh bắt sống 3 vạn quân, buộc Mộc Thạnh rút chạy và Vương Thông xin hòa.',
        tacticalNote: 'Kết thúc 20 năm Minh thuộc bằng tinh thần nhân nghĩa mở đường hiếu sinh.',
      },
    ],
  },
  'rach-gam-1785': {
    id: 'rach-gam-1785',
    name: 'Trận Rạch Gầm – Xoài Mút (1785)',
    year: 1785,
    commander: 'Nguyễn Huệ',
    opponent: 'Quân thủy bộ Tiêm La & Nguyễn Vương',
    location: 'Sông Tiền Giang (Rạch Gầm – Xoài Mút, trên Mỹ Tho)',
    sourcePage: 147,
    citationLabel: 'Phần IV, Chương VIII · tr. 147',
    phases: [
      {
        step: 1,
        title: 'Giặc Tiêm kéo vào Gia Định — Lập trận địa mai phục',
        tideState: 'high',
        summary:
          'Nguyễn Vương sang Tiêm La cầu viện dẫn thủy bộ quân Tiêm tiến đánh Gia Định. Nguyễn Huệ dẫn binh từ Quy Nhơn vào, bố trí phục binh dọc khúc sông Tiền từ Rạch Gầm tới Xoài Mút.',
        tacticalNote: 'Chọn đoạn sông rộng có cù lao Thới Sơn và hai vàm rạch hiểm yếu để khóa đầu đuôi.',
      },
      {
        step: 2,
        title: 'Nhử thủy quân Tiêm La lọt vào tầm phục kích',
        tideState: 'falling',
        summary:
          'Quân Tây Sơn dùng thuyền nhẹ đánh nhử khiến toàn bộ hạm đội quân Tiêm La tiến vào khoảng sông giữa Rạch Gầm và Xoài Mút ở phía trên Mỹ Tho.',
        tacticalNote: 'Cô lập hoàn toàn đội hình thuyền chiến và pháo đài nổi của quân Xiêm.',
      },
      {
        step: 3,
        title: 'Đánh ập tan tác — Diệt gọn đội quân Tiêm La',
        tideState: 'low',
        summary:
          'Nguyễn Huệ tung thủy bộ đồng loạt đánh ập, phá tan lực lượng quân Tiêm khiến hàng vạn quân tan rã, chỉ còn vài nghìn người chạy theo đường thượng đạo trốn về nước.',
        tacticalNote: 'Đập tan mưu đồ can thiệp từ phương Tây Nam, giữ vững vùng đất Nam Bộ.',
      },
    ],
  },
  'ngoc-hoi-dong-da-1789': {
    id: 'ngoc-hoi-dong-da-1789',
    name: 'Đại Thắng Ngọc Hồi – Đống Đa (1789)',
    year: 1789,
    commander: 'Vua Quang Trung (Nguyễn Huệ)',
    opponent: '20 vạn quân Thanh (Tôn Sĩ Nghị, Hứa Thế Hanh, Sầm Nghi Đống)',
    location: 'Tam Điệp → Hà Hồi → Ngọc Hồi → Đống Đa – Thăng Long',
    sourcePage: 155,
    citationLabel: 'Phần IV, Chương XI · tr. 154–155',
    phases: [
      {
        step: 1,
        title: 'Lên ngôi ở Phú Xuân — Chia 5 đạo xuất quân từ Tam Điệp',
        tideState: 'high',
        summary:
          'Cuối năm Mậu Thân (1788), Bắc Bình Vương lên ngôi lấy niên hiệu Quang Trung, tiến ra Tam Điệp chia 5 đạo quân thủy bộ, đến hôm 30 Tết khua trống tiến ra Bắc.',
        tacticalNote: 'Vượt sông Giản Thủy, bắt sống toàn bộ toán quân Thanh ở Phú Xuyên để giữ bí mật tuyệt đối.',
      },
      {
        step: 2,
        title: 'Hạ đồn Hà Hồi & Lấy ván rơm giấp nước phá đồn Ngọc Hồi',
        tideState: 'falling',
        summary:
          'Nửa đêm mồng 3 Tết Kỷ Dậu hạ gọn đồn Hà Hồi; mờ sáng mồng 5 ghép ba mảnh ván quấn rơm giấp nước làm lá chắn tiến sát đồn Ngọc Hồi rồi rút dao xông vào đánh giáp lá cà.',
        tacticalNote: 'Hứa Thế Hanh tử trận, Sầm Nghi Đống bị vây ở Đống Đa phải thắt cổ tự vẫn.',
      },
      {
        step: 3,
        title: 'Cầu phao Nhị Hà gãy — Tiến vào Thăng Long trưa mồng 5 Tết',
        tideState: 'low',
        summary:
          'Tôn Sĩ Nghị hốt hoảng bỏ ấn tín chạy qua cầu phao sang Bắc, quân Thanh giẫm đạp nhau làm gãy cầu chết đuối đầy sông Nhị Hà; trưa mồng 5 vua Quang Trung áo bào sạm khói súng tiến vào Thăng Long.',
        tacticalNote: 'Một trong những chiến công thần tốc lẫm liệt nhất lịch sử giữ nước.',
      },
    ],
  },
};
