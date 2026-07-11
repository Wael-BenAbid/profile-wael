import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { signInWithEmailAndPassword, signInWithPopup, signOut } from 'firebase/auth';
import { useNavigate, Link, Navigate } from 'react-router-dom';
import { Lock, ArrowLeft } from 'lucide-react';
import { auth, googleProvider, ADMIN_EMAIL } from '@/lib/firebase';
import { useAuth } from '@/hooks/useAuth';

function GoogleIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6 29.6 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.7-.4-3.5z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.9 19 13 24 13c3.1 0 5.9 1.2 8 3.1l5.7-5.7C34.6 6 29.6 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.5 0 10.5-2.1 14.3-5.6l-6.6-5.6C29.6 34.7 27 35.6 24 35.6c-5.2 0-9.6-3.3-11.2-7.9l-6.6 5.1C9.6 39.6 16.3 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.3-2.2 4.2-4.1 5.6l6.6 5.6C41.9 35.6 44 30.3 44 24c0-1.3-.1-2.7-.4-3.5z" />
    </svg>
  );
}

export default function Login() {
  const { user, loading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const navigate = useNavigate();

  if (!loading && user && user.email === ADMIN_EMAIL) return <Navigate to="/admin" replace />;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate('/admin');
    } catch {
      setError('Identifiants invalides.');
    } finally {
      setBusy(false);
    }
  };

  const onGoogle = async () => {
    setError('');
    setBusy(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (result.user.email !== ADMIN_EMAIL) {
        await signOut(auth);
        setError('Ce compte Google n\'est pas autorisé pour l\'admin.');
        return;
      }
      navigate('/admin');
    } catch {
      setError('Connexion Google annulée ou impossible.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[var(--color-ink)] px-6 font-sans text-[var(--color-paper)]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/[0.03] p-8"
      >
        <div className="mb-6 flex items-center gap-2 text-[var(--color-signal)]">
          <Lock size={18} />
          <span className="font-mono text-xs uppercase tracking-[0.25em]">Zone admin</span>
        </div>

        <button
          onClick={onGoogle}
          disabled={busy}
          className="mb-5 flex w-full items-center justify-center gap-3 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm font-medium hover:bg-white/[0.08] disabled:opacity-60"
        >
          <GoogleIcon />
          Continuer avec Google
        </button>

        <div className="mb-5 flex items-center gap-3 text-[10px] uppercase tracking-widest text-[var(--color-paper)]/30">
          <div className="h-px flex-1 bg-white/10" /> ou <div className="h-px flex-1 bg-white/10" />
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <input
            required
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-[var(--color-paper)]/30 focus:border-[var(--color-frequency)]/50"
          />
          <input
            required
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm outline-none placeholder:text-[var(--color-paper)]/30 focus:border-[var(--color-frequency)]/50"
          />
          {error && <p className="text-xs text-[var(--color-signal)]">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full rounded-full bg-[var(--color-paper)] px-6 py-3 text-sm font-bold text-[var(--color-ink)] transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            {busy ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>
        <Link to="/" className="mt-6 inline-flex items-center gap-1.5 text-xs text-[var(--color-paper)]/40 hover:text-[var(--color-paper)]">
          <ArrowLeft size={14} /> Retour au site
        </Link>
      </motion.div>
    </div>
  );
}
