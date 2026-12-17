import { useMemo } from 'react';
import { ArrowLeft, ArrowRight, Ruler } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_BLOG_POSTS,
  ATHBAH_SIZE_CHART,
  AthbahProduct,
  formatSAR,
  getBlogPostBySlug,
  getProductById,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface BlogArticlePageProps {
  slug: string;
  onNavigate: (route: AppRoute) => void;
  onOpenSizeGuide: () => void;
}

function renderArticleBody(rawContent: string) {
  const lines = rawContent
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  return lines.map((line, idx) => {
    const isBullet = /^[•\-–✓✔▪]/.test(line);
    const isHeading =
      line.length < 88 &&
      (line.endsWith('؟') ||
        line.endsWith(':') ||
        /^(أولاً|ثانياً|ثالثاً|رابعاً|خامساً|\d+[-.)])/.test(line) ||
        (!line.includes('.') && line.length < 56));

    if (isBullet) {
      return (
        <li
          key={idx}
          className="text-sm sm:text-base text-[#3A3733] leading-[1.95] mr-5 list-disc"
        >
          {line.replace(/^[•\-–✓✔▪]\s*/, '')}
        </li>
      );
    }

    if (isHeading) {
      return (
        <h2
          key={idx}
          className="font-serif text-2xl sm:text-[1.7rem] font-bold text-[#0B1B3B] pt-6 first:pt-0 leading-snug"
        >
          {line}
        </h2>
      );
    }

    return (
      <p
        key={idx}
        className="text-sm sm:text-base text-[#3A3733] leading-[2]"
      >
        {line}
      </p>
    );
  });
}

