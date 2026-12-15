import { ArrowRight } from 'lucide-react';
import {
  BIO_CHAPTERS,
  CLUB_LEDGER,
  GALLERY_PHOTOS,
  PERSONAL_PROFILE,
  type PageView,
} from '../data/ronaldoData';
import { ArchivalImage } from './ArchivalImage';

interface BiographyViewProps {
  onSelectView: (view: PageView) => void;
  onOpenLightbox: (photoIndex: number) => void;
}

export function BiographyView({ onSelectView, onOpenLightbox }: BiographyViewProps) {
  const ballonDorPhoto = GALLERY_PHOTOS[0];

  return (
    <div className="pt-16">
      {/* Light Champagne Editorial Banner */}
      <section className="bg-gold-tint text-ink-dark py-16 sm:py-22 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
            Biography &amp; Career Chronology
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-ink-dark leading-[1.08] max-w-3xl">
            Cristiano Ronaldo dos Santos Aveiro
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-body max-w-[62ch]">
            A verified, chapter-by-chapter portrait of an island-born forward who rose from Funchal
            to captain Portugal to three international trophies and score over 900 official senior
            goals across five countries.
          </p>
        </div>
      </section>

      {/* Structured Personal Profile & Ballon d'Or Portrait */}
      <section className="bg-alabaster py-16 sm:py-24 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
                Player Dossier
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-ink-dark">
                Verified Biographical Profile
              </h2>

              <dl className="mt-8 divide-y divide-line-light border-y border-line-light">
                {PERSONAL_PROFILE.map((row) => (
                  <div
                    key={row.label}
                    className="py-4 grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4"
                  >
                    <dt className="sm:col-span-4 text-xs font-semibold tracking-wide uppercase text-ink-muted">
                      {row.label}
                    </dt>
                    <dd className="sm:col-span-8 text-sm sm:text-base font-medium text-ink-dark">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="lg:col-span-5">
              <button
                type="button"
                onClick={() => onOpenLightbox(0)}
                className="group block w-full text-left cursor-pointer"
              >
                <div className="aspect-[3/4] rounded-lg overflow-hidden bg-alabaster-soft border border-line-dark">
                  <ArchivalImage
                    src={ballonDorPhoto.src}
                    alt={ballonDorPhoto.title}
                    objectPosition={ballonDorPhoto.objectPosition}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <figcaption className="mt-3 text-xs text-ink-muted leading-relaxed">
                  {ballonDorPhoto.title} · {ballonDorPhoto.location} ({ballonDorPhoto.year}) ·{' '}
                  {ballonDorPhoto.credit}
                </figcaption>
              </button>
            </figure>
          </div>
        </div>
      </section>

      {/* Five Career Chapters */}
      <section className="bg-alabaster-soft py-16 sm:py-24 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
            Career Chapters
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-ink-dark">
            Five Eras of Excellence
          </h2>

          <div className="mt-12 space-y-6">
            {BIO_CHAPTERS.map((chapter) => (
              <article
                key={chapter.index}
                className="bg-alabaster-card border border-line-light rounded-lg p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
              >
                <div className="lg:col-span-4">
                  <p className="font-mono tabular-nums text-xs font-semibold text-gold-champ">
                    {chapter.index}. · {chapter.years}
                  </p>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-ink-dark leading-tight">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 text-xs font-medium text-ink-muted">{chapter.subtitle}</p>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  {chapter.body.map((paragraph, i) => (
                    <p key={i} className="text-sm sm:text-base leading-relaxed text-ink-body">
                      {paragraph}
                    </p>
                  ))}
                  <p className="pt-3 border-t border-line-light text-xs sm:text-sm font-medium text-crimson">
                    Milestone: {chapter.highlight}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Club & Country Statistical Ledger */}
      <section className="bg-alabaster py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
                Senior Statistical Record
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-ink-dark">
                Club &amp; International Ledger
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onSelectView('honours')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink-dark hover:text-gold-champ transition-colors whitespace-nowrap cursor-pointer"
            >
              <span>Inspect Trophy Cabinet</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="overflow-x-auto bg-alabaster-card border border-line-light rounded-lg">
            <table className="w-full text-left border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-line-light bg-gold-tint text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="py-4 px-5">Team</th>
                  <th className="py-4 px-5">Period</th>
                  <th className="py-4 px-5 text-right">Appearances</th>
                  <th className="py-4 px-5 text-right">Goals</th>
                  <th className="py-4 px-5">Signature Honours</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line-light text-sm">
                {CLUB_LEDGER.map((row) => (
                  <tr key={row.club} className="hover:bg-gold-tint/50 transition-colors">
                    <td className="py-4 px-5">
                      <p className="font-semibold text-ink-dark">{row.club}</p>
                      <p className="text-xs text-ink-muted">{row.nation}</p>
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums text-xs text-ink-body whitespace-nowrap">
                      {row.years}
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums text-right font-medium text-ink-dark">
                      {row.appearances}
                    </td>
                    <td className="py-4 px-5 font-mono tabular-nums text-right font-semibold text-gold-champ">
                      {row.goals}
                    </td>
                    <td className="py-4 px-5 text-xs sm:text-sm text-ink-body">
                      {row.signatureHonour}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-ink-muted">
            Note: Sporting CP, Manchester United, Real Madrid, and Juventus totals reflect completed
            official senior competitions; active Al Nassr and Portugal figures reflect verified
            milestones.
          </p>
        </div>
      </section>
    </div>
  );
}
