export default function Footer() {
  return (
    <footer className="bg-white rounded-2xl px-7 py-5 mt-4 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="w-7 h-7 rounded-full bg-[#1a1a1a] flex items-center justify-center text-white text-[0.65rem] font-black">
          D
        </div>
        <span className="text-[0.75rem] font-bold tracking-widest uppercase text-[#1a1a1a]">
          Deepak Ashok
        </span>
      </div>
      <p className="text-[0.72rem] text-gray-300">
        2025 · Dublin, Ireland · Stamp 1G · Open to work
      </p>
      <div className="flex gap-5">
        {[
          { label: "GitHub",   href: "https://github.com/Ashokrawal" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/deepak-ashok-/" },
          { label: "Email",    href: "mailto:ashokrawaldz@gmail.com" },
        ].map((l) => (
          <a
            key={l.label}
            href={l.href}
            target={l.href.startsWith("http") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="text-[0.74rem] text-[#2db8ae] font-medium hover:text-[#1a9a90] transition-colors"
          >
            {l.label}
          </a>
        ))}
      </div>
    </footer>
  );
}
