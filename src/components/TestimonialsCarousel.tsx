import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { LUXURY_EASE, TESTIMONIALS } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const total = TESTIMONIALS.length;
  const active = TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const progressPercent = ((index + 1) / total) * 100;

  return (
    <section
      aria-label="Client Stories"
      className="relative z-10 w-full bg-[#1E1D1B] text-[#F4F2EE] py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Left Column: Framed Vertical Client Portrait with Scale Cross-Fade */}
        <div className="lg:col-span-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#F4F2EE]/55 mb-5">
            Client Stories
          </p>

          <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none overflow-hidden bg-[#292724] p-2.5 border border-[#F4F2EE]/12">
            <div className="relative w-full h-full overflow-hidden">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.85, ease: LUXURY_EASE }}
                  className="absolute inset-0 will-change-transform"
                >
                  <EditorialImage
                    src={active.portrait}
                    alt={`${active.client} wearing ${active.garment}`}
                    fallbackTone={active.fallbackTone}
                    fallbackLabel={active.client}
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Column: Overlapping Ghost-Blur Double-Exposure Quote Transition */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span
              aria-hidden="true"
              className="block font-serif text-7xl sm:text-8xl leading-none text-[#F4F2EE]/25 select-none -mb-3"
            >
              &ldquo;
            </span>

            {/* Dual-mounted overlapping slot creating the exact double-exposure ghost-blur dissolve */}
            <div className="relative min-h-[240px] sm:min-h-[260px]">
              <AnimatePresence initial={false}>
                <motion.div
                  key={active.id}
                  initial={{
                    opacity: 0,
                    y: 14,
                    filter: 'blur(10px)',
                  }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    filter: 'blur(0px)',
                  }}
                  exit={{
                    opacity: 0,
                    y: -12,
                    filter: 'blur(10px)',
                  }}
                  transition={{
                    duration: 0.85,
                    ease: LUXURY_EASE,
                  }}
                  className="absolute inset-0 flex flex-col justify-center will-change-transform"
                >
                  <blockquote className="font-serif font-light text-2xl sm:text-4xl lg:text-[2.6rem] leading-[1.24] tracking-[0.01em] text-[#F4F2EE]">
                    {active.quote}
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] uppercase tracking-[0.18em]">
                    <span className="text-[#F4F2EE] font-medium">
                      {active.client}
                    </span>
                    <span aria-hidden="true" className="text-[#F4F2EE]/35">
                      &middot;
                    </span>
                    <span className="text-[#F4F2EE]/60">{active.role}</span>
                    <span aria-hidden="true" className="text-[#F4F2EE]/35">
                      &middot;
                    </span>
                    <span className="text-[#F4F2EE]/55">{active.garment}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Minimalist Circular Prev/Next Flanking Animated Progress Bar */}
          <div className="mt-10 pt-8 border-t border-[#F4F2EE]/12 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1 max-w-xs">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous client story"
                className="w-10 h-10 rounded-full border border-[#F4F2EE]/22 flex items-center justify-center text-[#F4F2EE] hover:bg-[#F4F2EE] hover:text-[#1E1D1B] transition-colors duration-200 shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              <div className="flex-1 h-[1.5px] bg-[#F4F2EE]/18 overflow-hidden">
                <motion.div
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  className="h-full bg-[#F4F2EE]"
                />
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="Next client story"
                className="w-10 h-10 rounded-full border border-[#F4F2EE]/22 flex items-center justify-center text-[#F4F2EE] hover:bg-[#F4F2EE] hover:text-[#1E1D1B] transition-colors duration-200 shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <span className="text-[10px] uppercase tracking-[0.2em] text-[#F4F2EE]/55 tabular-nums">
              0{index + 1} / 0{total}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
