import { useCallback, useEffect, useId, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface CollageEditorial {
  id: string;
  firstName: string;
  lastName: string;
  issue: string;
  season: string;
  photographer: string;
  stylist: string;
  editLabel: string;
  leftPhoto: string;
  centerPhoto: string;
  rightPhoto: string;
  fallbackTone: string;
}

const COLLAGE_EDITORIALS: CollageEditorial[] = [
  {
    id: 'claire-valois',
    firstName: 'CLAIRE',
    lastName: 'VALOIS',
    issue: '01 — 03',
    season: 'Autumn 2026',
    photographer: 'Elise Garnier',
    stylist: 'Maude Griffon',
    editLabel: 'Bridal Couture',
    leftPhoto:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85',
    centerPhoto:
      'https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=700&q=85',
    rightPhoto:
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#E8E1D7] to-[#D1C6B8]',
  },
  {
    id: 'alek-severine',
    firstName: 'ALEK',
    lastName: 'SÉVÉRINE',
    issue: '02 — 03',
    season: 'Winter 2026',
    photographer: 'Henri Delacroix',
    stylist: 'Solène Marchand',
    editLabel: 'Architectural Tailoring',
    leftPhoto:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=900&q=85',
    centerPhoto:
      'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=700&q=85',
    rightPhoto:
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#E2DAD0] to-[#C8BCB0]',
  },
  {
    id: 'cate-rousseau',
    firstName: 'CATE',
    lastName: 'ROUSSEAU',
    issue: '03 — 03',
    season: 'Resort 2027',
    photographer: 'Grace Underwood',
    stylist: 'Camille Laurent',
    editLabel: 'Private Living',
    leftPhoto:
      'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85',
    centerPhoto:
      'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=700&q=85',
    rightPhoto:
      'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',
    fallbackTone: 'from-[#ECE7DF] to-[#D6CEC2]',
  },
];

interface LiquidCollageEditorialProps {
  onSelectEdit: (editLabel: string) => void;
}

export function LiquidCollageEditorial({
  onSelectEdit,
}: LiquidCollageEditorialProps) {
  const rawFilterId = useId();
  const filterId = `liquid-wave-${rawFilterId.replace(/:/g, '')}`;

  const sectionRef = useRef<HTMLElement>(null);
  const leftFrameRef = useRef<HTMLDivElement>(null);
  const centerFrameRef = useRef<HTMLDivElement>(null);
  const rightFrameRef = useRef<HTMLDivElement>(null);
  const firstCharRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const lastCharRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const radialWipeRef = useRef<HTMLDivElement>(null);
  const assemblyOverlayRef = useRef<HTMLDivElement>(null);
  const assemblyCharRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const turbRef = useRef<SVGFETurbulenceElement>(null);
  const dispRef = useRef<SVGFEDisplacementMapElement>(null);

  const [activeIdx, setActiveIdx] = useState(0);
  const [isBusy, setIsBusy] = useState(false);

  const total = COLLAGE_EDITORIALS.length;
  const active = COLLAGE_EDITORIALS[activeIdx];

  // Animate real-time SVG liquid wave displacement amplitude & frequency
  const pulseLiquidWave = useCallback((peakScale = 44, duration = 0.9) => {
    const wave = { scale: 0, freq: 0.012 };
    const tl = gsap.timeline();
    tl.to(wave, {
      scale: peakScale,
      freq: 0.024,
      duration: duration * 0.35,
      ease: 'power2.in',
      onUpdate: () => {
        dispRef.current?.setAttribute('scale', wave.scale.toFixed(1));
        turbRef.current?.setAttribute(
          'baseFrequency',
          `${wave.freq.toFixed(4)} ${(wave.freq * 2.2).toFixed(4)}`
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
          `${wave.freq.toFixed(4)} ${(wave.freq * 2.2).toFixed(4)}`
        );
      },
    });
  }, []);

  // Differential 3-Frame Vertical Parallax + Liquid Wave Distortion slide transition
  const switchEditorial = useCallback(
    (nextIdx: number, dir: 1 | -1 = 1) => {
      if (isBusy || nextIdx === activeIdx) return;
      setIsBusy(true);

      const frames = [
        leftFrameRef.current,
        centerFrameRef.current,
        rightFrameRef.current,
      ].filter((el): el is HTMLDivElement => el !== null);

      const fChars = firstCharRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      const lChars = lastCharRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );

      pulseLiquidWave(48, 0.95);

      const tl = gsap.timeline();

      // Outgoing differential parallax: 3 frames whip vertically at distinct speeds with silk shear
      tl.to(
        frames[0],
        {
          yPercent: dir > 0 ? -115 : 115,
          skewX: dir > 0 ? -6 : 6,
          opacity: 0.15,
          duration: 0.46,
          ease: 'power3.in',
        },
        0
      );
      if (frames[1]) {
        tl.to(
          frames[1],
          {
            yPercent: dir > 0 ? -145 : 145,
            skewX: dir > 0 ? 5 : -5,
            opacity: 0.15,
            duration: 0.42,
            ease: 'power3.in',
          },
          0.04
        );
      }
      if (frames[2]) {
        tl.to(
          frames[2],
          {
            yPercent: dir > 0 ? -92 : 92,
            skewX: dir > 0 ? -5 : 5,
            opacity: 0.15,
            duration: 0.5,
            ease: 'power3.in',
          },
          0.02
        );
      }

      // Per-character staggered kinetic type exit along respective axes
      tl.to(
        fChars,
        {
          yPercent: dir > 0 ? -120 : 120,
          opacity: 0,
          stagger: 0.03,
          duration: 0.36,
          ease: 'power2.in',
        },
        0
      );
      tl.to(
        lChars,
        {
          xPercent: dir > 0 ? -90 : 90,
          opacity: 0,
          stagger: 0.025,
          duration: 0.36,
          ease: 'power2.in',
        },
        0.02
      );

      // Swap dataset mid-flight, then drop incoming frames from opposite edge settling flat & crisp
      tl.add(() => {
        setActiveIdx(nextIdx);
        requestAnimationFrame(() => {
          const newFChars = firstCharRefs.current.filter(
            (el): el is HTMLSpanElement => el !== null
          );
          const newLChars = lastCharRefs.current.filter(
            (el): el is HTMLSpanElement => el !== null
          );

          const inTl = gsap.timeline({
            onComplete: () => setIsBusy(false),
          });

          inTl.fromTo(
            frames[0],
            { yPercent: dir > 0 ? 115 : -115, skewX: dir > 0 ? 5 : -5, opacity: 0.2 },
            {
              yPercent: 0,
              skewX: 0,
              opacity: 1,
              duration: 0.9,
              ease: 'power3.out',
            },
            0
          );
          if (frames[1]) {
            inTl.fromTo(
              frames[1],
              { yPercent: dir > 0 ? 140 : -140, skewX: dir > 0 ? -4 : 4, opacity: 0.2 },
              {
                yPercent: 0,
                skewX: 0,
                opacity: 1,
                duration: 0.96,
                ease: 'power3.out',
              },
              0.05
            );
          }
          if (frames[2]) {
            inTl.fromTo(
              frames[2],
              { yPercent: dir > 0 ? 95 : -95, skewX: dir > 0 ? 4 : -4, opacity: 0.2 },
              {
                yPercent: 0,
                skewX: 0,
                opacity: 1,
                duration: 0.86,
                ease: 'power3.out',
              },
              0.02
            );
          }

          inTl.fromTo(
            newFChars,
            { yPercent: dir > 0 ? 120 : -120, opacity: 0 },
            {
              yPercent: 0,
              opacity: 1,
              stagger: 0.04,
              duration: 0.72,
              ease: 'power3.out',
            },
            0.12
          );
          inTl.fromTo(
            newLChars,
            { xPercent: dir > 0 ? 95 : -95, opacity: 0 },
            {
              xPercent: 0,
              opacity: 1,
              stagger: 0.035,
              duration: 0.72,
              ease: 'power3.out',
            },
            0.15
          );
        });
      });
    },
    [activeIdx, isBusy, pulseLiquidWave]
  );

  // Geometric Circular Radial Wipe + Kinetic Type-First Assembly sequence
  const runRadialAssembly = useCallback(() => {
    if (isBusy) return;
    setIsBusy(true);

    const wipe = radialWipeRef.current;
    const overlay = assemblyOverlayRef.current;
    const chars = assemblyCharRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const frames = [
      leftFrameRef.current,
      centerFrameRef.current,
      rightFrameRef.current,
    ].filter((el): el is HTMLDivElement => el !== null);
    const fChars = firstCharRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );
    const lChars = lastCharRefs.current.filter(
      (el): el is HTMLSpanElement => el !== null
    );

    const tl = gsap.timeline({
      onComplete: () => setIsBusy(false),
    });

    // 1. Geometric Radial Wipe clearing viewport to clean alabaster
    if (wipe) {
      tl.set(wipe, { opacity: 1, clipPath: 'circle(0% at 50% 50%)' })
        .to(wipe, {
          clipPath: 'circle(150% at 50% 50%)',
          duration: 0.5,
          ease: 'power3.inOut',
        });
    }

    // 2. Kinetic Type-First Entry across horizontal center with wide uneven tracking pulling inward
    if (overlay && chars.length > 0) {
      tl.set(overlay, { opacity: 1 })
        .fromTo(
          chars,
          {
            opacity: 0,
            x: (i) => (i - chars.length / 2) * 34,
            y: (i) => (i % 2 === 0 ? -12 : 12),
            rotate: 0,
          },
          {
            opacity: 1,
            x: (i) => (i - chars.length / 2) * 6,
            y: 0,
            duration: 0.55,
            stagger: 0.025,
            ease: 'power3.out',
          },
          '-=0.12'
        )
        // First-name chars peel upward & rotate -90deg toward left rail; last-name slides bottom-right
        .to(
          chars,
          {
            x: (i) =>
              i < active.firstName.length ? -window.innerWidth * 0.34 : window.innerWidth * 0.24,
            y: (i) =>
              i < active.firstName.length ? -120 + i * 24 : 180,
            rotate: (i) => (i < active.firstName.length ? -90 : 0),
            opacity: 0,
            duration: 0.55,
            stagger: 0.02,
            ease: 'power3.inOut',
          },
          '+=0.08'
        )
        .set(overlay, { opacity: 0 });
    }

    // 3. Drop 3 editorial photos down from top edge with liquid silk-wave distortion + lock dual-axis typography
    tl.add(() => pulseLiquidWave(42, 0.92), '-=0.15');

    if (wipe) {
      tl.to(wipe, { opacity: 0, duration: 0.32, ease: 'power2.out' }, '-=0.18');
    }

    tl.fromTo(
      frames,
      { yPercent: -120, skewX: -4, opacity: 0 },
      {
        yPercent: 0,
        skewX: 0,
        opacity: 1,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out',
      },
      '-=0.22'
    )
      .fromTo(
        fChars,
        { yPercent: -80, opacity: 0 },
        { yPercent: 0, opacity: 1, stagger: 0.035, duration: 0.6, ease: 'power3.out' },
        '-=0.75'
      )
      .fromTo(
        lChars,
        { xPercent: 80, opacity: 0 },
        { xPercent: 0, opacity: 1, stagger: 0.03, duration: 0.6, ease: 'power3.out' },
        '-=0.72'
      );
  }, [active.firstName.length, isBusy, pulseLiquidWave]);

  // Continuous subtle differential scroll parallax on the 3 collage frames
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!sectionRef.current) return;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 640px)', () => {
        if (leftFrameRef.current) {
          gsap.fromTo(
            leftFrameRef.current,
            { y: 26 },
            {
              y: -30,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }
        if (centerFrameRef.current) {
          gsap.fromTo(
            centerFrameRef.current,
            { y: 44 },
            {
              y: -48,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.8,
              },
            }
          );
        }
        if (rightFrameRef.current) {
          gsap.fromTo(
            rightFrameRef.current,
            { y: -18 },
            {
              y: 28,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.0,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const fullNameChars = `${active.firstName} ${active.lastName}`.split('');

  return (
    <section
      id="collections"
      ref={sectionRef}
      aria-label="Liquid Collage & Kinetic Typography"
      className="relative z-10 w-full min-h-screen bg-transparent text-[#1A1918] py-14 sm:py-20 px-5 sm:px-10 lg:px-14 border-b border-[#1A1918]/12 overflow-hidden"
    >
      {/* Real-time SVG Liquid Silk-Wave Displacement Filter */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          <filter id={filterId} x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.025"
              numOctaves="2"
              seed="4"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Geometric Circular Radial Wipe Overlay */}
      <div
        ref={radialWipeRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 bg-[#FAF9F6] opacity-0"
      />

      {/* Kinetic Type-First Assembly Overlay */}
      <div
        ref={assemblyOverlayRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-45 flex items-center justify-center opacity-0"
      >
        <div className="flex items-center font-sans font-semibold text-4xl sm:text-6xl lg:text-7xl tracking-[0.18em] text-[#1A1918]">
          {fullNameChars.map((ch, idx) => (
            <span
              key={`asm-${active.id}-${idx}`}
              ref={(el) => {
                assemblyCharRefs.current[idx] = el;
              }}
              className="inline-block will-change-transform"
            >
              {ch === ' ' ? '\u00A0\u00A0' : ch}
            </span>
          ))}
        </div>
      </div>

      {/* Top Editorial Controls Bar */}
      <div className="relative z-30 max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1A1918]/10">
        <div className="flex items-center gap-3 text-[10px] uppercase tracking-[0.2em] text-[#7A756D]">
          <span className="text-[#1A1918] font-medium tabular-nums">
            {active.issue}
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>Three Edits, One Pair of Hands</span>
          <span aria-hidden="true" className="hidden sm:inline">
            &middot;
          </span>
          <span className="hidden sm:inline text-[#1A1918]">
            {active.editLabel}
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={runRadialAssembly}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#1A1918]/18 text-[10px] uppercase tracking-[0.16em] text-[#1A1918] hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3" />
            <span>Radial Wipe</span>
          </button>

          <button
            type="button"
            onClick={() =>
              switchEditorial((activeIdx - 1 + total) % total, -1)
            }
            aria-label="Previous editorial muse"
            className="w-9 h-9 rounded-full border border-[#1A1918]/18 flex items-center justify-center hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => switchEditorial((activeIdx + 1) % total, 1)}
            aria-label="Next editorial muse"
            className="w-9 h-9 rounded-full border border-[#1A1918]/18 flex items-center justify-center hover:bg-[#1A1918] hover:text-[#FAF9F6] transition-colors cursor-pointer"
          >
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main 3-Frame Differential Parallax Collage + Dual-Axis Kinetic Type Stage */}
      <div className="relative max-w-7xl mx-auto mt-8 sm:mt-10 min-h-[68vh] sm:min-h-[76vh] flex items-center">
        {/* LEFT VERTICAL RAIL: Massive Bold Rotated -90deg First Name (Tucked selectively behind left photo!) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-2 sm:left-0 top-1/2 -translate-y-1/2 z-15 flex items-center justify-center select-none"
        >
          <div className="-rotate-90 origin-center flex items-center font-sans font-bold text-6xl sm:text-8xl lg:text-[7.2rem] leading-none tracking-[-0.03em] text-[#1A1918] whitespace-nowrap">
            {active.firstName.split('').map((char, idx) => (
              <span
                key={`fn-${active.id}-${idx}`}
                ref={(el) => {
                  firstCharRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </div>
        </div>

        {/* 3-IMAGE ASYMMETRIC EDITORIAL COLLAGE WITH LIVE LIQUID WAVE FILTER */}
        <div
          style={{ filter: `url(#${filterId})` }}
          className="relative w-full grid grid-cols-1 sm:grid-cols-12 gap-5 sm:gap-6 items-center pl-8 sm:pl-16 lg:pl-24 pr-0 sm:pr-4"
        >
          {/* Left Large Portrait (z-20 so vertical first name tucks subtly behind its left edge!) */}
          <div
            ref={leftFrameRef}
            onClick={() => switchEditorial((activeIdx + 1) % total, 1)}
            className="relative z-20 sm:col-span-5 aspect-[3/4] overflow-hidden bg-[#EAE6DF] cursor-pointer will-change-transform shadow-[0_22px_60px_rgba(26,25,24,0.08)]"
          >
            <EditorialImage
              src={active.leftPhoto}
              alt={`${active.firstName} ${active.lastName} — ${active.editLabel}`}
              fallbackTone={active.fallbackTone}
              className="w-full h-full object-cover object-top"
            />
          </div>

          {/* Center Overlapping Inset Portrait (z-30 hovering across left & right frames) */}
          <div
            ref={centerFrameRef}
            onClick={() => onSelectEdit(active.editLabel)}
            className="relative z-30 sm:col-span-3 sm:-mx-10 lg:-mx-14 sm:mt-16 aspect-[3/3.9] overflow-hidden bg-[#F4F2EE] p-2 sm:p-3 shadow-[0_28px_72px_rgba(26,25,24,0.16)] cursor-pointer will-change-transform"
          >
            <div className="w-full h-full overflow-hidden bg-[#EAE6DF]">
              <EditorialImage
                src={active.centerPhoto}
                alt={`${active.editLabel} silhouette`}
                fallbackTone={active.fallbackTone}
                className="w-full h-full object-cover object-top transition-transform duration-700 hover:scale-[1.04]"
              />
            </div>
          </div>

          {/* Right Large Portrait (z-10 so horizontal last name overlaps cleanly at bottom-right!) */}
          <div
            ref={rightFrameRef}
            onClick={() => switchEditorial((activeIdx + 1) % total, 1)}
            className="relative z-10 sm:col-span-4 aspect-[3/4.1] overflow-hidden bg-[#EAE6DF] cursor-pointer will-change-transform shadow-[0_22px_60px_rgba(26,25,24,0.08)]"
          >
            <EditorialImage
              src={active.rightPhoto}
              alt={`${active.firstName} ${active.lastName} close study`}
              fallbackTone={active.fallbackTone}
              className="w-full h-full object-cover object-top"
            />
          </div>
        </div>

        {/* BOTTOM-RIGHT HORIZONTAL BASELINE: Massive Bold Last Name overlapping photos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 sm:-bottom-2 right-0 sm:right-4 z-35 select-none overflow-hidden"
        >
          <div className="flex items-baseline font-sans font-bold text-6xl sm:text-8xl lg:text-[7.5rem] leading-[0.88] tracking-[-0.04em] text-[#1A1918]">
            {active.lastName.split('').map((char, idx) => (
              <span
                key={`ln-${active.id}-${idx}`}
                ref={(el) => {
                  lastCharRefs.current[idx] = el;
                }}
                className="inline-block will-change-transform"
              >
                {char}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Editorial Colophon & Commission Trigger */}
      <div className="relative z-30 max-w-7xl mx-auto mt-10 pt-5 border-t border-[#1A1918]/10 flex flex-wrap items-center justify-between gap-4 text-[10px] uppercase tracking-[0.18em] text-[#7A756D]">
        <div className="flex flex-wrap items-center gap-6">
          <span>{active.season}</span>
          <span>Photo: {active.photographer}</span>
          <span>Atelier: {active.stylist}</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectEdit(active.editLabel)}
          className="text-[#1A1918] border-b border-[#1A1918]/40 pb-0.5 hover:border-[#1A1918] transition-colors cursor-pointer"
        >
          Commission {active.editLabel}
        </button>
      </div>
    </section>
  );
}
