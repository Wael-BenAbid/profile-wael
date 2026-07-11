import { NavLink, Outlet, Link } from 'react-router-dom';
import { collection, onSnapshot, query, where } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { signOut } from 'firebase/auth';
import { Mail, Image, UserCircle, Settings, LogOut, ArrowLeft, LineChart } from 'lucide-react';
import { auth, db } from '@/lib/firebase';

const nav = [
  { to: '/admin', label: 'Messages', icon: Mail, end: true },
  { to: '/admin/media', label: 'Médias', icon: Image, end: false },
  { to: '/admin/hero', label: 'Hero', icon: UserCircle, end: false },
  { to: '/admin/tracking', label: 'Tracking', icon: LineChart, end: false },
  { to: '/admin/settings', label: 'Paramètres', icon: Settings, end: false },
];

export default function AdminLayout() {
  const [unread, setUnread] = useState(0);

  useEffect(() => {
    const unsub = onSnapshot(query(collection(db, 'messages'), where('read', '==', false)), (snap) => {
      setUnread(snap.size);
    });
    return unsub;
  }, []);

  return (
    <div className="min-h-svh w-full bg-[var(--color-ink)] font-sans text-[var(--color-paper)]">
      <div className="mx-auto flex max-w-6xl flex-col md:flex-row gap-6 px-4 sm:px-6 py-6 md:py-10">
        <aside className="md:w-56 shrink-0">
          <div className="mb-6 px-1">
            <Link to="/" className="inline-flex items-center gap-1.5 text-xs text-[var(--color-paper)]/40 hover:text-[var(--color-paper)]">
              <ArrowLeft size={14} /> Voir le site
            </Link>
            <h1 className="mt-2 text-xl font-bold">Panel admin</h1>
          </div>
          <nav className="flex md:flex-col gap-1 overflow-x-auto md:overflow-visible">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `relative flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-white/10 text-white'
                      : 'text-[var(--color-paper)]/55 hover:bg-white/5 hover:text-[var(--color-paper)]'
                  }`
                }
              >
                <item.icon size={16} />
                {item.label}
                {item.label === 'Messages' && unread > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--color-signal)] px-1.5 text-[10px] font-bold text-white">
                    {unread}
                  </span>
                )}
              </NavLink>
            ))}
            <button
              onClick={() => signOut(auth)}
              className="mt-2 flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[var(--color-paper)]/40 hover:bg-white/5 hover:text-[var(--color-signal)]"
            >
              <LogOut size={16} /> Déconnexion
            </button>
          </nav>
        </aside>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
