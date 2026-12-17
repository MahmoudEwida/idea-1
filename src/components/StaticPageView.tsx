import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Ruler,
  Search,
} from 'lucide-react';
import {
  AppRoute,
  ATHBAH_FAQS,
  ATHBAH_STATIC_PAGES,
  BRAND_INFO,
  StaticPageSlug,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface StaticPageViewProps {
  slug: StaticPageSlug;
  onNavigate: (route: AppRoute) => void;
  onOpenSizeGuide: () => void;
}

const STATIC_SIDEBAR_ORDER: StaticPageSlug[] = [
  'about',
  'order-policy',
  'return-policy',
  'care-instructions',
  'faq',
];

function renderFormattedContent(rawContent: string) {
  const blocks = rawContent
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);

  return blocks.map((line, idx) => {
    const isShortHeading =
      line.length < 70 &&
      (line.endsWith('؟') ||
        line.endsWith(':') ||
        /^(أولاً|ثانياً|ثالثاً|رابعاً|خامساً|\d+[-.)])/.test(line) ||
        (!line.includes('.') && !line.includes('،') && line.length < 48));

    const isBullet = /^[•\-–✓✔▪]/.test(line);

    if (isBullet) {
      return (
        <li
          key={idx}
          className="text-sm sm:text-base text-[#3F3C37] leading-[1.9] mr-5 list-disc"
        >
          {line.replace(/^[•\-–✓✔▪]\s*/, '')}
        </li>
      );
    }

    if (isShortHeading) {
      return (
        <h2
          key={idx}
          className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B3B] pt-5 first:pt-0 leading-snug"
        >
          {line}
        </h2>
      );
    }

    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-[#3F3C37] leading-[1.95]"
      >
        {line}
      </p>
    );
  });
}

