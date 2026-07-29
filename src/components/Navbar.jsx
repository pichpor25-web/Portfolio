import { useState } from "react";
import { Menu, X, Send } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#certificates", label: "Certificates" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const TELEGRAM = "https://t.me/pechpor";

function NavLink({ href, children, onClick }) {
  return (
    <a href={href} onClick={onClick} className="relative text-sm text-slate-400 hover:text-slate-100 transition-colors group">
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-500 transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between h-16">
        <a href="#top" className="font-mono text-sm text-slate-100 tracking-tight hover:text-amber-400 transition-colors">
          <span className="text-amber-500">&lt;</span>Pech Por<span className="text-amber-500">/&gt;</span>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-sm font-medium text-slate-950 bg-amber-500 hover:bg-amber-400 transition-colors px-4 py-2 rounded-lg shadow-sm shadow-amber-500/20">
            <Send size={14} />
            Get in touch
          </a>
        </nav>

        <button className="md:hidden text-slate-300 hover:text-slate-100 transition-colors" onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-800 px-6 py-5 flex flex-col gap-5 bg-slate-950">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </NavLink>
          ))}
          <a href={TELEGRAM} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 text-sm font-medium text-slate-950 bg-amber-500 px-4 py-2.5 rounded-lg">
            <Send size={14} />
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}