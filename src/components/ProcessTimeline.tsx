import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { LUXURY_EASE, PROCESS_STEPS } from '../data/atelierData';
import { motion } from 'motion/react';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface ProcessTimelineProps {
  onScrollToY: (y: number, immediate?: boolean) => void;
}

export function ProcessTimeline({ onScrollToY }: ProcessTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = PROCESS_STEPS.length;

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      if (!sectionRef.current) return;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=300%',
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(
            total - 1,
            Math.max(0, Math.floor(self.progress * total))
          );
          setActiveIndex((prev) => (prev === idx ? prev : idx));
        },
      });

      triggerRef.current = st;

      return () => {
        st.kill();
        triggerRef.current = null;
      };
    });

    return () => mm.revert();
  }, [total]);

  const handleSelectStep = (idx: number) => {
    setActiveIndex(idx);
    if (triggerRef.current && window.innerWidth >= 640) {
      const st = triggerRef.current;
      const targetScroll =
        st.start + ((idx + 0.08) / total) * (st.end - st.start);
      onScrollToY(targetScroll, false);
    }
  };

  const activeStep = PROCESS_STEPS[activeIndex];

  return (
    <section
      id="process"
      ref={sectionRef}
      aria-label="Scroll-Pinned Bespoke Process Timeline"
      className="relative z-10 w-full sm:h-screen bg-transparent flex items-center py-20 sm:py-0 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Column (50% visual weight): Locked Headline + Scroll-Synced 4-Step Accordion */}
        <div className="sm:col-span-6 flex flex-col justify-center lg:pr-8">
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D] mb-4">
            Bespoke Commissions
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06] text-[#1A1918] font-normal">
            From first
            <br />
            conversation
            <br />
            <span className="italic font-light text-[#433E38]">
              to final stitch.
            </span>
          </h2>

          <div className="mt-10 divide-y divide-[#1A1918]/12 border-t border-b border-[#1A1918]/12">
            {PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.id}
                  className={`py-4 sm:py-5 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-30 hover:opacity-65'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-expanded={isActive}
                    className="w-full text-left flex items-baseline justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A1918]"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[11px] uppercase tracking-[0.18em] text-[#1A1918] tabular-nums font-medium">
                        {step.number}.
                      </span>
                      <span className="font-serif text-2xl sm:text-[1.75rem] text-[#1A1918]">
                        {step.title}
                      </span>
                    </div>

                    <span
                      className={`text-[10px] uppercase tracking-[0.16em] text-[#7A756D] hidden sm:inline transition-opacity duration-400 ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      {step.duration}
                    </span>
                  </button>

                  {/* Smooth CSS grid-template-rows accordion collapse/expand */}
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-3 pl-9 pr-2 space-y-2">
                        <p className="text-sm font-medium text-[#1A1918]">
                          {step.summary}
                        </p>
                        <p className="text-sm text-[#7A756D] leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column (50% visual weight): Full-Height Synchronized Editorial Photograph */}
        <div className="sm:col-span-6">
          <div className="relative aspect-[4/4.7] sm:h-[80vh] sm:aspect-auto w-full overflow-hidden bg-[#EAE6DF]">
            {PROCESS_STEPS.map((step, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <motion.div
                  key={step.id}
                  initial={false}
                  animate={{
                    opacity: isCurrent ? 1 : 0,
                    scale: isCurrent ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  className="absolute inset-0 will-change-transform"
                  style={{ pointerEvents: isCurrent ? 'auto' : 'none' }}
                >
                  <EditorialImage
                    src={step.image}
                    alt={`${step.number}. ${step.title} — ${step.summary}`}
                    fallbackTone={step.fallbackTone}
                    fallbackLabel={`${step.number}. ${step.title}`}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              );
            })}

            <div className="absolute bottom-5 left-5 right-5 z-20 flex items-center justify-between gap-4 px-4 py-2.5 bg-[#F4F2EE]/88 backdrop-blur-md border border-[#1A1918]/10">
              <span className="text-[10px] uppercase tracking-[0.18em] text-[#1A1918] tabular-nums">
                {activeStep.number} / 0{total} &middot; {activeStep.title}
              </span>
              <span className="text-[10px] uppercase tracking-[0.16em] text-[#7A756D] hidden sm:inline">
                {activeStep.duration}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
