import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { Upload, Link2, Trash2, Play, ExternalLink, Instagram } from 'lucide-react';
import { db, storage } from '@/lib/firebase';
import type { MediaCategory, MediaItem } from '@/lib/types';
import { getVideoKind, getYoutubeThumbnail } from '@/lib/videoEmbed';

const categories: MediaCategory[] = ['dev', 'design', 'drone', 'video', 'image'];

function Thumb({ item }: { item: MediaItem }) {
  if (item.type === 'video') {
    const kind = getVideoKind(item.url);
    if (kind === 'direct') return <video src={item.url} muted className="h-full w-full object-cover" />;
    if (kind === 'youtube') {
      const thumb = getYoutubeThumbnail(item.url);
      if (thumb) return <img src={thumb} alt={item.caption} className="h-full w-full object-cover" />;
    }
    if (kind === 'instagram') {
      return (
        <div
          className="flex h-full w-full items-center justify-center"
          style={{ background: 'linear-gradient(135deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888)' }}
        >
          <Instagram size={22} className="text-white" strokeWidth={1.5} />
        </div>
      );
    }
    return <div className="flex h-full w-full items-center justify-center bg-white/5"><Play size={22} className="text-white/30" /></div>;
  }
  return <img src={item.url} alt={item.caption} className="h-full w-full object-cover" />;
}

