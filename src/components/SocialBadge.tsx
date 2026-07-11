import { Github, Instagram, Facebook, Linkedin, Twitter, Music2, MessageCircle, Mail } from 'lucide-react';
import { trackSocialClick } from '@/lib/analytics';
import type { SocialLinks } from '@/lib/types';

export const socialMeta: Record<
  keyof SocialLinks,
  { icon: typeof Github; label: string; bg: string }
> = {
  whatsapp: { icon: MessageCircle, label: 'WhatsApp', bg: '#25D366' },
  github: { icon: Github, label: 'GitHub', bg: '#181717' },
  instagram: { icon: Instagram, label: 'Instagram', bg: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' },
  facebook: { icon: Facebook, label: 'Facebook', bg: '#1877F2' },
  linkedin: { icon: Linkedin, label: 'LinkedIn', bg: '#0A66C2' },
  twitter: { icon: Twitter, label: 'X / Twitter', bg: '#000000' },
  tiktok: { icon: Music2, label: 'TikTok', bg: '#000000' },
};

const mailMeta = { icon: Mail, label: 'Email', bg: '#EA4335' };

export function SocialBadge({
  platform,
  href,
  size = 40,
}: {
  platform: keyof SocialLinks | 'mail';
  href: string;
  size?: number;
}) {
  const meta = platform === 'mail' ? mailMeta : socialMeta[platform];
  const Icon = meta.icon;
  return (
    <a
      href={href}
      target={platform === 'mail' ? undefined : '_blank'}
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label={meta.label}
      onClick={() => trackSocialClick(platform)}
      style={{ width: size, height: size, background: meta.bg }}
      className="flex items-center justify-center rounded-full text-white shadow-lg shadow-black/20 ring-1 ring-white/10 transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105"
    >
      <Icon size={size * 0.45} fill={platform === 'whatsapp' ? 'white' : 'none'} strokeWidth={1.75} />
    </a>
  );
}
