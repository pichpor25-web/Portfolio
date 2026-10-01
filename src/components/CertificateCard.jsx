import { useState } from "react";
import { ArrowUpRight, Award, X } from "lucide-react";

export default function CertificateCard({ certificate }) {
  const {
    name,
    issuer,
    date,
    detail,
    tech,
    icon: Icon,
    image,
    link,
  } = certificate;
  const [open, setOpen] = useState(false);
  const href = link || undefined;

  const Wrapper = href ? "a" : "div";
  const wrapperProps = href
    ? { href, target: "_blank", rel: "noreferrer" }
    : {};

  return (
    <>
      <div className="group relative rounded-xl border border-slate-800 bg-gradient-to-b from-slate-900/80 to-slate-900/40 overflow-hidden hover:border-slate-700 transition-all duration-300 hover:-translate-y-0.5">
        <span className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent opacity-0 group-hover:opacity-60 transition-opacity duration-300 z-10" />

        {/* thumbnail — click to view full size */}
        <button
          type="button"
          onClick={() => image && setOpen(true)}
          className="relative h-72 w-full border-b border-slate-800 overflow-hidden block"
        >
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-amber-500/10 to-slate-900 flex items-center justify-center">
              <Award size={36} className="text-amber-500/40" />
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-slate-900/90 to-transparent" />
          {image && (
            <span className="absolute inset-0 flex items-center justify-center bg-slate-950/0 group-hover:bg-slate-950/40 transition-colors duration-300">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs font-mono text-slate-100 bg-slate-900/80 px-3 py-1.5 rounded-md">
                View certificate
              </span>
            </span>
          )}
        </button>

        {/* content */}
        <div className="p-6">
          <div className="flex items-start justify-between">
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500">
              <Award size={18} />
            </div>
            {href && (
              <Wrapper
                {...wrapperProps}
                className="text-slate-600 hover:text-amber-500 transition-colors"
              >
                <ArrowUpRight size={18} />
              </Wrapper>
            )}
          </div>

          <h3 className="font-display text-lg font-semibold text-slate-50 mt-4">
            {name}
          </h3>
          <p className="text-sm text-amber-300 mt-1">{issuer}</p>
          <p className="text-sm text-slate-500 mt-1">{date}</p>
          <p className="text-sm text-slate-400 mt-3 leading-relaxed">
            {detail}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-5">
            {tech.map((t) => (
              <span
                key={t}
                className="font-mono text-xs text-slate-300 border border-slate-700/70 bg-slate-800/40 rounded-md px-2 py-0.5"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* lightbox */}
      {open && image && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-6"
        >
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-slate-300 hover:text-white transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <img
            src={image}
            alt={name}
            onClick={(e) => e.stopPropagation()}
            className="max-w-full max-h-[85vh] rounded-lg border border-slate-800 shadow-2xl"
          />
        </div>
      )}
    </>
  );
}