export function BlogArticlePage({
  slug,
  onNavigate,
  onOpenSizeGuide,
}: BlogArticlePageProps) {
  const post = getBlogPostBySlug(slug) ?? ATHBAH_BLOG_POSTS[0];

  const currentIndex = ATHBAH_BLOG_POSTS.findIndex((p) => p.slug === post.slug);
  const prevPost =
    currentIndex > 0 ? ATHBAH_BLOG_POSTS[currentIndex - 1] : null;
  const nextPost =
    currentIndex < ATHBAH_BLOG_POSTS.length - 1
      ? ATHBAH_BLOG_POSTS[currentIndex + 1]
      : null;

  const mentionedProducts = useMemo(() => {
    return post.mentionedProductIds
      .map((id) => getProductById(id))
      .filter((p): p is AthbahProduct => Boolean(p));
  }, [post.mentionedProductIds]);

  const relatedArticles = useMemo(() => {
    return ATHBAH_BLOG_POSTS.filter((p) => p.slug !== post.slug)
      .sort((a, b) =>
        a.topic === post.topic ? -1 : b.topic === post.topic ? 1 : 0
      )
      .slice(0, 3);
  }, [post]);

  return (
    <div className="relative z-10 min-h-screen bg-[#F5F3EF] pt-24 md:pt-28 pb-24">
      <article className="max-w-4xl mx-auto px-5 sm:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار المقال"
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
          <button
            type="button"
            onClick={() => onNavigate({ type: 'blog' })}
            className="hover:text-[#0B1B3B] transition-colors cursor-pointer"
          >
            المدونة
          </button>
          <span>/</span>
          <span className="text-[#0B1B3B] font-medium">{post.topic}</span>
        </nav>

        {/* Article Header */}
        <header className="pb-8 border-b border-[#0B1B3B]/12">
          <p className="text-xs text-[#6A6762] mb-3">
            {post.topic} · {post.datePublished} · {post.readTimeMinutes} دقائق
            قراءة
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-[#0B1B3B] leading-[1.38]">
            {post.cleanTitle}
          </h1>
          <p className="mt-4 text-sm sm:text-base text-[#5E5A54] leading-relaxed">
            {post.description}
          </p>
        </header>

        {/* Cover Photograph */}
        <div className="my-8 aspect-[16/10] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
          <EditorialImage
            src={post.coverImage}
            alt={post.cleanTitle}
            className="w-full h-full object-cover object-top"
          />
        </div>

        {/* Full Verbatim Arabic Article Content */}
        <div className="space-y-4">{renderArticleBody(post.content)}</div>

        {/* Interactive Size Chart Table Embedded on the Size Guide Article */}
        {post.slug === 'abaya-size-by-height-guide' && (
          <section className="my-12 p-6 sm:p-8 bg-[#ECE9E3]/65 border border-[#0B1B3B]/12">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
              <div>
                <h3 className="font-serif text-2xl font-bold text-[#0B1B3B]">
                  جدول مقاسات عبايات عذبة الرسمي (٥٠ – ٦٠ إنش)
                </h3>
                <p className="text-xs text-[#5E5A54] mt-1">
                  جميع القياسات بالإنش مقابل طول الجسم بالسنتيمتر
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="inline-flex items-center gap-1.5 text-xs text-[#0B1B3B] underline underline-offset-4 cursor-pointer"
              >
                <Ruler className="w-3.5 h-3.5" />
                طريقة أخذ المقاس بدقة
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-xs sm:text-sm text-right border-collapse">
                <thead>
                  <tr className="border-b border-[#0B1B3B]/20 text-[#0B1B3B]">
                    <th className="py-2.5 px-3 font-semibold">المقاس</th>
                    <th className="py-2.5 px-3 font-semibold">الطول المناسب</th>
                    <th className="py-2.5 px-3 font-semibold">طول العباية</th>
                    <th className="py-2.5 px-3 font-semibold">العرض</th>
                    <th className="py-2.5 px-3 font-semibold">طول الكم</th>
                    <th className="py-2.5 px-3 font-semibold">الكتف</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#0B1B3B]/10 tabular-nums text-[#3A3733]">
                  {ATHBAH_SIZE_CHART.map((row) => (
                    <tr key={row.size} className="hover:bg-[#0B1B3B]/5">
                      <td className="py-2.5 px-3 font-bold text-[#0B1B3B]">
                        {row.size}
                      </td>
                      <td className="py-2.5 px-3">{row.heightRange}</td>
                      <td className="py-2.5 px-3">{row.length} إنش</td>
                      <td className="py-2.5 px-3">{row.width} إنش</td>
                      <td className="py-2.5 px-3">{row.sleeve} إنش</td>
                      <td className="py-2.5 px-3">{row.shoulder} إنش</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Mentioned Products from this Guide */}
        {mentionedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#0B1B3B]/12">
            <div className="flex items-end justify-between mb-6">
              <div>
                <p className="text-xs text-[#6A6762] mb-1">
                  تسوقي مباشرة من المقال
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#0B1B3B]">
                  العبايات المذكورة في هذا الدليل
                </h2>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate({ type: 'category', slug: 'abayas' })
                }
                className="text-xs text-[#0B1B3B] underline underline-offset-4 cursor-pointer"
              >
                جميع العبايات
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-5">
              {mentionedProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() =>
                    onNavigate({ type: 'product', id: product.id })
                  }
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
                    <EditorialImage
                      src={product.images[0]}
                      alt={product.name}
                      fallbackTone={product.fallbackTone}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                  <div className="pt-3 flex flex-col gap-0.5">
                    <span className="text-[11px] text-[#6A6762]">
                      {product.fabric}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-[#0B1B3B] group-hover:text-[#1E335C]">
                      {product.shortName}
                    </h3>
                    <span className="text-xs font-semibold text-[#0B1B3B] tabular-nums">
                      {formatSAR(product.price)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Article Navigation */}
        <nav
          aria-label="التنقل بين المقالات"
          className="mt-14 pt-8 border-t border-[#0B1B3B]/12 grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prevPost ? (
            <button
              type="button"
              onClick={() =>
                onNavigate({ type: 'article', slug: prevPost.slug })
              }
              className="p-5 border border-[#0B1B3B]/14 text-right hover:border-[#0B1B3B] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6A6762] mb-1.5">
                <ArrowRight className="w-3.5 h-3.5" />
                المقال السابق
              </span>
              <span className="block font-serif text-lg font-bold text-[#0B1B3B] leading-snug">
                {prevPost.cleanTitle}
              </span>
            </button>
          ) : (
            <div />
          )}

          {nextPost ? (
            <button
              type="button"
              onClick={() =>
                onNavigate({ type: 'article', slug: nextPost.slug })
              }
              className="p-5 border border-[#0B1B3B]/14 text-left hover:border-[#0B1B3B] transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6A6762] mb-1.5">
                المقال التالي
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
              <span className="block font-serif text-lg font-bold text-[#0B1B3B] leading-snug">
                {nextPost.cleanTitle}
              </span>
            </button>
          ) : (
            <div />
          )}
        </nav>
      </article>

      {/* More from the Blog */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 mt-20 pt-12 border-t border-[#0B1B3B]/12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs text-[#6A6762] mb-1">واصلي القراءة</p>
            <h2 className="font-serif text-3xl font-bold text-[#0B1B3B]">
              أدلة أخرى من مدونة عذبة
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate({ type: 'blog' })}
            className="text-xs text-[#0B1B3B] underline underline-offset-4 cursor-pointer"
          >
            عرض كل المقالات (١٩)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {relatedArticles.map((art) => (
            <div
              key={art.slug}
              onClick={() => onNavigate({ type: 'article', slug: art.slug })}
              className="group cursor-pointer flex flex-col"
            >
              <div className="aspect-[4/3] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
                <EditorialImage
                  src={art.coverImage}
                  alt={art.cleanTitle}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-3.5 flex flex-col gap-1.5">
                <span className="text-[11px] text-[#6A6762]">
                  {art.topic} · {art.datePublished}
                </span>
                <h3 className="font-serif text-xl font-bold text-[#0B1B3B] group-hover:text-[#1E335C] leading-snug">
                  {art.cleanTitle}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
