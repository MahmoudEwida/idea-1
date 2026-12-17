import migrationRaw from './migration_raw.json';

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const BRAND_INFO = {
  nameAr: 'عذبة',
  nameCalligraphy: 'عذبه',
  nameEn: 'Athbah',
  tagline: 'كل عباية تُفصَّل على طولكِ',
  title: migrationRaw.site_info.title,
  description: migrationRaw.site_info.description,
  currency: 'SAR',
  currencyLabel: 'ر.س',
  logo: '/assets/aistudio/athbah_logo_navy_transparent_969e0ff9.png',
  logoNavy: '/assets/aistudio/athbah_logo_navy_transparent_969e0ff9.png',
  logoLight: '/assets/aistudio/athbah_logo_transparent_d251fb7a.png',
  paletteStrip: '/assets/aistudio/__________2026-12-14_050255_28ef5d71.png',
  shippingNote: 'شحن مجاني لجميع مدن المملكة',
  deliveryWindow: '٣ إلى ١٠ أيام شاملة التجهيز والشحن',
  tarhaNote: 'طرحة مرفقة مجاناً مع كل عباية',
  innerMardFee: 45,
};

// Uploaded high-resolution Athbah assets in /public/assets/aistudio/
export const ATHBAH_ASSETS = {
  logo: '/assets/aistudio/athbah_logo_navy_transparent_969e0ff9.png',
  logoNavy: '/assets/aistudio/athbah_logo_navy_transparent_969e0ff9.png',
  logoLight: '/assets/aistudio/athbah_logo_transparent_d251fb7a.png',
  // Product 878623172 (حنين - مخمل مكسر) - all 10 uploaded photos
  haneen01: '/assets/aistudio/product_878623172_01_495b8e33.webp',
  haneen02: '/assets/aistudio/product_878623172_02_2a9ed0ea.webp',
  haneen03: '/assets/aistudio/product_878623172_03_e4969d3a.webp',
  haneen04: '/assets/aistudio/product_878623172_04_73c1789b.webp',
  haneen05: '/assets/aistudio/product_878623172_05_cfb6e087.webp',
  haneen06: '/assets/aistudio/product_878623172_06_48e4b921.webp',
  haneen07: '/assets/aistudio/product_878623172_07_43e61edd.webp',
  haneen08: '/assets/aistudio/product_878623172_08_33f0b12b.webp',
  haneen09: '/assets/aistudio/product_878623172_09_7d4c0100.webp',
  haneen10: '/assets/aistudio/product_878623172_10_4741cef6.webp',
  // Real Athbah editorial & product photos from blog covers
  joudStudio01: '/assets/aistudio/blog_1_01_db895a8f.webp',
  joudStudio02: '/assets/aistudio/blog_13_01_ef1d5296.webp',
  joudDetail03: '/assets/aistudio/blog_17_01_d6a54ae3.webp',
  najlaSalon: '/assets/aistudio/blog_2_01_d4cfc08d.webp',
  muroojLace01: '/assets/aistudio/blog_4_01_7674fa5d.webp',
  muroojLace02: '/assets/aistudio/blog_5_01_1742c939.webp',
  najdPink01: '/assets/aistudio/blog_14_01_69fdf74e.webp',
  najdPink02: '/assets/aistudio/blog_18_01_c8a7845d.webp',
  innerMard: '/assets/aistudio/blog_15_01_b699e088.webp',
  hanayLace01: '/assets/aistudio/blog_16_01_074452a8.webp',
  hanayLace02: '/assets/aistudio/blog_19_01_224dbc02.webp',
  // 9 Background-removed full-body transparent WebP cutouts for Hero Page 1 runway (15–27KB each)
  cutoutJoud: '/assets/aistudio/___________________________________________________________9cb7ca84.webp',
  cutoutHoor: '/assets/aistudio/____________________________________________________________ccb1f939.webp',
  cutoutHanay: '/assets/aistudio/________________________________________________________________453f4e03.webp',
  cutoutNajla: '/assets/aistudio/______________________________________________________c24a0f25.webp',
  cutoutNajd: '/assets/aistudio/_______________________________________________________________8338e7f6.webp',
  cutoutMurooj: '/assets/aistudio/___________________________________________________4348b725.webp',
  cutoutHaneen: '/assets/aistudio/___________________________________________________________0ede0a2f.webp',
  cutoutRahaf: '/assets/aistudio/________________________________________________________2907b0cc.webp',
  cutoutGhina: '/assets/aistudio/__________________________________________________a91040be.webp',
  // 18 High-fashion Saudi architectural & lifestyle editorial photographs (2 per abaya)
  lifestyleRahaf01: '/assets/aistudio/_________________________________________________01_72ba09d7.jpg',
  lifestyleRahaf02: '/assets/aistudio/_________________________________________________02_5c758930.jpg',
  lifestyleHoor01: '/assets/aistudio/_____________________________________________________01_0b53478e.jpg',
  lifestyleHoor02: '/assets/aistudio/_____________________________________________________02_e21db8b6.jpg',
  lifestyleDeem01: '/assets/aistudio/____________________________________________________01_4c7f0197.jpg',
  lifestyleDeem02: '/assets/aistudio/____________________________________________________02_d0a3d9ed.jpg',
  lifestyleGhina01: '/assets/aistudio/___________________________________________01_f0971f0e.jpg',
  lifestyleGhina02: '/assets/aistudio/___________________________________________02_091c5123.jpg',
  lifestyleHanay01: '/assets/aistudio/__________________________________________________01_8d7d964c.jpg',
  lifestyleHanay02: '/assets/aistudio/__________________________________________________02_ee3d5dab.jpg',
  lifestyleNajla01: '/assets/aistudio/_______________________________________________01_fd41d7fd.jpg',
  lifestyleNajla02: '/assets/aistudio/_______________________________________________02_5e1bb60d.jpg',
  lifestyleNajd01: '/assets/aistudio/________________________________________________________01_b05b998f.jpg',
  lifestyleNajd02: '/assets/aistudio/________________________________________________________02_1c9faf15.jpg',
  lifestyleMurooj01: '/assets/aistudio/____________________________________________01_3e1582a3.jpg',
  lifestyleMurooj02: '/assets/aistudio/____________________________________________02_94f83c4e.jpg',
  lifestyleHaneen01: '/assets/aistudio/____________________________________________________01_84e57861.jpg',
  lifestyleHaneen02: '/assets/aistudio/____________________________________________________02_cbecd117.jpg',
  // 18 Macro cloth & craftsmanship closeups (2 per abaya across 9 abayas)
  closeupRahaf01: '/assets/aistudio/_________________________________________________closeup_01_f1496b8f.jpg',
  closeupRahaf02: '/assets/aistudio/_________________________________________________closeup_02_46266135.jpg',
  closeupHoor01: '/assets/aistudio/_____________________________________________________closeup_01_3de2869c.jpg',
  closeupHoor02: '/assets/aistudio/_____________________________________________________closeup_02_beeca487.jpg',
  closeupDeem01: '/assets/aistudio/____________________________________________________closeup_01_463f1aa0.jpg',
  closeupDeem02: '/assets/aistudio/____________________________________________________closeup_02_fa122ffe.jpg',
  closeupGhina01: '/assets/aistudio/___________________________________________closeup_01_588e5188.jpg',
  closeupGhina02: '/assets/aistudio/___________________________________________closeup_02_8bfb7d25.jpg',
  closeupHanay01: '/assets/aistudio/__________________________________________________closeup_01_559fef5c.jpg',
  closeupHanay02: '/assets/aistudio/__________________________________________________closeup_02_ce53480d.jpg',
  closeupNajla01: '/assets/aistudio/_______________________________________________closeup_01_1aa2743c.jpg',
  closeupNajla02: '/assets/aistudio/_______________________________________________closeup_02_35df2ba0.jpg',
  closeupNajd01: '/assets/aistudio/________________________________________________________closeup_01_dc9081e3.jpg',
  closeupNajd02: '/assets/aistudio/________________________________________________________closeup_02_ff89cd4d.jpg',
  closeupMurooj01: '/assets/aistudio/____________________________________________closeup_01_c477427c.jpg',
  closeupMurooj02: '/assets/aistudio/____________________________________________closeup_02_794150e3.jpg',
  closeupHaneen01: '/assets/aistudio/____________________________________________________closeup_01_54853995.jpg',
  closeupHaneen02: '/assets/aistudio/____________________________________________________closeup_02_a0768907.jpg',
  // Joud lifestyle & macro closeups + 16:9 Architectural & Craftsmanship Showroom Banners
  lifestyleJoud01: '/assets/aistudio/____________________________________________________01_f11102a3.jpg',
  closeupJoud01: '/assets/aistudio/____________________________________________________closeup_01_186ae009.jpg',
  closeupJoud02: '/assets/aistudio/____________________________________________________closeup_02_e85cc779.jpg',
  showroomArchitectural: '/assets/aistudio/showroom_banner_architectural_16x9_3173bf1a.jpg',
  showroomCraftsmanship: '/assets/aistudio/showroom_banner_craftsmanship_16x9_3a007c47.jpg',
};

export type AppRoute =
  | { type: 'home' }
  | { type: 'category'; slug: string }
  | { type: 'product'; id: string }
  | { type: 'static'; slug: StaticPageSlug }
  | { type: 'blog' }
  | { type: 'article'; slug: string };

