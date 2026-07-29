import CertificateCard from "../components/CertificateCard.jsx";
import { certificates } from "../data/certificates.js";

export default function Certificates() {
  return (
    <section id="certificates" className="border-t border-slate-800/80 bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-teal-400 mb-3 tracking-widest uppercase">
          My Certificates
        </p>
        <h2 className="font-display text-2xl font-semibold text-slate-50 mb-10">
          Here are some of my certificates.
        </h2>
        <div className="grid sm:grid-cols-2 gap-6">
          {certificates.map((c) => (
            <CertificateCard key={c.name} certificate={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
