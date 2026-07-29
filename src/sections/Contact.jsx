import { Mail, Phone, MapPin } from "lucide-react";
import ContactForm from "../components/ContactForm.jsx";
import { contact } from "../data/projects.js";

export default function Contact() {
  return (
    <section id="contact" className="border-t border-slate-800/80 bg-slate-900/30">
      <div className="max-w-5xl mx-auto px-6 py-20">
        <p className="font-mono text-xs text-teal-400 mb-3 tracking-widest uppercase">
          Contact
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-slate-50 max-w-xl">
          Have a project, an internship, or just want to talk stacks?
        </h2>

        <div className="mt-8 rounded-xl border border-slate-800 bg-slate-950 font-mono text-sm px-5 py-4 text-slate-400 overflow-x-auto">
          <span className="text-teal-400">$</span> contact --email{" "}
          {contact.email} --phone "{contact.phone}"
          <span className="cursor-blink text-slate-400"> ▍</span>
        </div>

        <div className="mt-8 grid md:grid-cols-2 gap-12">
          <div>
            <div className="flex flex-wrap gap-4">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2.5 rounded-md transition-colors"
              >
                <Mail size={16} /> Email
              </a>
              <a
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center gap-2 text-sm font-medium border border-slate-700 hover:border-slate-500 text-slate-200 px-5 py-2.5 rounded-md transition-colors"
              >
                <Phone size={16} /> Call
              </a>
             
            </div>
            <p className="mt-10 flex items-center gap-2 text-xs text-slate-600">
              <MapPin size={14} /> {contact.location}
            </p>
          </div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}
