import { ExternalLink, ShieldCheck } from 'lucide-react';
import type { Language, ReferenceSource } from '../types/museum';
import { LotusDivider } from './SriLankaMotifs';

export function ReferencesAboutSection({
  lang,
  references,
  onOpenAdmin,
}: {
  lang: Language;
  references: ReferenceSource[];
  onOpenAdmin: () => void;
}) {
  return (
    <>
      {/* Trusted Sources & References */}
      <section id="references" className="paper-texture py-20 sm:py-24 border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-6 sm:px-8">
          <div className="text-center max-w-3xl mx-auto reveal-section">
            <p className="text-xs tracking-[0.22em] text-[#795638]">
              {lang === 'si' ? '11 · විශ්වසනීය මූලාශ්‍ර' : '11 · Trusted Sources & Attribution'}
            </p>
            <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
              {lang === 'si' ? 'විද්වත් සහ නිල යොමු' : 'Verified Research References'}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
              {lang === 'si'
                ? 'සියලුම දින වකවානු, කෘති නාමයන් සහ ජීවන තොරතුරු විශ්වසනීය නිල සහ ශාස්ත්‍රීය මූලාශ්‍ර ඇසුරෙන් තහවුරු කර ඇත.'
                : 'Biographical facts, publication years, and bibliographic entries are cross-referenced with official Trust resources and Sri Lankan archival records.'}
            </p>
            <LotusDivider tone="gold" className="mt-7" />
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            {references.map((ref) => (
              <article
                key={ref.id}
                className="border border-[#C5A46D]/35 bg-[#FFFFFF] p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs tracking-[0.14em] text-[#795638]">{ref.organization}</p>
                  <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? ref.title.si : ref.title.en}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#5E4431]">
                    {lang === 'si' ? ref.description.si : ref.description.en}
                  </p>
                </div>
                <a
                  href={ref.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#4B3021] hover:text-[#795638] underline underline-offset-4"
                >
                  <span>{ref.url}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="ivory-texture py-20 sm:py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-7">
            <p className="text-xs tracking-[0.22em] text-[#795638]">
              {lang === 'si' ? '12 · වෙබ් අඩවිය ගැන' : '12 · About This Museum'}
            </p>
            <h2 className="mt-2 font-editorial text-3xl sm:text-4xl font-semibold text-[#4B3021]">
              {lang === 'si' ? 'අධ්‍යාපනික උපහාර ව්‍යාපෘතියකි' : 'An Educational Literary Tribute'}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.82] text-[#2B1B12]/88">
              {lang === 'si'
                ? 'මෙම ඩිජිටල් කෞතුකාගාරය සිසුන්, පර්යේෂකයන් සහ ලෝක පුරා සාහිත්‍ය ලෝලීන් වෙනුවෙන් මාර්ටින් වික්‍රමසිංහයන්ගේ ජීවිතය, කෘති සහ සංස්කෘතික උරුමය ඉංග්‍රීසි හා සිංහල භාෂා දෙකෙන්ම ගවේෂණය කිරීම සඳහා නිර්මාණය කරන ලදී.'
                : 'Built as an accessible bilingual resource for students, educators, and international readers, this digital literary museum celebrates the enduring achievements of Martin Wickramasinghe while respecting copyright and archival authenticity.'}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#795638]">
              {lang === 'si'
                ? 'මෙය මාර්ටින් වික්‍රමසිංහ භාරකාර මණ්ඩලයේ නිල වෙබ් අඩවියක් නොවේ. කිසිදු ප්‍රකාශන හිමිකම් සහිත සම්පූර්ණ කෘතියක් හෝ ව්‍යාජ AI ආලේඛ්‍ය ඡායාරූපයක් මෙහි ඇතුළත් කර නොමැත.'
                : 'Disclaimer: This is an independent educational tribute website and is not affiliated with the Martin Wickramasinghe Trust. Full copyrighted books and synthetic historical portraits are intentionally excluded.'}
            </p>
          </div>

          <div className="md:col-span-5 border border-[#C5A46D]/40 bg-[#FFFFFF] p-6">
            <div className="flex items-center gap-2 text-[#4B3021] font-semibold text-sm">
              <ShieldCheck className="w-4 h-4 text-[#C5A46D]" />
              <span>{lang === 'si' ? 'පරිපාලන සහ සංස්කරණ පුවරුව' : 'Curator Studio (Demo Mode)'}</span>
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#5E4431]">
              {lang === 'si'
                ? 'පොත්, ජීවන කාලරේඛාව, ගැලරිය, ප්‍රශ්නාවලිය සහ මුල් පිටුවේ පෙළ සංස්කරණය කිරීමට දේශීය Curator Studio භාවිත කළ හැක. සියලු වෙනස්කම් ඔබගේ බ්‍රව්සරයේ localStorage හි සුරැකේ.'
                : 'Manage books, timeline milestones, gallery entries, quiz questions, references, and homepage banners inside the local Curator Studio. Changes persist locally in your browser without hardcoded passwords.'}
            </p>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="mt-5 w-full px-4 py-2.5 bg-[#4B3021] text-[#FFFFFF] text-xs font-semibold tracking-wide hover:bg-[#795638] transition-colors"
            >
              {lang === 'si' ? 'Curator Studio විවෘත කරන්න' : 'Open Curator Studio'}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
