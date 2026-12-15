import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { GarmentPiece } from './data/atelierData';
import { GlobalAmbientCanvas } from './components/HeroAmbientCanvas';
import { FloatingNavbar } from './components/FloatingNavbar';
import { HeroLookbook } from './components/HeroLookbook';
import { LiquidCollageEditorial } from './components/LiquidCollageEditorial';
import { LiquidGlitchShowcase } from './components/LiquidGlitchShowcase';
import { ShowroomParallaxSection } from './components/ShowroomParallaxSection';
import { GradientArcCarouselDemo } from './components/tds/gradient-arc-carousel/Demo';
import { CraftsmanshipShowcase } from './components/CraftsmanshipShowcase';
import { FabricExplorer } from './components/FabricExplorer';
import { ProcessTimeline } from './components/ProcessTimeline';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { ShowroomFooter } from './components/ShowroomFooter';
import { FittingDrawer } from './components/FittingDrawer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'maison-selene-fitting-selection';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  const [savedPieces, setSavedPieces] = useState<GarmentPiece[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as GarmentPiece[]) : [];
    } catch {
      return [];
    }
  });

  const [heroExited, setHeroExited] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState('');

  // Sync Lenis (lerp: 0.08, smoothWheel: true, wheelMultiplier: 0.9) directly with GSAP ScrollTrigger
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      ScrollTrigger.update();
    });

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
    }, 350);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (drawerOpen) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [drawerOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPieces));
    } catch {
      // ignore storage errors
    }
  }, [savedPieces]);

  const handleToggleSavePiece = useCallback((piece: GarmentPiece) => {
    setSavedPieces((prev) => {
      const exists = prev.some((p) => p.id === piece.id);
      if (exists) return prev.filter((p) => p.id !== piece.id);
      return [...prev, piece];
    });
  }, []);

  const handleAddPiece = useCallback((piece: GarmentPiece) => {
    setSavedPieces((prev) => {
      const exists = prev.some((p) => p.id === piece.id);
      if (exists) {
        return prev.map((p) => (p.id === piece.id ? piece : p));
      }
      return [...prev, piece];
    });
  }, []);

  const handleAddLookPieces = useCallback((pieces: GarmentPiece[]) => {
    setSavedPieces((prev) => {
      const map = new Map(prev.map((p) => [p.id, p]));
      pieces.forEach((p) => map.set(p.id, p));
      return Array.from(map.values());
    });
  }, []);

  const handleScrollTo = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { duration: 1.35 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleScrollToY = useCallback((y: number, immediate = false) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(y, {
        immediate,
        force: true,
        duration: immediate ? 0 : 1.1,
      });
      ScrollTrigger.update();
    } else {
      window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
    }
  }, []);

  const handleCommissionRequest = useCallback(
    (preset?: string) => {
      if (preset) setBookingPreset(preset);
      handleScrollTo('book-fitting');
    },
    [handleScrollTo]
  );

  const handleNoop = useCallback(() => {}, []);

  return (
    <div className="relative min-h-screen bg-[#F4F2EE] text-[#1A1918]">
      {/* Global Behind-Everything Silk-Wave & Studio Spotlight Mouse Effect (fades cleanly when idle) */}
      <GlobalAmbientCanvas />

      {/* Scroll-Triggered Floating Glassmorphic Pill Navbar (appears after Hero unpins) */}
      <FloatingNavbar visible={heroExited} onScrollTo={handleScrollTo} />

      <main>
        {/* Page 1: 3D Telephoto Runway + Conveyor + Behind-Models Silk-Wave Canvas */}
        <HeroLookbook
          savedPieces={savedPieces}
          onToggleSavePiece={handleToggleSavePiece}
          onAddLookPieces={handleAddLookPieces}
          onOpenFittingDrawer={() => setDrawerOpen(true)}
          onScrollTo={handleScrollTo}
          onScrollToY={handleScrollToY}
          onHeroExitChange={setHeroExited}
          onStageHoverChange={handleNoop}
        />

        {/* Page 2: 3-Frame Differential Parallax Liquid-Wave Collage & Dual-Axis Kinetic Type */}
        <LiquidCollageEditorial onSelectEdit={handleCommissionRequest} />

        {/* Page 3: WebGL2 Gradient Arc Carousel & Seamless Optical Glass Edges */}
        <GradientArcCarouselDemo
          onSelectArchiveLook={handleCommissionRequest}
          onAbout={() => handleScrollTo('atelier')}
          onTalk={() => handleScrollTo('book-fitting')}
        />

        {/* Page 4: Intuitive Liquid-Glitch Capsule Switcher, Drape Zoom & Direct Quick-Order */}
        <LiquidGlitchShowcase
          bagCount={savedPieces.length}
          onQuickAddItem={handleAddPiece}
          onOpenFittingDrawer={() => setDrawerOpen(true)}
        />

        {/* Page 5: One Client at a Time — Paris Atelier Showroom Parallax */}
        <ShowroomParallaxSection />

        <CraftsmanshipShowcase onScrollToY={handleScrollToY} />

        <FabricExplorer onCommissionFabric={handleCommissionRequest} />

        <ProcessTimeline onScrollToY={handleScrollToY} />

        <TestimonialsCarousel />

        <ShowroomFooter
          presetNote={bookingPreset}
          savedPieces={savedPieces}
          onScrollTo={handleScrollTo}
        />
      </main>

      <FittingDrawer
        open={drawerOpen}
        savedPieces={savedPieces}
        onClose={() => setDrawerOpen(false)}
        onRemovePiece={handleToggleSavePiece}
        onProceedToBooking={() => handleCommissionRequest()}
      />
    </div>
  );
}
