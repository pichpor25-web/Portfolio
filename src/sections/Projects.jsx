import ProjectCard from "../components/ProjectCard.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="work" className="border-t border-slate-800/80 bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-teal-400 mb-3 tracking-widest uppercase">
          Selected work
        </p>
        <h2 className="font-display text-2xl font-semibold text-slate-50 mb-10">
          Five projects, five different problems.
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {projects.map((p) => (
            <ProjectCard key={p.name} project={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
