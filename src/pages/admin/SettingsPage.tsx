import { useEffect, useState } from 'react';
import { doc, setDoc } from 'firebase/firestore';
import { Github, Instagram, Facebook, Linkedin, Twitter, Music2, MessageCircle, Check } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useProfile } from '@/hooks/useProfile';
import type { SocialLinks } from '@/lib/types';

const socialFields: { key: keyof SocialLinks; label: string; icon: typeof Github; placeholder: string }[] = [
  { key: 'whatsapp', label: 'WhatsApp', icon: MessageCircle, placeholder: 'https://wa.me/21628713038' },
  { key: 'github', label: 'GitHub', icon: Github, placeholder: 'https://github.com/...' },
  { key: 'instagram', label: 'Instagram', icon: Instagram, placeholder: 'https://instagram.com/...' },
  { key: 'facebook', label: 'Facebook', icon: Facebook, placeholder: 'https://facebook.com/...' },
  { key: 'linkedin', label: 'LinkedIn', icon: Linkedin, placeholder: 'https://linkedin.com/in/...' },
  { key: 'twitter', label: 'X / Twitter', icon: Twitter, placeholder: 'https://x.com/...' },
  { key: 'tiktok', label: 'TikTok', icon: Music2, placeholder: 'https://tiktok.com/@...' },
];

export default function SettingsPage() {
  const { profile, loading } = useProfile();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [socials, setSocials] = useState<SocialLinks>({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (loading) return;
    setEmail(profile.email);
    setPhone(profile.phone);
    setLocation(profile.location);
    setSocials(profile.socials ?? {});
  }, [loading, profile]);

  const onSave = async () => {
    await setDoc(doc(db, 'settings', 'profile'), { email, phone, location, socials }, { merge: true });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  if (loading) return <p className="text-sm text-[var(--color-paper)]/40">Chargement...</p>;

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold">Paramètres</h2>
      <p className="mb-6 text-sm text-[var(--color-paper)]/45">Coordonnées et réseaux sociaux affichés sur le site (contact, bouton WhatsApp flottant, footer).</p>

      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">Contact</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="mb-1.5 block text-xs text-[var(--color-paper)]/40">Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[var(--color-paper)]/40">Téléphone</label>
            <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none" />
          </div>
          <div>
            <label className="mb-1.5 block text-xs text-[var(--color-paper)]/40">Localisation</label>
            <input value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none" />
          </div>
        </div>
      </div>

      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">Réseaux sociaux</h3>
        <p className="mb-4 text-xs text-[var(--color-paper)]/40">Laisse un champ vide pour masquer ce bouton sur le site.</p>
        <div className="space-y-3">
          {socialFields.map((f) => (
            <div key={f.key} className="flex items-center gap-3">
              <f.icon size={16} className="shrink-0 text-[var(--color-paper)]/40" />
              <input
                value={socials[f.key] ?? ''}
                onChange={(e) => setSocials({ ...socials, [f.key]: e.target.value })}
                placeholder={f.placeholder}
                className="flex-1 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm outline-none placeholder:text-[var(--color-paper)]/25"
              />
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={onSave}
        className="inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-bold text-[var(--color-ink)] hover:-translate-y-0.5 transition-transform"
      >
        {saved ? <>Enregistré <Check size={16} /></> : 'Enregistrer'}
      </button>
    </div>
  );
}
