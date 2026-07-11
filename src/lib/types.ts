export type MediaCategory = 'dev' | 'design' | 'drone' | 'video';

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  category: MediaCategory;
  url: string;
  storagePath: string;
  caption: string;
  order: number;
  createdAt: number;
}

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  createdAt: number;
}
