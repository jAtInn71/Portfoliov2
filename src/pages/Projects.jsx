import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import Reveal from "../components/Reveal";

const GITHUB = "https://github.com/jAtInn71";

const projects = [
  {
    n: "01",
    title: "GraphX backend",
    tag: "Work · PrintDeed",
    desc: "Multi-tenant FastAPI backend for a print e-commerce suite: CRM, sales pipelines, orders, payments, audit logs, row-level locking, print-ready PDFs and an event-driven outbox.",
    tech: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Redis", "AWS S3"],
  },
  {
    n: "02",
    title: "AI voice support chatbot",
    tag: "Work · PrintDeed",
    desc: "Production voice agent on customized Chatwoot using ElevenLabs Conversational AI and WebRTC, with auto-posted transcripts, a Voice Agent panel and RAG over company docs.",
    tech: ["Ruby on Rails", "Vue.js", "pgvector", "Docker Compose", "ElevenLabs", "n8n"],
  },
  {
    n: "03",
    title: "AirControl AI",
    tag: "Personal",
    desc: "Webcam app that controls volume and mouse with hand gestures and types ASL finger-spelled letters, using per-user calibration and a nearest-neighbour classifier.",
    tech: ["Python", "OpenCV", "MediaPipe", "FastAPI", "WebSockets", "React", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    n: "04",
    title: "Restaurant management system",
    tag: "Personal",
    desc: "Role-based app with customer, manager and owner dashboards for menus, orders and real-time updates.",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle ORM", "Auth.js", "TailwindCSS", "Razorpay", "Docker"],
    code: `${GITHUB}/Restorant-menegment`,
  },
  {
    n: "05",
    title: "AI resume scanner",
    tag: "Personal",
    desc: "NLP tool that scores resumes against a job description to estimate ATS fit.",
    tech: ["Python", "NLP", "Pandas", "Streamlit"],
    code: GITHUB,
  },
  {
    n: "06",
    title: "IEEE SOU SB website",
    tag: "Community · IEEE",
    desc: "Website for the IEEE Silver Oak University Student Branch, built and maintained as part of my webmaster role.",
    tech: ["React", "TailwindCSS"],
    live: "https://ieee-sou-sb-17.vercel.app/",
  },
  {
    n: "07",
    title: "Portfolio website",
    tag: "Personal",
    desc: "Responsive portfolio with scroll animations and a working contact form backed by a Node mailer.",
    tech: ["React", "Vite", "TailwindCSS", "Node.js"],
    live: "https://portfoliov2-sigma-plum.vercel.app/",
  },
];

const Projects = () => (
  <div className="section section-alt">
    <div className="glow" style={{ width: 500, height: 500, right: -240, top: 120 }} />
    <span className="sq" style={{ width: 16, height: 16, left: "6%", top: 70 }} />
    <div className="section-inner">
      <Reveal>
        <p className="eyebrow">Projects</p>
        <h2 className="h-title">
          Selected <span className="thin">work</span>
        </h2>
        <p className="lead">Production systems from my work at PrintDeed, plus things I built on my own.</p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-5">
        {projects.map((p, i) => (
          <Reveal key={p.n} delay={i % 2 ? 1 : 0} className="card flex flex-col md:last:odd:col-span-2">
            <div className="flex items-start justify-between gap-4">
              <span style={{ fontFamily: "var(--display)", fontSize: 40, fontWeight: 700, color: "var(--blue)", lineHeight: 1 }}>
                {p.n}
              </span>
              <span className="text-[11px] tracking-[0.14em] uppercase font-semibold pt-2" style={{ color: "var(--muted)" }}>
                {p.tag}
              </span>
            </div>
            <h3 className="mt-5" style={{ fontSize: 22 }}>{p.title}</h3>
            <p className="mt-3 mb-5 flex-1" style={{ color: "var(--text-mid)", lineHeight: 1.7, fontSize: 15 }}>{p.desc}</p>
            <div className="flex flex-wrap gap-2 mb-5">
              {p.tech.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
            {(p.live || p.code) && (
              <div className="flex gap-5 text-sm font-semibold">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--blue)] transition-colors">
                    Live site <ArrowUpRight size={16} />
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[var(--blue)] transition-colors">
                    <Github size={16} /> GitHub
                  </a>
                )}
              </div>
            )}
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

export default Projects;