export function StaticPageView({
  slug,
  onNavigate,
  onOpenSizeGuide,
}: StaticPageViewProps) {
  const page = ATHBAH_STATIC_PAGES[slug] ?? ATHBAH_STATIC_PAGES.about;
  const [faqQuery, setFaqQuery] = useState('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(ATHBAH_FAQS[0].id);

  const filteredFaqs = useMemo(() => {
    const q = faqQuery.trim();
    if (!q) return ATHBAH_FAQS;
    return ATHBAH_FAQS.filter(
      (item) => item.question.includes(q) || item.answer.includes(q)
    );
  }, [faqQuery]);

  return (
    <div className="relative z-10 min-h-screen bg-[#F5F3EF] pt-24 md:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار الصفحة"
          className="flex items-center gap-2 text-xs text-[#6A6762] mb-6"
        >
          <button
            type="button"
            onClick={() => onNavigate({ type: 'home' })}
            className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
          >
            الرئيسية
          </button>
          <span>/</span>
          <span className="text-[#0B1B3B] font-medium">{page.title}</span>
        </nav>

        {/* Page Header */}
        <div className="pb-10 border-b border-[#0B1B3B]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs text-[#6A6762] mb-3">
              {BRAND_INFO.nameAr} · {page.subtitle}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#0B1B3B] font-bold leading-[1.38]">
              {page.title}
            </h1>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              type="button"
              onClick={onOpenSizeGuide}
              className="inline-flex items-center gap-2 text-xs text-[#0B1B3B] border border-[#0B1B3B]/20 px-4 py-2.5 hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
            >
              <Ruler className="w-3.5 h-3.5" />
              جدول المقاسات (٥٠–٦٠ إنش)
            </button>
          </div>
        </div>

        {/* Content + Sticky Navigation Sidebar */}
        <div className="pt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Sticky Info Navigation Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="border border-[#0B1B3B]/12 bg-[#ECE9E3]/55 p-6">
              <p className="text-xs text-[#6A6762] mb-4">صفحات عذبة التعريفية</p>
              <nav className="flex flex-col divide-y divide-[#0B1B3B]/10">
                {STATIC_SIDEBAR_ORDER.map((itemSlug) => {
                  const item = ATHBAH_STATIC_PAGES[itemSlug];
                  const active = itemSlug === slug;
                  return (
                    <button
                      key={itemSlug}
                      type="button"
                      onClick={() =>
                        onNavigate({ type: 'static', slug: itemSlug })
                      }
                      className={`py-3 text-right text-sm flex items-center justify-between transition-colors cursor-pointer ${
                        active
                          ? 'text-[#0B1B3B] font-bold'
                          : 'text-[#5E5A54] hover:text-[#0B1B3B]'
                      }`}
                    >
                      <span>{item.title}</span>
                      {active && <span className="text-xs">←</span>}
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'blog' })}
                  className="py-3 text-right text-sm text-[#5E5A54] hover:text-[#0B1B3B] flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>مدونة عذبة (١٩ مقالاً)</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              </nav>
            </div>

            <div className="overflow-hidden border border-[#0B1B3B]/10 aspect-[4/5] bg-[#ECE9E3] hidden lg:block">
              <EditorialImage
                src={page.heroImage}
                alt={page.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </aside>

          {/* Main Verbatim Content Column */}
          <article className="lg:col-span-8">
            {slug === 'faq' ? (
              <div>
                <p className="text-sm sm:text-base text-[#4A4742] leading-relaxed mb-8">
                  إجابات واضحة ومباشرة على أكثر الأسئلة شيوعاً حول التفصيل على
                  المقاس، اختيار الأقمشة، الشحن المجاني، الدفع بالتقسيط، وإضافة
                  المرد الداخلي في عذبة.
                </p>

                {/* Live FAQ Search */}
                <div className="relative mb-8">
                  <Search className="w-4 h-4 text-[#6A6762] absolute right-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="search"
                    value={faqQuery}
                    onChange={(e) => setFaqQuery(e.target.value)}
                    placeholder="ابحثي في الأسئلة الشائعة (مثال: المقاس، المرد، الشحن، تابي، المخمل)..."
                    className="w-full pr-11 pl-4 py-3.5 bg-[#ECE9E3]/60 border border-[#0B1B3B]/15 text-sm text-[#0B1B3B] placeholder:text-[#6A6762] focus:outline-none focus:border-[#0B1B3B]"
                  />
                </div>

                <p className="text-xs text-[#6A6762] mb-4">
                  عرض {filteredFaqs.length} من أصل {ATHBAH_FAQS.length} سؤالاً
                </p>

                <div className="divide-y divide-[#0B1B3B]/12 border-y border-[#0B1B3B]/12">
                  {filteredFaqs.map((item, idx) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div key={item.id} className="py-4">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqId(isOpen ? null : item.id)
                          }
                          className="w-full flex items-start justify-between gap-4 text-right cursor-pointer"
                        >
                          <span className="font-serif text-lg sm:text-xl font-bold text-[#0B1B3B] leading-snug">
                            <span className="text-xs font-sans font-normal text-[#6A6762] ml-2 tabular-nums">
                              {String(idx + 1).padStart(2, '0')}
                            </span>
                            {item.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0B1B3B] shrink-0 mt-1.5 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="mt-3 pr-7 space-y-3">
                            <p className="text-sm sm:text-base text-[#3F3C37] leading-[1.9]">
                              {item.answer}
                            </p>
                            {item.relatedArticleSlug && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    type: 'article',
                                    slug: item.relatedArticleSlug!,
                                  })
                                }
                                className="inline-flex items-center gap-1.5 text-xs text-[#0B1B3B] font-medium underline underline-offset-4 hover:text-[#1E335C] cursor-pointer"
                              >
                                اقرئي الدليل المفصّل في المدونة
                                <ArrowLeft className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {renderFormattedContent(page.content)}
              </div>
            )}

            {/* Bottom Call to Action */}
            <div className="mt-14 p-7 sm:p-9 bg-[#0B1B3B] text-[#F5F3EF] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div>
                <p className="text-xs text-[#F5F3EF]/70 mb-1.5">
                  جاهزة لاختيار عبايتكِ؟
                </p>
                <h3 className="font-serif text-2xl font-bold">
                  استكشفي تشكيلة عذبة المصنوعة على طولكِ
                </h3>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ type: 'category', slug: 'best-sellers' })
                  }
                  className="px-5 py-3 bg-[#F5F3EF] text-[#0B1B3B] text-xs font-medium hover:bg-[#ECE9E3] transition-colors cursor-pointer"
                >
                  الأكثر مبيعاً
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({ type: 'category', slug: 'abayas' })
                  }
                  className="px-5 py-3 border border-[#F5F3EF]/35 text-[#F5F3EF] text-xs hover:bg-[#F5F3EF]/10 transition-colors cursor-pointer"
                >
                  جميع العبايات
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
