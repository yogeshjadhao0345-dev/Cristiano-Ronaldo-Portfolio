import { useState } from 'react';
import { HONOURS_CABINET, WORLD_RECORDS, type HonourEntry } from '../data/ronaldoData';

type HonourFilter = 'All' | HonourEntry['category'];

const FILTER_OPTIONS: { id: HonourFilter; label: string }[] = [
  { id: 'All', label: 'All Honours' },
  { id: 'Club', label: 'Club Trophies' },
  { id: 'International', label: 'International' },
  { id: 'Individual', label: 'Individual Awards' },
];

export function HonoursView() {
  const [filter, setFilter] = useState<HonourFilter>('All');

  const filteredHonours =
    filter === 'All'
      ? HONOURS_CABINET
      : HONOURS_CABINET.filter((item) => item.category === filter);

  return (
    <div className="pt-16">
      {/* Light Champagne Banner */}
      <section className="bg-gold-tint text-ink-dark py-16 sm:py-22 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
            Trophy Cabinet &amp; Records
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-6xl font-semibold text-ink-dark leading-[1.08] max-w-3xl">
            Silverware Across Five Nations &amp; Europe
          </h1>
          <p className="mt-5 text-base sm:text-lg leading-relaxed text-ink-body max-w-[62ch]">
            A structured record of Cristiano Ronaldo’s major club championships, three senior
            international trophies with Portugal, five Ballon d’Or awards, and verified world
            football benchmarks.
          </p>
        </div>
      </section>

      {/* Filterable Trophy Cabinet */}
      <section className="bg-alabaster py-16 sm:py-24 border-b border-line-light">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-gold-champ">
                Curated Silverware
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-medium text-ink-dark">
                Major Honours &amp; Individual Distinctions
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              role="tablist"
              aria-label="Filter honours by category"
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-alabaster-soft border border-line-light rounded-lg"
            >
              {FILTER_OPTIONS.map((opt) => {
                const active = filter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setFilter(opt.id)}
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredHonours.map((honour) => (
              <article
                key={honour.id}
                className="bg-alabaster-card border border-line-light rounded-lg p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4">
                    <span
                      className={`text-xs font-semibold tracking-wide uppercase ${
                        honour.category === 'International' ? 'text-crimson' : 'text-gold-champ'
                      }`}
                    >
                      {honour.category}
                    </span>
                    <span className="font-mono tabular-nums text-2xl font-semibold text-gold-champ">
                      {honour.count}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink-dark leading-snug">
                    {honour.title}
                  </h3>
                  <p className="mt-1 text-xs text-ink-muted">{honour.organization}</p>
                  <p className="mt-4 text-sm leading-relaxed text-ink-body">{honour.note}</p>
                </div>

                <div className="mt-5 pt-4 border-t border-line-light">
                  <p className="font-mono tabular-nums text-xs font-medium text-ink-dark">
                    {honour.years}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Light Champagne Surface: All-Time World & UEFA Records */}
      <section className="bg-alabaster-soft text-ink-dark py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-6">
          <p className="text-xs font-semibold tracking-[0.18em] uppercase text-crimson">
            Verified World Benchmarks
          </p>
          <h2 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-ink-dark">
            All-Time Records Ledger
          </h2>

          <div className="mt-10 divide-y divide-line-dark border-y border-line-dark">
            {WORLD_RECORDS.map((entry) => (
              <div
                key={entry.record}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 items-baseline"
              >
                <div className="lg:col-span-2">
                  <span className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-gold-champ">
                    {entry.figure}
                  </span>
                </div>
                <div className="lg:col-span-5">
                  <h3 className="font-display text-2xl font-semibold text-ink-dark leading-snug">
                    {entry.record}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-crimson">{entry.competition}</p>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-sm leading-relaxed text-ink-body">{entry.context}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
