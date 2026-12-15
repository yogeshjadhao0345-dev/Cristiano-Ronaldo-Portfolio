/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { BiographyView } from './components/BiographyView';
import { Footer } from './components/Footer';
import { GalleryView } from './components/GalleryView';
import { Header } from './components/Header';
import { HonoursView } from './components/HonoursView';
import { LightboxModal } from './components/LightboxModal';
import { OverviewView } from './components/OverviewView';
import { GALLERY_PHOTOS, type PageView } from './data/ronaldoData';

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('overview');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleSelectView = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-alabaster text-ink-dark">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-md focus:bg-gold-champ focus:text-white focus:text-sm focus:font-semibold focus:shadow-md"
      >
        Skip to main content
      </a>

      <Header activeView={activeView} onSelectView={handleSelectView} />

      <main id="main-content" className="flex-1">
        {activeView === 'overview' && (
          <OverviewView
            onSelectView={handleSelectView}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}
        {activeView === 'biography' && (
          <BiographyView
            onSelectView={handleSelectView}
            onOpenLightbox={(idx) => setLightboxIndex(idx)}
          />
        )}
        {activeView === 'honours' && <HonoursView />}
        {activeView === 'gallery' && (
          <GalleryView onOpenLightbox={(idx) => setLightboxIndex(idx)} />
        )}
      </main>

      <Footer onSelectView={handleSelectView} />
      <BackToTop />

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(nextIndex) => setLightboxIndex(nextIndex)}
      />
    </div>
  );
}
