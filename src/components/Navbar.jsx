import { useState } from "react";
import { Menu, X, Send, Sun, Moon } from "lucide-react";

const links = [
  { href: "#work", label: "Work" },
  { href: "#certificates", label: "Certificates" },
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

const TELEGRAM = "https://t.me/pechpor";

function ThemeToggle({ theme, onToggleTheme }) {
  const Icon = theme === "dark" ? Sun : Moon;
  const label =
    theme === "dark" ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={onToggleTheme}
      aria-label={label}
      title={label}
      className="grid size-9 place-items-center rounded-md border border-slate-700/70 text-slate-300 transition-colors hover:border-amber-400/60 hover:text-amber-400"
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}

function NavLink({ href, children, onClick }) {
  return (
    <a
      href={href}
      onClick={onClick}
      className="relative text-sm font-medium text-slate-400 hover:text-amber-300 transition-colors group"
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-500 transition-all duration-300 group-hover:w-full" />
    </a>
  );
}

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-slate-950/85 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-18">
        <a
          href="#top"
          className="font-mono text-sm text-slate-100 tracking-tight hover:text-amber-400 transition-colors"
        >
          <span className="text-amber-400">&lt;</span>Pech Por
          <span className="text-amber-400">/&gt;</span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink key={l.href} href={l.href}>
              {l.label}
            </NavLink>
          ))}
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-sm font-semibold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors px-4 py-2 rounded-md shadow-sm shadow-amber-500/20"
          >
            <Send size={14} />
            Get in touch
          </a>
        </nav>

        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle theme={theme} onToggleTheme={onToggleTheme} />
          <button
            className="grid size-9 place-items-center text-slate-300 hover:text-slate-100 transition-colors"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-slate-800 px-6 py-5 flex flex-col gap-5 bg-slate-950">
          {links.map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}
          <a
            href={TELEGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-1.5 text-sm font-medium text-slate-950 bg-amber-500 px-4 py-2.5 rounded-lg"
          >
            <Send size={14} />
            Get in touch
          </a>
        </div>
      )}
    </header>
  );
}
