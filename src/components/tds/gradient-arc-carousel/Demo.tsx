import { GradientArcCarousel, type CarouselItem } from "./GradientArcCarousel";
import look15Knit from "../../../assets/images/runway_look_15_clean_1797313127333.jpg";
import look16Crimson from "../../../assets/images/runway_look_16_crimson_1797309427004.jpg";
import look17Ivory from "../../../assets/images/runway_look_17_ivory_1797309426887.jpg";
import look18Camel from "../../../assets/images/runway_look_18_camel_1797309429519.jpg";
import look19Lace from "../../../assets/images/runway_look_19_lace_1797309429836.jpg";

// Defined outside the component so the list is the exact same reference on every render.
// All drifting backdrop palettes strictly follow Maison Sélène's warm alabaster (#F4F2EE),
// linen, champagne, warm cashmere, and stone taupe atelier palette.
const ITEMS: CarouselItem[] = [
  {
    src: look15Knit,
    label: "ARC.01 / KNIT",
    title: "Sculpted Knit",
    colors: ["#F4F2EE", "#E6DFD5", "#EFEAE2", "#DDD4C6"],
  },
  {
    src: look16Crimson,
    label: "ARC.02 / CRIMSON",
    title: "Crimson Wool",
    colors: ["#F3EFEA", "#E3D5CA", "#ECE5DC", "#D4C2B6"],
  },
  {
    src: look17Ivory,
    label: "ARC.03 / IVORY",
    title: "Ivory Drape",
    colors: ["#F6F4F0", "#E8E3DA", "#F1EDE6", "#DDD6CA"],
  },
  {
    src: look18Camel,
    label: "ARC.04 / CAMEL",
    title: "Biella Camel",
    colors: ["#F2EDE5", "#E2D5C5", "#ECE4D8", "#D2C1AE"],
  },
  {
    src: look19Lace,
    label: "ARC.05 / GUIPURE",
    title: "Calais Lace",
    colors: ["#F5F2EE", "#E5DFD7", "#EEEAE4", "#D8D0C6"],
  },
  {
    src: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=900&q=85",
    label: "ARC.06 / BRIDAL",
    title: "Bridal Organza",
    colors: ["#EFECE6", "#DDD4C8", "#E8E1D6", "#C9BEB0"],
  },
  {
    src: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=900&q=85",
    label: "ARC.07 / TAILORING",
    title: "Atelier Suiting",
    colors: ["#F3F1ED", "#E1DBD2", "#ECE8E1", "#D4CCC1"],
  },
  {
    src: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=900&q=85",
    label: "ARC.08 / FLAX",
    title: "Belgian Flax",
    colors: ["#F4F1EB", "#E4DBCE", "#EFEAE0", "#D7CCBC"],
  },
  {
    src: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=900&q=85",
    label: "ARC.09 / SALON",
    title: "Paris Salon",
    colors: ["#F5F2ED", "#E6DED3", "#EFEAE2", "#D9CFC1"],
  },
];

export function GradientArcCarouselDemo({
  onSelectArchiveLook,
  onAbout,
  onTalk,
}: {
  onSelectArchiveLook?: (title: string) => void;
  onAbout?: () => void;
  onTalk?: () => void;
}) {
  return (
    <section
      id="archive-arc"
      aria-label="Maison Sélène WebGL Gradient Arc Archive"
      className="relative z-10 w-full border-b border-[#1A1918]/12"
    >
      <GradientArcCarousel
        items={ITEMS}
        brand="MAISON.ARC"
        onOpen={(index) => {
          const item = ITEMS[index];
          if (item) onSelectArchiveLook?.(item.title);
        }}
        onAbout={onAbout}
        onTalk={onTalk}
      />
    </section>
  );
}
