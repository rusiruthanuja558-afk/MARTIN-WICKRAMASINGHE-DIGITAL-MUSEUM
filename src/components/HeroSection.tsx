import { useEffect, useRef, type CSSProperties } from 'react';
import { ArrowDown, BookOpen, Compass, Landmark } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import type { HeroBannerConfig, Language } from '../types/museum';
import { LotusDivider } from './SriLankaMotifs';

interface HeroSectionProps {
  lang: Language;
  hero: HeroBannerConfig;
}

const GOLDEN_PARTICLES = [
  { left: '6%', top: '76%', size: 4, dur: '8.5s', delay: '0s' },
  { left: '14%', top: '34%', size: 3, dur: '10.2s', delay: '1.1s' },
  { left: '22%', top: '82%', size: 5, dur: '9.4s', delay: '2.4s' },
  { left: '31%', top: '26%', size: 3, dur: '11.0s', delay: '0.5s' },
  { left: '42%', top: '70%', size: 4, dur: '8.8s', delay: '3.2s' },
  { left: '49%', top: '42%', size: 3, dur: '9.6s', delay: '1.8s' },
  { left: '58%', top: '84%', size: 5, dur: '10.5s', delay: '0.9s' },
  { left: '64%', top: '22%', size: 3, dur: '8.2s', delay: '2.7s' },
  { left: '72%', top: '64%', size: 4, dur: '9.8s', delay: '0.3s' },
  { left: '78%', top: '18%', size: 4, dur: '11.2s', delay: '1.6s' },
  { left: '84%', top: '78%', size: 5, dur: '8.6s', delay: '2.1s' },
  { left: '91%', top: '46%', size: 3, dur: '10.0s', delay: '0.7s' },
  { left: '94%', top: '86%', size: 4, dur: '9.1s', delay: '3.5s' },
  { left: '38%', top: '16%', size: 3, dur: '10.6s', delay: '2.9s' },
];

