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
      className="relative z-10 w-full bg-transparent pt-20 pb-12 sm:pt-28 sm:pb-24 lg:pt-36 lg:pb-36 px-5 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12"
    >
      {/* Mobile (<lg): Single-screen flow Headline -> Big Cloth Arch -> 6 Swatches Directly Beneath -> Concise Description.
          Desktop (lg+): Exact original 2-column 5/7 split via explicit grid placement. */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-y-5 lg:gap-y-0 lg:gap-x-16 items-center">
        {/* Block 1: Headline */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-1">
          <p className="text-[11px] sm:text-xs text-[#6A6762] mb-1.5 sm:mb-3">
            مكتبة أقمشة عذبة المختارة
          </p>
          <h2 className="font-serif text-2xl sm:text-5xl lg:text-[3.3rem] leading-[1.35] lg:leading-[1.42] text-[#0B1B3B] font-bold">
            اختاري القماش{' '}
            <br className="hidden lg:inline" />
            <span className="font-normal text-[#1E335C]">قبل القصّة.</span>
          </h2>
        </div>

        {/* Block 2: Architectural Arch/Dome Cloth Preview (Sits right above swatches on mobile; spans left 7 cols on desktop) */}
        <div className="lg:col-span-7 lg:col-start-6 lg:row-start-1 lg:row-span-3 flex justify-center">
          <div className="relative w-full max-w-[265px] h-[255px] sm:max-w-[380px] sm:h-[360px] lg:max-w-[520px] lg:h-auto lg:aspect-[4/4.65] rounded-t-[999px] overflow-hidden bg-[#ECE9E3] select-none shadow-[0_24px_70px_rgba(11,27,59,0.1)] border border-[#0B1B3B]/10">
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
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 lg:h-28 bg-gradient-to-t from-[#0B1B3B]/70 via-[#0B1B3B]/25 to-transparent"
            />

            <div className="pointer-events-none absolute bottom-3.5 lg:bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 lg:px-5 py-1.5 lg:py-2 rounded-full bg-[#0B1B3B]/88 backdrop-blur-sm text-[#F5F3EF] text-[11px] lg:text-xs font-medium whitespace-nowrap">
              {activeFabric.label}
            </div>
          </div>
        </div>

        {/* Block 3: 6 Circular Fabric Swatches (Directly under the big cloth image on mobile; 3x2 grid on desktop) */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-2 lg:mt-10">
          <div
            role="radiogroup"
            aria-label="اختيار خامة العباية"
            className="grid grid-cols-6 lg:grid-cols-3 gap-x-1.5 sm:gap-x-4 lg:gap-x-6 gap-y-3 lg:gap-y-6 max-w-md lg:max-w-sm mx-auto lg:mx-0"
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
                  className="group flex flex-col items-center lg:items-start gap-1.5 lg:gap-2.5 text-center lg:text-right cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0B1B3B] rounded-sm"
                >
                  <span className="relative w-10 h-10 lg:w-12 lg:h-12 flex items-center justify-center shrink-0">
                    {isSelected && (
                      <motion.span
                        layoutId="swatch-active-ring"
                        transition={{ duration: 0.45, ease: LUXURY_EASE }}
                        className="absolute -inset-[4px] lg:-inset-[5px] rounded-full border border-[#0B1B3B]"
                      />
                    )}
                    <span
                      className="block w-9 h-9 lg:w-11 lg:h-11 rounded-full overflow-hidden relative ring-1 ring-[#0B1B3B]/20 transition-transform duration-300 group-hover:scale-105"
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
                    className={`text-[10px] lg:text-xs leading-tight transition-colors line-clamp-2 ${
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

        {/* Block 4: Cross-Fading Poetic Description & Links */}
        <div className="lg:col-span-5 lg:col-start-1 lg:row-start-3 pt-4 lg:mt-10 lg:pt-8 border-t border-[#0B1B3B]/12 min-h-[125px] lg:min-h-[170px] flex flex-col justify-between">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFabric.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4, ease: LUXURY_EASE }}
            >
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-[#6A6762]">
                <span className="text-[#0B1B3B] font-semibold">
                  {activeFabric.name}
                </span>
                <span aria-hidden="true">&middot;</span>
                <span>{activeFabric.origin}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{activeFabric.weight}</span>
              </div>

              <p className="mt-2.5 lg:mt-4 font-serif text-base sm:text-xl lg:text-2xl text-[#111622] leading-relaxed">
                &laquo;{activeFabric.description}&raquo;
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="mt-4 lg:mt-6 flex items-center gap-5">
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
    </section>
  );
}
