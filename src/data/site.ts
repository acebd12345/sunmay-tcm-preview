export const SITE = {
  name: '森美中醫診所',
  nameShort: '森美中醫',
  englishName: 'Sunmay TCM Clinic',
  domain: 'https://www.sunmay266.com',
  bookingUrl: 'https://gptcm.tw/GPNET/MainGo?CID=NATCM',
  lineUrl: 'https://line.me/R/ti/p/@068ohdvi',
  lineHandle: '@068ohdvi',
  phoneDisplay: '02-2701-0768',
  phoneIntl: '+886-2-2701-0768',
  phoneHref: 'tel:0227010768',
  email: 'sunmay1520@gmail.com',
  address: '台北市大安區仁愛路四段266巷15弄20號',
  addressNote: '（國泰醫院後方）',
  addressEn: "No. 20, Alley 15, Lane 266, Sec. 4, Renai Rd., Da'an Dist., Taipei",
  mapsUrl: 'https://maps.app.goo.gl/VXsT5TSHx28kFdf76',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=%E5%8F%B0%E5%8C%97%E5%B8%82%E5%A4%A7%E5%AE%89%E5%8D%80%E4%BB%81%E6%84%9B%E8%B7%AF%E5%9B%9B%E6%AE%B5266%E5%B7%B715%E5%BC%8420%E8%99%9F&output=embed&zoom=17',
  reviewUrl: 'https://g.page/r/CdUFKlJo20I_EAE/review',
  social: {
    instagram: 'https://www.instagram.com/sunmay266',
    threads: 'https://www.threads.net/@sunmay266',
    facebook: 'https://www.facebook.com/profile.php?id=61588947069225',
  },
  images: {
    logoHeader: '/images/official/img_png_01.png',
    logoFooter: '/images/official/img_png_02.png',
    favicon: '/images/official/Logo(1080x1080)only.png',
    ogImage: 'https://www.sunmay266.com/images/Logo_1080x1080.png',
  },
};

export const SHARED_COPY = {
  brandShort: '森美中醫',
  addressStreet: '仁愛路四段266巷15弄20號',
  mrtDirection: '信義安和站或忠孝敦化站步行約',
  mrtWalkTime: '7–9 分鐘',
  heroLocationEyebrow: '台北大安區 · 中醫診所',
  heroCoordsEyebrow: "台北大安區 · 25°02'N 121°32'E",
  brandMotto: '用數據把脈，用溫度開方',
  heroIntroShort: '融合傳統智慧與數據醫學，為每位患者量身訂製',
  heroIntroShortTail: '最適切的療程。',
  ctaPrimary: '線上掛號預約 →',
  ctaSchedule: '立即線上掛號 →',
  aboutQuoteLine1: '森，代表生機蓬勃的自然能量；',
  aboutQuoteLine2: '美，代表身心和諧的完整健康。',
  aboutPhilosophy:
    '我們以精準現代中醫，融合傳統智慧與數據醫學，為每位患者量身訂製最適切的療程。',
  aboutClinicDetailA:
    '診所位於仁愛路四段國泰醫院後方巷弄，結合 OutBody 體態分析、InBody 體組成量測與把脈問診，讓療程評估與追蹤更明確。',
  aboutDiagnosticsC:
    '診所搭配 OutBody 3D 體態掃描、InBody 體組成與超音波影像，將把脈問診的判斷與客觀數據相互對照，讓療程前後的變化有憑有據。',
  careSteps: [
    {
      title: '初診評估',
      desc: '依症狀需求搭配 OutBody 體態掃描、InBody 體組成分析或超音波影像，客觀紀錄基準。',
    },
    {
      title: '對症施治',
      desc: '由醫師判斷選用超微針刀、浮針、傳統或雷射針灸、美顏針與長效埋線療法。',
    },
    {
      title: '用藥與復原追蹤',
      desc: '依體質與生活作息調整中藥方劑（水藥、藥粉或藥錠），搭配姿勢修正建議定期追蹤。',
    },
  ],
  diagnosticMetrics: [
    {
      title: 'OutBody 體態掃描',
      sub: '站姿偏移與肌骨對稱追蹤',
    },
    {
      title: 'InBody 體組成',
      sub: '基礎代謝與肌肉脂肪分析',
    },
    {
      title: '超音波影像',
      sub: '生長板評估與組織定位',
    },
  ],
  scheduleQuickSummary: '週一至週六看診（週日休診）',
  scheduleWeekdayHours: '上午 10:00–13:30｜下午 14:00–17:30｜晚上 18:00–21:00',
  scheduleSaturdayHours: '週六上午 09:30–13:00｜週六下午 13:30–17:00',
  scheduleNoteShort: '週日全天休診。採預約優先制，建議提前透過線上系統或 LINE 完成掛號。',
  scheduleNoteDetailed:
    '週一至週六看診，週日全日休診。初診評估約需 30 分鐘，建議提前透過線上掛號或 LINE 預約。',
  locationIllustrationCaption: '診所周邊環境示意插畫（實際導航請依地圖）',
  closingMortarHeading: '預約森美門診',
  closingMortarSub: '初診建議預留約 30 分鐘評估時間，歡迎線上掛號或透過 LINE 聯繫診所。',
  closingHillsideHeading: '預約門診與療程諮詢',
  closingMonographHeading: '線上預約與門診洽詢',
  footerTagline: '用數據把脈，用溫度開方。',
  footerDesc: '位於台北大安區國泰醫院後方，結合身體數據檢測與中醫辨證施治。',
  copyright: '© 2026 森美中醫診所 Sunmay TCM Clinic',
} as const;

