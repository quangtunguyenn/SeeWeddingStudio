import type { Audience, Concept, Dress, Faq, ProcessStep, Service } from "@/types";

/* ------------------------------------------------------------------
   Nội dung tĩnh cho landing page.
   Khi có backend: thay các mảng này bằng dữ liệu từ DB/API trong
   src/lib/content.ts — component không cần sửa.
------------------------------------------------------------------- */

const img = (src: string, alt: string) => ({ src, alt });
const range = (prefix: string, count: number, alt: string) =>
  Array.from({ length: count }, (_, i) => img(`${prefix}-${String(i + 1).padStart(2, "0")}.webp`, alt));

export const services: Service[] = [
  {
    id: "studio",
    index: "01",
    name: "Chụp ảnh cưới studio",
    tagline: "Ánh sáng chuẩn mực · bối cảnh chỉn chu",
    description:
      "Hệ thống phông và set dựng theo từng concept, ánh sáng được sắp đặt kỹ lưỡng để mỗi khung hình đều trong trẻo, sang trọng.",
    image: img("/images/concepts/classic-01.webp", "Cặp đôi chụp ảnh cưới trong studio See Wedding"),
    gallery: [img("/images/concepts/classic-12.webp", "Cặp đôi chụp ảnh cưới trong studio See Wedding"), img("/images/concepts/classic-05.webp", "Cặp đôi chụp ảnh cưới trong studio See Wedding")],
  },
  {
    id: "ngoai-canh",
    index: "02",
    name: "Chụp ảnh cưới ngoại cảnh",
    tagline: "Đồng hành đến những điểm du lịch đẹp",
    description:
      "Lên lộ trình, chọn khung giờ vàng và đồng hành cùng hai bạn tại những địa điểm du lịch yêu thích — tự nhiên, phóng khoáng.",
    image: img("/images/concepts/garden-05.webp", "Cô dâu chú rể nắm tay dạo bước"),
    gallery: [img("/images/concepts/garden-01.webp", "Cô dâu chú rể nắm tay dạo bước"), img("/images/concepts/garden-08.webp", "Cô dâu chú rể nắm tay dạo bước")],
  },
  {
    id: "thue-vay",
    index: "03",
    name: "Cho thuê váy cưới",
    tagline: "Váy cưới · áo dài cưới · vest",
    description:
      "Kho váy cưới và áo dài được tuyển chọn theo xu hướng, chỉnh sửa vừa vặn từng số đo. Thuê lẻ cho ngày cưới hoặc đi kèm gói chụp.",
    image: img("/images/dresses/vay-cape-ren-01.webp", "Váy cưới ren cape tại See Wedding"),
    gallery: [img("/images/dresses/ao-dai-hong-04.webp", "Váy cưới ren cape tại See Wedding"), img("/images/dresses/vay-ngan-ren-02.webp", "Váy cưới ren cape tại See Wedding")],
  },
  {
    id: "makeup",
    index: "04",
    name: "Makeup cô dâu",
    tagline: "Trong trẻo · bền màu suốt ngày dài",
    description:
      "Lớp nền mỏng nhẹ, tôn nét riêng của cô dâu. Phù hợp cả lễ ăn hỏi, lễ cưới hay buổi chụp ảnh — đặt lẻ không cần kèm gói.",
    image: img("/images/concepts/sen-03.webp", "Cô dâu trang điểm nhẹ nhàng cầm bó sen"),
    gallery: [img("/images/dresses/vay-cape-ren-02.webp", "Cô dâu trang điểm nhẹ nhàng cầm bó sen"), img("/images/dresses/ao-dai-xanh-ngoc-05.webp", "Cô dâu trang điểm nhẹ nhàng cầm bó sen")],
  },
  {
    id: "ngay-cuoi",
    index: "05",
    name: "Ảnh ngày cưới",
    tagline: "Phóng sự cưới · lễ gia tiên · tiệc cưới",
    description:
      "Ghi lại trọn vẹn cảm xúc thật trong ngày trọng đại: từ phút chuẩn bị, lễ gia tiên đến khoảnh khắc nâng ly cùng người thân.",
    image: img("/images/concepts/red-02.webp", "Khoảnh khắc vui tươi ngày cưới"),
    gallery: [img("/images/concepts/red-09.webp", "Khoảnh khắc vui tươi ngày cưới"), img("/images/concepts/red-03.webp", "Khoảnh khắc vui tươi ngày cưới")],
  },
  {
    id: "gia-dinh",
    index: "06",
    name: "Chụp ảnh gia đình",
    tagline: "Kỷ niệm ấm áp cho cả nhà",
    description:
      "Những bức ảnh gia đình mộc mạc, ấm cúng — kỷ niệm ngày cưới, đón thành viên mới hay đơn giản là một ngày bên nhau.",
    image: img("/images/concepts/sen-05.webp", "Hai người bên bàn trà trong concept áo dài"),
    gallery: [img("/images/concepts/sen-10.webp", "Hai người bên bàn trà trong concept áo dài"), img("/images/concepts/sen-14.webp", "Hai người bên bàn trà trong concept áo dài")],
  },
];

