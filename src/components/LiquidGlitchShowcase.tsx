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
import { GarmentPiece, LUXURY_EASE } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface GlitchCollection {
  id: string;
  num: string;
  slug: string;
  subtitle: string;
  accentHex: string;
  modelImage: string;
  nextThumb: string;
  fallbackTone: string;
  featuredProduct: GarmentPiece;
}

const GLITCH_COLLECTIONS: GlitchCollection[] = [
  {
    id: 'stella',
    num: '01',
    slug: 'sélène',
    subtitle: 'Crimson Wool & Sculpted Linen',
    accentHex: '#8E2925',
    modelImage: '/src/assets/images/runway_look_16_crimson_1797309427004.jpg',
    nextThumb: '/src/assets/images/runway_look_18_camel_1797309429519.jpg',
    fallbackTone: 'from-[#F4F2EE] to-[#E6DED6]',
    featuredProduct: {
      id: 'gl-101',
      name: 'CRIMSON COUTURE BLAZER',
      price: 2890,
      material: 'Double-Faced Virgin Wool',
      image:
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=400&q=80',
      fallbackTone: 'from-[#FAF9F6] to-[#EDE5DF]',
      lookTitle: 'Collection Sélène',
    },
  },
  {
    id: 'loria',
    num: '02',
    slug: 'loria',
    subtitle: 'Double-Faced Camel & Espresso',
    accentHex: '#8C6E52',
    modelImage: '/src/assets/images/runway_look_18_camel_1797309429519.jpg',
    nextThumb: '/src/assets/images/runway_look_19_lace_1797309429836.jpg',
    fallbackTone: 'from-[#F4F2EE] to-[#E6DDD2]',
    featuredProduct: {
      id: 'gl-201',
      name: 'CAMEL CASHMERE OVERCOAT',
      price: 3890,
      material: 'Biella Cashmere & Camel',
      image:
        'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=400&q=80',
      fallbackTone: 'from-[#FAF9F6] to-[#EAE0D3]',
      lookTitle: 'Collection Loria',
    },
  },
  {
    id: 'celeste',
    num: '03',
    slug: 'celeste',
    subtitle: 'Calais Guipure & Organza',
    accentHex: '#6F828E',
    modelImage: '/src/assets/images/runway_look_19_lace_1797309429836.jpg',
    nextThumb: '/src/assets/images/runway_look_16_crimson_1797309427004.jpg',
    fallbackTone: 'from-[#F4F2EE] to-[#E3E9EC]',
    featuredProduct: {
      id: 'gl-301',
      name: 'CELESTE GUIPURE GOWN',
      price: 5400,
      material: 'Calais Lace & Silk Organza',
      image:
        'https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=400&q=80',
      fallbackTone: 'from-[#FAF9F6] to-[#E6ECEF]',
      lookTitle: 'Collection Celeste',
    },
  },
];

const SIZES = ['XS', 'S', 'M', 'L'] as const;

interface LiquidGlitchShowcaseProps {
  bagCount: number;
  onQuickAddItem: (piece: GarmentPiece) => void;
  onOpenFittingDrawer: () => void;
}