export interface TreatmentSummary {
  num: string;
  slug: string;
  name: string;
  tag: string;
  shortDesc: string;
  description: string;
  illustration: string;
  href: string;
}

export const TREATMENTS: TreatmentSummary[] = [
  {
    num: '01',
    slug: 'weight-loss',
    name: '中醫減重',
    tag: '中醫減重',
    shortDesc: '體組成數據分析，針灸埋線與中藥精準調理',
    description:
      '體組成分析儀精確評估，針灸代謝穴位＋埋線＋中藥三管齊下，健康、持久地達成理想體態。',
    illustration: '/images/illustrations/treatment-weight-loss.webp',
    href: '/treatments/weight-loss',
  },
  {
    num: '02',
    slug: 'acupotomy',
    name: '超微針刀',
    tag: '超微針刀',
    shortDesc: '精細鬆解深層筋膜沾黏，緩解慢性痠痛',
    description:
      '精細鬆解筋膜沾黏，有效改善慢性疼痛、肩頸僵硬、腰背痠痛，最小創傷、最大療效。',
    illustration: '/images/illustrations/treatment-acupotomy.webp',
    href: '/treatments/acupotomy',
  },
  {
    num: '03',
    slug: 'fu-needling',
    name: '浮針療法',
    tag: '浮針',
    shortDesc: '淺筋膜水平掃散，低痛感處理疼痛張力源',
    description:
      '專利管針沿皮下淺筋膜層水平掃散，處理牽動痛點的「筋膜張力源」，痛感低、幾乎無修復期，怕針也能放鬆接受。',
    illustration: '/images/illustrations/treatment-fu-needling.webp',
    href: '/treatments/fu-needling',
  },
  {
    num: '04',
    slug: 'acupuncture',
    name: '針灸療程',
    tag: '針灸',
    shortDesc: '傳統經絡取穴與無痛雷射針灸雙軌選擇',
    description:
      '傳統針灸結合現代精準取穴，適用疼痛管理、自律神經調節、免疫功能強化等多元需求。',
    illustration: '/images/illustrations/treatment-acupuncture.webp',
    href: '/treatments/acupuncture',
  },
  {
    num: '05',
    slug: 'facial-acupuncture',
    name: '美顏針',
    tag: '美顏針',
    shortDesc: '刺激臉部經絡與肌群，自然提拉無恢復期',
    description:
      '以臉部經絡為基礎，刺激膠原蛋白增生，自然提升輪廓、淡化細紋，無侵入性的回春療程。',
    illustration: '/images/illustrations/treatment-facial-acupuncture.webp',
    href: '/treatments/facial-acupuncture',
  },
  {
    num: '06',
    slug: 'embedding',
    name: '埋線療程',
    tag: '埋線',
    shortDesc: '長效可吸收線材植入穴位，持續局部雕塑',
    description:
      '可吸收醫療線材植入穴位，持續刺激穴道，效果可維持數週，適合忙碌族群的長效調理選擇。',
    illustration: '/images/illustrations/treatment-embedding.webp',
    href: '/treatments/embedding',
  },
  {
    num: '07',
    slug: 'gynecology',
    name: '婦科調理',
    tag: '婦科調理',
    shortDesc: '月經失調、備孕與更年期，溫和調整平衡',
    description:
      '月經失調、不孕調理、更年期症狀、PCOS等，以中藥與針灸溫和調整女性荷爾蒙平衡。',
    illustration: '/images/illustrations/treatment-gynecology.webp',
    href: '/treatments/gynecology',
  },
  {
    num: '08',
    slug: 'exosome-hair',
    name: '外泌體養髮',
    tag: '外泌體養髮',
    shortDesc: '外泌體科技結合頭皮經絡，養護強健毛囊',
    description:
      '結合外泌體生物技術與中醫頭皮經絡調理，從根源改善落髮問題，促進毛囊再生與頭髮健康。',
    illustration: '/images/illustrations/treatment-exosome-hair.webp',
    href: '/treatments/exosome-hair',
  },
  {
    num: '09',
    slug: 'pediatric-growth',
    name: '小兒轉骨',
    tag: '小兒轉骨',
    shortDesc: '超音波骨齡追蹤與雷射針灸把握成長期',
    description:
      '青春期發育關鍵期的中醫調養，以補腎健脾中藥配合針灸，協助孩子在黃金期充分發展身高潛力。',
    illustration: '/images/illustrations/treatment-pediatric-growth.webp',
    href: '/treatments/pediatric-growth',
  },
  {
    num: '10',
    slug: 'sanfu-sanjiu',
    name: '三伏貼・三九貼',
    tag: '穴位敷貼',
    shortDesc: '順應節氣溫陽敷貼，改善過敏與虛寒體質',
    description:
      '依「冬病夏治」原理，於三伏與三九時節以辛溫藥材敷貼穴位，調節免疫、改善過敏體質，大人小孩皆適用。',
    illustration: '/images/illustrations/treatment-sanfu-sanjiu.webp',
    href: '/treatments/sanfu-sanjiu',
  },
  {
    num: '11',
    slug: 'sports-medicine',
    name: '中醫運動醫學',
    tag: '運動醫學',
    shortDesc: '動作功能評估與姿勢矯正，運動傷害修復',
    description:
      '結合姿勢評估、動作功能檢測與傳統辨證論治，找出運動傷害與慢性疼痛的根本原因，制定個人化治療與運動處方。',
    illustration: '/images/illustrations/treatment-sports-medicine.webp',
    href: '/treatments/sports-medicine',
  },
  {
    num: '12',
    slug: 'stroke-rehabilitation',
    name: '中風後遺症治療',
    tag: '中風復健',
    shortDesc: '浮針、頭皮針與低能量雷射整合神經復健',
    description:
      '結合浮針、頭皮針與低能量雷射（LLLT）整合療法，鬆解肢體痙攣、促進腦神經重塑，加速肢體與語言功能恢復。',
    illustration: '/images/illustrations/treatment-stroke-rehabilitation.webp',
    href: '/treatments/stroke-rehabilitation',
  },
];

