import type { Book, Language } from '../types/museum';

export function BookCoverPlate({
  book,
  lang,
  size = 'md',
}: {
  book: Book;
  lang: Language;
  size?: 'sm' | 'md' | 'lg';
}) {
  const heightClass =
    size === 'sm' ? 'h-48 w-36' : size === 'lg' ? 'h-80 w-56' : 'h-64 w-44';

  return (
    <div className="book-stage inline-block select-none">
      <div
        className={`book-object relative ${heightClass} flex flex-col justify-between p-4 text-center shadow-[0_18px_36px_-14px_rgba(16,16,16,0.55)] border border-[#C5A46D]/55 overflow-hidden`}
        style={{
          backgroundColor: book.clothColor,
          backgroundImage:
            'linear-gradient(110deg, rgba(0,0,0,0.28) 0%, rgba(255,255,255,0.06) 14%, rgba(0,0,0,0.05) 35%, rgba(0,0,0,0.22) 100%)',
        }}
      >
        {/* Subtle right-side gilt page-block thickness hint */}
        <div
          aria-hidden="true"
          className="absolute top-0.5 bottom-0.5 right-0 w-[5px] pointer-events-none"
          style={{
            background:
              'repeating-linear-gradient(180deg, rgba(243,230,207,0.72) 0px, rgba(243,230,207,0.72) 1px, rgba(197,164,109,0.52) 1px, rgba(197,164,109,0.52) 2.5px)',
          }}
        />
        {/* Inner gilt border rule */}
        <div
          aria-hidden="true"
          className="absolute inset-2 right-2.5 border border-[#C5A46D]/45 pointer-events-none"
        />
        {/* Subtle cloth spine crease */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-3 w-px bg-[#000]/30 pointer-events-none"
        />
        {/* Warm golden sheen on hover */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-tr from-transparent via-[#D4AF37]/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        />

        <div className="relative z-10 pt-2">
          <p className="text-[10px] tracking-[0.22em] text-[#D4AF37] tabular-nums">
            {book.year}
          </p>
        </div>

        <div className="relative z-10 px-2">
          <svg
            width="28"
            height="14"
            viewBox="0 0 36 18"
            fill="none"
            className="mx-auto mb-2.5 opacity-85"
            aria-hidden="true"
          >
            <path d="M18 2C15.5 5.5 15 9.5 18 13.5C21 9.5 20.5 5.5 18 2Z" stroke="#C5A46D" strokeWidth="1.2" />
            <path d="M6 14.5H30" stroke="#C5A46D" strokeWidth="0.9" />
          </svg>
          <p className="font-sinhala text-[15px] sm:text-base font-semibold text-[#FFFFFF] leading-snug">
            {book.titleSi}
          </p>
          <p className="mt-1.5 font-editorial text-xs sm:text-[13px] tracking-wide text-[#D4AF37] leading-snug line-clamp-2">
            {book.titleEn.replace(/\s*\(.*?\)\s*/g, '')}
          </p>
        </div>

        <div className="relative z-10 pb-1.5">
          <p className="text-[9px] tracking-[0.18em] text-[#FFFFFF]/70">
            {lang === 'si' ? 'මාර්ටින් වික්‍රමසිංහ' : 'M. Wickramasinghe'}
          </p>
        </div>
      </div>
    </div>
  );
}
