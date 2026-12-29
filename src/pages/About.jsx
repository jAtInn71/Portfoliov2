import React from "react";
import { GraduationCap, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";
import photo from "../assets/jatin-intro.jpg";

const About = () => (
  <div className="section section-dark">
    <div className="glow" style={{ width: 460, height: 460, left: -200, bottom: -120 }} />
    <div className="section-inner grid grid-cols-1 md:grid-cols-[minmax(0,280px)_1fr] lg:grid-cols-[minmax(0,380px)_1fr] gap-14 md:gap-10 lg:gap-14 items-center">
      <Reveal className="relative mx-auto w-full max-w-[400px]">
        <span className="sq" style={{ width: 18, height: 18, left: -9, top: -9 }} />
        <span className="sq" style={{ width: 18, height: 18, right: -9, bottom: -9 }} />
        <figure className="m-0" style={{ border: "1px solid var(--line)", padding: 10, background: "var(--bg)" }}>
          <div className="relative overflow-hidden" style={{ aspectRatio: "4 / 5" }}>
            <img
              src={photo}
              alt="Jatin Kavani in a dark suit and maroon shirt"
              className="absolute inset-0 w-full h-full object-cover select-none"
              style={{
                objectPosition: "50% 30%",
                filter: "var(--portrait-filter) brightness(0.95)",
              }}
              loading="lazy"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(to top, var(--bg) 0%, transparent 55%), linear-gradient(to right, rgba(47,107,255,0.22), transparent 60%)" }}
            />
            <figcaption className="absolute left-5 bottom-5 right-5">
              <p className="m-0 text-base" style={{ fontFamily: "var(--display)", fontWeight: 700, letterSpacing: "0.02em" }}>
                Jatin Kavani
              </p>
              <p className="m-0 mt-1 text-[11px] tracking-[0.16em] uppercase font-semibold" style={{ color: "var(--muted)" }}>
                AI Automation Engineer
              </p>
            </figcaption>
          </div>
        </figure>
      </Reveal>

      <div>
        <Reveal>
          <p className="eyebrow">Introduction</p>
          <h2 className="h-title">
            Engineer who <span className="thin">ships</span>
          </h2>
        </Reveal>
        <Reveal delay={1}>
          <p className="lead">
            I'm Jatin, a B.Tech Computer Engineering graduate (CGPA 9.47) and an AI Automation Engineer at PrintDeed.
            I work as both a web and an AI developer: building the multi-tenant FastAPI backend behind the GraphX print
            e-commerce platform with React, Next.js and Rails, and shipping AI systems like a production voice agent
            (ElevenLabs, WebRTC), RAG over company docs with pgvector, and n8n automations. I care about the unglamorous
            parts that make software dependable: migrations, tests, permissions and locking.
          </p>
        </Reveal>

        <Reveal delay={2} className="mt-9 grid gap-4">
          <div className="flex gap-4 items-start card" style={{ padding: 20 }}>
            <GraduationCap size={22} style={{ color: "var(--blue)", flexShrink: 0, marginTop: 2 }} />
            <div>
              <h3 style={{ fontSize: 16 }}>B.Tech, Computer Engineering — 2026</h3>
              <p className="m-0 mt-1 text-sm" style={{ color: "var(--muted)" }}>
                Silver Oak College of Engineering &amp; Technology · CGPA 9.47 / 10
              </p>
              <p className="m-0 mt-1 text-sm" style={{ color: "var(--muted)" }}>
                Grade 12 (GSEB) 70.92% · Grade 10 84.66%
              </p>
            </div>
          </div>
          <p className="m-0 flex items-center gap-2 text-sm" style={{ color: "var(--muted)" }}>
            <MapPin size={16} /> Ahmedabad, Gujarat, India
          </p>
        </Reveal>
      </div>
    </div>
  </div>
);

export default About;