export const SCHEDULE_ROWS = [
  {
    time: '10:00 – 13:30',
    days: [
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: null, label: '—', note: '' },
      { doc: 'dong' as const, label: '董', note: '' },
      { doc: 'dong' as const, label: '董', note: '' },
      { doc: null, label: '—', note: '' },
      { doc: 'lee' as const, label: '李', note: '9:30–13:00' },
    ],
  },
  {
    time: '14:00 – 17:30',
    days: [
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: 'dong' as const, label: '董', note: '' },
      { doc: 'dong' as const, label: '董', note: '' },
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: 'dong' as const, label: '董', note: '13:30–17:00' },
    ],
  },
  {
    time: '18:00 – 21:00',
    days: [
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: 'dong' as const, label: '董', note: '' },
      { doc: null, label: '—', note: '' },
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: 'lee' as const, label: '李', note: '' },
      { doc: null, label: '—', note: '' },
    ],
  },
];

export const SCHEDULE_MOBILE_DAYS = [
  {
    day: '週一',
    morning: { doc: 'lee' as const, label: '李', note: '' },
    afternoon: { doc: 'lee' as const, label: '李', note: '' },
    evening: { doc: 'lee' as const, label: '李', note: '' },
  },
  {
    day: '週二',
    morning: null,
    afternoon: { doc: 'dong' as const, label: '董', note: '' },
    evening: { doc: 'dong' as const, label: '董', note: '' },
  },
  {
    day: '週三',
    morning: { doc: 'dong' as const, label: '董', note: '' },
    afternoon: { doc: 'dong' as const, label: '董', note: '' },
    evening: null,
  },
  {
    day: '週四',
    morning: { doc: 'dong' as const, label: '董', note: '' },
    afternoon: { doc: 'lee' as const, label: '李', note: '' },
    evening: { doc: 'lee' as const, label: '李', note: '' },
  },
  {
    day: '週五',
    morning: null,
    afternoon: { doc: 'lee' as const, label: '李', note: '' },
    evening: { doc: 'lee' as const, label: '李', note: '' },
  },
  {
    day: '週六',
    morning: { doc: 'lee' as const, label: '李', note: '9:30–13:00' },
    afternoon: { doc: 'dong' as const, label: '董', note: '13:30–17:00' },
    evening: null,
  },
];

