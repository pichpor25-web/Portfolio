import { timeline } from "../data/projects.js";
import Reveal from "../components/Reveal.jsx";

export default function Experience() {
  return (
    <section id="experience" className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
      <Reveal>
        <p className="font-mono text-xs text-amber-400 mb-3 tracking-widest uppercase">
          Path so far
        </p>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50 mb-10">
          Experience &amp; education
        </h2>
        <div className="relative pl-6 border-l border-slate-800 space-y-10">
          {timeline.map((t) => (
            <div key={t.title} className="relative">
              <span className="absolute -left-7.25 top-1 w-3 h-3 rounded-full bg-amber-500 ring-4 ring-slate-950" />
              <p className="font-mono text-xs text-slate-500">{t.period}</p>
              <h3 className="font-display text-lg font-semibold text-slate-100 mt-1">
                {t.title}
              </h3>
              <p className="text-sm text-amber-300 mt-0.5">{t.org}</p>
              {t.detail && (
                <p className="text-sm text-slate-400 mt-2 leading-relaxed max-w-2xl">
                  {t.detail}
                </p>
              )}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
