
import type { ReactElement } from 'react';

export interface Artist {
  id: number;
  name: string;
  genre: string;
  imageUrl: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: ReactElement;
}