import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AppRoute,
  ATHBAH_FABRICS,
  LUXURY_EASE,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface FabricExplorerProps {
  onNavigate: (route: AppRoute) => void;
}

export function FabricExplorer({ onNavigate }: FabricExplorerProps) {
  const [selectedId, setSelectedId] = useState(ATHBAH_FABRICS[0].id);

  const activeFabric =
    ATHBAH_FABRICS.find((f) => f.id === selectedId) ?? ATHBAH_FABRICS[0];

  return (
    <section
      id="fabrics"
      aria-label="مكتبة أقمشة عذبة"
      className="relative z-10 w-full bg-transparent pt-20 pb-16 sm:pt-32 sm:pb-32 lg:pt-36 lg:pb-36 px-5 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-center">
        {/* Right Column (RTL Start): Headline, 3x2 Circular Fabric Swatches & Description */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#6A6762] mb-2.5 sm:mb-3">
              مكتبة أقمشة عذبة المختارة
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-[3.3rem] leading-[1.42] text-[#0B1B3B] font-bold">
              اختاري القماش
              <br />
              <span className="font-normal text-[#1E335C]">قبل القصّة.</span>
            </h2>
          </div>

          {/* 3x2 Circular Swatch Grid */}
          <div className="mt-8 sm:mt-10">
            <div
              role="radiogroup"
              aria-label="اختيار خامة العباية"
              className="grid grid-cols-3 gap-x-4 sm:gap-x-6 gap-y-5 sm:gap-y-6 max-w-sm"
            >
              {ATHBAH_FABRICS.map((swatch) => {
                const isSelected = swatch.id === activeFabric.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(swatch.id)}
                    className="group flex flex-col items-start gap-2.5 text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B1B3B] rounded-sm"
                  >
                    <span className="relative w-12 h-12 flex items-center justify-center">
                      {isSelected && (
                        <motion.span
                          layoutId="swatch-active-ring"
                          transition={{ duration: 0.45, ease: LUXURY_EASE }}
                          className="absolute -inset-[5px] rounded-full border border-[#0B1B3B]"
                        />
                      )}
                      <span
                        className="block w-11 h-11 rounded-full overflow-hidden relative ring-1 ring-[#0B1B3B]/20 transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: `radial-gradient(circle at 32% 30%, ${swatch.swatchAccent}, ${swatch.swatchColor})`,
                        }}
                      >
                        <img
                          src={swatch.swatchImage}
                          alt=""
                          aria-hidden="true"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center opacity-95"
                        />
                      </span>
                    </span>
                    <span
                      className={`text-xs leading-tight transition-colors ${
                        isSelected
                          ? 'text-[#0B1B3B] font-semibold'
                          : 'text-[#6A6762] group-hover:text-[#0B1B3B]'
                      }`}
                    >
                      {swatch.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cross-Fading Poetic Description */}
          <div className="mt-10 pt-8 border-t border-[#0B1B3B]/12 min-h-[170px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFabric.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#6A6762]">
                  <span className="text-[#0B1B3B] font-semibold">
                    {activeFabric.name}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{activeFabric.origin}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{activeFabric.weight}</span>
                </div>

                <p className="mt-4 font-serif text-xl sm:text-2xl text-[#111622] leading-relaxed">
                  &laquo;{activeFabric.description}&raquo;
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center gap-5">
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'category',
                    slug: activeFabric.targetCategorySlug,
                  })
                }
                className="text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B] pb-1 hover:opacity-75 transition-opacity cursor-pointer"
              >
                تصفحي عبايات {activeFabric.name}
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'article',
                    slug: 'best-black-abaya-fabric',
                  })
                }
                className="text-xs text-[#6A6762] hover:text-[#0B1B3B] transition-colors cursor-pointer"
              >
                دليل مقارنة الأقمشة
              </button>
            </div>
          </div>
        </div>

        {/* Left Column (RTL End): Architectural Arch/Dome Preview */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[340px] sm:max-w-[520px] aspect-[4/4.65] rounded-t-[999px] overflow-hidden bg-[#ECE9E3] select-none shadow-[0_24px_70px_rgba(11,27,59,0.1)] border border-[#0B1B3B]/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFabric.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.65, ease: LUXURY_EASE }}
                className="w-full h-full"
              >
                <EditorialImage
                  src={activeFabric.image}
                  alt={`خامة ${activeFabric.name} من عذبة`}
                  fallbackTone="from-[#D9D5CE] via-[#C3BEB5] to-[#A6A096]"
                  fallbackLabel={activeFabric.label}
                  grade="rich"
                  className="w-full h-full object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1B3B]/70 via-[#0B1B3B]/25 to-transparent"
            />

            <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-5 py-2 rounded-full bg-[#0B1B3B]/88 backdrop-blur-sm text-[#F5F3EF] text-xs font-medium whitespace-nowrap">
              {activeFabric.label}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