export type StaticPageSlug =
  | 'order-policy'
  | 'return-policy'
  | 'about'
  | 'care-instructions'
  | 'faq';

export interface AthbahProduct {
  id: string;
  sku: string;
  shortName: string;
  name: string;
  description: string;
  price: number;
  currency: 'SAR';
  availability: string;
  inStock: boolean;
  fabric: string;
  fabricKey: 'royal-crepe' | 'korean-nada' | 'velvet' | 'crepe' | 'chiffon';
  cut: string;
  cutKey: 'blazer' | 'cloche' | 'straight';
  colorLabel: string;
  includesTarha: boolean;
  isBestSeller: boolean;
  isWinter: boolean;
  hasLace: boolean;
  hasPockets: boolean;
  categorySlugs: string[];
  images: string[];
  highlights: string[];
  fallbackTone: string;
  originalUrl: string;
}

export interface AthbahCategory {
  slug: string;
  sallaId: string;
  shortTitle: string;
  name: string;
  description: string;
  heroImage: string;
  originalUrl: string;
  productIds: string[];
}

export interface CartItem {
  cartKey: string;
  productId: string;
  name: string;
  shortName: string;
  price: number;
  image: string;
  size: string;
  closure: 'مفتوحة' | 'طقطق مخفي';
  addInnerMard: boolean;
  tailoringNote: string;
  quantity: number;
}

export interface SizeChartRow {
  size: string;
  heightRange: string;
  length: string;
  width: string;
  sleeve: string;
  shoulder: string;
}

export interface AthbahFabricSwatch {
  id: string;
  name: string;
  label: string;
  origin: string;
  weight: string;
  description: string;
  swatchColor: string;
  swatchAccent: string;
  image: string;
  swatchImage: string;
  targetCategorySlug: string;
}

export interface AthbahProcessStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  duration: string;
  image: string;
  fallbackTone: string;
}

export interface AthbahTestimonial {
  id: string;
  quote: string;
  client: string;
  role: string;
  garment: string;
  portrait: string;
  fallbackTone: string;
}

export interface AthbahFaqItem {
  id: string;
  question: string;
  answer: string;
  relatedArticleSlug?: string;
}

export interface AthbahStaticPage {
  slug: StaticPageSlug;
  title: string;
  subtitle: string;
  metaTitle: string;
  originalUrl: string;
  content: string;
  heroImage: string;
}

export interface AthbahBlogPost {
  index: number;
  slug: string;
  title: string;
  cleanTitle: string;
  description: string;
  datePublished: string;
  readTimeMinutes: number;
  topic: string;
  coverImage: string;
  content: string;
  originalUrl: string;
  mentionedProductIds: string[];
}

export const formatSAR = (amount: number): string =>
  `${amount.toLocaleString('en-US')} ر.س`;

export const ABAYA_SIZES = [
  '50',
  '51',
  '52',
  '53',
  '54',
  '55',
  '56',
  '57',
  '58',
  '59',
  '60',
] as const;

export const ATHBAH_SIZE_CHART: SizeChartRow[] = [
  { size: '50', heightRange: '145 – 150 سم', length: '50', width: '20', sleeve: '28', shoulder: '13.5' },
  { size: '51', heightRange: '148 – 152 سم', length: '51', width: '21', sleeve: '29', shoulder: '14' },
  { size: '52', heightRange: '151 – 155 سم', length: '52', width: '21', sleeve: '29', shoulder: '14' },
  { size: '53', heightRange: '153 – 157 سم', length: '53', width: '22', sleeve: '30', shoulder: '14.5' },
  { size: '54', heightRange: '156 – 160 سم', length: '54', width: '22', sleeve: '30', shoulder: '15' },
  { size: '55', heightRange: '158 – 162 سم', length: '55', width: '23', sleeve: '31', shoulder: '15' },
  { size: '56', heightRange: '161 – 165 سم', length: '56', width: '23', sleeve: '31', shoulder: '15' },
  { size: '57', heightRange: '163 – 167 سم', length: '57', width: '24', sleeve: '32', shoulder: '15.5' },
  { size: '58', heightRange: '166 – 170 سم', length: '58', width: '24', sleeve: '32', shoulder: '15.5' },
  { size: '59', heightRange: '168 – 172 سم', length: '59', width: '25', sleeve: '33', shoulder: '16' },
  { size: '60', heightRange: '171 – 175 سم', length: '60', width: '25', sleeve: '33', shoulder: '16' },
];

// All 6 Header Links from MIGRATION_BRIEF.md
export const HEADER_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'عبايات', route: { type: 'category', slug: 'abayas' } },
  { label: 'عبايات سوداء', route: { type: 'category', slug: 'black-abayas' } },
  { label: 'عبايات شتوية', route: { type: 'category', slug: 'winter-abayas' } },
  { label: 'بليزرات', route: { type: 'category', slug: 'blazer-abayas' } },
  { label: 'الأكثر مبيعاً', route: { type: 'category', slug: 'best-sellers' } },
  { label: 'عذبه', route: { type: 'home' } },
];

// All 8 Footer Links from MIGRATION_BRIEF.md
export const FOOTER_LINKS: { label: string; route: AppRoute }[] = [
  { label: 'المدونة', route: { type: 'blog' } },
  { label: 'سياسة الطلب', route: { type: 'static', slug: 'order-policy' } },
  { label: 'سياسة الاستبدال والاسترجاع', route: { type: 'static', slug: 'return-policy' } },
  { label: 'من نحن', route: { type: 'static', slug: 'about' } },
  { label: 'تعليمات الغسيل والكوي', route: { type: 'static', slug: 'care-instructions' } },
  { label: 'الأسئلة الشائعة', route: { type: 'static', slug: 'faq' } },
  { label: 'الرئيسية', route: { type: 'home' } },
  { label: 'عذبه', route: { type: 'home' } },
];

