import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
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
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
  });

  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'full' | 'detail'>('full');
  const [selectedSize, setSelectedSize] = useState<string>('54');
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const total = SPOTLIGHT_PRODUCTS.length;
  const active = SPOTLIGHT_PRODUCTS[activeIdx];

  // Detect which slide is centered in the horizontal scroll viewport (RTL & LTR safe)
  const syncActiveFromScroll = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const trackRect = track.getBoundingClientRect();
    const trackCenter = trackRect.left + trackRect.width / 2;

    let closestIdx = 0;
    let closestDist = Infinity;

    slideRefs.current.forEach((slide, idx) => {
      if (!slide) return;
      const r = slide.getBoundingClientRect();
      const slideCenter = r.left + r.width / 2;
      const dist = Math.abs(slideCenter - trackCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveIdx((prev) => {
      if (prev !== closestIdx) {
        setViewMode('full');
        setJustAdded(false);
        return closestIdx;
      }
      return prev;
    });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(syncActiveFromScroll);
    };
    track.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      track.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [syncActiveFromScroll]);

  // Smooth desktop mouse drag-to-scroll on the horizontal showcase track
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    trackRef.current.scrollLeft = dragRef.current.startScrollLeft - dx;
  };

  const handleMouseUpOrLeave = () => {
    dragRef.current.active = false;
  };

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
      <div className="max-w-7xl mx-auto">
        {/* Top Bar: Headline + Detail Zoom Toggle (No capsule switching buttons — scroll left/right instead) */}
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 sm:pb-8 border-b border-[#0B1B3B]/10">
          <div>
            <p className="text-xs text-[#6A6762]">
              الأكثر مبيعاً · طلب سريع بمقاسكِ
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-[#0B1B3B] leading-[1.35]">
              مختارات عميلات عذبة
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#6A6762] tabular-nums" dir="ltr">
              0{activeIdx + 1} / 0{total}
            </span>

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
        <div className="mt-8 sm:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Center/Right Horizontally Scrollable Showcase Track (Swipe Left & Right) */}
          <div className="lg:col-span-7 relative">
            <div
              ref={trackRef}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              aria-label="اسحبي يميناً ويساراً لاستعراض العبايات الأكثر مبيعاً"
              className="flex gap-3.5 sm:gap-5 px-[7%] sm:px-[9%] lg:px-[6%] overflow-x-auto snap-x snap-mandatory no-scrollbar select-none cursor-grab active:cursor-grabbing pb-2"
            >
              {SPOTLIGHT_PRODUCTS.map((item, idx) => {
                const isCurrent = idx === activeIdx;
                const showingDetail = isCurrent && viewMode === 'detail';

                return (
                  <div
                    key={item.product.id}
                    ref={(el) => {
                      slideRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      if (!isCurrent) {
                        slideRefs.current[idx]?.scrollIntoView({
                          behavior: 'smooth',
                          inline: 'center',
                          block: 'nearest',
                        });
                      }
                    }}
                    className="w-[86%] sm:w-[82%] lg:w-[88%] max-w-lg shrink-0 snap-center"
                  >
                    <div
                      className={`relative aspect-[4/4.7] overflow-hidden bg-[#ECE9E3] border transition-all duration-500 ${
                        isCurrent
                          ? 'border-[#0B1B3B]/18 shadow-[0_24px_60px_rgba(11,27,59,0.12)] opacity-100 scale-100'
                          : 'border-[#0B1B3B]/10 shadow-none opacity-75 scale-[0.98]'
                      }`}
                    >
                      <EditorialImage
                        src={
                          showingDetail
                            ? item.detailImage
                            : item.product.images[0]
                        }
                        alt={
                          showingDetail
                            ? `تفاصيل خامة وخياطة ${item.product.shortName}`
                            : item.product.name
                        }
                        fallbackTone={item.product.fallbackTone}
                        fallbackLabel={item.product.shortName}
                        className={`w-full h-full object-cover pointer-events-none transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          showingDetail
                            ? 'object-center scale-[1.03]'
                            : 'object-[50%_20%] scale-100'
                        }`}
                      />

                      <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 flex items-center justify-between gap-2.5 px-3.5 sm:px-4 py-2.5 bg-[#F5F3EF]/92 backdrop-blur-md border border-[#0B1B3B]/12">
                        <div className="min-w-0">
                          <p className="font-serif text-lg sm:text-xl font-bold text-[#0B1B3B] leading-tight truncate">
                            {item.product.shortName}
                          </p>
                          <p className="text-[11px] text-[#6A6762] truncate">
                            {item.subtitle}
                          </p>
                        </div>
                        <span className="text-[11px] font-medium text-[#0B1B3B]/70 tabular-nums shrink-0">
                          {item.num}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Minimal Scroll Progress Indicator (No Prev/Next Buttons) */}
            <div className="mt-4 flex items-center justify-between gap-4 px-1">
              <div className="flex items-center gap-2">
                {SPOTLIGHT_PRODUCTS.map((item, idx) => (
                  <span
                    key={item.product.id}
                    aria-hidden="true"
                    className={`h-[3px] rounded-full transition-all duration-400 ${
                      idx === activeIdx
                        ? 'w-8 bg-[#0B1B3B]'
                        : 'w-2.5 bg-[#0B1B3B]/20'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] text-[#6A6762]">
                اسحبي يميناً ويساراً للاستعراض ↔
              </span>
            </div>
          </div>

          {/* Always-Visible Direct Quick-Order Card */}
          <div className="lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.product.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: LUXURY_EASE }}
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
