import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_BLOG_POSTS,
  BRAND_INFO,
} from '../data/athbahData';
import { EditorialImage } from './EditorialImage';

interface BlogIndexPageProps {
  onNavigate: (route: AppRoute) => void;
}

export function BlogIndexPage({ onNavigate }: BlogIndexPageProps) {
  const [selectedTopic, setSelectedTopic] = useState<string>('الكل');
  const [query, setQuery] = useState('');

  const topics = useMemo(() => {
    const unique = Array.from(new Set(ATHBAH_BLOG_POSTS.map((p) => p.topic)));
    return ['الكل', ...unique];
  }, []);

  const filteredPosts = useMemo(() => {
    const q = query.trim();
    return ATHBAH_BLOG_POSTS.filter((post) => {
      if (selectedTopic !== 'الكل' && post.topic !== selectedTopic) {
        return false;
      }
      if (!q) return true;
      return (
        post.cleanTitle.includes(q) ||
        post.title.includes(q) ||
        post.description.includes(q) ||
        post.topic.includes(q)
      );
    });
  }, [selectedTopic, query]);

  const featuredPost =
    selectedTopic === 'الكل' && !query.trim() ? filteredPosts[0] : null;
  const gridPosts = featuredPost ? filteredPosts.slice(1) : filteredPosts;

  return (
    <div className="relative z-10 min-h-screen bg-[#F5F3EF] pt-24 md:pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        {/* Breadcrumb */}
        <nav
          aria-label="مسار المدونة"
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
          <span className="text-[#0B1B3B] font-medium">مدونة عذبة</span>
        </nav>

        {/* Blog Editorial Header */}
        <div className="pb-10 border-b border-[#0B1B3B]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs text-[#6A6762] mb-3">
              موسوعة {BRAND_INFO.nameAr} للعبايات · {ATHBAH_BLOG_POSTS.length} مقالاً ودليلاً متكاملاً
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] text-[#0B1B3B] font-bold leading-[1.38]">
              مدونة عذبة للأناقة والخامات
            </h1>
            <p className="mt-4 text-sm sm:text-base text-[#5E5A54] leading-relaxed max-w-2xl">
              أدلة شاملة لاختيار قماش العباية المناسب، معرفة مقاسكِ الدقيق حسب الطول،
              الفرق بين القصّات، العناية بالسواد الفاحم، وتنسيق عبايات الدوام والمناسبات.
            </p>
          </div>

          <div className="lg:col-span-5">
            <div className="relative">
              <Search className="w-4 h-4 text-[#6A6762] absolute right-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحثي في ١٩ مقالاً (كريب ملكي، مقاس، غسيل، بليزر، دانتيل)..."
                className="w-full pr-11 pl-4 py-3 bg-[#ECE9E3]/65 border border-[#0B1B3B]/15 text-sm text-[#0B1B3B] placeholder:text-[#6A6762] focus:outline-none focus:border-[#0B1B3B]"
              />
            </div>
          </div>
        </div>

        {/* Topic Filter Strip */}
        <div className="py-6 border-b border-[#0B1B3B]/10 flex items-center gap-2 overflow-x-auto">
          {topics.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedTopic(topic)}
                className={`shrink-0 px-3.5 py-2 text-xs border transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0B1B3B] text-[#F5F3EF] border-[#0B1B3B] font-medium'
                    : 'bg-transparent text-[#0B1B3B]/80 border-[#0B1B3B]/14 hover:border-[#0B1B3B]/40 hover:text-[#0B1B3B]'
                }`}
              >
                {topic}
              </button>
            );
          })}
        </div>

        {/* Featured Lead Article */}
        {featuredPost && (
          <article
            onClick={() =>
              onNavigate({ type: 'article', slug: featuredPost.slug })
            }
            className="mt-10 pb-12 border-b border-[#0B1B3B]/12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center cursor-pointer group"
          >
            <div className="lg:col-span-6 aspect-[4/3] overflow-hidden bg-[#ECE9E3] border border-[#0B1B3B]/10">
              <EditorialImage
                src={featuredPost.coverImage}
                alt={featuredPost.cleanTitle}
                className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <p className="text-xs text-[#6A6762]">
                دليل مميّز · {featuredPost.topic} · {featuredPost.datePublished} ·{' '}
                {featuredPost.readTimeMinutes} دقائق قراءة
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#0B1B3B] group-hover:text-[#1E335C] transition-colors leading-snug">
                {featuredPost.cleanTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5E5A54] leading-relaxed">
                {featuredPost.description}
              </p>
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#0B1B3B] pt-2">
                اقرئي المقال الكامل
                <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
              </span>
            </div>
          </article>
        )}

        {/* All Articles Grid */}
        {filteredPosts.length === 0 ? (
          <div className="my-16 py-16 text-center border border-[#0B1B3B]/12 bg-[#ECE9E3]/45">
            <p className="font-serif text-2xl font-bold text-[#0B1B3B]">
              لم نجد مقالات مطابقة لبحثكِ
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedTopic('الكل');
                setQuery('');
              }}
              className="mt-5 px-5 py-2.5 bg-[#0B1B3B] text-[#F5F3EF] text-xs cursor-pointer"
            >
              عرض جميع المقالات ({ATHBAH_BLOG_POSTS.length})
            </button>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
            {gridPosts.map((post) => (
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
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="pt-4 flex flex-col gap-2 flex-1">
                  <p className="text-[11px] text-[#6A6762]">
                    {post.topic} · {post.datePublished} · {post.readTimeMinutes}{' '}
                    دقائق
                  </p>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B1B3B] group-hover:text-[#1E335C] transition-colors leading-snug">
                    {post.cleanTitle}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5E5A54] leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                  <span className="mt-auto pt-3 inline-flex items-center gap-1.5 text-xs font-medium text-[#0B1B3B]">
                    اقرئي الدليل
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
