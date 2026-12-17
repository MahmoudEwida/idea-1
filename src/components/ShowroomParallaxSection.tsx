import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AppRoute, ATHBAH_ASSETS } from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

interface ShowroomParallaxSectionProps {
  onNavigate: (route: AppRoute) => void;
}

export function ShowroomParallaxSection({
  onNavigate,
}: ShowroomParallaxSectionProps) {
  const collageRef = useRef<HTMLElement>(null);
  const floatCardRef = useRef<HTMLDivElement>(null);
  const secondaryPhotoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 768px)', () => {
        if (floatCardRef.current && collageRef.current) {
          gsap.fromTo(
            floatCardRef.current,
            { y: 55 },
            {
              y: -70,
              ease: 'none',
              scrollTrigger: {
                trigger: collageRef.current,
                start: 'top 35%',
                end: 'bottom top',
                scrub: 0.9,
              },
            }
          );
        }

        if (secondaryPhotoRef.current && collageRef.current) {
          gsap.fromTo(
            secondaryPhotoRef.current,
            { y: 90 },
            {
              y: -35,
              ease: 'none',
              scrollTrigger: {
                trigger: collageRef.current,
                start: 'top 25%',
                end: 'bottom top',
                scrub: 1.1,
              },
            }
          );
        }
      });
    }, collageRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="atelier"
      ref={collageRef}
      aria-label="قصة عذبة — تُصنع لكِ وحدكِ"
      className="relative z-10 w-full pb-16 sm:pb-28 lg:pb-36 bg-transparent border-b border-[#0B1B3B]/12"
    >
      {/* Full-Bleed Architectural Brand Story Hero */}
      <div className="relative w-full h-[44vh] min-h-[260px] sm:h-[74vh] lg:h-[80vh] overflow-hidden bg-[#0B1B3B]">
        <EditorialImage
          src={ATHBAH_ASSETS.showroomArchitectural}
          alt="عذبة للعبايات السعودية الفاخرة — صالة العرض والتفصيل"
          fallbackTone="from-[#142342] via-[#0B1B3B] to-[#071229]"
          fallbackLabel="عذبة — تُصنع لكِ وحدكِ"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1B3B]/45 via-transparent to-transparent"
        />
      </div>

      {/* Asynchronous Overlapping Story Card + Secondary Detail Portrait */}
      <div className="relative z-20 max-w-7xl mx-auto px-5 sm:px-10 lg:px-16 -mt-10 sm:-mt-20 lg:-mt-28 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
        <div
          ref={floatCardRef}
          className="md:col-span-6 lg:col-span-5 bg-[#F5F3EF] border border-[#0B1B3B]/12 p-6 sm:p-11 shadow-[0_24px_70px_rgba(11,27,59,0.1)] will-change-transform"
        >
          <p className="text-xs text-[#6A6762]">
            من نحن · عذبة للعبايات السعودية
          </p>
          <h2 className="mt-3 font-serif text-3xl sm:text-5xl leading-[1.42] text-[#0B1B3B] font-bold">
            عذبة…
            <br />
            <span className="font-normal text-[#1E335C]">
              تُصنع لكِ وحدكِ.
            </span>
          </h2>
          <p className="mt-4 sm:mt-5 text-sm sm:text-[15px] text-[#5C5954] leading-relaxed">
            في عالمٍ يبيع بالجملة، اخترنا أن نخيط لكِ. كل عباية في عذبة تبدأ
            رحلتها بعد طلبكِ: خامة تُنتقى بعناية، ومقاسٌ يُؤخذ من طولكِ أنتِ،
            ويدٌ ماهرة تمنحها الوقت الذي تستحقه. نصمّم لكِ عبايات تجمع الأصالة
            بلمسة عصرية، بفخامة هادئة لا تحتاج ضجيجاً لتُلاحَظ.
          </p>
          <div className="mt-6 sm:mt-7 pt-5 border-t border-[#0B1B3B]/10 flex items-center justify-between gap-4">
            <span className="text-xs text-[#6A6762]">
              تفصيلةٌ تتكلم عنكِ بهدوء
            </span>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'static', slug: 'about' })}
              className="text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B] py-1.5 sm:py-0 sm:pb-0.5 hover:opacity-75 transition-opacity cursor-pointer shrink-0"
            >
              اقرئي قصتنا
            </button>
          </div>
        </div>

        <div
          ref={secondaryPhotoRef}
          className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 will-change-transform"
        >
          <div className="bg-[#F5F3EF] p-2.5 border border-[#0B1B3B]/12 shadow-[0_22px_60px_rgba(11,27,59,0.12)]">
            <div className="aspect-[4/4.6] overflow-hidden bg-[#ECE9E3]">
              <EditorialImage
                src={ATHBAH_ASSETS.closeupMurooj01}
                alt="تفاصيل الخياطة اليدوية والدانتيل والمخمل الفاخر في عبايات عذبة"
                fallbackTone="from-[#E5E2DC] to-[#CFCAC0]"
                fallbackLabel="تفاصيل الخياطة اليدوية والدانتيل"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
          <p className="mt-3 text-xs text-[#6A6762] text-left">
            تفاصيل الخياطة اليدوية · دانتيل ومخمل فاخر
          </p>
        </div>
      </div>
    </section>
  );
}