export const audiences: Audience[] = [
  {
    id: "sap-cuoi",
    title: "Cặp đôi sắp cưới",
    description: "Trọn gói từ ảnh cưới, váy áo, makeup đến ảnh ngày cưới — một đầu mối, yên tâm tuyệt đối.",
    services: ["Studio", "Váy cưới", "Makeup", "Ngày cưới"],
  },
  {
    id: "ngoai-canh",
    title: "Cặp đôi mê xê dịch",
    description: "Muốn album cưới gắn liền với những điểm du lịch yêu thích — See lên lộ trình và đồng hành.",
    services: ["Ngoại cảnh", "Váy cưới", "Makeup"],
  },
  {
    id: "dich-vu-le",
    title: "Cô dâu cần dịch vụ lẻ",
    description: "Chỉ cần makeup ngày cưới hoặc thuê váy, áo dài? Đặt riêng từng dịch vụ, linh hoạt theo lịch của bạn.",
    services: ["Makeup", "Thuê váy", "Áo dài"],
  },
];

export const concepts: Concept[] = [
  {
    id: "classic-noir",
    name: "Classic",
    nameAccent: "Noir",
    mood: "Cổ điển · sang trọng",
    description:
      "Nền xám than, ánh đèn rọi và rèm nhung đỏ rượu vang. Một buổi tiệc nhỏ của riêng hai người — champagne, nến và những tiếng cười.",
    tags: ["Studio", "Ánh sáng nghệ thuật", "Váy xoè hoàng gia"],
    tone: "dark",
    cover: img("/images/concepts/classic-12.webp", "Concept Classic Noir dưới ánh đèn rọi"),
    gallery: range("/images/concepts/classic", 16, "Concept Classic Noir — See Wedding Studio"),
  },
  {
    id: "ruby-romance",
    name: "Ruby",
    nameAccent: "Romance",
    mood: "Rực rỡ · tinh nghịch",
    description:
      "Sắc đỏ ruby nồng nàn cùng váy tay phồng cổ điển. Concept dành cho những cặp đôi tươi vui, thích được là chính mình trước ống kính.",
    tags: ["Studio", "Tông đỏ", "Retro"],
    tone: "red",
    cover: img("/images/concepts/red-12.webp", "Concept Ruby Romance tông đỏ"),
    gallery: range("/images/concepts/red", 13, "Concept Ruby Romance — See Wedding Studio"),
  },
  {
    id: "white-garden",
    name: "White",
    nameAccent: "Garden",
    mood: "Tối giản · trong trẻo",
    description:
      "Không gian trắng tinh khôi điểm xuyết hoa lá. Tối giản đến từng chi tiết để cảm xúc của hai bạn trở thành tâm điểm.",
    tags: ["Studio", "Hàn Quốc", "Tối giản"],
    tone: "light",
    cover: img("/images/concepts/garden-02.webp", "Concept White Garden trong trẻo"),
    gallery: range("/images/concepts/garden", 8, "Concept White Garden — See Wedding Studio"),
  },
  {
    id: "ha-sen",
    name: "Hạ",
    nameAccent: "Sen",
    mood: "Áo dài · hoài niệm",
    description:
      "Áo dài the xanh ngọc, bàn trà gỗ và những đoá sen trắng. Nét duyên Á Đông nhẹ nhàng, thích hợp cho ảnh cưới lẫn lễ ăn hỏi.",
    tags: ["Áo dài", "Truyền thống", "Sen trắng"],
    tone: "sage",
    cover: img("/images/concepts/sen-12.webp", "Concept áo dài Hạ Sen"),
    gallery: range("/images/concepts/sen", 14, "Concept áo dài Hạ Sen — See Wedding Studio"),
  },
];

