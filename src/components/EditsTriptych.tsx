import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { COLLECTION_EDITS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface EditsTriptychProps {
  scrollVelocityRef: React.MutableRefObject<number>;
  onSelectEdit: (editTitle: string) => void;
}

const MARQUEE_ITEMS = ['bridal', 'tailoring', 'private fittings'];

export function EditsTriptych({
  scrollVelocityRef,
  onSelectEdit,
}: EditsTriptychProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const marqueeTrackRef = useRef<HTMLDivElement>(null);

  // Split-line masked reveal + Differential 3-column parallax
  useEffect(() => {
    const ctx = gsap.context(() => {
      const lines = headlineLineRefs.current.filter(
        (el): el is HTMLSpanElement => el !== null
      );
      if (lines.length > 0 && sectionRef.current) {
        gsap.fromTo(
          lines,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.0,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 78%',
              once: true,
            },
          }
        );
      }

      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        COLLECTION_EDITS.forEach((edit, idx) => {
          const card = cardRefs.current[idx];
          if (!card || !sectionRef.current) return;
          gsap.fromTo(
            card,
            { y: -edit.parallaxY * 0.6 },
            {
              y: edit.parallaxY,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-velocity reactive kinetic serif marquee
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    let offsetPx = 0;
    let smoothedBoost = 0;
    let rafId = 0;

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      const track = marqueeTrackRef.current;
      if (!track) return;

      const halfWidth = track.scrollWidth / 2;
      if (halfWidth <= 0) return;

      const rawVel = Math.min(40, Math.abs(scrollVelocityRef.current));
      smoothedBoost += (rawVel * 0.18 - smoothedBoost) * 0.1;

      // Gentle idle glide (0.65px/frame) surging smoothly with Lenis scroll velocity
      offsetPx += 0.65 + smoothedBoost;
      if (offsetPx >= halfWidth) {
        offsetPx -= halfWidth;
      }

      track.style.transform = `translate3d(${-offsetPx.toFixed(2)}px, 0, 0)`;
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scrollVelocityRef]);

  return (
    <section
      id="collections"
      ref={sectionRef}
      aria-label="Atelier Collections"
      className="w-full bg-[#F4F2EE] pt-24 sm:pt-32 lg:pt-40 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Header Row with Split-Line Masked Reveal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-16 lg:pb-24">
          <div className="lg:col-span-7">
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D] mb-4">
              The Permanent Archive
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.9rem] leading-[1.06] text-[#1A1918] font-normal">
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    headlineLineRefs.current[0] = el;
                  }}
                  className="block will-change-transform"
                >
                  Three edits, one
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  ref={(el) => {
                    headlineLineRefs.current[1] = el;
                  }}
                  className="block italic font-light text-[#433E38] will-change-transform"
                >
                  pair of hands.
                </span>
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="text-sm leading-relaxed text-[#7A756D] max-w-sm lg:ml-auto">
              Whether cutting a ceremonial veil or an unstructured summer
              trouser, the same master cutter drafts, bastes, and signs every
              pattern.
            </p>
          </div>
        </div>

        {/* Staggered 3-Column Masonry Triptych with Differential Parallax */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-11 pb-24 lg:pb-32">
          {COLLECTION_EDITS.map((edit, idx) => (
            <article
              key={edit.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className={`group flex flex-col will-change-transform ${edit.offsetClass}`}
            >
              <button
                type="button"
                onClick={() => onSelectEdit(edit.title)}
                className="text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A1918]"
              >
                <div className="relative aspect-[3/4.1] w-full overflow-hidden bg-[#EAE6DF]">
                  <EditorialImage
                    src={edit.image}
                    alt={`${edit.title} — ${edit.subtitle}`}
                    fallbackTone={edit.fallbackTone}
                    fallbackLabel={edit.title}
                    className="w-full h-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                  />
                </div>

                <div className="mt-5 pt-4 border-t border-[#1A1918]/12">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A756D] tabular-nums">
                      {edit.index} &middot; {edit.leadTime}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#7A756D] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1A1918]" />
                  </div>

                  <h3 className="mt-2 font-serif text-3xl text-[#1A1918] font-normal">
                    {edit.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#7A756D] leading-relaxed">
                    {edit.description}
                  </p>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* Scroll-Velocity Kinetic Oversized Low-Contrast Serif Marquee */}
      <div
        aria-hidden="true"
        className="w-full border-t border-[#1A1918]/10 py-6 sm:py-8 overflow-hidden select-none"
      >
        <div
          ref={marqueeTrackRef}
          className="flex w-max items-center will-change-transform"
        >
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              {[0, 1, 2].map((repeat) => (
                <div
                  key={`${dup}-${repeat}`}
                  className="flex items-center shrink-0"
                >
                  {MARQUEE_ITEMS.map((item) => (
                    <span
                      key={`${dup}-${repeat}-${item}`}
                      className="inline-flex items-center font-serif italic font-light text-5xl sm:text-7xl lg:text-[5.5rem] text-[#1A1918]/[0.14] tracking-tight whitespace-nowrap"
                    >
                      <span className="mx-8 sm:mx-12 text-2xl sm:text-3xl not-italic opacity-70">
                        &bull;
                      </span>
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
