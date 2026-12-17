import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_ASSETS,
  ATHBAH_PRODUCTS,
  formatSAR,
  LUXURY_EASE,
} from '../data/athbahData';

interface CraftsmanshipShowcaseProps {
  onNavigate: (route: AppRoute) => void;
}

const SHOWCASE_ABAYAS = [
  {
    index: '٠١',
    product: ATHBAH_PRODUCTS[0], // حنين
    showcaseImage: ATHBAH_ASSETS.lifestyleHaneen01,
    headline: 'المخمل المكسّر',
    subHeadline: 'شتاء دافئ',
  },
  {
    index: '٠٢',
    product: ATHBAH_PRODUCTS[4], // حور
    showcaseImage: ATHBAH_ASSETS.lifestyleHoor02,
    headline: 'حواف برغندي',
    subHeadline: 'بليزر ملكي',
  },
  {
    index: '٠٣',
    product: ATHBAH_PRODUCTS[2], // هناي
    showcaseImage: ATHBAH_ASSETS.lifestyleHanay01,
    headline: 'الدانتيل اليدوي',
    subHeadline: 'ندى كوري',
  },
  {
    index: '٠٤',
    product: ATHBAH_PRODUCTS[3], // ديم
    showcaseImage: ATHBAH_ASSETS.lifestyleDeem01,
    headline: 'حواف وردية',
    subHeadline: 'تفصيلة ناعمة',
  },
  {
    index: '٠٥',
    product: ATHBAH_PRODUCTS[6], // مروج
    showcaseImage: ATHBAH_ASSETS.lifestyleMurooj02,
    headline: 'مخمل ودانتيل',
    subHeadline: 'حضور مسائي',
  },
  {
    index: '٠٦',
    product: ATHBAH_PRODUCTS[8], // نجلاء
    showcaseImage: ATHBAH_ASSETS.lifestyleNajla02,
    headline: 'الدبل كلوش',
    subHeadline: 'انسياب وستر',
  },
];

const SLAT_COUNT = 7;

