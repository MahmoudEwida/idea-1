import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Heart,
  Plus,
  Ruler,
  Search,
  ShoppingBag,
} from 'lucide-react';
import {
  AppRoute,
  ATHBAH_CATEGORIES,
  AthbahProduct,
  BRAND_INFO,
  formatSAR,
  HEADER_LINKS,
  HERO_RUNWAY_LOOKS,
  LUXURY_EASE,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';
import { HeroAmbientCanvas } from './HeroAmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroLookbookProps {
  cartCount: number;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAddProduct: (product: AthbahProduct) => void;
  onAddLookProducts: (products: AthbahProduct[]) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
  onOpenSizeGuide: () => void;
  onNavigate: (route: AppRoute) => void;
  onScrollToY: (y: number, immediate?: boolean) => void;
  onHeroExitChange: (exited: boolean) => void;
}

const ALL_CONVEYOR_PRODUCTS: (AthbahProduct & { lookIdx: number })[] =
  HERO_RUNWAY_LOOKS.flatMap((look, lookIdx) =>
    look.pieces.map((p) => ({ ...p, lookIdx }))
  );

// True RTL-mirrored Maison Sélène telephoto depth curve across the 75% runway stage:
// Active full-body cutout stands at cx=0.36 of the right-hand 75% stage (= 52% of full viewport width, dead-center under the header!),
// while queued looks recede gracefully toward the right (0.56 -> 0.92), stepping down cleanly beneath the top-right Arabic campaign text.
const SLOT_CURVE = [
  { cx: 0.36, scale: 1.0, blur: 0, opacity: 1.0, yPx: 0 },
  { cx: 0.56, scale: 0.78, blur: 2.0, opacity: 0.88, yPx: -12 },
  { cx: 0.72, scale: 0.61, blur: 4.2, opacity: 0.62, yPx: -22 },
  { cx: 0.84, scale: 0.47, blur: 6.8, opacity: 0.34, yPx: -30 },
  { cx: 0.92, scale: 0.36, blur: 9.5, opacity: 0.0, yPx: -36 },
];

function sampleTelephotoSlot(d: number) {
  const maxIdx = SLOT_CURVE.length - 1;
  const clamped = Math.max(0, Math.min(maxIdx, d));
  const lo = Math.floor(clamped);
  const hi = Math.min(maxIdx, lo + 1);
  const t = clamped - lo;
  const a = SLOT_CURVE[lo];
  const b = SLOT_CURVE[hi];
  return {
    cx: a.cx + (b.cx - a.cx) * t,
    scale: a.scale + (b.scale - a.scale) * t,
    blur: a.blur + (b.blur - a.blur) * t,
    opacity: a.opacity + (b.opacity - a.opacity) * t,
    yPx: a.yPx + (b.yPx - a.yPx) * t,
  };
}

