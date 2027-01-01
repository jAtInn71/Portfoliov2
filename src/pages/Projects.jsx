import React, { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Expand, Github, X } from "lucide-react";
import Reveal from "../components/Reveal";
import graphxDashboard from "../assets/graphx-dashboard.png";

const GITHUB = "https://github.com/jAtInn71";

const projects = [
  {
    n: "01",
    title: "GraphX backend",
    tag: "Work · PrintDeed",
    desc: "Multi-tenant FastAPI backend for a print e-commerce suite: CRM, sales pipelines, orders, payments, audit logs, row-level locking, print-ready PDFs and an event-driven outbox.",
    tech: ["FastAPI", "SQLAlchemy 2", "PostgreSQL", "Redis", "AWS S3"],
    image: graphxDashboard,
    imageAlt: "GraphX dashboard powered by the GraphX backend APIs showing orders, quotes, revenue and customer data",
    imageCaption: "GraphX dashboard powered by backend APIs",
  },
  {
    n: "02",
    title: "GraphX frontend",
    tag: "Work · PrintDeed",
    desc: "Storefront and back-office web app for the GraphX print e-commerce suite: live dashboard, quotes, orders, catalog pricing, design studio, templates, cart and checkout, SEO and production scheduling.",
    tech: ["Next.js", "React", "TypeScript"],
    image: graphxDashboard,
    imageAlt: "GraphX frontend dashboard showing orders, quotes, quick access cards, catalog navigation and tools",
    imageCaption: "GraphX back-office dashboard UI",
  },
  {
    n: "03",
    title: "AI voice support chatbot",
    tag: "Work · PrintDeed",
    desc: "Production voice agent on customized Chatwoot using ElevenLabs Conversational AI and WebRTC, with auto-posted transcripts, a Voice Agent panel and RAG over company docs.",
    tech: ["Ruby on Rails", "Vue.js", "pgvector", "Docker Compose", "ElevenLabs", "n8n"],
  },
  {
    n: "04",
    title: "AirControl AI",
    tag: "Personal",
    desc: "Webcam app that controls volume and mouse with hand gestures and types ASL finger-spelled letters, using per-user calibration and a nearest-neighbour classifier.",
    tech: ["Python", "OpenCV", "MediaPipe", "FastAPI", "WebSockets", "React", "TypeScript", "PostgreSQL", "Docker"],
  },
  {
    n: "05",
    title: "Restaurant management system",
    tag: "Personal",
    desc: "Role-based app with customer, manager and owner dashboards for menus, orders and real-time updates.",
    tech: ["Next.js", "React", "TypeScript", "PostgreSQL", "Drizzle ORM", "Auth.js", "TailwindCSS", "Razorpay", "Docker"],
    code: `${GITHUB}/Restorant-menegment`,
  },
  {
    n: "06",
    title: "AI resume scanner",
    tag: "Personal",
    desc: "NLP tool that scores resumes against a job description to estimate ATS fit.",
    tech: ["Python", "NLP", "Pandas", "Streamlit"],
    code: GITHUB,
  },
  {
    n: "07",
    title: "IEEE SOU SB website",
    tag: "Community · IEEE",
    desc: "Website for the IEEE Silver Oak University Student Branch, built and maintained as part of my webmaster role.",
    tech: ["React", "TailwindCSS"],
    live: "https://ieee-sou-sb-17.vercel.app/",
  },
  {
    n: "08",
    title: "Portfolio website",
    tag: "Personal",
    desc: "Responsive portfolio with scroll animations and a working contact form backed by a Node mailer.",
    tech: ["React", "Vite", "TailwindCSS", "Node.js"],
    live: "https://portfoliov2-sigma-plum.vercel.app/",
  },
];

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selected && !dialog.open) {
      dialog.showModal();
    } else if (!selected && dialog.open) {
      dialog.close();
    }
  }, [selected]);

  // Fallback light-dismiss for browsers without native <dialog closedby="any"> support (e.g., Safari)
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    let pressedOutside = false;
    const onPointerDown = (e) => {
      pressedOutside = outside(e);
    };
    const onPointerUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onPointerDown);
    dialog.addEventListener("pointerup", onPointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", onPointerDown);
      dialog.removeEventListener("pointerup", onPointerUp);
    };
  }, []);

  const handleClose = () => {
    const dialog = dialogRef.current;
    if (dialog) dialog.returnValue = "";
    setSelected(null);
  };

  return (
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
              {p.image && (
                <button
                  type="button"
                  onClick={() => setSelected(p)}
                  aria-label={`View screenshot of ${p.title}`}
                  className="group relative mt-5 overflow-hidden text-left w-full"
                  style={{
                    border: "1px solid var(--line)",
                    background: "var(--bg-2)",
                    padding: 0,
                    cursor: "pointer",
                  }}
                >
                  <img
                    src={p.image}
                    alt={p.imageAlt || `${p.title} screenshot`}
                    className="block w-full aspect-[16/9] object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <span
                    className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] uppercase font-semibold px-2.5 py-1.5 absolute right-2.5 bottom-2.5 transition-opacity"
                    style={{
                      background: "rgba(5, 5, 5, 0.78)",
                      color: "#fff",
                      border: "1px solid rgba(255, 255, 255, 0.22)",
                    }}
                  >
                    <Expand size={12} /> View screenshot
                  </span>
                </button>
              )}
              <h3 className="mt-5" style={{ fontSize: 22 }}>{p.title}</h3>
              <p className="mt-3 mb-5 flex-1" style={{ color: "var(--text-mid)", lineHeight: 1.7, fontSize: 15 }}>{p.desc}</p>
              <div className="flex flex-wrap gap-2 mb-5">
                {p.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              {(p.live || p.code || p.image) && (
                <div className="flex flex-wrap gap-5 text-sm font-semibold">
                  {p.image && (
                    <button
                      type="button"
                      onClick={() => setSelected(p)}
                      className="inline-flex items-center gap-1.5 hover:text-[var(--blue)] transition-colors"
                      style={{ background: "none", border: 0, padding: 0, color: "var(--text)", cursor: "pointer" }}
                    >
                      <Expand size={15} /> Screenshot
                    </button>
                  )}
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

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="project-dialog-title"
        onClose={handleClose}
        className="project-dialog"
      >
        {selected && (
          <div className="flex flex-col max-h-[90vh]">
            <div
              className="flex items-center justify-between gap-4 px-5 py-4"
              style={{ borderBottom: "1px solid var(--line)" }}
            >
              <div>
                <h1 id="project-dialog-title" style={{ fontSize: 18, fontWeight: 700 }}>
                  {selected.title}
                </h1>
                <p className="m-0 mt-0.5 text-xs tracking-[0.12em] uppercase" style={{ color: "var(--muted)" }}>
                  {selected.imageCaption || selected.tag}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close screenshot preview"
                  className="p-2 transition-colors hover:text-[var(--blue)]"
                  style={{
                    background: "transparent",
                    border: "1px solid var(--line)",
                    color: "var(--text)",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <X size={18} />
                </button>
              </form>
            </div>

            <div className="p-5 overflow-auto flex items-center justify-center">
              <img
                src={selected.image}
                alt={selected.imageAlt || `${selected.title} screenshot`}
                className="max-w-full max-h-[76vh] w-auto h-auto object-contain"
              />
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default Projects;
