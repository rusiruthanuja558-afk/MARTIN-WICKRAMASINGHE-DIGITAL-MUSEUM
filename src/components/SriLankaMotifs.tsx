export function LotusDivider({
  tone = 'gold',
  className = '',
}: {
  tone?: 'gold' | 'brown' | 'emerald';
  className?: string;
}) {
  const stroke = tone === 'gold' ? '#D4AF37' : '#795638';
  const line = tone === 'gold' ? 'rgba(212, 175, 55, 0.5)' : 'rgba(121, 86, 56, 0.35)';

  return (
    <div className={`flex items-center justify-center gap-4 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 max-w-28" style={{ backgroundColor: line }} />
      <svg
        width="38"
        height="18"
        viewBox="0 0 36 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M18 1.5C15.5 5 15 9.5 18 13.5C21 9.5 20.5 5 18 1.5Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M18 13.5C13.8 11.5 10.5 8.5 8.5 4.8C12 5.8 14.8 8.3 18 13.5Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M18 13.5C22.2 11.5 25.5 8.5 27.5 4.8C24 5.8 21.2 8.3 18 13.5Z"
          stroke={stroke}
          strokeWidth="1"
        />
        <path
          d="M2 14.5H34"
          stroke={stroke}
          strokeWidth="0.75"
          strokeOpacity="0.7"
        />
      </svg>
      <span className="h-px flex-1 max-w-28" style={{ backgroundColor: line }} />
    </div>
  );
}

export function SafeHeritageImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
  loading?: 'lazy' | 'eager';
}) {
  return (
    <div className="relative overflow-hidden bg-[#4B3021] w-full h-full">
      <div
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-[#F3E6CF]/85"
        aria-hidden="true"
      >
        <span className="text-xs tracking-[0.22em] text-[#D4AF37]">1890 – 1976</span>
        <span className="mt-2 font-editorial text-lg">{fallbackTitle}</span>
      </div>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={(e) => {
          e.currentTarget.style.opacity = '0';
        }}
        className={`relative z-10 w-full h-full object-cover transition-opacity duration-300 ${className}`}
      />
    </div>
  );
}
