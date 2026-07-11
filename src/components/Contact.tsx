import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { Github, Instagram, Facebook, Linkedin, Twitter, Music2, MessageCircle, Mail, ArrowUpRight, Check } from 'lucide-react';
import { db } from '@/lib/firebase';
import { useProfile } from '@/hooks/useProfile';
import { notifyNewMessage } from '@/lib/emailNotify';
import type { MessageType, SocialLinks } from '@/lib/types';

const socialIcons: Record<keyof SocialLinks, typeof Github> = {
  github: Github,
  instagram: Instagram,
  facebook: Facebook,
  whatsapp: MessageCircle,
  linkedin: Linkedin,
  twitter: Twitter,
  tiktok: Music2,
};

const messageTypes: { key: MessageType; label: string }[] = [
  { key: 'projet', label: 'Projet / Collaboration' },
  { key: 'offre', label: "Offre d'emploi" },
  { key: 'autre', label: 'Autre' },
];

export default function Contact() {
  const { profile } = useProfile();
  const [form, setForm] = useState({ name: '', email: '', message: '', type: 'projet' as MessageType });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await addDoc(collection(db, 'messages'), {
        ...form,
        read: false,
        createdAt: Date.now(),
        serverCreatedAt: serverTimestamp(),
      });
      notifyNewMessage(form).catch(() => {});
      setStatus('sent');
      setForm({ name: '', email: '', message: '', type: 'projet' });
    } catch {
      setStatus('error');
    }
  };

  const activeSocials = (Object.keys(socialIcons) as (keyof SocialLinks)[]).filter((k) => profile.socials?.[k]);

  return (
    <section id="contact" className="relative w-full max-w-4xl mx-auto px-6 py-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-14 text-center"
      >
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-[var(--color-paper)]/40">Restons en contact</p>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold">Un projet en tête ?</h2>
        <p className="mt-3 text-sm text-[var(--color-paper)]/55">Écris-moi un mot, je réponds sous 24h.</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={onSubmit}
          className="md:col-span-3 space-y-4"
        >
          <div className="flex flex-wrap gap-2">
            {messageTypes.map((t) => (
              <button
                key={t.key}
                type="button"
                onClick={() => setForm({ ...form, type: t.key })}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  form.type === t.key
                    ? 'border-[var(--color-paper)] bg-[var(--color-paper)] text-[var(--color-ink)]'
                    : 'border-white/10 text-[var(--color-paper)]/50 hover:border-white/30 hover:text-[var(--color-paper)]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              required
              placeholder="Ton nom"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-[var(--color-paper)]/30 focus:border-[var(--color-frequency)]/50"
            />
            <input
              required
              type="email"
              placeholder="Ton email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-[var(--color-paper)]/30 focus:border-[var(--color-frequency)]/50"
            />
          </div>
          <textarea
            required
            rows={5}
            placeholder="Parle-moi de ton projet..."
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-[var(--color-paper)]/30 focus:border-[var(--color-frequency)]/50"
          />
          <button
            type="submit"
            data-cursor-hover
            disabled={status === 'sending'}
            className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-bold text-[var(--color-ink)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {status === 'sent' ? (
              <>Message envoyé <Check size={16} /></>
            ) : status === 'sending' ? (
              'Envoi...'
            ) : (
              <>Envoyer <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></>
            )}
          </button>
          {status === 'error' && <p className="text-xs text-[var(--color-signal)]">Une erreur est survenue, réessaie ou écris-moi directement.</p>}
        </motion.form>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-2 flex flex-col justify-between gap-6 rounded-2xl border border-white/10 bg-white/[0.02] p-6"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-[var(--color-paper)]/40">Contact direct</p>
            <a href={`mailto:${profile.email}`} className="mt-2 block text-sm font-medium hover:text-[var(--color-frequency)]">{profile.email}</a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className="mt-1 block text-sm font-medium hover:text-[var(--color-frequency)]">{profile.phone}</a>
          </div>
          <div className="flex flex-wrap gap-3">
            {activeSocials.map((key) => {
              const Icon = socialIcons[key];
              return (
                <a
                  key={key}
                  href={profile.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor-hover
                  aria-label={key}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--color-paper)]/60 transition-colors hover:border-white/30 hover:text-white"
                >
                  <Icon size={16} />
                </a>
              );
            })}
            <a
              href={`mailto:${profile.email}`}
              data-cursor-hover
              aria-label="email"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-[var(--color-paper)]/60 transition-colors hover:border-white/30 hover:text-white"
            >
              <Mail size={16} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