export default function Media() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [mode, setMode] = useState<'file' | 'link'>('file');
  const [category, setCategory] = useState<MediaCategory>('drone');
  const [caption, setCaption] = useState('');
  const [description, setDescription] = useState('');
  const [projectLink, setProjectLink] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkType, setLinkType] = useState<'photo' | 'video'>('video');
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);
  const isDev = category === 'dev';

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'media'), orderBy('order', 'asc')), (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as MediaItem));
    });
    return unsub;
  }, []);

  const resetForm = () => {
    setCaption('');
    setDescription('');
    setProjectLink('');
    setLinkUrl('');
    if (fileInput.current) fileInput.current.value = '';
  };

  const onUpload = (file: File) => {
    setError('');
    const type = file.type.startsWith('video') ? 'video' : 'photo';
    const path = `media/${Date.now()}-${file.name}`;
    const storageRef = ref(storage, path);
    const task = uploadBytesResumable(storageRef, file);
    setProgress(0);
    task.on(
      'state_changed',
      (snap) => setProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      () => { setError("Échec de l'upload."); setProgress(null); },
      async () => {
        const url = await getDownloadURL(storageRef);
        await addDoc(collection(db, 'media'), {
          type, category, url, storagePath: path, caption,
          description: isDev ? description : '', link: isDev ? projectLink : '',
          order: Date.now(), createdAt: Date.now(),
        });
        setProgress(null);
        resetForm();
      },
    );
  };

  const onAddLink = async () => {
    setError('');
    if (!linkUrl.trim()) return;
    await addDoc(collection(db, 'media'), {
      type: linkType, category, url: linkUrl.trim(), storagePath: '', caption,
      description: isDev ? description : '', link: isDev ? projectLink : '',
      order: Date.now(), createdAt: Date.now(),
    });
    resetForm();
  };

  const onDelete = async (item: MediaItem) => {
    if (!confirm('Supprimer ce média ?')) return;
    await deleteDoc(doc(db, 'media', item.id));
    if (item.storagePath) {
      try { await deleteObject(ref(storage, item.storagePath)); } catch { /* already gone */ }
    }
  };

  const onCategoryChange = (id: string, next: MediaCategory) => updateDoc(doc(db, 'media', id), { category: next });
  const onCaptionChange = (id: string, next: string) => updateDoc(doc(db, 'media', id), { caption: next });
  const onDescriptionChange = (id: string, next: string) => updateDoc(doc(db, 'media', id), { description: next });
  const onLinkChange = (id: string, next: string) => updateDoc(doc(db, 'media', id), { link: next });

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold">Médias</h2>
      <p className="mb-6 text-sm text-[var(--color-paper)]/45">
        Dev = projets (image/vidéo + lien du site + description). Design / Drone / Vidéos = simples photos ou vidéos, triées par catégorie.
      </p>

      <div className="mb-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
        <div className="mb-5 flex gap-2">
          <button
            onClick={() => setMode('file')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${mode === 'file' ? 'bg-[var(--color-paper)] text-[var(--color-ink)]' : 'border border-white/10 text-[var(--color-paper)]/50'}`}
          >
            <Upload size={12} /> Depuis l'appareil
          </button>
          <button
            onClick={() => setMode('link')}
            className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold uppercase tracking-wider transition-colors ${mode === 'link' ? 'bg-[var(--color-paper)] text-[var(--color-ink)]' : 'border border-white/10 text-[var(--color-paper)]/50'}`}
          >
            <Link2 size={12} /> Par lien
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as MediaCategory)}
            className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm capitalize outline-none"
          >
            {categories.map((c) => <option key={c} value={c}>{c}</option>)}
          </select>
          <input
            placeholder={isDev ? 'Titre du projet' : 'Légende (optionnel)'}
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            className="min-w-[180px] flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
          />

          {mode === 'file' ? (
            <>
              <input
                ref={fileInput}
                type="file"
                accept="image/*,video/*"
                onChange={(e) => e.target.files?.[0] && onUpload(e.target.files[0])}
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--color-paper)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink)] hover:-translate-y-0.5 transition-transform"
              >
                <Upload size={15} /> Choisir un fichier
              </label>
            </>
          ) : (
            <>
              <select
                value={linkType}
                onChange={(e) => setLinkType(e.target.value as 'photo' | 'video')}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none"
              >
                <option value="video">Vidéo</option>
                <option value="photo">Photo</option>
              </select>
              <input
                placeholder="Lien YouTube, Vimeo, Instagram (reel/post) ou fichier direct .mp4 / .jpg"
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="min-w-[260px] flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
              />
              <button
                onClick={onAddLink}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-5 py-2.5 text-sm font-bold text-[var(--color-ink)] hover:-translate-y-0.5 transition-transform"
              >
                <Link2 size={15} /> Ajouter le lien
              </button>
            </>
          )}
        </div>

        {isDev && (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/5 pt-4">
            <input
              placeholder="Lien du site (https://...)"
              value={projectLink}
              onChange={(e) => setProjectLink(e.target.value)}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
            />
            <input
              placeholder="Petite description du projet"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
            />
          </div>
        )}

        {progress !== null && (
          <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
            <motion.div className="h-full bg-[var(--color-frequency)]" animate={{ width: `${progress}%` }} />
          </div>
        )}
        {error && <p className="mt-3 text-xs text-[var(--color-signal)]">{error}</p>}
        <p className="mt-3 text-[11px] text-[var(--color-paper)]/35">
          Les liens YouTube, Vimeo et Instagram (reel/post) sont automatiquement intégrés en lecteur vidéo sur le site.
        </p>
      </div>

      <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">
        Médias ({items.length})
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {items.map((item) => (
          <div key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
            <div className="aspect-square w-full bg-black">
              <Thumb item={item} />
            </div>
            <div className="space-y-2 p-3">
              <select
                value={item.category}
                onChange={(e) => onCategoryChange(item.id, e.target.value as MediaCategory)}
                className="w-full rounded-md border border-white/10 bg-transparent px-2 py-1 text-xs capitalize outline-none"
              >
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
              <input
                defaultValue={item.caption}
                onBlur={(e) => onCaptionChange(item.id, e.target.value)}
                placeholder={item.category === 'dev' ? 'Titre du projet' : 'Légende'}
                className="w-full rounded-md border border-white/10 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-[var(--color-paper)]/30"
              />
              {item.category === 'dev' && (
                <>
                  <input
                    defaultValue={item.link}
                    onBlur={(e) => onLinkChange(item.id, e.target.value)}
                    placeholder="Lien du site"
                    className="w-full rounded-md border border-white/10 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-[var(--color-paper)]/30"
                  />
                  <textarea
                    defaultValue={item.description}
                    onBlur={(e) => onDescriptionChange(item.id, e.target.value)}
                    placeholder="Description"
                    rows={2}
                    className="w-full resize-none rounded-md border border-white/10 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-[var(--color-paper)]/30"
                  />
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] text-[var(--color-frequency)]">
                      <ExternalLink size={10} /> {item.link.replace(/^https?:\/\//, '')}
                    </a>
                  )}
                </>
              )}
              <button
                onClick={() => onDelete(item)}
                className="flex w-full items-center justify-center gap-1.5 rounded-md border border-[var(--color-signal)]/30 py-1.5 text-xs text-[var(--color-signal)] hover:bg-[var(--color-signal)]/10"
              >
                <Trash2 size={12} /> Supprimer
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <p className="col-span-full py-8 text-center text-sm text-[var(--color-paper)]/40">Aucun média pour l'instant.</p>
        )}
      </div>
    </div>
  );
}
