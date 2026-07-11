export type MediaCategory = 'dev' | 'design' | 'drone' | 'video' | 'image';

export interface MediaItem {
  id: string;
  type: 'photo' | 'video';
  category: MediaCategory;
  url: string;
  storagePath: string;
  caption: string;
  /** Longer write-up — only used for `dev` (project) items. */
  description?: string;
  /** Live site / repo URL — only used for `dev` (project) items. */
  link?: string;
  order: number;
  createdAt: number;
}

export type MessageType = 'projet' | 'offre' | 'autre';

export interface ContactMessage {
  name: string;
  email: string;
  message: string;
  type: MessageType;
  read: boolean;
  createdAt: number;
}

export interface SocialLinks {
  github?: string;
  instagram?: string;
  facebook?: string;
  whatsapp?: string;
  linkedin?: string;
  tiktok?: string;
  twitter?: string;
}

export interface Profile {
  name: string;
  roles: string[];
  badge: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  avatarStoragePath?: string;
  faviconUrl?: string;
  faviconStoragePath?: string;
  phone: string;
  email: string;
  location: string;
  socials: SocialLinks;
}

export const defaultProfile: Profile = {
  name: 'Wael Ben Abid',
  roles: ['Développeur Full Stack', 'Designer Graphique', 'Créateur Visuel — Drone'],
  badge: 'Disponible pour de nouveaux projets — Bizerte, Tunisie',
  tagline: "Je construis des produits web robustes et je les habille d'une identité visuelle forte — du code au cadrage, une seule signature.",
  bio: "Je construis des produits web robustes et je les habille d'une identité visuelle forte — du code au cadrage, une seule signature.",
  avatarUrl: '',
  phone: '+216 28 713 038',
  email: 'waelbenabid1@gmail.com',
  location: 'Bizerte, Tunisie',
  socials: {
    github: 'https://github.com/Wael-BenAbid',
    instagram: 'https://www.instagram.com/wael_ben_abid',
    facebook: 'https://www.facebook.com/waelbenabid',
    whatsapp: 'https://wa.me/21628713038',
  },
};
