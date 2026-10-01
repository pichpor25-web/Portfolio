import { ArrowUpRight } from "lucide-react";

export default function ProjectCard({ project }) {
  const {
    name,
    tagline,
    detail,
    tech,
    icon: Icon,
    image,
    live,
    github,
  } = project;
  const href = live || github || undefined;

  const Wrapper = href ? "a" : "div";
  const wrapperProps = href
    ? { href, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <Wrapper
      {...wrapperProps}
      className="group relative block rounded-xl border border-slate-800 bg-slate-900/50 overflow-hidden hover:border-slate-700 transition-all duration-300 hover:-translate-y-0.5"
    >
      {/* thumbnail */}
      <div className="relative h-70 border-b border-slate-800 overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-amber-500/10 to-slate-900 flex items-center justify-center">
            <Icon size={36} className="text-amber-500/40" />
          </div>
        )}

        {/* gradient fade into card body for readability */}
        <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900/90 to-transparent" />

        {href && (
          <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-lg bg-slate-950/60 backdrop-blur flex items-center justify-center">
            <ArrowUpRight
              size={15}
              className="text-slate-200 group-hover:text-amber-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-300"
            />
          </span>
        )}
      </div>

      {/* content */}
      <div className="p-5">
        <h3 className="font-display text-base font-semibold text-slate-50">
          {name}
        </h3>
        <p className="text-xs text-amber-300 mt-0.5">{tagline}</p>
        <p className="text-sm text-slate-400 mt-2.5 leading-relaxed">
          {detail}
        </p>

        <div className="flex flex-wrap gap-1.5 mt-4">
          {tech.map((t) => (
            <span
              key={t}
              className="font-mono text-[11px] text-slate-300 bg-slate-800/50 rounded-md px-2 py-0.5"
            >
              {t}
            </span>
          ))}
        </div>

        {live && (
          <div className="mt-4 pt-3 border-t border-slate-800/70 flex items-center gap-1.5">
            <span className="text-xs font-mono text-amber-500">View live</span>
            <ArrowUpRight size={12} className="text-amber-500" />
          </div>
        )}
      </div>
    </Wrapper>
  );
}