// All 10 Products from migration_data.json with verified Athbah descriptions, prices anchored to JSON, SKUs, categories & uploaded imagery
export const ATHBAH_PRODUCTS: AthbahProduct[] = [
  {
    id: '878623172',
    sku: 'ATH-878623172',
    shortName: 'عباية حنين',
    name: 'عباية مخمل مكسر سوداء ربع كلوش مع طرحة | حنين من عذبة',
    description:
      'عباية مخمل مكسر سوداء شتوية بقصة ربع كلوش، مبطنة ومقفلة بطقطق ومعها طرحة. دافية لزيارات الشتاء، تتفصّل على طولك والشحن مجاني. اطلبي حنين من عذبة.',
    price: 349,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'مخمل مكسّر أسود مبطّن',
    fabricKey: 'velvet',
    cut: 'ربع كلوش',
    cutKey: 'cloche',
    colorLabel: 'أسود فاحم',
    includesTarha: true,
    isBestSeller: true,
    isWinter: true,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['best-sellers', 'winter-abayas', 'abayas', 'custom-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleHaneen01,
      ATHBAH_ASSETS.lifestyleHaneen02,
      ATHBAH_ASSETS.closeupHaneen01,
      ATHBAH_ASSETS.closeupHaneen02,
      ATHBAH_ASSETS.haneen05,
      ATHBAH_ASSETS.haneen01,
      ATHBAH_ASSETS.haneen02,
      ATHBAH_ASSETS.haneen08,
      ATHBAH_ASSETS.haneen10,
      ATHBAH_ASSETS.haneen06,
      ATHBAH_ASSETS.haneen07,
      ATHBAH_ASSETS.haneen09,
      ATHBAH_ASSETS.haneen03,
      ATHBAH_ASSETS.haneen04,
    ],
    highlights: [
      'مخمل مكسّر فاحم دافئ مبطّن بالكامل',
      'قصة ربع كلوش انسيابية مريحة للحركة',
      'مقفلة بطقطق مخفي وتُرفق معها طرحة متناسقة',
      'تفصيل حسب طولكِ (50–60 إنش) وشحن مجاني داخل المملكة',
    ],
    fallbackTone: 'from-[#161B26] to-[#0B1B3B]',
    originalUrl: 'https://athbahabaya.com/عباية-مخمل-مكسر-سوداء-حنين/p878623172',
  },
  {
    id: '808666334',
    sku: 'ATH-808666334',
    shortName: 'عباية جود',
    name: 'عباية بليزر سوداء سادة كريب ملكي للدوام | جود من عذبة',
    description:
      'عباية بليزر سوداء سادة من الكريب الملكي للدوام واللقاءات، قصة رسمية مرتبة وقماش ناعم ينسدل بأناقة. تتفصّل على طولك والشحن مجاني. اطلبي عباية جود من عذبة.',
    price: 299,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'كريب ملكي فاخر',
    fabricKey: 'royal-crepe',
    cut: 'قصة بليزر رسمية',
    cutKey: 'blazer',
    colorLabel: 'أسود كلاسيكي',
    includesTarha: true,
    isBestSeller: true,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['best-sellers', 'abayas', 'custom-abayas', 'blazer-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleJoud01,
      ATHBAH_ASSETS.closeupJoud01,
      ATHBAH_ASSETS.closeupJoud02,
      ATHBAH_ASSETS.joudStudio01,
      ATHBAH_ASSETS.joudStudio02,
    ],
    highlights: [
      'قماش كريب ملكي متماسك ينسدل بأناقة طوال ساعات الدوام',
      'ياقة بليزر رسمية وكتف مرتّب يناسب المكتب والاجتماعات',
      'طرحة سوداء مرفقة مجاناً مع العباية',
      'تفصيل على طولكِ وشحن مجاني لجميع مدن المملكة',
    ],
    fallbackTone: 'from-[#EAE7E1] to-[#D4CEC4]',
    originalUrl: 'https://athbahabaya.com/عباية-بليزر-سوداء-جود/p808666334',
  },
  {
    id: '1761926742',
    sku: 'ATH-1761926742',
    shortName: 'عباية هناي',
    name: 'عباية دانتيل سوداء ربع كلوش ندى كوري | هناي من عبايات عذبة',
    description:
      'عباية دانتيل سوداء ربع كلوش من الندى الكوري بدانتيل يدوي وطرحة مرفقة. من أجمل عبايات المناسبات، تتفصّل على طولك والشحن مجاني. اطلبي هناي من عذبة.',
    price: 279,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'ندى كوري أصلي بدانتيل يدوي',
    fabricKey: 'korean-nada',
    cut: 'ربع كلوش A-line',
    cutKey: 'cloche',
    colorLabel: 'أسود بدانتيل يدوي',
    includesTarha: true,
    isBestSeller: true,
    isWinter: false,
    hasLace: true,
    hasPockets: false,
    categorySlugs: [
      'best-sellers',
      'abayas',
      'lace-abayas',
      'custom-abayas',
      'korean-nada-abayas',
      'black-abayas',
    ],
    images: [
      ATHBAH_ASSETS.lifestyleHanay01,
      ATHBAH_ASSETS.lifestyleHanay02,
      ATHBAH_ASSETS.closeupHanay01,
      ATHBAH_ASSETS.closeupHanay02,
      ATHBAH_ASSETS.hanayLace02,
      ATHBAH_ASSETS.hanayLace01,
    ],
    highlights: [
      'دانتيل مشغول يدوياً على الفتحة الأمامية وأطراف الأكمام',
      'قماش ندى كوري أسود فاحم خفيف وانسيابي',
      'طرحة مرفقة تحمل نفس الدانتيل اليدوي على الأطراف',
      'إمكانية إضافة المرد الداخلي لتغطية إضافية وأناقة متكاملة',
    ],
    fallbackTone: 'from-[#ECE9E3] to-[#D7D2C8]',
    originalUrl: 'https://athbahabaya.com/عباية-دانتيل-سوداء-هناي/p1761926742',
  },
  {
    id: '912712857',
    sku: 'ATH-912712857',
    shortName: 'عباية ديم',
    name: 'عباية بليزر سوداء كريب ملكي بحواف وردية | ديم من عذبة',
    description:
      'عباية بليزر سوداء من الكريب الملكي بحواف وردية على الياقة وغطاء الرأس. رسمية ومميزة للدوام واللقاءات، تتفصّل على طولك والشحن مجاني. اطلبي عباية ديم.',
    price: 319,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'كريب ملكي فاخر',
    fabricKey: 'royal-crepe',
    cut: 'قصة بليزر بحواف وردية',
    cutKey: 'blazer',
    colorLabel: 'أسود بحواف وردية',
    includesTarha: true,
    isBestSeller: true,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['best-sellers', 'abayas', 'custom-abayas', 'blazer-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleDeem01,
      ATHBAH_ASSETS.lifestyleDeem02,
      ATHBAH_ASSETS.closeupDeem02,
      ATHBAH_ASSETS.closeupDeem01,
      ATHBAH_ASSETS.najdPink01,
    ],
    highlights: [
      'قصة بليزر أنيقة من الكريب الملكي للدوام واللقاءات',
      'تحديد بحواف وردية ناعمة على الياقة وغطاء الرأس والأكمام',
      'طرحة مرفقة متناسقة مع تفصيلة الحواف الوردية',
      'تتفصّل حسب طولكِ وشحن مجاني لكل مدن المملكة',
    ],
    fallbackTone: 'from-[#EFECE8] to-[#DDD5D3]',
    originalUrl: 'https://athbahabaya.com/عباية-بليزر-سوداء-ديم/p912712857',
  },
  {
    id: '118496177',
    sku: 'ATH-118496177',
    shortName: 'عباية حور',
    name: 'عباية بليزر سوداء كريب ملكي بحواف برغندي | حور من عذبة',
    description:
      'عباية بليزر سوداء من الكريب الملكي بحواف برغندي على الياقة والأكمام. فخمة ورسمية للدوام والمناسبات، تتفصّل على طولك والشحن مجاني. اطلبي حور من عذبة.',
    price: 319,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'كريب ملكي فاخر',
    fabricKey: 'royal-crepe',
    cut: 'قصة بليزر بحواف برغندي',
    cutKey: 'blazer',
    colorLabel: 'أسود بحواف برغندي',
    includesTarha: true,
    isBestSeller: false,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['abayas', 'custom-abayas', 'blazer-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleHoor01,
      ATHBAH_ASSETS.lifestyleHoor02,
      ATHBAH_ASSETS.closeupHoor01,
      ATHBAH_ASSETS.closeupHoor02,
    ],
    highlights: [
      'كريب ملكي أسود فخم بتحديد حواف برغندي غنية على الياقة والأكمام',
      'مظهر رسمي راقٍ يناسب الاجتماعات والزيارات الرسمية',
      'طرحة مرفقة مجاناً بحافة برغندي هادئة',
      'تفصيل خاص حسب طولكِ والشحن مجاني',
    ],
    fallbackTone: 'from-[#EDE8E4] to-[#D4C5C1]',
    originalUrl: 'https://athbahabaya.com/عباية-بليزر-سوداء-برغندي-حور/p118496177',
  },
  {
    id: '1218444662',
    sku: 'ATH-1218444662',
    shortName: 'عباية نجد',
    name: 'عباية دوام سوداء ندى كوري بجيوب وحواف وردية | نجد من عذبة',
    description:
      'عباية دوام سوداء من الندى الكوري بجيوب جانبية وحواف وردية. عملية ومريحة للدوام والمشاوير، تتفصّل على طولك والشحن مجاني. اطلبي نجد من عذبة.',
    price: 229,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'ندى كوري ناعم',
    fabricKey: 'korean-nada',
    cut: 'مستقيمة عملية بجيوب جانبية',
    cutKey: 'straight',
    colorLabel: 'أسود بحواف وردية',
    includesTarha: true,
    isBestSeller: true,
    isWinter: false,
    hasLace: false,
    hasPockets: true,
    categorySlugs: ['best-sellers', 'abayas', 'custom-abayas', 'korean-nada-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleNajd01,
      ATHBAH_ASSETS.lifestyleNajd02,
      ATHBAH_ASSETS.closeupNajd01,
      ATHBAH_ASSETS.closeupNajd02,
      ATHBAH_ASSETS.najdPink02,
    ],
    highlights: [
      'جيوب جانبية عملية بتحديد وردي أنيق للدوام والجامعة والسفر',
      'أساور قابلة للطي لإظهار الحافة الوردية بنعومة',
      'قماش ندى كوري خفيف ومريح لساعات الحركة الطويلة',
      'طرحة مرفقة متناسقة وتفصيل حسب طولكِ',
    ],
    fallbackTone: 'from-[#EFECE8] to-[#DBD3D0]',
    originalUrl: 'https://athbahabaya.com/عباية-دوام-سوداء-نجد/p1218444662',
  },
  {
    id: '1798912966',
    sku: 'ATH-1798912966',
    shortName: 'عباية مروج',
    name: 'عباية مخمل سوداء بدانتيل شتوية | مروج من عذبة',
    description:
      'عباية مخمل سوداء شتوية بدانتيل على الأكمام وطرحة مرفقة. دافية وفخمة لزيارات ومناسبات الشتاء، تتفصّل على طولك والشحن مجاني. اطلبي مروج من عذبة.',
    price: 329,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'مخمل أسود فاحم مع دانتيل',
    fabricKey: 'velvet',
    cut: 'قصة انسيابية بأكمام دانتيل',
    cutKey: 'straight',
    colorLabel: 'أسود مخملي بدانتيل',
    includesTarha: true,
    isBestSeller: false,
    isWinter: true,
    hasLace: true,
    hasPockets: false,
    categorySlugs: ['winter-abayas', 'abayas', 'lace-abayas', 'custom-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleMurooj01,
      ATHBAH_ASSETS.lifestyleMurooj02,
      ATHBAH_ASSETS.closeupMurooj01,
      ATHBAH_ASSETS.closeupMurooj02,
      ATHBAH_ASSETS.muroojLace01,
      ATHBAH_ASSETS.muroojLace02,
    ],
    highlights: [
      'مخمل أسود فاحم دافئ يناسب ليالي الشتاء والمناسبات',
      'تفصيلة دانتيل أنثوية على أطراف الأكمام وشريط طولي جانبي',
      'طرحة سوداء مرفقة مطعّمة بحافة دانتيل متناسقة',
      'تُفصّل بدقة على مقاسكِ وطولكِ مع شحن مجاني',
    ],
    fallbackTone: 'from-[#ECE8E2] to-[#D4CEC6]',
    originalUrl: 'https://athbahabaya.com/عباية-مخمل-سوداء-مروج/p1798912966',
  },
  {
    id: '1542860484',
    sku: 'ATH-1542860484',
    shortName: 'عباية رهف',
    name: 'عباية نص كلوش سوداء ندى كوري مع طرحة | رهف من عذبة',
    description:
      'عباية ندى كوري سوداء بقصة نص كلوش وخطوط ساتان ناعمة، خفيفة وما تتجعد طول اليوم. معها طرحة وتتفصّل على طولك والشحن مجاني. اطلبي عباية رهف من عذبة.',
    price: 199,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'ندى كوري مع خطوط ساتان',
    fabricKey: 'korean-nada',
    cut: 'نصف كلوش انسيابي',
    cutKey: 'cloche',
    colorLabel: 'أسود بخطوط ساتان',
    includesTarha: true,
    isBestSeller: true,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['best-sellers', 'abayas', 'custom-abayas', 'korean-nada-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleRahaf01,
      ATHBAH_ASSETS.lifestyleRahaf02,
      ATHBAH_ASSETS.closeupRahaf01,
      ATHBAH_ASSETS.closeupRahaf02,
    ],
    highlights: [
      'قصة نصف كلوش تمنح اتساعاً متوازناً وحركة ناعمة',
      'خطوط ساتان هادئة على الواجهة والأكمام',
      'قماش ندى كوري خفيف قليل التجعد للدوام والجامعة والتراويح',
      'طرحة مرفقة مجاناً وتفصيل على طولكِ',
    ],
    fallbackTone: 'from-[#ECE8E0] to-[#D6CFC4]',
    originalUrl: 'https://athbahabaya.com/عباية-نص-كلوش-سوداء-رهف/p1542860484',
  },
  {
    id: '129873580',
    sku: 'ATH-129873580',
    shortName: 'عباية نجلاء',
    name: 'عباية دبل كلوش سوداء كريب للدوام | نجلاء من عذبة',
    description:
      'عباية دبل كلوش سوداء من الكريب الخفيف للدوام والمشاوير، بقصة واسعة تستر وتريّح بالحركة. تتفصّل على طولك وشحنها مجاني. اطلبي عباية نجلاء من عذبة.',
    price: 199,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'كريب أسود خفيف انسيابي',
    fabricKey: 'crepe',
    cut: 'دبل كلوش واسع',
    cutKey: 'cloche',
    colorLabel: 'أسود فاحم',
    includesTarha: true,
    isBestSeller: false,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['abayas', 'custom-abayas', 'black-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleNajla01,
      ATHBAH_ASSETS.lifestyleNajla02,
      ATHBAH_ASSETS.closeupNajla01,
      ATHBAH_ASSETS.closeupNajla02,
      ATHBAH_ASSETS.najlaSalon,
    ],
    highlights: [
      'قصة دبل كلوش واسعة تستر وتمنح حرية حركة كاملة',
      'كريب أسود خفيف ينساب بجمال طوال اليوم',
      'مثالية للدوام والمشاوير اليومية وصلاة التراويح',
      'طرحة مرفقة مجاناً وشحن مجاني لجميع مدن المملكة',
    ],
    fallbackTone: 'from-[#EAE6DF] to-[#D4CEC5]',
    originalUrl: 'https://athbahabaya.com/عباية-دبل-كلوش-سوداء-نجلاء/p129873580',
  },
  {
    id: '2131360432',
    sku: 'ATH-2131360432',
    shortName: 'عباية غنى',
    name: 'عباية بيج موكا شيفون بغطاء رأس | غنى من عذبة',
    description:
      'عباية شيفون بيج موكا بنقشة تموّجات ناعمة وقصة واسعة، معها غطاء رأس متصل بنفس النقشة. خفيفة للقهوات والعزائم، تتفصّل على طولك والشحن مجاني.',
    price: 249,
    currency: 'SAR',
    availability: 'متوفرة · تُفصّل حسب طولكِ',
    inStock: true,
    fabric: 'شيفون ناعم بنقشة تموّجات',
    fabricKey: 'chiffon',
    cut: 'قصة واسعة بغطاء رأس متصل',
    cutKey: 'cloche',
    colorLabel: 'بيج موكا',
    includesTarha: true,
    isBestSeller: false,
    isWinter: false,
    hasLace: false,
    hasPockets: false,
    categorySlugs: ['abayas', 'custom-abayas'],
    images: [
      ATHBAH_ASSETS.lifestyleGhina01,
      ATHBAH_ASSETS.lifestyleGhina02,
      ATHBAH_ASSETS.closeupGhina01,
      ATHBAH_ASSETS.closeupGhina02,
    ],
    highlights: [
      'لون بيج موكا راقٍ بنقشة تموّجات هادئة ومميزة للعيد والزيارات',
      'قصة واسعة وخفيفة تلائم القهوات والعزائم والأجواء الدافئة',
      'غطاء رأس متصل بنفس النقشة لإطلالة متكاملة وسريعة',
      'تفصيل خاص على طولكِ وشحن مجاني داخل المملكة',
    ],
    fallbackTone: 'from-[#EFECE6] to-[#DDD5C9]',
    originalUrl: 'https://athbahabaya.com/عباية-شيفون-بيج-غنى/p2131360432',
  },
];

