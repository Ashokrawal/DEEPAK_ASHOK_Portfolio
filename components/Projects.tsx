import CardTilt from "./CardTilt";
import Reveal from "./Reveal";
import { Icons } from "./Icons";

const PROJECTS = [
  {
    id: "novabank",
    iconColor: "#1a6b8a",
    bg: "linear-gradient(135deg,#e8f4f8,#c8e6ef)",
    category: "AI Banking Agent",
    year: "2025",
    title: "NovaBanк — LangGraph AI Agent",
    desc: "Full-stack banking assistant with a LangGraph state machine, ChromaDB RAG over 24 embedded docs, JWT auth, 4-step KYC onboarding and spending analytics. ~900-token budget per request.",
    tags: [
      { label: "LangGraph", teal: true },
      { label: "Gemini 2.0", teal: true },
      { label: "RAG", teal: true },
      { label: "Next.js 14", teal: false },
      { label: "TypeScript", teal: false },
    ],
    href: "https://github.com/Ashokrawal/bank-agent",
    featured: true,
    svgPath: <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 10v11M12 10v11M16 10v11" />,
  },
  {
    id: "autobot",
    iconColor: "#5b4fcf",
    bg: "linear-gradient(135deg,#ede9ff,#d4ccff)",
    category: "RAG Agent",
    year: "2025",
    title: "AUTObot — Policy AI",
    desc: "Employee assistant that ingests company PDFs and answers questions grounded only in your documents. Zero hallucinations, source citations every time.",
    tags: [
      { label: "LangChain.js", teal: true },
      { label: "ChromaDB", teal: false },
    ],
    href: "https://github.com/Ashokrawal/autobot",
    featured: false,
    svgPath: <><path d="M12 8V4H8"/><rect x="3" y="8" width="18" height="12" rx="2"/><circle cx="7" cy="13" r="1" fill="currentColor"/><circle cx="17" cy="13" r="1" fill="currentColor"/><path d="M7 17h10"/></>,
  },
  {
    id: "nutrition",
    iconColor: "#1a7a4a",
    bg: "linear-gradient(135deg,#e8f8ee,#c8efda)",
    category: "Gemini AI · Live",
    year: "2024",
    title: "Nutritional Insights",
    desc: "Scan food products for instant AI-powered nutritional analysis — macro breakdowns, health scoring and dietary recommendations. Full MERN stack.",
    tags: [
      { label: "Gemini AI", teal: true },
      { label: "React", teal: false },
      { label: "MongoDB", teal: false },
    ],
    href: "https://nutritional-insights-server.vercel.app",
    featured: false,
    svgPath: <><path d="M11 20A7 7 0 014 13 7 7 0 0118 6c1 5.5-1.5 10.5-7 14z"/><path d="M11 20c.5-3.5 1.5-6.5 4-8.5"/></>,
  },
  {
    id: "leetcode",
    iconColor: "#a16207",
    bg: "linear-gradient(135deg,#fff8e8,#ffecc8)",
    category: "LLM Hints · In Progress",
    year: "2025",
    title: "LeetCode Hints AI",
    desc: "Progressive interview-style hints that train problem-solving instincts — never gives away full solutions.",
    tags: [
      { label: "LLM", teal: true },
      { label: "TypeScript", teal: false },
    ],
    href: "https://github.com/Ashokrawal",
    featured: false,
    svgPath: <><path d="M9 18h6M10 22h4M12 2a7 7 0 017 7c0 2.4-1.2 4.5-3 5.7V17H8v-2.3A7 7 0 015 9a7 7 0 017-7z"/></>,
  },
  {
    id: "portfolio3d",
    iconColor: "#5b4fcf",
    bg: "linear-gradient(135deg,#f0eeff,#ddd8ff)",
    category: "3D Web · Live",
    year: "2024",
    title: "3D Portfolio",
    desc: "Immersive Three.js portfolio with interactive 3D models, particle systems and real-time lighting. Lighthouse 95+.",
    tags: [
      { label: "Three.js", teal: true },
      { label: "React 18", teal: false },
    ],
    href: "https://my-portfolio-bzef.vercel.app",
    featured: false,
    svgPath: <><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05M12 22.08V12"/></>,
  },
];

