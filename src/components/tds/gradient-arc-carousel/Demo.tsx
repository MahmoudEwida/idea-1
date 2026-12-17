import { GradientArcCarousel, type CarouselItem } from "./GradientArcCarousel";
import { ATHBAH_ASSETS } from "../../../data/athbahData";

interface AthbahCarouselItem extends CarouselItem {
  productId: string;
}

const ITEMS: AthbahCarouselItem[] = [
  {
    productId: "878623172",
    src: ATHBAH_ASSETS.lifestyleHaneen02,
    label: "٠١ · مخمل مكسّر",
    title: "عباية حنين",
    colors: ["#FFFFFF", "#E6F0FB", "#F7FAFE", "#CFE1F7"],
  },
  {
    productId: "808666334",
    src: ATHBAH_ASSETS.najlaSalon,
    label: "٠٢ · كريب ملكي",
    title: "عباية جود",
    colors: ["#FCFDFE", "#E4EFFB", "#F6F9FE", "#D3E4F8"],
  },
  {
    productId: "1761926742",
    src: ATHBAH_ASSETS.lifestyleHanay02,
    label: "٠٣ · دانتيل يدوي",
    title: "عباية هناي",
    colors: ["#FFFFFF", "#E2EEFA", "#F5F9FD", "#CCE0F6"],
  },
  {
    productId: "912712857",
    src: ATHBAH_ASSETS.lifestyleDeem02,
    label: "٠٤ · حواف وردية",
    title: "عباية ديم",
    colors: ["#FDFEFF", "#E8F0FA", "#F8FAFE", "#D6E5F7"],
  },
  {
    productId: "1798912966",
    src: ATHBAH_ASSETS.lifestyleMurooj01,
    label: "٠٥ · مخمل شتوي",
    title: "عباية مروج",
    colors: ["#FCFDFF", "#E1EDFA", "#F4F8FD", "#C9DEF6"],
  },
  {
    productId: "1218444662",
    src: ATHBAH_ASSETS.lifestyleNajd01,
    label: "٠٦ · جيوب للدوام",
    title: "عباية نجد",
    colors: ["#FFFFFF", "#E5EFFB", "#F7FAFE", "#D1E2F7"],
  },
  {
    productId: "1542860484",
    src: ATHBAH_ASSETS.lifestyleRahaf02,
    label: "٠٧ · نص كلوش",
    title: "عباية رهف",
    colors: ["#FEFFFF", "#E7F1FC", "#F8FBFE", "#D5E6F8"],
  },
  {
    productId: "118496177",
    src: ATHBAH_ASSETS.lifestyleHoor02,
    label: "٠٨ · حواف برغندي",
    title: "عباية حور",
    colors: ["#FDFEFF", "#E4EEFA", "#F6F9FD", "#D0E0F5"],
  },
  {
    productId: "2131360432",
    src: ATHBAH_ASSETS.lifestyleGhina01,
    label: "٠٩ · شيفون بيج",
    title: "عباية غنى",
    colors: ["#FFFFFF", "#E8F2FC", "#F9FBFE", "#D7E7F8"],
  },
];

export function GradientArcCarouselDemo({
  onOpenProduct,
  onAbout,
  onShopAll,
}: {
  onOpenProduct?: (productId: string) => void;
  onAbout?: () => void;
  onShopAll?: () => void;
}) {
  return (
    <section
      id="archive-arc"
      aria-label="أرشيف عبايات عذبة التفاعلي"
      className="relative z-10 w-full border-b border-[#0B1B3B]/12"
    >
      <GradientArcCarousel
        items={ITEMS}
        brand="أرشيف عذبة"
        onOpen={(index) => {
          const item = ITEMS[index];
          if (item) onOpenProduct?.(item.productId);
        }}
        onAbout={onAbout}
        onTalk={onShopAll}
      />
    </section>
  );
}