// All 8 Category Pages mapped to exact descriptions from migration_data.json & exact products
export const ATHBAH_CATEGORIES: AthbahCategory[] = [
  {
    slug: 'best-sellers',
    sallaId: 'c701504500',
    shortTitle: 'الأكثر مبيعاً',
    name: 'الأكثر مبيعاً | عذبه',
    description:
      'في عذبة، نؤمن أن الأناقة الحقيقية تبدأ من التفاصيل، لذلك نصمم لكِ عبايات تُنفّذ بعناية بعد طلبكِ، بخامات مختارة ومقاسات تناسبكِ، لتجمع بين الأصالة واللمسة العصرية.',
    heroImage: ATHBAH_ASSETS.lifestyleHaneen01,
    originalUrl: 'https://athbahabaya.com/الأكثر-مبيعاً/c701504500',
    productIds: ['878623172', '808666334', '1761926742', '912712857', '1218444662', '1542860484'],
  },
  {
    slug: 'winter-abayas',
    sallaId: 'c2075998965',
    shortTitle: 'عبايات شتوية',
    name: 'عبايات شتوية | عذبه',
    description:
      'عبايات مخمل شتوية فاخرة ومبطّنة تُنفّذ بعناية بعد طلبكِ لتمنحكِ الدفء والحضور الأنيق في ليالي الشتاء والمناسبات، بطرحة مرفقة وشحن مجاني.',
    heroImage: ATHBAH_ASSETS.lifestyleMurooj01,
    originalUrl: 'https://athbahabaya.com/عبايات-شتوية/c2075998965',
    productIds: ['878623172', '1798912966'],
  },
  {
    slug: 'abayas',
    sallaId: 'c74641304',
    shortTitle: 'جميع العبايات',
    name: 'عبايات نسائية سعودية مفصّلة حسب طولك | عذبه',
    description:
      'تسوّقي عبايات نسائية سعودية من عذبة بتصاميم سوداء وبليزر وقصّات أنيقة مفصّلة حسب طولك. خامات مختارة، طرحة مرفقة وشحن مجاني لجميع مناطق المملكة. اطلبي الآن.',
    heroImage: ATHBAH_ASSETS.lifestyleNajla01,
    originalUrl: 'https://athbahabaya.com/عبايات/c74641304',
    productIds: ATHBAH_PRODUCTS.map((p) => p.id),
  },
  {
    slug: 'lace-abayas',
    sallaId: 'c430080774',
    shortTitle: 'عبايات دانتيل سوداء',
    name: 'عبايات دانتيل سوداء – كريب وندى كوري | عذبه',
    description:
      'عبايات سوداء بدانتيل من عذبة: عباية مروج مخمل بأكمام دانتيل، وعباية هناي ندى كوري بدانتيل يدوي. تبدأ الأسعار من 199 ريال مع شحن مجاني لكل مدن المملكة.',
    heroImage: ATHBAH_ASSETS.lifestyleHanay01,
    originalUrl: 'https://athbahabaya.com/عبايات-دانتيل-سوداء/c430080774',
    productIds: ['1761926742', '1798912966'],
  },
  {
    slug: 'custom-abayas',
    sallaId: 'c497280217',
    shortTitle: 'مفصّلة على المقاس',
    name: 'عبايات مفصّلة حسب الطول والمقاس | عذبه',
    description:
      'اختاري عبايات مفصّلة حسب الطول والمقاس من عذبة لتصلكِ بقصّة متوازنة وانسيابية أنيقة. خامات مختارة، طرحة مرفقة وشحن مجاني لجميع مناطق المملكة. اطلبي الآن.',
    heroImage: ATHBAH_ASSETS.lifestyleGhina01,
    originalUrl: 'https://athbahabaya.com/عبايات-مفصلة-على-المقاس/c497280217',
    productIds: ATHBAH_PRODUCTS.map((p) => p.id),
  },
  {
    slug: 'blazer-abayas',
    sallaId: 'c1871184858',
    shortTitle: 'بليزرات',
    name: 'عبايات بليزر كريب ملكي سوداء وبرغندية | عذبه',
    description:
      'عبايات بليزر كريب ملكي سوداء وبرغندية. قارني جود وديم وحور واختاري طولك للدوام واللقاءات من عذبة.',
    heroImage: ATHBAH_ASSETS.lifestyleHoor01,
    originalUrl: 'https://athbahabaya.com/عبايات-بليزر/c1871184858',
    productIds: ['808666334', '912712857', '118496177'],
  },
  {
    slug: 'korean-nada-abayas',
    sallaId: 'c961880795',
    shortTitle: 'عبايات ندى كوري',
    name: 'عبايات ندى كوري سوداء مفصّلة حسب طولك | عذبه',
    description:
      'اكتشفي عبايات ندى كوري سوداء بخامة خفيفة وانسيابية وقصّات أنيقة للمشاوير والمناسبات. تفصيل حسب طولك، طرحة مرفقة وشحن مجاني لجميع مناطق المملكة. اطلبي الآن.',
    heroImage: ATHBAH_ASSETS.lifestyleRahaf01,
    originalUrl: 'https://athbahabaya.com/عبايات-ندى-كوري/c961880795',
    productIds: ['1761926742', '1218444662', '1542860484'],
  },
  {
    slug: 'black-abayas',
    sallaId: 'c187842852',
    shortTitle: 'عبايات سوداء',
    name: 'عبايات سوداء مفصّلة حسب طولك | عذبه',
    description:
      'تسوّقي عبايات سوداء مفصّلة حسب طولك من عذبة. تصاميم سعودية أنيقة بخامات مختارة، طرحة مرفقة وشحن مجاني داخل المملكة.',
    heroImage: ATHBAH_ASSETS.lifestyleDeem01,
    originalUrl: 'https://athbahabaya.com/عبايات-سوداء/c187842852',
    productIds: ATHBAH_PRODUCTS.filter((p) => p.id !== '2131360432').map((p) => p.id),
  },
];