export function CraftsmanshipShowcase({
  onNavigate,
}: CraftsmanshipShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'fan' | 'editorial'>('fan');
  const [wipeTick, setWipeTick] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isCompact, setIsCompact] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const sync = () => setIsCompact(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const total = SHOWCASE_ABAYAS.length;
  const active = SHOWCASE_ABAYAS[activeIndex];
  const outgoing = prevIndex !== null ? SHOWCASE_ABAYAS[prevIndex] : null;

  const selectStory = useCallback(
    (nextIdx: number) => {
      const normalized = ((nextIdx % total) + total) % total;
      if (normalized === activeIndex) return;
      setPrevIndex(activeIndex);
      setActiveIndex(normalized);
      setWipeTick((n) => n + 1);
    },
    [activeIndex, total]
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    setTilt({ x: nx, y: ny });
  };

  const getFanOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="craft"
      aria-label="إطلالات عذبة المختارة"
      className="relative z-10 w-full sm:min-h-screen bg-[#0B1B3B] text-[#F5F3EF] pt-24 pb-16 sm:py-28 lg:py-32 px-5 sm:px-10 lg:px-16 overflow-hidden border-b border-[#F5F3EF]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Bar + View Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#F5F3EF]/12">
          <div>
            <p className="text-xs text-[#F5F3EF]/60">
              مجموعة عذبة المختارة · دقة القصّة والخياطة
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-[#F5F3EF]">
              تفاصيل تصنع الفارق
            </h2>
          </div>

          <div className="inline-flex items-center p-1 rounded-full bg-[#F5F3EF]/8 border border-[#F5F3EF]/14">
            <button
              type="button"
              onClick={() => setViewMode('fan')}
              className={`px-4 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                viewMode === 'fan'
                  ? 'bg-[#F5F3EF] text-[#0B1B3B] font-semibold'
                  : 'text-[#F5F3EF]/75 hover:text-[#F5F3EF]'
              }`}
            >
              مروحة الإطلالات
            </button>
            <button
              type="button"
              onClick={() => setViewMode('editorial')}
              className={`px-4 py-1.5 rounded-full text-xs transition-colors cursor-pointer ${
                viewMode === 'editorial'
                  ? 'bg-[#F5F3EF] text-[#0B1B3B] font-semibold'
                  : 'text-[#F5F3EF]/75 hover:text-[#F5F3EF]'
              }`}
            >
              عرض الشرائح
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Narrative Column */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.product.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <p className="text-xs text-[#F5F3EF]/60">
                  {active.index} · {active.product.fabric}
                </p>
                <h3 className="mt-3 font-serif text-4xl sm:text-5xl leading-[1.38] font-bold text-[#F5F3EF]">
                  {active.product.shortName}
                  <span className="block font-normal text-[#C9D3E6] text-2xl sm:text-3xl leading-[1.4] mt-1.5">
                    {active.headline} · {active.subHeadline}
                  </span>
                </h3>
                <p className="mt-5 text-sm sm:text-base text-[#F5F3EF]/78 leading-relaxed">
                  {active.product.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-5">
                  <span className="font-serif text-2xl sm:text-3xl text-[#F5F3EF] tabular-nums whitespace-nowrap">
                    {formatSAR(active.product.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'product', id: active.product.id })
                    }
                    className="min-h-[44px] px-6 py-2.5 rounded-full bg-[#F5F3EF] text-[#0B1B3B] text-xs font-semibold hover:bg-[#E7E2D8] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    عرض العباية والمقاسات
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Controls */}
            <div className="mt-8 sm:mt-10 pt-6 border-t border-[#F5F3EF]/14 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => selectStory(activeIndex - 1)}
                  aria-label="الإطلالة السابقة"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-[#F5F3EF]/25 flex items-center justify-center hover:bg-[#F5F3EF] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => selectStory(activeIndex + 1)}
                  aria-label="الإطلالة التالية"
                  className="w-11 h-11 sm:w-10 sm:h-10 rounded-full border border-[#F5F3EF]/25 flex items-center justify-center hover:bg-[#F5F3EF] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
              <span className="text-xs text-[#F5F3EF]/60 tabular-nums" dir="ltr">
                0{activeIndex + 1} / 0{total}
              </span>
            </div>
          </div>

          {/* Interactive Stage: 3D Fan OR 7-Slat Vertical Louver Shutter */}
          <div
            className="lg:col-span-7 overflow-hidden sm:overflow-visible"
            onTouchStart={(e) => {
              touchStartXRef.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const startX = touchStartXRef.current;
              touchStartXRef.current = null;
              if (startX === null) return;
              const dx = (e.changedTouches[0]?.clientX ?? startX) - startX;
              if (Math.abs(dx) > 40) {
                selectStory(activeIndex + (dx < 0 ? 1 : -1));
              }
            }}
          >
            {viewMode === 'fan' ? (
              <div
                ref={stageRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={() => setTilt({ x: 0, y: 0 })}
                className="relative h-[370px] sm:h-[520px] flex items-center justify-center"
                style={{ perspective: '1500px' }}
              >
                {SHOWCASE_ABAYAS.map((item, idx) => {
                  const offset = getFanOffset(idx);
                  const abs = Math.abs(offset);
                  const isCenter = offset === 0;
                  const xSpread = isCompact ? 50 : 92;
                  const maxVisibleOffset = isCompact ? 1 : 2;
                  return (
                    <motion.button
                      key={item.product.id}
                      type="button"
                      onClick={() =>
                        isCenter
                          ? onNavigate({ type: 'product', id: item.product.id })
                          : selectStory(idx)
                      }
                      animate={{
                        x: offset * xSpread + (isCenter && !isCompact ? tilt.x * 10 : 0),
                        y: abs * (isCompact ? 12 : 16) + (isCenter && !isCompact ? tilt.y * 8 : 0),
                        rotateZ: offset * (isCompact ? 5 : 7) + (isCenter && !isCompact ? tilt.x * 2 : 0),
                        rotateY: offset * -14 + (!isCompact ? tilt.x * 6 : 0),
                        scale: isCenter ? 1 : Math.max(0.76, 1 - abs * 0.12),
                        opacity: abs > maxVisibleOffset ? 0 : 1 - abs * 0.24,
                      }}
                      transition={{ duration: 0.65, ease: LUXURY_EASE }}
                      style={{
                        zIndex: 20 - abs,
                        pointerEvents: abs > maxVisibleOffset ? 'none' : 'auto',
                      }}
                      className="absolute w-[198px] sm:w-[290px] aspect-[3/4.1] overflow-hidden bg-[#132449] border border-[#F5F3EF]/18 shadow-[0_26px_65px_rgba(0,0,0,0.45)] cursor-pointer text-right"
                    >
                      <img
                        src={item.showcaseImage}
                        alt={item.product.name}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover object-[50%_20%]"
                      />
                      <div
                        className={`absolute inset-x-0 bottom-0 p-3.5 sm:p-4 bg-gradient-to-t from-[#071229]/90 via-[#071229]/45 to-transparent transition-opacity duration-300 ${
                          isCenter ? 'opacity-100' : 'opacity-0 sm:opacity-100'
                        }`}
                      >
                        <p className="text-[11px] text-[#F5F3EF]/75">
                          {item.index} · {item.product.cut}
                        </p>
                        <p className="font-serif text-lg sm:text-xl font-bold text-[#F5F3EF]">
                          {item.product.shortName}
                        </p>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              <div
                onClick={() =>
                  onNavigate({ type: 'product', id: active.product.id })
                }
                className="relative aspect-[4/4.4] max-w-xl mx-auto overflow-hidden bg-[#132449] border border-[#F5F3EF]/15 cursor-pointer"
              >
                {outgoing && (
                  <img
                    src={outgoing.showcaseImage}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover object-[50%_20%]"
                  />
                )}
                <div className="absolute inset-0 grid grid-cols-7">
                  {Array.from({ length: SLAT_COUNT }).map((_, slatIdx) => (
                    <motion.div
                      key={`${wipeTick}-${slatIdx}`}
                      initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      transition={{
                        duration: 0.68,
                        delay: slatIdx * 0.036,
                        ease: [0.76, 0, 0.24, 1],
                      }}
                      className="relative h-full overflow-hidden"
                    >
                      <img
                        src={active.showcaseImage}
                        alt={active.product.name}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full max-w-none object-cover object-[50%_20%]"
                        style={{
                          width: `${SLAT_COUNT * 100}%`,
                          left: `${-slatIdx * 100}%`,
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom 6-Item Index Rail */}
        <div className="mt-12 pt-6 border-t border-[#F5F3EF]/12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {SHOWCASE_ABAYAS.map((item, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={item.product.id}
                type="button"
                onClick={() => selectStory(idx)}
                className={`text-right py-2.5 px-3 border transition-colors cursor-pointer ${
                  isCurrent
                    ? 'border-[#F5F3EF]/60 bg-[#F5F3EF]/10 text-[#F5F3EF]'
                    : 'border-[#F5F3EF]/12 text-[#F5F3EF]/60 hover:text-[#F5F3EF] hover:border-[#F5F3EF]/30'
                }`}
              >
                <span className="block text-[10px] opacity-70">{item.index}</span>
                <span className="block text-sm font-medium mt-0.5 truncate">
                  {item.product.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
