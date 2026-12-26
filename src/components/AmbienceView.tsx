import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { CAFE_INFO, GALLERY_CATEGORIES, GALLERY_ITEMS } from '../data/cafeData';
import { GalleryCategory } from '../types';
import { ImageWithFallback } from './ImageWithFallback';

interface AmbienceViewProps {
  onReserveClick: () => void;
}

export function AmbienceView({ onReserveClick }: AmbienceViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    selectedCategory === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((curr) =>
          curr === null ? null : (curr + 1) % visiblePhotos.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((curr) =>
          curr === null ? null : (curr - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const activePhoto = activeIndex !== null ? visiblePhotos[activeIndex] : null;

  return (
    <section className="py-10 md:py-14">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        <header className="max-w-2xl mb-8 flex flex-col gap-2">
          <p className="font-label text-label-md text-light-secondary">
            {CAFE_INFO.addressShort}
          </p>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            Inside Cherie 108
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty">
            Warm walnut booths, natural daylight over the espresso bar, and a glowing brick oven
            built for slow dinners and celebrations.
          </p>
        </header>

        <div
          role="group"
          aria-label="Gallery categories"
          className="flex flex-wrap gap-2 mb-8 border-b border-light-outline-variant pb-6"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => {
                  setSelectedCategory(category.id);
                  setActiveIndex(null);
                }}
                aria-pressed={isSelected}
                className={`px-4 py-2 rounded-full font-label text-label-lg transition-colors duration-150 ease-out whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary ${
                  isSelected
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container text-light-on-surface-variant hover:bg-light-surface-variant hover:text-light-on-surface'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visiblePhotos.map((photo, idx) => (
            <figure
              key={photo.id}
              className={`group flex flex-col bg-light-surface-container-lowest border border-light-outline-variant rounded-xl overflow-hidden ${
                idx === 0 && selectedCategory === 'all' ? 'sm:col-span-2 lg:col-span-2' : ''
              }`}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="relative block w-full overflow-hidden aspect-[4/3] bg-light-surface-container-high cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
              >
                <ImageWithFallback
                  src={photo.image}
                  alt={photo.alt}
                  fallbackLabel={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
              </button>
              <figcaption className="p-5 flex flex-col gap-1">
                <span className="font-label text-label-md text-light-secondary">
                  {photo.categoryLabel}
                </span>
                <h2 className="font-title text-title-lg text-light-on-surface">{photo.title}</h2>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-light-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-headline text-headline-md text-light-on-surface">
              Visit us this evening
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              {CAFE_INFO.addressFull} · {CAFE_INFO.hours}
            </p>
          </div>
          <button
            type="button"
            onClick={onReserveClick}
            className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-6 py-3 rounded-full font-label text-label-lg hover:bg-light-primary-container transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
          >
            Reserve a Table
          </button>
        </div>
      </div>

      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-dark/85 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-light-surface rounded-xl overflow-hidden shadow-2xl border border-light-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close photo preview"
              className="absolute top-3 right-3 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-espresso-dark/70 text-white hover:bg-espresso-dark transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary-container"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[4/3] bg-espresso-dark">
              <ImageWithFallback
                src={activePhoto.image}
                alt={activePhoto.alt}
                fallbackLabel={activePhoto.title}
                className="w-full h-full object-cover"
              />
              {visiblePhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous photo"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-espresso-dark/70 text-white hover:bg-espresso-dark transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next photo"
                    onClick={() => setActiveIndex((activeIndex + 1) % visiblePhotos.length)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-full bg-espresso-dark/70 text-white hover:bg-espresso-dark transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="font-title text-title-lg text-light-on-surface">
                  {activePhoto.title}
                </h3>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {activePhoto.caption}
                </p>
              </div>
              <span className="font-label text-label-md text-light-secondary tabular-nums whitespace-nowrap shrink-0">
                {activeIndex + 1} / {visiblePhotos.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
