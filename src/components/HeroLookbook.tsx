import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Heart,
  Plus,
  Search,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  GarmentPiece,
  LOOKBOOK_ENTRIES,
  LUXURY_EASE,
} from '../data/atelierData';
import { EditorialImage } from './EditorialImage';
import { HeroAmbientCanvas } from './HeroAmbientCanvas';

gsap.registerPlugin(ScrollTrigger);

interface HeroLookbookProps {
  savedPieces: GarmentPiece[];
  onToggleSavePiece: (piece: GarmentPiece) => void;
  onAddLookPieces: (pieces: GarmentPiece[]) => void;
  onOpenFittingDrawer: () => void;
  onScrollTo: (sectionId: string) => void;
  onScrollToY: (y: number, immediate?: boolean) => void;
  onHeroExitChange: (exited: boolean) => void;
  onStageHoverChange: (hovering: boolean) => void;
}

const ALL_CONVEYOR_PIECES: (GarmentPiece & { lookIdx: number })[] =
  LOOKBOOK_ENTRIES.flatMap((look, lookIdx) =>
    look.pieces.map((p) => ({ ...p, lookIdx }))
  );

const PRIMARY_SECTIONS = [
  { id: 'hero', label: 'RUNWAY' },
  { id: 'atelier', label: 'THE ATELIER' },
  { id: 'collections', label: 'ARCHIVE' },
];

const SUB_NAV_ITEMS = [
  { id: 'collections', label: 'COLLECTIONS' },
  { id: 'collections', label: 'BRIDAL' },
  { id: 'collections', label: 'TAILORING' },
  { id: 'hero', label: 'LOOKBOOK' },
  { id: 'fabrics', label: 'FABRICS' },
  { id: 'atelier', label: 'ATELIER' },
];

