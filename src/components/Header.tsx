import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageView } from '../data/ronaldoData';

interface HeaderProps {
  activeView: PageView;
  onSelectView: (view: PageView) => void;
}

const NAV_ITEMS: { id: PageView; label: string }[] = [
  { id: 'overview', label: 'Overview' },
  { id: 'biography', label: 'Biography' },
  { id: 'honours', label: 'Honours' },
  { id: 'gallery', label: 'Gallery' },
];

export function Header({ activeView, onSelectView }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (view: PageView) => {
    onSelectView(view);
    setDrawerOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled
            ? 'bg-alabaster/95 backdrop-blur-md border-b border-line-light shadow-xs'
            : 'bg-alabaster/90 backdrop-blur-sm border-b border-line-light'
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => handleNav('overview')}
            className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-ink-dark hover:text-gold-champ transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Cristiano Ronaldo
          </button>

          {/* Zone 2: Four concise single-line text links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-gold-champ font-semibold'
                      : 'text-ink-muted hover:text-ink-dark'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-gold-champ"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleNav('honours')}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-white bg-gold-champ hover:bg-[#775513] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Trophy Cabinet
            </button>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden w-11 h-11 flex items-center justify-center rounded-md text-ink-dark hover:bg-alabaster-soft transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Light mobile slide-over drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 bg-ink-dark/35 backdrop-blur-xs md:hidden flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          onClick={() => setDrawerOpen(false)}
        >
          <div
            className="w-72 max-w-[85vw] h-full bg-alabaster border-l border-line-light p-6 flex flex-col justify-between shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-line-light">
                <span className="font-display text-xl font-semibold text-ink-dark">
                  Cristiano Ronaldo
                </span>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-10 h-10 flex items-center justify-center rounded-md text-ink-muted hover:text-ink-dark hover:bg-alabaster-soft transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <nav className="mt-6 flex flex-col gap-2">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeView === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNav(item.id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full text-left px-3 py-3 rounded-md text-base font-medium transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-gold-tint text-gold-champ font-semibold'
                          : 'text-ink-body hover:text-ink-dark hover:bg-alabaster-soft'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
            <button
              type="button"
              onClick={() => handleNav('honours')}
              className="w-full px-4 py-3 text-sm font-semibold text-white bg-gold-champ hover:bg-[#775513] rounded-md transition-colors cursor-pointer"
            >
              Trophy Cabinet
            </button>
          </div>
        </div>
      )}
    </>
  );
}
