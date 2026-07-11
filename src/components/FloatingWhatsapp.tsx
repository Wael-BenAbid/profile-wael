import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { useProfile } from '@/hooks/useProfile';
import { trackSocialClick } from '@/lib/analytics';

export default function FloatingWhatsapp() {
  const { profile } = useProfile();
  if (!profile.socials?.whatsapp) return null;

  return (
    <motion.a
      href={profile.socials.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-hover
      aria-label="WhatsApp"
      onClick={() => trackSocialClick('whatsapp')}
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 2.2, type: 'spring', stiffness: 260, damping: 20 }}
      whileHover={{ scale: 1.08 }}
      className="fixed bottom-24 right-4 sm:bottom-28 sm:right-8 z-50 flex h-11 w-11 sm:h-[52px] sm:w-[52px] items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30"
    >
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#25D366] opacity-30" />
      <MessageCircle size={20} className="relative sm:hidden" fill="white" />
      <MessageCircle size={24} className="relative hidden sm:block" fill="white" />
    </motion.a>
  );
}
