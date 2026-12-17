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
    colors: ["#EAF1FB", "#BFD6F6", "#DCE9FA", "#96BBE9"],
  },
  {
    productId: "808666334",
    src: ATHBAH_ASSETS.najlaSalon,
    label: "٠٢ · كريب ملكي",
    title: "عباية جود",
    colors: ["#EDF3FC", "#C4DAF8", "#E0ECFA", "#9EC1EC"],
  },
  {
    productId: "1761926742",
    src: ATHBAH_ASSETS.lifestyleHanay02,
    label: "٠٣ · دانتيل يدوي",
    title: "عباية هناي",
    colors: ["#E9F0FA", "#B9D1F4", "#D8E6F8", "#8FB4E5"],
  },
  {
    productId: "912712857",
    src: ATHBAH_ASSETS.lifestyleDeem02,
    label: "٠٤ · حواف وردية",
    title: "عباية ديم",
    colors: ["#EDF2FA", "#C8D7F4", "#E2E9F7", "#A4BCE8"],
  },
  {
    productId: "1798912966",
    src: ATHBAH_ASSETS.lifestyleMurooj01,
    label: "٠٥ · مخمل شتوي",
    title: "عباية مروج",
    colors: ["#E7EFFA", "#B4CEF3", "#D5E4F7", "#86ACE3"],
  },
  {
    productId: "1218444662",
    src: ATHBAH_ASSETS.lifestyleNajd01,
    label: "٠٦ · جيوب للدوام",
    title: "عباية نجد",
    colors: ["#ECF2FB", "#C0D6F5", "#DCE8F9", "#95B8E7"],
  },
  {
    productId: "1542860484",
    src: ATHBAH_ASSETS.lifestyleRahaf02,
    label: "٠٧ · نص كلوش",
    title: "عباية رهف",
    colors: ["#EEF3FB", "#C6DCF7", "#DFEBF9", "#9EC0EA"],
  },
  {
    productId: "118496177",
    src: ATHBAH_ASSETS.lifestyleHoor02,
    label: "٠٨ · حواف برغندي",
    title: "عباية حور",
    colors: ["#EBF0FA", "#BCCFF1", "#DAE5F6", "#93B1E1"],
  },
  {
    productId: "2131360432",
    src: ATHBAH_ASSETS.lifestyleGhina01,
    label: "٠٩ · شيفون بيج",
    title: "عباية غنى",
    colors: ["#EFF4FB", "#C9DCF6", "#E3EDF9", "#A5C3EC"],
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