function FiligreeCorner({ position }: { position: 'tl' | 'tr' | 'bl' | 'br' }) {
  const posClass =
    position === 'tl'
      ? '-top-2.5 -left-2.5'
      : position === 'tr'
        ? '-top-2.5 -right-2.5 rotate-90'
        : position === 'bl'
          ? '-bottom-2.5 -left-2.5 -rotate-90'
          : '-bottom-2.5 -right-2.5 rotate-180';

  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 ${posClass}`}
    >
      <path d="M2 30V6C2 3.79 3.79 2 6 2H30" stroke="#D4AF37" strokeWidth="2" />
      <path d="M7 22V8C7 7.45 7.45 7 8 7H22" stroke="#C5A46D" strokeWidth="1" />
      <circle cx="8" cy="8" r="2.2" fill="#D4AF37" />
      <path d="M13 2L16 5L19 2" stroke="#D4AF37" strokeWidth="0.9" />
      <path d="M2 13L5 16L2 19" stroke="#D4AF37" strokeWidth="0.9" />
    </svg>
  );
}

export function HeroSection({ lang, hero }: HeroSectionProps) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const borderRef = useRef<HTMLDivElement>(null);

  // Smooth dual-plane scroll parallax (honors prefers-reduced-motion)
  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    let ticking = false;
    const update = () => {
      const y = window.scrollY;
      if (portraitRef.current) {
        portraitRef.current.style.transform = `translate3d(0, ${Math.min(y * 0.065, 34)}px, 0)`;
      }
      if (borderRef.current) {
        borderRef.current.style.transform = `translate3d(0, ${Math.max(y * -0.04, -22)}px, 0)`;
      }
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex flex-col justify-between overflow-hidden paper-texture text-[#2B1B12] border-b border-[#C5A46D]/50"
    >
      {/* Layered Vintage Paper + White Light + Warm Brown Archival Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 56% 62% at 74% 46%, rgba(212,175,55,0.22), transparent 66%), radial-gradient(ellipse 62% 58% at 18% 28%, rgba(255,255,255,0.72), transparent 72%), linear-gradient(125deg, rgba(255,255,255,0.34) 0%, rgba(243,230,207,0.18) 48%, rgba(121,86,56,0.18) 100%)',
        }}
      />

      {/* Right-side Vintage Brown Heritage Backdrop Column (subtle architectural balance) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute top-0 right-0 bottom-0 w-[34%] vintage-brown-texture opacity-[0.12] border-l border-[#C5A46D]/35"
      />

      {/* Parallax Ornamental Double Antique Book Borders */}
      <div
        ref={borderRef}
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-x-5 top-20 bottom-[4.4rem] border border-[#795638]/28 overflow-hidden will-change-transform"
      >
        {/* Animated golden shimmer gliding along top border */}
        <div className="h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-border-glint" />
        {/* Animated golden shimmer gliding along bottom border */}
        <div
          className="absolute bottom-0 left-0 h-[1.5px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent animate-border-glint"
          style={{ animationDelay: '3.75s' }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none hidden md:block absolute inset-x-7 top-[86px] bottom-[78px] border border-[#D4AF37]/38"
      />

      {/* Lightweight Compositor-Only Golden Glowing Particles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden z-10" aria-hidden="true">
        {GOLDEN_PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full animate-gold-dust"
            style={
              {
                left: p.left,
                top: p.top,
                width: `${p.size}px`,
                height: `${p.size}px`,
                backgroundColor: i % 2 === 0 ? '#D4AF37' : '#C5A46D',
                boxShadow:
                  i % 2 === 0
                    ? '0 0 10px 2px rgba(212, 175, 55, 0.55)'
                    : '0 0 8px 1px rgba(197, 164, 109, 0.42)',
                '--dust-dur': p.dur,
                '--dust-delay': p.delay,
              } as CSSProperties
            }
          />
        ))}
      </div>

      {/* Main Split Hero Content */}
      <div className="relative z-20 flex-1 max-w-7xl mx-auto w-full px-6 sm:px-8 pt-28 pb-10 lg:pt-28 lg:pb-12 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* LEFT: Bilingual Master Title Stack & Primary Actions */}
          <div className="lg:col-span-7">
            <p
              className="hero-stagger text-xs sm:text-[13px] tracking-[0.2em] text-[#795638] font-medium tabular-nums"
              style={{ animationDelay: '60ms' }}
            >
              29 May 1890 — 23 July 1976 · Koggala, Sri Lanka
            </p>

            {/* Primary Sinhala Title */}
            <p
              className="hero-stagger mt-3.5 font-sinhala text-2xl sm:text-3xl lg:text-[2.1rem] font-bold text-[#795638] tracking-wide leading-snug"
              style={{ animationDelay: '150ms' }}
            >
              මාර්ටින් වික්‍රමසිංහ
            </p>

            {/* Monumental English Display Title */}
            <h1
              className="hero-stagger mt-1.5 font-editorial text-[1.75rem] min-[420px]:text-3xl sm:text-5xl lg:text-[3.2rem] xl:text-[3.7rem] leading-[1.06] tracking-[0.04em] font-semibold text-[#4B3021]"
              style={{ animationDelay: '240ms' }}
            >
              MARTIN WICKRAMASINGHE
            </h1>

            {/* Sinhala Honorific Subtitle */}
            <p
              className="hero-stagger mt-3 font-sinhala text-base sm:text-lg lg:text-xl font-medium text-[#4B3021]/92"
              style={{ animationDelay: '330ms' }}
            >
              නූතන සිංහල සාහිත්‍යයේ පුරෝගාමියා
            </p>

            {/* English Legacy Tagline */}
            <p
              className="hero-stagger mt-1 font-editorial text-xl sm:text-2xl italic text-[#795638]"
              style={{ animationDelay: '410ms' }}
            >
              The Timeless Legacy of Sinhala Literature
            </p>

            {/* Prominent Years Rule */}
            <div
              className="hero-stagger mt-5 flex items-center gap-4 max-w-lg"
              style={{ animationDelay: '480ms' }}
            >
              <span className="h-px flex-1 bg-gradient-to-r from-[#D4AF37] to-[#C5A46D]/45" />
              <span className="font-editorial text-2xl sm:text-[1.65rem] font-semibold tracking-[0.18em] text-[#4B3021] tabular-nums">
                1890 – 1976
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-[#D4AF37] to-[#C5A46D]/45" />
            </div>

            <div className="hero-stagger" style={{ animationDelay: '520ms' }}>
              <LotusDivider tone="gold" className="my-5 max-w-lg" />
            </div>

            <p
              className="hero-stagger max-w-xl text-[15px] sm:text-base leading-[1.78] text-[#2B1B12]/90"
              style={{ animationDelay: '580ms' }}
            >
              {lang === 'si' ? hero.intro.si : hero.intro.en}
            </p>

            {/* Three Exact Bilingual Hero Buttons — clean single row on desktop */}
            <div
              className="hero-stagger mt-8 flex flex-wrap lg:flex-nowrap items-center gap-2.5"
              style={{ animationDelay: '660ms' }}
            >
              <a
                href="#biography"
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold tracking-wide hover:bg-[#795638] hover:-translate-y-0.5 border border-[#D4AF37]/50 transition-all shadow-sm whitespace-nowrap shrink-0"
              >
                <Compass className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <span className="font-sinhala">ජීවිත කතාව</span>
                <span aria-hidden="true" className="text-[#D4AF37]/80">|</span>
                <span>Explore Biography</span>
              </a>

              <a
                href="#library"
                className="inline-flex items-center gap-1.5 px-4 py-3 bg-[#FFFFFF] border border-[#795638]/75 text-[#4B3021] text-xs font-semibold tracking-wide hover:bg-[#FAF5EC] hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-3.5 h-3.5 text-[#795638] shrink-0" />
                <span className="font-sinhala">සාහිත්‍ය කෘති</span>
                <span aria-hidden="true" className="text-[#C5A46D]">|</span>
                <span>Explore Books</span>
              </a>

              <a
                href="#museum"
                className="inline-flex items-center gap-1.5 px-3.5 py-3 bg-[#F3E6CF]/90 border border-[#C5A46D]/80 text-[#4B3021] text-xs font-semibold tracking-wide hover:bg-[#FFFFFF] hover:border-[#D4AF37] hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
              >
                <Landmark className="w-3.5 h-3.5 text-[#795638] shrink-0" />
                <span className="font-sinhala">කෞතුකාගාරය</span>
                <span aria-hidden="true" className="text-[#C5A46D]">|</span>
                <span>Visit Museum</span>
              </a>
            </div>
          </div>

          {/* RIGHT: Large Authentic Portrait in Ornate Antique Golden Frame + Floating Vintage Books */}
          <div className="lg:col-span-5 flex justify-center lg:justify-center xl:pr-4 relative">
            {/* Warm Golden Portrait Spotlight Halo */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 rounded-full opacity-65"
              style={{
                background:
                  'radial-gradient(circle at 50% 48%, rgba(212,175,55,0.28) 0%, rgba(197,164,109,0.12) 42%, transparent 72%)',
              }}
            />

            {/* Floating Vintage Book 1 — Gamperaliya (cleanly outside top-left frame border) */}
            <a
              href="#trilogy"
              aria-label="Explore Gamperaliya (1944) in the Koggala Trilogy"
              className="hidden xl:flex flex-col justify-between w-[88px] h-[116px] p-2 vintage-brown-texture border border-[#D4AF37]/85 shadow-[0_18px_28px_-12px_rgba(43,27,18,0.65)] absolute -left-16 top-8 z-30 animate-float-book-a hover:scale-105 transition-transform"
            >
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-1.5 w-px bg-black/30" />
              <span className="text-[9px] text-[#D4AF37] tracking-[0.16em] text-center tabular-nums">
                1944
              </span>
              <span className="font-sinhala text-[10.5px] font-semibold text-[#FFFFFF] text-center leading-tight">
                ගම්පෙරළිය
              </span>
              <span className="text-[7.5px] text-[#F3E6CF]/85 text-center tracking-wider uppercase">
                Trilogy I
              </span>
            </a>

            {/* Floating Vintage Book 2 — Madol Doova (cleanly outside bottom-right frame border) */}
            <a
              href="#madol-doova"
              aria-label="Explore Madol Doova (1947)"
              className="hidden xl:flex flex-col justify-between w-[88px] h-[116px] p-2 bg-[#6B4A31] border border-[#D4AF37]/85 shadow-[0_18px_28px_-12px_rgba(43,27,18,0.65)] absolute -right-11 bottom-10 z-30 animate-float-book-b hover:scale-105 transition-transform"
            >
              <span aria-hidden="true" className="absolute top-0 bottom-0 left-1.5 w-px bg-black/30" />
              <span className="text-[9px] text-[#D4AF37] tracking-[0.16em] text-center tabular-nums">
                1947
              </span>
              <span className="font-sinhala text-[10.5px] font-semibold text-[#FFFFFF] text-center leading-tight">
                මඩොල් දූව
              </span>
              <span className="text-[7.5px] text-[#F3E6CF]/85 text-center tracking-wider uppercase">
                Classic
              </span>
            </a>

            <figure
              ref={portraitRef}
              className="relative z-20 w-full max-w-[360px] sm:max-w-[395px] animate-portrait-reveal will-change-transform"
            >
              {/* Outer animated golden ambient border ring */}
              <div className="relative p-1.5 bg-gradient-to-br from-[#D4AF37]/75 via-[#795638] to-[#D4AF37]/75 shadow-[0_28px_56px_-20px_rgba(75,48,33,0.52)]">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-2 border border-[#D4AF37]/75 animate-frame-glow"
                />
                <FiligreeCorner position="tl" />
                <FiligreeCorner position="tr" />
                <FiligreeCorner position="bl" />
                <FiligreeCorner position="br" />

                {/* Museum Ivory Archival Mat */}
                <div className="bg-[#FFFFFF] p-3 sm:p-4 border border-[#C5A46D]/60">
                  <div className="aspect-[1/1] w-full overflow-hidden bg-[#F3E6CF] border border-[#795638]/45">
                    <img
                      src={IMAGE_ASSETS.mw_portrait_authentic}
                      alt="Authentic historical archival photograph of Martin Wickramasinghe reading before his bookshelves"
                      loading="eager"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-top animate-portrait-zoom"
                    />
                  </div>

                  <figcaption className="mt-3 pt-2.5 border-t border-[#C5A46D]/50 flex items-center justify-between gap-2 text-[11px] text-[#5E4431]">
                    <span className="font-semibold text-[#4B3021]">
                      {lang === 'si'
                        ? 'සැබෑ ඓතිහාසික ආලේඛ්‍ය ඡායාරූපය'
                        : 'Authentic Archival Portrait'}
                    </span>
                    <span className="tabular-nums text-[#795638]">
                      {lang === 'si' ? 'පොදු වසම' : 'Public Domain'}
                    </span>
                  </figcaption>
                  <p className="mt-1 text-[10px] text-[#5E4431]/85 leading-snug">
                    {lang === 'si'
                      ? 'මූලාශ්‍රය: Daily News / Wikimedia Commons (1970 ට පෙර ඓතිහාසික මුද්‍රණය)'
                      : 'Source: Daily News / Wikimedia Commons (Pre-1970 Historical Print)'}
                  </p>
                </div>
              </div>
            </figure>
          </div>
        </div>
      </div>

      {/* Institutional Exhibition Utility Strip */}
      <div className="relative z-20 border-t border-[#D4AF37]/45 bg-[#4B3021] text-[#F3E6CF]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 sm:gap-x-5 gap-y-1.5">
            <span>{lang === 'si' ? hero.tagline.si : hero.tagline.en}</span>
            <span aria-hidden="true" className="text-[#D4AF37] hidden sm:inline">·</span>
            <span className="tabular-nums">
              {lang === 'si' ? 'කෘති 80 කට අධිකයි' : '80+ Published Works'}
            </span>
            <span aria-hidden="true" className="text-[#D4AF37] hidden sm:inline">·</span>
            <span>{lang === 'si' ? 'ද්විභාෂා සංරක්ෂණාගාරය' : 'Bilingual Archive · EN / සිං'}</span>
            <span aria-hidden="true" className="text-[#D4AF37] hidden sm:inline">·</span>
            <span className="hidden md:inline text-[#D4AF37]/95">
              {lang === 'si'
                ? 'සැබෑ ඡායාරූප සහ මූලාශ්‍ර සහිතයි'
                : 'Authentic Photography & Verified Sources'}
            </span>
          </div>
          <a
            href="#biography"
            aria-label="Scroll to Biography"
            className="inline-flex items-center gap-1.5 text-[#D4AF37] hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{lang === 'si' ? 'පහළට යන්න' : 'Scroll'}</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
