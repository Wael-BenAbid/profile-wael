import { useEffect, useState } from 'react';
import { collection, deleteDoc, doc, onSnapshot, orderBy, query, updateDoc } from 'firebase/firestore';
import { Mail, MailOpen, Trash2, Briefcase, MessageSquare, Sparkles } from 'lucide-react';
import { db } from '@/lib/firebase';
import type { ContactMessage, MessageType } from '@/lib/types';

const typeMeta: Record<MessageType, { label: string; icon: typeof Briefcase; color: string }> = {
  projet: { label: 'Projet', icon: Sparkles, color: 'var(--color-frequency)' },
  offre: { label: "Offre d'emploi", icon: Briefcase, color: 'var(--color-violet)' },
  autre: { label: 'Autre', icon: MessageSquare, color: 'var(--color-paper)' },
};

export default function Messages() {
  const [messages, setMessages] = useState<(ContactMessage & { id: string })[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'messages'), orderBy('createdAt', 'desc')), (snap) => {
      setMessages(snap.docs.map((d) => ({ id: d.id, ...d.data() }) as ContactMessage & { id: string }));
    });
    return unsub;
  }, []);

  const toggle = async (m: ContactMessage & { id: string }) => {
    const opening = openId !== m.id;
    setOpenId(opening ? m.id : null);
    if (opening && !m.read) await updateDoc(doc(db, 'messages', m.id), { read: true });
  };

  const onDelete = async (id: string) => {
    if (!confirm('Supprimer ce message ?')) return;
    await deleteDoc(doc(db, 'messages', id));
  };

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold">Messages &amp; offres</h2>
      <p className="mb-6 text-sm text-[var(--color-paper)]/45">Tout ce qui arrive via le formulaire de contact du site.</p>

      <div className="space-y-2.5">
        {messages.map((m) => {
          const meta = typeMeta[m.type] ?? typeMeta.autre;
          const isOpen = openId === m.id;
          return (
            <div key={m.id} className={`overflow-hidden rounded-xl border transition-colors ${m.read ? 'border-white/10 bg-white/[0.02]' : 'border-[var(--color-frequency)]/30 bg-[var(--color-frequency)]/[0.04]'}`}>
              <button onClick={() => toggle(m)} className="flex w-full items-center gap-3 px-4 py-3.5 text-left">
                {m.read ? <MailOpen size={15} className="shrink-0 text-[var(--color-paper)]/30" /> : <Mail size={15} className="shrink-0 text-[var(--color-frequency)]" />}
                <span className="flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider" style={{ color: meta.color, backgroundColor: `${meta.color}1a` }}>
                  <meta.icon size={11} /> {meta.label}
                </span>
                <span className="truncate text-sm font-semibold">{m.name}</span>
                <span className="hidden sm:inline truncate text-xs text-[var(--color-paper)]/40">{m.email}</span>
                <span className="ml-auto shrink-0 font-mono text-[10px] text-[var(--color-paper)]/35">
                  {new Date(m.createdAt).toLocaleDateString('fr-FR')}
                </span>
              </button>
              {isOpen && (
                <div className="border-t border-white/5 px-4 py-4">
                  <p className="whitespace-pre-wrap text-sm text-[var(--color-paper)]/75">{m.message}</p>
                  <div className="mt-4 flex items-center gap-3">
                    <a href={`mailto:${m.email}`} className="rounded-full bg-[var(--color-paper)] px-4 py-1.5 text-xs font-bold text-[var(--color-ink)]">
                      Répondre par email
                    </a>
                    <button onClick={() => onDelete(m.id)} className="flex items-center gap-1.5 rounded-full border border-[var(--color-signal)]/30 px-3 py-1.5 text-xs text-[var(--color-signal)] hover:bg-[var(--color-signal)]/10">
                      <Trash2 size={12} /> Supprimer
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })}
        {messages.length === 0 && (
          <p className="py-16 text-center text-sm text-[var(--color-paper)]/40">Pas encore de messages.</p>
        )}
      </div>
    </div>
  );
}
