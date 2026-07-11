import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { collection, documentId, getDocs, orderBy, query, where } from 'firebase/firestore';
import { Eye, MousePointerClick, CalendarDays, Mail } from 'lucide-react';
import { db } from '@/lib/firebase';
import { socialMeta } from '@/components/SocialBadge';
import type { SocialLinks } from '@/lib/types';

const DAYS = 30;
const SERIES = 'var(--color-frequency)';

function niceMax(v: number) {
  if (v <= 5) return 5;
  const pow = Math.pow(10, Math.floor(Math.log10(v)));
  const n = v / pow;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * pow;
}

function fmtDate(id: string) {
  const [y, m, d] = id.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' });
}

function StatTile({ icon: Icon, label, value }: { icon: typeof Eye; label: string; value: number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
      <div className="mb-2 flex items-center gap-2 text-[var(--color-paper)]/40">
        <Icon size={14} />
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-3xl font-bold">{value.toLocaleString('fr-FR')}</p>
    </div>
  );
}

function VisitsChart({ data }: { data: { date: string; visits: number }[] }) {
  const [hover, setHover] = useState<number | null>(null);
  const width = 640;
  const height = 220;
  const padL = 34;
  const padR = 8;
  const padT = 16;
  const padB = 8;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const yMax = niceMax(Math.max(...data.map((d) => d.visits), 1));
  const stepX = innerW / Math.max(data.length - 1, 1);

  const points = data.map((d, i) => ({
    ...d,
    x: padL + i * stepX,
    y: padT + innerH - (d.visits / yMax) * innerH,
  }));
  const linePath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${points[points.length - 1].x},${padT + innerH} L${points[0].x},${padT + innerH} Z`;
  const active = hover !== null ? points[hover] : points[points.length - 1];

  return (
    <div className="relative">
      <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full overflow-visible" onMouseLeave={() => setHover(null)}>
        {[0, 0.5, 1].map((f) => (
          <g key={f}>
            <line x1={padL} x2={width - padR} y1={padT + innerH * (1 - f)} y2={padT + innerH * (1 - f)} stroke="#ffffff14" strokeWidth={1} />
            <text x={padL - 8} y={padT + innerH * (1 - f) + 3} textAnchor="end" fontSize="10" fill="#f4f1ea55" fontFamily="var(--font-mono)">
              {Math.round(yMax * f)}
            </text>
          </g>
        ))}
        <path d={areaPath} fill={SERIES} opacity={0.1} />
        <path d={linePath} fill="none" stroke={SERIES} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" />
        {points.map((p, i) => (
          <rect
            key={i}
            x={p.x - stepX / 2}
            y={padT}
            width={stepX}
            height={innerH}
            fill="transparent"
            onMouseEnter={() => setHover(i)}
          />
        ))}
        {hover !== null && (
          <line x1={points[hover].x} x2={points[hover].x} y1={padT} y2={padT + innerH} stroke="#ffffff30" strokeWidth={1} />
        )}
        <circle cx={active.x} cy={active.y} r={4} fill={SERIES} stroke="#05050a" strokeWidth={2} />
      </svg>

      <div
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-[115%] whitespace-nowrap rounded-lg border border-white/10 bg-[#0c0c12] px-2.5 py-1.5 text-xs shadow-xl"
        style={{ left: `${(active.x / width) * 100}%`, top: `${(active.y / height) * 100}%` }}
      >
        <p className="font-mono text-[10px] text-white/40">{fmtDate(active.date)}</p>
        <p className="font-bold text-white">{active.visits} visite{active.visits > 1 ? 's' : ''}</p>
      </div>

      <div className="mt-2 flex justify-between font-mono text-[10px] text-white/30">
        <span>{fmtDate(data[0].date)}</span>
        <span>{fmtDate(data[data.length - 1].date)}</span>
      </div>
    </div>
  );
}

function SocialClicksChart({ data }: { data: { platform: string; count: number }[] }) {
  if (data.length === 0) {
    return <p className="py-6 text-center text-sm text-[var(--color-paper)]/40">Pas encore de clics enregistrés.</p>;
  }
  const max = Math.max(...data.map((d) => d.count), 1);
  return (
    <div className="space-y-3">
      {data.map((d) => {
        const meta = d.platform === 'mail' ? { icon: Mail, label: 'Email' } : socialMeta[d.platform as keyof SocialLinks];
        if (!meta) return null;
        const pct = (d.count / max) * 100;
        return (
          <div key={d.platform} className="flex items-center gap-3">
            <div className="flex w-28 shrink-0 items-center gap-1.5 text-xs text-[var(--color-paper)]/60">
              <meta.icon size={13} /> {meta.label}
            </div>
            <div className="h-3.5 flex-1 overflow-hidden rounded-full bg-white/5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="h-full rounded-full"
                style={{ background: SERIES }}
              />
            </div>
            <span className="w-7 shrink-0 text-right font-mono text-xs text-[var(--color-paper)]/70">{d.count}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function Tracking() {
  const [days, setDays] = useState<{ date: string; visits: number }[]>([]);
  const [socials, setSocials] = useState<{ platform: string; count: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const start = new Date();
      start.setDate(start.getDate() - (DAYS - 1));
      const startId = start.toISOString().slice(0, 10);

      const q = query(collection(db, 'analytics_daily'), where(documentId(), '>=', startId), orderBy(documentId()));
      const snap = await getDocs(q);
      const byDate = new Map<string, { visits?: number; socials?: Record<string, number> }>();
      snap.forEach((d) => byDate.set(d.id, d.data()));

      const result: { date: string; visits: number }[] = [];
      const socialTotals: Record<string, number> = {};
      for (let i = 0; i < DAYS; i++) {
        const d = new Date(start);
        d.setDate(start.getDate() + i);
        const id = d.toISOString().slice(0, 10);
        const entry = byDate.get(id);
        result.push({ date: id, visits: entry?.visits ?? 0 });
        for (const [k, v] of Object.entries(entry?.socials ?? {})) {
          socialTotals[k] = (socialTotals[k] ?? 0) + v;
        }
      }

      setDays(result);
      setSocials(Object.entries(socialTotals).map(([platform, count]) => ({ platform, count })).sort((a, b) => b.count - a.count));
      setLoading(false);
    })();
  }, []);

  if (loading) return <p className="text-sm text-[var(--color-paper)]/40">Chargement...</p>;

  const totalVisits = days.reduce((s, d) => s + d.visits, 0);
  const todayVisits = days[days.length - 1]?.visits ?? 0;
  const totalSocialClicks = socials.reduce((s, d) => s + d.count, 0);

  return (
    <div>
      <h2 className="mb-1 text-2xl font-bold">Tracking</h2>
      <p className="mb-6 text-sm text-[var(--color-paper)]/45">
        Visites et clics des 30 derniers jours. Comptage anonyme, aucune donnée personnelle stockée.
      </p>

      <div className="mb-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatTile icon={Eye} label="Visites (30 jours)" value={totalVisits} />
        <StatTile icon={CalendarDays} label="Visites aujourd'hui" value={todayVisits} />
        <StatTile icon={MousePointerClick} label="Clics réseaux sociaux" value={totalSocialClicks} />
      </div>

      <div className="mb-8 rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">Visites par jour</h3>
        <VisitsChart data={days} />
      </div>

      <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <h3 className="mb-6 font-mono text-xs uppercase tracking-[0.25em] text-[var(--color-paper)]/40">Clics par réseau social</h3>
        <SocialClicksChart data={socials} />
      </div>
    </div>
  );
}
