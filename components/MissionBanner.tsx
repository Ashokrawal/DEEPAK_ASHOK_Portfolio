"use client";
import { useEffect, useRef } from "react";
import Reveal from "./Reveal";

const LOGOS = ["LangGraph", "Gemini 2.0", "ChromaDB", "Next.js 14", "TypeScript", "AWS", "Docker"];

export default function MissionBanner() {
  const bannerRef = useRef<HTMLDivElement>(null);
  const h2Ref    = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h2 = h2Ref.current;
    if (!h2) return;
    h2.style.opacity = "0";
    h2.style.transform = "translateX(-36px)";
    h2.style.transition = "transform 0.9s cubic-bezier(0.16,1,0.3,1), opacity 0.85s ease";
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        h2.style.opacity = "1";
        h2.style.transform = "translateX(0)";
        obs.disconnect();
      }
    }, { threshold: 0.2 });
    if (bannerRef.current) obs.observe(bannerRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = bannerRef.current;
    if (!el) return;
    const onScroll = () => {
      requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const prog = 1 - Math.max(0, Math.min(1, rect.top / window.innerHeight));
        el.style.transform = `scale(${0.975 + prog * 0.025})`;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Reveal className="mb-14">
      <div
        ref={bannerRef}
        className="bg-[#2db8ae] rounded-2xl p-10 md:p-12 will-change-transform"
        style={{ transformOrigin: "center center", transition: "transform 0.1s linear" }}
      >
        <h2
          ref={h2Ref}
          className="font-tight font-black text-white leading-snug tracking-tight mb-9 will-change-transform"
          style={{ fontSize: "clamp(1.2rem, 2.6vw, 1.75rem)", maxWidth: "680px" }}
        >
          My mission is to help companies build intelligent, AI-powered products
          that users genuinely love — and businesses actually ship.
        </h2>
        <div className="flex flex-wrap gap-x-7 gap-y-3">
          {LOGOS.map((l) => (
            <span key={l} className="text-white/50 text-[0.68rem] font-bold uppercase tracking-widest">
              {l}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}