export const dresses: Dress[] = [
  {
    id: "ao-dai-do-hong-thuy",
    code: "SW-AD01",
    name: "Áo dài Hồng Thuỷ",
    category: "ao-dai",
    style: "Áo dài lễ cưới",
    colors: ["Đỏ đô"],
    description: "Lụa đỏ đô thêu hoa nổi, đi kèm khăn voan và áo dài chú rể đồng bộ.",
    images: range("/images/dresses/ao-dai-do", 2, "Áo dài cưới đỏ thêu hoa"),
  },
  {
    id: "ao-dai-hong-dao",
    code: "SW-AD02",
    name: "Áo dài Đào Phai",
    category: "ao-dai",
    style: "Áo dài lễ ăn hỏi",
    colors: ["Hồng phấn"],
    description: "Hai lớp voan hồng phấn bay bổng, khuy hoa thủ công dọc tà áo.",
    images: range("/images/dresses/ao-dai-hong", 6, "Áo dài cưới hồng phấn voan"),
  },
  {
    id: "ao-dai-trang-sen",
    code: "SW-AD03",
    name: "Áo dài Bạch Liên",
    category: "ao-dai",
    style: "Áo dài cô dâu",
    colors: ["Trắng ngà"],
    description: "Gấm trắng ngà thêu sen bạc, tinh khôi và thanh lịch — set đôi cùng chú rể.",
    // Ảnh 01 bị cắt đầu từ ảnh gốc nên để cuối, không dùng làm ảnh bìa / ảnh hover
    images: [2, 3, 4, 1].map((n) => img(`/images/dresses/ao-dai-trang-sen-0${n}.webp`, "Áo dài cưới trắng thêu sen")),
  },
  {
    id: "ao-dai-xanh-ngoc",
    code: "SW-AD04",
    name: "Áo dài Ngọc Bích",
    category: "ao-dai",
    style: "Áo dài cách tân",
    colors: ["Xanh ngọc", "Vàng kem"],
    description: "Áo the xanh ngọc phủ ngoài lớp gấm hoa vàng kem — điểm nhấn cho concept hoài niệm.",
    images: range("/images/dresses/ao-dai-xanh-ngoc", 5, "Áo dài cách tân xanh ngọc"),
  },
  {
    id: "vay-cape-ren",
    code: "SW-VC01",
    name: "Váy Ivory Cape",
    category: "vay-cuoi",
    style: "Váy cưới chữ A",
    colors: ["Trắng ivory"],
    description: "Thân ren kim sa, khăn choàng cape ren mềm — cổ điển mà vẫn hiện đại.",
    images: range("/images/dresses/vay-cape-ren", 4, "Váy cưới chữ A kèm cape ren"),
  },
  {
    id: "vay-ngan-ren",
    code: "SW-VC02",
    name: "Váy Petite Lace",
    category: "vay-cuoi",
    style: "Váy cưới ngắn",
    colors: ["Trắng"],
    description: "Váy ngắn cúp ngực ren nổi, găng tay ren dài — dành cho tiệc tối và ảnh cá tính.",
    images: range("/images/dresses/vay-ngan-ren", 4, "Váy cưới ngắn ren cúp ngực"),
  },
  {
    id: "vay-hoang-gia",
    code: "SW-VC03",
    name: "Váy Royal Satin",
    category: "vay-cuoi",
    style: "Váy cưới xoè hoàng gia",
    colors: ["Trắng"],
    description: "Satin trễ vai, chân váy xoè bồng nhiều tầng và đuôi voan dài lộng lẫy.",
    images: [
      img("/images/concepts/classic-04.webp", "Váy cưới xoè satin đuôi dài"),
      img("/images/concepts/classic-11.webp", "Váy cưới satin trễ vai"),
    ],
  },
  {
    id: "vay-tay-phong",
    code: "SW-VC04",
    name: "Váy Vintage Puff",
    category: "vay-cuoi",
    style: "Váy cưới retro",
    colors: ["Trắng"],
    description: "Tay phồng bèo nhún, chân váy tầng xếp nếp — đáng yêu, tinh nghịch kiểu cổ điển.",
    images: [
      img("/images/concepts/red-05.webp", "Váy cưới tay phồng phong cách retro"),
      img("/images/concepts/red-11.webp", "Váy cưới retro tay phồng"),
    ],
  },
  {
    id: "vay-minimal",
    code: "SW-VC05",
    name: "Váy Pure Minimal",
    category: "vay-cuoi",
    style: "Váy cưới tối giản",
    colors: ["Trắng"],
    description: "Cúp ngực phom suông, điểm nơ xếp ly bên hông — tối giản cho cô dâu hiện đại.",
    images: [
      img("/images/concepts/garden-04.webp", "Váy cưới cúp ngực tối giản"),
      img("/images/concepts/garden-07.webp", "Váy cưới tối giản bên hoa trắng"),
    ],
  },
];

