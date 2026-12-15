import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SHOWROOM_IMAGE, SHOWROOM_SECONDARY_IMAGE } from '../data/atelierData';
import { EditorialImage } from './EditorialImage';

gsap.registerPlugin(ScrollTrigger);

export function ShowroomParallaxSection() {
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
            { y: 60 },
            {
              y: -75,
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
            { y: 95 },
            {
              y: -40,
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
      aria-label="Paris Atelier Showroom — One Client at a Time"
      className="relative z-10 w-full pb-20 sm:pb-28 lg:pb-36 bg-transparent border-b border-[#1A1918]/12"
    >
      {/* Full-Bleed Sunlit Architectural Showroom Photograph */}
      <div className="relative w-full h-[68vh] sm:h-[78vh] lg:h-[84vh] overflow-hidden bg-[#EAE6DF]">
        <EditorialImage
          src={SHOWROOM_IMAGE}
          alt="Sunlit Parisian atelier showroom with arched mirror, neutral garment rack, leather armchair, and sheer floor-to-ceiling curtains"
          fallbackTone="from-[#EAE5DC] via-[#DDD5C9] to-[#CEC5B8]"
          fallbackLabel="14 Rue Saint-Honoré, Paris"
          className="w-full h-full object-cover"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1A1918]/25 via-transparent to-transparent"
        />
      </div>

      {/* Asynchronous Overlapping Editorial Card (Bottom-Left) + Secondary Interior Photo (Bottom-Right) */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 -mt-12 sm:-mt-20 lg:-mt-28 grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div
          ref={floatCardRef}
          className="md:col-span-6 lg:col-span-5 bg-[#F4F2EE] border border-[#1A1918]/10 p-8 sm:p-11 shadow-[0_24px_70px_rgba(26,25,24,0.08)] will-change-transform"
        >
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A756D]">
            14 Rue Saint-Honoré &middot; Paris Ier
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl leading-[1.06] text-[#1A1918] font-normal">
            One client
            <br />
            <span className="italic font-light text-[#433E38]">
              at a time.
            </span>
          </h2>
          <p className="mt-5 text-sm text-[#7A756D] leading-relaxed">
            When you step into our courtyard salon, the doors close to every
            other appointment. Natural north light, unhurried fittings, and
            three hundred bolts of rare Italian and French cloth wait for your
            hand alone.
          </p>
          <div className="mt-7 pt-5 border-t border-[#1A1918]/10 flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#7A756D]">
            <span>Tue – Sat · 10:00 – 19:00</span>
            <span className="text-[#1A1918]">By Appointment</span>
          </div>
        </div>

        <div
          ref={secondaryPhotoRef}
          className="md:col-span-5 md:col-start-8 lg:col-span-4 lg:col-start-9 will-change-transform"
        >
          <div className="bg-[#F4F2EE] p-2.5 border border-[#1A1918]/10 shadow-[0_22px_60px_rgba(26,25,24,0.1)]">
            <div className="aspect-[4/4.6] overflow-hidden bg-[#EAE6DF]">
              <EditorialImage
                src={SHOWROOM_SECONDARY_IMAGE}
                alt="Draped sheer linen curtains and sculpted armchair inside the private fitting room"
                fallbackTone="from-[#E5DFD6] to-[#CFC6B9]"
                fallbackLabel="Private Fitting Salon"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <p className="mt-3 text-[10px] uppercase tracking-[0.16em] text-[#7A756D] text-right">
            Private Salon &middot; Courtyard Wing
          </p>
        </div>
      </div>
    </section>
  );
}
