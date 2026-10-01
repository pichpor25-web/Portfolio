import { stack } from "../data/projects.js";
import Reveal from "../components/Reveal.jsx";

export default function Skills() {
  const groups = Object.entries(stack);
  const total = groups.reduce((sum, [, items]) => sum + items.length, 0);

  return (
    <section className="relative border-t border-slate-800/80 overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.06),transparent_60%)]" />

      <Reveal className="relative max-w-6xl mx-auto px-6 py-20 sm:py-28">
        {/* header */}
        <div className="flex items-end justify-between mb-10 flex-wrap gap-4">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-px w-8 bg-amber-400/60" />
              <p className="font-mono text-xs text-amber-400 tracking-widest uppercase">
                Stack
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-100">
              Tools &amp; technologies I work with
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500">{total} total</p>
        </div>

        {/* table */}
        <div className="rounded-xl border border-slate-800/80 overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-slate-800/80 bg-slate-900/60">
                <th className="text-left font-mono text-xs text-slate-500 tracking-widest uppercase px-6 py-4 w-40">
                  Category
                </th>
                <th className="text-left font-mono text-xs text-slate-500 tracking-widest uppercase px-6 py-4">
                  Technologies
                </th>
                <th className="text-right font-mono text-xs text-slate-500 tracking-widest uppercase px-6 py-4 w-20">
                  Count
                </th>
              </tr>
            </thead>
            <tbody>
              {groups.map(([group, items], i) => (
                <tr
                  key={group}
                  className={`group border-b border-slate-800/60 last:border-b-0 transition-colors hover:bg-slate-900/50 ${
                    i % 2 === 1 ? "bg-slate-900/20" : ""
                  }`}
                >
                  <td className="px-6 py-5 align-top">
                    <span className="font-mono text-xs text-amber-500 tracking-wide uppercase">
                      {group}/
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-wrap gap-x-2 gap-y-1.5">
                      {items.map((item, idx) => (
                        <span key={item} className="text-sm text-slate-300">
                          {item}
                          {idx < items.length - 1 && (
                            <span className="text-slate-700 ml-2">·</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-5 text-right align-top">
                    <span className="font-mono text-xs text-slate-600">
                      {String(items.length).padStart(2, "0")}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </section>
  );
}
