import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { AppRoute, ATHBAH_ASSETS } from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface CollageChapter {
  id: string;
  categorySlug: string;
  issue: string;
  kicker: string;
  verticalAccent: string;
  monumentalTitle: string;
  fabricNote: string;
  modelsLine: string;
  editLabel: string;
  description: string;
  primaryPhoto: string;
  primaryObjectPos?: string;
  centerPhoto: string;
  centerObjectPos?: string;
  secondaryPhoto: string;
  secondaryObjectPos?: string;
  fallbackTone: string;
}

const COLLAGE_CHAPTERS: CollageChapter[] = [
  {
    id: 'signature',
    categorySlug: 'abayas',
    issue: '01 — 03',
    kicker: 'مجموعة الصالون',
    verticalAccent: 'ATHBAH',
    monumentalTitle: 'عبايات عذبة',
    fabricNote: 'كريب ملكي · شيفون موكا · بليزر',
    modelsLine: 'نجلاء · جود · حور',
    editLabel: 'تصفحي جميع العبايات',
    description:
      'تفصيل سعودي متقن يجمع بين انسيابية الكريب الملكي وخفة الشيفون وتفاصيل البليزر الهادئة لكل مناسبة.',
    primaryPhoto: ATHBAH_ASSETS.lifestyleNajla01,
    primaryObjectPos: 'object-[50%_22%]',
    centerPhoto: ATHBAH_ASSETS.lifestyleJoud01,
    centerObjectPos: 'object-[50%_20%]',
    secondaryPhoto: ATHBAH_ASSETS.lifestyleHoor01,
    secondaryObjectPos: 'object-[50%_20%]',
    fallbackTone: 'from-[#EAE7E1] to-[#D4CEC4]',
  },
  {
    id: 'blazers',
    categorySlug: 'blazer-abayas',
    issue: '02 — 03',
    kicker: 'عبايات البليزر',
    verticalAccent: 'ATELIER',
    monumentalTitle: 'بليزر ملكي',
    fabricNote: 'كريب ملكي فاخر · ندى كوري',
    modelsLine: 'ديم · حور · رهف',
    editLabel: 'تصفحي عبايات البليزر',
    description:
      'قصة رسمية مرتّبة للدوام والاجتماعات بخطوط ياقة واضحة وحواف أنيقة من الكريب الملكي الفاخر.',
    primaryPhoto: ATHBAH_ASSETS.lifestyleDeem01,
    primaryObjectPos: 'object-[50%_22%]',
    centerPhoto: ATHBAH_ASSETS.lifestyleHoor02,
    centerObjectPos: 'object-[50%_20%]',
    secondaryPhoto: ATHBAH_ASSETS.lifestyleRahaf01,
    secondaryObjectPos: 'object-[50%_22%]',
    fallbackTone: 'from-[#E8E4DC] to-[#D2CCC0]',
  },
  {
    id: 'winter-velvet',
    categorySlug: 'winter-abayas',
    issue: '03 — 03',
    kicker: 'المخمل والدانتيل',
    verticalAccent: 'VELVET',
    monumentalTitle: 'مخمل شتوي',
    fabricNote: 'مخمل مكسّر ودانتيل شتوي',
    modelsLine: 'حنين · مروج · هناي',
    editLabel: 'تصفحي العبايات الشتوية',
    description:
      'دفء المخمل الفاحم ورقة الدانتيل المشغول يدوياً لليالي الشتاء والزيارات والمناسبات الراقية.',
    primaryPhoto: ATHBAH_ASSETS.lifestyleHaneen01,
    primaryObjectPos: 'object-[50%_20%]',
    centerPhoto: ATHBAH_ASSETS.lifestyleMurooj01,
    centerObjectPos: 'object-[50%_20%]',
    secondaryPhoto: ATHBAH_ASSETS.lifestyleHanay01,
    secondaryObjectPos: 'object-[50%_22%]',
    fallbackTone: 'from-[#E4E3DF] to-[#CCC9C2]',
  },
];

interface LiquidCollageEditorialProps {
  onNavigate: (route: AppRoute) => void;
}

