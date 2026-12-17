import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ATHBAH_TESTIMONIALS, LUXURY_EASE } from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

export function TestimonialsCarousel() {
  const [index, setIndex] = useState(0);
  const total = ATHBAH_TESTIMONIALS.length;
  const active = ATHBAH_TESTIMONIALS[index];

  const prev = () => setIndex((i) => (i - 1 + total) % total);
  const next = () => setIndex((i) => (i + 1) % total);

  const progressPercent = ((index + 1) / total) * 100;

  return (
    <section
      aria-label="آراء عميلات عذبة"
      className="relative z-10 w-full bg-[#0B1B3B] text-[#F5F3EF] py-24 sm:py-32 lg:py-36 px-6 sm:px-10 lg:px-16 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        {/* Right Column (RTL Start): Framed Vertical Editorial Portrait */}
        <div className="lg:col-span-5">
          <p className="text-xs text-[#F5F3EF]/60 mb-5">
            آراء عميلات عذبة الحقيقية
          </p>

          <div className="relative aspect-[3/4] w-full max-w-md mx-auto lg:max-w-none overflow-hidden bg-[#132449] p-2.5 border border-[#F5F3EF]/14">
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
                    alt={`${active.client} — ${active.garment}`}
                    fallbackTone={active.fallbackTone}
                    fallbackLabel={active.client}
                    className="w-full h-full object-cover object-top"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Left Column (RTL End): Ghost-Blur Double-Exposure Quote Dissolve */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <span
              aria-hidden="true"
              className="block font-serif text-7xl sm:text-8xl leading-none text-[#F5F3EF]/25 select-none -mb-3"
            >
              &laquo;
            </span>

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
                  <blockquote className="font-serif text-2xl sm:text-4xl lg:text-[2.35rem] leading-[1.45] text-[#F5F3EF]">
                    {active.quote}
                  </blockquote>

                  <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
                    <span className="text-[#F5F3EF] font-semibold">
                      {active.client}
                    </span>
                    <span aria-hidden="true" className="text-[#F5F3EF]/35">
                      &middot;
                    </span>
                    <span className="text-[#F5F3EF]/65">{active.role}</span>
                    <span aria-hidden="true" className="text-[#F5F3EF]/35">
                      &middot;
                    </span>
                    <span className="text-[#F5F3EF]/60">{active.garment}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Circular Prev/Next Controls + Progress Bar */}
          <div className="mt-10 pt-8 border-t border-[#F5F3EF]/14 flex items-center justify-between gap-6">
            <div className="flex items-center gap-4 flex-1 max-w-xs">
              <button
                type="button"
                onClick={prev}
                aria-label="الرأي السابق"
                className="w-10 h-10 rounded-full border border-[#F5F3EF]/25 flex items-center justify-center text-[#F5F3EF] hover:bg-[#F5F3EF] hover:text-[#0B1B3B] transition-colors duration-200 shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex-1 h-[1.5px] bg-[#F5F3EF]/20 overflow-hidden">
                <motion.div
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.65, ease: LUXURY_EASE }}
                  className="h-full bg-[#F5F3EF]"
                />
              </div>

              <button
                type="button"
                onClick={next}
                aria-label="الرأي التالي"
                className="w-10 h-10 rounded-full border border-[#F5F3EF]/25 flex items-center justify-center text-[#F5F3EF] hover:bg-[#F5F3EF] hover:text-[#0B1B3B] transition-colors duration-200 shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
            </div>

            <span className="text-xs text-[#F5F3EF]/60 tabular-nums" dir="ltr">
              0{index + 1} / 0{total}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
