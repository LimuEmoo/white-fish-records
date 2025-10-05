
import React, { useState } from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ArtistSection from './components/ArtistSection';
import SocialsSection from './components/SocialsSection';
import { ARTISTS } from './constants';

const App: React.FC = () => {
  const [selectedArtistId, setSelectedArtistId] = useState<number | null>(null);

  const handleArtistSelect = (id: number) => {
    setSelectedArtistId(prevId => (prevId === id ? null : id));
  };

  return (
    <div className="bg-zinc-950 text-gray-200 min-h-screen antialiased">
      <Header />
      <main>
        <HeroSection />
        <ArtistSection 
          artists={ARTISTS} 
          selectedArtistId={selectedArtistId} 
          onArtistSelect={handleArtistSelect} 
        />
        <SocialsSection />
      </main>
    </div>
  );
};

export default App;
