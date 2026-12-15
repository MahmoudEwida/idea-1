import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FABRIC_SWATCHES, LUXURY_EASE } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface FabricExplorerProps {
  onCommissionFabric: (fabricName: string) => void;
}

export function FabricExplorer({ onCommissionFabric }: FabricExplorerProps) {
  const [selectedId, setSelectedId] = useState(FABRIC_SWATCHES[0].id);

  const activeFabric =
    FABRIC_SWATCHES.find((f) => f.id === selectedId) ?? FABRIC_SWATCHES[0];

  return (
    <section
      id="fabrics"
      aria-label="Interactive Tactile Fabric Explorer"
      className="relative z-10 w-full bg-transparent py-24 sm:py-32 lg:py-40 px-6 sm:px-10 lg:px-16 border-b border-[#1A1918]/12"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-center">
        {/* Left Column: Headline, 3x2 Circular Macro Swatches & Poetic Caption */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D] mb-4">
              The Cloth Library
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.05] text-[#1A1918] font-normal">
              Choose the
              <br />
              <span className="italic font-light text-[#433E38]">
                cloth before
              </span>
              <br />
              the cut.
            </h2>
          </div>

          {/* 3x2 Circular Macro Fabric Swatch Grid */}
          <div className="mt-10">
            <div
              role="radiogroup"
              aria-label="Select atelier textile"
              className="grid grid-cols-3 gap-x-6 gap-y-6 max-w-xs sm:max-w-sm"
            >
              {FABRIC_SWATCHES.map((swatch) => {
                const isSelected = swatch.id === activeFabric.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => setSelectedId(swatch.id)}
                    className="group flex flex-col items-start gap-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A1918] rounded-sm"
                  >
                    <span className="relative w-12 h-12 flex items-center justify-center">
                      {isSelected && (
                        <motion.span
                          layoutId="swatch-active-ring"
                          transition={{ duration: 0.45, ease: LUXURY_EASE }}
                          className="absolute -inset-[5px] rounded-full border border-[#1A1918]"
                        />
                      )}
                      <span
                        className="block w-11 h-11 rounded-full overflow-hidden relative ring-1 ring-[#1A1918]/15 transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: `radial-gradient(circle at 32% 30%, ${swatch.swatchAccent}, ${swatch.swatchColor})`,
                        }}
                      >
                        <img
                          src={swatch.swatchImage}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-80 mix-blend-multiply"
                          onError={(e) => {
                            e.currentTarget.style.display = 'none';
                          }}
                        />
                      </span>
                    </span>
                    <span
                      className={`text-[9px] uppercase tracking-[0.14em] leading-tight transition-colors ${
                        isSelected
                          ? 'text-[#1A1918] font-medium'
                          : 'text-[#7A756D] group-hover:text-[#1A1918]'
                      }`}
                    >
                      {swatch.name.split(' ').slice(0, 2).join(' ')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Cross-Fading Poetic Description */}
          <div className="mt-10 pt-8 border-t border-[#1A1918]/12 min-h-[168px] flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFabric.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: LUXURY_EASE }}
              >
                <div className="flex flex-wrap items-center gap-2.5 text-[10px] uppercase tracking-[0.18em] text-[#7A756D]">
                  <span className="text-[#1A1918] font-medium">
                    {activeFabric.name}
                  </span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{activeFabric.origin}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="tabular-nums">{activeFabric.weight}</span>
                </div>

                <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#1A1918] leading-snug">
                  &ldquo;{activeFabric.description}&rdquo;
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onCommissionFabric(activeFabric.name)}
                className="text-[10px] uppercase tracking-[0.18em] text-[#1A1918] border-b border-[#1A1918]/35 pb-1 hover:border-[#1A1918] transition-colors cursor-pointer"
              >
                Reserve this cloth for your fitting
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Architectural Arch/Dome Macro Fabric Preview */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="relative w-full max-w-[540px] aspect-[4/4.65] rounded-t-[999px] overflow-hidden bg-[#E8E3DA] select-none shadow-[0_24px_70px_rgba(26,25,24,0.08)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFabric.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.7, ease: LUXURY_EASE }}
                className="w-full h-full"
              >
                <EditorialImage
                  src={activeFabric.image}
                  alt={`${activeFabric.name} macro textile drape`}
                  fallbackTone="from-[#D9CFC2] via-[#C3B6A5] to-[#A69784]"
                  fallbackLabel={activeFabric.label}
                  grade="rich"
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </AnimatePresence>

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#1A1918]/55 via-[#1A1918]/18 to-transparent"
            />

            <div className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 z-20 px-4 py-1.5 rounded-full bg-[#1A1918]/78 backdrop-blur-sm text-[#F4F2EE] text-[10px] uppercase tracking-[0.18em] whitespace-nowrap">
              {activeFabric.label}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
