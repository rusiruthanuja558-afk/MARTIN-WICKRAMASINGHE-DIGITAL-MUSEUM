import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Maximize2, X, ZoomIn, ZoomOut } from 'lucide-react';
import { IMAGE_ASSETS } from '../data/assets';
import { GALLERY_CATEGORIES, GALLERY_CATEGORY_LABELS } from '../data/uiStrings';
import type { GalleryCategory, GalleryItem, Language } from '../types/museum';
import { LotusDivider, SafeHeritageImage } from './SriLankaMotifs';

export function GallerySection({
  lang,
  items,
}: {
  lang: Language;
  items: GalleryItem[];
}) {
  const [category, setCategory] = useState<GalleryCategory | 'All'>('All');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);

  const visible = category === 'All' ? items : items.filter((i) => i.category === category);
  const activeItem = lightboxIdx !== null ? visible[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setZoom(1);
        setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % visible.length));
      }
      if (e.key === 'ArrowLeft') {
        setZoom(1);
        setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + visible.length) % visible.length));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, visible.length]);

  const openItem = (index: number) => {
    setZoom(1);
    setLightboxIdx(index);
  };

  return (
    <section id="gallery" className="ivory-texture py-24 sm:py-28 border-b border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <div className="text-center max-w-3xl mx-auto reveal-section">
          <p className="text-xs tracking-[0.22em] text-[#795638]">
            {lang === 'si' ? '07 · ඡායාරූප සහ කලා ගැලරිය' : '07 · Photo & Visual Archive'}
          </p>
          <h2 className="mt-3 font-editorial text-4xl sm:text-5xl font-semibold text-[#4B3021]">
            {lang === 'si' ? 'සංරක්ෂණ සහ කලාත්මක දසුන්' : 'Archival Plates & Visualizations'}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5E4431]">
            {lang === 'si'
              ? 'සැබෑ ඓතිහාසික ඡායාරූප යොමු සහ කලාත්මක නිර්මාණ මෙහි පැහැදිලිව වෙන් කර දක්වා ඇත.'
              : 'Every plate identifies whether it is an original artistic visualization or an archival reference linking to verified holdings of the Martin Wickramasinghe Trust.'}
          </p>
          <LotusDivider tone="gold" className="mt-7" />
        </div>

        {/* Category Filter Buttons */}
        <div
          className="mt-12 flex flex-wrap justify-center gap-1.5"
          role="group"
          aria-label="Gallery categories"
        >
          <button
            type="button"
            onClick={() => {
              setCategory('All');
              setLightboxIdx(null);
            }}
            aria-pressed={category === 'All'}
            className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              category === 'All'
                ? 'bg-[#4B3021] text-[#FFFFFF]'
                : 'text-[#5E4431] border border-[#C5A46D]/30 hover:bg-[#F3E6CF]'
            }`}
          >
            {lang === 'si' ? 'සියල්ල' : 'All'}
          </button>
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategory(cat);
                setLightboxIdx(null);
              }}
              aria-pressed={category === cat}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                category === cat
                  ? 'bg-[#4B3021] text-[#FFFFFF]'
                  : 'text-[#5E4431] border border-[#C5A46D]/30 hover:bg-[#F3E6CF]'
              }`}
            >
              {lang === 'si' ? GALLERY_CATEGORY_LABELS[cat].si : GALLERY_CATEGORY_LABELS[cat].en}
            </button>
          ))}
        </div>

        {/* Responsive Masonry Columns */}
        <div className="mt-12 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {visible.map((item, idx) => (
            <figure
              key={item.id}
              className="break-inside-avoid border border-[#C5A46D]/35 hover:border-[#D4AF37]/75 bg-[#FFFFFF] overflow-hidden group transition-all duration-300 hover:shadow-[0_16px_32px_-16px_rgba(75,48,33,0.35)]"
            >
              <button
                type="button"
                onClick={() => openItem(idx)}
                className="w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B3021]"
              >
                {item.imageKey ? (
                  <div
                    className={`relative overflow-hidden ${
                      item.aspect === 'landscape'
                        ? 'aspect-[16/10]'
                        : item.aspect === 'portrait'
                          ? 'aspect-[3/4]'
                          : 'aspect-[4/3]'
                    }`}
                  >
                    <SafeHeritageImage
                      src={IMAGE_ASSETS[item.imageKey]}
                      alt={lang === 'si' ? item.title.si : item.title.en}
                      fallbackTitle={item.title.en}
                      className="group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute bottom-3 right-3 p-1.5 bg-[#3D2619]/80 text-[#D4AF37]">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                ) : (
                  <div className="p-7 vintage-brown-texture text-[#FFFFFF] text-center heritage-frame m-3">
                    <p className="text-[11px] tracking-[0.2em] text-[#D4AF37] tabular-nums">
                      {item.yearLabel}
                    </p>
                    <p className="mt-3 font-editorial text-2xl leading-snug">
                      {lang === 'si' ? item.title.si : item.title.en}
                    </p>
                    <LotusDivider tone="gold" className="my-4" />
                    <p className="text-xs text-[#FFFFFF]/80">
                      {lang === 'si' ? 'නිල සංරක්ෂණ යොමුව' : 'Official Archive Reference'}
                    </p>
                  </div>
                )}

                <figcaption className="p-4">
                  <div className="flex flex-wrap items-center gap-x-2 text-[11px] text-[#795638]">
                    <span>
                      {lang === 'si'
                        ? GALLERY_CATEGORY_LABELS[item.category].si
                        : GALLERY_CATEGORY_LABELS[item.category].en}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {item.mediaType === 'archival-photo'
                        ? lang === 'si'
                          ? 'සැබෑ ඡායාරූපය'
                          : 'Archival Photograph'
                        : item.mediaType === 'artistic-visualization'
                          ? lang === 'si'
                            ? 'කලාත්මක දසුන'
                            : 'Artistic Visualization'
                          : lang === 'si'
                            ? 'සංරක්ෂණ යොමුව'
                            : 'Archival Reference'}
                    </span>
                  </div>
                  <h3 className="mt-1 font-editorial text-xl font-semibold text-[#4B3021]">
                    {lang === 'si' ? item.title.si : item.title.en}
                  </h3>
                  <p className="mt-1 text-xs text-[#5E4431] leading-relaxed line-clamp-2">
                    {lang === 'si' ? item.caption.si : item.caption.en}
                  </p>
                </figcaption>
              </button>
            </figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      {activeItem && lightboxIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title.en}
          className="fixed inset-0 z-[90] bg-[#2B1B12]/95 museum-spotlight backdrop-blur-md flex flex-col justify-between p-4 sm:p-8 text-[#FFFFFF]"
          onClick={() => setLightboxIdx(null)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between gap-4 border-b border-[#C5A46D]/25 pb-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs text-[#D4AF37] tabular-nums">
              {lightboxIdx + 1} / {visible.length} ·{' '}
              {lang === 'si'
                ? GALLERY_CATEGORY_LABELS[activeItem.category].si
                : GALLERY_CATEGORY_LABELS[activeItem.category].en}
            </div>
            <div className="flex items-center gap-2">
              {activeItem.imageKey && (
                <>
                  <button
                    type="button"
                    aria-label="Zoom out"
                    onClick={() => setZoom((z) => Math.max(1, Number((z - 0.25).toFixed(2))))}
                    className="p-2 text-[#FFFFFF]/85 hover:text-[#C5A46D]"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs tabular-nums text-[#D4AF37] w-11 text-center">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    type="button"
                    aria-label="Zoom in"
                    onClick={() => setZoom((z) => Math.min(2.25, Number((z + 0.25).toFixed(2))))}
                    className="p-2 text-[#FFFFFF]/85 hover:text-[#C5A46D]"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                </>
              )}
              <button
                type="button"
                aria-label="Close viewer"
                onClick={() => setLightboxIdx(null)}
                className="p-2 text-[#FFFFFF] hover:text-[#C5A46D]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Center Media */}
          <div
            className="flex-1 flex items-center justify-center overflow-auto py-6 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Previous plate"
              onClick={() => {
                setZoom(1);
                setLightboxIdx((lightboxIdx - 1 + visible.length) % visible.length);
              }}
              className="absolute left-0 sm:left-4 z-10 p-3 bg-[#3D2619]/80 border border-[#C5A46D]/40 text-[#D4AF37] hover:bg-[#4B3021]"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {activeItem.imageKey ? (
              <div
                key={activeItem.id}
                className="max-w-4xl max-h-[64vh] overflow-hidden border border-[#D4AF37]/50 p-1.5 bg-[#3D2619]/75 animate-folio-open"
              >
                <img
                  src={IMAGE_ASSETS[activeItem.imageKey]}
                  alt={activeItem.title.en}
                  style={{ transform: `scale(${zoom})` }}
                  className="max-h-[62vh] w-auto object-contain transition-transform duration-200"
                />
              </div>
            ) : (
              <div className="max-w-lg w-full heritage-frame vintage-brown-texture p-10 text-center">
                <p className="text-xs tracking-[0.22em] text-[#D4AF37]">{activeItem.yearLabel}</p>
                <h3 className="mt-3 font-editorial text-3xl text-[#FFFFFF]">
                  {lang === 'si' ? activeItem.title.si : activeItem.title.en}
                </h3>
                <LotusDivider tone="gold" className="my-5" />
                <p className="text-sm text-[#FFFFFF]/85 leading-relaxed">
                  {lang === 'si' ? activeItem.caption.si : activeItem.caption.en}
                </p>
                <a
                  href={activeItem.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#C5A46D] text-[#2B1B12] text-xs font-semibold hover:bg-[#D4AF37]"
                >
                  <span>{lang === 'si' ? 'නිල සංරක්ෂණාගාරයට යන්න' : 'Open Official Archive'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}

            <button
              type="button"
              aria-label="Next plate"
              onClick={() => {
                setZoom(1);
                setLightboxIdx((lightboxIdx + 1) % visible.length);
              }}
              className="absolute right-0 sm:right-4 z-10 p-3 bg-[#3D2619]/80 border border-[#C5A46D]/40 text-[#D4AF37] hover:bg-[#4B3021]"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Caption & Attribution */}
          <div
            className="border-t border-[#C5A46D]/25 pt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-w-3xl">
              <h3 className="font-editorial text-2xl text-[#FFFFFF]">
                {lang === 'si' ? activeItem.title.si : activeItem.title.en}
              </h3>
              <p className="mt-1 text-sm text-[#FFFFFF]/80">
                {lang === 'si' ? activeItem.caption.si : activeItem.caption.en}
              </p>
            </div>
            <div className="text-xs text-[#D4AF37]/90 sm:text-right shrink-0">
              <p>{activeItem.attribution}</p>
              <a
                href={activeItem.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[#FFFFFF] inline-flex items-center gap-1 mt-1"
              >
                <span>{lang === 'si' ? 'මූලාශ්‍ර සබැඳිය' : 'Source Link'}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
