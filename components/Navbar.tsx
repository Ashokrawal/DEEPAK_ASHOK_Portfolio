"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#projects", label: "Work" },
    { href: "#services", label: "Services" },
    { href: "#about",    label: "About" },
  ];

  return (
    <nav className="sticky top-3 z-50 mx-4 mb-4">
      <div
        className="bg-white rounded-2xl px-6 py-4 flex items-center justify-between"
        style={{
          boxShadow: scrolled
            ? "0 8px 32px rgba(0,0,0,0.10)"
            : "0 2px 12px rgba(0,0,0,0.06)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          <div className="w-8 h-8 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white text-xs font-black font-tight">
            D
          </div>
          <span className="text-[#1a1a1a] text-sm font-bold tracking-widest uppercase">
            Deepak Ashok
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-500 px-4 py-2 rounded-full hover:bg-gray-100 hover:text-[#1a1a1a] transition-all"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:ashokrawaldz@gmail.com"
            className="ml-2 bg-[#1a1a1a] text-white text-sm font-semibold px-6 py-2.5 rounded-full hover:bg-gray-800 transition-all"
          >
            Hire Me
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-5 h-0.5 bg-[#1a1a1a] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden mt-2 bg-white rounded-2xl p-5 shadow-lg flex flex-col gap-2">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-gray-600 px-4 py-2.5 rounded-xl hover:bg-gray-100 transition-all"
            >
              {l.label}
            </a>
          ))}
          <a
            href="mailto:ashokrawaldz@gmail.com"
            className="bg-[#1a1a1a] text-white text-sm font-semibold px-4 py-3 rounded-full text-center hover:bg-gray-800 transition-all mt-1"
          >
            Hire Me
          </a>
        </div>
      )}
    </nav>
  );
}