function OdometerDigit({
  digit,
  direction,
}: {
  digit: string;
  direction: 1 | -1;
}) {
  return (
    <span className="relative inline-block overflow-hidden h-[1.18em] w-[0.65em] align-bottom text-center">
      <AnimatePresence initial={false} mode="popLayout" custom={direction}>
        <motion.span
          key={digit}
          custom={direction}
          initial={{ y: direction > 0 ? '100%' : '-100%', opacity: 0.25 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={{ y: direction > 0 ? '-100%' : '100%', opacity: 0.25 }}
          transition={{ duration: 0.42, ease: LUXURY_EASE }}
          className="absolute inset-0 flex items-center justify-center tabular-nums"
        >
          {digit}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function HeroLookbook({
  cartCount,
  wishlistIds,
  onToggleWishlist,
  onQuickAddProduct,
  onAddLookProducts,
  onOpenCart,
  onOpenSearch,
  onOpenSizeGuide,
  onNavigate,
  onScrollToY,
  onHeroExitChange,
}: HeroLookbookProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const modelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const conveyorViewportRef = useRef<HTMLDivElement>(null);
  const conveyorTrackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);

  const progressRef = useRef(0);
  const momentumTweenRef = useRef<gsap.core.Tween | null>(null);

  const dragRef = useRef({
    active: false,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxLoadedLook, setMaxLoadedLook] = useState(3);
  const [rollDirection, setRollDirection] = useState<1 | -1>(1);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    setMaxLoadedLook((prev) => Math.max(prev, activeIndex + 3));
  }, [activeIndex]);

  const totalLooks = HERO_RUNWAY_LOOKS.length;
  const activeLook = HERO_RUNWAY_LOOKS[activeIndex];
  const digits = activeLook.index.split('');

  const applyVisualState = useCallback(
    (rawProgress: number) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, rawProgress));
      progressRef.current = clamped;

      const stageW = stageRef.current?.clientWidth || 1000;

      for (let i = 0; i < totalLooks; i++) {
        const el = modelRefs.current[i];
        if (!el) continue;
        const d = i - clamped;

        if (d < -0.95 || d > 4.05) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        if (d < 0) {
          const exitT = Math.min(1, -d);
          const x = (0.36 - exitT * 0.28) * stageW;
          const scale = 1 + exitT * 0.12;
          const opacity = Math.max(0, 1 - exitT * 1.65);
          el.style.transform = `translate3d(${x}px, 0px, 0) translateX(-50%) scale(${scale})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.filter = `blur(${(exitT * 3.5).toFixed(1)}px)`;
          el.style.zIndex = String(40);
          el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
        } else {
          const s = sampleTelephotoSlot(d);
          const x = s.cx * stageW;
          el.style.transform = `translate3d(${x}px, ${s.yPx}px, 0) translateX(-50%) scale(${s.scale})`;
          el.style.opacity = s.opacity.toFixed(3);
          el.style.filter =
            s.blur > 0.05
              ? `blur(${s.blur.toFixed(1)}px)`
              : 'drop-shadow(0 18px 26px rgba(11, 27, 59, 0.12))';
          el.style.zIndex = String(Math.round(30 - d * 5));
          el.style.pointerEvents = d < 0.45 ? 'auto' : 'none';
        }
      }

      // Sync right-hand product conveyor track 1:1 with progress
      const viewport = conveyorViewportRef.current;
      const track = conveyorTrackRef.current;
      if (viewport && track) {
        const maxTranslate = Math.max(0, track.scrollHeight - viewport.clientHeight);
        const normalized = totalLooks > 1 ? clamped / (totalLooks - 1) : 0;
        track.style.transform = `translate3d(0, ${-normalized * maxTranslate}px, 0)`;
      }

      const nearest = Math.round(clamped);
      setActiveIndex((prev) => {
        if (prev !== nearest) {
          setRollDirection(nearest > prev ? 1 : -1);
          return nearest;
        }
        return prev;
      });
    },
    [totalLooks]
  );

  // GSAP ScrollTrigger pinned runway experience on desktop/tablet (>= 640px)
  useLayoutEffect(() => {
    applyVisualState(0);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      if (!sectionRef.current) return;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=460%',
        pin: true,
        scrub: 0.75,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyVisualState(self.progress * (totalLooks - 1));
        },
        onLeave: () => onHeroExitChange(true),
        onEnterBack: () => onHeroExitChange(false),
      });

      triggerRef.current = st;

      const onResize = () => applyVisualState(progressRef.current);
      window.addEventListener('resize', onResize);

      return () => {
        window.removeEventListener('resize', onResize);
        st.kill();
        triggerRef.current = null;
      };
    });

    mm.add('(max-width: 639px)', () => {
      const onScroll = () => {
        if (!sectionRef.current) return;
        const rect = sectionRef.current.getBoundingClientRect();
        onHeroExitChange(rect.bottom < 80);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    });

    return () => mm.revert();
  }, [applyVisualState, onHeroExitChange, totalLooks]);

  const driveToProgress = useCallback(
    (target: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, target));
      const st = triggerRef.current;
      if (st && window.innerWidth >= 640) {
        const y = st.start + (clamped / (totalLooks - 1)) * (st.end - st.start);
        onScrollToY(y, immediate);
      } else {
        applyVisualState(clamped);
      }
    },
    [applyVisualState, onScrollToY, totalLooks]
  );

  // Horizontal pointer drag-scrub + momentum
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    momentumTweenRef.current?.kill();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.lastX;
    const dt = Math.max(8, now - dragRef.current.lastTime);
    dragRef.current.velocity = dx / dt;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;
    if (Math.abs(e.clientX - dragRef.current.startX) > 6) {
      dragRef.current.moved = true;
    }

    const stageW = stageRef.current?.clientWidth || 1000;
    const deltaProgress = -dx / (stageW * 0.42);
    driveToProgress(progressRef.current + deltaProgress, true);
  };

  const handlePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    if (!dragRef.current.moved) return;

    const projected =
      progressRef.current - dragRef.current.velocity * 0.45;
    const snapped = Math.max(
      0,
      Math.min(totalLooks - 1, Math.round(projected))
    );
    driveToProgress(snapped, false);
  };

  const handleQuickAdd = (product: AthbahProduct) => {
    onQuickAddProduct(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => setRecentlyAddedId(null), 1300);
  };

  return (
    <div className="relative w-full">
      <section
        id="hero"
        ref={sectionRef}
        aria-label="عرض إطلالات عذبة للعبايات"
        className="relative z-10 w-full min-h-screen sm:h-screen bg-[#F5F3EF] flex flex-col border-b border-[#0B1B3B]/12 overflow-hidden"
      >
      {/* Row 1: Editorial Main Header — Flat, Airy & Balanced */}
      <header className="relative z-30 h-14 border-b border-[#0B1B3B]/10 bg-[#F5F3EF]/92 backdrop-blur-sm shrink-0">
        <div className="relative max-w-[1440px] mx-auto w-full h-full px-6 sm:px-10 lg:px-14 flex items-center justify-between gap-4">
          {/* Right (Start in RTL): Clean Transparent Navy Brand Logo */}
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            aria-label="عذبة — الصفحة الرئيسية"
            className="flex items-center shrink-0 h-12 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img
              src={BRAND_INFO.logoNavy}
              alt="شعار عذبة"
              className="h-14 w-auto object-contain scale-[1.18]"
            />
          </button>

          {/* Center: Primary Navigation Links — Truly Mathematically Centered */}
          <nav
            aria-label="أقسام المتجر الرئيسية"
            className="hidden md:flex items-center gap-8 text-[12px] text-[#5C5954] md:absolute md:left-1/2 md:-translate-x-1/2"
          >
            {HEADER_LINKS.slice(0, 5).map((item, idx) => (
              <button
                key={item.label}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`hover:text-[#0B1B3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  idx === 0 ? 'text-[#0B1B3B] font-medium' : 'font-normal'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Left (End in RTL): Flat Minimal Utility Actions (No Heavy Pill Buttons) */}
          <div className="flex items-center gap-4 sm:gap-5 shrink-0 text-[12px] text-[#0B1B3B]">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'blog' })}
              className="hidden xl:inline text-[#5C5954] hover:text-[#0B1B3B] transition-colors whitespace-nowrap cursor-pointer"
            >
              المدونة
            </button>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="hidden sm:inline-flex items-center gap-1.5 text-[#5C5954] hover:text-[#0B1B3B] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5 stroke-[1.6]" />
              <span>المقاسات</span>
            </button>
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="بحث"
              className="p-1 text-[#0B1B3B] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.6]" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-1.5 text-[#0B1B3B] hover:opacity-65 transition-opacity whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
              <span>السلة</span>
              <span className="tabular-nums">({cartCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Row 2: Airy Editorial Sub-Navigation Strip */}
      <nav
        aria-label="التصنيفات"
        className="relative z-30 h-10 px-4 sm:px-8 border-b border-[#0B1B3B]/8 bg-[#F5F3EF]/75 flex items-center justify-start sm:justify-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar shrink-0"
      >
        {ATHBAH_CATEGORIES.map((cat) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => onNavigate({ type: 'category', slug: cat.slug })}
            className="text-[11px] text-[#6A6762] hover:text-[#0B1B3B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {cat.shortTitle}
          </button>
        ))}
      </nav>

      {/* Main Split Stage: 75% Runway Showcase + 25% Synchronized Product Conveyor */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0">
        {/* 75% Runway Stage */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex-1 lg:w-3/4 min-h-[540px] sm:min-h-0 overflow-hidden select-none bg-[#F5F3EF]"
        >
          {/* Behind-Models Ambient Silk-Wave Canvas */}
          <HeroAmbientCanvas stageRef={stageRef} />

          {/* Top-Right (RTL Start) Understated Couture Campaign Block (Matches Original Proportions) */}
          <div className="relative z-20 max-w-[260px] pt-8 sm:pt-12 pr-6 sm:pr-10 lg:pr-12 pointer-events-none">
            <h1 className="font-serif text-xl sm:text-[1.45rem] lg:text-[1.6rem] leading-[1.45] text-[#0B1B3B] font-light tracking-tight">
              تشكيلة عذبة
              <br />
              تفصيل على طولكِ
            </h1>
            <p className="mt-4 text-xs sm:text-[13px] text-[#6A6762] leading-[1.9] font-normal">
              عبايات سوداء وبليزر ودانتيل وكلوش ومخمل شتوية من الكريب الملكي والندى الكوري. كل قطعة تُفصَّل على مقاسكِ والشحن مجاني لجميع مدن المملكة.
            </p>
          </div>

          {/* 9 Receding Telephoto Depth-Queue Background-Free Full-Body Abaya Cutouts */}
          <div className="absolute inset-0 z-10 pointer-events-none">
            {HERO_RUNWAY_LOOKS.map((look, i) => {
              const shouldLoadCutout = i <= maxLoadedLook;
              return (
                <div
                  key={look.id}
                  ref={(el) => {
                    modelRefs.current[i] = el;
                  }}
                  onClick={() =>
                    onNavigate({ type: 'product', id: look.primaryProductId })
                  }
                  className="absolute bottom-3 sm:bottom-5 left-0 h-[84%] sm:h-[94%] lg:h-[96%] flex items-end justify-center origin-bottom will-change-transform cursor-pointer"
                  style={{ opacity: i === 0 ? 1 : 0 }}
                >
                  {shouldLoadCutout && (
                    <img
                      src={look.modelImage}
                      alt={look.title}
                      draggable={false}
                      loading={i < 2 ? 'eager' : 'lazy'}
                      decoding="async"
                      style={{
                        transform: `translateY(${look.runwayOffsetY}%) scale(${look.runwayScale})`,
                        transformOrigin: 'bottom center',
                      }}
                      className="h-full w-auto max-w-none object-contain object-bottom select-none pointer-events-none"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Bottom-Right (RTL Start): Minimalist Odometer Counter & Shop The Look */}
          <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-10 lg:right-12 z-20 flex flex-col items-start gap-1.5">
            <div className="flex items-baseline gap-2.5 text-[#0B1B3B]">
              <span className="font-serif text-2xl sm:text-3xl font-light leading-none">
                إطلالة
              </span>
              <span
                className="font-serif text-2xl sm:text-[2rem] font-light leading-none flex"
                dir="ltr"
              >
                {digits.map((d, idx) => (
                  <OdometerDigit
                    key={idx}
                    digit={d}
                    direction={rollDirection}
                  />
                ))}
              </span>
            </div>

            <div className="flex items-center gap-2.5 text-[11px] text-[#6A6762]">
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'product', id: activeLook.primaryProductId })
                }
                className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
              >
                تسوّقي الإطلالة
              </button>
              <span className="opacity-40">·</span>
              <button
                type="button"
                onClick={() => onAddLookProducts(activeLook.pieces)}
                className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
              >
                {activeLook.pieces[0]?.shortName}
              </button>
            </div>
          </div>

          {/* Bottom-Left (RTL End): Pure Uncluttered Drag/Scroll Cue */}
          <div className="absolute bottom-7 left-6 sm:left-10 z-20 hidden sm:flex items-center">
            <span className="text-[11px] text-[#6A6762] tracking-wide">
              اسحبي أو مرّري للاستعراض ↔
            </span>
          </div>
        </div>

        {/* 25% Synchronized Vertical Product Conveyor (Clean 2-Card Gallery Rhythm Matching Original) */}
        <aside
          aria-label="قطع الإطلالات"
          className="w-full lg:w-1/4 border-t lg:border-t-0 lg:border-r border-[#0B1B3B]/10 bg-[#FAF9F6] flex flex-col min-h-0"
        >
          <div
            ref={conveyorViewportRef}
            className="flex-1 overflow-x-auto lg:overflow-hidden"
          >
            <div
              ref={conveyorTrackRef}
              className="flex lg:flex-col h-full divide-x lg:divide-x-0 lg:divide-y divide-[#0B1B3B]/10 will-change-transform"
            >
              {ALL_CONVEYOR_PRODUCTS.map((product) => {
                const isWishlisted = wishlistIds.includes(product.id);
                const isAdded = recentlyAddedId === product.id;
                const isHighlighted = product.lookIdx === activeIndex;
                const lookForProduct = HERO_RUNWAY_LOOKS[product.lookIdx];
                const previewImage = product.images[0];

                return (
                  <article
                    key={`${product.lookIdx}-${product.id}`}
                    className={`w-[230px] lg:w-full lg:h-1/2 shrink-0 px-5 sm:px-6 py-4 sm:py-5 flex flex-col justify-between transition-colors duration-300 ${
                      isHighlighted ? 'bg-[#FAF9F6]' : 'bg-[#F7F5F1]/65'
                    }`}
                  >
                    {/* Card Top Row: Minimal Heart + Look Number */}
                    <div className="flex items-center justify-between text-[10px] text-[#6A6762]">
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={`حفظ ${product.shortName}`}
                        className="p-0.5 text-[#0B1B3B]/75 hover:text-[#0B1B3B] cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 stroke-[1.4] ${
                            isWishlisted ? 'fill-[#0B1B3B] text-[#0B1B3B]' : ''
                          }`}
                        />
                      </button>
                      <span className="tabular-nums tracking-wide">
                        إطلالة {lookForProduct?.index ?? '01'}
                      </span>
                    </div>

                    {/* Centered Realistic Editorial Portrait Card */}
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'product', id: product.id })
                      }
                      className="flex-1 min-h-0 my-3 flex items-center justify-center cursor-pointer group"
                    >
                      <div className="h-full max-h-[210px] aspect-[3/4] overflow-hidden bg-[#ECE9E3]">
                        {product.lookIdx <= maxLoadedLook ? (
                          <EditorialImage
                            src={previewImage}
                            alt={product.name}
                            priority={product.lookIdx === 0}
                            fallbackTone={product.fallbackTone}
                            fallbackLabel={product.shortName}
                            className="w-full h-full object-cover object-[50%_18%] transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full bg-[#ECE9E3]" />
                        )}
                      </div>
                    </button>

                    {/* Card Bottom Row: Minimal Name + SAR Price + Flat + Icon */}
                    <div className="flex items-end justify-between gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'product', id: product.id })
                        }
                        className="text-right min-w-0 flex-1 cursor-pointer"
                      >
                        <h3 className="text-xs font-medium text-[#0B1B3B] truncate hover:opacity-75 transition-opacity">
                          {product.shortName} · {product.fabric}
                        </h3>
                        <p className="text-xs text-[#6A6762] mt-1 tabular-nums">
                          {formatSAR(product.price)}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        aria-label={`إضافة ${product.shortName} للسلة`}
                        className="p-1 text-[#0B1B3B] hover:opacity-60 transition-opacity shrink-0 cursor-pointer"
                      >
                        {isAdded ? (
                          <Check className="w-4 h-4 stroke-[1.6]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[1.5]" />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </aside>
      </div>
      </section>
    </div>
  );
}