function Tag({ label, teal }: { label: string; teal: boolean }) {
  return (
    <span
      className={`text-[0.65rem] font-semibold px-3 py-1.5 rounded-full border uppercase tracking-wide ${
        teal
          ? "text-[#2db8ae] border-[#2db8ae]/40 bg-[#f0faf9]"
          : "text-gray-400 border-gray-200 bg-white"
      }`}
    >
      {label}
    </span>
  );
}

function ProjectIcon({ path, size, color }: { path: React.ReactNode; size: number; color: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      width={size}
      height={size}
      style={{ color }}
    >
      {path}
    </svg>
  );
}

export default function Projects() {
  const featured = PROJECTS.find((p) => p.featured)!;
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <section id="projects" className="mb-14">
      {/* Header */}
      <Reveal>
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[0.65rem] font-bold text-gray-300 tracking-widest uppercase mb-2.5">
              AI Projects
            </p>
            <h2
              className="font-tight font-black text-[#1a1a1a] tracking-tight leading-tight"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              Selected work
            </h2>
          </div>
          <a
            href="https://github.com/Ashokrawal"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white text-[0.72rem] font-semibold px-5 py-3 rounded-full hover:bg-gray-800 transition-all"
          >
            All repos
            <span>{Icons.arrowUpRight}</span>
          </a>
        </div>
      </Reveal>

      <div className="flex flex-col gap-4">
        {/* Featured */}
        <Reveal delay={0.05}>
          <CardTilt intensity={2}>
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="block bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-lg transition-all"
            >
              <div
                className="w-full flex items-center justify-center"
                style={{ height: "210px", background: featured.bg }}
              >
                <div
                  className="w-20 h-20 rounded-2xl bg-white/60 flex items-center justify-center"
                >
                  <ProjectIcon path={featured.svgPath} size={48} color={featured.iconColor} />
                </div>
              </div>
              <div className="p-7 md:p-8">
                <div className="flex justify-between items-center mb-3">
                  <p className="text-[0.65rem] font-bold text-gray-300 tracking-widest uppercase">
                    {featured.category}
                  </p>
                  <p className="text-[0.65rem] text-gray-300 tabular-nums">{featured.year}</p>
                </div>
                <h3
                  className="font-tight font-black text-[#1a1a1a] tracking-tight mb-3"
                  style={{ fontSize: "clamp(1.1rem, 2vw, 1.45rem)" }}
                >
                  {featured.title}
                </h3>
                <p className="text-gray-400 text-[0.84rem] leading-relaxed mb-5">{featured.desc}</p>
                <div className="flex flex-wrap gap-2">
                  {featured.tags.map((t) => <Tag key={t.label} {...t} />)}
                </div>
              </div>
            </a>
          </CardTilt>
        </Reveal>

        {/* 2-col grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {rest.map((p, i) => (
            <Reveal key={p.id} delay={0.04 + i * 0.06}>
              <CardTilt>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 hover:shadow-md transition-all h-full"
                >
                  <div
                    className="w-full flex items-center justify-center"
                    style={{ height: "148px", background: p.bg }}
                  >
                    <div className="w-14 h-14 rounded-xl bg-white/60 flex items-center justify-center">
                      <ProjectIcon path={p.svgPath} size={34} color={p.iconColor} />
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex justify-between items-center mb-2">
                      <p className="text-[0.63rem] font-bold text-gray-300 tracking-widest uppercase">
                        {p.category}
                      </p>
                      <p className="text-[0.63rem] text-gray-300 tabular-nums">{p.year}</p>
                    </div>
                    <h3
                      className="font-tight font-bold text-[#1a1a1a] tracking-tight mb-2"
                      style={{ fontSize: "clamp(0.9rem, 1.8vw, 1.05rem)" }}
                    >
                      {p.title}
                    </h3>
                    <p className="text-gray-400 text-[0.8rem] leading-relaxed mb-4">{p.desc}</p>
                    <div className="flex flex-wrap gap-2">
                      {p.tags.map((t) => <Tag key={t.label} {...t} />)}
                    </div>
                  </div>
                </a>
              </CardTilt>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
