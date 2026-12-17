import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'motion/react';
import { ATHBAH_PROCESS_STEPS, LUXURY_EASE } from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface ProcessTimelineProps {
  onScrollToY: (y: number, immediate?: boolean) => void;
}

export function ProcessTimeline({ onScrollToY }: ProcessTimelineProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const total = ATHBAH_PROCESS_STEPS.length;

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(min-width: 640px)', () => {
      if (!sectionRef.current) return;

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: '+=280%',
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

  const activeStep = ATHBAH_PROCESS_STEPS[activeIndex];

  return (
    <div className="relative w-full">
      <section
        id="process"
        ref={sectionRef}
        aria-label="رحلة تفصيل عبايتكِ في عذبة"
        className="relative z-10 w-full sm:h-screen bg-transparent flex items-center pt-24 pb-16 sm:pt-24 sm:pb-10 px-5 sm:px-10 lg:px-16 overflow-hidden"
      >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 sm:grid-cols-12 gap-7 sm:gap-8 lg:gap-14 items-center">
        {/* Right Column (RTL Start): Headline + 4-Step Accordion */}
        <div className="sm:col-span-6 flex flex-col justify-center lg:pl-8">
          <p className="text-xs text-[#6A6762] mb-2">
            التفصيل حسب الطلب · من التأكيد حتى الاستلام
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.38] text-[#0B1B3B] font-bold">
            من اختيار طولكِ
            <br />
            <span className="font-normal text-[#1E335C]">
              حتى باب بيتكِ.
            </span>
          </h2>

          <div className="mt-5 sm:mt-6 divide-y divide-[#0B1B3B]/12 border-t border-b border-[#0B1B3B]/12">
            {ATHBAH_PROCESS_STEPS.map((step, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={step.id}
                  className={`py-2.5 sm:py-3.5 transition-opacity duration-500 ${
                    isActive ? 'opacity-100' : 'opacity-40 hover:opacity-70'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleSelectStep(idx)}
                    aria-expanded={isActive}
                    className="w-full min-h-[44px] sm:min-h-0 text-right flex items-center sm:items-baseline justify-between gap-3 sm:gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B1B3B]"
                  >
                    <div className="flex items-baseline gap-2.5 sm:gap-3">
                      <span className="text-xs text-[#0B1B3B] font-semibold">
                        {step.number}.
                      </span>
                      <span className="font-serif text-lg sm:text-[1.4rem] leading-[1.4] font-bold text-[#0B1B3B]">
                        {step.title}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] text-[#6A6762] shrink-0 transition-opacity duration-400 ${
                        isActive ? 'opacity-100 inline' : 'opacity-0 hidden sm:inline'
                      }`}
                    >
                      {step.duration}
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isActive
                        ? 'grid-rows-[1fr] opacity-100'
                        : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="pt-2 pr-6 sm:pr-7 pl-1 sm:pl-2 space-y-1">
                        <p className="text-xs sm:text-sm font-semibold text-[#111622]">
                          {step.summary}
                        </p>
                        <p className="text-xs sm:text-sm text-[#5C5954] leading-relaxed">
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

        {/* Left Column (RTL End): Synchronized Full-Height Editorial Photo */}
        <div className="sm:col-span-6">
          <div className="relative aspect-[4/3.6] sm:h-[70vh] sm:max-h-[620px] sm:aspect-auto w-full overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
            {ATHBAH_PROCESS_STEPS.map((step, idx) => {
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
                    alt={`${step.number}. ${step.title}`}
                    fallbackTone={step.fallbackTone}
                    fallbackLabel={step.title}
                    className="w-full h-full object-cover object-center"
                  />
                </motion.div>
              );
            })}

            <div className="absolute bottom-3.5 inset-x-3.5 sm:bottom-5 sm:inset-x-5 z-20 flex items-center justify-between gap-3 sm:gap-4 px-3.5 sm:px-4 py-2 sm:py-2.5 bg-[#F5F3EF]/90 backdrop-blur-md border border-[#0B1B3B]/12">
              <span className="text-xs font-semibold text-[#0B1B3B] truncate">
                {activeStep.number} / ٠{total} &middot; {activeStep.title}
              </span>
              <span className="text-[11px] text-[#6A6762] hidden sm:inline shrink-0">
                {activeStep.duration}
              </span>
            </div>
          </div>
        </div>
      </div>
      </section>
    </div>
  );
}