// Real Athbah Fabrics for Page 7 FabricExplorer
export const ATHBAH_FABRICS: AthbahFabricSwatch[] = [
  {
    id: 'royal-crepe',
    name: 'الكريب الملكي',
    label: 'كريب ملكي فاخر',
    origin: 'مختار لعبايات البليزر والدوام',
    weight: 'تماسك وانسدال متوازن',
    description:
      'قماش ناعم الملمس ينسدل بانسيابية ويحافظ على خطوط الياقة والأكتاف طوال اليوم، بسواد عميق يبرز جمال القصة.',
    swatchColor: '#0E121B',
    swatchAccent: '#2C354A',
    image: ATHBAH_ASSETS.closeupHoor01,
    swatchImage: ATHBAH_ASSETS.closeupHoor02,
    targetCategorySlug: 'blazer-abayas',
  },
  {
    id: 'korean-nada',
    name: 'الندى الكوري',
    label: 'ندى كوري أصلي',
    origin: 'مختار للمشاوير والجامعة والمناسبات',
    weight: 'خفيف وقليل التجعّد',
    description:
      'ملمس بارد وناعم وحركة انسيابية مريحة طوال اليوم، يبرز تفاصيل الدانتيل اليدوي والقصّات الواسعة بكل رقة.',
    swatchColor: '#191C24',
    swatchAccent: '#424958',
    image: ATHBAH_ASSETS.closeupHanay02,
    swatchImage: ATHBAH_ASSETS.closeupRahaf02,
    targetCategorySlug: 'korean-nada-abayas',
  },
  {
    id: 'crushed-velvet',
    name: 'المخمل المكسّر',
    label: 'مخمل مكسّر شتوي مبطّن',
    origin: 'مختار لليالي الشتاء الفاخرة',
    weight: 'دافئ ومبطّن بالكامل',
    description:
      'تموّجات مخملية تعكس الضوء بهدوء وتمنحكِ دفئاً فاخراً في زيارات ومناسبات الشتاء مع بطانة ناعمة وطقطق مخفي.',
    swatchColor: '#0B1B3B',
    swatchAccent: '#334870',
    image: ATHBAH_ASSETS.closeupHaneen01,
    swatchImage: ATHBAH_ASSETS.closeupHaneen02,
    targetCategorySlug: 'winter-abayas',
  },
  {
    id: 'black-velvet-lace',
    name: 'المخمل الفاحم والدانتيل',
    label: 'مخمل أسود بدانتيل أنثوي',
    origin: 'مختار للزيارات والسهرات الشتوية',
    weight: 'فاحم ودافئ',
    description:
      'مخمل أسود غني يلتقي بدانتيل رقيق على أطراف الأكمام وحواف الطرحة لإطلالة شتوية هادئة ومترفة.',
    swatchColor: '#1C1B1E',
    swatchAccent: '#48454D',
    image: ATHBAH_ASSETS.closeupMurooj01,
    swatchImage: ATHBAH_ASSETS.closeupMurooj02,
    targetCategorySlug: 'lace-abayas',
  },
  {
    id: 'light-crepe',
    name: 'الكريب الخفيف',
    label: 'كريب خفيف دبل كلوش',
    origin: 'مختار للدوام والتراويح اليومية',
    weight: 'اتساع وستر وحركة',
    description:
      'خامة عملية مريحة تتحرك بنعومة مع قصة الدبل كلوش الواسعة لتمنحكِ ستراً كاملاً وراحة في كل خطوة.',
    swatchColor: '#25262B',
    swatchAccent: '#52555E',
    image: ATHBAH_ASSETS.closeupNajla02,
    swatchImage: ATHBAH_ASSETS.closeupNajla01,
    targetCategorySlug: 'black-abayas',
  },
  {
    id: 'mocha-chiffon',
    name: 'الشيفون المموّج',
    label: 'شيفون بيج موكا',
    origin: 'مختار للعيد والعزائم والقهوات',
    weight: 'خفيف وانسيابي',
    description:
      'شيفون ناعم بلون بيج موكا ونقشة تموّجات هادئة مع غطاء رأس متصل لإطلالة مميزة خارج الأسود المعتاد.',
    swatchColor: '#765D4E',
    swatchAccent: '#B79C8A',
    image: ATHBAH_ASSETS.closeupGhina01,
    swatchImage: ATHBAH_ASSETS.closeupGhina02,
    targetCategorySlug: 'abayas',
  },
];

// Real Athbah Process Steps for Page 8 ProcessTimeline
export const ATHBAH_PROCESS_STEPS: AthbahProcessStep[] = [
  {
    id: 'step-1',
    number: '٠١',
    title: 'اختاري تصميمكِ وطولكِ',
    summary: 'من 50 إلى 60 إنش وفق جدول مقاسات عذبة الدقيق.',
    detail:
      'حددي القصة التي تليق بيومكِ—بليزر أو كلوش أو دانتيل—واختاري طولكِ الدقيق مع خيارات الإغلاق أو إضافة المرد الداخلي، وفريقنا يسعد بمساعدتكِ عبر الواتساب.',
    duration: 'الخطوة الأولى · اختيار دقيق',
    image: ATHBAH_ASSETS.lifestyleDeem02,
    fallbackTone: 'from-[#EAE6DF] to-[#D4CEC4]',
  },
  {
    id: 'step-2',
    number: '٠٢',
    title: 'تُفصّل لكِ بعد تأكيد الطلب',
    summary: 'لا نحتفظ بعبايات جاهزة على الرفوف — نخيط لكل عميلة على حدة.',
    detail:
      'فور تأكيد طلبكِ، تبدأ أيادينا الماهرة بقصّ القماش المختار وخياطة تفاصيل الأكمام والياقة بدقة متناهية لتصلكِ قطعة صُنعت لكِ وحدكِ.',
    duration: 'التنفيذ اليدوي · خياطة متقنة',
    image: ATHBAH_ASSETS.closeupDeem02,
    fallbackTone: 'from-[#E4E0D8] to-[#CCC5BA]',
  },
  {
    id: 'step-3',
    number: '٠٣',
    title: 'طرحة مرفقة وتغليف عذبة الفاخر',
    summary: 'فحص جودة دقيق وتقديم في حقيبة عذبة الكحلية مع مناديل العباية.',
    detail:
      'تُرفق الطرحة المتناسقة مجاناً مع كل عباية، وتُكوى وتُفحص كل غرزة قبل تغليفها بعناية في حقائب عذبة المميزة.',
    duration: 'فحص الجودة · تغليف فاخر',
    image: ATHBAH_ASSETS.showroomCraftsmanship,
    fallbackTone: 'from-[#1B2742] to-[#0B1B3B]',
  },
  {
    id: 'step-4',
    number: '٠٤',
    title: 'شحن مجاني لجميع مدن المملكة',
    summary: 'تصلكِ عبايتكِ خلال ٣ إلى ١٠ أيام شاملة التجهيز والشحن.',
    detail:
      'الشحن مجاني تماماً لجميع مناطق ومدن المملكة العربية السعودية، مع خيارات دفع مرنة عبر مدى، Apple Pay، وتقسيط تابي وتمارا.',
    duration: '٣ – ١٠ أيام · شحن مجاني',
    image: ATHBAH_ASSETS.lifestyleNajd02,
    fallbackTone: 'from-[#E5E2DC] to-[#CFCAC0]',
  },
];

