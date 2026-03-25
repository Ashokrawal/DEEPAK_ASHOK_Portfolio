"use client";
import Image from "next/image";
import { useEffect, useRef } from "react";
import { Icons } from "./Icons";

const TECHS = [
  "LangGraph",
  "Gemini AI",
  "Next.js 14",
  "ChromaDB",
  "TypeScript",
  "AWS",
  "Docker",
  "Three.js",
];

const SOCIALS = [
  {
    icon: Icons.github,
    label: "GitHub",
    href: "https://github.com/Ashokrawal",
  },
  {
    icon: Icons.linkedin,
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/deepak-ashok-/",
  },
  {
    icon: Icons.globe,
    label: "3D Site",
    href: "https://my-portfolio-bzef.vercel.app",
  },
  { icon: Icons.mail, label: "Email", href: "mailto:ashokrawaldz@gmail.com" },
];

export default function Hero() {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf: number;
    const onScroll = () => {
      raf = requestAnimationFrame(() => {
        const s = window.scrollY;
        if (headingRef.current) {
          headingRef.current.style.transform = `translateY(${s * 0.16}px)`;
          headingRef.current.style.opacity = String(Math.max(0, 1 - s / 520));
        }
        if (subRef.current)
          subRef.current.style.transform = `translateY(${s * 0.09}px)`;
        if (ctaRef.current)
          ctaRef.current.style.transform = `translateY(${s * 0.06}px)`;
        if (rightRef.current)
          rightRef.current.style.transform = `translateY(${s * 0.05}px)`;
        if (photoRef.current)
          photoRef.current.style.transform = `translateY(${-s * 0.035}px)`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    let t = 0;
    const floatFrame = () => {
      t += 0.016;
      if (profileRef.current)
        profileRef.current.style.transform = `translateY(${Math.sin(t) * 4}px)`;
      requestAnimationFrame(floatFrame);
    };
    floatFrame();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-14">
      {/* LEFT */}
      <div className="flex flex-col justify-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2.5 bg-[#f0faf9] border border-[#b2e0db] rounded-full px-5 py-2.5 w-fit mb-10 animate-badge">
          <span className="w-2 h-2 rounded-full bg-[#2db8ae] animate-pulse-dot flex-shrink-0" />
          <span className="text-xs font-semibold text-[#1a6b65] tracking-wider uppercase">
            Available for work
          </span>
        </div>

        {/* Heading */}
        <h1
          ref={headingRef}
          className="font-tight font-black leading-[0.92] tracking-tighter text-[#1a1a1a] mb-7 will-change-transform"
          style={{ fontSize: "clamp(2.8rem, 6.8vw, 5.2rem)" }}
        >
          Building
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #1a1a1a 0%, #2db8ae 60%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            AI&#8209;Powered
          </span>
          <br />
          Products.
        </h1>

        {/* Sub */}
        <p
          ref={subRef}
          className="text-gray-500 leading-relaxed mb-10 will-change-transform"
          style={{
            fontSize: "clamp(0.875rem, 1.6vw, 0.975rem)",
            maxWidth: "380px",
          }}
        >
          I build{" "}
          <strong className="text-[#1a1a1a] font-semibold">
            AI-powered products
          </strong>{" "}
          that actually ship — from LangGraph agents and RAG pipelines to
          immersive 3D web experiences. Based in Dublin, Ireland.
        </p>

        {/* CTAs */}
        <div
          ref={ctaRef}
          className="flex flex-wrap gap-3 will-change-transform"
        >
          <a
            href="#projects"
            className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white font-semibold text-sm px-7 py-3.5 rounded-full hover:bg-gray-800 transition-all hover:-translate-y-px active:scale-95"
          >
            See My Work
            <span>{Icons.arrowDown}</span>
          </a>
          <a
            href="mailto:ashokrawaldz@gmail.com"
            className="inline-flex items-center gap-2 border border-gray-200 text-[#1a1a1a] font-medium text-sm px-7 py-3.5 rounded-full hover:border-gray-400 transition-all hover:-translate-y-px active:scale-95"
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* RIGHT BENTO */}
      <div
        ref={rightRef}
        className="grid grid-cols-2 gap-4 will-change-transform"
      >
        {/* Profile card */}
        <div
          ref={profileRef}
          className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm will-change-transform"
        >
          <p className="font-bold text-[#1a1a1a] text-[0.95rem] mb-1.5">
            Deepak Ashok
          </p>
          <div className="flex items-center gap-1.5 text-gray-400 text-xs mb-6">
            <span className="text-gray-300">{Icons.location}</span>
            Dublin, Ireland
          </div>
          <div className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white rounded-lg px-3.5 py-2.5 text-[0.7rem] font-semibold tracking-wide mb-4">
            <span>{Icons.tool}</span>
            AI Engineer
          </div>
          <p className="text-[#2db8ae] text-[0.78rem] font-semibold">
            Open to Full-Time
          </p>
        </div>

        {/* Photo */}
        <div
          ref={photoRef}
          className="rounded-2xl overflow-hidden will-change-transform"
          style={{
            minHeight: "190px",
            background: "linear-gradient(135deg,#d4e8e6,#b8d4d2)",
          }}
        >
          <Image
            src="/deepak-photo.png"
            alt="Deepak Ashok"
            width={400}
            height={400}
            className="w-full h-full object-cover object-top"
            priority
          />
        </div>

        {/* Tech stack card */}
        <div className="col-span-2 bg-[#7b8fce] rounded-2xl p-5">
          <p className="text-white/70 text-[0.68rem] font-semibold uppercase tracking-widest mb-3.5">
            Tech I work with
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            {TECHS.map((t) => (
              <span
                key={t}
                className="text-white/60 text-[0.7rem] font-bold uppercase tracking-wider"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Social buttons */}
        {SOCIALS.map((s) => (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="bg-gray-50 border border-gray-100 rounded-xl flex items-center justify-center gap-2 py-3.5 text-gray-500 text-[0.72rem] font-semibold uppercase tracking-wider hover:bg-gray-100 hover:text-[#1a1a1a] transition-all"
          >
            <span className="text-gray-400">{s.icon}</span>
            {s.label}
          </a>
        ))}
      </div>
    </div>
  );
}
