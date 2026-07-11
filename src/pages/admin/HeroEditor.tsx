import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { doc, setDoc } from 'firebase/firestore';
import { deleteObject, getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { Plus, X, Upload, Check } from 'lucide-react';
import { db, storage } from '@/lib/firebase';
import { useProfile } from '@/hooks/useProfile';
import fallbackAvatar from '@/media/avatar.jpg';

export default function HeroEditor() {
  const { profile, loading } = useProfile();
  const [name, setName] = useState('');
  const [badge, setBadge] = useState('');
  const [tagline, setTagline] = useState('');
  const [roles, setRoles] = useState<string[]>([]);
  const [newRole, setNewRole] = useState('');
  const [avatarUrl, setAvatarUrl] = useState('');
  const [avatarPath, setAvatarPath] = useState('');
  const [progress, setProgress] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (loading) return;
    setName(profile.name);
    setBadge(profile.badge);
    setTagline(profile.tagline);
    setRoles(profile.roles);
    setAvatarUrl(profile.avatarUrl);
    setAvatarPath(profile.avatarStoragePath ?? '');
  }, [loading, profile]);

  const onAvatarUpload = (file: File) => {
    const path = `profile/${Date.now()}-${file.name}`;
    const storageRef = ref(storage, path);
    const task = uploadBytesResumable(storageRef, file);
    setProgress(0);
    task.on(
      'state_changed',
      (snap) => setProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      () => setProgress(null),
      async () => {
        const url = await getDownloadURL(storageRef);
        if (avatarPath) { try { await deleteObject(ref(storage, avatarPath)); } catch { /* noop */ } }
        setAvatarUrl(url);
        setAvatarPath(path);
        setProgress(null);
        if (fileInput.current) fileInput.current.value = '';
      },
    );
  };

  const addRole = () => {
    if (!newRole.trim()) return;
    setRoles([...roles, newRole.trim()]);
    setNewRole('');
  };
  const removeRole = (i: number) => setRoles(roles.filter((_, idx) => idx !== i));

  const onSave = async () => {
    await setDoc(
      doc(db, 'settings', 'profile'),
      { name, badge, tagline, bio: tagline, roles, avatarUrl, avatarStoragePath: avatarPath },
      { merge: true },
    );
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <p className="text-sm text-[var(--color-paper)]/40">Chargement...</p>;

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold">Hero</h2>
      <p className="mb-6 text-sm text-[var(--color-paper)]/45">Le texte et la photo affichés en haut du site — modifiables à tout moment.</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="h-32 w-32 overflow-hidden rounded-full border-2 border-white/10">
            <img src={avatarUrl || fallbackAvatar} alt="Avatar" className="h-full w-full object-cover" />
          </div>
          <input
            ref={fileInput}
            type="file"
            accept="image/*"
            onChange={(e) => e.target.files?.[0] && onAvatarUpload(e.target.files[0])}
            className="hidden"
            id="avatar-upload"
          />
          <label
            htmlFor="avatar-upload"
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-bold hover:bg-white/5"
          >
            <Upload size={13} /> Changer la photo
          </label>
          {progress !== null && (
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
              <motion.div className="h-full bg-[var(--color-frequency)]" animate={{ width: `${progress}%` }} />
            </div>
          )}
        </div>

        <div className="md:col-span-2 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-mono uppercase tracking-widest text-[var(--color-paper)]/40">Nom</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-frequency)]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-mono uppercase tracking-widest text-[var(--color-paper)]/40">Badge de disponibilité</label>
            <input
              value={badge}
              onChange={(e) => setBadge(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-frequency)]/50"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-mono uppercase tracking-widest text-[var(--color-paper)]/40">Rôles (défilent en boucle)</label>
            <div className="mb-2 flex flex-wrap gap-2">
              {roles.map((r, i) => (
                <span key={i} className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs">
                  {r}
                  <button onClick={() => removeRole(i)}><X size={12} className="text-[var(--color-paper)]/40 hover:text-[var(--color-signal)]" /></button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addRole())}
                placeholder="Ajouter un rôle..."
                className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/30"
              />
              <button onClick={addRole} className="rounded-lg border border-white/15 px-3 hover:bg-white/5"><Plus size={16} /></button>
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-mono uppercase tracking-widest text-[var(--color-paper)]/40">Texte de présentation</label>
            <textarea
              rows={4}
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              className="w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2.5 text-sm outline-none focus:border-[var(--color-frequency)]/50"
            />
          </div>

          <button
            onClick={onSave}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-bold text-[var(--color-ink)] hover:-translate-y-0.5 transition-transform"
          >
            {saved ? <>Enregistré <Check size={16} /></> : 'Enregistrer'}
          </button>
        </div>
      </div>
    </div>
  );
}
