import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/hotelData';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setSelectedIndex(null), []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="bg-[#181715] py-20 text-[#f9f6ef] sm:py-24">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.2em] text-[#dfc066] uppercase">
            Visual Showcase
          </p>
          <h2 className="mt-2 font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.12] font-bold text-white">
            Food &amp; Dining Gallery
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#c8c1b4]">
            A glimpse into appetizing plates, warm restaurant ambience, inviting dining tables, and curated presentation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              aria-label={`View ${item.title}`}
              className={`group relative h-[260px] overflow-hidden rounded-2xl border border-[#c8a23d]/25 bg-[#111110] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#dfc066] ${
                item.wide ? 'sm:col-span-2' : ''
              }`}
            >
              <ResilientImage
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#111110]/90 via-[#111110]/25 to-transparent p-6">
                <span className="text-xs font-semibold tracking-[0.14em] text-[#f0d78c] uppercase">
                  {item.category}
                </span>
                <span className="mt-1 font-display text-2xl font-semibold text-white">
                  {item.title}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activeItem.title}`}
          onClick={closeLightbox}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-5 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-4xl flex-col items-center"
          >
            <div className="mb-3 flex w-full items-center justify-between text-sm text-[#c8c1b4]">
              <span>
                {activeItem.category} · {selectedIndex! + 1} /{' '}
                {GALLERY_ITEMS.length}
              </span>
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close image preview"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dfc066]/40 text-[#f0d78c] transition-colors hover:bg-[#23211e]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl border border-[#c8a23d]/35 bg-[#111110]">
              <img
                src={activeItem.image}
                alt={activeItem.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain"
              />
            </div>

            <div className="mt-4 flex w-full items-center justify-between gap-4">
              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous gallery image"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#dfc066]/35 px-4 text-sm font-medium text-[#f0d78c] transition-colors hover:bg-[#23211e]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                Previous
              </button>

              <p className="text-center font-display text-xl font-semibold text-[#f0d78c]">
                {activeItem.title}
              </p>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next gallery image"
                className="inline-flex h-11 items-center gap-1.5 rounded-full border border-[#dfc066]/35 px-4 text-sm font-medium text-[#f0d78c] transition-colors hover:bg-[#23211e]"
              >
                Next
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