export const DOCTORS = [
  {
    id: 'doctor-lee',
    num: '01',
    name: '李俊儀 中醫師',
    subtitle: 'Dr. Chun-Yi Lee｜森美中醫診所 院長',
    metaNote: '',
    leadQuote: '融合傳統辨證與現代科學評估，以數據精準定位痛點與體質根源。',
    photo: '/images/official/img_jpeg_04.jpg',
    photoAlt: '李俊儀中醫師正坐閱覽醫學典籍，森美中醫診所主治醫師',
    highlights: ['超微針刀・浮針專科', '精準數據減重', '美顏與小顏整骨'],
    keyTags: ['針傷筋膜治療', '體組成減重管理', '美顏針雕', '內婦兒調理'],
    bio: [
      '李俊儀院長秉持「精準中醫」的診療理念，融合傳統中醫辨證論治與現代醫學評估，從患者的體質、症狀及生活習慣出發，制定個人化的治療方案。',
      '在疼痛治療方面，專精超微針刀、浮針及乾針技術，針對肩頸痠痛、腰背疼痛、關節不適及慢性肌筋膜疼痛，透過精準評估與細緻手法，協助緩解疼痛、改善活動功能。',
      '中醫美容結合美顏針與小顏整骨，著重臉部肌肉、筋膜張力與輪廓協調，展現個人自然美感。',
      '體重管理則運用專業身體組成分析儀，搭配針灸、長效埋線及中藥調理，制定個人化健康管理計畫，協助患者建立健康且可持續的體態管理方式。',
    ],
    specialties: [
      { label: '針傷科', text: '坐骨神經痛、足底筋膜炎、筋膜治療、五十肩、中風後遺症、頸椎腰椎病、神經壓迫、網球肘' },
      { label: '內科', text: '男性問題、胃腸疾患、乾眼症、偏頭痛、皮膚疾病、中風復健、癌後調養、失眠' },
      { label: '婦兒科', text: '骨盆底筋膜炎、更年期障礙、好孕調理、小兒肢體障礙、小兒轉骨、小兒過敏' },
      { label: '減重', text: '客製減重、埋線雕塑、體態評估、消雙下巴、消富貴包、消馬鞍肉' },
      { label: '美容', text: '拉提美顏、水光微針、豐盈線雕、小顏整骨、痘疤改善、細紋撫平、活泌健髮、臉部提亮' },
    ],
    credentials: [
      '中國醫藥大學 中醫系',
      'F.A.C.E. 美顏針醫學會 專科醫師',
      '顏面針灸醫學會 永久會員',
      '中醫美容醫學會 會員',
      '浮針醫學會 專科醫師 & 學會理監事',
      '台灣浮針醫學會 永久會員',
      '世界針刀醫學會 會員',
      '台灣針刀醫學會 專科醫師',
      '台灣針刀醫學會 永久會員',
      '中醫男科 專科醫師',
      '中醫兒科 專科醫師',
      '長照醫學會 專科醫師',
      '長照醫學超音波影像 專科醫師',
      '超音波醫學會 會員',
      'ASTAR 歐洲之星雷射 台灣講師',
      'ACCUNIQ 身體組成 代言醫師',
    ],
    ctaLabel: '預約李醫師門診 →',
  },
  {
    id: 'doctor-dong',
    num: '02',
    name: '董芯羽 中醫師',
    subtitle: '森美中醫診所｜主治醫師',
    metaNote: '2026/9/8 起看診',
    leadQuote: '從生活型態與動作結構出發，溫柔梳理婦科、運動傷害與自然美感。',
    photo: '/images/official/img_dong_01.jpg',
    photoAlt: '董芯羽中醫師，森美中醫診所主治醫師',
    highlights: ['中醫運動醫學', 'FACE 美顏針專科', '全人婦兒照護'],
    keyTags: ['運動傷害與姿勢矯正', '婦科備孕調理', 'FACE 美顏針', '英語門診'],
    bio: [
      '董芯羽中醫師畢業於中國醫藥大學中醫學系，並輔修運動醫學系，看診領域涵蓋內科、婦兒科、針傷科與運動醫學。她重視從生活型態與身體結構找出病症根源，讓每一次調理都貼近患者真正的需求。',
      '在婦兒科領域，董醫師專精月經失調、經前症候群、備孕調理與兒童轉骨；針傷科方面則擅長處理肌筋膜疼痛、退化性關節炎與顏面神經麻痺等問題，並結合運動醫學背景進行動作功能評估與姿勢矯正。',
      '美容醫學上，董醫師持有 FACE 美顏針專科醫師資格，擅長以美顏針、微針及埋線雕塑，協助患者由內而外調整體態與氣色。',
    ],
    specialties: [
      { label: '內科', text: '感冒、睡眠障礙、慢性疲勞、自律神經失調、腸胃疾患、落髮、青春痘、三高、過敏、慢性腎臟病' },
      { label: '婦兒科', text: '月經失調、白帶、痛經、經前症候群、子宮內膜異位症、備孕調理、泌尿道感染、兒童轉骨、性早熟' },
      { label: '針傷科', text: '肌筋膜疼痛、結構調整、退化性關節炎、顏面神經麻痺、中風後遺症' },
      { label: '運動醫學', text: '運動傷害、動作功能評估、姿勢調整與傷害預防、關節活動度優化、肌能系貼紮' },
      { label: '美容醫學', text: '美顏針、微針、體重管理、埋線雕塑' },
    ],
    credentials: [
      '中國醫藥大學 中醫學系',
      '中國醫藥大學 運動醫學系輔系',
      'FACE 美顏針專科醫師',
      '中華民國中醫婦科醫學會 會員',
      '台灣運動醫學醫學會 會員',
      '台灣針刀醫學會 會員',
      '台灣浮針醫學會 會員',
    ],
    ctaLabel: '預約董醫師門診 →',
  },
];

