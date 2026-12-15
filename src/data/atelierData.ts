export interface GarmentPiece {
  id: string;
  name: string;
  price: number;
  material: string;
  image: string;
  fallbackTone: string;
  lookTitle: string;
}

export interface LookbookEntry {
  id: string;
  lookNumber: number;
  index: string;
  title: string;
  subtitle: string;
  seasonNote: string;
  modelImage: string;
  fallbackTone: string;
  pieces: GarmentPiece[];
}

export interface CollectionEdit {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  fallbackTone: string;
  offsetClass: string;
  parallaxY: number;
  leadTime: string;
}

export interface CraftChapter {
  id: string;
  index: string;
  title: string;
  caption: string;
  image: string;
  fallbackTone: string;
}

export interface FabricSwatch {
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
}

export interface ProcessStep {
  id: string;
  number: string;
  title: string;
  summary: string;
  detail: string;
  duration: string;
  image: string;
  fallbackTone: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  client: string;
  role: string;
  garment: string;
  portrait: string;
  fallbackTone: string;
}

export const LUXURY_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const LOOKBOOK_ENTRIES: LookbookEntry[] = [
  {
    id: 'look-15',
    lookNumber: 15,
    index: '15',
    title: 'Color-Block Cashmere & Suede',
    subtitle: 'Hand-linked blush and powder-blue knit dress with suede tote',
    seasonNote: 'Cut on the bias for effortless movement',
    modelImage: '/src/assets/images/runway_look_15_clean_1797313127333.jpg',
    fallbackTone: 'from-[#F4F2EE] via-[#ECE8E0] to-[#E2DCD2]',
    pieces: [
      {
        id: 'p-151',
        name: 'COLOR-BLOCK KNIT DRESS',
        price: 2480,
        material: 'Scottish Cashmere & Silk',
        image:
          'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EDEAE3]',
        lookTitle: 'Look 15',
      },
      {
        id: 'p-152',
        name: 'SUEDE ATELIER TOTE BAG',
        price: 1350,
        material: 'Unlined Italian Calf Suede',
        image:
          'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EDE8E0]',
        lookTitle: 'Look 15',
      },
      {
        id: 'p-153',
        name: 'SCULPTED LEATHER RIDING BOOTS',
        price: 1180,
        material: 'Vegetable-Tanned Nappa Leather',
        image:
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#ECE7DF]',
        lookTitle: 'Look 15',
      },
    ],
  },
  {
    id: 'look-16',
    lookNumber: 16,
    index: '16',
    title: 'Crimson Structured Jacket & Linen',
    subtitle: 'Tailored crimson wool blazer over wide-leg ivory linen trousers',
    seasonNote: 'Hand-padded horsehair canvas chest',
    modelImage: '/src/assets/images/runway_look_16_crimson_1797309427004.jpg',
    fallbackTone: 'from-[#F4F2EE] via-[#ECE8E0] to-[#E2DCD2]',
    pieces: [
      {
        id: 'p-161',
        name: 'CRIMSON TAILORED WOOL JACKET',
        price: 2890,
        material: 'Double-Faced Virgin Wool',
        image:
          'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EDE6E2]',
        lookTitle: 'Look 16',
      },
      {
        id: 'p-162',
        name: 'WIDE-LEG IVORY LINEN TROUSER',
        price: 1180,
        material: 'Heavy Belgian Flax Linen',
        image:
          'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EEECE7]',
        lookTitle: 'Look 16',
      },
      {
        id: 'p-163',
        name: 'WASHED SILK COLLAR SHIRT',
        price: 920,
        material: 'Sandwashed Ivory Silk Twill',
        image:
          'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EEEAE3]',
        lookTitle: 'Look 16',
      },
    ],
  },
  {
    id: 'look-17',
    lookNumber: 17,
    index: '17',
    title: 'Draped Silk & Pleated Cream Wool',
    subtitle: 'Fluid champagne silk blouse over high-waisted pleated trousers',
    seasonNote: 'Pressed with French seam allowances',
    modelImage: '/src/assets/images/runway_look_17_ivory_1797309426887.jpg',
    fallbackTone: 'from-[#F4F2EE] via-[#ECE8E0] to-[#E2DCD2]',
    pieces: [
      {
        id: 'p-171',
        name: 'DRAPED CHAMPAGNE SILK BLOUSE',
        price: 1140,
        material: '22-Momme Como Silk Charmeuse',
        image:
          'https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EEE9E1]',
        lookTitle: 'Look 17',
      },
      {
        id: 'p-172',
        name: 'PLEATED CREAM WOOL TROUSER',
        price: 1290,
        material: 'High-Twist Virgin Merino Wool',
        image:
          'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#ECE7DE]',
        lookTitle: 'Look 17',
      },
      {
        id: 'p-173',
        name: 'IVORY KIDSKIN SLINGBACK PUMP',
        price: 680,
        material: 'Supple Kidskin & Leather Sole',
        image:
          'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EFECE6]',
        lookTitle: 'Look 17',
      },
    ],
  },
  {
    id: 'look-18',
    lookNumber: 18,
    index: '18',
    title: 'Double-Faced Camel Trench',
    subtitle: 'Floor-sweeping camel cashmere overcoat over espresso knit column',
    seasonNote: 'Sixty hours of unlined hand-felled seams',
    modelImage: '/src/assets/images/runway_look_18_camel_1797309429519.jpg',
    fallbackTone: 'from-[#F4F2EE] via-[#ECE8E0] to-[#E2DCD2]',
    pieces: [
      {
        id: 'p-181',
        name: 'DOUBLE-FACED CAMEL OVERCOAT',
        price: 3890,
        material: 'Biella Cashmere & Camel Hair',
        image:
          'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#E8DED1]',
        lookTitle: 'Look 18',
      },
      {
        id: 'p-182',
        name: 'ESPRESSO RIBBED COLUMN DRESS',
        price: 1580,
        material: 'Extra-Fine Merino & Mulberry Silk',
        image:
          'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#E7E1D8]',
        lookTitle: 'Look 18',
      },
      {
        id: 'p-183',
        name: 'DUCHESS SATIN EVENING CLUTCH',
        price: 980,
        material: 'Silk Duchess & Carved Horn Clasp',
        image:
          'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EBE6DE]',
        lookTitle: 'Look 18',
      },
    ],
  },
  {
    id: 'look-19',
    lookNumber: 19,
    index: '19',
    title: 'Celeste Guipure Lace Gown',
    subtitle: 'Hand-appliquéd Calais lace gown with sheer silk organza layers',
    seasonNote: 'Eighty hours of atelier hand embroidery',
    modelImage: '/src/assets/images/runway_look_19_lace_1797309429836.jpg',
    fallbackTone: 'from-[#F4F2EE] via-[#ECE8E0] to-[#E2DCD2]',
    pieces: [
      {
        id: 'p-191',
        name: 'CELESTE GUIPURE LACE GOWN',
        price: 5400,
        material: 'Calais Guipure & Silk Organza',
        image:
          'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#E7ECEE]',
        lookTitle: 'Look 19',
      },
      {
        id: 'p-192',
        name: 'TRIPLE-LAYER ORGANZA CAPE',
        price: 1620,
        material: '8-Momme Como Silk Organza',
        image:
          'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#EDEAE3]',
        lookTitle: 'Look 19',
      },
      {
        id: 'p-193',
        name: 'POWDER BARATHEA EVENING JACKET',
        price: 2240,
        material: 'Huddersfield Wool Barathea',
        image:
          'https://images.unsplash.com/photo-1548624313-0396c75e4b1a?auto=format&fit=crop&w=640&q=80',
        fallbackTone: 'from-[#FAF9F6] to-[#E8ECEF]',
        lookTitle: 'Look 19',
      },
    ],
  },
];

