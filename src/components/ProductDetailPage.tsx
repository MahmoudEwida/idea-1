import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import {
  ABAYA_SIZES,
  AppRoute,
  ATHBAH_PRODUCTS,
  AthbahProduct,
  BRAND_INFO,
  formatSAR,
  getCategoryBySlug,
  getProductById,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface ProductDetailPageProps {
  productId: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (options: {
    product: AthbahProduct;
    size: string;
    closure: 'مفتوحة' | 'طقطق مخفي';
    addInnerMard: boolean;
    tailoringNote: string;
    quantity: number;
  }) => void;
  onBuyNow: (options: {
    product: AthbahProduct;
    size: string;
    closure: 'مفتوحة' | 'طقطق مخفي';
    addInnerMard: boolean;
    tailoringNote: string;
    quantity: number;
  }) => void;
  onNavigate: (route: AppRoute) => void;
  onOpenSizeGuide: () => void;
}

export function ProductDetailPage({
  productId,
  wishlistIds,
  onToggleWishlist,
  onAddToCart,
  onBuyNow,
  onNavigate,
  onOpenSizeGuide,
}: ProductDetailPageProps) {
  const product = getProductById(productId) ?? ATHBAH_PRODUCTS[0];
  const primaryCategory =
    getCategoryBySlug(product.categorySlugs[0]) ??
    getCategoryBySlug('abayas');

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('54');
  const [closure, setClosure] = useState<'مفتوحة' | 'طقطق مخفي'>('طقطق مخفي');
  const [addInnerMard, setAddInnerMard] = useState(false);
  const [tailoringNote, setTailoringNote] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>('details');

  useEffect(() => {
    setActiveImageIdx(0);
    setSelectedSize('54');
    setClosure(product.cutKey === 'blazer' ? 'مفتوحة' : 'طقطق مخفي');
    setAddInnerMard(false);
    setTailoringNote('');
    setQuantity(1);
    setAddedFeedback(false);
  }, [product.id, product.cutKey]);

  const unitPrice = product.price + (addInnerMard ? BRAND_INFO.innerMardFee : 0);
  const totalPrice = unitPrice * quantity;
  const installment = Math.ceil(totalPrice / 4);
  const isWishlisted = wishlistIds.includes(product.id);

  const relatedProducts = useMemo(() => {
    const shared = ATHBAH_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.categorySlugs.some((c) => product.categorySlugs.includes(c))
    );
    const others = ATHBAH_PRODUCTS.filter(
      (p) => p.id !== product.id && !shared.some((s) => s.id === p.id)
    );
    return [...shared, ...others].slice(0, 4);
  }, [product]);

  const handleAdd = () => {
    onAddToCart({
      product,
      size: selectedSize,
      closure,
      addInnerMard,
      tailoringNote: tailoringNote.trim(),
      quantity,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleDirectBuy = () => {
    onBuyNow({
      product,
      size: selectedSize,
      closure,
      addInnerMard,
      tailoringNote: tailoringNote.trim(),
      quantity,
    });
  };

  const nextImage = () => {
    setActiveImageIdx((prev) => (prev + 1) % product.images.length);
  };

  const prevImage = () => {
    setActiveImageIdx(
      (prev) => (prev - 1 + product.images.length) % product.images.length
    );
  };

  return (
    <div className="relative z-10 min-h-screen bg-[#F5F3EF] pt-24 md:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار المنتج"
          className="flex flex-wrap items-center gap-2 text-xs text-[#6A6762] mb-8"
        >
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <span>/</span>
          {primaryCategory && (
            <>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'category', slug: primaryCategory.slug })
                }
                className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
              >
                {primaryCategory.shortTitle}
              </button>
              <span>/</span>
            </>
          )}
          <span className="text-[#0B1B3B] font-medium">{product.shortName}</span>
        </nav>

        {/* Main 2-Column Product Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Gallery Column */}
          <div className="lg:col-span-7 lg:sticky lg:top-24">
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
              <EditorialImage
                src={product.images[activeImageIdx] ?? product.images[0]}
                alt={`${product.name} — صورة ${activeImageIdx + 1}`}
                fallbackTone={product.fallbackTone}
                className="w-full h-full object-cover object-top"
              />

              {product.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="الصورة السابقة"
                    onClick={prevImage}
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#F5F3EF]/90 backdrop-blur-sm border border-[#0B1B3B]/15 text-[#0B1B3B] flex items-center justify-center hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="الصورة التالية"
                    onClick={nextImage}
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-[#F5F3EF]/90 backdrop-blur-sm border border-[#0B1B3B]/15 text-[#0B1B3B] flex items-center justify-center hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-[#0B1B3B]/82 text-[#F5F3EF] text-[11px] tabular-nums">
                    {activeImageIdx + 1} / {product.images.length}
                  </div>
                </>
              )}
            </div>

            {/* Thumbnail Strip (Displays all 10 uploaded images for حنين, and all gallery angles for others) */}
            {product.images.length > 1 && (
              <div className="mt-4 grid grid-cols-5 sm:grid-cols-6 gap-2.5">
                {product.images.map((imgSrc, idx) => {
                  const isActive = idx === activeImageIdx;
                  return (
                    <button
                      key={`${product.id}-thumb-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`relative aspect-[3/4] overflow-hidden border transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#0B1B3B] ring-1 ring-[#0B1B3B]'
                          : 'border-[#0B1B3B]/12 opacity-75 hover:opacity-100'
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={`${product.shortName} مصغّرة ${idx + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Purchase & Tailoring Module */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex items-center justify-between gap-4 text-xs text-[#6A6762] mb-2">
              <span>
                {product.fabric} · {product.cut}
              </span>
              <span className="tabular-nums">{product.sku}</span>
            </div>

            <div className="flex items-start justify-between gap-4">
              <h1 className="font-serif text-3xl sm:text-4xl text-[#0B1B3B] font-bold leading-snug">
                {product.name}
              </h1>
              <button
                type="button"
                aria-label={isWishlisted ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}
                onClick={() => onToggleWishlist(product.id)}
                className="shrink-0 w-10 h-10 border border-[#0B1B3B]/15 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
              >
                <Heart
                  className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`}
                />
              </button>
            </div>

            <p className="mt-3 text-xs text-[#0B1B3B]/80">
              {product.availability} · {BRAND_INFO.tarhaNote} · {BRAND_INFO.shippingNote}
            </p>

            {/* Price & Installments */}
            <div className="mt-5 pb-5 border-b border-[#0B1B3B]/12">
              <div className="flex items-baseline gap-3">
                <span className="text-3xl font-bold text-[#0B1B3B] tabular-nums">
                  {formatSAR(unitPrice)}
                </span>
                {addInnerMard && (
                  <span className="text-xs text-[#6A6762]">
                    (يشمل +{formatSAR(BRAND_INFO.innerMardFee)} للمرد الداخلي)
                  </span>
                )}
              </div>
              <p className="mt-2 text-xs text-[#5E5A54]">
                قسّطيها على ٤ دفعات شهرية بقيمة{' '}
                <strong className="text-[#0B1B3B] tabular-nums">
                  {formatSAR(installment)}
                </strong>{' '}
                بدون فوائد عبر تابي أو تمارا.
              </p>
            </div>

            {/* Product Story */}
            <p className="mt-5 text-sm text-[#4A4742] leading-relaxed">
              {product.description}
            </p>

            {/* Key Highlights */}
            <ul className="mt-4 space-y-1.5 text-xs text-[#0B1B3B]/85">
              {product.highlights.map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0B1B3B] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Size / Length Selector (50–60 inches) */}
            <div className="mt-7 pt-6 border-t border-[#0B1B3B]/12">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold text-[#0B1B3B]">
                  اختاري المقاس (الطول بالإنش):{' '}
                  <span className="tabular-nums">{selectedSize} إنش</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenSizeGuide}
                  className="inline-flex items-center gap-1.5 text-xs text-[#0B1B3B] underline underline-offset-4 hover:text-[#1E335C] cursor-pointer"
                >
                  <Ruler className="w-3.5 h-3.5" />
                  جدول المقاسات حسب الطول
                </button>
              </div>
              <div className="grid grid-cols-6 sm:grid-cols-11 gap-1.5">
                {ABAYA_SIZES.map((sz) => {
                  const active = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setSelectedSize(sz)}
                      className={`h-10 text-xs font-medium tabular-nums border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B]'
                          : 'bg-transparent text-[#0B1B3B] border-[#0B1B3B]/18 hover:border-[#0B1B3B]'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Closure Preference */}
            <div className="mt-6">
              <span className="block text-xs font-semibold text-[#0B1B3B] mb-2.5">
                طريقة التقفيلة المفضلة
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {(['طقطق مخفي', 'مفتوحة'] as const).map((option) => {
                  const active = closure === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setClosure(option)}
                      className={`py-2.5 px-3 text-xs border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B] font-medium'
                          : 'bg-transparent text-[#0B1B3B] border-[#0B1B3B]/18 hover:border-[#0B1B3B]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Inner Mard (+45 SAR) Option */}
            <div className="mt-5">
              <button
                type="button"
                onClick={() => setAddInnerMard((prev) => !prev)}
                className={`w-full p-4 border text-right transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                  addInnerMard
                    ? 'border-[#0B1B3B] bg-[#0B1B3B]/6'
                    : 'border-[#0B1B3B]/15 hover:border-[#0B1B3B]/40'
                }`}
              >
                <div>
                  <span className="text-xs font-semibold text-[#0B1B3B] block">
                    إضافة مرد داخلي من نفس القماش (+{formatSAR(BRAND_INFO.innerMardFee)})
                  </span>
                  <span className="text-[11px] text-[#5E5A54] block mt-1 leading-relaxed">
                    لإغلاق إضافي ساتر ومنظم دون أن تنفتح العباية أثناء الحركة والدوام.
                  </span>
                </div>
                <span
                  className={`w-5 h-5 shrink-0 mt-0.5 border flex items-center justify-center ${
                    addInnerMard
                      ? 'bg-[#0B1B3B] border-[#0B1B3B] text-[#F5F3EF]'
                      : 'border-[#0B1B3B]/35'
                  }`}
                >
                  {addInnerMard && <Check className="w-3.5 h-3.5" />}
                </span>
              </button>
            </div>

            {/* Custom Tailoring Note */}
            <div className="mt-5">
              <label
                htmlFor="pdp-tailoring-note"
                className="block text-xs font-semibold text-[#0B1B3B] mb-2"
              >
                ملاحظة للتفصيل (اختياري)
              </label>
              <input
                id="pdp-tailoring-note"
                type="text"
                value={tailoringNote}
                onChange={(e) => setTailoringNote(e.target.value)}
                placeholder="مثال: تقصير الكم بإنش واحد، أو توسيع طفيف في العرض..."
                className="w-full px-3.5 py-2.5 text-xs bg-transparent border border-[#0B1B3B]/20 text-[#0B1B3B] placeholder:text-[#6A6762] focus:outline-none focus:border-[#0B1B3B]"
              />
            </div>

            {/* Quantity & Primary Purchase Buttons */}
            <div className="mt-7 flex flex-col sm:flex-row items-stretch gap-3">
              <div className="inline-flex items-center justify-between border border-[#0B1B3B]/22 px-2 h-12 sm:w-28 shrink-0">
                <button
                  type="button"
                  aria-label="تقليل الكمية"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="p-1.5 text-[#0B1B3B] hover:opacity-70 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-medium text-[#0B1B3B] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="زيادة الكمية"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="p-1.5 text-[#0B1B3B] hover:opacity-70 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 px-6 bg-[#0B1B3B] text-[#F5F3EF] text-sm font-medium hover:bg-[#1E335C] transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {addedFeedback ? (
                  <>
                    <Check className="w-4 h-4" />
                    تمت الإضافة إلى السلة
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    إضافة إلى السلة · {formatSAR(totalPrice)}
                  </>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleDirectBuy}
              className="mt-3 w-full h-11 border border-[#0B1B3B] text-[#0B1B3B] text-xs font-semibold hover:bg-[#0B1B3B]/6 transition-colors cursor-pointer"
            >
              اطلبي الآن وإتمام الطلب مباشرة
            </button>

            {/* Value Guarantees */}
            <div className="mt-6 py-4 border-y border-[#0B1B3B]/12 grid grid-cols-3 gap-3 text-center">
              <div className="flex flex-col items-center gap-1.5">
                <Truck className="w-4 h-4 text-[#0B1B3B]" />
                <span className="text-[11px] text-[#4A4742]">شحن مجاني بالمملكة</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#0B1B3B]" />
                <span className="text-[11px] text-[#4A4742]">طرحة مرفقة مجاناً</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0B1B3B]" />
                <span className="text-[11px] text-[#4A4742]">تفصيل خاص بدقّة</span>
              </div>
            </div>

            {/* Accordion: Specifications, Shipping & Care */}
            <div className="mt-4 divide-y divide-[#0B1B3B]/12">
              {[
                {
                  id: 'details',
                  title: 'مواصفات الخامة والتفصيل',
                  content: `الخامة: ${product.fabric} · القصّة: ${product.cut} · اللون: ${product.colorLabel}. تشمل العباية طرحة متناسقة مجانية، وتُفصَّل حسب طولكِ المختار من ٥٠ إلى ٦٠ إنش بعد تأكيد الطلب.`,
                  linkLabel: 'اطّلعي على سياسة الطلب والتجهيز',
                  linkRoute: { type: 'static', slug: 'order-policy' } as AppRoute,
                },
                {
                  id: 'care',
                  title: 'تعليمات الغسيل والكوي',
                  content:
                    'يُنصح بالغسيل اليدوي بماء بارد ومنظّف مخصّص للعبايات السوداء دون عصر شديد، والكوي بالبخار أو من الجهة الداخلية بحرارة منخفضة للحفاظ على سواد القماش وانسيابيته.',
                  linkLabel: 'دليل الغسيل والكوي الكامل',
                  linkRoute: {
                    type: 'static',
                    slug: 'care-instructions',
                  } as AppRoute,
                },
                {
                  id: 'returns',
                  title: 'مدة التوصيل والاستبدال والاسترجاع',
                  content:
                    'تستغرق مدة التجهيز والتوصيل من ٣ إلى ١٠ أيام عمل شاملة الشحن المجاني لجميع مدن المملكة. نظراً لأن كل عباية تُفصَّل خصيصاً عند الطلب، تخضع السياسة لشروط الاستبدال والاسترجاع المعتمدة.',
                  linkLabel: 'قراءة سياسة الاستبدال والاسترجاع',
                  linkRoute: {
                    type: 'static',
                    slug: 'return-policy',
                  } as AppRoute,
                },
              ].map((acc) => {
                const isOpen = openAccordion === acc.id;
                return (
                  <div key={acc.id} className="py-3.5">
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAccordion(isOpen ? null : acc.id)
                      }
                      className="w-full flex items-center justify-between text-xs font-semibold text-[#0B1B3B] cursor-pointer"
                    >
                      <span>{acc.title}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="mt-2.5 text-xs text-[#5E5A54] leading-relaxed space-y-2">
                        <p>{acc.content}</p>
                        <button
                          type="button"
                          onClick={() => onNavigate(acc.linkRoute)}
                          className="text-[#0B1B3B] underline underline-offset-4 hover:text-[#1E335C] cursor-pointer"
                        >
                          {acc.linkLabel}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Category Cross-Links */}
            <div className="mt-5 pt-4 border-t border-[#0B1B3B]/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-[#6A6762]">
              <span>التصنيفات:</span>
              {product.categorySlugs.map((catSlug, idx) => {
                const cat = getCategoryBySlug(catSlug);
                if (!cat) return null;
                return (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'category', slug: cat.slug })
                    }
                    className="text-[#0B1B3B] hover:underline underline-offset-4 cursor-pointer"
                  >
                    {cat.shortTitle}
                    {idx < product.categorySlugs.length - 1 ? ' ·' : ''}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-12 border-t border-[#0B1B3B]/12">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs text-[#6A6762] mb-2">تصاميم مشابهة من عذبة</p>
              <h2 className="font-serif text-3xl text-[#0B1B3B] font-bold">
                قد تعجبكِ أيضاً
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'category', slug: 'abayas' })}
              className="text-xs text-[#0B1B3B] underline underline-offset-4 hover:text-[#1E335C] cursor-pointer"
            >
              عرض جميع العبايات
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((rel) => (
              <article
                key={rel.id}
                onClick={() => onNavigate({ type: 'product', id: rel.id })}
                className="group cursor-pointer flex flex-col"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
                  <EditorialImage
                    src={rel.images[0]}
                    alt={rel.name}
                    fallbackTone={rel.fallbackTone}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-3 flex flex-col gap-1">
                  <span className="text-[11px] text-[#6A6762]">
                    {rel.fabric} · {rel.cut}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-[#0B1B3B] group-hover:text-[#1E335C] transition-colors">
                    {rel.shortName}
                  </h3>
                  <span className="text-sm font-semibold text-[#0B1B3B] tabular-nums">
                    {formatSAR(rel.price)}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
