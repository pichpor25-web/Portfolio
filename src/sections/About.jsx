export default function About() {
  return (
    <section id="about" className="relative max-w-5xl mx-auto px-6 py-20 sm:py-28">
      <div className="flex items-center gap-3 mb-3">
        <span className="h-px w-7 bg-teal-400/60" />
        <p className="font-mono text-xs text-teal-400 tracking-widest uppercase">
          About
        </p>
      </div>

      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 max-w-2xl">
        Frontend-first, full-stack capable.
      </h2>

      <p className="mt-5 text-slate-400 leading-relaxed max-w-2xl">
        Currently studying computer science at The Royal University of
        Phnom Penh while working as a frontend developer at Etec Center.
        Most comfortable turning a design or a requirement into a
        responsive, component-driven interface — and just as often the one
        wiring that interface up to a Laravel backend.
      </p>

      <div className="mt-8 grid sm:grid-cols-2 gap-3 max-w-md">
        <div className="rounded-lg border border-slate-800/70 bg-slate-900/30 px-4 py-3.5">
          <p className="font-mono text-[11px] text-amber-500 uppercase tracking-wide mb-1">
            Studying
          </p>
          <p className="text-sm text-slate-200">
            CS · Royal University of Phnom Penh
          </p>
        </div>
        <div className="rounded-lg border border-slate-800/70 bg-slate-900/30 px-4 py-3.5">
          <p className="font-mono text-[11px] text-amber-500 uppercase tracking-wide mb-1">
            Working
          </p>
          <p className="text-sm text-slate-200">
            Frontend dev · Etec Center
          </p>
        </div>
      </div>
    </section>
  );
}