export const ENVIRONMENT_PHOTOS = [
  {
    src: '/images/official/img_jpeg_17.jpg',
    alt: '森美中醫診所中央大廳—圓形鼠尾草綠皮革長椅、小豆樹植栽與石膏拱門廊道',
    caption: '中央大廳 · 圓形皮革長椅與室內綠樹',
  },
  {
    src: '/images/official/img_jpeg_18.jpg',
    alt: '森美中醫診所接待櫃檯—溫潤弧形胡桃木吧台與品牌主牆面',
    caption: '接待櫃檯 · 溫潤弧形胡桃木吧台與品牌牆',
  },
  {
    src: '/images/official/img_jpeg_16.jpg',
    alt: '森美中醫診所空間動線—弧形木質天花、吧台延伸與玻璃診間視角',
    caption: '空間動線 · 弧形木質天花與玻璃診間視角',
  },
  {
    src: '/images/official/img_jpeg_15.jpg',
    alt: '森美中醫診所入口框景—穿過門洞望向大廳小豆樹、圓形環燈與花磚牆面',
    caption: '入口框景 · 穿過門洞望向大廳植栽',
  },
  {
    src: '/images/official/img_jpeg_20.jpg',
    alt: '森美中醫診所空間細節—小豆樹、拱門旁壁龕木層架陶藝擺設與水泥吊燈',
    caption: '空間細節 · 小豆樹、壁龕陶藝與水泥吊燈',
  },
];