// 100% Real Customer Testimonials directly from migration_data.json
export const ATHBAH_TESTIMONIALS: AthbahTestimonial[] = [
  {
    id: 'rev-1',
    quote:
      'العباية فوق الوصف خيالية والقماش يجنن والأحلى من كذا الخياطة جداً نظيفة، مو آخر تعامل بإذن الله.',
    client: 'ميار الشيخي',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية مفصّلة حسب الطول',
    portrait: ATHBAH_ASSETS.lifestyleHaneen02,
    fallbackTone: 'from-[#152445] to-[#0B1B3B]',
  },
  {
    id: 'rev-2',
    quote:
      'العباية تجنن، طلبت منهم يحطون فيها مرد، وجتني أحلى بكثير من اللي كنت أتوقعه والخياطة والقماش كل شي فيها يجنن وحتى المرد طلع مرتب مرة، واضح اهتمامهم بالتفاصيل.',
    client: 'خلود',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية بإضافة مرد داخلي',
    portrait: ATHBAH_ASSETS.lifestyleRahaf02,
    fallbackTone: 'from-[#16233E] to-[#0B1B3B]',
  },
  {
    id: 'rev-3',
    quote:
      'العباية خيال، حبيت الدانتيل اللي فيها والقماش مرة حلو وفخم والخياطة نظيفة ومرتبة والتفاصيل كلها واضحة عليها الجودة وأكثر شيء عجبني كيف طلعت باللبس مرتبة وأنيقة.',
    client: 'أريام مسلط الحارثي',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية هناي بدانتيل يدوي',
    portrait: ATHBAH_ASSETS.lifestyleHanay02,
    fallbackTone: 'from-[#172644] to-[#0B1B3B]',
  },
  {
    id: 'rev-4',
    quote:
      'شكراً مرة، العباية تجنن والقماش خيال وسواد العباية مرة حلو، وحبيت أكثر شيء إنك مهتمة وحاطة مناديل حقت العباية، إن شاء الله مو آخر مرة أطلب منك.',
    client: 'رغد',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية سوداء مع تغليف عذبة',
    portrait: ATHBAH_ASSETS.lifestyleMurooj02,
    fallbackTone: 'from-[#182746] to-[#0B1B3B]',
  },
  {
    id: 'rev-5',
    quote:
      'حبيت العباية مرة جتني بالضبط مثل ما توقعت وأحلى، والقماش حلو والقصة تجنن على اللبس، حسيتها من العبايات اللي بتصير استخدام يومي عندي.',
    client: 'نجود الحارثي',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية دوام يومية',
    portrait: ATHBAH_ASSETS.lifestyleNajd01,
    fallbackTone: 'from-[#14223F] to-[#0B1B3B]',
  },
  {
    id: 'rev-6',
    quote:
      'المتجر جميل ومتجاوب والخياطة نظيفة وجت على المقاس بالضبط، طلبت عباية وصلتني بوقت قياسي والخامة أحلى من التوقعات.',
    client: 'Raghad',
    role: 'عميلة عذبة الموثّقة',
    garment: 'عباية بليزر كريب ملكي',
    portrait: ATHBAH_ASSETS.lifestyleGhina01,
    fallbackTone: 'from-[#142342] to-[#0B1B3B]',
  },
];

// All 25 Real FAQs extracted verbatim from migration_data.json
export const ATHBAH_FAQS: AthbahFaqItem[] = [
  {
    id: 'faq-1',
    question: 'كيف أختار مقاس العباية المناسب؟',
    answer:
      'اختاري مقاسكِ من خيارات المنتج، وإذا احتجتِ مساعدة تواصلي معنا عبر الواتساب ونساعدكِ في اختيار المقاس المناسب لطولكِ.',
    relatedArticleSlug: 'abaya-size-by-height-guide',
  },
  {
    id: 'faq-2',
    question: 'هل العبايات جاهزة أم تُفصّل حسب الطلب؟',
    answer:
      'تُنفّذ عبايتكِ بعناية بعد تأكيد الطلب، لتصلكِ بالمقاس والتفاصيل المختارة.',
    relatedArticleSlug: 'made-to-order-vs-ready-abayas',
  },
  {
    id: 'faq-3',
    question: 'كم يستغرق وصول الطلب؟',
    answer:
      'يصل طلبكِ خلال ٣ إلى ١٠ أيام، شاملة التجهيز والشحن، وقد تزيد المدة في المواسم وأوقات ضغط الطلبات.',
  },
  {
    id: 'faq-4',
    question: 'كيف تُحسب رسوم الشحن؟',
    answer: 'الشحن مجاني لكل مدن المملكة.',
  },
  {
    id: 'faq-5',
    question: 'هل الطرحة مرفقة مع العباية؟',
    answer: 'نعم، الطرحة مرفقة مجاناً مع العباية.',
  },
  {
    id: 'faq-6',
    question: 'هل يمكن الاستبدال أو الاسترجاع؟',
    answer:
      'إذا كان الخطأ في المقاس أو التفصيل من عندنا، نبدّل لكِ العباية مجاناً. وباقي طلبات الاستبدال والاسترجاع تخضع لسياسة المتجر، لأن العبايات تُفصّل حسب الطلب.',
  },
  {
    id: 'faq-7',
    question: 'كيف أتواصل معكم إذا احتجت مساعدة؟',
    answer:
      'يسعدنا مساعدتكِ عبر الواتساب في اختيار المقاس أو الإجابة عن استفساراتكِ قبل وبعد الطلب.',
  },
  {
    id: 'faq-8',
    question: 'أقدر أقسّط سعر العباية؟',
    answer:
      'إيه، تقدرين تقسّطينها مع تابي أو تمارا، وتدفعين بعد بمدى أو البطاقة أو Apple Pay.',
  },
  {
    id: 'faq-9',
    question: 'كيف أختار عباية سوداء تناسبني؟',
    answer:
      'حددي أول وين بتلبسينها: دوام، أو مشاوير يومية، أو مناسبات. بعدها اختاري القماش والقصة، وأهم شي الطول المضبوط.',
    relatedArticleSlug: 'black-abaya-buying-guide',
  },
  {
    id: 'faq-10',
    question: 'وش أفضل قماش للعبايات السوداء؟',
    answer:
      'يعتمد على الاستخدام. الكريب الملكي ينسدل ويبان مرتب للدوام، والندى الكوري خفيف ويناسب اليومي، والمخمل دافي للشتاء.',
    relatedArticleSlug: 'best-black-abaya-fabric',
  },
  {
    id: 'faq-11',
    question: 'وش هو الكريب الملكي؟ وهل يناسب العبايات؟',
    answer:
      'الكريب الملكي قماش ناعم الملمس ينسدل بانسيابية، وينزل على الجسم مرتب. عشان كذا نستخدمه في عبايات البليزر والدوام مثل جود وديم وحور.',
    relatedArticleSlug: 'royal-crepe-abaya-guide',
  },
  {
    id: 'faq-12',
    question: 'عباية سوداء سادة ولا دانتيل، أيهم أحسن؟',
    answer:
      'السادة تمشي مع كل شي وتنفع كل يوم. الدانتيل يعطي لمسة أنعم للزيارات والمناسبات، وأهم شي وين مكان الدانتيل في العباية.',
    relatedArticleSlug: 'plain-vs-lace-black-abaya',
  },
  {
    id: 'faq-13',
    question: 'وش أنتبه له قبل ما أشتري عباية دانتيل سوداء؟',
    answer:
      'شوفي مكان الدانتيل، هل هو على الكم ولا الأطراف ولا كامل العباية، وشوفي نوع القماش اللي تحته.',
    relatedArticleSlug: 'black-lace-abayas-guide',
  },
  {
    id: 'faq-14',
    question: 'وش الفرق بين العباية الكلوش والمستقيمة والبليزر؟',
    answer:
      'الكلوش واسعة من تحت وتعطي حركة، والمستقيمة نازلة على خط واحد، والبليزر قصتها رسمية تشبه الجاكيت. كل قصة تناسب استخدام وشكل جسم.',
    relatedArticleSlug: 'abaya-cuts-guide',
  },
  {
    id: 'faq-15',
    question: 'وش أفضل عباية للدوام؟',
    answer:
      'عباية عملية قصتها مرتبة، وقماشها ما يتعبك طول اليوم، ولونها يمشي مع أي لبس. عبايات البليزر والقصات المستقيمة أكثر شي مناسب لبيئة العمل.',
    relatedArticleSlug: 'best-work-abayas',
  },
  {
    id: 'faq-16',
    question: 'وش الفرق بين عبايات البليزر جود وديم وحور؟',
    answer:
      'الثلاث بليزر من الكريب الملكي. جود سوداء سادة، وديم بحواف وردية، وحور بحواف برغندي.',
    relatedArticleSlug: 'blazer-abaya-comparison',
  },
  {
    id: 'faq-17',
    question: 'كيف أنسق عباية البليزر للدوام؟',
    answer:
      'اختاري قطعة داخلية سادة بلون هادي، وحذاء مريح مقفول، وحقيبة عملية تشيل أغراض الدوام.',
    relatedArticleSlug: 'blazer-abaya-work-outfit-guide',
  },
  {
    id: 'faq-18',
    question: 'وش أنسب عباية للجامعة؟',
    answer:
      'عباية خفيفة وعملية تتحركين فيها براحة بين المحاضرات، وتتحمل اللبس اليومي والغسيل.',
    relatedArticleSlug: 'university-abayas-buying-guide',
  },
  {
    id: 'faq-19',
    question: 'كيف أختار عباية للسفر؟',
    answer:
      'اختاري قصة مريحة للجلوس الطويل، وطول ما يلمس الأرض، وأكمام وإغلاق يناسبونك في التنقل.',
    relatedArticleSlug: 'travel-abaya-buying-guide',
  },
  {
    id: 'faq-20',
    question: 'وش أنسب عباية لرمضان 2027 والتراويح والعيد؟',
    answer:
      'للتراويح عباية مريحة وواسعة، وللزيارات والعيد عباية فيها تفصيل ناعم مثل الدانتيل. واطلبيها بدري لأن الطلبات تزيد قبل رمضان والعيد.',
    relatedArticleSlug: 'ramadan-abayas-2027',
  },
  {
    id: 'faq-21',
    question: 'كيف أتأكد من جودة العباية قبل أشتريها أونلاين؟',
    answer:
      'شوفي نوع القماش مكتوب بوضوح، وصور قريبة للخياطة والتفاصيل، وجدول مقاسات واضح، وسياسة استبدال.',
    relatedArticleSlug: 'abaya-quality-online-buying-checklist',
  },
  {
    id: 'faq-22',
    question: 'ليش تختلف أسعار العبايات من متجر لمتجر؟',
    answer:
      'السعر يختلف حسب نوع القماش، والتفصيل على المقاس، وكمية الشغل اليدوي مثل الدانتيل. قارني القيمة اللي تاخذينها، مو السعر بس.',
    relatedArticleSlug: 'abaya-prices-value-comparison',
  },
  {
    id: 'faq-23',
    question: 'كيف أغسل العباية السوداء بدون ما يبهت لونها؟',
    answer:
      'اغسليها يدوياً بماء بارد ومنظف لطيف، وجففيها في الظل، واكويها من الداخل على حرارة منخفضة، وتجنبي المبيّضات.',
    relatedArticleSlug: 'how-to-wash-black-abaya',
  },
  {
    id: 'faq-24',
    question: 'وش هو المرد الداخلي في العباية؟ وأقدر أضيفه؟',
    answer:
      'المرد بطانة داخلية تخلي العباية أستر وأثبت في نزلتها. تقدرين تطلبين إضافته مع عبايتك برسوم إضافية (45 ر.س).',
    relatedArticleSlug: 'abaya-inner-mard-guide',
  },
  {
    id: 'faq-25',
    question: 'فيه عبايات بجيوب؟',
    answer:
      'إيه، مثل عباية نجد للدوام. قبل ما تختارين، شوفي مكان الجيب وعمقه وهل يبين من برّا.',
    relatedArticleSlug: 'abayas-with-pockets-buying-guide',
  },
];

