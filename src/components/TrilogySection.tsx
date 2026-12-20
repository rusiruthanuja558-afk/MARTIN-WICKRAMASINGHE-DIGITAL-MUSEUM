import { ArrowRight } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import type { Book, Language } from '../types/museum';
import { BookCoverPlate } from './BookCoverPlate';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

export function TrilogySection({
  lang,
  books,
  onSelectBook,
}: {
  lang: Language;
  books: Book[];
  onSelectBook: (book: Book) => void;
}) {
  const trilogyBooks = ['gamperaliya', 'kaliyugaya', 'yuganthaya']
    .map((id) => books.find((b) => b.id === id))
    .filter((b): b is Book => Boolean(b));

  const stages = [
    {
      step: 'I',
      era: { en: 'Feudal Village Decline', si: 'වැඩවසම් ගමේ පිරිහීම' },
      location: { en: 'Koggala · Turn of the 20th Century', si: 'කොග්ගල · 20 වන සියවස ආරම්භය' },
      publishedNote: 'Published 1944',
    },
    {
      step: 'II',
      era: { en: 'Urban Transition', si: 'නාගරික සංක්‍රමණය' },
      location: { en: 'Colombo · Mid-Century Friction', si: 'කොළඹ · පරම්පරා අතර ගැටුම' },
      publishedNote: 'Published 1957',
    },
    {
      step: 'III',
      era: { en: 'Industrial Awakening', si: 'කාර්මික පෙරළිය' },
      location: { en: 'Modern Ceylon · Capital & Labor', si: 'නූතන ලංකාව · ධනවාදය හා ශ්‍රමය' },
      publishedNote: 'Published 1949',
    },
  ];

  return (
    <section id="trilogy" className="relative overflow-hidden bg-[#3D2619] text-[#FFFFFF] py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="absolute inset-0 opacity-18 pointer-events-none" aria-hidden="true">
        <SafeHeritageImage
          src={IMAGE_ASSETS.mw_grounds_authentic}
          alt="Martin Wickramasinghe ancestral museum grounds in Koggala"
          fallbackTitle="Koggala Trilogy"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#3D2619] via-[#4B3021]/92 to-[#3D2619]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#D4AF37]">
            {lang === 'si' ? '04 · ප්‍රකට තුන් ඈඳුතු නවකතාව' : '04 · The Famous Koggala Trilogy'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
            {lang === 'si'
              ? 'ගම්පෙරළිය · කලියුගය · යුගාන්තය'
              : 'Three Generations of Transformation'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#FFFFFF]/82">
            {lang === 'si'
              ? 'කොග්ගල වැඩවසම් ගමෙන් ඇරඹී කොළඹ නාගරික සමාජය හරහා නූතන කම්කරු විඥානය දක්වා විහිදෙන සමාජ පෙරළියේ මහා ආඛ්‍යානය.'
              : 'Presented below in narrative order. Notably, Yuganthaya (1949) was published eight years before Kaliyugaya (1957), which later bridged the rural village to the modern capital.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch relative">
          {trilogyBooks.map((book, idx) => {
            const stage = stages[idx];
            return (
              <article
                key={book.id}
                className="flex flex-col items-center text-center border border-[#C5A46D]/35 bg-[#3D2619]/75 backdrop-blur-sm p-7 sm:p-8"
              >
                <div className="text-xs tracking-[0.22em] text-[#D4AF37] mb-5">
                  {lang === 'si' ? `කොටස ${stage.step}` : `Volume ${stage.step}`} · {stage.publishedNote}
                </div>

                <button
                  type="button"
                  onClick={() => onSelectBook(book)}
                  aria-label={`Explore ${book.titleEn}`}
                  className="mb-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5A46D]"
                >
                  <BookCoverPlate book={book} lang={lang} size="md" />
                </button>

                <h3 className="font-editorial text-3xl font-semibold text-[#FFFFFF]">
                  {lang === 'si' ? book.titleSi : book.titleEn.replace(/\s*\(.*?\)\s*/g, '')}
                </h3>
                <p className="mt-1 text-sm text-[#D4AF37]">
                  {lang === 'si' ? stage.era.si : stage.era.en}
                </p>
                <p className="mt-1 text-xs text-[#FFFFFF]/65">
                  {lang === 'si' ? stage.location.si : stage.location.en}
                </p>

                <p className="mt-4 text-sm leading-[1.75] text-[#FFFFFF]/85 flex-1">
                  {lang === 'si' ? book.summary.si : book.summary.en}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectBook(book)}
                  className="mt-6 inline-flex items-center gap-2 text-xs tracking-[0.12em] text-[#D4AF37] hover:text-[#FFFFFF] border-b border-[#C5A46D]/50 pb-1 transition-colors"
                >
                  <span>{lang === 'si' ? 'කෘතිය ගවේෂණය කරන්න' : 'Explore Volume'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
