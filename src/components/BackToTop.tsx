import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-alabaster-card text-ink-dark border border-gold-champ/50 shadow-md hover:bg-gold-tint hover:border-gold-champ transition-colors text-xs font-semibold tracking-wide whitespace-nowrap cursor-pointer"
    >
      <ArrowUp className="w-4 h-4 text-gold-champ" aria-hidden="true" />
      <span>Back to Top</span>
    </button>
  );
}
