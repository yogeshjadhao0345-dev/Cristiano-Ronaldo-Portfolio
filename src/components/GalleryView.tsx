import { useState } from 'react';
import { GALLERY_PHOTOS, type GalleryPhoto } from '../data/ronaldoData';
import { ArchivalImage } from './ArchivalImage';

type EraFilter = 'All' | GalleryPhoto['era'];

const ERA_FILTERS: { id: EraFilter; label: string }[] = [
  { id: 'All', label: 'All Photographs' },
  { id: 'Portugal', label: 'Portugal' },
  { id: 'Real Madrid', label: 'Real Madrid' },
  { id: 'Juventus', label: 'Juventus' },
];

interface GalleryViewProps {
  onOpenLightbox: (photoIndex: number) => void;
}

export function GalleryView({ onOpenLightbox }: GalleryViewProps) {
  const [era, setEra] = useState<EraFilter>('All');

  const visiblePhotos = GALLERY_PHOTOS.map((photo, originalIndex) => ({
    photo,
    originalIndex,
  })).filter(({ photo }) => era === 'All' || photo.era === era);

  return (
    <div className="pt-16">
      {/* Light Champagne Banner */}
      <section className="bg-gold-tint text-ink-dark py-16 sm:py-22 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
            Visual Archive
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-ink-dark leading-[1.08] max-w-3xl">
            Archival Career Photography
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-body max-w-[60ch]">
            Six real, open-licensed matchday and ceremony photographs spanning Real Madrid,
            Juventus, UEFA Euro 2016, the FIFA World Cup, and Portugal international duty. Select
            any frame to inspect full details.
          </p>
        </div>
      </section>

      {/* Curated Filterable Grid */}
      <section className="bg-alabaster py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
            <p className="text-sm text-ink-muted">
              Showing{' '}
              <span className="font-mono tabular-nums font-semibold text-ink-dark">
                {visiblePhotos.length}
              </span>{' '}
              verified photographs
            </p>

            <div
              role="tablist"
              aria-label="Filter gallery by career era"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-alabaster-soft border border-line-light rounded-lg"
            >
              {ERA_FILTERS.map((opt) => {
                const active = era === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setEra(opt.id)}
                    className={`px-3.5 py-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-gold-champ text-white shadow-xs'
                        : 'text-ink-muted hover:text-ink-dark'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visiblePhotos.map(({ photo, originalIndex }) => (
              <article
                key={photo.id}
                className="bg-alabaster-card border border-line-light rounded-lg overflow-hidden flex flex-col"
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(originalIndex)}
                  className="group block w-full text-left cursor-pointer"
                >
                  <div className="aspect-[4/5] overflow-hidden bg-alabaster-soft">
                    <ArchivalImage
                      src={photo.src}
                      alt={photo.title}
                      objectPosition={photo.objectPosition}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <span className="font-semibold text-gold-champ">{photo.era}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{photo.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{photo.location}</span>
                    </div>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-ink-dark leading-snug">
                      {photo.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-body">{photo.caption}</p>
                  </div>
                  <div className="mt-4 pt-3 border-t border-line-light flex items-center justify-between gap-2 text-xs text-ink-muted">
                    <span>{photo.credit}</span>
                    <button
                      type="button"
                      onClick={() => onOpenLightbox(originalIndex)}
                      className="font-semibold text-crimson hover:text-gold-champ transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
