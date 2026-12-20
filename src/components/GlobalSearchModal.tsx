import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import type { Language, MuseumData, SearchResult } from '../types/museum';
import { globalSearch } from '../utils/museumLogic';

const TYPE_LABELS: Record<SearchResult['type'], { en: string; si: string }> = {
  book: { en: 'Book', si: 'කෘතිය' },
  timeline: { en: 'Timeline', si: 'කාලරේඛාව' },
  biography: { en: 'Biography', si: 'ජීවිත කතාව' },
  museum: { en: 'Museum', si: 'කෞතුකාගාරය' },
  gallery: { en: 'Gallery', si: 'ගැලරිය' },
  philosophy: { en: 'Philosophy', si: 'දර්ශනය' },
  reference: { en: 'Reference', si: 'මූලාශ්‍රය' },
};

export function GlobalSearchModal({
  open,
  lang,
  data,
  onClose,
  onSelectResult,
}: {
  open: boolean;
  lang: Language;
  data: MuseumData;
  onClose: () => void;
  onSelectResult: (result: SearchResult) => void;
}) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      window.setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const results = useMemo(() => globalSearch(data, query, lang), [data, query, lang]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={lang === 'si' ? 'ඩිජිටල් පුස්තකාල ගවේෂණය' : 'Global Digital Library Search'}
      className="fixed inset-0 z-[85] bg-[#2B1B12]/85 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl paper-texture border border-[#C5A46D]/60 shadow-2xl overflow-hidden animate-folio-open"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#C5A46D]/35 bg-[#FFFFFF]">
          <Search className="w-5 h-5 text-[#4B3021] shrink-0" />
          <label htmlFor="global-search-input" className="sr-only">
            {lang === 'si' ? 'ගවේෂණය කරන්න' : 'Search archive'}
          </label>
          <input
            ref={inputRef}
            id="global-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              lang === 'si'
                ? 'කෘති, සිදුවීම්, චරිත, කොග්ගල හෝ කෞතුකාගාර අංග සොයන්න...'
                : 'Search books, characters, Koggala, timeline, or museum halls...'
            }
            className="flex-1 bg-transparent text-base text-[#2B1B12] placeholder:text-[#795638]/65 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 text-[#4B3021] hover:bg-[#F3E6CF]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto museum-scroll">
          {!query.trim() ? (
            <div className="p-8 text-center">
              <p className="text-xs tracking-[0.16em] text-[#795638] mb-3">
                {lang === 'si' ? 'ජනප්‍රිය සෙවුම්' : 'Suggested Searches'}
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Gamperaliya', 'Madol Doova', 'Koggala', 'Viragaya', '1944', 'ගම්පෙරළිය', 'මඩොල් දූව'].map(
                  (term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setQuery(term)}
                      className="px-3 py-1.5 text-xs border border-[#C5A46D]/40 bg-[#FFFFFF] text-[#4B3021] hover:bg-[#4B3021] hover:text-[#FFFFFF] transition-colors"
                    >
                      {term}
                    </button>
                  ),
                )}
              </div>
            </div>
          ) : results.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#795638]">
              {lang === 'si'
                ? `"${query}" සඳහා ගැළපෙන ප්‍රතිඵල හමු නොවීය.`
                : `No matching archive entries found for "${query}".`}
            </div>
          ) : (
            <ul className="divide-y divide-[#C5A46D]/20">
              {results.map((res) => (
                <li key={res.id}>
                  <button
                    type="button"
                    onClick={() => onSelectResult(res)}
                    className="w-full text-left px-5 py-4 hover:bg-[#F3E6CF] transition-colors flex items-start justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-[11px] text-[#795638]">
                        <span className="font-semibold text-[#4B3021]">
                          {lang === 'si' ? TYPE_LABELS[res.type].si : TYPE_LABELS[res.type].en}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{res.subtitle}</span>
                      </div>
                      <p className="mt-1 font-editorial text-xl font-semibold text-[#4B3021] truncate">
                        {res.title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#5E4431] line-clamp-2">{res.snippet}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#C5A46D] shrink-0 mt-2" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
