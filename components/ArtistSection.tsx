import React from 'react';
import type { Artist } from '../types';
import ArtistCard from './ArtistCard';

interface ArtistSectionProps {
  artists: Artist[];
  selectedArtistId: number | null;
  onArtistSelect: (id: number) => void;
}

const ArtistSection: React.FC<ArtistSectionProps> = ({ artists, selectedArtistId, onArtistSelect }) => {
  return (
    <section id="artists" className="py-20 md:py-32 bg-zinc-950">
      <div className="container mx-auto px-6 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-white">artists</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {artists.map(artist => (
            <ArtistCard 
              key={artist.id} 
              artist={artist} 
              isSelected={selectedArtistId === artist.id}
              onSelect={() => onArtistSelect(artist.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArtistSection;