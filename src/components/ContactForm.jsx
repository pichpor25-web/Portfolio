import { useState } from "react";
import { Send } from "lucide-react";
import { contact } from "../data/projects.js";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio message from ${form.name || "a visitor"}`
    );
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const fieldWrap = "group relative";
  const inputClasses =
    "peer w-full bg-slate-950 border border-slate-800 rounded-md px-4 pt-5 pb-2 text-sm text-slate-200 placeholder-transparent focus:outline-none focus:border-amber-500/70 focus:ring-1 focus:ring-amber-500/30 transition-colors";
  const labelClasses =
    "absolute left-4 top-2 text-[10px] font-mono uppercase tracking-widest text-slate-600 transition-colors peer-focus:text-amber-500/80";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div className={fieldWrap}>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="name"
          className={inputClasses}
        />
        <label htmlFor="name" className={labelClasses}>
          name
        </label>
      </div>

      <div className={fieldWrap}>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="email"
          className={inputClasses}
        />
        <label htmlFor="email" className={labelClasses}>
          email
        </label>
      </div>

      <div className={fieldWrap}>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="message"
          className={`${inputClasses} resize-none`}
        />
        <label htmlFor="message" className={labelClasses}>
          message
        </label>
      </div>

      <button
        type="submit"
        className="group inline-flex items-center gap-2 text-sm font-medium bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2.5 rounded-md transition-colors"
      >
        Send message
        <Send
          size={14}
          className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      </button>
    </form>
  );
}