// All 5 Static Info Pages (plus Home = 6 Static Pages from MIGRATION_BRIEF.md) loaded verbatim from migration_raw.json
const rawPages = migrationRaw.pages;

export const ATHBAH_STATIC_PAGES: Record<StaticPageSlug, AthbahStaticPage> = {
  'order-policy': {
    slug: 'order-policy',
    title: 'سياسة الطلب',
    subtitle: 'قبل أن تبدأ رحلة عبايتكِ',
    metaTitle: rawPages[1]?.title ?? 'سياسة الطلب — عذبة',
    originalUrl: rawPages[1]?.url ?? 'https://athbahabaya.com/سياسة-الطلب/page-773844626',
    content: rawPages[1]?.content ?? '',
    heroImage: ATHBAH_ASSETS.lifestyleHaneen01,
  },
  'return-policy': {
    slug: 'return-policy',
    title: 'سياسة الاستبدال والاسترجاع',
    subtitle: 'راحتكِ تهمّنا',
    metaTitle: rawPages[2]?.title ?? 'سياسة الاستبدال والاسترجاع — عذبة',
    originalUrl: rawPages[2]?.url ?? 'https://athbahabaya.com/سياسة-الاستبدال-والاسترجاع/page-665734045',
    content: rawPages[2]?.content ?? '',
    heroImage: ATHBAH_ASSETS.showroomCraftsmanship,
  },
  about: {
    slug: 'about',
    title: 'من نحن',
    subtitle: 'عذبة… تُصنع لكِ وحدكِ',
    metaTitle: rawPages[3]?.title ?? 'من نحن — عذبة',
    originalUrl: rawPages[3]?.url ?? 'https://athbahabaya.com/من-نحن/page-1271520994',
    content: rawPages[3]?.content ?? '',
    heroImage: ATHBAH_ASSETS.showroomArchitectural,
  },
  'care-instructions': {
    slug: 'care-instructions',
    title: 'تعليمات الغسيل والكوي',
    subtitle: 'عبايتكِ تستحق عناية تليق بها',
    metaTitle: rawPages[4]?.title ?? 'تعليمات الغسيل والكوي — عذبة',
    originalUrl: rawPages[4]?.url ?? 'https://athbahabaya.com/تعليمات-الغسيل-والكوي/page-2004032748',
    content: rawPages[4]?.content ?? '',
    heroImage: ATHBAH_ASSETS.closeupMurooj02,
  },
  faq: {
    slug: 'faq',
    title: 'الأسئلة الشائعة',
    subtitle: 'كل ما تريدين معرفته عن عذبة',
    metaTitle: rawPages[5]?.title ?? 'الأسئلة الشائعة — عذبة',
    originalUrl: rawPages[5]?.url ?? 'https://athbahabaya.com/الأسئلة-الشائعة/page-554435781',
    content: rawPages[5]?.content ?? '',
    heroImage: ATHBAH_ASSETS.lifestyleHanay02,
  },
};

// Map each of the 19 blog articles verbatim from migration_raw.json with unique non-repeating lifestyle & editorial cover images
const BLOG_META_OVERRIDES: {
  slug: string;
  topic: string;
  datePublished: string;
  coverImage: string;
  mentionedProductIds: string[];
}[] = [
  {
    slug: 'royal-crepe-abaya-guide',
    topic: 'الأقمشة والخامات',
    datePublished: '١٨ أكتوبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleJoud01,
    mentionedProductIds: ['808666334', '912712857', '118496177', '129873580', '1798912966'],
  },
  {
    slug: 'abaya-size-by-height-guide',
    topic: 'دليل المقاسات',
    datePublished: '٢٢ أكتوبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleNajla01,
    mentionedProductIds: ['808666334', '1798912966', '1761926742', '878623172', '129873580', '1218444662'],
  },
  {
    slug: 'black-abaya-buying-guide',
    topic: 'دليل الشراء',
    datePublished: '٢٥ أكتوبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleHaneen01,
    mentionedProductIds: ['808666334', '129873580', '1798912966', '878623172'],
  },
  {
    slug: 'best-black-abaya-fabric',
    topic: 'الأقمشة والخامات',
    datePublished: '٢٨ أكتوبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleMurooj01,
    mentionedProductIds: ['808666334', '912712857', '118496177', '1542860484', '1218444662', '1761926742', '129873580', '1798912966', '878623172'],
  },
  {
    slug: 'best-work-abayas',
    topic: 'إطلالات الدوام',
    datePublished: '١ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleDeem01,
    mentionedProductIds: ['808666334', '912712857', '118496177', '1542860484', '1218444662', '129873580'],
  },
  {
    slug: 'how-to-wash-black-abaya',
    topic: 'العناية بالعباية',
    datePublished: '٤ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.closeupRahaf02,
    mentionedProductIds: ['1761926742', '129873580'],
  },
  {
    slug: 'abaya-cuts-guide',
    topic: 'دليل القصّات',
    datePublished: '٧ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleRahaf01,
    mentionedProductIds: ['808666334', '912712857', '118496177', '1761926742', '1542860484', '129873580', '878623172'],
  },
  {
    slug: 'university-abayas-buying-guide',
    topic: 'الجامعة واليومي',
    datePublished: '١٠ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleNajd01,
    mentionedProductIds: ['1218444662', '1542860484', '912712857', '808666334'],
  },
  {
    slug: 'black-lace-abayas-guide',
    topic: 'دانتيل ومناسبات',
    datePublished: '١٣ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleHanay01,
    mentionedProductIds: ['1798912966', '1761926742'],
  },
  {
    slug: 'made-to-order-vs-ready-abayas',
    topic: 'التفصيل حسب الطلب',
    datePublished: '١٦ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.showroomCraftsmanship,
    mentionedProductIds: ['808666334', '129873580'],
  },
  {
    slug: 'abaya-quality-online-buying-checklist',
    topic: 'دليل الشراء',
    datePublished: '١٩ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.closeupHoor01,
    mentionedProductIds: ['808666334', '1761926742'],
  },
  {
    slug: 'abaya-prices-value-comparison',
    topic: 'دليل الشراء',
    datePublished: '٢٢ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleNajla02,
    mentionedProductIds: ['1542860484', '129873580', '808666334', '1798912966', '1761926742'],
  },
  {
    slug: 'blazer-abaya-comparison',
    topic: 'عبايات البليزر',
    datePublished: '٢٥ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleHoor02,
    mentionedProductIds: ['808666334', '912712857', '118496177'],
  },
  {
    slug: 'abayas-with-pockets-buying-guide',
    topic: 'إطلالات الدوام',
    datePublished: '٢٨ نوفمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleNajd02,
    mentionedProductIds: ['1218444662'],
  },
  {
    slug: 'abaya-inner-mard-guide',
    topic: 'تفاصيل التفصيل',
    datePublished: '١ ديسمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.closeupNajla02,
    mentionedProductIds: ['1761926742', '808666334'],
  },
  {
    slug: 'plain-vs-lace-black-abaya',
    topic: 'دانتيل ومناسبات',
    datePublished: '٤ ديسمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleHanay02,
    mentionedProductIds: ['808666334', '1761926742', '1798912966'],
  },
  {
    slug: 'blazer-abaya-work-outfit-guide',
    topic: 'عبايات البليزر',
    datePublished: '٧ ديسمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleDeem02,
    mentionedProductIds: ['808666334', '912712857', '118496177'],
  },
  {
    slug: 'travel-abaya-buying-guide',
    topic: 'السفر والتنقل',
    datePublished: '١٠ ديسمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleRahaf02,
    mentionedProductIds: ['1218444662', '1542860484', '808666334'],
  },
  {
    slug: 'ramadan-abayas-2027',
    topic: 'رمضان والعيد',
    datePublished: '١٤ ديسمبر ٢٠٢٦',
    coverImage: ATHBAH_ASSETS.lifestyleGhina01,
    mentionedProductIds: ['129873580', '1542860484', '1761926742', '1798912966', '878623172', '912712857', '118496177', '2131360432'],
  },
];

