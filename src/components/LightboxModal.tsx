import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryPhoto } from '../data/ronaldoData';
import { ArchivalImage } from './ArchivalImage';

interface LightboxModalProps {
  photos: GalleryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + photos.length) % photos.length);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onClose, onNavigate, photos.length]);

  if (activeIndex === null) return null;
  const photo = photos[activeIndex];
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-ink-dark/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl bg-alabaster-card border border-line-dark rounded-xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 bg-gold-tint border-b border-line-light">
          <div className="flex items-center gap-3 text-xs text-ink-muted">
            <span className="font-mono tabular-nums font-semibold text-gold-champ">
              {String(activeIndex + 1).padStart(2, '0')} / {String(photos.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-ink-dark">{photo.era}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{photo.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="w-10 h-10 flex items-center justify-center rounded-lg text-ink-muted hover:text-ink-dark hover:bg-alabaster-soft transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-8 bg-alabaster-soft flex items-center justify-center relative min-h-[320px] max-h-[68vh]">
            <ArchivalImage
              src={photo.src}
              alt={photo.title}
              loading="eager"
              objectPosition={photo.objectPosition}
              className="w-full h-full max-h-[68vh] object-contain"
            />
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + photos.length) % photos.length)}
              aria-label="Previous photograph"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-alabaster-card/90 border border-line-dark text-ink-dark hover:border-gold-champ hover:text-gold-champ transition-colors flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % photos.length)}
              aria-label="Next photograph"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-lg bg-alabaster-card/90 border border-line-dark text-ink-dark hover:border-gold-champ hover:text-gold-champ transition-colors flex items-center justify-center shadow-xs cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="lg:col-span-4 p-6 sm:p-8 flex flex-col justify-between bg-alabaster-card border-t lg:border-t-0 lg:border-l border-line-light">
            <div>
              <p className="text-xs font-semibold tracking-[0.16em] uppercase text-crimson">
                {photo.location}
              </p>
              <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink-dark leading-tight">
                {photo.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-body">{photo.caption}</p>
            </div>
            <div className="mt-8 pt-4 border-t border-line-light text-xs text-ink-muted">
              Source: {photo.credit}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
