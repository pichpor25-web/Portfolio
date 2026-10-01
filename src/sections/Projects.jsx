import ProjectCard from "../components/ProjectCard.jsx";
import Reveal from "../components/Reveal.jsx";
import { projects } from "../data/projects.js";

export default function Projects() {
  return (
    <section id="work" className="border-t border-slate-800/80 bg-slate-900/30">
      <div className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
        <Reveal>
          <p className="font-mono text-xs text-amber-400 mb-3 tracking-widest uppercase">
            Selected work
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50 mb-10">
            My projects
          </h2>
          <div className="grid sm:grid-cols-2 gap-6">
            {projects.map((p, index) => (
              <Reveal key={p.name} delay={index * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
