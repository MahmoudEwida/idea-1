import { AnimatePresence, motion } from 'motion/react';
import { Trash2, X } from 'lucide-react';
import { GarmentPiece, LUXURY_EASE } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

interface FittingDrawerProps {
  open: boolean;
  savedPieces: GarmentPiece[];
  onClose: () => void;
  onRemovePiece: (piece: GarmentPiece) => void;
  onProceedToBooking: () => void;
}

export function FittingDrawer({
  open,
  savedPieces,
  onClose,
  onRemovePiece,
  onProceedToBooking,
}: FittingDrawerProps) {
  const totalEstimate = savedPieces.reduce((sum, p) => sum + p.price, 0);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[65] flex justify-end bg-[#1A1918]/45 backdrop-blur-[2px]"
          onClick={onClose}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Private Fitting Selection"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#F4F2EE] text-[#1A1918] border-l border-[#1A1918]/12 flex flex-col justify-between shadow-2xl"
          >
            {/* Header */}
            <div className="px-7 py-6 border-b border-[#1A1918]/12 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A756D]">
                  Atelier Dossier
                </p>
                <h3 className="mt-1 font-serif text-2xl font-normal">
                  Fitting Selection{' '}
                  <span className="text-[#7A756D] tabular-nums">
                    ({savedPieces.length})
                  </span>
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close fitting selection"
                className="w-10 h-10 rounded-full border border-[#1A1918]/15 flex items-center justify-center hover:bg-[#1A1918] hover:text-[#F4F2EE] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Saved Garment Items */}
            <div className="flex-1 overflow-y-auto px-7 py-6">
              {savedPieces.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <p className="font-serif italic text-2xl text-[#1A1918]">
                    Your fitting list is quiet.
                  </p>
                  <p className="mt-2 text-sm text-[#7A756D] max-w-xs leading-relaxed">
                    Bookmark pieces from the Autumn / Winter lookbook to have
                    their toiles and cloth swatches prepared for your salon
                    appointment.
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-[#1A1918]/10">
                  {savedPieces.map((piece) => (
                    <li
                      key={piece.id}
                      className="py-4 first:pt-0 flex items-center gap-4"
                    >
                      <div className="w-18 h-20 shrink-0 bg-[#ECE9E3] overflow-hidden">
                        <EditorialImage
                          src={piece.image}
                          alt={piece.name}
                          fallbackTone={piece.fallbackTone}
                          fallbackLabel={piece.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.16em] font-medium text-[#1A1918] truncate">
                          {piece.name}
                        </p>
                        <p className="mt-0.5 text-xs text-[#7A756D] truncate">
                          {piece.material}
                        </p>
                        <p className="mt-1.5 text-xs font-medium text-[#1A1918] tabular-nums">
                          &euro;{piece.price.toLocaleString('en-US')}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemovePiece(piece)}
                        aria-label={`Remove ${piece.name}`}
                        className="w-9 h-9 rounded-full flex items-center justify-center text-[#7A756D] hover:text-[#1A1918] hover:bg-[#1A1918]/5 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Footer Action */}
            <div className="px-7 py-6 border-t border-[#1A1918]/12 bg-[#EFECE6]/80">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#7A756D]">
                  Estimated Bespoke Value
                </span>
                <span className="font-serif text-2xl text-[#1A1918] tabular-nums">
                  &euro;{totalEstimate.toLocaleString('en-US')}
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onProceedToBooking();
                }}
                className="w-full py-3.5 px-6 rounded-full bg-[#1A1918] text-[#F4F2EE] text-[10px] uppercase tracking-[0.18em] font-medium hover:bg-[#312F2C] transition-colors cursor-pointer"
              >
                Reserve Private Fitting
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
