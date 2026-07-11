import type { MediaItem } from './types';
import g1 from '@/media/gallery-1.jpg';
import g2 from '@/media/gallery-2.jpg';
import g3 from '@/media/gallery-3.jpg';
import g4 from '@/media/gallery-4.jpg';

export const seedMedia: MediaItem[] = [
  { id: 'seed-1', type: 'photo', category: 'drone', url: g1, storagePath: '', caption: 'Vue aérienne — DJI Mini 4 Pro', order: 0, createdAt: 0 },
  { id: 'seed-2', type: 'photo', category: 'drone', url: g2, storagePath: '', caption: 'Perspective unique', order: 1, createdAt: 0 },
  { id: 'seed-3', type: 'photo', category: 'design', url: g3, storagePath: '', caption: 'Horizon capturé', order: 2, createdAt: 0 },
  { id: 'seed-4', type: 'photo', category: 'design', url: g4, storagePath: '', caption: 'Vue panoramique', order: 3, createdAt: 0 },
];
