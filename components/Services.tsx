import CardTilt from "./CardTilt";
import Reveal from "./Reveal";
import { Icons } from "./Icons";

const SERVICES = [
  {
    icon: Icons.cpu,
    title: "AI Engineering",
    num: "01",
    desc: "LangGraph agents, RAG pipelines and LLM-powered features — from prototype to production.",
    bg: "#f0f4ff",
    stroke: "#c7d2fe",
  },
  {
    icon: Icons.layers,
    title: "Full-Stack Dev",
    num: "02",
    desc: "Next.js apps with clean architecture, REST APIs, auth, databases and cloud deployment.",
    bg: "#f0f9ff",
    stroke: "#bae6fd",
  },
  {
    icon: Icons.cloud,
    title: "Cloud & DevOps",
    num: "03",
    desc: "AWS infrastructure, Docker, CI/CD pipelines and everything to ship reliably at scale.",
    bg: "#f0faf9",
    stroke: "#99f6e4",
  },
  {
    icon: Icons.monitor,
    title: "3D & Frontend",
    num: "04",
    desc: "Immersive Three.js experiences, React animations and pixel-perfect UI that stands out.",
    bg: "#fff7f0",
    stroke: "#fed7aa",
  },
];

export default function Services() {
  return (
    <section id="services" className="mb-14">
      <Reveal>
        <div className="flex flex-col md:flex-row md:items-start gap-10 md:gap-14">
          {/* Heading */}
          <div className="md:w-56 flex-shrink-0">
            <p className="text-[0.65rem] font-bold text-gray-300 tracking-widest uppercase mb-2.5">
              What I do
            </p>
            <h2
              className="font-tight font-black text-[#1a1a1a] leading-[1.05] tracking-tight"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              How Can I<br />Help You?
            </h2>
          </div>

          {/* Cards */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((s) => (
              <CardTilt key={s.title}>
                <div
                  className="rounded-2xl p-7 border hover:shadow-sm transition-shadow cursor-default h-full"
                  style={{ background: s.bg, borderColor: s.stroke }}
                >
                  <div
                    className="w-11 h-11 rounded-xl bg-white flex items-center justify-center mb-8"
                    style={{ color: "#1a1a1a", boxShadow: "0 1px 4px rgba(0,0,0,0.07)" }}
                  >
                    {s.icon}
                  </div>
                  <p className="text-[0.8rem] text-gray-400 leading-relaxed mb-6">{s.desc}</p>
                  <div className="flex items-center justify-between pt-4 border-t border-black/5">
                    <p className="text-[#1a1a1a] text-[0.84rem] font-bold">{s.title}</p>
                    <p className="text-gray-300 text-[0.72rem] font-medium tabular-nums">{s.num}</p>
                  </div>
                </div>
              </CardTilt>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
