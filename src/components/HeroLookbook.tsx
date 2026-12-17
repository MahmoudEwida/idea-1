import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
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
ScrollTrigger.config({ ignoreMobileResize: true });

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

// Mobile-only centered depth curve: active hero model stands squarely in the middle (0.48),
// with receding looks stepping cleanly behind her within the right half of the phone screen.
const MOBILE_SLOT_CURVE = [
  { cx: 0.48, scale: 1.0, blur: 0, opacity: 1.0, yPx: 0 },
  { cx: 0.68, scale: 0.77, blur: 2.0, opacity: 0.86, yPx: -12 },
  { cx: 0.82, scale: 0.6, blur: 4.2, opacity: 0.56, yPx: -22 },
  { cx: 0.92, scale: 0.46, blur: 6.8, opacity: 0.28, yPx: -30 },
  { cx: 0.98, scale: 0.35, blur: 9.5, opacity: 0.0, yPx: -36 },
];

function sampleTelephotoSlot(d: number, isMobile: boolean) {
  const curve = isMobile ? MOBILE_SLOT_CURVE : SLOT_CURVE;
  const maxIdx = curve.length - 1;
  const clamped = Math.max(0, Math.min(maxIdx, d));
  const lo = Math.floor(clamped);
  const hi = Math.min(maxIdx, lo + 1);
  const t = clamped - lo;
  const a = curve[lo];
  const b = curve[hi];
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
  const lastDragEndRef = useRef(0);

  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
    moved: false,
    axis: null as 'x' | 'y' | null,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [maxLoadedLook, setMaxLoadedLook] = useState(3);
  const [rollDirection, setRollDirection] = useState<1 | -1>(1);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  useEffect(() => {
    setMaxLoadedLook((prev) => Math.max(prev, activeIndex + 3));
  }, [activeIndex]);

  // Keep mobile horizontal product conveyor synced with the active runway look
  useEffect(() => {
    if (window.innerWidth >= 1024) return;
    const viewport = conveyorViewportRef.current;
    const track = conveyorTrackRef.current;
    if (!viewport || !track) return;
    const activeCard = track.querySelector<HTMLElement>(
      `[data-look-idx="${activeIndex}"]`
    );
    if (!activeCard) return;
    const vpRect = viewport.getBoundingClientRect();
    const cardRect = activeCard.getBoundingClientRect();
    const isRtl = getComputedStyle(viewport).direction === 'rtl';
    const deltaX = isRtl
      ? cardRect.right - vpRect.right
      : cardRect.left - vpRect.left;
    viewport.scrollTo({
      left: viewport.scrollLeft + deltaX,
      behavior: 'smooth',
    });
  }, [activeIndex]);

  const totalLooks = HERO_RUNWAY_LOOKS.length;
  const activeLook = HERO_RUNWAY_LOOKS[activeIndex];
  const digits = activeLook.index.split('');

  const applyVisualState = useCallback(
    (rawProgress: number) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, rawProgress));
      progressRef.current = clamped;

      const stageW = stageRef.current?.clientWidth || 1000;
      const isMobile = window.innerWidth < 640;
      const activeCx = isMobile ? 0.48 : 0.36;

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
          const x = (activeCx - exitT * (isMobile ? 0.36 : 0.28)) * stageW;
          const scale = 1 + exitT * 0.12;
          const opacity = Math.max(0, 1 - exitT * 1.65);
          el.style.transform = `translate3d(${x}px, 0px, 0) translateX(-50%) scale(${scale})`;
          el.style.opacity = opacity.toFixed(3);
          el.style.filter = `blur(${(exitT * 3.5).toFixed(1)}px)`;
          el.style.zIndex = String(40);
          el.style.pointerEvents = opacity > 0.25 ? 'auto' : 'none';
        } else {
          const s = sampleTelephotoSlot(d, isMobile);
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

      // Sync vertical product conveyor track 1:1 with progress on desktop (lg+)
      const viewport = conveyorViewportRef.current;
      const track = conveyorTrackRef.current;
      if (viewport && track) {
        if (window.innerWidth >= 1024) {
          const maxTranslate = Math.max(
            0,
            track.scrollHeight - viewport.clientHeight
          );
          const normalized = totalLooks > 1 ? clamped / (totalLooks - 1) : 0;
          track.style.transform = `translate3d(0, ${-normalized * maxTranslate}px, 0)`;
        } else {
          track.style.transform = '';
        }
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

  // GSAP ScrollTrigger pinned runway experience on BOTH desktop (>= 640px) and mobile (< 640px)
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
      if (!sectionRef.current) return;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=280%',
        pin: true,
        scrub: 0.35,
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

    return () => mm.revert();
  }, [applyVisualState, onHeroExitChange, totalLooks]);

  const driveToProgress = useCallback(
    (target: number, immediate = false) => {
      const clamped = Math.max(0, Math.min(totalLooks - 1, target));
      const st = triggerRef.current;

      momentumTweenRef.current?.kill();

      if (st && window.innerWidth >= 640) {
        const y = st.start + (clamped / (totalLooks - 1)) * (st.end - st.start);
        onScrollToY(y, immediate);
        return;
      }

      if (st) {
        const targetY =
          st.start + (clamped / (totalLooks - 1)) * (st.end - st.start);
        if (immediate) {
          window.scrollTo(0, targetY);
          ScrollTrigger.update();
          applyVisualState(clamped);
        } else {
          const proxy = { y: window.scrollY };
          momentumTweenRef.current = gsap.to(proxy, {
            y: targetY,
            duration: 0.68,
            ease: 'power3.out',
            onUpdate: () => {
              window.scrollTo(0, proxy.y);
              ScrollTrigger.update();
            },
          });
        }
        return;
      }

      // Fallback if ScrollTrigger hasn't initialized yet
      if (immediate) {
        applyVisualState(clamped);
      } else {
        const proxy = { val: progressRef.current };
        momentumTweenRef.current = gsap.to(proxy, {
          val: clamped,
          duration: 0.68,
          ease: 'power3.out',
          onUpdate: () => applyVisualState(proxy.val),
        });
      }
    },
    [applyVisualState, onScrollToY, totalLooks]
  );

  // Dedicated non-passive horizontal touch drag-scrub on mobile (locks X vs Y axis so swipes glide smoothly without breaking vertical scroll)
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const onTouchStart = (e: TouchEvent) => {
      if ((e.target as HTMLElement)?.closest('button, a')) return;
      const touch = e.touches[0];
      if (!touch) return;
      momentumTweenRef.current?.kill();
      dragRef.current = {
        active: true,
        startX: touch.clientX,
        startY: touch.clientY,
        lastX: touch.clientX,
        lastTime: performance.now(),
        velocity: 0,
        moved: false,
        axis: null,
      };
    };

    const onTouchMove = (e: TouchEvent) => {
      if (!dragRef.current.active) return;
      const touch = e.touches[0];
      if (!touch) return;

      const totalDx = touch.clientX - dragRef.current.startX;
      const totalDy = touch.clientY - dragRef.current.startY;

      if (!dragRef.current.axis) {
        if (Math.hypot(totalDx, totalDy) < 7) return;
        dragRef.current.axis =
          Math.abs(totalDx) >= Math.abs(totalDy) * 0.9 ? 'x' : 'y';
      }

      if (dragRef.current.axis !== 'x') return;

      // Prevent native scroll/cancel once locked to horizontal runway swipe
      if (e.cancelable) e.preventDefault();

      const now = performance.now();
      const dx = touch.clientX - dragRef.current.lastX;
      const dt = Math.max(8, now - dragRef.current.lastTime);
      dragRef.current.velocity = dx / dt;
      dragRef.current.lastX = touch.clientX;
      dragRef.current.lastTime = now;
      dragRef.current.moved = true;

      const stageW = stageEl.clientWidth || 390;
      const deltaProgress = -dx / (stageW * 0.55);
      driveToProgress(progressRef.current + deltaProgress, true);
    };

    const onTouchEnd = () => {
      if (!dragRef.current.active) return;
      const wasHorizontalDrag =
        dragRef.current.axis === 'x' && dragRef.current.moved;
      dragRef.current.active = false;
      dragRef.current.axis = null;

      if (!wasHorizontalDrag) return;
      lastDragEndRef.current = Date.now();

      const projected =
        progressRef.current - dragRef.current.velocity * 0.52;
      const snapped = Math.max(
        0,
        Math.min(totalLooks - 1, Math.round(projected))
      );
      driveToProgress(snapped, false);
    };

    stageEl.addEventListener('touchstart', onTouchStart, { passive: true });
    stageEl.addEventListener('touchmove', onTouchMove, { passive: false });
    stageEl.addEventListener('touchend', onTouchEnd, { passive: true });
    stageEl.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      stageEl.removeEventListener('touchstart', onTouchStart);
      stageEl.removeEventListener('touchmove', onTouchMove);
      stageEl.removeEventListener('touchend', onTouchEnd);
      stageEl.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [driveToProgress, totalLooks]);

  // Desktop mouse/pen pointer drag-scrub + momentum (touch is handled by axis-locked listener above)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    if ((e.target as HTMLElement).closest('button, a')) return;
    momentumTweenRef.current?.kill();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
      axis: 'x',
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !dragRef.current.active) return;
    const now = performance.now();
    const dx = e.clientX - dragRef.current.lastX;
    const dt = Math.max(8, now - dragRef.current.lastTime);
    dragRef.current.velocity = dx / dt;
    dragRef.current.lastX = e.clientX;
    dragRef.current.lastTime = now;
    if (Math.abs(e.clientX - dragRef.current.startX) > 10) {
      dragRef.current.moved = true;
    }
    if (!dragRef.current.moved) return;

    const stageW = stageRef.current?.clientWidth || 1000;
    const deltaProgress = -dx / (stageW * 0.42);
    driveToProgress(progressRef.current + deltaProgress, true);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch' || !dragRef.current.active) return;
    dragRef.current.active = false;
    if (!dragRef.current.moved) return;
    lastDragEndRef.current = Date.now();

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
        className="relative z-10 w-full h-[100svh] sm:h-screen bg-[#F5F3EF] flex flex-col border-b border-[#0B1B3B]/12 overflow-hidden"
      >
      {/* Row 1: Editorial Main Header — Centered Brand Logo & Balanced Symmetry */}
      <header className="relative z-30 h-13 sm:h-14 border-b border-[#0B1B3B]/10 bg-[#F5F3EF]/92 backdrop-blur-sm shrink-0">
        <div className="relative max-w-[1440px] mx-auto w-full h-full px-5 sm:px-10 lg:px-14 flex items-center justify-between gap-4">
          {/* Right (Start in RTL): Primary Nav Links on Desktop; Search on Mobile/Tablet for clean symmetry */}
          <div className="flex items-center shrink-0">
            <nav
              aria-label="أقسام المتجر الرئيسية"
              className="hidden lg:flex items-center gap-5 xl:gap-7 text-[12px] text-[#5C5954]"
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

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="بحث"
              className="lg:hidden p-1 text-[#0B1B3B] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.6]" />
            </button>
          </div>

          {/* Center: Clean Transparent Navy Brand Logo — Mathematically Centered on All Screens */}
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            aria-label="عذبة — الصفحة الرئيسية"
            className="absolute left-1/2 -translate-x-1/2 flex items-center shrink-0 h-11 sm:h-12 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
          >
            <img
              src={BRAND_INFO.logoNavy}
              alt="شعار عذبة"
              className="h-12 sm:h-14 w-auto object-contain scale-[1.18]"
            />
          </button>

          {/* Left (End in RTL): Flat Minimal Utility Actions */}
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
              className="hidden lg:inline-flex p-1 text-[#0B1B3B] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <Search className="w-4 h-4 stroke-[1.6]" />
            </button>
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={cartCount > 0 ? `السلة (${cartCount})` : 'السلة'}
              className="relative p-1 inline-flex items-center justify-center text-[#0B1B3B] hover:opacity-65 transition-opacity cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.6]" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -left-1.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#0B1B3B] text-[#F5F3EF] text-[9px] font-medium flex items-center justify-center tabular-nums leading-none">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Row 2: Airy Editorial Sub-Navigation Strip */}
      <nav
        aria-label="التصنيفات"
        className="relative z-30 h-9 sm:h-10 px-4 sm:px-8 border-b border-[#0B1B3B]/8 bg-[#F5F3EF]/75 flex items-center justify-start sm:justify-center gap-6 sm:gap-9 overflow-x-auto no-scrollbar shrink-0"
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
          className="relative flex-1 lg:w-3/4 flex flex-col sm:block min-h-0 overflow-hidden select-none touch-pan-y bg-[#F5F3EF]"
        >
          {/* Behind-Models Ambient Silk-Wave Canvas */}
          <HeroAmbientCanvas stageRef={stageRef} />

          {/* Top-Right (RTL Start) Understated Couture Campaign Block (Sits cleanly above cutouts on mobile; identical overlay on desktop) */}
          <div className="relative z-20 max-w-none sm:max-w-[260px] pt-2 pb-0 px-5 sm:px-0 sm:pt-12 sm:pb-0 sm:pr-10 lg:pr-12 pointer-events-none shrink-0">
            <h1 className="font-serif text-[1.2rem] sm:text-[1.45rem] lg:text-[1.6rem] leading-[1.28] sm:leading-[1.45] text-[#0B1B3B] font-light tracking-tight">
              تشكيلة عذبة
              <br />
              تفصيل على طولكِ
            </h1>
            <p className="mt-1 sm:mt-4 text-[11px] sm:text-[13px] text-[#6A6762] leading-[1.5] sm:leading-[1.9] font-normal max-w-[330px] sm:max-w-none line-clamp-2 sm:line-clamp-none">
              عبايات سوداء وبليزر ودانتيل وكلوش ومخمل شتوية من الكريب الملكي والندى الكوري. كل قطعة تُفصَّل على مقاسكِ والشحن مجاني لجميع مدن المملكة.
            </p>
          </div>

          {/* 9 Receding Telephoto Depth-Queue Background-Free Full-Body Abaya Cutouts */}
          <div className="relative flex-1 min-h-0 sm:absolute sm:inset-0 z-10 pointer-events-none">
            {HERO_RUNWAY_LOOKS.map((look, i) => {
              const shouldLoadCutout = i <= maxLoadedLook;
              return (
                <div
                  key={look.id}
                  ref={(el) => {
                    modelRefs.current[i] = el;
                  }}
                  onClick={() => {
                    if (
                      dragRef.current.moved ||
                      Date.now() - lastDragEndRef.current < 260
                    ) {
                      return;
                    }
                    onNavigate({ type: 'product', id: look.primaryProductId });
                  }}
                  className="absolute bottom-0 sm:bottom-2 left-0 h-[112%] sm:h-[104%] lg:h-[107%] flex items-end justify-center origin-bottom will-change-transform cursor-pointer"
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

          {/* Bottom-Right (RTL Start): Minimalist Odometer Counter & Shop The Look (+ Touch Prev/Next on Mobile) */}
          <div className="relative sm:absolute sm:bottom-8 sm:right-10 lg:right-12 z-20 mx-3.5 mb-1.5 sm:m-0 px-3.5 py-1.5 sm:p-0 rounded-2xl sm:rounded-none bg-[#F5F3EF]/90 sm:bg-transparent backdrop-blur-sm sm:backdrop-blur-none border border-[#0B1B3B]/10 sm:border-0 flex items-center sm:flex-col sm:items-start justify-between gap-2 sm:gap-1.5 shrink-0">
            <div className="flex flex-col items-start gap-0.5 sm:gap-1">
              <div className="flex items-baseline gap-2.5 text-[#0B1B3B]">
                <span className="font-serif text-lg sm:text-3xl font-light leading-none">
                  إطلالة
                </span>
                <span
                  className="font-serif text-lg sm:text-[2rem] font-light leading-none flex"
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

              <div className="flex items-center gap-2 text-[11px] text-[#6A6762]">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ type: 'product', id: activeLook.primaryProductId })
                  }
                  className="hover:text-[#0B1B3B] font-medium text-[#0B1B3B] sm:font-normal sm:text-[#6A6762] transition-colors cursor-pointer"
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

            {/* Mobile-only thumb prev/next controls for effortless look switching */}
            <div className="flex sm:hidden items-center gap-1.5 shrink-0">
              <button
                type="button"
                aria-label="الإطلالة السابقة"
                onClick={() =>
                  driveToProgress((activeIndex - 1 + totalLooks) % totalLooks)
                }
                className="w-10 h-10 rounded-full border border-[#0B1B3B]/20 bg-[#F5F3EF] flex items-center justify-center text-[#0B1B3B] active:scale-95 transition-transform"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="الإطلالة التالية"
                onClick={() =>
                  driveToProgress((activeIndex + 1) % totalLooks)
                }
                className="w-10 h-10 rounded-full border border-[#0B1B3B]/20 bg-[#0B1B3B] text-[#F5F3EF] flex items-center justify-center active:scale-95 transition-transform"
              >
                <ChevronLeft className="w-4 h-4" />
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

        {/* 25% Synchronized Vertical Product Conveyor (Sleek synced horizontal bar on mobile <sm; 2-Card Gallery Rhythm on desktop) */}
        <aside
          aria-label="قطع الإطلالات"
          className="w-full lg:w-1/4 border-t lg:border-t-0 lg:border-r border-[#0B1B3B]/10 bg-[#FAF9F6] flex flex-col min-h-0 shrink-0 lg:shrink"
        >
          <div
            ref={conveyorViewportRef}
            className="flex-1 overflow-x-auto lg:overflow-hidden snap-x snap-mandatory lg:snap-none no-scrollbar"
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
                    data-look-idx={product.lookIdx}
                    className={`w-[252px] h-[86px] sm:w-[205px] sm:h-[272px] lg:h-1/2 lg:w-full snap-start shrink-0 px-3 sm:px-6 py-2 sm:py-5 flex flex-row sm:flex-col items-center sm:items-stretch justify-between gap-3 sm:gap-0 transition-colors duration-300 ${
                      isHighlighted
                        ? 'bg-[#FAF9F6] ring-1 ring-inset ring-[#0B1B3B]/18 sm:ring-0'
                        : 'bg-[#F7F5F1]/65'
                    }`}
                  >
                    {/* Card Top Row: Minimal Heart + Look Number (Desktop & Tablet) */}
                    <div className="hidden sm:flex items-center justify-between text-[10px] text-[#6A6762]">
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(product.id)}
                        aria-label={`حفظ ${product.shortName}`}
                        className="w-9 h-9 -m-2 flex items-center justify-center text-[#0B1B3B]/75 hover:text-[#0B1B3B] cursor-pointer"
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

                    {/* Centered Realistic Editorial Portrait Card (Thumb on mobile <sm; tall portrait on sm+) */}
                    <button
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'product', id: product.id })
                      }
                      className="shrink-0 sm:flex-1 min-h-0 sm:my-2.5 lg:my-3 flex items-center justify-center cursor-pointer group"
                    >
                      <div className="h-[66px] w-[50px] sm:h-full sm:w-auto sm:max-h-[155px] lg:max-h-[210px] aspect-[3/4] overflow-hidden bg-[#ECE9E3]">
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
                    <div className="flex-1 sm:flex-none min-w-0 flex items-center sm:items-end justify-between gap-2 sm:pt-1">
                      <button
                        type="button"
                        onClick={() =>
                          onNavigate({ type: 'product', id: product.id })
                        }
                        className="text-right min-w-0 flex-1 cursor-pointer"
                      >
                        <span className="block sm:hidden text-[10px] text-[#6A6762] tabular-nums mb-0.5">
                          إطلالة {lookForProduct?.index ?? '01'}
                        </span>
                        <h3 className="text-xs font-medium text-[#0B1B3B] truncate hover:opacity-75 transition-opacity">
                          {product.shortName} · {product.fabric}
                        </h3>
                        <p className="text-xs text-[#6A6762] mt-0.5 sm:mt-1 tabular-nums">
                          {formatSAR(product.price)}
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleQuickAdd(product)}
                        aria-label={`إضافة ${product.shortName} للسلة`}
                        className="w-9 h-9 -m-1.5 flex items-center justify-center text-[#0B1B3B] hover:opacity-60 transition-opacity shrink-0 cursor-pointer"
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