export const MANIFESTO_PORTRAIT =
  'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=85';

export const ATELIER_METRICS = [
  { target: 14, label: 'YEARS OF ATELIER CRAFT' },
  { target: 4, label: 'PRIVATE FITTINGS' },
  { target: 0, label: 'OFF-THE-RACK PIECES' },
];

export const COLLECTION_EDITS: CollectionEdit[] = [
  {
    id: 'bridal',
    index: '01',
    title: 'Bridal',
    subtitle: 'Architectural gowns in liquid silk & Calais lace',
    description:
      'Cut directly from your posture and cadence. Built with weightless internal corsetry so you move freely from ceremony to midnight.',
    image:
      'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#EAE6DF] to-[#D8D1C7]',
    offsetClass: 'md:mt-0',
    parallaxY: -44,
    leadTime: '14–18 weeks',
  },
  {
    id: 'tailoring',
    index: '02',
    title: 'Tailoring',
    subtitle: 'Full-canvas suiting in unhurried neutral wools',
    description:
      'Soft Italian shoulders, hand-basted horsehair interlinings, and trousers balanced to fall cleanly without a single break.',
    image:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#E2DAD0] to-[#CBBFAE]',
    offsetClass: 'md:mt-16',
    parallaxY: 32,
    leadTime: '6–8 weeks',
  },
  {
    id: 'private-living',
    index: '03',
    title: 'Private Living',
    subtitle: 'Sunlit Belgian linen & washed silk resort wear',
    description:
      'Unstructured silhouettes for warm latitudes—generous hems, raw selvedge edges, and breathable textiles that soften with every summer.',
    image:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#EFECE6] to-[#DDD7CC]',
    offsetClass: 'md:mt-6',
    parallaxY: -22,
    leadTime: '4–6 weeks',
  },
];

