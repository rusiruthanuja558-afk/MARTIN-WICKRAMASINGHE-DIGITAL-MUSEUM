import { useEffect, useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Search, X } from 'lucide-react';
import { BOOK_GENRES, GENRE_LABELS } from '../data/uiStrings';
import type { Book, BookGenre, Language } from '../types/museum';
import {
  type BookSortOption,
  filterAndSortBooks,
  getRelatedBooks,
} from '../utils/museumLogic';
import { BookCoverPlate } from './BookCoverPlate';
import { LotusDivider } from './SriLankaMotifs';

export function BookDetailModal({
  book,
  allBooks,
  lang,
  onClose,
  onSelectBook,
}: {
  book: Book;
  allBooks: Book[];
  lang: Language;
  onClose: () => void;
  onSelectBook: (next: Book) => void;
}) {
  const related = useMemo(() => getRelatedBooks(allBooks, book), [allBooks, book]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6 bg-[#2B1B12]/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto museum-scroll paper-texture border border-[#C5A46D]/60 shadow-2xl animate-book-modal-turn"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'si' ? 'වසන්න' : 'Close book details'}
          className="absolute top-4 right-4 z-10 p-2 text-[#4B3021] hover:bg-[#4B3021] hover:text-[#FFFFFF] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 sm:p-10">
          <div className="md:col-span-4 flex flex-col items-center">
            <BookCoverPlate book={book} lang={lang} size="lg" />
            <p className="mt-4 text-[11px] text-center text-[#795638] italic">
              {lang === 'si'
                ? 'කලාත්මක මුද්‍රණ කවර නිරූපණයකි'
                : 'Typographic tribute cover plate'}
            </p>
          </div>

          <div className="md:col-span-8">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#795638] tracking-[0.1em]">
              <span className="tabular-nums font-semibold">{book.year}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'si' ? GENRE_LABELS[book.genre].si : GENRE_LABELS[book.genre].en}</span>
              {book.isTrilogy && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#4B3021] font-medium">
                    {lang === 'si' ? 'තුන් ඈඳුතු නවකතාව' : 'Koggala Trilogy'}
                  </span>
                </>
              )}
            </div>

            <h3
              id="book-modal-title"
              className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#4B3021]"
            >
              {book.titleSi}
            </h3>
            <p className="mt-1 font-editorial text-xl text-[#795638] italic">
              {book.titleEn}
            </p>

            <div className="mt-6 space-y-4 border-t border-[#C5A46D]/30 pt-5">
              <div>
                <h4 className="text-xs tracking-[0.16em] text-[#795638] mb-1.5 font-semibold">
                  {lang === 'si' ? 'මුල් සාරාංශය' : 'Original Summary'}
                </h4>
                <p className="text-[15px] leading-[1.8] text-[#2B1B12]/90">
                  {lang === 'si' ? book.summary.si : book.summary.en}
                </p>
              </div>

              <div>
                <h4 className="text-xs tracking-[0.16em] text-[#795638] mb-1.5 font-semibold">
                  {lang === 'si' ? 'සාහිත්‍යමය වැදගත්කම' : 'Literary Significance'}
                </h4>
                <p className="text-sm leading-relaxed text-[#5E4431]">
                  {lang === 'si' ? book.significance.si : book.significance.en}
                </p>
              </div>

              <p className="text-xs text-[#795638] border-t border-[#C5A46D]/20 pt-3">
                {lang === 'si' ? book.publisherNote.si : book.publisherNote.en}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={book.readingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#4B3021] text-[#FFFFFF] text-xs font-medium tracking-wide hover:bg-[#795638] transition-colors"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>{lang === 'si' ? 'නිල ප්‍රකාශන තොරතුරු' : 'Authorized Edition Info'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <span className="text-xs text-[#795638]">
                {lang === 'si' ? 'මූලාශ්‍රය: ' : 'Source: '}
                {book.sourceLabel}
              </span>
            </div>

            {related.length > 0 && (
              <div className="mt-8 pt-5 border-t border-[#C5A46D]/30">
                <h4 className="text-xs tracking-[0.16em] text-[#795638] mb-3 font-semibold">
                  {lang === 'si' ? 'සබැඳි කෘති' : 'Related Works'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => onSelectBook(rel)}
                      className="text-left p-3 border border-[#C5A46D]/30 hover:bg-[#F3E6CF] transition-colors"
                    >
                      <span className="text-[11px] text-[#795638] tabular-nums">{rel.year}</span>
                      <p className="font-sinhala text-sm font-semibold text-[#4B3021] mt-0.5 truncate">
                        {rel.titleSi}
                      </p>
                      <p className="text-xs text-[#5E4431] truncate">{rel.titleEn}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function BookLibrarySection({
  lang,
  books,
  onSelectBook,
}: {
  lang: Language;
  books: Book[];
  onSelectBook: (book: Book) => void;
}) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState<BookGenre | 'All'>('All');
  const [sort, setSort] = useState<BookSortOption>('year-asc');

  const results = useMemo(
    () => filterAndSortBooks(books, { query, genre, sort }),
    [books, query, genre, sort],
  );

  return (
    <section id="library" className="ivory-texture py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#795638]">
            {lang === 'si' ? '03 · ඩිජිටල් පුස්තකාලය' : '03 · Digital Book Library'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
            {lang === 'si' ? 'සාහිත්‍ය කෘති සංග්‍රහය' : 'The Complete Curated Shelf'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
            {lang === 'si'
              ? 'ප්‍රකාශන හිමිකම් ඇති සම්පූර්ණ කෘති වෙනුවට තහවුරු කළ ප්‍රකාශන වර්ෂ, මුල් සාරාංශ සහ නිල කියවීම් සබැඳි මෙහි ඉදිරිපත් කෙරේ.'
              : 'Browse verified titles, publication dates, original summaries, and authorized reference links across ten literary disciplines. No copyrighted books are reproduced.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Search & Sort Toolbar */}
        <div className="mt-12 border-y border-[#C5A46D]/30 py-5 space-y-4">
          <div className="flex flex-col md:flex-row gap-3.5 items-stretch md:items-center justify-between">
            <div className="relative flex-1 max-w-lg">
              <Search className="w-4 h-4 text-[#795638] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <label htmlFor="library-search" className="sr-only">
                {lang === 'si' ? 'කෘති සොයන්න' : 'Search books'}
              </label>
              <input
                id="library-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'si'
                    ? 'නවකතාවක්, වර්ෂයක් හෝ විෂයක් සොයන්න...'
                    : 'Search by Sinhala title, English title, year, or topic...'
                }
                className="w-full pl-10 pr-4 py-2.5 bg-[#FFFFFF] border border-[#C5A46D]/45 text-sm text-[#2B1B12] placeholder:text-[#795638]/65 focus:outline-none focus:border-[#4B3021]"
              />
            </div>

            <div className="flex items-center gap-3">
              <label htmlFor="library-sort" className="text-xs text-[#795638] whitespace-nowrap">
                {lang === 'si' ? 'පෙළගැස්ම:' : 'Sort by:'}
              </label>
              <select
                id="library-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as BookSortOption)}
                className="px-3 py-2 bg-[#FFFFFF] border border-[#C5A46D]/45 text-sm text-[#2B1B12] focus:outline-none focus:border-[#4B3021]"
              >
                <option value="year-asc">{lang === 'si' ? 'පැරණිතම සිට නවතම' : 'Year (Oldest First)'}</option>
                <option value="year-desc">{lang === 'si' ? 'නවතම සිට පැරණිතම' : 'Year (Newest First)'}</option>
                <option value="title-en">{lang === 'si' ? 'ඉංග්‍රීසි නම අනුව' : 'Title (A–Z)'}</option>
                <option value="title-si">{lang === 'si' ? 'සිංහල නම අනුව' : 'Sinhala Title'}</option>
              </select>
              <span className="text-xs text-[#795638] tabular-nums whitespace-nowrap hidden sm:inline">
                {results.length} {lang === 'si' ? 'කෘති' : results.length === 1 ? 'work' : 'works'}
              </span>
            </div>
          </div>

          {/* 10 Category Filter Buttons */}
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Book categories">
            <button
              type="button"
              onClick={() => setGenre('All')}
              aria-pressed={genre === 'All'}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                genre === 'All'
                  ? 'bg-[#4B3021] text-[#FFFFFF]'
                  : 'text-[#5E4431] border border-[#C5A46D]/30 hover:bg-[#F3E6CF]'
              }`}
            >
              {lang === 'si' ? 'සියල්ල' : 'All'}
            </button>
            {BOOK_GENRES.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGenre(g)}
                aria-pressed={genre === g}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  genre === g
                    ? 'bg-[#4B3021] text-[#FFFFFF]'
                    : 'text-[#5E4431] border border-[#C5A46D]/30 hover:bg-[#F3E6CF]'
                }`}
              >
                {lang === 'si' ? GENRE_LABELS[g].si : GENRE_LABELS[g].en}
              </button>
            ))}
          </div>
        </div>

        {/* Book Grid */}
        {results.length === 0 ? (
          <div className="mt-16 py-16 text-center border border-[#C5A46D]/30 bg-[#F3E6CF]/45">
            <p className="font-editorial text-2xl text-[#4B3021]">
              {lang === 'si' ? 'ගැළපෙන කෘති හමු නොවීය.' : 'No matching works found.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setGenre('All');
              }}
              className="mt-4 px-5 py-2 text-xs bg-[#4B3021] text-[#FFFFFF] hover:bg-[#795638] transition-colors"
            >
              {lang === 'si' ? 'සියලු පෙරහන් ඉවත් කරන්න' : 'Reset Filters'}
            </button>
          </div>
        ) : (
          <div
            data-testid="book-grid"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12"
          >
            {results.map((book) => (
              <article
                key={book.id}
                className="flex flex-col border-b border-[#C5A46D]/30 pb-8 group"
              >
                <div className="flex justify-center py-6 bg-[#F3E6CF]/65 border border-[#C5A46D]/25 group-hover:border-[#D4AF37]/70 group-hover:bg-[#F3E6CF]/85 transition-colors duration-300">
                  <button
                    type="button"
                    onClick={() => onSelectBook(book)}
                    aria-label={`Explore ${book.titleEn}`}
                    className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B3021]"
                  >
                    <BookCoverPlate book={book} lang={lang} size="md" />
                  </button>
                </div>

                <div className="mt-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs text-[#795638]">
                    <span className="tabular-nums font-semibold">{book.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'si' ? GENRE_LABELS[book.genre].si : GENRE_LABELS[book.genre].en}</span>
                  </div>

                  <h3 className="mt-1.5 font-sinhala text-xl font-semibold text-[#4B3021]">
                    {book.titleSi}
                  </h3>
                  <p className="font-editorial text-lg text-[#795638] italic leading-snug">
                    {book.titleEn}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-[#5E4431] line-clamp-3 flex-1">
                    {lang === 'si' ? book.summary.si : book.summary.en}
                  </p>

                  <div className="mt-5 pt-3 border-t border-[#C5A46D]/20 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onSelectBook(book)}
                      className="text-xs font-semibold tracking-[0.1em] text-[#4B3021] hover:text-[#795638] transition-colors"
                    >
                      {lang === 'si' ? 'කෘතිය ගවේෂණය කරන්න →' : 'Explore Book →'}
                    </button>
                    <a
                      href={book.readingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#795638] hover:text-[#4B3021] inline-flex items-center gap-1"
                    >
                      <span>{lang === 'si' ? 'මූලාශ්‍රය' : 'Source'}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
