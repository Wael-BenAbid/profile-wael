import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { signOut } from 'firebase/auth';
import { Link } from 'react-router-dom';
import {
  addDoc, collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc,
} from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { LogOut, Upload, Trash2, ArrowLeft, Mail } from 'lucide-react';
import { auth, db, storage } from '@/lib/firebase';
import type { MediaCategory, MediaItem, ContactMessage } from '@/lib/types';

const categories: MediaCategory[] = ['dev', 'design', 'drone', 'video'];

export default function Dashboard() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [messages, setMessages] = useState<(ContactMessage & { id: string })[]>([]);
  const [category, setCategory] = useState<MediaCategory>('drone');
  const [caption, setCaption] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const unsubMedia = onSnapshot(query(collection(db, 'media'), orderBy('order', 'asc')), (snap) => {
      setItems(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as MediaItem));
    });
    const unsubMsgs = onSnapshot(query(collection(db, 'messages'), orderBy('createdAt', 'desc')), (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as ContactMessage & { id: string }));
    });
    return () => { unsubMedia(); unsubMsgs(); };
  }, []);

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
      () => { setError('Échec de l\'upload.'); setProgress(null); },
      async () => {
        const url = await getDownloadURL(storageRef);
        await addDoc(collection(db, 'media'), {
          type, category, url, storagePath: path, caption, order: Date.now(), createdAt: Date.now(),
        });
        setProgress(null);
        setCaption('');
        if (fileInput.current) fileInput.current.value = '';
      },
    );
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

  return (
    <div className="min-h-screen w-full bg-[var(--color-ink)] px-6 py-10 font-sans text-[var(--color-paper)]">
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-center justify-between">
          <div>
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-[var(--color-paper)]/40 hover:text-[var(--color-paper)]">
              <ArrowLeft size={14} /> Voir le site
            </Link>
            <h1 className="mt-2 text-2xl font-bold">Panel admin</h1>
          </div>
          <button
            onClick={() => signOut(auth)}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium text-[var(--color-paper)]/70 hover:border-white/30 hover:text-white"
          >
            <LogOut size={14} /> Déconnexion
          </button>
        </div>

        {/* Upload */}
        <div className="mb-12 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">Ajouter un média</h2>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as MediaCategory)}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm capitalize outline-none"
            >
              {categories.map((c) => <option key={c} value={c}>{c}</option>)}
            </select>
            <input
              placeholder="Légende (optionnel)"
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              className="min-w-[200px] flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
            />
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
          </div>
          {progress !== null && (
            <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div className="h-full bg-[var(--color-frequency)]" animate={{ width: `${progress}%` }} />
            </div>
          )}
          {error && <p className="mt-3 text-xs text-[var(--color-signal)]">{error}</p>}
        </div>

        {/* Media grid */}
        <div className="mb-12">
          <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">
            Médias ({items.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {items.map((item) => (
              <div key={item.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02]">
                <div className="aspect-square w-full bg-black">
                  {item.type === 'video' ? (
                    <video src={item.url} muted className="h-full w-full object-cover" />
                  ) : (
                    <img src={item.url} alt={item.caption} className="h-full w-full object-cover" />
                  )}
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
                    placeholder="Légende"
                    className="w-full rounded-md border border-white/10 bg-transparent px-2 py-1 text-xs outline-none placeholder:text-[var(--color-paper)]/30"
                  />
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

        {/* Messages */}
        <div>
          <h2 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">
            <Mail size={13} /> Messages reçus ({messages.length})
          </h2>
          <div className="space-y-3">
            {messages.map((m) => (
              <div key={m.id} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                <div className="mb-1 flex items-center justify-between">
                  <span className="text-sm font-bold">{m.name}</span>
                  <span className="font-mono text-[10px] text-[var(--color-paper)]/35">
                    {new Date(m.createdAt).toLocaleString('fr-FR')}
                  </span>
                </div>
                <a href={`mailto:${m.email}`} className="text-xs text-[var(--color-frequency)]">{m.email}</a>
                <p className="mt-2 text-sm text-[var(--color-paper)]/70">{m.message}</p>
              </div>
            ))}
            {messages.length === 0 && (
              <p className="py-8 text-center text-sm text-[var(--color-paper)]/40">Pas encore de messages.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
