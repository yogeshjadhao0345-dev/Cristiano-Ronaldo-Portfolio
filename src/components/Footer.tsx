import { ArrowUpRight } from 'lucide-react';
import { VERIFIED_SOURCES, type PageView } from '../data/ronaldoData';

interface FooterProps {
  onSelectView: (view: PageView) => void;
}

export function Footer({ onSelectView }: FooterProps) {
  return (
    <footer className="bg-gold-tint text-ink-dark border-t border-line-dark">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-line-dark">
          <div className="md:col-span-5">
            <p className="font-display text-2xl sm:text-3xl font-semibold text-ink-dark">
              Cristiano Ronaldo
            </p>
            <p className="mt-3 text-sm leading-relaxed text-ink-body max-w-[40ch]">
              An independent editorial monograph documenting the verified career statistics,
              championship honours, and archival photography of Cristiano Ronaldo dos Santos Aveiro.
            </p>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-gold-champ">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-ink-body">
              {(
                [
                  ['overview', 'Overview'],
                  ['biography', 'Biography'],
                  ['honours', 'Honours & Records'],
                  ['gallery', 'Visual Archive'],
                ] as [PageView, string][]
              ).map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onSelectView(id)}
                    className="hover:text-gold-champ transition-colors cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-gold-champ">
              Verified Sources
            </h2>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink-body">
              {VERIFIED_SOURCES.map((source) => (
                <li key={source}>{source}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            Unofficial tribute archive · Real Creative Commons photography · Verified football
            records.
          </p>
          <a
            href="https://dypcoeiincubationcentre.com/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-semibold text-gold-champ hover:text-crimson underline decoration-gold-champ/50 underline-offset-4 transition-colors whitespace-nowrap shrink-0"
          >
            <span>Designed by Incubation Center, DYPCOEI</span>
            <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
