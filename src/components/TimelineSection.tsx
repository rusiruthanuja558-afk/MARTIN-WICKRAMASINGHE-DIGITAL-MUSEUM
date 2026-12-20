import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown, ChevronUp, Columns3, List } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import type { Language, TimelineEvent } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

gsap.registerPlugin(ScrollTrigger);

type EraFilter = 'all' | TimelineEvent['era'];

const ERA_LABELS: Record<EraFilter, { en: string; si: string }> = {
  all: { en: 'All Years', si: 'සියලුම වසර' },
  'early-life': { en: 'Early Life', si: 'මුල් අවධිය' },
  journalism: { en: 'Journalism', si: 'පුවත්පත් යුගය' },
  'major-works': { en: 'Major Works', si: 'විශිෂ්ට කෘති' },
  'later-years': { en: 'Later Years', si: 'පසුකාලීන දිවිය' },
};

export function TimelineSection({
  lang,
  events,
}: {
  lang: Language;
  events: TimelineEvent[];
}) {
  const [layout, setLayout] = useState<'vertical' | 'horizontal'>('vertical');
  const [era, setEra] = useState<EraFilter>('all');
  const [expandedId, setExpandedId] = useState<string | null>(events[0]?.id ?? null);
  const timelineWrapRef = useRef<HTMLDivElement>(null);
  const timelineLineRef = useRef<HTMLDivElement>(null);

  const visible = [...events]
    .filter((ev) => era === 'all' || ev.era === era)
    .sort((a, b) => a.year - b.year);

  useEffect(() => {
    if (layout !== 'vertical') return;
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !timelineWrapRef.current || !timelineLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        timelineLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineWrapRef.current,
            start: 'top 72%',
            end: 'bottom 78%',
            scrub: 0.4,
          },
        },
      );
    }, timelineWrapRef);

    return () => ctx.revert();
  }, [layout, era]);

  return (
    <section id="timeline" className="vintage-brown-texture text-[#FFFFFF] py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#D4AF37] tabular-nums">
            {lang === 'si' ? '02 · ජීවන කාලරේඛාව (1890 – 1976)' : '02 · Life Timeline (1890 – 1976)'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#FFFFFF]">
            {lang === 'si' ? 'සියවසක සාහිත්‍ය සටහන්' : 'Chronology of a Literary Century'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#FFFFFF]/80">
            {lang === 'si'
              ? 'සිරස් හෝ තිරස් ආකාරයෙන් 1890 සිට 1976 දක්වා වැදගත් ඓතිහාසික සන්ධිස්ථාන ගවේෂණය කරන්න.'
              : 'Explore verified milestones from 1890 to 1976 in either editorial vertical or scrolling horizontal format.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Controls: Era Filters + Vertical/Horizontal Toggle */}
        <div className="mt-12 flex flex-col md:flex-row items-center justify-between gap-4 border-y border-[#C5A46D]/25 py-4">
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {(Object.keys(ERA_LABELS) as EraFilter[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setEra(key)}
                aria-pressed={era === key}
                className={`px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  era === key
                    ? 'bg-[#C5A46D] text-[#2B1B12]'
                    : 'text-[#FFFFFF]/80 hover:text-[#FFFFFF] border border-[#C5A46D]/25 hover:border-[#C5A46D]/60'
                }`}
              >
                {lang === 'si' ? ERA_LABELS[key].si : ERA_LABELS[key].en}
              </button>
            ))}
          </div>

          <div
            role="group"
            aria-label="Timeline layout toggle"
            className="flex items-center border border-[#C5A46D]/40 divide-x divide-[#C5A46D]/30 shrink-0"
          >
            <button
              type="button"
              onClick={() => setLayout('vertical')}
              aria-pressed={layout === 'vertical'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs whitespace-nowrap transition-colors ${
                layout === 'vertical'
                  ? 'bg-[#C5A46D] text-[#2B1B12] font-semibold'
                  : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
              }`}
            >
              <List className="w-3.5 h-3.5" />
              <span>{lang === 'si' ? 'සිරස්' : 'Vertical'}</span>
            </button>
            <button
              type="button"
              onClick={() => setLayout('horizontal')}
              aria-pressed={layout === 'horizontal'}
              className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs whitespace-nowrap transition-colors ${
                layout === 'horizontal'
                  ? 'bg-[#C5A46D] text-[#2B1B12] font-semibold'
                  : 'text-[#FFFFFF]/85 hover:text-[#FFFFFF]'
              }`}
            >
              <Columns3 className="w-3.5 h-3.5" />
              <span>{lang === 'si' ? 'තිරස්' : 'Horizontal'}</span>
            </button>
          </div>
        </div>

        {/* Vertical Timeline Layout */}
        {layout === 'vertical' ? (
          <div ref={timelineWrapRef} className="mt-12 relative max-w-4xl mx-auto">
            {/* Base subtle rail */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-28 top-0 bottom-0 w-px bg-[#C5A46D]/25"
            />
            {/* Animated golden timeline line drawn on scroll */}
            <div
              ref={timelineLineRef}
              aria-hidden="true"
              style={{ transformOrigin: 'top center' }}
              className="hidden sm:block absolute left-28 top-0 bottom-0 w-[2px] -ml-[0.5px] bg-gradient-to-b from-[#D4AF37] via-[#C5A46D] to-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.45)]"
            />
            <div className="space-y-6">
              {visible.map((ev) => {
                const isOpen = expandedId === ev.id;
                return (
                  <div
                    key={ev.id}
                    className="timeline-card grid grid-cols-1 sm:grid-cols-[7rem_1fr] gap-3 sm:gap-8 items-start"
                  >
                    <div className="sm:text-right sm:pr-4 pt-1">
                      <span className="font-editorial text-2xl sm:text-3xl font-semibold text-[#D4AF37] tabular-nums">
                        {ev.year}
                      </span>
                      {ev.dateLabel && (
                        <p className="text-[11px] text-[#FFFFFF]/65 tabular-nums mt-0.5">
                          {ev.dateLabel}
                        </p>
                      )}
                    </div>

                    <div
                      className={`relative border bg-[#3D2619]/65 transition-colors duration-300 ${
                        isOpen ? 'border-[#D4AF37]/70' : 'border-[#C5A46D]/30 hover:border-[#C5A46D]/65'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`hidden sm:block absolute -left-[37px] top-5 w-2.5 h-2.5 rotate-45 transition-transform duration-300 ${
                          isOpen ? 'bg-[#D4AF37] scale-125 shadow-[0_0_8px_rgba(212,175,55,0.6)]' : 'bg-[#C5A46D]'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : ev.id)}
                        aria-expanded={isOpen}
                        className="w-full text-left px-6 py-5 flex items-start justify-between gap-4"
                      >
                        <div>
                          <h3 className="font-editorial text-2xl text-[#FFFFFF] font-medium">
                            {lang === 'si' ? ev.title.si : ev.title.en}
                          </h3>
                          <p className="mt-1.5 text-sm text-[#FFFFFF]/80 leading-relaxed">
                            {lang === 'si' ? ev.description.si : ev.description.en}
                          </p>
                        </div>
                        <span className="mt-1 text-[#C5A46D] shrink-0 transition-transform duration-300">
                          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </span>
                      </button>

                      <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                        <div>
                          <div className="px-6 pb-6 pt-1 border-t border-[#C5A46D]/20">
                            <div
                              className={`grid grid-cols-1 ${
                                ev.imageKey ? 'md:grid-cols-12 gap-5' : ''
                              } pt-4`}
                            >
                              <div className={ev.imageKey ? 'md:col-span-7' : ''}>
                                <p className="text-sm leading-[1.8] text-[#FFFFFF]/88">
                                  {lang === 'si' ? ev.details.si : ev.details.en}
                                </p>
                                {ev.sourceNote && (
                                  <p className="mt-3 text-xs text-[#D4AF37]/80">
                                    {lang === 'si' ? 'මූලාශ්‍රය: ' : 'Source: '}
                                    {ev.sourceNote}
                                  </p>
                                )}
                              </div>
                              {ev.imageKey && (
                                <figure className="md:col-span-5">
                                  <div className="aspect-[16/10] border border-[#C5A46D]/30 overflow-hidden">
                                    <SafeHeritageImage
                                      src={IMAGE_ASSETS[ev.imageKey]}
                                      alt={ev.caption ? (lang === 'si' ? ev.caption.si : ev.caption.en) : ev.title.en}
                                      fallbackTitle={ev.title.en}
                                    />
                                  </div>
                                  {ev.caption && (
                                    <figcaption className="mt-2 text-[11px] text-[#FFFFFF]/65 italic">
                                      {lang === 'si' ? ev.caption.si : ev.caption.en}
                                    </figcaption>
                                  )}
                                </figure>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* Horizontal Scrolling Timeline Layout */
          <div className="mt-12 overflow-x-auto pb-6 museum-scroll">
            <div className="flex items-stretch gap-5 min-w-max pr-6 relative pt-6">
              <div
                aria-hidden="true"
                className="absolute left-0 right-0 top-[2.6rem] h-px bg-[#C5A46D]/35"
              />
              {visible.map((ev) => (
                <article
                  key={ev.id}
                  className="w-[310px] sm:w-[340px] flex flex-col border border-[#C5A46D]/35 bg-[#3D2619]/80 p-5 relative"
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-editorial text-3xl font-semibold text-[#D4AF37] tabular-nums bg-[#3D2619] pr-3">
                      {ev.year}
                    </span>
                    <span className="w-2 h-2 rotate-45 bg-[#C5A46D]" aria-hidden="true" />
                  </div>
                  {ev.imageKey && (
                    <div className="aspect-[16/10] mb-4 border border-[#C5A46D]/25 overflow-hidden">
                      <SafeHeritageImage
                        src={IMAGE_ASSETS[ev.imageKey]}
                        alt={ev.title.en}
                        fallbackTitle={ev.title.en}
                      />
                    </div>
                  )}
                  <h3 className="font-editorial text-2xl font-medium text-[#FFFFFF]">
                    {lang === 'si' ? ev.title.si : ev.title.en}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFFFFF]/80 leading-relaxed">
                    {lang === 'si' ? ev.description.si : ev.description.en}
                  </p>
                  <p className="mt-3 pt-3 border-t border-[#C5A46D]/20 text-xs text-[#FFFFFF]/72 leading-relaxed flex-1">
                    {lang === 'si' ? ev.details.si : ev.details.en}
                  </p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
