import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaItem } from '@/lib/types';
import { getEmbedUrl } from '@/lib/videoEmbed';

export default function Lightbox({
  items,
  index,
  onClose,
  onNav,
}: {
  items: MediaItem[];
  index: number | null;
  onClose: () => void;
  onNav: (dir: 1 | -1) => void;
}) {
  const item = index !== null ? items[index] : null;

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 sm:p-10"
          onClick={onClose}
        >
          <button
            data-cursor-hover
            onClick={onClose}
            className="absolute top-5 right-5 z-10 rounded-full border border-white/15 p-2 text-white/70 hover:text-white hover:border-white/40"
          >
            <X size={20} />
          </button>
          <button
            data-cursor-hover
            onClick={(e) => { e.stopPropagation(); onNav(-1); }}
            className="absolute left-3 sm:left-6 z-10 rounded-full border border-white/15 p-2 text-white/70 hover:text-white hover:border-white/40"
          >
            <ChevronLeft size={22} />
          </button>
          <button
            data-cursor-hover
            onClick={(e) => { e.stopPropagation(); onNav(1); }}
            className="absolute right-3 sm:right-6 z-10 rounded-full border border-white/15 p-2 text-white/70 hover:text-white hover:border-white/40"
          >
            <ChevronRight size={22} />
          </button>

          <motion.div
            layoutId={`media-${item.id}`}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[85vh] max-w-4xl w-full overflow-hidden rounded-2xl"
          >
            {item.type === 'video' ? (
              getEmbedUrl(item.url) ? (
                <iframe
                  src={`${getEmbedUrl(item.url)}?autoplay=1`}
                  title={item.caption}
                  allow="autoplay; fullscreen; picture-in-picture"
                  className="aspect-video w-full max-h-[85vh] bg-black"
                />
              ) : (
                <video src={item.url} controls autoPlay className="w-full h-full max-h-[85vh] object-contain bg-black" />
              )
            ) : (
              <img src={item.url} alt={item.caption} className="w-full h-full max-h-[85vh] object-contain" />
            )}
          </motion.div>
          {item.caption && (
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-xs text-white/50 font-mono">{item.caption}</p>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
