import React from "react";
import { ArrowDownRight, FileText } from "lucide-react";
import photo from "../assets/jatin-photo.jpg";

const stats = [
  { n: "9.47", l: "CGPA" },
  { n: "430+", l: "commits shipped" },
  { n: "100+", l: "DB tables" },
  { n: "10", l: "domains" },
];

// The lit background keeps going this many px below the hero, fading to nothing,
// so the bright band at the bottom melts into the next section instead of ending on a hard edge.
const BLEED = 160;
const FADE_MASK = `linear-gradient(to bottom, #000 calc(100% - ${BLEED}px), rgba(0,0,0,0.55) calc(100% - ${BLEED * 0.62}px), rgba(0,0,0,0.2) calc(100% - ${BLEED * 0.3}px), transparent 100%)`;

const Home = () => (
  <div className="relative min-h-screen flex flex-col overflow-x-clip" style={{ background: "var(--bg)" }}>
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 overflow-hidden"
      style={{ bottom: -BLEED, WebkitMaskImage: FADE_MASK, maskImage: FADE_MASK }}
    >
      <img
        src={photo}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "var(--hero-img-filter)", opacity: "var(--hero-img-opacity)", transform: "scale(1.15)" }}
      />
    </div>
    <div className="glow" style={{ width: 520, height: 520, left: -180, bottom: 20 }} />
    <div className="glow" style={{ width: 460, height: 460, right: -160, top: "30%" }} />
    <span className="sq hidden sm:block" style={{ width: 14, height: 14, left: "21%", top: "24%" }} />
    <span className="sq hidden sm:block" style={{ width: 14, height: 14, right: "24%", top: "44%" }} />
    <span className="sq hidden sm:block" style={{ width: 22, height: 22, left: "8%", bottom: "20%" }} />

    <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pb-16">
      <p className="eyebrow reveal in">Hello, I'm</p>
      <h1
        className="reveal in d1"
        style={{ fontSize: "clamp(56px, 13vw, 168px)", lineHeight: 0.92, letterSpacing: "-0.03em", textTransform: "uppercase" }}
      >
        <span style={{ fontWeight: 800 }}>Jatin</span>
        <br />
        <span style={{ fontWeight: 400 }}>Kavani</span>
      </h1>
      <p className="reveal in d2 mt-8 text-lg max-w-[560px]" style={{ color: "var(--text-soft)", lineHeight: 1.7 }}>
        Web and AI developer building multi-tenant backends, voice agents and automations that run in production.
      </p>
      <div className="reveal in d3 mt-9 flex flex-wrap gap-4 justify-center">
        <a href="#projects" className="btn btn-solid">
          View projects <ArrowDownRight size={18} />
        </a>
        <a href="/Jatin_Kavani_Resume.pdf" target="_blank" rel="noopener noreferrer" className="btn">
          <FileText size={18} /> Resume
        </a>
      </div>

      <dl className="reveal in d3 mt-14 grid grid-cols-2 sm:grid-cols-4 gap-x-12 gap-y-6 m-0">
        {stats.map((s) => (
          <div key={s.l}>
            <dt style={{ fontFamily: "var(--display)", fontSize: 34, fontWeight: 700 }}>{s.n}</dt>
            <dd className="m-0 text-xs tracking-[0.14em] uppercase" style={{ color: "var(--muted)" }}>{s.l}</dd>
          </div>
        ))}
      </dl>
    </div>

    <div
      className="relative z-10 px-6 py-4 flex flex-col sm:flex-row justify-between gap-2 text-[11px] tracking-[0.14em] uppercase font-semibold"
      style={{ borderTop: "1px solid var(--line)", color: "var(--text-soft)" }}
    >
      <span>AI Automation Engineer | Full-Stack &amp; AI Developer</span>
      <span>FastAPI | React | n8n | RAG | AWS</span>
    </div>
  </div>
);

export default Home;