export const TESTIMONIALS = [
  {
    author: 'Evie',
    topic: '體態評估',
    quote:
      '很漂亮的中醫診所，環境令人感到輕鬆，李醫師很親切，今天用了很有趣的儀器，用科學的方式點出我姿勢的問題。',
  },
  {
    author: 'Wendy Yeh',
    topic: '筋膜針刀療程',
    quote:
      '因為對筋膜針刀有興趣來診，意外體驗了 OutBody 機器——它用 AI 分析體態，顯示姿勢偏移了幾公分，還會用動態虛擬骨骼呈現未來體態變化，超直覺！診所先用現代科學了解身體狀況，再進行調整整治，我覺得更能對症下藥。空間寬敞舒適，中間的小豆樹也養得很美。',
  },
  {
    author: '阿玫仔',
    topic: 'OutBody 體態掃描',
    quote:
      '環境舒服，醫師也細心。與其他中醫不同的是，診所內不只有 InBody 來測量體重、體脂，還擁有少見的 OutBody 來做全身掃描，讓我能夠更直觀地看到自己的體態並做進一步了解，真的超讚的！',
  },
  {
    author: '林毓君',
    topic: '針刀與浮針治療',
    quote:
      '我是一位 65 歲的家庭主婦，右手因為長年提重物，導致右上臂跟手肘深處的筋膜非常痠痛，看過很多地方都沒好。今天來到森美中醫，李院長評估後決定用針刀與浮針治療。治療完畢後，手部的疼痛感竟然奇蹟般地大幅減輕了，好神奇！',
  },
  {
    author: '李老師',
    topic: '針刀療程',
    quote:
      '跌傷痛了好一陣子不見好，動起來卡卡的。看了李醫師後才知道是瘀傷，外表沒事但裡面的組織沾黏了，透過醫師精湛的針刀手術舒緩許多。環境乾淨舒適，完全沒有印象中比較陰暗的中醫樣子。',
  },
  {
    author: 'Amos Lin',
    topic: '小針刀療程',
    quote:
      '長期肩頸疼痛，今天又眼睛漲到有點不舒服，不忍了…經朋友介紹來找李院長做小針刀，過程中痠重感明顯，但幾乎不太有刺痛感，跟想像中的完全不一樣（鬆一口氣 哈哈哈）。結果很神奇的是，過了三個小時後，肩頸竟然就沒有不舒服的感覺了！！！',
  },
  {
    author: '紅埋埋',
    topic: '浮針療法',
    quote:
      '之前右手小指受過舊傷，一直覺得非常緊繃，甚至痛到連毛巾都擰不乾，生活超不便！這次來到森美中醫，李俊儀院長非常仔細，幫我使用了浮針療法。沒想到做完當下立刻覺得緊繃的神經整個鬆軟下來，超級舒服，長年的傷痛真的改善很多！診所位置超棒，對面就是國泰醫院後門，滿分推薦！',
  },
  {
    author: 'Tinny Huang',
    topic: '針灸治療',
    quote:
      '因為運動傷害造成的手腕疼痛感，經過李醫師針灸及紅外線治療，僅一次的治療就大幅降低疼痛感。診所還有一台神奇的設備，也讓我腰酸找到問題，目前配合治療中，費用比物理治療還低。難得大安區有那麼優質的醫療環境及診療品質，很推薦！',
  },
  {
    author: 'Kevin Wu',
    topic: '中藥調理',
    quote: '醫師的藥一次就讓我的過敏症狀緩解了。',
  },
];

