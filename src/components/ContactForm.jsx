import { useState } from "react";
import { contact } from "../data/projects.js";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name} (${form.email})`
    );
    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
  };

  const inputClasses =
    "w-full bg-slate-950 border border-slate-800 rounded-md px-4 py-2.5 text-sm text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500 transition-colors";

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
      <div>
        <label htmlFor="name" className="text-xs font-mono text-slate-500">
          name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          placeholder="Your name"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="email" className="text-xs font-mono text-slate-500">
          email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          value={form.email}
          onChange={handleChange}
          placeholder="you@example.com"
          className={inputClasses}
        />
      </div>
      <div>
        <label htmlFor="message" className="text-xs font-mono text-slate-500">
          message
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          value={form.message}
          onChange={handleChange}
          placeholder="What are you building?"
          className={inputClasses}
        />
      </div>
      <button
        type="submit"
        className="text-sm font-medium bg-amber-500 hover:bg-amber-400 text-slate-950 px-5 py-2.5 rounded-md transition-colors"
      >
        Send message
      </button>
    </form>
  );
}