export const CRAFT_CHAPTERS: CraftChapter[] = [
  {
    id: 'cut',
    index: '01',
    title: 'The Chalk & Shears',
    caption:
      'Every pattern is drafted from a blank sheet of kraft paper and cut singly with forged brass shears.',
    image:
      'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=1600&q=85',
    fallbackTone: 'from-[#3B352E] via-[#2B2621] to-[#1E1D1B]',
  },
  {
    id: 'stitch',
    index: '02',
    title: 'Hand-Felled Seams',
    caption:
      'Over four thousand invisible pick stitches anchor the lapel roll and shoulder line so the cloth breathes with you.',
    image:
      'https://images.unsplash.com/photo-1605289982774-9a6fef564df8?auto=format&fit=crop&w=1600&q=85',
    fallbackTone: 'from-[#4A3D31] via-[#312922] to-[#1E1D1B]',
  },
  {
    id: 'drape',
    index: '03',
    title: 'Light & Weightlessness',
    caption:
      'Triple-layer silk organza suspended on the bias, tested in natural daylight before a single hem is closed.',
    image:
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1600&q=85',
    fallbackTone: 'from-[#D8D1C7] via-[#BEB6AA] to-[#8C847A]',
  },
];

export const FABRIC_SWATCHES: FabricSwatch[] = [
  {
    id: 'silk-charmeuse',
    name: 'Champagne Silk Charmeuse',
    label: 'HEAVY SILK SATIN',
    origin: 'Como, Italy',
    weight: '22 Momme',
    description:
      'Liquid and cool against the skin. It falls like water and catches every quiet shift of evening light.',
    swatchColor: '#C8B9A6',
    swatchAccent: '#EFE6DA',
    image:
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'midnight-velvet',
    name: 'Midnight Silk Velvet',
    label: 'MIDNIGHT VELVET',
    origin: 'Lyon, France',
    weight: '340 GSM',
    description:
      'A deep pile that drinks the light. Warm, heavy, unapologetically soft with an architectural sheen.',
    swatchColor: '#1F1D1B',
    swatchAccent: '#46413C',
    image:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'raw-linen',
    name: 'Unbleached Belgian Linen',
    label: 'RAW BELGIAN LINEN',
    origin: 'Kortrijk, Belgium',
    weight: '285 GSM',
    description:
      'Crisp at first touch, softening over decades. Woven with subtle natural slubs that carry the memory of summer.',
    swatchColor: '#D6CEC2',
    swatchAccent: '#ECE7DF',
    image:
      'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1589365278144-c9e705f843ba?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'cashmere-wool',
    name: 'Double-Faced Cashmere',
    label: 'DOUBLE-FACED CASHMERE',
    origin: 'Biella, Italy',
    weight: '480 GSM',
    description:
      'Two fine layers hand-split and blind-stitched along the seam—enveloping warmth without a gram of lining.',
    swatchColor: '#9E8B76',
    swatchAccent: '#C6B5A1',
    image:
      'https://images.unsplash.com/photo-1579541814924-49fef17c5be5?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1579541814924-49fef17c5be5?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'ivory-organza',
    name: 'Ivory Silk Organza',
    label: 'SHEER SILK ORGANZA',
    origin: 'Como, Italy',
    weight: '8 Momme',
    description:
      'Translucent yet sculptural. Holds a whispered curve around the collarbone like light filtered through linen curtains.',
    swatchColor: '#EAE6DF',
    swatchAccent: '#F9F7F4',
    image:
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=240&q=80',
  },
  {
    id: 'espresso-barathea',
    name: 'Espresso Wool Barathea',
    label: 'COUTURE WOOL BARATHEA',
    origin: 'Huddersfield, UK',
    weight: '310 GSM',
    description:
      'Pebbled matte grain tailored for razor-clean lapels and evening trousers that keep their crease past dawn.',
    swatchColor: '#3C3630',
    swatchAccent: '#6A6158',
    image:
      'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=1200&q=85',
    swatchImage:
      'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?auto=format&fit=crop&w=240&q=80',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'consultation',
    number: '01',
    title: 'Consultation',
    summary: 'Coffee, sketchbook, and cloth swatches on the atelier table.',
    detail:
      'We begin unhurriedly over espresso in our Rue Saint-Honoré salon—studying how you carry yourself, where the garment will live, and which cloths speak to your hand.',
    duration: 'Week 01 · 90 Minutes',
    image:
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1100&q=85',
    fallbackTone: 'from-[#E5DDD3] to-[#CEC2B4]',
  },
  {
    id: 'sketch-toile',
    number: '02',
    title: 'Sketch & Toile',
    summary: 'Watercolor illustration and bespoke calico pattern drafting.',
    detail:
      'Your master cutter draws a singular paper pattern from thirty-two posture measurements, then builds a raw cotton toile to test line, drape, and proportion before touching the final textile.',
    duration: 'Week 02–03 · Atelier Studio',
    image:
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1100&q=85',
    fallbackTone: 'from-[#ECE7DF] to-[#D6CEC2]',
  },
  {
    id: 'fittings',
    number: '03',
    title: 'Private Fittings',
    summary: 'Measuring, pinning, and balancing on your bespoke form.',
    detail:
      'Across three to four private fittings, we refine shoulder pitch, sleeve movement, and hem cadence by millimeter while you walk, sit, and turn in natural light.',
    duration: 'Week 04–07 · Three Sessions',
    image:
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1100&q=85',
    fallbackTone: 'from-[#E4DDD4] to-[#CCC2B6]',
  },
  {
    id: 'delivery',
    number: '04',
    title: 'Final Delivery',
    summary: 'Folded in a linen keepsake box with silk ribbon and provenance note.',
    detail:
      'Hand-pressed, monogrammed inside the lining, and presented in unbleached archive linen with spare covered buttons and a handwritten care card signed by your seamstress.',
    duration: 'Week 08 · Salon or Courier',
    image:
      'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&w=1100&q=85',
    fallbackTone: 'from-[#EBE6DE] to-[#D4CBC0]',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      "I've worn designer labels for thirty years. This is the first time something was cut for my shoulders, not a mannequin's.",
    client: 'CLAIRE DE MONTFORT',
    role: 'Art Advisor · Geneva',
    garment: 'Double-Faced Camel Coat & Ivory Suiting',
    portrait:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#35322E] to-[#23211E]',
  },
  {
    id: 't-2',
    quote:
      'They noticed how I lean when I speak and balanced the jacket collar to match. Quiet mastery in every invisible seam.',
    client: 'ELENA VANDENBERG',
    role: 'Gallery Director · Antwerp',
    garment: 'Three-Piece Espresso Barathea Ensemble',
    portrait:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#332F2B] to-[#1F1D1B]',
  },
  {
    id: 't-3',
    quote:
      "My dress moved like the organza they showed me on the very first day. I didn't want to take it off.",
    client: 'SOPHIE LAURENT-BELLINI',
    role: 'Architect · Milan',
    garment: 'Bespoke Ivory Silk Organza Bridal Gown',
    portrait:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#393530] to-[#23211E]',
  },
];

export const SHOWROOM_IMAGE =
  'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1800&q=85';

export const SHOWROOM_SECONDARY_IMAGE =
  'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85';

export const CLOSING_DETAIL_IMAGE =
  'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=900&q=85';
