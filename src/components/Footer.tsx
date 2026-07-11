export default function Footer() {
  return (
    <footer className="w-full border-t border-white/5 py-10 pb-28 text-center">
      <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-[var(--color-paper)]/25">
        © {new Date().getFullYear()} Wael Ben Abid — Architecte digital &amp; conteur visuel
      </p>
    </footer>
  );
}
