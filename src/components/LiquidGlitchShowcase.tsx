import { useCallback, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Eye,
  Minus,
  Plus,
  ShoppingBag,
  ZoomIn,
} from 'lucide-react';
import {
  AppRoute,
  ATHBAH_ASSETS,
  ATHBAH_PRODUCTS,
  AthbahProduct,
  formatSAR,
  LUXURY_EASE,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

const SPOTLIGHT_PRODUCTS: {
  num: string;
  product: AthbahProduct;
  subtitle: string;
  detailImage: string;
}[] = [
  {
    num: '٠١',
    product: ATHBAH_PRODUCTS[0], // حنين
    subtitle: 'مخمل مكسّر شتوي مبطّن · ربع كلوش',
    detailImage: ATHBAH_ASSETS.closeupHaneen01,
  },
  {
    num: '٠٢',
    product: ATHBAH_PRODUCTS[3], // ديم
    subtitle: 'بليزر كريب ملكي بحواف وردية للدوام',
    detailImage: ATHBAH_ASSETS.closeupDeem02,
  },
  {
    num: '٠٣',
    product: ATHBAH_PRODUCTS[2], // هناي
    subtitle: 'ندى كوري بدانتيل يدوي وطرحة مرفقة',
    detailImage: ATHBAH_ASSETS.closeupHanay01,
  },
];

const QUICK_SIZES = ['52', '54', '56', '58'] as const;

interface LiquidGlitchShowcaseProps {
  cartCount: number;
  onQuickAddWithOptions: (
    product: AthbahProduct,
    size: string,
    quantity: number
  ) => void;
  onOpenCart: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function LiquidGlitchShowcase({
  cartCount,
  onQuickAddWithOptions,
  onOpenCart,
  onNavigate,
}: LiquidGlitchShowcaseProps) {
  const rawId = useId();
  const glitchFilterId = `liquid-glitch-${rawId.replace(/:/g, '')}`;

  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);
  const [viewMode, setViewMode] = useState<'full' | 'detail'>('full');
  const [selectedSize, setSelectedSize] = useState<string>('54');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const total = SPOTLIGHT_PRODUCTS.length;
  const active = SPOTLIGHT_PRODUCTS[activeIdx];

  const switchCapsule = useCallback(
    (targetIdx: number) => {
      if (isGlitching || targetIdx === activeIdx) return;
      setIsGlitching(true);
      setViewMode('full');
      setJustAdded(false);

      const shader = { scale: 0, stretchX: 1 };
      const tl = gsap.timeline({
        onComplete: () => {
          setIsGlitching(false);
          dispRef.current?.setAttribute('scale', '0');
        },
      });

      tl.to(shader, {
        scale: 34,
        stretchX: 1.04,
        duration: 0.22,
        ease: 'power2.in',
        onUpdate: () => {
          dispRef.current?.setAttribute('scale', shader.scale.toFixed(1));
          turbRef.current?.setAttribute('baseFrequency', '0.015 0.08');
          if (modelWrapRef.current) {
            modelWrapRef.current.style.transform = `scaleX(${shader.stretchX.toFixed(3)})`;
          }
        },
      })
        .call(() => {
          setActiveIdx(targetIdx);
        })
        .to(shader, {
          scale: 0,
          stretchX: 1,
          duration: 0.26,
          ease: 'power3.out',
          onUpdate: () => {
            dispRef.current?.setAttribute('scale', shader.scale.toFixed(1));
            if (modelWrapRef.current) {
              modelWrapRef.current.style.transform = `scaleX(${shader.stretchX.toFixed(3)})`;
            }
          },
        });
    },
    [activeIdx, isGlitching]
  );

  const handleAdd = () => {
    onQuickAddWithOptions(active.product, selectedSize, quantity);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <section
      id="best-sellers-spotlight"
      aria-label="الأكثر مبيعاً في عذبة"
      className="relative z-10 w-full bg-[#F5F3EF] pt-24 pb-16 sm:py-28 lg:py-32 px-5 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12 overflow-hidden"
    >
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id={glitchFilterId}>
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.015 0.08"
              numOctaves={2}
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale={0}
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      <div className="max-w-7xl mx-auto">
        {/* Top Bar: Best Sellers Selector Pills & Camera Toggle */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center justify-between gap-4 pb-6 sm:pb-8 border-b border-[#0B1B3B]/10">
          <div>
            <p className="text-xs text-[#6A6762]">
              الأكثر مبيعاً · طلب سريع بمقاسكِ
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-[#0B1B3B] leading-[1.35]">
              مختارات عميلات عذبة
            </h2>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto sm:overflow-visible sm:flex-wrap no-scrollbar pb-1 sm:pb-0">
            {SPOTLIGHT_PRODUCTS.map((item, idx) => (
              <button
                key={item.product.id}
                type="button"
                onClick={() => switchCapsule(idx)}
                className={`px-4 min-h-[40px] py-2 rounded-full text-xs transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  idx === activeIdx
                    ? 'bg-[#0B1B3B] text-[#F5F3EF]'
                    : 'border border-[#0B1B3B]/20 text-[#0B1B3B] hover:border-[#0B1B3B]'
                }`}
              >
                {item.num} {item.product.shortName}
              </button>
            ))}

            <button
              type="button"
              onClick={() =>
                setViewMode((v) => (v === 'full' ? 'detail' : 'full'))
              }
              className="inline-flex items-center gap-1.5 px-4 min-h-[40px] py-2 rounded-full border border-[#0B1B3B]/20 text-xs text-[#0B1B3B] hover:bg-[#0B1B3B]/6 transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {viewMode === 'full' ? (
                <>
                  <ZoomIn className="w-3.5 h-3.5" />
                  <span>تقريب التفاصيل</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>الإطلالة كاملة</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Main Asymmetric Spotlight Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Center/Right Editorial Showcase */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/4.8] max-w-lg mx-auto overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/12 shadow-[0_24px_60px_rgba(11,27,59,0.1)]">
              <div
                ref={modelWrapRef}
                className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  filter: `url(#${glitchFilterId})`,
                }}
              >
                <div className="w-full h-full">
                  <EditorialImage
                    src={
                      viewMode === 'detail'
                        ? active.detailImage
                        : active.product.images[0]
                    }
                    alt={
                      viewMode === 'detail'
                        ? `تفاصيل خامة وخياطة ${active.product.shortName}`
                        : active.product.name
                    }
                    fallbackTone={active.product.fallbackTone}
                    fallbackLabel={active.product.shortName}
                    className={`w-full h-full object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      viewMode === 'detail'
                        ? 'object-center scale-[1.03]'
                        : 'object-[50%_20%] scale-100'
                    }`}
                  />
                </div>
              </div>

              <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 flex items-center justify-between gap-2.5 sm:gap-3 px-3.5 sm:px-4 py-2.5 bg-[#F5F3EF]/92 backdrop-blur-md border border-[#0B1B3B]/12">
                <div className="min-w-0">
                  <p className="font-serif text-lg sm:text-xl font-bold text-[#0B1B3B] leading-tight truncate">
                    {active.product.shortName}
                  </p>
                  <p className="text-[11px] text-[#6A6762] truncate">{active.subtitle}</p>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => switchCapsule((activeIdx - 1 + total) % total)}
                    aria-label="العباية السابقة"
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-[#0B1B3B]/20 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => switchCapsule((activeIdx + 1) % total)}
                    aria-label="العباية التالية"
                    className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-[#0B1B3B]/20 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Always-Visible Direct Quick-Order Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.product.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: LUXURY_EASE }}
                className="bg-[#FAF9F6] border border-[#0B1B3B]/12 p-5 sm:p-9 shadow-[0_18px_50px_rgba(11,27,59,0.06)]"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-[#6A6762]">
                  <span className="truncate">{active.product.fabric}</span>
                  <span className="tabular-nums shrink-0">{active.product.sku}</span>
                </div>

                <h3 className="mt-3 font-serif text-2xl sm:text-3xl font-bold text-[#0B1B3B] leading-snug">
                  {active.product.shortName}
                </h3>
                <p className="mt-2 text-sm text-[#5C5954] leading-relaxed">
                  {active.product.description}
                </p>

                <div className="mt-5 pb-5 border-b border-[#0B1B3B]/10 flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B3B] tabular-nums whitespace-nowrap shrink-0">
                    {formatSAR(active.product.price)}
                  </span>
                  <span className="text-xs text-[#6A6762]">
                    شاملة الطرحة والشحن المجاني
                  </span>
                </div>

                {/* Size Selector (Abaya Length in Inches) */}
                <div className="mt-5">
                  <div className="flex items-center justify-between gap-2 text-xs mb-2.5">
                    <span className="font-medium text-[#111622]">
                      اختاري المقاس (الطول بالإنش)
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'product', id: active.product.id })
                      }
                      className="text-[#0B1B3B] underline underline-offset-4 cursor-pointer shrink-0"
                    >
                      كافة المقاسات 50–60
                    </button>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {QUICK_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`min-h-[44px] py-2.5 text-xs font-medium border transition-colors tabular-nums cursor-pointer ${
                          selectedSize === sz
                            ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B]'
                            : 'bg-transparent text-[#111622] border-[#0B1B3B]/20 hover:border-[#0B1B3B]'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Quick Add */}
                <div className="mt-6 flex items-center gap-3">
                  <div className="flex items-center border border-[#0B1B3B]/20 bg-[#F5F3EF] shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="إنقاص الكمية"
                      className="w-11 h-12 sm:w-10 sm:h-11 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B]/6 cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-9 sm:w-10 text-center text-sm font-medium tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="زيادة الكمية"
                      className="w-11 h-12 sm:w-10 sm:h-11 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B]/6 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAdd}
                    className="flex-1 h-12 sm:h-11 px-4 sm:px-6 rounded-full bg-[#0B1B3B] text-[#F5F3EF] text-xs font-medium inline-flex items-center justify-center gap-2 hover:bg-[#142B59] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {justAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>أُضيفت إلى السلة</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>إضافة إلى السلة</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-5 pt-4 border-t border-[#0B1B3B]/10 flex items-center justify-between text-xs">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'product', id: active.product.id })
                    }
                    className="text-[#0B1B3B] font-medium border-b border-[#0B1B3B]/40 pb-0.5 hover:border-[#0B1B3B] cursor-pointer"
                  >
                    عرض صفحة العباية وخيارات المرد
                  </button>
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="text-[#6A6762] hover:text-[#0B1B3B] cursor-pointer tabular-nums"
                  >
                    السلة ({cartCount})
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
