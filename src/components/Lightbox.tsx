import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import type { MediaItem } from '@/lib/types';
import { getEmbedUrl, getVideoKind } from '@/lib/videoEmbed';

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

          <div className="flex max-h-[88vh] w-full max-w-4xl flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
            <motion.div
              layoutId={`media-${item.id}`}
              className={`max-h-[75vh] overflow-hidden rounded-2xl ${
                item.type === 'video' && getVideoKind(item.url) === 'instagram' ? 'w-full max-w-sm' : 'w-full'
              }`}
            >
              {item.type === 'video' ? (
                getEmbedUrl(item.url) ? (
                  getVideoKind(item.url) === 'instagram' ? (
                    <iframe
                      src={getEmbedUrl(item.url)!}
                      title={item.caption}
                      allow="autoplay; fullscreen; picture-in-picture"
                      className="h-[75vh] max-h-[640px] w-full bg-black"
                    />
                  ) : (
                    <iframe
                      src={`${getEmbedUrl(item.url)}?autoplay=1`}
                      title={item.caption}
                      allow="autoplay; fullscreen; picture-in-picture"
                      className="aspect-video w-full max-h-[75vh] bg-black"
                    />
                  )
                ) : (
                  <video src={item.url} controls autoPlay className="w-full h-full max-h-[75vh] object-contain bg-black" />
                )
              ) : (
                <img src={item.url} alt={item.caption} className="w-full h-full max-h-[75vh] object-contain" />
              )}
            </motion.div>

            {item.category === 'dev' ? (
              (item.caption || item.description || item.link) && (
                <div className="w-full max-w-xl rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-center">
                  {item.caption && <h3 className="text-sm font-bold text-white">{item.caption}</h3>}
                  {item.description && <p className="mt-1.5 text-xs leading-relaxed text-white/60">{item.description}</p>}
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor-hover
                      className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-paper)] px-4 py-1.5 text-xs font-bold text-[var(--color-ink)]"
                    >
                      Visiter le site <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              )
            ) : (
              item.caption && <p className="text-center text-xs text-white/50 font-mono">{item.caption}</p>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
