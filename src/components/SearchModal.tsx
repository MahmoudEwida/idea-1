import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, Search, X } from 'lucide-react';
import {
  AppRoute,
  ATHBAH_BLOG_POSTS,
  ATHBAH_CATEGORIES,
  ATHBAH_PRODUCTS,
  formatSAR,
  LUXURY_EASE,
} from '../data/athbahData';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: AppRoute) => void;
}

const SUGGESTED_QUERIES = [
  'بليزر',
  'مخمل',
  'دانتيل',
  'ندى كوري',
  'كريب ملكي',
  'مقاس',
  'مرد داخلي',
];

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const q = query.trim();

  const matchingProducts = useMemo(() => {
    if (!q) return ATHBAH_PRODUCTS.slice(0, 4);
    return ATHBAH_PRODUCTS.filter(
      (p) =>
        p.name.includes(q) ||
        p.shortName.includes(q) ||
        p.fabric.includes(q) ||
        p.cut.includes(q) ||
        p.description.includes(q) ||
        p.sku.toLowerCase().includes(q.toLowerCase())
    );
  }, [q]);

  const matchingCategories = useMemo(() => {
    if (!q) return ATHBAH_CATEGORIES.slice(0, 4);
    return ATHBAH_CATEGORIES.filter(
      (c) =>
        c.name.includes(q) ||
        c.shortTitle.includes(q) ||
        c.description.includes(q)
    );
  }, [q]);

  const matchingArticles = useMemo(() => {
    if (!q) return ATHBAH_BLOG_POSTS.slice(0, 3);
    return ATHBAH_BLOG_POSTS.filter(
      (b) =>
        b.cleanTitle.includes(q) ||
        b.title.includes(q) ||
        b.description.includes(q) ||
        b.topic.includes(q)
    ).slice(0, 5);
  }, [q]);

  const handleGo = (route: AppRoute) => {
    onClose();
    setQuery('');
    onNavigate(route);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-[85] bg-[#0B1B3B]/50 backdrop-blur-[5px]"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="البحث في متجر عذبة"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed top-6 sm:top-12 left-1/2 -translate-x-1/2 z-[95] w-[calc(100%-1.5rem)] max-w-3xl max-h-[85vh] bg-[#F5F3EF] border border-[#0B1B3B]/15 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Search Input Header */}
            <div className="p-4 sm:p-5 border-b border-[#0B1B3B]/12 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#0B1B3B] shrink-0" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحثي عن عباية، قماش، قسم، أو دليل من المدونة..."
                className="flex-1 bg-transparent text-base text-[#0B1B3B] placeholder:text-[#6A6762] focus:outline-none"
              />
              <button
                type="button"
                aria-label="إغلاق البحث"
                onClick={onClose}
                className="w-8 h-8 flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B]/8 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick Suggestions */}
            <div className="px-5 py-3 border-b border-[#0B1B3B]/10 flex flex-wrap items-center gap-2 bg-[#ECE9E3]/50">
              <span className="text-[11px] text-[#6A6762] ml-1">بحث سريع:</span>
              {SUGGESTED_QUERIES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-2.5 py-1 text-xs border border-[#0B1B3B]/15 text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                >
                  {term}
                </button>
              ))}
            </div>

            {/* Results Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-7">
              {/* Products */}
              <div>
                <p className="text-xs text-[#6A6762] mb-3">
                  {q ? `العبايات المطابقة (${matchingProducts.length})` : 'أبرز عبايات عذبة'}
                </p>
                {matchingProducts.length === 0 ? (
                  <p className="text-xs text-[#6A6762]">
                    لا توجد عبايات مطابقة لهذا البحث.
                  </p>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {matchingProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() =>
                          handleGo({ type: 'product', id: product.id })
                        }
                        className="flex items-center gap-3 p-2.5 border border-[#0B1B3B]/10 hover:border-[#0B1B3B] transition-colors text-right cursor-pointer"
                      >
                        <img
                          src={product.images[0]}
                          alt={product.shortName}
                          className="w-12 h-16 object-cover object-top bg-[#ECE9E3] shrink-0"
                        />
                        <div className="min-w-0">
                          <span className="block font-serif text-base font-bold text-[#0B1B3B] truncate">
                            {product.shortName}
                          </span>
                          <span className="block text-[11px] text-[#6A6762] truncate">
                            {product.fabric} · {product.cut}
                          </span>
                          <span className="block text-xs font-semibold text-[#0B1B3B] mt-0.5 tabular-nums">
                            {formatSAR(product.price)}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Categories */}
              {matchingCategories.length > 0 && (
                <div>
                  <p className="text-xs text-[#6A6762] mb-2.5">الأقسام</p>
                  <div className="flex flex-wrap gap-2">
                    {matchingCategories.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() =>
                          handleGo({ type: 'category', slug: cat.slug })
                        }
                        className="px-3.5 py-2 border border-[#0B1B3B]/15 text-xs text-[#0B1B3B] hover:bg-[#0B1B3B] hover:text-[#F5F3EF] transition-colors cursor-pointer"
                      >
                        {cat.shortTitle}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Blog Articles */}
              {matchingArticles.length > 0 && (
                <div>
                  <p className="text-xs text-[#6A6762] mb-2.5">
                    أدلة ومقالات المدونة
                  </p>
                  <div className="divide-y divide-[#0B1B3B]/10 border-y border-[#0B1B3B]/10">
                    {matchingArticles.map((art) => (
                      <button
                        key={art.slug}
                        type="button"
                        onClick={() =>
                          handleGo({ type: 'article', slug: art.slug })
                        }
                        className="w-full py-3 flex items-center justify-between gap-4 text-right hover:text-[#1E335C] cursor-pointer"
                      >
                        <div>
                          <span className="block text-sm font-semibold text-[#0B1B3B]">
                            {art.cleanTitle}
                          </span>
                          <span className="text-[11px] text-[#6A6762]">
                            {art.topic} · {art.datePublished}
                          </span>
                        </div>
                        <ArrowLeft className="w-4 h-4 text-[#0B1B3B] shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
