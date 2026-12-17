import { useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_ASSETS,
  ATHBAH_BLOG_POSTS,
  ATHBAH_CATEGORIES,
  ATHBAH_FAQS,
  BRAND_INFO,
  CartItem,
  FOOTER_LINKS,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface ShowroomFooterProps {
  showHomepageSections?: boolean;
  cartItems: CartItem[];
  onNavigate: (route: AppRoute) => void;
  onOpenSizeGuide: () => void;
}

const REQUEST_EDITS = [
  'عبايات البليزر',
  'عبايات الدانتيل',
  'عبايات شتوية مخمل',
  'استشارة مقاس ومرد',
];

export function ShowroomFooter({
  showHomepageSections = true,
  cartItems,
  onNavigate,
  onOpenSizeGuide,
}: ShowroomFooterProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedEdit, setSelectedEdit] = useState(REQUEST_EDITS[0]);
  const [heightCm, setHeightCm] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(ATHBAH_FAQS[0].id);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const code = `ATH-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmedRef(code);
  };

  const previewFaqs = ATHBAH_FAQS.slice(0, 6);
  const featuredArticles = ATHBAH_BLOG_POSTS.slice(0, 3);

  return (
    <div className="relative z-10 bg-transparent">
      {showHomepageSections && (
        <>
          {/* Blog Editorial Preview Strip (Links into all 19 articles) */}
          <section
            aria-label="أدلة ومدونة عذبة"
            className="w-full bg-[#F5F3EF] py-16 sm:py-24 px-5 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12"
          >
            <div className="max-w-7xl mx-auto">
              <div className="flex flex-wrap items-end justify-between gap-4 pb-8 border-b border-[#0B1B3B]/10">
                <div>
                  <p className="text-xs text-[#6A6762]">
                    مدونة عذبة · ١٩ دليلاً ومقالاً متخصصاً
                  </p>
                  <h2 className="mt-1 font-serif text-3xl sm:text-5xl font-bold text-[#0B1B3B]">
                    دليلكِ لاختيار العباية المثالية
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'blog' })}
                  className="text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B] pb-0.5 hover:opacity-75 transition-opacity cursor-pointer"
                >
                  عرض جميع المقالات (١٩)
                </button>
              </div>

              <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredArticles.map((post) => (
                  <article
                    key={post.slug}
                    onClick={() =>
                      onNavigate({ type: 'article', slug: post.slug })
                    }
                    className="group cursor-pointer flex flex-col"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
                      <EditorialImage
                        src={post.coverImage}
                        alt={post.cleanTitle}
                        fallbackTone="from-[#EAE6DF] to-[#D4CEC4]"
                        fallbackLabel={post.topic}
                        className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                    </div>
                    <p className="mt-4 text-xs text-[#6A6762]">
                      {post.topic} &middot; {post.datePublished} &middot;{' '}
                      {post.readTimeMinutes} دقائق قراءة
                    </p>
                    <h3 className="mt-2 font-serif text-2xl font-bold text-[#0B1B3B] leading-snug group-hover:opacity-75 transition-opacity">
                      {post.cleanTitle}
                    </h3>
                    <p className="mt-2 text-sm text-[#5C5954] leading-relaxed line-clamp-2">
                      {post.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* FAQ Quick Preview + Sizing Concierge Form */}
          <section
            id="book-fitting"
            aria-label="الأسئلة الشائعة واستشارة المقاس"
            className="w-full bg-transparent py-16 sm:py-28 px-5 sm:px-10 lg:px-16 border-b border-[#0B1B3B]/12"
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-14 lg:gap-16 items-start">
              {/* Right Column (RTL Start): Top FAQs Accordion */}
              <div className="lg:col-span-6">
                <p className="text-xs text-[#6A6762]">
                  كل ما تريدين معرفته عن عذبة
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-5xl font-bold text-[#0B1B3B]">
                  الأسئلة الشائعة
                </h2>

                <div className="mt-6 sm:mt-8 divide-y divide-[#0B1B3B]/12 border-t border-b border-[#0B1B3B]/12">
                  {previewFaqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id} className="py-3 sm:py-4">
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFaqId(isOpen ? null : faq.id)
                          }
                          aria-expanded={isOpen}
                          className="w-full min-h-[44px] sm:min-h-0 flex items-center justify-between gap-4 text-right cursor-pointer"
                        >
                          <span className="text-sm sm:text-base font-semibold text-[#111622]">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-[#0B1B3B] shrink-0 transition-transform duration-300 ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="pt-3 text-sm text-[#5C5954] leading-relaxed">
                            <p>{faq.answer}</p>
                            {faq.relatedArticleSlug && (
                              <button
                                type="button"
                                onClick={() =>
                                  onNavigate({
                                    type: 'article',
                                    slug: faq.relatedArticleSlug!,
                                  })
                                }
                                className="mt-2 text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B]/40 pb-0.5 hover:border-[#0B1B3B] cursor-pointer"
                              >
                                اقرئي الدليل الكامل
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => onNavigate({ type: 'static', slug: 'faq' })}
                    className="text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B] pb-0.5 cursor-pointer"
                  >
                    عرض جميع الأسئلة الشائعة (٢٥ سؤالاً)
                  </button>
                  <button
                    type="button"
                    onClick={onOpenSizeGuide}
                    className="text-xs text-[#6A6762] hover:text-[#0B1B3B] cursor-pointer"
                  >
                    فتح جدول المقاسات التفصيلي
                  </button>
                </div>
              </div>

              {/* Left Column (RTL End): Sizing & Custom Order Concierge Form */}
              <div className="lg:col-span-6 bg-[#FAF9F6] border border-[#0B1B3B]/12 p-5 sm:p-10">
                <p className="text-xs text-[#6A6762]">
                  مساعدة اختيار المقاس والتفصيل
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#0B1B3B]">
                  اطلبي استشارة مقاسكِ
                </h3>
                <p className="mt-2 text-sm text-[#5C5954] leading-relaxed">
                  محتارة بين طولين أو بين الكريب الملكي والندى الكوري؟ أرسلي
                  طولكِ وتفصيلكِ المفضّل وسيتواصل معكِ فريق عذبة فوراً.
                </p>

                {confirmedRef ? (
                  <div className="mt-8 p-6 bg-[#F5F3EF] border border-[#0B1B3B]/15">
                    <div className="w-10 h-10 rounded-full bg-[#0B1B3B] text-[#F5F3EF] flex items-center justify-center">
                      <Check className="w-4 h-4" />
                    </div>
                    <p className="mt-4 text-xs text-[#6A6762] tabular-nums">
                      تم استلام طلب الاستشارة · رقم المرجع {confirmedRef}
                    </p>
                    <h4 className="mt-1 font-serif text-2xl font-bold text-[#0B1B3B]">
                      أهلاً بكِ يا {name || 'غاليتنا'}
                    </h4>
                    <p className="mt-2 text-sm text-[#5C5954] leading-relaxed">
                      سيتواصل معكِ فريق خدمة عميلات عذبة على الرقم{' '}
                      <span className="font-semibold text-[#0B1B3B]" dir="ltr">
                        {phone}
                      </span>{' '}
                      لمساعدتكِ في اختيار المقاس المثالي لتشكيلة {selectedEdit}.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedRef(null);
                        setName('');
                        setPhone('');
                        setHeightCm('');
                        setNotes('');
                      }}
                      className="mt-5 text-xs font-semibold text-[#0B1B3B] border-b border-[#0B1B3B] pb-0.5 cursor-pointer"
                    >
                      إرسال استشارة جديدة
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-6">
                    {cartItems.length > 0 && (
                      <div className="px-4 py-3 bg-[#ECE9E3] border border-[#0B1B3B]/10 text-xs text-[#5C5954]">
                        لديكِ{' '}
                        <span className="font-semibold text-[#0B1B3B] tabular-nums">
                          {cartItems.reduce((s, i) => s + i.quantity, 0)} قطع
                        </span>{' '}
                        في سلتكِ — سيراجعها فريقنا مع استشارتكِ تلقائياً.
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="block">
                        <span className="block text-xs text-[#6A6762] mb-1.5">
                          الاسم الكريم
                        </span>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="مثال: سارة العتيبي"
                          className="w-full py-2.5 bg-transparent border-0 border-b border-[#0B1B3B]/25 text-base sm:text-sm text-[#111622] focus:outline-none focus:border-[#0B1B3B]"
                        />
                      </label>

                      <label className="block">
                        <span className="block text-xs text-[#6A6762] mb-1.5">
                          رقم الجوال (واتساب)
                        </span>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="05XXXXXXXX"
                          dir="ltr"
                          className="w-full py-2.5 bg-transparent border-0 border-b border-[#0B1B3B]/25 text-base sm:text-sm text-[#111622] text-right focus:outline-none focus:border-[#0B1B3B]"
                        />
                      </label>
                    </div>

                    <div>
                      <span className="block text-xs text-[#6A6762] mb-2.5">
                        نوع الاستشارة أو التشكيلة
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {REQUEST_EDITS.map((item) => {
                          const active = selectedEdit === item;
                          return (
                            <button
                              key={item}
                              type="button"
                              onClick={() => setSelectedEdit(item)}
                              className={`min-h-[40px] sm:min-h-0 px-4 py-2 rounded-full text-xs border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B]'
                                  : 'bg-transparent text-[#111622] border-[#0B1B3B]/20 hover:border-[#0B1B3B]'
                              }`}
                            >
                              {item}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                      <label className="block sm:col-span-1">
                        <span className="block text-xs text-[#6A6762] mb-1.5">
                          طولكِ بالسنتيمتر
                        </span>
                        <input
                          type="text"
                          value={heightCm}
                          onChange={(e) => setHeightCm(e.target.value)}
                          placeholder="مثال: 162 سم"
                          className="w-full py-2.5 bg-transparent border-0 border-b border-[#0B1B3B]/25 text-base sm:text-sm text-[#111622] focus:outline-none focus:border-[#0B1B3B]"
                        />
                      </label>

                      <label className="block sm:col-span-2">
                        <span className="block text-xs text-[#6A6762] mb-1.5">
                          ملاحظات القصة أو إضافة المرد الداخلي
                        </span>
                        <input
                          type="text"
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder="مثال: أرتدي حذاء مسطح، أرغب بإضافة مرد..."
                          className="w-full py-2.5 bg-transparent border-0 border-b border-[#0B1B3B]/25 text-base sm:text-sm text-[#111622] focus:outline-none focus:border-[#0B1B3B]"
                        />
                      </label>
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#6A6762]">
                        دعم على مدار الساعة · شحن مجاني لجميع مدن المملكة
                      </span>
                      <button
                        type="submit"
                        className="w-full sm:w-auto px-7 py-3.5 sm:py-3 rounded-full bg-[#0B1B3B] text-[#F5F3EF] text-xs font-semibold hover:bg-[#142B59] transition-colors cursor-pointer"
                      >
                        إرسال طلب الاستشارة
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </section>
        </>
      )}

      {/* Trust Guarantees Strip */}
      <div className="w-full bg-[#ECE9E3] border-t border-[#0B1B3B]/10 py-8 px-6 sm:px-10 lg:px-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-right">
          <div>
            <p className="text-sm font-semibold text-[#0B1B3B]">
              شحن مجاني لجميع مدن المملكة
            </p>
            <p className="mt-1 text-xs text-[#6A6762]">
              اختاري شركة الشحن المناسبة لكِ عند إتمام الطلب (٣ إلى ١٠ أيام)
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0B1B3B]">
              خامة مختارة وخياطة متقنة
            </p>
            <p className="mt-1 text-xs text-[#6A6762]">
              كريب ملكي، ندى كوري، ومخمل فاخر — كل عباية تُفصّل على طولكِ مع طرحة مرفقة
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold text-[#0B1B3B]">
              دفع مرن ودعم متواصل 24/7
            </p>
            <p className="mt-1 text-xs text-[#6A6762]">
              مدى · Apple Pay · البطاقة الائتمانية · تقسيط تابي وتمارا بدون فوائد
            </p>
          </div>
        </div>
      </div>

      {/* Deep Midnight Navy Brand Footer with ALL 8 Footer Links from MIGRATION_BRIEF.md */}
      <footer className="w-full bg-[#0B1B3B] text-[#F5F3EF] pt-16 sm:pt-20 pb-12 px-6 sm:px-10 lg:px-16 border-t border-[#F5F3EF]/12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-[#F5F3EF]/14">
            {/* Brand Logo & Story */}
            <div className="md:col-span-4">
              <button
                type="button"
                onClick={() => onNavigate({ type: 'home' })}
                aria-label="عذبة — الصفحة الرئيسية"
                className="inline-flex items-center cursor-pointer hover:opacity-85 transition-opacity -my-4"
              >
                <img
                  src={ATHBAH_ASSETS.logoLight}
                  alt="شعار عذبة"
                  loading="lazy"
                  decoding="async"
                  className="h-28 sm:h-32 w-auto object-contain"
                />
              </button>
              <p className="mt-5 text-sm text-[#F5F3EF]/75 max-w-sm leading-relaxed">
                {BRAND_INFO.description}
              </p>
            </div>

            {/* Categories Column (All 8 Category Pages) */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#F5F3EF]/50 mb-4">
                أقسام العبايات
              </p>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                {ATHBAH_CATEGORIES.map((cat) => (
                  <button
                    key={cat.slug}
                    type="button"
                    onClick={() =>
                      onNavigate({ type: 'category', slug: cat.slug })
                    }
                    className="py-1 sm:py-0 text-right text-xs text-[#F5F3EF]/78 hover:text-[#F5F3EF] transition-colors cursor-pointer w-fit"
                  >
                    {cat.shortTitle}
                  </button>
                ))}
              </div>
            </div>

            {/* Required 8 Footer Links from MIGRATION_BRIEF.md */}
            <div className="md:col-span-4">
              <p className="text-xs font-semibold text-[#F5F3EF]/50 mb-4">
                روابط تهمّكِ
              </p>
              <div className="grid grid-cols-2 gap-y-2.5 gap-x-4">
                {FOOTER_LINKS.map((link, idx) => (
                  <button
                    key={`${link.label}-${idx}`}
                    type="button"
                    onClick={() => onNavigate(link.route)}
                    className="py-1 sm:py-0 text-right text-xs text-[#F5F3EF]/78 hover:text-[#F5F3EF] transition-colors cursor-pointer w-fit"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F5F3EF]/55 text-center sm:text-right">
            <p>© ٢٠٢٦ عذبة للعبايات (Athbah Abaya) — جميع الحقوق محفوظة</p>
            <p>مدى · Apple Pay · تابي · تمارا · الشحن مجاني داخل المملكة</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
