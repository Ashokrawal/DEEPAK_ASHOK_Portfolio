import Reveal from "./Reveal";

const JOBS = [
  { co: "Independent",   dot: "#2db8ae", title: "Building AI Projects",    period: "2024 — Present · Dublin" },
  { co: "DBS Dublin",    dot: "#7b8fce", title: "MBA — Cloud Computing",    period: "2023 — 2024 · Ireland"   },
  { co: "Flowerhorn IT", dot: "#d1d5db", title: "Full-Stack Engineer",      period: "Sep 2021 — Feb 2024"     },
  { co: "Ananth Agri",   dot: "#d1d5db", title: "Software Engineer Intern", period: "Apr 2020 — Dec 2020"     },
];

export default function Experience() {
  return (
    <section id="about" className="mb-14">
      <Reveal>
        <p className="text-[0.65rem] font-bold text-gray-300 tracking-widest uppercase mb-7">
          Experience
        </p>
      </Reveal>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* CTA card */}
        <Reveal delay={0} className="sm:col-span-2">
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 flex flex-col justify-between h-full min-h-[180px]">
            <h3
              className="font-tight font-black text-[#1a1a1a] tracking-tight leading-[1.1] mb-8"
              style={{ fontSize: "clamp(1.35rem, 2.5vw, 1.8rem)" }}
            >
              Wanna see my<br />experience?
            </h3>
            <a
              href="mailto:ashokrawaldz@gmail.com"
              className="inline-flex items-center gap-2 bg-[#1a1a1a] text-white text-[0.78rem] font-semibold px-6 py-3 rounded-full w-fit hover:bg-gray-800 transition-all hover:-translate-y-px"
            >
              Book a call
            </a>
          </div>
        </Reveal>

        {/* Job cards */}
        {JOBS.map((j, i) => (
          <Reveal key={j.co} delay={0.07 + i * 0.06}>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-6 hover:bg-gray-100/80 transition-colors h-full">
              <div className="flex items-center gap-2.5 mb-5">
                <div
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: j.dot }}
                />
                <p className="text-[0.62rem] font-bold text-gray-300 uppercase tracking-widest">
                  {j.co}
                </p>
              </div>
              <p className="text-[#1a1a1a] text-[0.84rem] font-semibold mb-2 leading-snug">
                {j.title}
              </p>
              <p className="text-gray-300 text-[0.72rem]">{j.period}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
