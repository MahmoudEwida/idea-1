import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Ruler, X } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_SIZE_CHART,
  LUXURY_EASE,
} from '../data/athbahData';

interface SizeGuideModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

export function SizeGuideModal({
  open,
  onClose,
  onNavigate,
}: SizeGuideModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[85] bg-[#0B1B3B]/50 backdrop-blur-[5px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="دليل مقاسات عبايات عذبة"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.28, ease: LUXURY_EASE }}
            className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 z-[95] sm:w-[calc(100%-2rem)] sm:max-w-3xl max-h-[88vh] bg-[#F5F3EF] border border-[#0B1B3B]/15 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-[#0B1B3B]/12 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Ruler className="w-4 h-4 text-[#0B1B3B]" />
                <div>
                  <h2 className="font-serif text-2xl font-bold text-[#0B1B3B]">
                    دليل مقاسات عبايات عذبة (٥٠ – ٦٠ إنش)
                  </h2>
                  <p className="text-[11px] text-[#6A6762]">
                    كل عباية تُفصَّل على طولكِ المختار بدقّة
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="إغلاق جدول المقاسات"
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B]/8 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm text-right border-collapse">
                  <thead>
                    <tr className="border-b border-[#0B1B3B]/20 text-[#0B1B3B] bg-[#ECE9E3]/60">
                      <th className="py-2.5 px-3 font-semibold">المقاس</th>
                      <th className="py-2.5 px-3 font-semibold">
                        الطول المناسب (سم)
                      </th>
                      <th className="py-2.5 px-3 font-semibold">الطول (إنش)</th>
                      <th className="py-2.5 px-3 font-semibold">العرض (إنش)</th>
                      <th className="py-2.5 px-3 font-semibold">الكم (إنش)</th>
                      <th className="py-2.5 px-3 font-semibold">الكتف (إنش)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0B1B3B]/10 tabular-nums text-[#3A3733]">
                    {ATHBAH_SIZE_CHART.map((row) => (
                      <tr key={row.size} className="hover:bg-[#0B1B3B]/5">
                        <td className="py-2.5 px-3 font-bold text-[#0B1B3B]">
                          {row.size}
                        </td>
                        <td className="py-2.5 px-3">{row.heightRange}</td>
                        <td className="py-2.5 px-3">{row.length}</td>
                        <td className="py-2.5 px-3">{row.width}</td>
                        <td className="py-2.5 px-3">{row.sleeve}</td>
                        <td className="py-2.5 px-3">{row.shoulder}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 bg-[#ECE9E3]/65 border border-[#0B1B3B]/10 text-xs text-[#4A4742] space-y-2 leading-relaxed">
                <p className="font-semibold text-[#0B1B3B]">
                  نصائح سريعة لاختيار مقاسكِ بدقّة:
                </p>
                <p>
                  • قيسي طول العباية من أعلى نقطة في الكتف وحتى الكعب بشريط قياس
                  مرن (أو استخدمي عباية مريحة لديكِ بالفعل).
                </p>
                <p>
                  • إذا كنتِ بين مقاسين أو ترتدين كعباً عالياً غالباً، اختاري
                  المقاس الأكبر بدرجة واحدة لانسدال مثالي.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onNavigate({
                      type: 'article',
                      slug: 'abaya-size-by-height-guide',
                    });
                  }}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B1B3B] underline underline-offset-4 hover:text-[#1E335C] cursor-pointer"
                >
                  اقرئي دليل مقاسات العباية الكامل
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 bg-[#0B1B3B] text-[#F5F3EF] text-xs font-medium hover:bg-[#1E335C] transition-colors cursor-pointer"
                >
                  فهمت، متابعة التسوق
                </button>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
