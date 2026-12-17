import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Heart,
  Plus,
  Ruler,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AppRoute,
  ATHBAH_CATEGORIES,
  AthbahProduct,
  BRAND_INFO,
  formatSAR,
  getCategoryBySlug,
  getProductsByCategorySlug,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface CategoryPageProps {
  slug: string;
  wishlistIds: string[];
  onToggleWishlist: (productId: string) => void;
  onQuickAddProduct: (product: AthbahProduct) => void;
  onNavigate: (route: AppRoute) => void;
  onOpenSizeGuide: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc';

const FABRIC_FILTERS: { key: 'all' | AthbahProduct['fabricKey']; label: string }[] = [
  { key: 'all', label: 'جميع الأقمشة' },
  { key: 'royal-crepe', label: 'كريب ملكي' },
  { key: 'korean-nada', label: 'ندى كوري' },
  { key: 'velvet', label: 'مخمل شتوي' },
  { key: 'crepe', label: 'كريب عملي' },
  { key: 'chiffon', label: 'شيفون' },
];

const CUT_FILTERS: { key: 'all' | AthbahProduct['cutKey']; label: string }[] = [
  { key: 'all', label: 'كل القصّات' },
  { key: 'blazer', label: 'بليزر رسمي' },
  { key: 'cloche', label: 'كلوش / ربع كلوش' },
  { key: 'straight', label: 'قصّة مستقيمة' },
];

export function CategoryPage({
  slug,
  wishlistIds,
  onToggleWishlist,
  onQuickAddProduct,
  onNavigate,
  onOpenSizeGuide,
}: CategoryPageProps) {
  const category = getCategoryBySlug(slug) ?? ATHBAH_CATEGORIES[0];
  const baseProducts = useMemo(
    () => getProductsByCategorySlug(category.slug),
    [category.slug]
  );

  const [fabricFilter, setFabricFilter] = useState<'all' | AthbahProduct['fabricKey']>('all');
  const [cutFilter, setCutFilter] = useState<'all' | AthbahProduct['cutKey']>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  useEffect(() => {
    setFabricFilter('all');
    setCutFilter('all');
    setSortBy('featured');
  }, [slug]);

  const availableFabricKeys = useMemo(
    () => new Set(baseProducts.map((p) => p.fabricKey)),
    [baseProducts]
  );

  const availableCutKeys = useMemo(
    () => new Set(baseProducts.map((p) => p.cutKey)),
    [baseProducts]
  );

  const filteredProducts = useMemo(() => {
    let list = baseProducts.filter((product) => {
      if (fabricFilter !== 'all' && product.fabricKey !== fabricFilter) return false;
      if (cutFilter !== 'all' && product.cutKey !== cutFilter) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }, [baseProducts, fabricFilter, cutFilter, sortBy]);

  const handleQuickAdd = (e: React.MouseEvent, product: AthbahProduct) => {
    e.stopPropagation();
    onQuickAddProduct(product);
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1500);
  };

  return (
    <div className="relative z-10 min-h-screen bg-[#F5F3EF] pt-24 md:pt-28 pb-20">
      {/* Breadcrumb & Category Editorial Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-10 border-b border-[#0B1B3B]/12">
        <nav
          aria-label="مسار التنقل"
          className="flex flex-wrap items-center gap-2 text-xs text-[#6A6762] mb-6"
        >
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <span>/</span>
          <span className="text-[#0B1B3B] font-medium">{category.shortTitle}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-[#6A6762] mb-3">
              مجموعة عذبة · تفصيل حسب الطلب · {BRAND_INFO.shippingNote}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.38] text-[#0B1B3B] font-bold">
              {category.name}
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#5E5A54] leading-relaxed max-w-2xl">
              {category.description}
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-wrap lg:justify-end items-center gap-4 text-xs text-[#6A6762]">
            <span>{filteredProducts.length} عبايات متوفرة</span>
            <span>·</span>
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-1.5 text-[#0B1B3B] hover:text-[#1E335C] underline underline-offset-4 cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5" />
              دليل المقاسات (٥٠–٦٠ إنش)
            </button>
          </div>
        </div>

        {/* All 8 Categories Horizontal Switcher */}
        <div className="mt-8 pt-6 border-t border-[#0B1B3B]/10 flex items-center gap-2 overflow-x-auto pb-1">
          {ATHBAH_CATEGORIES.map((cat) => {
            const isCurrent = cat.slug === category.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => onNavigate({ type: 'category', slug: cat.slug })}
                className={`shrink-0 px-4 py-2 text-xs transition-colors cursor-pointer border ${
                  isCurrent
                    ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B] font-medium'
                    : 'bg-transparent text-[#0B1B3B]/80 border-[#0B1B3B]/15 hover:border-[#0B1B3B]/45 hover:text-[#0B1B3B]'
                }`}
              >
                {cat.shortTitle}
              </button>
            );
          })}
        </div>
      </section>

      {/* Filter & Sort Controls */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 border-b border-[#0B1B3B]/10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#6A6762] ml-2">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              القماش:
            </span>
            {FABRIC_FILTERS.filter(
              (f) => f.key === 'all' || availableFabricKeys.has(f.key)
            ).map((filter) => {
              const active = fabricFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setFabricFilter(filter.key)}
                  className={`px-3 py-1.5 text-xs transition-colors cursor-pointer border ${
                    active
                      ? 'border-[#0B1B3B] bg-[#0B1B3B]/8 text-[#0B1B3B] font-medium'
                      : 'border-[#0B1B3B]/12 text-[#5E5A54] hover:border-[#0B1B3B]/35 hover:text-[#0B1B3B]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {CUT_FILTERS.filter(
                (c) => c.key === 'all' || availableCutKeys.has(c.key)
              ).map((cut) => {
                const active = cutFilter === cut.key;
                return (
                  <button
                    key={cut.key}
                    type="button"
                    onClick={() => setCutFilter(cut.key)}
                    className={`px-3 py-1.5 text-xs transition-colors cursor-pointer border ${
                      active
                        ? 'border-[#0B1B3B] bg-[#0B1B3B]/8 text-[#0B1B3B] font-medium'
                        : 'border-[#0B1B3B]/12 text-[#5E5A54] hover:border-[#0B1B3B]/35 hover:text-[#0B1B3B]'
                    }`}
                  >
                    {cut.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 border-r border-[#0B1B3B]/12 pr-3">
              <label htmlFor="category-sort" className="text-xs text-[#6A6762]">
                الترتيب:
              </label>
              <select
                id="category-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="bg-transparent text-xs text-[#0B1B3B] font-medium border border-[#0B1B3B]/20 px-2.5 py-1.5 focus:outline-none focus:border-[#0B1B3B] cursor-pointer"
              >
                <option value="featured">الأبرز من عذبة</option>
                <option value="price-asc">السعر: من الأقل للأعلى</option>
                <option value="price-desc">السعر: من الأعلى للأقل</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-10">
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center border border-[#0B1B3B]/12 bg-[#ECE9E3]/50">
            <p className="font-serif text-2xl text-[#0B1B3B] font-bold">
              لا توجد عبايات مطابقة لهذا الفلتر داخل قسم {category.shortTitle}
            </p>
            <p className="mt-2 text-sm text-[#6A6762]">
              يمكنكِ إعادة ضبط الفلاتر لعرض جميع تصاميم هذا القسم.
            </p>
            <button
              type="button"
              onClick={() => {
                setFabricFilter('all');
                setCutFilter('all');
              }}
              className="mt-6 px-6 py-2.5 bg-[#0B1B3B] text-[#F5F3EF] text-xs hover:bg-[#1E335C] transition-colors cursor-pointer"
            >
              عرض جميع عبايات القسم
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAdded = justAddedId === product.id;
              const installment = Math.ceil(product.price / 4);

              return (
                <article
                  key={product.id}
                  onClick={() => onNavigate({ type: 'product', id: product.id })}
                  className="group flex flex-col cursor-pointer"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
                    <EditorialImage
                      src={product.images[0]}
                      alt={product.name}
                      fallbackTone={product.fallbackTone}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />

                    {/* Subtle Secondary Photo Reveal on Hover */}
                    {product.images[1] && (
                      <img
                        src={product.images[1]}
                        alt={`${product.shortName} — زاوية أخرى`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />
                    )}

                    {/* Top Actions: Wishlist + Quick Add */}
                    <div className="absolute top-3 inset-x-3 flex items-center justify-between z-10">
                      <button
                        type="button"
                        aria-label={isWishlisted ? 'إزالة من المفضلة' : 'إضافة للمفضلة'}
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(product.id);
                        }}
                        className="w-9 h-9 bg-[#F5F3EF]/90 backdrop-blur-sm border border-[#0B1B3B]/12 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 ${
                            isWishlisted ? 'fill-current' : ''
                          }`}
                        />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => handleQuickAdd(e, product)}
                        className={`px-3.5 py-2 text-xs font-medium backdrop-blur-sm border transition-colors cursor-pointer inline-flex items-center gap-1.5 ${
                          isAdded
                            ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B]'
                            : 'bg-[#F5F3EF]/92 text-[#0B1B3B] border-[#0B1B3B]/15 hover:bg-[#0B1B3B] hover:text-[#F5F3EF]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            أُضيفت للسلة
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5" />
                            إضافة سريعة
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Clean Editorial Product Metadata (Zero-Pill) */}
                  <div className="pt-4 flex flex-col gap-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs text-[#6A6762]">
                      <span>
                        {product.fabric} · {product.cut}
                      </span>
                      <span>{product.sku}</span>
                    </div>

                    <h2 className="font-serif text-xl sm:text-2xl text-[#0B1B3B] font-bold group-hover:text-[#1E335C] transition-colors leading-snug">
                      {product.shortName}
                    </h2>

                    <p className="text-xs text-[#5E5A54] line-clamp-2 leading-relaxed">
                      {product.name}
                    </p>

                    <div className="mt-1.5 pt-2.5 border-t border-[#0B1B3B]/10 flex items-baseline justify-between gap-2">
                      <span className="text-base font-bold text-[#0B1B3B] tabular-nums">
                        {formatSAR(product.price)}
                      </span>
                      <span className="text-[11px] text-[#6A6762]">
                        أو ٤ دفعات × {formatSAR(installment)} (تابي / تمارا)
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Editorial Styling Banner Linking to Related Guides */}
        <div className="mt-20 p-8 sm:p-10 bg-[#0B1B3B] text-[#F5F3EF] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="text-xs text-[#F5F3EF]/70 mb-2">
              دليل عذبة للتفصيل الدقيق
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold leading-snug">
              تحتاجين مساعدة في اختيار المقاس أو إضافة المرد الداخلي؟
            </h3>
            <p className="mt-2 text-sm text-[#F5F3EF]/78 leading-relaxed">
              تُفصّل كل عباية من عذبة بمقاسات من ٥٠ إلى ٦٠ إنش مع إمكانية إضافة مرد داخلي (+٤٥ ر.س) وطرحة مرفقة مجاناً.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="px-5 py-3 bg-[#F5F3EF] text-[#0B1B3B] text-xs font-medium hover:bg-[#ECE9E3] transition-colors cursor-pointer"
            >
              افتحي جدول المقاسات
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'blog' })}
              className="px-5 py-3 border border-[#F5F3EF]/35 text-[#F5F3EF] text-xs hover:bg-[#F5F3EF]/10 transition-colors cursor-pointer"
            >
              تصفحي أدلة المدونة
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
