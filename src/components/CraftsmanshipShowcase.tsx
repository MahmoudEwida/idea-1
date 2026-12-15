import { useCallback, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LUXURY_EASE } from '../data/atelierData';
import look15Knit from '../assets/images/runway_look_15_clean_1797313127333.jpg';
import look16Crimson from '../assets/images/runway_look_16_crimson_1797309427004.jpg';
import look17Ivory from '../assets/images/runway_look_17_ivory_1797309426887.jpg';
import look18Camel from '../assets/images/runway_look_18_camel_1797309429519.jpg';
import look19Lace from '../assets/images/runway_look_19_lace_1797309429836.jpg';

interface CraftsmanshipShowcaseProps {
  onScrollToY: (y: number, immediate?: boolean) => void;
}

interface CoutureStory {
  id: string;
  index: string;
  word: string;
  italicWord: string;
  subtitle: string;
  story: string;
  atelierNote: string;
  fabricOrigin: string;
  image: string;
  accentTone: string;
}

const COUTURE_STORIES: CoutureStory[] = [
  {
    id: 'bridal-organza',
    index: '01',
    word: 'Liquid',
    italicWord: 'Bridal Silk',
    subtitle: 'Architectural Evening & Ceremony Gowns',
    story:
      'Weightless internal corsetry wrapped in triple-layer Como silk organza—cut on the bias so every step reads like water catching daylight.',
    atelierNote: 'Hand-draped on the client form across four Paris fittings',
    fabricOrigin: 'Como, Italy · 22 Momme Silk',
    image:
      'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=1200&q=85',
    accentTone: '#E8DFD3',
  },
  {
    id: 'sculpted-tailoring',
    index: '02',
    word: 'Quiet',
    italicWord: 'Tailoring',
    subtitle: 'Full-Canvas Suiting & Structured Wool',
    story:
      'Soft unpadded shoulders, hand-basted horsehair chest canvas, and sweeping crimson wool lapels pressed to roll effortlessly without stiffness.',
    atelierNote: 'Sixty hours of invisible hand-felled seams and pick stitching',
    fabricOrigin: 'Huddersfield & Biella · Virgin Wool',
    image: look16Crimson,
    accentTone: '#DECAC0',
  },
  {
    id: 'camel-coat',
    index: '03',
    word: 'Unlined',
    italicWord: 'Cashmere',
    subtitle: 'Double-Faced Overcoats & Columns',
    story:
      'Two feather-fine sheets of Biella cashmere split by hand at the edge and blind-stitched together—enveloping warmth without a gram of lining.',
    atelierNote: 'Cut singly with brass shears from a bespoke paper pattern',
    fabricOrigin: 'Biella, Italy · 480 GSM Cashmere',
    image: look18Camel,
    accentTone: '#DFD2C2',
  },
  {
    id: 'ivory-drape',
    index: '04',
    word: 'Fluid',
    italicWord: 'Drapery',
    subtitle: 'Champagne Charmeuse & Pleated Wool',
    story:
      'High-twist merino trousers balanced to fall cleanly over the instep, paired with sandwashed silk that softens further with every season worn.',
    atelierNote: 'Finished with French seam allowances and mother-of-pearl',
    fabricOrigin: 'Lyon & Como · Silk Charmeuse',
    image: look17Ivory,
    accentTone: '#EAE4DA',
  },
  {
    id: 'calais-lace',
    index: '05',
    word: 'Calais',
    italicWord: 'Guipure',
    subtitle: 'Hand-Appliquéd Couture Lacework',
    story:
      'Each botanical lace motif is unpicked and re-stitched by hand across sheer silk tulle so seams disappear completely over the collarbone.',
    atelierNote: 'Eighty hours of single-needle haute couture embroidery',
    fabricOrigin: 'Calais, France · Heritage Loom Lace',
    image: look19Lace,
    accentTone: '#DFDDD9',
  },
  {
    id: 'cashmere-knit',
    index: '06',
    word: 'Sculpted',
    italicWord: 'Cashmere',
    subtitle: 'Hand-Linked Atelier Knitwear',
    story:
      'Color-blocked Scottish cashmere panels linked stitch-by-stitch on hand frames so the dress drapes diagonally with effortless stillness.',
    atelierNote: 'Washed in soft alpine water for an unmistakable dry hand',
    fabricOrigin: 'Hawick, Scotland · 2-Ply Cashmere',
    image: look15Knit,
    accentTone: '#E5DDD6',
  },
];