const cleanBlogTitle = (rawTitle: string): string =>
  rawTitle
    .replace(/\s*-\s*عبايات سوداء وبليزر.*$/u, '')
    .replace(/\s*\|\s*عذبة\s*$/u, '')
    .trim();

export const ATHBAH_BLOG_POSTS: AthbahBlogPost[] = migrationRaw.blog_posts.map(
  (post, idx) => {
    const meta = BLOG_META_OVERRIDES[idx] ?? {
      slug: `article-${idx + 1}`,
      topic: 'مدونة عذبة',
      datePublished: 'ديسمبر ٢٠٢٦',
      coverImage: ATHBAH_ASSETS.haneen01,
      mentionedProductIds: ['878623172', '808666334'],
    };
    const wordCount = post.content.split(/\s+/).filter(Boolean).length;
    return {
      index: idx + 1,
      slug: meta.slug,
      title: post.title,
      cleanTitle: cleanBlogTitle(post.title),
      description: post.description,
      datePublished: post.date_published || meta.datePublished,
      readTimeMinutes: Math.max(3, Math.round(wordCount / 180)),
      topic: meta.topic,
      coverImage: meta.coverImage,
      content: post.content,
      originalUrl: post.url,
      mentionedProductIds: meta.mentionedProductIds,
    };
  }
);

export const getProductById = (id: string): AthbahProduct | undefined =>
  ATHBAH_PRODUCTS.find((p) => p.id === id);

export const getCategoryBySlug = (slug: string): AthbahCategory | undefined =>
  ATHBAH_CATEGORIES.find((c) => c.slug === slug);

export const getProductsByCategorySlug = (slug: string): AthbahProduct[] => {
  const cat = getCategoryBySlug(slug);
  if (!cat) return ATHBAH_PRODUCTS;
  const set = new Set(cat.productIds);
  return ATHBAH_PRODUCTS.filter((p) => set.has(p.id));
};

export const getBlogPostBySlug = (slug: string): AthbahBlogPost | undefined =>
  ATHBAH_BLOG_POSTS.find((b) => b.slug === slug);

// Hero Runway Lookbook Entries (All 9 background-removed transparent Athbah abaya looks for Page 1 runway)
export interface HeroRunwayLook {
  id: string;
  lookNumber: number;
  index: string;
  title: string;
  subtitle: string;
  seasonNote: string;
  modelImage: string;
  runwayScale: number;
  runwayOffsetY: number;
  fallbackTone: string;
  primaryProductId: string;
  pieces: AthbahProduct[];
}

export const HERO_RUNWAY_LOOKS: HeroRunwayLook[] = [
  {
    id: 'look-01',
    lookNumber: 1,
    index: '01',
    title: 'عباية حنين · مخمل مكسّر شتوي',
    subtitle: 'ربع كلوش مبطّنة ومقفلة بطقطق مع طرحة مرفقة',
    seasonNote: 'تُفصّل على طولكِ · الشحن مجاني',
    modelImage: ATHBAH_ASSETS.cutoutHaneen,
    runwayScale: 1.152,
    runwayOffsetY: 6.4,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '878623172',
    pieces: [ATHBAH_PRODUCTS[0]], // حنين
  },
  {
    id: 'look-02',
    lookNumber: 2,
    index: '02',
    title: 'عباية جود · بليزر كريب ملكي',
    subtitle: 'قصة رسمية مرتّبة للدوام والاجتماعات بسواد فاحم',
    seasonNote: 'كريب ملكي فاخر · طرحة مرفقة',
    modelImage: ATHBAH_ASSETS.cutoutJoud,
    runwayScale: 1.105,
    runwayOffsetY: 2.0,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '808666334',
    pieces: [ATHBAH_PRODUCTS[1]], // جود
  },
  {
    id: 'look-03',
    lookNumber: 3,
    index: '03',
    title: 'عباية حور · بليزر بحواف عنابية',
    subtitle: 'كريب ملكي فاخر بياقة وأكمام محدّدة باللون العنابي',
    seasonNote: 'قصّة بليزر متوازنة · طرحة مرفقة',
    modelImage: ATHBAH_ASSETS.cutoutHoor,
    runwayScale: 0.982,
    runwayOffsetY: 1.1,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '118496177',
    pieces: [ATHBAH_PRODUCTS[4]], // حور
  },
  {
    id: 'look-04',
    lookNumber: 4,
    index: '04',
    title: 'عباية هناي · دانتيل يدوي',
    subtitle: 'ندى كوري بقصة ربع كلوش وتفصيل دانتيل على الواجهة والأكمام',
    seasonNote: 'طرحة مرفقة بنفس الدانتيل اليدوي',
    modelImage: ATHBAH_ASSETS.cutoutHanay,
    runwayScale: 1.116,
    runwayOffsetY: 5.5,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '1761926742',
    pieces: [ATHBAH_PRODUCTS[2]], // هناي
  },
  {
    id: 'look-05',
    lookNumber: 5,
    index: '05',
    title: 'عبايتا نجد وديم · بحواف وردية',
    subtitle: 'تحديد وردي ناعم على الواجهة والأكمام مع جيوب عملية للدوام',
    seasonNote: 'للدوام والجامعة والمشاوير اليومية',
    modelImage: ATHBAH_ASSETS.cutoutNajd,
    runwayScale: 1.015,
    runwayOffsetY: 3.5,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '1218444662',
    pieces: [ATHBAH_PRODUCTS[5], ATHBAH_PRODUCTS[3]], // نجد + ديم
  },
  {
    id: 'look-06',
    lookNumber: 6,
    index: '06',
    title: 'عباية مروج · مخمل شتوي بدانتيل',
    subtitle: 'مخمل أسود دافئ مع دانتيل شتوي رقيق على الأكمام والجانب',
    seasonNote: 'فخامة شتوية مريحة · طرحة مرفقة',
    modelImage: ATHBAH_ASSETS.cutoutMurooj,
    runwayScale: 1.155,
    runwayOffsetY: 6.6,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '1798912966',
    pieces: [ATHBAH_PRODUCTS[6]], // مروج
  },
  {
    id: 'look-07',
    lookNumber: 7,
    index: '07',
    title: 'عباية رهف · ندى كوري عملي',
    subtitle: 'خامة ندى كوري باردة بخطوط ساتان طولية انسيابية للدوام واليومي',
    seasonNote: 'خفيفة ومريحة طوال اليوم',
    modelImage: ATHBAH_ASSETS.cutoutRahaf,
    runwayScale: 1.155,
    runwayOffsetY: 6.6,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '1542860484',
    pieces: [ATHBAH_PRODUCTS[7]], // رهف
  },
  {
    id: 'look-08',
    lookNumber: 8,
    index: '08',
    title: 'عباية نجلاء · كلوش بحواف ساتان',
    subtitle: 'قصة كلوش انسيابية بسواد فاحم وتحديد ساتان ناعم',
    seasonNote: 'تُصنع لكِ وحدكِ بعد تأكيد الطلب',
    modelImage: ATHBAH_ASSETS.cutoutNajla,
    runwayScale: 1.129,
    runwayOffsetY: 5.1,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '129873580',
    pieces: [ATHBAH_PRODUCTS[8]], // نجلاء
  },
  {
    id: 'look-09',
    lookNumber: 9,
    index: '09',
    title: 'عباية غنى · شيفون موكا رخامي',
    subtitle: 'تموّجات موكا دافئة وخامة شيفون خفيفة بانسيابية راقية',
    seasonNote: 'طرحة مطابقة مرفقة مجاناً',
    modelImage: ATHBAH_ASSETS.cutoutGhina,
    runwayScale: 0.992,
    runwayOffsetY: 0.1,
    fallbackTone: 'from-[#F5F3EF] via-[#EAE7E1] to-[#DDD8CE]',
    primaryProductId: '2131360432',
    pieces: [ATHBAH_PRODUCTS[9]], // غنى
  },
];