export const processSteps: ProcessStep[] = [
  { id: "tu-van", index: "01", title: "Tư vấn", description: "Gọi điện hoặc nhắn Zalo — See lắng nghe câu chuyện và mong muốn của hai bạn." },
  { id: "concept", index: "02", title: "Chọn concept & váy", description: "Thử váy, áo dài trực tiếp tại studio; chốt concept, tông màu và địa điểm." },
  { id: "dat-lich", index: "03", title: "Đặt lịch", description: "Giữ ngày chụp phù hợp với lịch trình, lên timeline chi tiết cho buổi chụp." },
  { id: "makeup", index: "04", title: "Makeup & chụp", description: "Makeup, làm tóc và bắt đầu buổi chụp trong không khí thoải mái, tự nhiên." },
  { id: "hau-ky", index: "05", title: "Chọn ảnh & hậu kỳ", description: "Hai bạn chọn ảnh yêu thích, đội ngũ chỉnh sửa màu sắc theo phong cách See." },
  { id: "nhan-anh", index: "06", title: "Nhận album", description: "Nhận file ảnh chất lượng cao cùng album in sang trọng — kỷ vật cho cả đời." },
];

export const faqs: Faq[] = [
  {
    id: "dat-truoc",
    question: "Nên đặt lịch chụp trước bao lâu?",
    answer: "Hai bạn nên liên hệ trước khoảng 1–2 tháng, đặc biệt vào mùa cưới cuối năm để giữ được ngày đẹp và váy ưng ý.",
  },
  {
    id: "thue-le",
    question: "Có thể chỉ thuê váy hoặc makeup lẻ không?",
    answer: "Hoàn toàn được. See nhận makeup cô dâu ngày cưới, thuê váy cưới, áo dài theo từng dịch vụ riêng lẻ.",
  },
  {
    id: "ngoai-canh",
    question: "Studio có chụp ngoại cảnh xa không?",
    answer: "Có. See đồng hành chụp ngoại cảnh tại các điểm du lịch theo yêu cầu, tư vấn lộ trình và thời điểm đẹp nhất.",
  },
  {
    id: "thu-vay",
    question: "Tôi có được thử váy trước khi chụp?",
    answer: "Có. Hai bạn hẹn lịch ghé studio để thử trực tiếp và được chỉnh sửa vừa vặn theo số đo trước ngày chụp.",
  },
  {
    id: "thoi-gian",
    question: "Bao lâu thì nhận được ảnh?",
    answer: "Thời gian hậu kỳ tuỳ theo gói và số lượng ảnh — See sẽ báo rõ lịch trả ảnh ngay khi chốt lịch chụp.",
  },
  {
    id: "bao-gia",
    question: "Làm sao để nhận báo giá chi tiết?",
    answer: "Gửi form đặt lịch bên dưới hoặc nhắn Zalo 0348 991 992, See sẽ gửi báo giá phù hợp với nhu cầu của hai bạn.",
  },
];

/** Ảnh dùng cho dải film / footer strip */
export const momentImages = [
  img("/images/concepts/red-06.webp", "Cô dâu chú rể giơ tay vui vẻ"),
  img("/images/concepts/sen-06.webp", "Cặp đôi áo dài ngồi bên nhau"),
  img("/images/concepts/classic-02.webp", "Cặp đôi giữa tiệc champagne"),
  img("/images/concepts/garden-01.webp", "Cặp đôi concept trắng"),
  img("/images/dresses/ao-dai-hong-01.webp", "Cô dâu áo dài hồng cầm ô"),
  img("/images/concepts/red-04.webp", "Cô dâu hôn má chú rể"),
  img("/images/concepts/classic-14.webp", "Chú rể hôn tay cô dâu"),
  img("/images/concepts/sen-11.webp", "Cặp đôi áo dài khoác tay"),
  img("/images/concepts/red-03.webp", "Chú rể bế cô dâu"),
  img("/images/dresses/vay-ngan-ren-01.webp", "Cô dâu váy ngắn ren"),
  img("/images/concepts/garden-08.webp", "Chú rể vest trắng"),
  img("/images/concepts/sen-14.webp", "Cặp đôi áo dài tựa vào nhau"),
];
