import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { useMedia } from '@/hooks/useMedia';
import { seedMedia } from '@/lib/seedMedia';
import Lightbox from './Lightbox';
import type { MediaCategory, MediaItem } from '@/lib/types';
import { getVideoKind, getYoutubeThumbnail } from '@/lib/videoEmbed';

function GalleryThumb({ item }: { item: MediaItem }) {
  if (item.type !== 'video') {
    return (
      <img
        src={item.url}
        alt={item.caption}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  const kind = getVideoKind(item.url);
  if (kind === 'direct') {
    return (
      <video
        src={item.url}
        muted
        loop
        playsInline
        onMouseEnter={(e) => e.currentTarget.play()}
        onMouseLeave={(e) => { e.currentTarget.pause(); e.currentTarget.currentTime = 0; }}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
    );
  }
  const thumb = kind === 'youtube' ? getYoutubeThumbnail(item.url) : null;
  return thumb ? (
    <img src={thumb} alt={item.caption} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
  ) : (
    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-white/5 to-white/[0.02]">
      <Play size={28} className="text-white/30" />
    </div>
  );
}

const filters: { key: MediaCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'Tous' },
  { key: 'dev', label: 'Dev' },
  { key: 'design', label: 'Design' },
  { key: 'drone', label: 'Drone' },
  { key: 'video', label: 'Vidéos' },
];

export default function Gallery() {
  const { items: liveItems, loading } = useMedia();
  const items = !loading && liveItems.length > 0 ? liveItems : seedMedia;

  const [filter, setFilter] = useState<MediaCategory | 'all'>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.category === filter)),
    [items, filter],
  );

  return (
    <section id="gallery" className="relative w-full max-w-6xl mx-auto px-6 py-28">
      <div className="mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
        <div>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/40"
          >
            Contact sheet
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mt-3 text-3xl sm:text-4xl font-bold"
          >
            Galerie
          </motion.h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f.key}
              data-cursor-hover
              onClick={() => setFilter(f.key)}
              className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                filter === f.key
                  ? 'border-[var(--color-paper)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                  : 'border-white/10 text-[var(--color-paper)]/50 hover:border-white/30 hover:text-[var(--color-paper)]'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-[var(--color-paper)]/40">Aucun média dans cette catégorie pour l'instant.</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              data-cursor-hover
              layoutId={`media-${item.id}`}
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4 }}
              className={`group relative overflow-hidden rounded-xl bg-zinc-900 text-left ${i % 5 === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
            >
              <div className="aspect-square w-full">
                <GalleryThumb item={item} />
              </div>
              {item.type === 'video' && (
                <div className="absolute top-2 right-2 rounded-full bg-black/50 p-1.5 backdrop-blur-sm">
                  <Play size={12} fill="white" className="text-white" />
                </div>
              )}
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-black/0 to-black/0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-xs text-white/90">{item.caption}</p>
              </div>
            </motion.button>
          ))}
        </div>
      )}

      <Lightbox
        items={filtered}
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNav={(dir) =>
          setOpenIndex((idx) => {
            if (idx === null) return idx;
            return (idx + dir + filtered.length) % filtered.length;
          })
        }
      />
    </section>
  );
}
