import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';
import {
  AppRoute,
  BRAND_INFO,
  HEADER_LINKS,
  LUXURY_EASE,
} from '../data/athbahData';

interface FloatingNavbarProps {
  visible: boolean;
  currentRoute: AppRoute;
  cartCount: number;
  onNavigate: (route: AppRoute) => void;
  onOpenCart: () => void;
  onOpenSearch: () => void;
}

export function FloatingNavbar({
  visible,
  currentRoute,
  cartCount,
  onNavigate,
  onOpenCart,
  onOpenSearch,
}: FloatingNavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = HEADER_LINKS.filter((item) => item.route.type !== 'home');

  const isRouteActive = (route: AppRoute) => {
    if (route.type === 'category' && currentRoute.type === 'category') {
      return route.slug === currentRoute.slug;
    }
    if (route.type === 'blog' && (currentRoute.type === 'blog' || currentRoute.type === 'article')) {
      return true;
    }
    return false;
  };

  const handleGo = (route: AppRoute) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.55, ease: LUXURY_EASE }}
          className="fixed top-3 md:top-4 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-1.5rem)] max-w-[920px]"
        >
          <div className="flex items-center justify-between gap-4 md:gap-6 px-3.5 md:px-5 py-2 rounded-full bg-[#F5F3EF]/88 backdrop-blur-[14px] border border-[#0B1B3B]/12 shadow-[0_12px_36px_rgba(11,27,59,0.1)]">
            {/* Zone 1: Clean Transparent Navy Athbah Logo */}
            <button
              type="button"
              onClick={() => handleGo({ type: 'home' })}
              className="flex items-center shrink-0 h-10 overflow-hidden cursor-pointer hover:opacity-80 transition-opacity"
              aria-label="عذبة — الصفحة الرئيسية"
            >
              <img
                src={BRAND_INFO.logoNavy}
                alt="شعار عذبة"
                className="h-12 w-auto object-contain scale-[1.18]"
              />
            </button>

            {/* Zone 2: Clean Single-Line Arabic Navigation Links */}
            <nav
              aria-label="التنقل الرئيسي"
              className="hidden lg:flex items-center gap-5"
            >
              {navLinks.map((link) => {
                const active = isRouteActive(link.route);
                return (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => handleGo(link.route)}
                    className={`relative text-[12px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer py-1 ${
                      active
                        ? 'text-[#0B1B3B] font-semibold'
                        : 'text-[#5C5954] hover:text-[#0B1B3B]'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0B1B3B]"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      />
                    )}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleGo({ type: 'blog' })}
                className={`relative text-[12px] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer py-1 ${
                  currentRoute.type === 'blog' || currentRoute.type === 'article'
                    ? 'text-[#0B1B3B] font-semibold'
                    : 'text-[#5C5954] hover:text-[#0B1B3B]'
                }`}
              >
                المدونة
              </button>
            </nav>

            {/* Zone 3: Search + Primary Cart Action */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenSearch}
                aria-label="بحث في عذبة"
                className="w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-[#0B1B3B] hover:bg-[#0B1B3B]/8 transition-colors cursor-pointer"
              >
                <Search className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenCart}
                aria-label={cartCount > 0 ? `السلة (${cartCount})` : 'السلة'}
                className="relative w-10 h-10 sm:w-9 sm:h-9 rounded-full bg-[#0B1B3B] text-[#F5F3EF] inline-flex items-center justify-center shrink-0 hover:bg-[#142B59] transition-colors duration-200 cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -left-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F5F3EF] text-[#0B1B3B] border border-[#0B1B3B]/20 text-[9px] font-semibold flex items-center justify-center tabular-nums leading-none">
                    {cartCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full text-[#0B1B3B] hover:bg-[#0B1B3B]/8 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? (
                  <X className="w-4 h-4" />
                ) : (
                  <Menu className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                aria-label="قائمة الجوال"
                className="lg:hidden mt-2 max-h-[calc(100dvh-90px)] overflow-y-auto overscroll-contain rounded-2xl bg-[#F5F3EF]/96 backdrop-blur-md border border-[#0B1B3B]/14 p-4 shadow-[0_14px_38px_rgba(11,27,59,0.14)]"
              >
                <div className="flex flex-col divide-y divide-[#0B1B3B]/10">
                  {HEADER_LINKS.map((link) => (
                    <button
                      key={link.label}
                      type="button"
                      onClick={() => handleGo(link.route)}
                      className="min-h-[44px] py-2.5 flex items-center text-right text-sm font-medium text-[#111622] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => handleGo({ type: 'blog' })}
                    className="min-h-[44px] py-2.5 flex items-center text-right text-sm font-medium text-[#111622] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                  >
                    المدونة (١٩ مقالاً)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo({ type: 'static', slug: 'about' })}
                    className="min-h-[44px] py-2.5 flex items-center text-right text-sm text-[#6A6762] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                  >
                    من نحن
                  </button>
                  <button
                    type="button"
                    onClick={() => handleGo({ type: 'static', slug: 'faq' })}
                    className="min-h-[44px] py-2.5 flex items-center text-right text-sm text-[#6A6762] hover:text-[#0B1B3B] transition-colors cursor-pointer"
                  >
                    الأسئلة الشائعة
                  </button>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
