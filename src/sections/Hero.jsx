import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { contact } from "../data/projects.js";
import { useState, useEffect } from "react";
import profile from "../assets/profile.jpg";

const words = [
  "Full-Stack Developer",
  "Web Application Developer",
  "Problem Solver",
];

export default function Hero() {
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [typingSpeed, setTypingSpeed] = useState(100);

  void motion;

  useEffect(() => {
    const handleTyping = () => {
      const currentWord = words[loopNum % words.length];

      if (isDeleting) {
        setText(currentWord.substring(0, text.length - 1));
        setTypingSpeed(50);
      } else {
        setText(currentWord.substring(0, text.length + 1));
        setTypingSpeed(120);
      }

      if (!isDeleting && text === currentWord) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        setIsDeleting(false);
        setLoopNum(loopNum + 1);
        setTypingSpeed(500);
      }
    };

    const timer = setTimeout(handleTyping, typingSpeed);
    return () => clearTimeout(timer);
  }, [text, isDeleting, loopNum, typingSpeed]);

  return (
    <section
      id="top"
      className="hero-background relative min-h-[calc(100svh-4.5rem)] flex items-center overflow-hidden border-b border-slate-800/70"
    >
      <div className="relative max-w-6xl mx-auto px-6 py-20 sm:py-24 grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 mb-7 rounded-full border border-amber-400/20 bg-amber-400/[0.07] px-3.5 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
            <span className="font-mono text-[11px] text-slate-300">
              Based in {contact.location} · Open to opportunities
            </span>
          </motion.div>

          <p className="font-mono text-sm text-amber-400 mb-3">
            Hello, I&apos;m
          </p>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-semibold tracking-tight text-slate-50 leading-[1.05]">
            Pech Por<span className="text-amber-400">.</span>
          </h1>
          <p className="mt-5 min-h-8 font-display text-xl sm:text-2xl font-medium text-slate-300">
            <span className="text-amber-300">{text}</span>
            <motion.span
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="ml-1 inline-block h-5 w-px bg-amber-400 align-middle"
            />
          </p>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-5 text-slate-400 leading-7 max-w-xl text-base sm:text-lg"
          >
            Computer Science student at the Royal University of Phnom Penh and
            full-stack developer. Passionate about building modern web
            applications with React, Vue, and Laravel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <motion.a
              href="#work"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(251, 191, 36, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 text-sm font-semibold bg-amber-400 hover:bg-amber-300 text-slate-950 px-5 py-3 rounded-md transition-all"
            >
              View projects <ArrowRight size={16} />
            </motion.a>
            <a
              href="/cv/Pech-Por-CV-resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-amber-300 px-4 py-3 transition-colors"
            >
              View résumé <ArrowRight size={15} />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="mt-10 flex items-center gap-4 border-t border-slate-800 pt-6"
          >
            <p className="font-display text-2xl font-semibold text-slate-100">
              1+ year
            </p>
            <span className="h-8 w-px bg-slate-800" />
            <p className="max-w-48 text-xs leading-relaxed text-slate-500">
              Building and learning across the full web stack
            </p>
          </motion.div>
        </motion.div>

        {/* Right - Bigger Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative group flex justify-center lg:justify-end"
        >
          <div className="absolute right-0 top-1/2 hidden h-108 w-108 -translate-y-1/2 rounded-full border border-amber-300/10 lg:block" />
          <div className="relative aspect-[4/4.5] w-64 sm:w-80 lg:w-[min(100%,23rem)] overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900 shadow-[0_28px_90px_rgba(0,0,0,0.45)] transition duration-500 group-hover:border-amber-300/40">
            <img
              src={profile}
              alt="Pech Por - Frontend Developer"
              className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/400x400/1e293b/64ffda?text=Pech+Por";
              }}
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2 }}
              className="absolute bottom-4 left-4 right-4 bg-slate-950/90 backdrop-blur-sm border border-slate-700/80 rounded-lg p-3"
            >
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-xs text-slate-300 font-mono">
                  Available for work
                </span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-2"
      >
        <span className="text-xs text-slate-500 font-mono">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-4 h-8 border-2 border-slate-700 rounded-full flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1 h-3 bg-amber-400 rounded-full mt-1"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
