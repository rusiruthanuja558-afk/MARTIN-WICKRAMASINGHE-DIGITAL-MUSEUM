import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Search, X } from 'lucide-react';
import type { Language } from '../types/museum';
import { NAV_LABELS, t } from '../data/uiStrings';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  onOpenSearch: () => void;
  onOpenAdmin: () => void;
  activeSection: string;
}

const PRIMARY_LINKS = [
  { id: 'home', key: 'home' },
  { id: 'biography', key: 'biography' },
  { id: 'library', key: 'library' },
  { id: 'museum', key: 'museum' },
  { id: 'gallery', key: 'gallery' },
];

const SECONDARY_LINKS = [
  { id: 'timeline', key: 'timeline' },
  { id: 'trilogy', key: 'trilogy' },
  { id: 'madol-doova', key: 'madol' },
  { id: 'philosophy', key: 'philosophy' },
  { id: 'heritage', key: 'heritage' },
  { id: 'quiz', key: 'quiz' },
  { id: 'references', key: 'references' },
  { id: 'about', key: 'about' },
];

export function Navbar({
  lang,
  onToggleLang,
  onOpenSearch,
  onOpenAdmin,
  activeSection,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 36);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const navClass = (id: string) =>
    `nav-gold-link whitespace-nowrap shrink-0 text-[13px] tracking-[0.04em] transition-colors pb-1 ${
      activeSection === id
        ? 'text-[#D4AF37]'
        : 'text-[#FFFFFF]/90 hover:text-[#F3E6CF]'
    }`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
        scrolled
          ? 'bg-[#4B3021]/98 backdrop-blur-md border-[#D4AF37]/40 py-3 shadow-lg'
          : 'bg-[#795638]/96 backdrop-blur-sm border-[#D4AF37]/30 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#home"
          className={`font-editorial font-semibold tracking-wide text-[#FFFFFF] hover:text-[#F3E6CF] transition-colors whitespace-nowrap min-w-0 truncate focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
            lang === 'si' ? 'text-[15px] sm:text-2xl' : 'text-[17px] sm:text-2xl'
          }`}
        >
          {lang === 'si' ? 'මාර්ටින් වික්‍රමසිංහ' : 'Martin Wickramasinghe'}
        </a>

        {/* Zone 2: Concise single-line desktop nav with golden sweep underlines */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {PRIMARY_LINKS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              data-active={activeSection === item.id}
              className={navClass(item.id)}
            >
              {t(lang, NAV_LABELS[item.key])}
            </a>
          ))}

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((v) => !v)}
              aria-expanded={moreOpen}
              aria-haspopup="menu"
              className="nav-gold-link flex items-center gap-1 whitespace-nowrap shrink-0 text-[13px] tracking-[0.04em] text-[#FFFFFF]/90 hover:text-[#D4AF37] transition-colors pb-1"
            >
              <span>{lang === 'si' ? 'තවත්' : 'Sections'}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>
            {moreOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-3 w-56 bg-[#4B3021]/98 backdrop-blur-md border border-[#D4AF37]/45 py-2 shadow-2xl animate-drawer-slide"
              >
                {SECONDARY_LINKS.map((item) => (
                  <a
                    key={item.id}
                    role="menuitem"
                    href={`#${item.id}`}
                    onClick={() => setMoreOpen(false)}
                    className={`block px-4 py-2 text-sm transition-colors ${
                      activeSection === item.id
                        ? 'text-[#D4AF37] bg-[#795638]/60'
                        : 'text-[#F3E6CF] hover:text-[#D4AF37] hover:bg-[#795638]/40'
                    }`}
                  >
                    {t(lang, NAV_LABELS[item.key])}
                  </a>
                ))}
                <div className="my-1.5 border-t border-[#C5A46D]/25" />
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setMoreOpen(false);
                    onOpenAdmin();
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-[#D4AF37] hover:bg-[#795638]/45 transition-colors"
                >
                  {t(lang, NAV_LABELS.admin)}
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Search + Animated Language Switch + Mobile Hamburger */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={lang === 'si' ? 'ගවේෂණය කරන්න' : 'Open global search'}
            className="p-1.5 sm:p-2 text-[#FFFFFF]/90 hover:text-[#D4AF37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <Search className="w-4 h-4" />
          </button>

          <div
            role="group"
            aria-label="Language switcher"
            className="relative grid grid-cols-2 border border-[#D4AF37]/65 bg-[#3D2619]/35"
          >
            {/* Sliding Antique Gold Highlight */}
            <span
              aria-hidden="true"
              className={`absolute top-0 bottom-0 w-1/2 bg-[#D4AF37] transition-transform duration-300 ease-out ${
                lang === 'si' ? 'translate-x-full' : 'translate-x-0'
              }`}
            />
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              aria-pressed={lang === 'en'}
              className={`relative z-10 px-2 py-1 sm:px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                lang === 'en' ? 'text-[#4B3021] font-semibold' : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('si')}
              aria-pressed={lang === 'si'}
              className={`relative z-10 px-2 py-1 sm:px-2.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                lang === 'si' ? 'text-[#4B3021] font-semibold' : 'text-[#FFFFFF]/90 hover:text-[#FFFFFF]'
              }`}
            >
              සිං
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={lang === 'si' ? 'මෙනුව විවෘත කරන්න' : 'Toggle navigation menu'}
            className="lg:hidden p-1.5 sm:p-2 text-[#FFFFFF] hover:text-[#D4AF37] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Golden Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#D4AF37]/15 pointer-events-none"
      >
        <div
          data-testid="scroll-progress-bar"
          className="h-full bg-gradient-to-r from-[#C5A46D] via-[#D4AF37] to-[#F3E6CF] origin-left transition-transform duration-100 ease-out"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Smooth Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#4B3021]/98 backdrop-blur-md border-t border-[#D4AF37]/30 px-6 py-5 max-h-[82vh] overflow-y-auto museum-scroll animate-drawer-slide"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
            {[...PRIMARY_LINKS, ...SECONDARY_LINKS].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMobileOpen(false)}
                className={`py-2.5 px-2 text-sm border-b border-[#C5A46D]/20 transition-colors ${
                  activeSection === item.id ? 'text-[#D4AF37]' : 'text-[#F3E6CF] hover:text-[#D4AF37]'
                }`}
              >
                {t(lang, NAV_LABELS[item.key])}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenAdmin();
              }}
              className="py-2.5 px-2 text-left text-sm text-[#D4AF37] border-b border-[#C5A46D]/20 hover:text-[#FFFFFF]"
            >
              {t(lang, NAV_LABELS.admin)}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
