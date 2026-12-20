import { useEffect, useState } from 'react';
import type { Language } from '../types/museum';
import { LotusDivider } from './SriLankaMotifs';

export function LoadingCurtain({ lang }: { lang: Language }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    if (params.get('autostart') === '1') return false;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
    return true;
  });
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const openTimer = window.setTimeout(() => setOpening(true), 360);
    const hideTimer = window.setTimeout(() => setVisible(false), 1320);
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[100] flex items-center justify-center paper-texture transition-opacity duration-500 ${
        opening ? 'opacity-0 pointer-events-none delay-500' : 'opacity-100'
      }`}
      aria-hidden="true"
    >
      {/* Golden light emerging from between the opening pages */}
      {opening && (
        <div
          className="absolute inset-0 pointer-events-none animate-gold-burst"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.68) 0%, rgba(243,230,207,0.35) 36%, transparent 72%)',
          }}
        />
      )}

      {/* Animated Antique Book Doors */}
      <div className="relative w-full h-full flex overflow-hidden">
        <div
          className={`w-1/2 h-full vintage-brown-texture border-r border-[#D4AF37]/70 shadow-2xl ${
            opening ? 'animate-book-left' : ''
          }`}
        />
        <div
          className={`w-1/2 h-full vintage-brown-texture border-l border-[#D4AF37]/70 shadow-2xl ${
            opening ? 'animate-book-right' : ''
          }`}
        />
      </div>

      {/* Subtle Floating Golden Dust */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[
          { left: '22%', top: '34%', s: '4px' },
          { left: '34%', top: '62%', s: '3px' },
          { left: '50%', top: '26%', s: '5px' },
          { left: '66%', top: '58%', s: '3px' },
          { left: '78%', top: '38%', s: '4px' },
        ].map((dot, idx) => (
          <span
            key={idx}
            className="absolute rounded-full bg-[#D4AF37]/70 blur-[0.5px]"
            style={{
              left: dot.left,
              top: dot.top,
              width: dot.s,
              height: dot.s,
              transform: opening ? 'translateY(-36px) scale(1.4)' : 'translateY(0)',
              opacity: opening ? 0 : 0.85,
              transition: 'transform 800ms ease-out, opacity 800ms ease-out',
            }}
          />
        ))}
      </div>

      {/* Centered Embossed Book Plate */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-350 ${
          opening ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
        }`}
      >
        <div className="heritage-frame bg-[#4B3021]/96 px-10 py-12 text-center max-w-md mx-4 shadow-2xl">
          <p className="text-xs tracking-[0.28em] text-[#D4AF37] tabular-nums">1890 – 1976</p>
          <p className="mt-3 font-editorial text-3xl sm:text-4xl tracking-wide text-[#FFFFFF]">
            {lang === 'si' ? 'මාර්ටින් වික්‍රමසිංහ' : 'Martin Wickramasinghe'}
          </p>
          <LotusDivider tone="gold" className="my-5" />
          <p className="text-xs tracking-[0.18em] text-[#F3E6CF]/90">
            {lang === 'si' ? 'ඩිජිටල් සාහිත්‍ය කෞතුකාගාරය' : 'Digital Literary Museum'}
          </p>
        </div>
      </div>
    </div>
  );
}