const SLAT_COUNT = 7;

export function CraftsmanshipShowcase({
  onScrollToY: _onScrollToY,
}: CraftsmanshipShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<'fan' | 'editorial'>('fan');
  const [wipeTick, setWipeTick] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const stageRef = useRef<HTMLDivElement>(null);

  const total = COUTURE_STORIES.length;
  const activeStory = COUTURE_STORIES[activeIndex];
  const outgoingStory = prevIndex !== null ? COUTURE_STORIES[prevIndex] : null;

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

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  // Compute signed shortest circular offset (-2, -1, 0, +1, +2) for the 3D Couture Lookbook Fan
  const getFanOffset = (idx: number) => {
    let diff = idx - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  return (
    <section
      id="craft"
      aria-label="Maison Sélène Haute Couture Lookbook Spread"
      className="relative z-10 w-full min-h-screen bg-[#1E1D1B] text-[#F4F2EE] border-b border-[#F4F2EE]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 lg:py-20 min-h-screen flex flex-col justify-between gap-8">
        {/* Top Editorial Fashion Masthead */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F4F2EE]/14 pb-5">
          <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#F4F2EE]/72">
            <span>The Couture Edit</span>
            <span aria-hidden="true">·</span>
            <span>Paris Atelier Lookbook</span>
          </div>

          <div className="flex items-center gap-6">
            {/* Clean editorial view switcher */}
            <div
              role="group"
              aria-label="Lookbook presentation"
              className="flex items-center gap-3 text-[11px] uppercase tracking-[0.18em]"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'fan'}
                onClick={() => setViewMode('fan')}
                className={`pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'fan'
                    ? 'text-[#F4F2EE] border-b border-[#F4F2EE]'
                    : 'text-[#F4F2EE]/45 hover:text-[#F4F2EE]/80'
                }`}
              >
                Lookbook Fan
              </button>
              <span aria-hidden="true" className="text-[#F4F2EE]/25">
                /
              </span>
              <button
                type="button"
                aria-pressed={viewMode === 'editorial'}
                onClick={() => {
                  setViewMode('editorial');
                  setWipeTick((n) => n + 1);
                }}
                className={`pb-0.5 transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  viewMode === 'editorial'
                    ? 'text-[#F4F2EE] border-b border-[#F4F2EE]'
                    : 'text-[#F4F2EE]/45 hover:text-[#F4F2EE]/80'
                }`}
              >
                Shutter Spread
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous couture look"
                onClick={() => selectStory(activeIndex - 1)}
                className="w-9 h-9 flex items-center justify-center border border-[#F4F2EE]/18 text-[#F4F2EE]/80 hover:text-[#F4F2EE] hover:border-[#F4F2EE]/55 transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Next couture look"
                onClick={() => selectStory(activeIndex + 1)}
                className="w-9 h-9 flex items-center justify-center border border-[#F4F2EE]/18 text-[#F4F2EE]/80 hover:text-[#F4F2EE] hover:border-[#F4F2EE]/55 transition-colors cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Center Interactive Couture Stage */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          className="relative flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-4"
        >
          {/* Left 4 Columns: High-Fashion Editorial Title & Couture Provenance */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-6 z-20">
            <div>
              <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#C8B9A6] mb-4 tabular-nums">
                <span>Look {activeStory.index}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#F4F2EE]/60">{activeStory.fabricOrigin}</span>
              </div>

              <div className="overflow-hidden min-h-[118px] sm:min-h-[150px]">
                <AnimatePresence mode="wait">
                  <motion.h2
                    key={activeStory.id}
                    initial={{ opacity: 0, y: 28 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -22 }}
                    transition={{ duration: 0.65, ease: LUXURY_EASE }}
                    className="font-serif text-5xl sm:text-6xl xl:text-[4.25rem] leading-[0.98] font-light tracking-[-0.01em] text-[#F4F2EE]"
                    style={{ textWrap: 'balance' }}
                  >
                    {activeStory.word}
                    <br />
                    <span className="italic font-light text-[#E4D8C9]">
                      {activeStory.italicWord}
                    </span>
                  </motion.h2>
                </AnimatePresence>
              </div>

              <div className="mt-5 min-h-[84px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`story-${activeStory.id}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: LUXURY_EASE }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#F4F2EE]/80 mb-2">
                      {activeStory.subtitle}
                    </p>
                    <p className="text-sm sm:text-[15px] text-[#F4F2EE]/72 leading-relaxed font-light max-w-md">
                      {activeStory.story}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            <div className="pt-5 border-t border-[#F4F2EE]/14">
              <p className="font-serif italic text-base sm:text-lg text-[#D8CBB9] font-light">
                “{activeStory.atelierNote}.”
              </p>
              <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/48">
                Click any silhouette plate to deal into the spotlight
              </p>
            </div>
          </div>

          {/* Right 8 Columns: Interactive 3D Couture Lookbook Fan OR 7-Slat Fashion Shutter Spread */}
          <div className="lg:col-span-8 relative min-h-[460px] sm:min-h-[540px] lg:min-h-[580px] flex items-center justify-center">
            {viewMode === 'fan' ? (
              <div
                className="relative w-full h-[460px] sm:h-[540px] lg:h-[580px] flex items-center justify-center"
                style={{ perspective: '1500px' }}
              >
                {COUTURE_STORIES.map((story, idx) => {
                  const offset = getFanOffset(idx);
                  const absOffset = Math.abs(offset);
                  const isCenter = offset === 0;
                  const visible = absOffset <= 2;

                  // Sculptural overlapping couture magazine fan geometry + silky mouse-driven 3D tilt
                  const translateX = offset * 145 + tilt.x * (isCenter ? 10 : 22 * (absOffset + 0.5));
                  const translateY =
                    absOffset * absOffset * 18 +
                    tilt.y * (isCenter ? 8 : 14);
                  const rotateZ = offset * 7.5 + tilt.x * 2.2;
                  const rotateY = -offset * 14 + tilt.x * 6.5;
                  const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
                  const zIndex = 30 - absOffset * 8;
                  const opacity = !visible ? 0 : isCenter ? 1 : absOffset === 1 ? 0.78 : 0.42;

                  return (
                    <motion.button
                      key={story.id}
                      type="button"
                      onClick={() => selectStory(idx)}
                      aria-label={`View couture look ${story.index}: ${story.word} ${story.italicWord}`}
                      animate={{
                        x: translateX,
                        y: translateY,
                        rotateZ,
                        rotateY,
                        scale,
                        opacity,
                      }}
                      transition={{
                        duration: 0.82,
                        ease: LUXURY_EASE,
                      }}
                      style={{
                        zIndex,
                        transformStyle: 'preserve-3d',
                      }}
                      className={`group absolute w-[240px] sm:w-[290px] lg:w-[330px] aspect-[3/4.1] overflow-hidden bg-[#F4F2EE] shadow-[0_28px_70px_rgba(0,0,0,0.48)] focus-visible:outline-2 focus-visible:outline-[#F4F2EE] cursor-pointer text-left ${
                        isCenter
                          ? 'ring-1 ring-[#F4F2EE]/35'
                          : 'ring-1 ring-[#F4F2EE]/12 hover:ring-[#F4F2EE]/35'
                      }`}
                    >
                      <img
                        src={story.image}
                        alt={`${story.word} ${story.italicWord} — ${story.subtitle}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      {/* Measured bottom fashion plate caption scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#1A1918]/82 via-[#1A1918]/28 to-transparent"
                      />
                      <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-2 text-[#F4F2EE]">
                        <div>
                          <span className="block text-[9px] uppercase tracking-[0.22em] text-[#E4D8C9]/85 mb-0.5 tabular-nums">
                            LOOK {story.index}
                          </span>
                          <span className="font-serif text-xl sm:text-2xl font-light leading-none">
                            {story.word}{' '}
                            <span className="italic">{story.italicWord}</span>
                          </span>
                        </div>
                        {!isCenter && (
                          <span className="text-[9px] uppercase tracking-[0.18em] text-[#F4F2EE]/75 opacity-0 group-hover:opacity-100 transition-opacity">
                            VIEW
                          </span>
                        )}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            ) : (
              /* Full-Width 7-Column Staggered Vertical Couture Shutter Spread */
              <div
                onClick={() => selectStory(activeIndex + 1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    selectStory(activeIndex + 1);
                  }
                }}
                aria-label="Advance to next couture look"
                className="relative w-full h-[460px] sm:h-[540px] lg:h-[580px] overflow-hidden bg-[#F4F2EE] ring-1 ring-[#F4F2EE]/18 cursor-pointer"
              >
                {outgoingStory && (
                  <div className="absolute inset-0 z-0">
                    <img
                      src={outgoingStory.image}
                      alt={`${outgoingStory.word} ${outgoingStory.italicWord}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                )}

                <div
                  key={`fashion-shutter-${wipeTick}`}
                  className="absolute inset-0 z-10 grid grid-cols-7 pointer-events-none"
                >
                  {Array.from({ length: SLAT_COUNT }).map((_, slatIdx) => (
                    <motion.div
                      key={slatIdx}
                      initial={{ clipPath: 'inset(0 100% 0 0)' }}
                      animate={{ clipPath: 'inset(0 0% 0 0)' }}
                      transition={{
                        duration: 0.8,
                        delay: slatIdx * 0.036,
                        ease: [0.76, 0, 0.24, 1],
                      }}
                      className="relative h-full overflow-hidden"
                    >
                      <img
                        src={activeStory.image}
                        alt={`${activeStory.word} ${activeStory.italicWord}`}
                        referrerPolicy="no-referrer"
                        style={{
                          width: `${SLAT_COUNT * 100}%`,
                          maxWidth: 'none',
                          transform: `translateX(-${(slatIdx / SLAT_COUNT) * 100}%)`,
                        }}
                        className="h-full object-cover object-top"
                      />
                    </motion.div>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-36 z-20 bg-gradient-to-t from-[#1A1918]/78 via-[#1A1918]/24 to-transparent"
                />
                <div className="pointer-events-none absolute bottom-6 left-6 right-6 z-30 flex items-end justify-between text-[#F4F2EE]">
                  <div>
                    <span className="block text-[10px] uppercase tracking-[0.22em] text-[#E4D8C9] mb-1">
                      {activeStory.fabricOrigin}
                    </span>
                    <span className="font-serif text-3xl sm:text-4xl font-light">
                      {activeStory.word}{' '}
                      <span className="italic">{activeStory.italicWord}</span>
                    </span>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/80">
                    CLICK TO ADVANCE →
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Interactive Couture Silhouette Index Rail */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 border-t border-[#F4F2EE]/14 pt-6">
          {COUTURE_STORIES.map((story, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={story.id}
                type="button"
                onClick={() => selectStory(idx)}
                className="group text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#F4F2EE]"
              >
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] mb-2">
                  <span
                    className={`tabular-nums transition-colors ${
                      isActive
                        ? 'text-[#E4D8C9]'
                        : 'text-[#F4F2EE]/40 group-hover:text-[#F4F2EE]/75'
                    }`}
                  >
                    {story.index}
                  </span>
                  <span
                    className={`truncate pl-2 transition-colors ${
                      isActive
                        ? 'text-[#F4F2EE]'
                        : 'text-[#F4F2EE]/45 group-hover:text-[#F4F2EE]/80'
                    }`}
                  >
                    {story.italicWord}
                  </span>
                </div>
                <span className="block w-full h-[1px] bg-[#F4F2EE]/16 overflow-hidden">
                  <span
                    className={`block h-full bg-[#E4D8C9] transition-transform duration-500 origin-left ${
                      isActive
                        ? 'scale-x-100'
                        : 'scale-x-0 group-hover:scale-x-50'
                    }`}
                  />
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
