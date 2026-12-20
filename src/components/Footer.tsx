import { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import type { Language } from '../types/museum';
import { LotusDivider } from './SriLankaMotifs';

export function Footer({
  lang,
  onOpenAdmin,
}: {
  lang: Language;
  onOpenAdmin: () => void;
}) {
  const footerRef = useRef<HTMLElement>(null);
  const [lineVisible, setLineVisible] = useState(false);

  useEffect(() => {
    const el = footerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setLineVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleBackToTop = () => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <footer ref={footerRef} className="relative vintage-brown-texture text-[#FFFFFF] overflow-hidden">
      {/* Animated golden decorative top rule */}
      <div
        aria-hidden="true"
        className={`h-[2px] w-full bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent ${
          lineVisible ? 'animate-footer-line' : 'scale-x-0 opacity-0'
        }`}
      />
      <div className="max-w-7xl mx-auto px-6 sm:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#C5A46D]/30">
          <div className="md:col-span-5">
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold tracking-wide text-[#FFFFFF]">
              MARTIN WICKRAMASINGHE
            </h2>
            <p className="mt-1 text-sm tracking-[0.16em] text-[#D4AF37]">
              Digital Literary Museum
            </p>
            <p className="mt-2 font-sinhala text-lg text-[#F3E6CF]">
              මාර්ටින් වික්‍රමසිංහ ඩිජිටල් කෞතුකාගාරය
            </p>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F3E6CF]/80">
              {lang === 'si'
                ? 'අධ්‍යාපනික උපහාර වෙබ් අඩවියකි. මෙය මාර්ටින් වික්‍රමසිංහ භාරකාර මණ්ඩලයේ නිල වෙබ් අඩවිය නොවේ.'
                : 'Educational tribute website. Not an official website of the Martin Wickramasinghe Trust.'}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs tracking-[0.18em] text-[#D4AF37] mb-4">
              {lang === 'si' ? 'ප්‍රධාන අංශ' : 'Museum Wings'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3E6CF]/90">
              <li><a href="#biography" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'ජීවිත කතාව' : 'Biography'}</a></li>
              <li><a href="#timeline" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'ජීවන කාලරේඛාව' : 'Life Timeline'}</a></li>
              <li><a href="#library" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'ඩිජිටල් පුස්තකාලය' : 'Digital Library'}</a></li>
              <li><a href="#trilogy" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'තුන් ඈඳුතු නවකතා' : 'Famous Trilogy'}</a></li>
              <li><a href="#madol-doova" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'මඩොල් දූව' : 'Madol Doova'}</a></li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.18em] text-[#D4AF37] mb-4">
              {lang === 'si' ? 'සංරක්ෂණාගාරය' : 'Explore'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3E6CF]/90">
              <li><a href="#museum" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'කෞතුකාගාරය' : 'Virtual Museum'}</a></li>
              <li><a href="#gallery" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'ඡායාරූප ගැලරිය' : 'Photo Gallery'}</a></li>
              <li><a href="#quiz" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'සාහිත්‍ය ප්‍රශ්නාවලිය' : 'Literary Quiz'}</a></li>
              <li><a href="#references" className="hover:text-[#D4AF37] transition-colors">{lang === 'si' ? 'මූලාශ්‍ර' : 'References'}</a></li>
              <li>
                <button
                  type="button"
                  onClick={onOpenAdmin}
                  className="hover:text-[#D4AF37] transition-colors text-left"
                >
                  {lang === 'si' ? 'පරිපාලන පුවරුව' : 'Curator Studio'}
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2">
            <h3 className="text-xs tracking-[0.18em] text-[#D4AF37] mb-4">
              {lang === 'si' ? 'විශ්වසනීය මූලාශ්‍ර' : 'Official Sources'}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#F3E6CF]/90">
              <li>
                <a
                  href="https://www.martinwickramasinghe.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  martinwickramasinghe.com
                </a>
              </li>
              <li>
                <a
                  href="https://www.martinwickramasinghe.info/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#D4AF37] transition-colors"
                >
                  martinwickramasinghe.info
                </a>
              </li>
            </ul>
          </div>
        </div>

        <LotusDivider tone="gold" className="my-8" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 text-xs sm:text-[13px] text-[#F3E6CF]/85">
          <div className="text-center sm:text-left">
            <p className="font-semibold tracking-[0.14em] text-[#D4AF37]">
              Designed &amp; Developed by RUSIRU CREATIVES
            </p>
            <p className="mt-1 tracking-[0.08em]">RUSIRU THANUJA</p>
          </div>
          <button
            type="button"
            onClick={handleBackToTop}
            aria-label={lang === 'si' ? 'ඉහළට යන්න' : 'Back to top'}
            className="inline-flex items-center gap-2 px-4 py-2 border border-[#D4AF37]/55 bg-[#3D2619]/75 text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#2B1B12] transition-colors duration-300 text-xs font-medium tracking-[0.12em] uppercase shrink-0"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>{lang === 'si' ? 'ඉහළට' : 'Back to Top'}</span>
          </button>
          <div className="text-center sm:text-right">
            <a
              href="mailto:rusirucreatives@gmail.com"
              className="hover:text-[#D4AF37] transition-colors"
            >
              Email: rusirucreatives@gmail.com
            </a>
            <p className="mt-1 text-[#F3E6CF]/65">
              1890 – 1976 · {lang === 'si' ? 'සියලු හිමිකම් මුල් ප්‍රකාශකයන් සතුය.' : 'Original copyright remains with rightful owners.'}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
