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
    colors: ["#F5F3EF", "#E4E6EC", "#ECEAE5", "#D6DBE6"],
  },
  {
    productId: "808666334",
    src: ATHBAH_ASSETS.najlaSalon,
    label: "٠٢ · كريب ملكي",
    title: "عباية جود",
    colors: ["#F5F3EF", "#E8E5DF", "#EFECE6", "#DBD6CC"],
  },
  {
    productId: "1761926742",
    src: ATHBAH_ASSETS.lifestyleHanay02,
    label: "٠٣ · دانتيل يدوي",
    title: "عباية هناي",
    colors: ["#F4F2EE", "#E6E2DA", "#EEEAE3", "#D8D3CA"],
  },
  {
    productId: "912712857",
    src: ATHBAH_ASSETS.lifestyleDeem02,
    label: "٠٤ · حواف وردية",
    title: "عباية ديم",
    colors: ["#F5F2F0", "#EAE0DE", "#EFE9E6", "#DECED0"],
  },
  {
    productId: "1798912966",
    src: ATHBAH_ASSETS.lifestyleMurooj01,
    label: "٠٥ · مخمل شتوي",
    title: "عباية مروج",
    colors: ["#F3F1ED", "#E2DFD9", "#ECE9E2", "#D5D1C8"],
  },
  {
    productId: "1218444662",
    src: ATHBAH_ASSETS.lifestyleNajd01,
    label: "٠٦ · جيوب للدوام",
    title: "عباية نجد",
    colors: ["#F5F3EF", "#E8E1DF", "#EFEBE8", "#DDD2D0"],
  },
  {
    productId: "1542860484",
    src: ATHBAH_ASSETS.lifestyleRahaf02,
    label: "٠٧ · نص كلوش",
    title: "عباية رهف",
    colors: ["#F5F3EE", "#E7E2D8", "#EFECE4", "#D8D1C4"],
  },
  {
    productId: "118496177",
    src: ATHBAH_ASSETS.lifestyleHoor02,
    label: "٠٨ · حواف برغندي",
    title: "عباية حور",
    colors: ["#F3F0EC", "#E4D9D5", "#EDE8E2", "#D6C5BF"],
  },
  {
    productId: "2131360432",
    src: ATHBAH_ASSETS.lifestyleGhina01,
    label: "٠٩ · شيفون بيج",
    title: "عباية غنى",
    colors: ["#F6F3EE", "#E9E0D3", "#F0EAE0", "#DDD0BE"],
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
