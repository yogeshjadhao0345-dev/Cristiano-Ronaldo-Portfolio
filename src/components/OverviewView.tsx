import { ArrowRight } from 'lucide-react';
import {
  GALLERY_PHOTOS,
  GLOBAL_STAGE_NUMBERS,
  HERO_MEDIA,
  PORTRAIT_MEDIA,
  SIGNATURE_MATCHES,
  VERIFIED_HERO_METRICS,
  type PageView,
} from '../data/ronaldoData';
import { ArchivalImage } from './ArchivalImage';

interface OverviewViewProps {
  onSelectView: (view: PageView) => void;
  onOpenLightbox: (photoIndex: number) => void;
}

export function OverviewView({ onSelectView, onOpenLightbox }: OverviewViewProps) {
  const featuredGallery = GALLERY_PHOTOS.slice(0, 4);

  return (
    <div className="pt-16">
      {/* Light Editorial Split Hero in Royal Alabaster & Champagne Gold */}
      <section
        aria-labelledby="hero-heading"
        className="bg-alabaster text-ink-dark py-14 sm:py-20 lg:py-24 border-b border-line-light"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center py-2">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
                Funchal, Madeira · No. 7 · Portugal &amp; World Football
              </p>
              <h1
                id="hero-heading"
                className="mt-4 font-display text-4xl sm:text-6xl font-semibold leading-[1.06] tracking-tight text-ink-dark"
              >
                Relentless Pursuit of Football History
              </h1>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-body max-w-[52ch]">
                Documenting the career of Cristiano Ronaldo dos Santos Aveiro — from youth pitches
                in Madeira to five Ballon d’Or trophies, five UEFA Champions League crowns, and the
                all-time men’s goalscoring record.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectView('biography')}
                  className="px-6 py-3 text-sm font-semibold text-white bg-gold-champ hover:bg-[#775513] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Explore Biography
                </button>
                <button
                  type="button"
                  onClick={() => onSelectView('gallery')}
                  className="px-6 py-3 text-sm font-semibold text-ink-dark bg-alabaster-card border border-line-dark hover:border-gold-champ hover:text-gold-champ rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  View Gallery
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] lg:aspect-auto lg:h-full min-h-[340px] rounded-xl overflow-hidden bg-alabaster-soft border border-line-dark shadow-sm">
                <ArchivalImage
                  src={HERO_MEDIA.src}
                  alt={HERO_MEDIA.alt}
                  loading="eager"
                  fetchPriority="high"
                  objectPosition="64% 22%"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Verified Career Record Strip in Champagne Pearl */}
      <section
        aria-label="Verified career milestones"
        className="bg-gold-tint border-b border-line-light text-ink-dark"
      >
        <div className="max-w-6xl mx-auto px-6 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {VERIFIED_HERO_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-mono tabular-nums text-3xl sm:text-4xl font-semibold text-gold-champ">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-ink-dark">{metric.label}</p>
                <p className="text-xs text-ink-muted">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Warm Champagne Surface: Global Stage & International Reach */}
      <section
        aria-labelledby="reach-heading"
        className="bg-alabaster-soft text-ink-dark py-20 sm:py-24 border-b border-line-light"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
                Global Stage
              </p>
              <h2
                id="reach-heading"
                className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.12] text-ink-dark"
              >
                Championship Mastery Across Five Footballing Nations
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-lg leading-relaxed text-ink-dark/90">
                Across Portugal, England, Spain, Italy, and Saudi Arabia, Cristiano Ronaldo has
                redefined athletic longevity—becoming the first footballer to win domestic league
                titles and Golden Boots in the Premier League, La Liga, and Serie A.
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-ink-body">
                As captain of Portugal since 2008, he led the Seleção to their historic first major
                international silverware at UEFA Euro 2016 and two UEFA Nations League titles (2019
                and 2025), while standing alone atop men’s international caps and goals.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onSelectView('biography')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-crimson hover:text-gold-champ transition-colors cursor-pointer"
                >
                  <span>Read his biography</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-10 border-t border-line-dark grid grid-cols-2 lg:grid-cols-4 gap-6">
            {GLOBAL_STAGE_NUMBERS.map((item) => (
              <div
                key={item.label}
                className="bg-alabaster-card border border-line-light rounded-lg p-5"
              >
                <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-ink-dark">
                  {item.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-gold-champ">{item.label}</p>
                <p className="mt-1 text-xs text-ink-muted">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Light Alabaster Surface: Biography Preview */}
      <section
        aria-labelledby="bio-preview-heading"
        className="bg-alabaster text-ink-dark py-20 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <figure className="lg:col-span-5">
              <div className="aspect-[3/4] rounded-lg overflow-hidden bg-alabaster-soft border border-line-dark">
                <ArchivalImage
                  src={PORTRAIT_MEDIA.src}
                  alt={PORTRAIT_MEDIA.alt}
                  objectPosition="center 15%"
                  className="w-full h-full object-cover"
                />
              </div>
              <figcaption className="mt-3 text-xs text-ink-muted leading-relaxed">
                {PORTRAIT_MEDIA.caption} · {PORTRAIT_MEDIA.credit}
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
                Biography Preview
              </p>
              <h2
                id="bio-preview-heading"
                className="mt-3 font-display text-3xl sm:text-5xl font-medium leading-[1.12] text-ink-dark"
              >
                From Santo António in Madeira to World Football’s Summit
              </h2>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-ink-body">
                Born in Funchal on February 5, 1985, Cristiano Ronaldo left his island home at
                twelve to join Sporting CP’s academy in Lisbon. Within six years he was wearing
                Manchester United’s iconic number 7 jersey under Sir Alex Ferguson, transforming raw
                wing artistry into ruthless goalscoring precision.
              </p>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-ink-muted">
                Over nine seasons at Real Madrid he scored 450 goals in 438 matches—claiming four
                UEFA Champions League titles in five years—before conquering Serie A with Juventus,
                returning to Old Trafford, and surpassing 900 official senior career goals while
                continuing to captain Portugal.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-6">
                <button
                  type="button"
                  onClick={() => onSelectView('biography')}
                  className="px-6 py-3 text-sm font-semibold text-white bg-crimson hover:bg-[#7F1527] rounded-md transition-colors whitespace-nowrap cursor-pointer"
                >
                  Read Full Biography
                </button>
                <button
                  type="button"
                  onClick={() => onSelectView('honours')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-gold-champ hover:text-ink-dark transition-colors cursor-pointer"
                >
                  <span>Explore Trophy Cabinet</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Soft Champagne Surface: Featured Gallery Strip */}
      <section
        aria-labelledby="featured-gallery-heading"
        className="bg-gold-tint py-20 sm:py-24 border-y border-line-light"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
                Visual Archive
              </p>
              <h2
                id="featured-gallery-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium text-ink-dark"
              >
                Featured Gallery
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectView('gallery')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-dark hover:text-gold-champ transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Open Full Gallery</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredGallery.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(idx)}
                className="group text-left bg-alabaster-card border border-line-light rounded-lg overflow-hidden hover:border-gold-champ/60 transition-colors cursor-pointer"
              >
                <div className="aspect-[4/5] overflow-hidden bg-alabaster-soft">
                  <ArchivalImage
                    src={photo.src}
                    alt={photo.title}
                    objectPosition={photo.objectPosition}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <span className="font-semibold text-gold-champ">{photo.era}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{photo.year}</span>
                  </div>
                  <h3 className="mt-1.5 font-display text-xl font-semibold text-ink-dark group-hover:text-gold-champ transition-colors leading-snug">
                    {photo.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Clean Alabaster Surface: Signature Matches & Career Landmarks */}
      <section
        aria-labelledby="signature-matches-heading"
        className="bg-alabaster py-20 sm:py-24"
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
                Defining Nights
              </p>
              <h2
                id="signature-matches-heading"
                className="mt-2 font-display text-3xl sm:text-5xl font-medium text-ink-dark"
              >
                Signature Matches &amp; Milestones
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectView('honours')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-dark hover:text-gold-champ transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>View All Records</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SIGNATURE_MATCHES.map((match) => (
              <article
                key={match.id}
                className="bg-alabaster-card border border-line-light rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-ink-muted">
                    <span className="font-mono tabular-nums font-semibold text-gold-champ">
                      {match.year}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{match.competition}</span>
                  </div>
                  <h3 className="mt-2.5 font-display text-2xl font-semibold text-ink-dark leading-snug">
                    {match.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{match.venue}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-body">{match.summary}</p>
                </div>
                <p className="mt-5 pt-4 border-t border-line-light font-mono tabular-nums text-xs text-crimson font-medium">
                  {match.statNote}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
