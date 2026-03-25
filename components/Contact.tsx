"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import { Icons } from "./Icons";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.location.href = "mailto:ashokrawaldz@gmail.com";
    setSent(true);
  };

  return (
    <Reveal className="mb-6">
      <div
        className="rounded-2xl p-10 md:p-14 text-center"
        style={{ background: "linear-gradient(135deg,#e8e8f8 0%,#d4d4f0 40%,#ccd0ee 100%)" }}
      >
        <h2
          className="font-tight font-black text-[#1a1a1a] tracking-tight mb-3"
          style={{ fontSize: "clamp(1.5rem, 3vw, 2.4rem)" }}
        >
          Let&apos;s work together
        </h2>
        <p className="text-gray-500 text-[0.86rem] mb-10">
          Available for new roles and interesting projects — reach out any time.
        </p>
        <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-3.5">
            <input
              required
              type="text"
              placeholder="Your Name"
              className="w-full px-6 py-4 rounded-full text-[0.86rem] bg-white/70 border border-white/90 placeholder-gray-300 text-[#1a1a1a] outline-none focus:bg-white/90 transition-all"
            />
            <input
              required
              type="email"
              placeholder="Email address"
              className="w-full px-6 py-4 rounded-full text-[0.86rem] bg-white/70 border border-white/90 placeholder-gray-300 text-[#1a1a1a] outline-none focus:bg-white/90 transition-all"
            />
          </div>
          <textarea
            required
            rows={4}
            placeholder="Tell me about your project..."
            className="w-full px-6 py-4 rounded-2xl text-[0.86rem] bg-white/70 border border-white/90 placeholder-gray-300 text-[#1a1a1a] outline-none focus:bg-white/90 transition-all resize-none mb-3.5"
          />
          <button
            type="submit"
            className="w-full py-4 rounded-full bg-[#6b6b99] text-white font-semibold text-[0.86rem] hover:bg-[#5a5a88] transition-all hover:-translate-y-px active:scale-95"
          >
            {sent ? "Opening mail client..." : "Send Message"}
          </button>
        </form>
      </div>
    </Reveal>
  );
}

const SOCIAL_PILLS = [
  { label: "GitHub",    href: "https://github.com/Ashokrawal" },
  { label: "LinkedIn",  href: "https://www.linkedin.com/in/deepak-ashok-/" },
  { label: "Portfolio", href: "https://my-portfolio-bzef.vercel.app" },
  { label: "Email",     href: "mailto:ashokrawaldz@gmail.com" },
];

export function ConnectSection() {
  return (
    <Reveal>
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {/* Left */}
        <div className="md:col-span-2 bg-white border border-gray-100 rounded-2xl p-8 flex flex-col justify-between min-h-[210px]">
          <h2
            className="font-tight font-black text-[#1a1a1a] tracking-tight leading-[1.1] mb-10"
            style={{ fontSize: "clamp(1.6rem, 2.8vw, 2.4rem)" }}
          >
            Let&apos;s connect<br />and chat
          </h2>
          <a
            href="mailto:ashokrawaldz@gmail.com"
            className="flex items-center gap-3 group no-underline"
          >
            <span className="text-[0.72rem] font-semibold text-[#1a1a1a] uppercase tracking-widest">
              ashokrawaldz@gmail.com
            </span>
            <div className="w-9 h-9 rounded-full bg-[#1a1a1a] text-white flex items-center justify-center flex-shrink-0 group-hover:bg-gray-700 transition-colors">
              {Icons.arrowUpRight}
            </div>
          </a>
        </div>

        {/* Right teal */}
        <div className="md:col-span-3 bg-[#2db8ae] rounded-2xl p-8 flex flex-col items-center justify-center gap-5">
          <p className="text-white/60 text-[0.65rem] font-bold uppercase tracking-widest">
            Connect with me
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            {SOCIAL_PILLS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                className="px-6 py-3 border-2 border-white/30 rounded-full text-white text-[0.72rem] font-semibold uppercase tracking-widest hover:bg-white/15 hover:border-white/60 transition-all"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