// Telephoto depth curve keyframes across the 75% runway stage (percentage of stage width)
const SLOT_CURVE = [
  { cx: 0.63, scale: 1.0, blur: 0, opacity: 1.0, yPx: 0 },
  { cx: 0.41, scale: 0.78, blur: 1.6, opacity: 0.92, yPx: -10 },
  { cx: 0.25, scale: 0.61, blur: 4.0, opacity: 0.72, yPx: -20 },
  { cx: 0.14, scale: 0.48, blur: 7.0, opacity: 0.48, yPx: -28 },
  { cx: 0.06, scale: 0.38, blur: 10.0, opacity: 0.26, yPx: -34 },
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

/**
 * Vertical slot-machine / odometer digit that slides vertically only when its own character changes.
 */
function OdometerDigit({
  digit,
  direction,
}: {
  digit: string;
  direction: 1 | -1;
}) {
  return (
    <span className="relative inline-block overflow-hidden h-[1.18em] w-[0.62em] align-bottom text-center">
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
  savedPieces,
  onToggleSavePiece,
  onAddLookPieces,
  onOpenFittingDrawer,
  onScrollTo,
  onScrollToY,
  onHeroExitChange,
  onStageHoverChange,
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
  const [rollDirection, setRollDirection] = useState<1 | -1>(1);
  const prevIndexRef = useRef(0);

  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [loginOpen, setLoginOpen] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginSent, setLoginSent] = useState(false);

  const totalLooks = LOOKBOOK_ENTRIES.length;
  const maxStep = totalLooks - 1;

  // Apply 60fps GPU-composited transforms across 5 cutout runway models + 1:1 locked vertical conveyor
  const applyProgress = useCallback(
    (rawProgress: number) => {
      const clamped = Math.max(0, Math.min(maxStep, rawProgress));
      progressRef.current = clamped;

      const stageW = stageRef.current?.clientWidth || 860;

      modelRefs.current.forEach((el, idx) => {
        if (!el) return;
        const delta = idx - clamped;

        let cxFrac = 0.63;
        let yPx = 0;
        let scale = 1;
        let blur = 0;
        let opacity = 1;
        let zIndex = 10;

        if (delta >= 0) {
          const s = sampleTelephotoSlot(delta);
          cxFrac = s.cx;
          yPx = s.yPx;
          scale = s.scale;
          blur = s.blur;
          opacity = s.opacity;
          zIndex = Math.round(50 - delta * 10);
        } else {
          // Forward exit: active model glides off-screen RIGHT, scales up 1.0 -> 1.15, dissolves out
          const out = Math.min(1, Math.abs(delta));
          cxFrac = 0.63 + out * 0.56;
          yPx = -out * 14;
          scale = 1 + out * 0.15;
          blur = out * 3.5;
          opacity = Math.max(0, 1 - out * 1.25);
          zIndex = 60;
        }

        const xPx = stageW * cxFrac;
        el.style.transform = `translate3d(${xPx.toFixed(1)}px, ${yPx.toFixed(1)}px, 0) translateX(-50%) scale(${scale.toFixed(4)})`;
        el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
        el.style.opacity = `${opacity.toFixed(3)}`;
        el.style.zIndex = `${zIndex}`;
        el.style.pointerEvents =
          opacity > 0.2 && delta >= -0.18 ? 'auto' : 'none';
      });

      // 1:1 Locked Vertical Product Conveyor Sidebar (glides upward on forward scrub, downward on reverse)
      if (conveyorTrackRef.current && conveyorViewportRef.current) {
        const viewportH = conveyorViewportRef.current.clientHeight;
        const trackH = conveyorTrackRef.current.scrollHeight;
        const maxTranslate = Math.max(0, trackH - viewportH);
        const normalized = maxStep > 0 ? clamped / maxStep : 0;
        const translateY = -normalized * maxTranslate;
        conveyorTrackRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}px, 0)`;
      }

      const nearest = Math.round(clamped);
      if (nearest !== prevIndexRef.current) {
        setRollDirection(nearest > prevIndexRef.current ? 1 : -1);
        prevIndexRef.current = nearest;
        setActiveIndex(nearest);
      }
    },
    [maxStep]
  );

  // Keep pinned Lenis + GSAP ScrollTrigger scroll position synced 1:1 during drag/flick
  const syncScrollToProgress = useCallback(
    (targetProgress: number) => {
      const clamped = Math.max(0, Math.min(maxStep, targetProgress));
      applyProgress(clamped);
      if (triggerRef.current && window.innerWidth >= 640) {
        const st = triggerRef.current;
        const scrollY = st.start + (clamped / maxStep) * (st.end - st.start);
        onScrollToY(scrollY, true);
      }
    },
    [applyProgress, maxStep, onScrollToY]
  );

  const animateToProgress = useCallback(
    (targetProgress: number, duration = 0.72) => {
      momentumTweenRef.current?.kill();
      const clamped = Math.max(0, Math.min(maxStep, targetProgress));
      const proxy = { val: progressRef.current };
      momentumTweenRef.current = gsap.to(proxy, {
        val: clamped,
        duration,
        ease: 'power3.out',
        onUpdate: () => {
          syncScrollToProgress(proxy.val);
        },
      });
    },
    [maxStep, syncScrollToProgress]
  );

  // Pin Section 1 via GSAP ScrollTrigger at ALL desktop & preview widths (>= 640px!)
  useEffect(() => {
    applyProgress(0);

    const ro = new ResizeObserver(() => {
      applyProgress(progressRef.current);
    });
    if (stageRef.current) ro.observe(stageRef.current);
    if (conveyorViewportRef.current) ro.observe(conveyorViewportRef.current);

    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      if (!sectionRef.current) return;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=320%',
        pin: true,
        scrub: 0.85,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          if (dragRef.current.active) return;
          applyProgress(self.progress * maxStep);
        },
        onLeave: () => onHeroExitChange(true),
        onEnterBack: () => onHeroExitChange(false),
        onEnter: () => onHeroExitChange(false),
      });

      triggerRef.current = st;

      return () => {
        st.kill();
        triggerRef.current = null;
      };
    });

    mm.add('(max-width: 639px)', () => {
      if (!sectionRef.current) return;
      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'bottom 20%',
        onEnter: () => onHeroExitChange(true),
        onLeaveBack: () => onHeroExitChange(false),
      });
      return () => st.kill();
    });

    return () => {
      ro.disconnect();
      momentumTweenRef.current?.kill();
      mm.revert();
    };
  }, [applyProgress, maxStep, onHeroExitChange]);

  // Bi-Directional Horizontal Drag Scrubbing + Inertial Flick Momentum + Magnetic Snap
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragRef.current.active) return;

      const now = performance.now();
      const dx = e.clientX - dragRef.current.lastX;
      const dt = Math.max(8, now - dragRef.current.lastTime);

      if (Math.abs(e.clientX - dragRef.current.startX) > 4) {
        dragRef.current.moved = true;
      }

      // Drag left = forward (LOOK 15 -> 16), Drag right = reverse (LOOK 19 -> 15)
      const stageWidth = stageRef.current?.clientWidth || 800;
      const deltaProgress = -dx / (stageWidth * 0.32);
      dragRef.current.velocity = deltaProgress / (dt / 16.67);
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastTime = now;

      syncScrollToProgress(progressRef.current + deltaProgress);
    };

    const onPointerUp = () => {
      if (!dragRef.current.active) return;
      dragRef.current.active = false;

      const momentumCarry = Math.max(
        -2.4,
        Math.min(2.4, dragRef.current.velocity * 10)
      );
      const projected = progressRef.current + momentumCarry;
      const snappedLook = Math.max(0, Math.min(maxStep, Math.round(projected)));
      const duration = Math.min(1.05, 0.52 + Math.abs(momentumCarry) * 0.18);
      animateToProgress(snappedLook, duration);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);

    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
    };
  }, [animateToProgress, maxStep, syncScrollToProgress]);

  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a, input')) return;
    momentumTweenRef.current?.kill();
    dragRef.current = {
      active: true,
      startX: e.clientX,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      moved: false,
    };
  };

  const handleStageEnter = () => {
    onStageHoverChange(true);
  };

  const handleStageLeave = () => {
    onStageHoverChange(false);
  };

  const toggleWishlist = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeLook = LOOKBOOK_ENTRIES[activeIndex];
  const digits = String(activeLook.lookNumber).padStart(2, '0').split('');
  const isInBag = (id: string) => savedPieces.some((p) => p.id === id);

  const filteredSearchPieces = searchQuery.trim()
    ? ALL_CONVEYOR_PIECES.filter(
        (p) =>
          p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          p.material.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : ALL_CONVEYOR_PIECES.slice(0, 6);

  return (
    <section
      id="hero"
      ref={sectionRef}
      aria-label="Interactive 3D-Depth Runway Lookbook"
      className="relative w-full min-h-screen sm:h-screen bg-[#F4F2EE] flex flex-col overflow-hidden border-b border-[#1A1918]/12"
    >
      {/* 1.1 TWO-TIER EDITORIAL HEADER (HERO STATE) */}
      <header className="relative z-50 w-full bg-[#F4F2EE] shrink-0">
        {/* Top Row: Brand Left | 3 Sections Center | Utility Cluster Right */}
        <div className="w-full px-5 sm:px-8 lg:px-12 h-12 flex items-center justify-between gap-4 border-b border-[#1A1918]/8">
          <button
            type="button"
            onClick={() => animateToProgress(0)}
            className="text-[11px] sm:text-[12px] uppercase tracking-[0.26em] font-semibold text-[#1A1918] whitespace-nowrap shrink-0 cursor-pointer"
          >
            MAISON SÉLÈNE
          </button>

          <nav
            aria-label="Primary House Sections"
            className="hidden sm:flex items-center gap-6 md:gap-9"
          >
            {PRIMARY_SECTIONS.map((sec, i) => (
              <button
                key={sec.label}
                type="button"
                onClick={() => onScrollTo(sec.id)}
                className={`text-[10px] uppercase tracking-[0.2em] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  i === 0
                    ? 'text-[#1A1918] font-semibold'
                    : 'text-[#7A756D] hover:text-[#1A1918]'
                }`}
              >
                {sec.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3.5 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setLoginOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="hidden md:inline text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:text-[#7A756D] transition-colors whitespace-nowrap cursor-pointer"
            >
              LOG IN
            </button>
            <button
              type="button"
              aria-label="Search runway pieces"
              onClick={() => {
                setSearchOpen((prev) => !prev);
                setLoginOpen(false);
              }}
              className="text-[#1A1918] hover:text-[#7A756D] transition-colors cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              aria-label="Client account"
              onClick={() => {
                setLoginOpen((prev) => !prev);
                setSearchOpen(false);
              }}
              className="hidden sm:inline-flex text-[#1A1918] hover:text-[#7A756D] transition-colors cursor-pointer"
            >
              <User className="w-3.5 h-3.5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={onOpenFittingDrawer}
              className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:text-[#7A756D] transition-colors whitespace-nowrap cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span className="tabular-nums">BAG ({savedPieces.length})</span>
            </button>
          </div>
        </div>

        {/* Sub-Nav Row: Centered Tiny Uppercase Category Links */}
        <nav
          aria-label="Atelier Categories"
          className="w-full px-4 sm:px-8 h-8 flex items-center justify-center gap-5 sm:gap-7 lg:gap-10 overflow-x-auto no-scrollbar border-b border-[#1A1918]/8"
        >
          {SUB_NAV_ITEMS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => onScrollTo(item.id)}
              className="text-[10px] uppercase tracking-[0.15em] text-[#7A756D] hover:text-[#1A1918] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Search Popover */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="absolute right-6 sm:right-12 top-13 z-50 w-80 bg-[#FAF9F6] border border-[#1A1918]/12 p-4 shadow-[0_18px_50px_rgba(26,25,24,0.12)]"
            >
              <div className="flex items-center justify-between gap-2 border-b border-[#1A1918]/15 pb-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search garments or cloth..."
                  autoFocus
                  className="w-full bg-transparent text-xs text-[#1A1918] placeholder:text-[#7A756D] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Close search"
                  className="text-[#7A756D] hover:text-[#1A1918] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <ul className="mt-3 max-h-56 overflow-y-auto divide-y divide-[#1A1918]/8">
                {filteredSearchPieces.map((piece) => (
                  <li key={piece.id}>
                    <button
                      type="button"
                      onClick={() => {
                        animateToProgress(piece.lookIdx);
                        setSearchOpen(false);
                      }}
                      className="w-full py-2 flex items-center justify-between text-left hover:opacity-75 cursor-pointer"
                    >
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#1A1918] truncate pr-2">
                        {piece.name}
                      </span>
                      <span className="text-[10px] text-[#7A756D] tabular-nums shrink-0">
                        &euro;{piece.price.toLocaleString('en-US')}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Client Salon Log In Popover */}
        <AnimatePresence>
          {loginOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: LUXURY_EASE }}
              className="absolute right-6 sm:right-12 top-13 z-50 w-72 bg-[#FAF9F6] border border-[#1A1918]/12 p-5 shadow-[0_18px_50px_rgba(26,25,24,0.12)]"
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#1A1918] font-medium">
                  Private Client Dossier
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setLoginOpen(false);
                    setLoginSent(false);
                  }}
                  aria-label="Close login"
                  className="text-[#7A756D] hover:text-[#1A1918] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {loginSent ? (
                <p className="text-xs text-[#7A756D] leading-relaxed">
                  A private sign-in link for your fitting dossier has been sent
                  to <span className="text-[#1A1918]">{loginEmail}</span>.
                </p>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setLoginSent(true);
                  }}
                  className="space-y-3"
                >
                  <input
                    type="email"
                    required
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="client@domain.com"
                    className="w-full py-2 bg-transparent border-b border-[#1A1918]/20 text-xs text-[#1A1918] placeholder:text-[#7A756D]/60 focus:outline-none focus:border-[#1A1918]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2 rounded-full bg-[#1A1918] text-[#F4F2EE] text-[10px] uppercase tracking-[0.16em] hover:bg-[#312F2C] transition-colors cursor-pointer"
                  >
                    Send Salon Access Link
                  </button>
                </form>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* 1.2 ASYMMETRIC SPLIT-SCREEN STAGE (75% LEFT RUNWAY / 25% RIGHT CONVEYOR AT >= 640px!) */}
      <div className="flex-1 min-h-0 grid grid-cols-1 sm:grid-cols-12">
        {/* LEFT 75% (9 cols): Interactive 3D-Depth Drag-Scrub Runway Stage */}
        <div
          ref={stageRef}
          onPointerDown={handleStagePointerDown}
          onMouseEnter={handleStageEnter}
          onMouseLeave={handleStageLeave}
          className="relative sm:col-span-9 min-h-[70vh] sm:min-h-0 sm:h-full bg-[#F4F2EE] overflow-hidden select-none"
        >
          {/* Interactive Silky Studio Thread-Wave & Spotlight Canvas strictly BEHIND the models */}
          <HeroAmbientCanvas stageRef={stageRef} />

          {/* Top-Left Editorial Collection Block */}
          <div className="relative z-40 pointer-events-none pt-6 sm:pt-9 lg:pt-11 px-6 sm:px-9 lg:px-14 max-w-[260px] sm:max-w-[290px]">
            <h1 className="font-sans text-[11px] sm:text-xs lg:text-sm uppercase tracking-[0.25em] text-[#1A1918] font-medium">
              AUTUMN / WINTER 2026
            </h1>
            <p className="mt-2.5 text-[11px] leading-[1.68] text-[#7A756D]">
              Proportion and hand-felled structure meet effortless drape. Each
              silhouette is cut individually in our Paris salon from rare
              Italian silks and unbleached linens.
            </p>
          </div>

          {/* Center-Right Telephoto Perspective Model Queue (5 Seamless Studio Cutout Models) */}
          <div className="absolute inset-0 pointer-events-none">
            {LOOKBOOK_ENTRIES.map((look, idx) => (
              <div
                key={look.id}
                ref={(el) => {
                  modelRefs.current[idx] = el;
                }}
                onClick={() => {
                  if (!dragRef.current.moved) {
                    animateToProgress(idx);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Select Look ${look.lookNumber}: ${look.title}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    animateToProgress(idx);
                  }
                }}
                className="absolute left-0 bottom-[3%] w-[240px] sm:w-[270px] md:w-[320px] lg:w-[380px] xl:w-[440px] h-[78%] sm:h-[86%] origin-bottom will-change-transform focus-visible:outline-2 focus-visible:outline-[#1A1918]"
              >
                {/* Pure seamless alabaster studio cutout blending invisibly into #F4F2EE */}
                <div
                  className="relative w-full h-full"
                  style={{
                    WebkitMaskImage:
                      'radial-gradient(ellipse 46% 49% at 50% 50%, black 70%, transparent 100%)',
                    maskImage:
                      'radial-gradient(ellipse 46% 49% at 50% 50%, black 70%, transparent 100%)',
                  }}
                >
                  <EditorialImage
                    src={look.modelImage}
                    alt={`Look ${look.lookNumber} — ${look.title}`}
                    fallbackTone={look.fallbackTone}
                    fallbackLabel={`LOOK ${look.lookNumber}`}
                    grade="none"
                    priority
                    className="w-full h-full object-contain object-bottom mix-blend-multiply"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom-Left Mechanical Odometer Look Counter & SHOP THE LOOK CTA */}
          <div className="absolute bottom-6 sm:bottom-9 left-6 sm:left-9 lg:left-14 z-40">
            <div className="flex items-baseline gap-2 font-sans text-lg sm:text-xl lg:text-2xl tracking-[0.14em] text-[#1A1918] font-medium select-none">
              <span>LOOK</span>
              <span className="inline-flex items-baseline font-normal">
                <OdometerDigit digit={digits[0]} direction={rollDirection} />
                <OdometerDigit digit={digits[1]} direction={rollDirection} />
              </span>
            </div>

            <div className="mt-1 flex items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onAddLookPieces(activeLook.pieces);
                  onOpenFittingDrawer();
                }}
                className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D] hover:text-[#1A1918] transition-colors border-b border-transparent hover:border-[#1A1918] pb-0.5 cursor-pointer"
              >
                SHOP THE LOOK
              </button>

              {/* Mobile quick look dots */}
              <div className="flex items-center gap-1.5 sm:hidden">
                {LOOKBOOK_ENTRIES.map((entry, idx) => (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => animateToProgress(idx)}
                    aria-label={`Jump to Look ${entry.lookNumber}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? 'w-5 bg-[#1A1918]'
                        : 'w-1.5 bg-[#1A1918]/25'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Subtle drag/scroll hint bottom-right */}
          <div className="pointer-events-none hidden sm:flex absolute bottom-9 right-8 z-40 items-center gap-2 text-[9px] uppercase tracking-[0.2em] text-[#7A756D]/80">
            <span>Drag or Scroll</span>
            <span aria-hidden="true">&harr;</span>
          </div>
        </div>

        {/* RIGHT 25% (3 cols): 1:1 Synchronized Vertical Product Conveyor Sidebar (#FAF9F6) */}
        <aside
          aria-label="Synchronized Look Garment Conveyor"
          className="sm:col-span-3 sm:h-full bg-[#FAF9F6] border-t sm:border-t-0 sm:border-l border-[#1A1918]/10 flex flex-col overflow-hidden"
        >
          {/* Continuous 1:1 Locked Vertical Conveyor (Active at ALL >= 640px widths!) */}
          <div
            ref={conveyorViewportRef}
            className="hidden sm:block relative flex-1 overflow-hidden"
          >
            <div ref={conveyorTrackRef} className="w-full will-change-transform">
              {ALL_CONVEYOR_PIECES.map((piece) => {
                const wishlisted = wishlistedIds.includes(piece.id);
                const inBag = isInBag(piece.id);

                return (
                  <article
                    key={piece.id}
                    className="group relative h-[43vh] min-h-[260px] px-4 md:px-6 py-4 md:py-5 border-b border-[#1A1918]/8 flex flex-col justify-between bg-[#FAF9F6]"
                  >
                    {/* Top-Left Minimalist Heart Wishlist Icon */}
                    <div className="flex items-center justify-between shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleWishlist(piece.id)}
                        aria-label={
                          wishlisted
                            ? `Remove ${piece.name} from wishlist`
                            : `Save ${piece.name} to wishlist`
                        }
                        className="w-7 h-7 -ml-1.5 flex items-center justify-center text-[#1A1918]/75 hover:text-[#1A1918] transition-colors cursor-pointer"
                      >
                        <Heart
                          className="w-4 h-4"
                          strokeWidth={1.4}
                          fill={wishlisted ? '#1A1918' : 'none'}
                        />
                      </button>
                      <span className="text-[9px] uppercase tracking-[0.16em] text-[#7A756D]/70 tabular-nums">
                        {piece.lookTitle}
                      </span>
                    </div>

                    {/* Center Isolated Studio Garment Cutout */}
                    <div className="relative flex-1 min-h-0 my-2 flex items-center justify-center overflow-hidden">
                      <EditorialImage
                        src={piece.image}
                        alt={piece.name}
                        fallbackTone={piece.fallbackTone}
                        fallbackLabel={piece.name}
                        className="h-full w-full max-w-[190px] object-contain mix-blend-multiply transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Bottom-Left Uppercase Micro-Label + Price | Bottom-Right '+' Quick-Add */}
                    <div className="pt-2 flex items-end justify-between gap-2 shrink-0">
                      <div className="min-w-0">
                        <h2 className="font-sans text-[9px] md:text-[10px] uppercase tracking-[0.13em] font-medium text-[#1A1918] truncate">
                          {piece.name}
                        </h2>
                        <p className="mt-1 text-[11px] text-[#7A756D] tabular-nums">
                          &euro;{piece.price.toLocaleString('en-US')}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => onToggleSavePiece(piece)}
                        aria-label={
                          inBag
                            ? `Remove ${piece.name} from bag`
                            : `Add ${piece.name} to bag`
                        }
                        className="w-7 h-7 flex items-center justify-center shrink-0 text-[#1A1918]/75 hover:text-[#1A1918] transition-colors cursor-pointer"
                      >
                        {inBag ? (
                          <Check className="w-4 h-4" strokeWidth={1.8} />
                        ) : (
                          <Plus className="w-4 h-4" strokeWidth={1.4} />
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Mobile (< 640px) Clean Active Look Cards */}
          <div className="sm:hidden grid grid-cols-1 divide-y divide-[#1A1918]/8">
            {activeLook.pieces.map((piece) => {
              const wishlisted = wishlistedIds.includes(piece.id);
              const inBag = isInBag(piece.id);
              return (
                <article
                  key={piece.id}
                  className="p-5 flex flex-col justify-between bg-[#FAF9F6]"
                >
                  <div className="flex items-center justify-between mb-2">
                    <button
                      type="button"
                      onClick={() => toggleWishlist(piece.id)}
                      aria-label="Wishlist piece"
                      className="text-[#1A1918]/75 cursor-pointer"
                    >
                      <Heart
                        className="w-4 h-4"
                        strokeWidth={1.4}
                        fill={wishlisted ? '#1A1918' : 'none'}
                      />
                    </button>
                    <span className="text-[9px] uppercase tracking-[0.16em] text-[#7A756D]">
                      LOOK {activeLook.lookNumber}
                    </span>
                  </div>
                  <div className="aspect-[4/3.6] w-full overflow-hidden flex items-center justify-center">
                    <EditorialImage
                      src={piece.image}
                      alt={piece.name}
                      fallbackTone={piece.fallbackTone}
                      fallbackLabel={piece.name}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <div className="mt-3 flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <h2 className="text-[10px] uppercase tracking-[0.14em] font-medium text-[#1A1918] truncate">
                        {piece.name}
                      </h2>
                      <p className="mt-0.5 text-[11px] text-[#7A756D] tabular-nums">
                        &euro;{piece.price.toLocaleString('en-US')}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSavePiece(piece)}
                      aria-label={inBag ? 'Remove from bag' : 'Quick add to bag'}
                      className="w-7 h-7 flex items-center justify-center text-[#1A1918] cursor-pointer"
                    >
                      {inBag ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Plus className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </aside>
      </div>
    </section>
  );
}
