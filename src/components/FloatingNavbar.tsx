import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { LUXURY_EASE } from '../data/atelierData';

interface FloatingNavbarProps {
  visible: boolean;
  onScrollTo: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'collections', label: 'Collections' },
  { id: 'craft', label: 'Craft' },
  { id: 'fabrics', label: 'Fabrics' },
  { id: 'process', label: 'Process' },
  { id: 'atelier', label: 'Atelier' },
];

export function FloatingNavbar({ visible, onScrollTo }: FloatingNavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + window.innerHeight * 0.38;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    onScrollTo(id);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.header
          initial={{ opacity: 0, y: -24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.6, ease: LUXURY_EASE }}
          className="fixed top-4 md:top-5 left-1/2 -translate-x-1/2 z-[60] w-[calc(100%-2rem)] max-w-[740px]"
        >
          <div className="flex items-center justify-between gap-4 md:gap-8 px-4 md:px-5 py-2 rounded-full bg-[#F4F2EE]/80 backdrop-blur-[14px] border border-[#1A1918]/10 shadow-[0_10px_36px_rgba(26,25,24,0.1)]">
            {/* Zone 1: Brand Wordmark */}
            <button
              type="button"
              onClick={() => onScrollTo('hero')}
              className="font-serif text-base md:text-[17px] tracking-[0.06em] text-[#1A1918] whitespace-nowrap shrink-0 cursor-pointer px-1"
            >
              Maison Sélène
            </button>

            {/* Zone 2: Clean single-line text links */}
            <nav
              aria-label="Primary Navigation"
              className="hidden md:flex items-center gap-6"
            >
              {NAV_LINKS.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`relative text-[10px] uppercase tracking-[0.16em] whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer py-1 ${
                      isActive
                        ? 'text-[#1A1918] font-medium'
                        : 'text-[#7A756D] hover:text-[#1A1918]'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute left-0 right-0 -bottom-0.5 h-[1px] bg-[#1A1918]"
                        transition={{ duration: 0.35, ease: LUXURY_EASE }}
                      />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Zone 3: Solid Obsidian Primary CTA */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleNavClick('book-fitting')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1A1918] text-[#F4F2EE] text-[10px] uppercase tracking-[0.15em] font-medium whitespace-nowrap shrink-0 hover:bg-[#312F2C] transition-colors duration-200 cursor-pointer"
              >
                <span aria-hidden="true" className="text-[8px] leading-none opacity-80">
                  &bull;
                </span>
                <span>Book a Fitting</span>
              </button>

              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="md:hidden flex items-center justify-center w-9 h-9 rounded-full text-[#1A1918] hover:bg-[#1A1918]/5 transition-colors cursor-pointer"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: LUXURY_EASE }}
                aria-label="Mobile Navigation"
                className="md:hidden mt-2 rounded-2xl bg-[#F4F2EE]/95 backdrop-blur-md border border-[#1A1918]/12 p-4 shadow-[0_12px_36px_rgba(26,25,24,0.12)]"
              >
                <div className="flex flex-col divide-y divide-[#1A1918]/8">
                  {NAV_LINKS.map((link) => (
                    <button
                      key={link.id}
                      type="button"
                      onClick={() => handleNavClick(link.id)}
                      className="py-3 text-left text-[11px] uppercase tracking-[0.16em] text-[#1A1918] hover:text-[#7A756D] transition-colors cursor-pointer"
                    >
                      {link.label}
                    </button>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