export function LiquidCollageEditorial({
  onNavigate,
}: LiquidCollageEditorialProps) {
  const rawFilterId = useId();
  const filterId = `liquid-wave-${rawFilterId.replace(/:/g, '')}`;

  const sectionRef = useRef<HTMLElement>(null);
  const primaryFrameRef = useRef<HTMLDivElement>(null);
  const centerFrameRef = useRef<HTMLDivElement>(null);
  const secondaryFrameRef = useRef<HTMLDivElement>(null);
  const verticalTypeRef = useRef<HTMLDivElement>(null);
  const horizontalTypeRef = useRef<HTMLDivElement>(null);
  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isBusy, setIsBusy] = useState(false);

  const total = COLLAGE_CHAPTERS.length;
  const active = COLLAGE_CHAPTERS[activeIdx];

  const pulseLiquidWave = useCallback((peakScale = 34, duration = 0.85) => {
    const wave = { scale: 0, freq: 0.012 };
    const tl = gsap.timeline();
    tl.to(wave, {
      scale: peakScale,
      freq: 0.022,
      duration: duration * 0.35,
      ease: 'power2.in',
      onUpdate: () => {
        dispRef.current?.setAttribute('scale', wave.scale.toFixed(1));
        turbRef.current?.setAttribute(
          'baseFrequency',
          `${wave.freq.toFixed(4)} ${(wave.freq * 2.1).toFixed(4)}`
        );
      },
    }).to(wave, {
      scale: 0,
      freq: 0.01,
      duration: duration * 0.65,
      ease: 'power3.out',
      onUpdate: () => {
        dispRef.current?.setAttribute('scale', wave.scale.toFixed(1));
        turbRef.current?.setAttribute(
          'baseFrequency',
          `${wave.freq.toFixed(4)} ${(wave.freq * 2.1).toFixed(4)}`
        );
      },
    });
  }, []);

  const switchChapter = useCallback(
    (nextIdx: number, dir: 1 | -1 = 1) => {
      if (isBusy || nextIdx === activeIdx) return;
      setIsBusy(true);

      const frames = [
        primaryFrameRef.current,
        centerFrameRef.current,
        secondaryFrameRef.current,
      ].filter((el): el is HTMLDivElement => el !== null);

      pulseLiquidWave(38, 0.86);

      const tl = gsap.timeline();
      frames.forEach((frame, idx) => {
        tl.to(
          frame,
          {
            yPercent: dir > 0 ? -(10 + idx * 3) : 10 + idx * 3,
            opacity: 0.14,
            duration: 0.34,
            ease: 'power3.in',
          },
          idx * 0.04
        );
      });

      tl.call(() => {
        setActiveIdx(nextIdx);
        gsap.set(frames, {
          yPercent: dir > 0 ? 14 : -14,
          opacity: 0,
        });
        gsap.to(frames, {
          yPercent: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.06,
          ease: 'power3.out',
          onComplete: () => setIsBusy(false),
        });
      });
    },
    [activeIdx, isBusy, pulseLiquidWave]
  );

  // Subtle differential vertical scroll parallax — restrained so frames stay balanced inside one viewport
  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        if (!sectionRef.current) return;
        const baseTrigger = {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
        };

        if (primaryFrameRef.current) {
          gsap.fromTo(
            primaryFrameRef.current,
            { y: 16 },
            { y: -16, ease: 'none', scrollTrigger: { ...baseTrigger, scrub: 0.9 } }
          );
        }
        if (centerFrameRef.current) {
          gsap.fromTo(
            centerFrameRef.current,
            { y: 32 },
            { y: -28, ease: 'none', scrollTrigger: { ...baseTrigger, scrub: 1.05 } }
          );
        }
        if (secondaryFrameRef.current) {
          gsap.fromTo(
            secondaryFrameRef.current,
            { y: 12 },
            { y: -12, ease: 'none', scrollTrigger: { ...baseTrigger, scrub: 0.85 } }
          );
        }
        if (verticalTypeRef.current) {
          gsap.fromTo(
            verticalTypeRef.current,
            { y: -12 },
            { y: 14, ease: 'none', scrollTrigger: { ...baseTrigger, scrub: 0.9 } }
          );
        }
        if (horizontalTypeRef.current) {
          gsap.fromTo(
            horizontalTypeRef.current,
            { x: 14 },
            { x: -14, ease: 'none', scrollTrigger: { ...baseTrigger, scrub: 0.95 } }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="collections"
      ref={sectionRef}
      aria-label="مجموعات عذبة المختارة"
      className="relative z-10 w-full bg-transparent pt-20 sm:pt-24 pb-16 sm:pb-24 px-6 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12 overflow-hidden"
    >
      {/* Hidden SVG Liquid Displacement Filter */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter id={filterId}>
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.025"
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

      <div className="max-w-[1140px] mx-auto">
        {/* Whisper-Thin Single-Line Editorial Top Strip */}
        <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#0B1B3B]/10">
          <div className="flex items-center gap-2.5 sm:gap-3 text-[11px] text-[#6A6762] tracking-wide min-w-0">
            <span className="tabular-nums text-[#0B1B3B] font-medium shrink-0" dir="ltr">
              {active.issue}
            </span>
            <span className="opacity-40">&middot;</span>
            <span className="hidden sm:inline">ثلاث مجموعات، تفصيل واحد متقن</span>
            <span className="hidden sm:inline opacity-40">&middot;</span>
            <span className="text-[#0B1B3B] font-medium truncate">{active.kicker}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => switchChapter((activeIdx + 1) % total, 1)}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#0B1B3B]/15 text-[11px] text-[#0B1B3B] hover:border-[#0B1B3B]/45 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>تموّج حريري</span>
            </button>
            <button
              type="button"
              onClick={() =>
                switchChapter((activeIdx - 1 + total) % total, -1)
              }
              aria-label="المجموعة السابقة"
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-[#0B1B3B]/18 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => switchChapter((activeIdx + 1) % total, 1)}
              aria-label="المجموعة التالية"
              className="w-10 h-10 sm:w-8 sm:h-8 rounded-full border border-[#0B1B3B]/18 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 sm:w-3.5 sm:h-3.5" />
            </button>
          </div>
        </div>

        {/* Mobile-only Chapter Display Title (Desktop renders monumental straddling titles inside the spread) */}
        <div className="md:hidden mt-5 flex items-baseline justify-between gap-3">
          <h2 className="font-serif text-3xl font-bold text-[#0B1B3B] leading-[1.3]">
            {active.monumentalTitle}
          </h2>
          <span className="text-[11px] uppercase tracking-[0.22em] text-[#0B1B3B]/55 font-medium shrink-0" dir="ltr">
            {active.verticalAccent}
          </span>
        </div>

        {/* Overlapping 3-Frame Editorial Museum Spread (Compact 1+2 Bento Grid on Mobile, Identical Museum Spread on Desktop) */}
        <div
          className="relative mt-5 sm:mt-8 md:mt-10 md:h-[520px] lg:h-[585px] grid grid-cols-2 md:block gap-3 md:gap-6"
          style={{ filter: `url(#${filterId})` }}
        >
          {/* Frame 1 (Right Tall Primary Editorial Plate — Full Height on Desktop, Bottom-Right Tile on Mobile) */}
          <div
            ref={primaryFrameRef}
            onClick={() =>
              onNavigate({ type: 'category', slug: active.categorySlug })
            }
            className="order-2 md:order-none relative md:absolute md:top-0 md:right-[6.5%] md:w-[36.5%] aspect-[3/3.9] md:aspect-auto md:h-[94%] z-10 overflow-hidden bg-[#EAE6DE] cursor-pointer group will-change-transform"
          >
            <EditorialImage
              src={active.primaryPhoto}
              alt={active.kicker}
              fallbackTone={active.fallbackTone}
              fallbackLabel={active.kicker}
              className={`w-full h-full object-cover ${active.primaryObjectPos ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
          </div>

          {/* Axis 1: Vertical Display Word Straddling Frame 1's Right Edge (Half Inside, Half Outside) */}
          <div
            aria-hidden="true"
            className="hidden md:flex absolute top-[17%] right-[6.5%] translate-x-1/2 z-30 pointer-events-none select-none"
          >
            <div ref={verticalTypeRef} className="will-change-transform">
              <span
                className="block text-[4.2rem] lg:text-[5.25rem] font-medium tracking-[-0.02em] text-[#0B1B3B] leading-none uppercase"
                style={{
                  writingMode: 'vertical-rl',
                  transform: 'rotate(180deg)',
                  fontFamily: 'var(--font-serif)',
                }}
              >
                {active.verticalAccent}
              </span>
            </div>
          </div>

          {/* Frame 2 (Center Pure-White Gallery-Matted Plate — Hero Top Card on Mobile, Overlapping Center on Desktop) */}
          <div
            ref={centerFrameRef}
            onClick={() =>
              onNavigate({ type: 'category', slug: active.categorySlug })
            }
            className="order-1 col-span-2 md:order-none md:col-span-1 relative md:absolute md:top-[14%] md:left-1/2 md:-translate-x-1/2 md:w-[31.5%] aspect-[4/4.2] md:aspect-auto md:h-[78%] z-20 bg-white p-2.5 sm:p-4 lg:p-5 shadow-[0_24px_60px_rgba(11,27,59,0.11)] cursor-pointer group will-change-transform"
          >
            <div className="relative w-full h-full bg-[#ECE8E0] overflow-hidden">
              <EditorialImage
                src={active.centerPhoto}
                alt={active.monumentalTitle}
                fallbackTone={active.fallbackTone}
                fallbackLabel={active.monumentalTitle}
                className={`w-full h-full object-cover ${active.centerObjectPos ?? 'object-[50%_20%]'} transition-transform duration-700 group-hover:scale-[1.035]`}
              />
            </div>
          </div>

          {/* Frame 3 (Left Offset Warm Editorial Plate — Bottom-Left Tile on Mobile, Left Plate on Desktop) */}
          <div
            ref={secondaryFrameRef}
            onClick={() =>
              onNavigate({ type: 'category', slug: active.categorySlug })
            }
            className="order-3 md:order-none relative md:absolute md:top-[9%] md:left-[6%] md:w-[31%] aspect-[3/3.9] md:aspect-auto md:h-[77%] z-10 overflow-hidden bg-[#EAE6DE] cursor-pointer group will-change-transform"
          >
            <EditorialImage
              src={active.secondaryPhoto}
              alt={active.fabricNote}
              fallbackTone={active.fallbackTone}
              fallbackLabel={active.fabricNote}
              className={`w-full h-full object-cover ${active.secondaryObjectPos ?? 'object-center'} transition-transform duration-700 group-hover:scale-[1.03]`}
            />
          </div>

          {/* Axis 2: Monumental Horizontal Arabic Display Title Straddling Bottom Edge of Frame 3 & Bridging Center Mat */}
          <div
            ref={horizontalTypeRef}
            aria-hidden="true"
            className="hidden md:block absolute bottom-[5.5%] left-[5.5%] z-30 pointer-events-none select-none will-change-transform"
          >
            <span className="font-serif text-[3.8rem] lg:text-[4.85rem] font-semibold tracking-tight text-[#0B1B3B] leading-[0.95]">
              {active.monumentalTitle}
            </span>
          </div>
        </div>

        {/* Minimalist Bottom Editorial Caption & Action */}
        <div className="mt-8 sm:mt-10 pt-5 border-t border-[#0B1B3B]/10 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-lg">
            <p className="text-[11px] text-[#6A6762]">
              {active.fabricNote} &middot; {active.modelsLine}
            </p>
            <p className="mt-1.5 text-sm sm:text-base text-[#111622] leading-relaxed font-normal">
              {active.description}
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate({ type: 'category', slug: active.categorySlug })
            }
            className="self-start sm:self-auto text-xs font-medium text-[#0B1B3B] border-b border-[#0B1B3B] pb-1 hover:opacity-65 transition-opacity cursor-pointer whitespace-nowrap"
          >
            {active.editLabel} ←
          </button>
        </div>
      </div>
    </section>
  );
}
