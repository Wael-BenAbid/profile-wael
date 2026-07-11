import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { Play, Code2, ExternalLink, Instagram } from 'lucide-react';
import { useMedia } from '@/hooks/useMedia';
import { seedMedia } from '@/lib/seedMedia';
import Lightbox from './Lightbox';
import RevealText from './RevealText';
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
  if (thumb) {
    return <img src={thumb} alt={item.caption} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />;
  }
  if (kind === 'instagram') {
    return (
      <div
        className="flex h-full w-full items-center justify-center"
        style={{ background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' }}
      >
        <Instagram size={28} className="text-white" strokeWidth={1.5} />
      </div>
    );
  }
  return (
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
  { key: 'image', label: 'Images' },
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
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
            <RevealText text="Galerie" delay={0.1} />
          </h2>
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
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4" style={{ perspective: 1200 }}>
          {filtered.map((item, i) => (
            <motion.button
              key={item.id}
              data-cursor-hover
              layoutId={`media-${item.id}`}
              onClick={() => setOpenIndex(i)}
              initial={{ opacity: 0, y: 30, rotateX: 30, scale: 0.92 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 6) * 0.05, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '50% 100%' }}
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
              {item.category === 'dev' && (
                <div className="absolute top-2 left-2 flex items-center gap-1 rounded-full bg-black/50 px-2 py-1 backdrop-blur-sm">
                  <Code2 size={11} className="text-[var(--color-frequency)]" />
                  <span className="text-[10px] font-mono uppercase tracking-wider text-white/80">Projet</span>
                </div>
              )}
              <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-gradient-to-t from-black/80 via-black/10 to-black/0 p-3 opacity-0 transition-opacity group-hover:opacity-100">
                <p className="text-xs font-semibold text-white/95">{item.caption}</p>
                {item.category === 'dev' && item.description && (
                  <p className="line-clamp-2 text-[11px] text-white/60">{item.description}</p>
                )}
                {item.category === 'dev' && item.link && (
                  <span className="mt-0.5 flex items-center gap-1 text-[10px] text-[var(--color-frequency)]">
                    <ExternalLink size={10} /> Voir le site
                  </span>
                )}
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
