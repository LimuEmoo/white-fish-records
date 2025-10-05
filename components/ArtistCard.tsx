
import React from 'react';
import type { Artist } from '../types';

interface ArtistCardProps {
  artist: Artist;
  isSelected: boolean;
  onSelect: () => void;
}

const ArtistCard: React.FC<ArtistCardProps> = ({ artist, isSelected, onSelect }) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect();
    }
  };
  
  return (
    <div 
      className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950 focus-visible:ring-white rounded-lg"
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      role="button"
      aria-pressed={isSelected}
      tabIndex={0}
    >
      {/* New: Animated glow on hover for non-selected cards */}
      {!isSelected && (
        <div 
          className="absolute -inset-1 bg-gradient-to-r from-gray-400 via-white to-gray-400 rounded-lg blur-md opacity-0 group-hover:opacity-75 transition-opacity duration-300 bg-[length:200%_auto] animate-[gradient-move_4s_ease_infinite]"
          aria-hidden="true"
        ></div>
      )}
      
      {/* Existing selection effect, now always visible when selected */}
      {isSelected && (
         <div 
          className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-500 rounded-lg blur-md opacity-75 bg-[length:200%_auto] animate-[gradient-move_2s_ease_infinite]"
          aria-hidden="true"
         ></div>
      )}

      <div className="relative bg-zinc-900 rounded-lg overflow-hidden shadow-xl transition-transform duration-300 group-hover:scale-105 h-full">
        <img 
          src={artist.imageUrl} 
          alt={artist.name}
          className="w-full h-64 object-cover transition-opacity duration-300 group-hover:opacity-80"
          loading="lazy"
        />
        <div className="p-6 text-center">
          <h3 className="text-2xl font-bold text-white">{artist.name}</h3>
        </div>
      </div>
    </div>
  );
};

export default ArtistCard;