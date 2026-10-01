import Reveal from "../components/Reveal.jsx";

export default function About() {
  return (
    <section
      id="about"
      className="relative max-w-6xl mx-auto px-6 py-20 sm:py-28"
    >
      <Reveal>
        <div className="flex items-center gap-3 mb-3">
          <span className="h-px w-7 bg-amber-400/60" />
          <p className="font-mono text-xs text-amber-400 tracking-widest uppercase">
            About
          </p>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50 max-w-2xl">
          Full-stack web development
        </h2>

        <p className="mt-5 text-slate-400 leading-relaxed max-w-2xl">
          Currently studying Computer Science at The Royal University of Phnom
          Penh while training in web development at Etec Center. Passionate
          about designing RESTful APIs, optimizing relational databases (MySQL &
          PostgreSQL), and building backend systems with Laravel and Node.js.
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
              Training
            </p>
            <p className="text-sm text-slate-200">
              Backend Dev · Etec Center (Weekend)
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