export function LiquidGlitchShowcase({
  bagCount,
  onQuickAddItem,
  onOpenFittingDrawer,
}: LiquidGlitchShowcaseProps) {
  const rawId = useId();
  const glitchFilterId = `liquid-glitch-${rawId.replace(/:/g, '')}`;

  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);
  const modelWrapRef = useRef<HTMLDivElement>(null);
  const chromaGhostRef = useRef<HTMLDivElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isGlitching, setIsGlitching] = useState(false);

  // Two clear camera modes: 'full' (full look) or 'detail' (zoomed vertical lower drape pan)
  const [viewMode, setViewMode] = useState<'full' | 'detail'>('full');

  // Always-visible effortless quick-shop state
  const [selectedSize, setSelectedSize] = useState<(typeof SIZES)[number]>('S');
  const [quantity, setQuantity] = useState(1);
  const [bagPulseKey, setBagPulseKey] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const total = GLITCH_COLLECTIONS.length;
  const active = GLITCH_COLLECTIONS[activeIdx];
  const nextCol = GLITCH_COLLECTIONS[(activeIdx + 1) % total];

  // Horizontal liquid-displacement + pixel-stretch chromatic glitch dissolve (0.48s)
  const switchCollection = useCallback(
    (targetIdx: number) => {
      if (isGlitching || targetIdx === activeIdx) return;
      setIsGlitching(true);
      setViewMode('full');
      setJustAdded(false);

      const shader = { scale: 0, stretchX: 1, ghostX: 0, ghostOpacity: 0 };

      const tl = gsap.timeline({
        onComplete: () => {
          setIsGlitching(false);
        },
      });

      tl.to(shader, {
        scale: 125,
        stretchX: 1.14,
        ghostX: 18,
        ghostOpacity: 0.42,
        duration: 0.22,
        ease: 'power2.in',
        onUpdate: () => {
          dispRef.current?.setAttribute('scale', shader.scale.toFixed(1));
          turbRef.current?.setAttribute('baseFrequency', '0.004 0.14');
          if (modelWrapRef.current) {
            modelWrapRef.current.style.transform = `scaleX(${shader.stretchX.toFixed(4)})`;
          }
          if (chromaGhostRef.current) {
            chromaGhostRef.current.style.transform = `translate3d(${shader.ghostX.toFixed(1)}px, 0, 0) scaleX(${shader.stretchX.toFixed(4)})`;
            chromaGhostRef.current.style.opacity = shader.ghostOpacity.toFixed(2);
          }
        },
      })
        .add(() => {
          setActiveIdx(targetIdx);
        })
        .to(shader, {
          scale: 0,
          stretchX: 1,
          ghostX: 0,
          ghostOpacity: 0,
          duration: 0.28,
          ease: 'power2.out',
          onUpdate: () => {
            dispRef.current?.setAttribute('scale', shader.scale.toFixed(1));
            turbRef.current?.setAttribute('baseFrequency', '0.002 0.06');
            if (modelWrapRef.current) {
              modelWrapRef.current.style.transform = `scaleX(${shader.stretchX.toFixed(4)})`;
            }
            if (chromaGhostRef.current) {
              chromaGhostRef.current.style.transform = `translate3d(${shader.ghostX.toFixed(1)}px, 0, 0) scaleX(${shader.stretchX.toFixed(4)})`;
              chromaGhostRef.current.style.opacity =
                shader.ghostOpacity.toFixed(2);
            }
          },
        });
    },
    [activeIdx, isGlitching]
  );

  const handleConfirmQuickShop = () => {
    const sizedPiece: GarmentPiece = {
      ...active.featuredProduct,
      id: `${active.featuredProduct.id}-${selectedSize}`,
      name: `${active.featuredProduct.name} (${selectedSize} ×${quantity})`,
      price: active.featuredProduct.price * quantity,
    };
    onQuickAddItem(sizedPiece);
    setBagPulseKey((k) => k + 1);
    setJustAdded(true);
    window.setTimeout(() => {
      setJustAdded(false);
    }, 1600);
  };

  return (
    <section
      aria-label="Atelier Capsule Spotlight & Quick Order"
      className="relative w-full min-h-[92vh] sm:h-screen bg-transparent text-[#1A1918] border-b border-[#1A1918]/12 overflow-hidden flex flex-col justify-between"
    >
      {/* Horizontal Liquid-Displacement Glitch SVG Filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter
            id={glitchFilterId}
            x="-15%"
            y="-5%"
            width="130%"
            height="110%"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.003 0.09"
              numOctaves="1"
              seed="9"
              result="glitchNoise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="glitchNoise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="R"
            />
          </filter>
        </defs>
      </svg>

      {/* TOP BAR: Crystal-Clear Collection Switcher Pills + Bag Counter */}
      <div className="relative z-30 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 pt-7 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D] mr-2 hidden md:inline">
            Select Capsule
          </span>
          {GLITCH_COLLECTIONS.map((col, idx) => {
            const isCurrent = idx === activeIdx;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => switchCollection(idx)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-[11px] uppercase tracking-[0.16em] transition-all cursor-pointer ${
                  isCurrent
                    ? 'bg-[#1A1918] text-[#FAF9F6] shadow-sm'
                    : 'bg-[#FAF9F6]/85 border border-[#1A1918]/15 text-[#1A1918] hover:border-[#1A1918]'
                }`}
              >
                <span
                  aria-hidden="true"
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ backgroundColor: col.accentHex }}
                />
                <span className="tabular-nums opacity-65">{col.num}</span>
                <span>{col.slug}</span>
              </button>
            );
          })}
        </div>

        {/* Bag Counter Badge with Scale Pulse */}
        <motion.button
          key={bagPulseKey}
          type="button"
          onClick={onOpenFittingDrawer}
          initial={bagPulseKey > 0 ? { scale: 1.24 } : false}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4, ease: LUXURY_EASE }}
          aria-label="Open fitting bag"
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1918] text-[#F4F2EE] text-[10px] uppercase tracking-[0.16em] cursor-pointer hover:bg-[#32302D] transition-colors"
        >
          <ShoppingBag className="w-3.5 h-3.5" />
          <span className="tabular-nums font-medium">BAG ({bagCount})</span>
        </motion.button>
      </div>

      {/* CENTRAL FULL-HEIGHT MODEL WITH GLITCH DISSOLVE & VERTICAL INSPECTION PAN */}
      <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center overflow-hidden">
        <div
          ref={modelWrapRef}
          style={{ filter: `url(#${glitchFilterId})` }}
          className="relative w-[330px] sm:w-[430px] lg:w-[520px] h-full will-change-transform"
        >
          <motion.div
            onClick={() =>
              setViewMode((prev) => (prev === 'full' ? 'detail' : 'full'))
            }
            animate={{
              y: viewMode === 'detail' ? '-24%' : '5%',
              scale: viewMode === 'detail' ? 1.46 : 1.04,
            }}
            transition={{ duration: 0.85, ease: LUXURY_EASE }}
            className="pointer-events-auto relative w-full h-full origin-center will-change-transform cursor-pointer"
          >
            <EditorialImage
              src={active.modelImage}
              alt={`${active.slug} — ${active.subtitle}`}
              fallbackTone={active.fallbackTone}
              grade="none"
              className="w-full h-full object-contain object-top mix-blend-multiply"
            />
          </motion.div>
        </div>

        {/* Chromatic Ghost Layer visible briefly during liquid-glitch transition */}
        <div
          ref={chromaGhostRef}
          aria-hidden="true"
          style={{ opacity: 0 }}
          className="pointer-events-none absolute w-[330px] sm:w-[430px] lg:w-[520px] h-full will-change-transform mix-blend-multiply"
        >
          <EditorialImage
            src={active.modelImage}
            alt=""
            grade="none"
            className="w-full h-full object-contain object-top sepia saturate-200"
          />
        </div>
      </div>

      {/* FOREGROUND INTERACTIVE UI: Left Title + Clear Controls | Right Direct Quick-Shop Card */}
      <div className="relative z-20 flex-1 max-w-7xl w-full mx-auto px-6 sm:px-10 lg:px-14 pb-8 pt-4 flex flex-col justify-between pointer-events-none">
        <div className="my-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* LEFT: Collection Title, Subtitle & Clear Prev/Next + Camera View Buttons */}
          <div className="md:col-span-4 pointer-events-auto">
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
              Capsule {active.num} / 0{total}
            </p>

            <div className="mt-2 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={active.id}
                  initial={{ y: 24, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
                  exit={{ y: -20, opacity: 0, filter: 'blur(6px)' }}
                  transition={{ duration: 0.48, ease: LUXURY_EASE }}
                  className="font-sans font-semibold lowercase text-6xl sm:text-7xl lg:text-[5.25rem] leading-[0.95] tracking-[-0.04em] text-[#1A1918]"
                >
                  {active.slug}
                </motion.h2>
              </AnimatePresence>
            </div>

            <p className="mt-3 text-xs sm:text-sm text-[#7A756D]">
              {active.subtitle}
            </p>

            {/* Clear Segmented Camera Toggle: Full Look vs Zoom Drape */}
            <div className="mt-7 inline-flex items-center p-1 rounded-full bg-[#FAF9F6]/90 border border-[#1A1918]/14 shadow-sm">
              <button
                type="button"
                onClick={() => setViewMode('full')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                  viewMode === 'full'
                    ? 'bg-[#1A1918] text-[#FAF9F6]'
                    : 'text-[#7A756D] hover:text-[#1A1918]'
                }`}
              >
                <Eye className="w-3 h-3" />
                <span>Full Look</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('detail')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-[10px] uppercase tracking-[0.15em] transition-colors cursor-pointer ${
                  viewMode === 'detail'
                    ? 'bg-[#1A1918] text-[#FAF9F6]'
                    : 'text-[#7A756D] hover:text-[#1A1918]'
                }`}
              >
                <ZoomIn className="w-3 h-3" />
                <span>Zoom Drape</span>
              </button>
            </div>

            {/* Clear Previous / Next Look Buttons */}
            <div className="mt-4 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  switchCollection((activeIdx - 1 + total) % total)
                }
                aria-label="Previous capsule look"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF9F6]/90 border border-[#1A1918]/16 text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Prev</span>
              </button>
              <button
                type="button"
                onClick={() => switchCollection((activeIdx + 1) % total)}
                aria-label="Next capsule look"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF9F6]/90 border border-[#1A1918]/16 text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
              >
                <span>Next Look</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* RIGHT: Direct, Always-Ready Quick-Order Card (No Hidden Clicks) */}
          <div className="md:col-span-4 md:col-start-9 pointer-events-auto flex justify-start md:justify-end">
            <div className="w-full max-w-[315px] bg-[#FAF9F6]/94 backdrop-blur-md border border-[#1A1918]/12 p-5 shadow-[0_22px_54px_rgba(26,25,24,0.09)] flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#1A1918]/10">
                <div className="min-w-0">
                  <p className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#1A1918] truncate">
                    {active.featuredProduct.name}
                  </p>
                  <p className="text-[11px] text-[#7A756D] mt-0.5 truncate">
                    {active.featuredProduct.material}
                  </p>
                </div>
                <span className="text-xs font-semibold text-[#1A1918] tabular-nums shrink-0">
                  &euro;
                  {(active.featuredProduct.price * quantity).toLocaleString(
                    'en-US'
                  )}
                </span>
              </div>

              {/* Direct Size Selection */}
              <div>
                <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A756D]">
                  Choose Size
                </span>
                <div className="mt-2 grid grid-cols-4 gap-2">
                  {SIZES.map((sz) => {
                    const isSelected = selectedSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSize(sz)}
                        className={`h-9 rounded-full text-[11px] font-medium transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#1A1918] text-[#FAF9F6]'
                            : 'bg-[#ECE9E3] text-[#1A1918] hover:bg-[#DFDAD0]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper + Clear ADD TO BAG CTA */}
              <div className="flex items-center justify-between gap-3 pt-1">
                <div className="inline-flex items-center gap-2.5 bg-[#ECE9E3]/70 rounded-full px-2 py-1 text-xs text-[#1A1918]">
                  <button
                    type="button"
                    aria-label="Decrease quantity"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="w-6 h-6 rounded-full bg-[#FAF9F6] flex items-center justify-center hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <Minus className="w-2.5 h-2.5" />
                  </button>
                  <span className="tabular-nums font-medium w-4 text-center">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    aria-label="Increase quantity"
                    onClick={() => setQuantity((q) => Math.min(5, q + 1))}
                    className="w-6 h-6 rounded-full bg-[#FAF9F6] flex items-center justify-center hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
                  >
                    <Plus className="w-2.5 h-2.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmQuickShop}
                  style={{
                    backgroundColor: justAdded ? '#1A1918' : active.accentHex,
                  }}
                  className="flex-1 h-10 px-4 rounded-full text-[#FAF9F6] text-[10px] uppercase tracking-[0.18em] font-medium inline-flex items-center justify-center gap-1.5 hover:opacity-92 transition-all cursor-pointer shadow-sm"
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <span>Add to Bag</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Next Collection Preview Trigger Card */}
        <div className="flex items-end justify-end gap-6 pointer-events-auto">
          <button
            type="button"
            onClick={() => switchCollection((activeIdx + 1) % total)}
            className="group relative w-56 sm:w-64 h-20 sm:h-24 bg-[#1E1D1B] overflow-hidden text-left shadow-[0_18px_46px_rgba(26,25,24,0.2)] cursor-pointer flex items-center"
          >
            <EditorialImage
              src={active.nextThumb}
              alt={`Next capsule ${nextCol.slug}`}
              className="w-full h-full object-cover object-center opacity-70 transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1D1B]/85 via-[#1E1D1B]/40 to-transparent p-4 flex flex-col justify-end">
              <span className="text-[9px] uppercase tracking-[0.18em] text-[#F4F2EE]/75">
                Switch Look
              </span>
              <span className="text-sm font-medium text-[#F4F2EE] lowercase tracking-tight flex items-center justify-between">
                <span>next: {nextCol.slug}</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