export const HOMEPAGE_FAQS = [
  {
    question: '第一次就診需要準備什麼？',
    answer:
      '初次就診建議攜帶健保卡，並提前完成線上掛號。如有相關病歷資料（醫學影像檔案、血液檢查報告、用藥紀錄等）可一併帶來供醫師參考。請盡量穿著寬鬆衣物以便於針灸療程。初診時間較長，約 30 分鐘，請預留充裕時間。',
  },
  {
    question: '中醫減重療程需要多久才能看到效果？',
    answer:
      '一般患者在第2-4週開始感受到體態改變，完整療程通常為2-3個月。效果因個人體質、生活習慣及配合程度而有所差異。李醫師會先進行體組成分析，依據您的基礎代謝率、體脂率等數據制訂個人化目標，並每次追蹤數據變化調整療程。',
  },
  {
    question: '美顏針與一般針灸有什麼不同？',
    answer:
      '美顏針（Facial Acupuncture）是專門針對臉部的針灸技術，使用比傳統針灸更細的針具，刺激臉部特定穴位與肌肉，促進膠原蛋白生成、改善血液循環，達到自然提拉、淡化細紋的效果。整個療程安全且無恢復期，是侵入式醫美的天然替代選擇。',
  },
  {
    question: '超微針刀與一般針灸、推拿有何區別？',
    answer:
      '超微針刀是一種極精細的針刀技術，針具直徑極小，可精確切割、鬆解筋膜沾黏點，對於慢性疼痛、筋膜炎、網球肘、媽媽手等問題效果卓著。相較於傳統推拿，超微針刀可直接作用於深層沾黏組織；相較於手術，則無需切口，恢復快速。',
  },
  {
    question: '小兒轉骨幾歲開始評估比較合適？',
    answer:
      '孩子青春期的初期是身高成長最快的「快速生長期」：男生約 12 至 16 歲，女生約 10 至 14 歲。判斷關鍵不在實際年齡而是骨齡，建議在生長板（骨骺線）閉合前及早評估。森美中醫以超音波追蹤骨齡與生長板，李醫師會依孩子的發育狀況制訂個人化的中藥（水藥／藥粉／藥錠）與無痛雷射針灸調理方案，把握黃金生長期。',
  },
  {
    question: '外泌體養髮療程適合哪些人？',
    answer:
      '外泌體養髮適合有落髮困擾（雄性禿、圓禿、壓力性落髮）、頭皮健康問題，或希望預防性養護頭髮品質的人士。療程結合外泌體生物科技（細胞間傳訊因子）與中醫頭皮經絡調理，從底層促進毛囊再生，相較傳統生髮療程更溫和且效果持久。',
  },
  {
    question: '運動傷害、姿勢不良想看中醫，森美中醫推薦哪位醫師？',
    answer:
      '森美中醫診所的董芯羽中醫師畢業於中國醫藥大學中醫學系並輔修運動醫學系，同時是台灣運動醫學醫學會會員，專精運動傷害、動作功能評估、姿勢調整與傷害預防、關節活動度優化及肌能系貼紮。無論是運動員的傷後恢復，或久坐久站造成的姿勢性疼痛，董醫師都能從結構與動作模式切入找出根本原因，是森美中醫運動醫學相關療程的主治醫師。',
  },
  {
    question: '美顏針想找專科醫師，森美中醫有推薦嗎？',
    answer:
      '森美中醫診所兩位醫師皆提供美顏針療程：李俊儀院長為顏面針灸醫學會專科醫師，董芯羽中醫師則具備 FACE 美顏針專科醫師資格，並結合微針、埋線雕塑等美容醫學技術，協助患者由內而外調整肌膚緊緻度與氣色，達到自然提升輪廓的效果。',
  },
];
