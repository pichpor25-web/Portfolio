import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import ContactForm from "../components/ContactForm.jsx";
import Reveal from "../components/Reveal.jsx";
import { contact } from "../data/projects.js";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative border-t border-slate-800/80 bg-slate-900/30"
    >
      {/* faint scanline / grid texture, purely atmospheric */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #94a3b8 1px, transparent 1px), linear-gradient(to bottom, #94a3b8 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <Reveal className="relative max-w-6xl mx-auto px-6 py-20 sm:py-24">
        <div className="flex items-center gap-3 mb-3">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
          </span>
          <p className="font-mono text-xs text-amber-400 tracking-widest uppercase">
            Contact — status: open to work
          </p>
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-slate-50 max-w-2xl">
          Have a project, an internship, or just want to talk stacks?
        </h2>

        {/* terminal window */}
        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-[0_0_0_1px_rgba(15,23,42,0.4)]">
          <div className="flex items-center gap-1.5 px-4 py-2.5 border-b border-slate-800/80 bg-slate-900/60">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            <span className="ml-2 font-mono text-[11px] text-slate-600">
              contact.sh
            </span>
          </div>
          <div className="font-mono text-sm px-5 py-4 text-slate-400 overflow-x-auto">
            <span className="text-amber-400">$</span> contact --email{" "}
            <span className="text-slate-200">{contact.email}</span> --phone{" "}
            <span className="text-slate-200">"{contact.phone}"</span>
            <span className="cursor-blink text-slate-400"> ▍</span>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-2 gap-12 md:gap-0">
          <div className="md:pr-12 md:border-r md:border-slate-800/80">
            <p className="font-mono text-[11px] text-slate-600 uppercase tracking-widest mb-4">
              Reach out directly
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href={`mailto:${contact.email}`}
                className="group flex items-center gap-2 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2.5 rounded-md transition-colors"
              >
                <Mail size={16} /> Email
                <ArrowUpRight
                  size={14}
                  className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all"
                />
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium border border-slate-700 hover:border-slate-500 hover:bg-slate-800/40 text-slate-200 px-5 py-2.5 rounded-md transition-colors"
              >
                <Phone size={16} /> Call
              </a>
            </div>

            <div className="mt-10 space-y-3">
              <p className="flex items-center gap-2 text-xs text-slate-500 font-mono">
                <MapPin size={14} className="text-slate-600 shrink-0" />
                {contact.location}
              </p>
            </div>
          </div>

          <div className="md:pl-12">
            <p className="font-mono text-[11px] text-slate-600 uppercase tracking-widest mb-4">
              Or send a message
            </p>
            <ContactForm />
          </div>
        </div>
      </Reveal>
    </section>
  );
}
