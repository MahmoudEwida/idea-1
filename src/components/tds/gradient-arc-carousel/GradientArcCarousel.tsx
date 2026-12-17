"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createCarousel, type Carousel, type CarouselItem, type CarouselView } from "./engine";
import "./gradient-arc-carousel.css";

export type { CarouselItem };

const reducedQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

export function GradientArcCarousel({
  items,
  brand = "أرشيف عذبة",
  onOpen,
  onAbout,
  onTalk,
}: {
  items: CarouselItem[];
  brand?: string;
  onOpen?: (index: number) => void;
  onAbout?: () => void;
  onTalk?: () => void;
}) {
  const stage = useRef<HTMLDivElement>(null);
  const engine = useRef<Carousel | null>(null);
  const tick = useRef<HTMLSpanElement>(null);
  const openRef = useRef(onOpen);
  const reduced = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false
  );
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState<number | null>(null);
  const [view, setView] = useState<CarouselView>("list");

  useEffect(() => {
    openRef.current = onOpen;
  }, [onOpen]);

  useEffect(() => {
    const host = stage.current;
    if (!host) return;
    const c = createCarousel(host, {
      items,
      reducedMotion: reduced,
      onActive: setActive,
      onHover: setHover,
      onView: setView,
      onOpen: (i) => openRef.current?.(i),
      onProgress: (f) => {
        if (tick.current) tick.current.style.left = `${f * 100}%`;
      },
    });
    engine.current = c;
    return () => {
      c.destroy();
      engine.current = null;
    };
  }, [items, reduced]);

  const pick = (v: CarouselView) => {
    setView(v);
    engine.current?.setView(v);
  };
  const shown = items[hover ?? active];

  return (
    <div className="tds-gac" data-view={view} dir="ltr">
      <div
        ref={stage}
        className="tds-gac__stage"
        tabIndex={0}
        role="group"
        aria-roledescription="carousel"
        aria-label="معرض عبايات عذبة التفاعلي. اسحبي أو استخدمي الأسهم للاستعراض."
      />
      <header className="tds-gac__head" dir="rtl">
        <span className="tds-gac__brand">{brand}</span>
        <div className="tds-gac__toggle" role="group" aria-label="طريقة العرض">
          <button type="button" aria-pressed={view === "list"} onClick={() => pick("list")}>
            عرض القوس
          </button>
          <span aria-hidden>/</span>
          <button type="button" aria-pressed={view === "grid"} onClick={() => pick("grid")}>
            شبكة
          </button>
        </div>
        <button
          type="button"
          onClick={onAbout}
          className="tds-gac__about pointer-events-auto bg-transparent border-0 p-0 text-inherit"
        >
          من نحن
        </button>
        <button
          type="button"
          onClick={onTalk}
          className="tds-gac__talk pointer-events-auto bg-transparent border-0 p-0 text-inherit"
        >
          جميع العبايات
        </button>
      </header>
      <h2 className="tds-gac__title" key={shown.title} aria-hidden={view === "grid"} dir="rtl">
        {shown.title}
      </h2>
      <span className="tds-gac__progress" aria-hidden>
        <span ref={tick} className="tds-gac__tick" />
      </span>
      <footer className="tds-gac__foot" dir="rtl">
        <span className="tds-gac__hub">عذبة للعبايات · تفصيل حسب طولكِ</span>
        <span className="tds-gac__year">©٢٠٢٦</span>
      </footer>
    </div>
  );
}
