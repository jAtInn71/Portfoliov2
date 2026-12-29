import React from "react";
import Reveal from "../components/Reveal";

const jobs = [
  {
    role: "AI Automation Engineer",
    org: "PrintDeed",
    when: "Jun 2026 – Present",
    place: "Ahmedabad, Gujarat",
    points: [
      "Core contributor to graphx-backend, the multi-tenant FastAPI backend of the GraphX print e-commerce suite: 10 domains, 100+ PostgreSQL tables, 430+ commits across 6 modules.",
      "Built REST APIs for CRM customers, sales pipelines, markup tiers, orders and payments, plus automated email workflows (status mails, unpaid-order reminders) and per-store llms.txt for AI search.",
      "Hardened the platform with audit logs, login-attempt tracking, strict CORS, JWT and role-based permissions with tenant scoping, and row-level locking that removed deadlocks and race conditions.",
      "Built print-ready PDF generation with custom fonts and an event-driven outbox feeding order-line events to production. Every change ships with database migrations and pytest tests.",
      "Built storefront and back-office screens in graphx-frontend (Next.js, React, TypeScript): design studio, templates, cart and checkout, SEO and production scheduling.",
    ],
    tech: ["Python", "FastAPI", "SQLAlchemy 2 (async)", "Pydantic v2", "PostgreSQL 15", "Redis", "JWT/RBAC", "pytest", "AWS S3", "Next.js", "React", "TypeScript"],
  },
  {
    role: "AI Automation Intern",
    org: "PrintDeed",
    when: "Mar 2026 – May 2026",
    place: "Ahmedabad, Gujarat",
    points: [
      "Shipped a production AI voice support chatbot on customized Chatwoot: an ElevenLabs Conversational AI agent for real-time WebRTC voice calls, with auto-posted transcripts and a per-inbox Voice Agent panel.",
      "Built RAG over company docs with PostgreSQL and pgvector, containerized the stack with Docker Compose and published a reusable Docker image.",
      "Automated support workflows in n8n and Activepieces (webhooks, scheduled jobs, API integrations), reducing manual support work.",
    ],
    tech: ["Ruby on Rails", "Vue.js", "PostgreSQL (pgvector)", "Redis", "Sidekiq", "Docker Compose", "n8n", "Activepieces", "ElevenLabs", "WebRTC"],
  },
  {
    role: "Senior Technical Executive",
    org: "IEEE Silver Oak University Student Branch",
    when: "2024 – Present",
    place: "Core Member (2024) · Executive Member (2025) · Senior Technical Executive (2026)",
    points: [
      "Served as Webmaster for the IEEE Women in Engineering (WIE) Affinity Group, and helped organize technical and professional development events and student outreach.",
    ],
    tech: [],
  },
];

const Experience = () => (
  <div className="section section-alt">
    <div className="glow" style={{ width: 480, height: 480, right: -220, top: 40 }} />
    <span className="sq" style={{ width: 16, height: 16, right: "8%", bottom: 60 }} />
    <div className="section-inner">
      <Reveal>
        <p className="eyebrow">Experience</p>
        <h2 className="h-title">
          Where I've <span className="thin">worked</span>
        </h2>
      </Reveal>

      <ol className="list-none m-0 p-0 mt-12" style={{ borderLeft: "1px solid var(--line)" }}>
        {jobs.map((j, i) => (
          <Reveal as="li" key={j.role + j.when} delay={i % 3} className="relative pl-8 sm:pl-12 pb-14 last:pb-0">
            <span className="absolute w-[11px] h-[11px]" style={{ left: -6, top: 8, background: "var(--sq)" }} />
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h3 style={{ fontSize: "clamp(20px, 2.4vw, 28px)", fontWeight: 700 }}>
                {j.role} <span style={{ color: "var(--blue)" }}>— {j.org}</span>
              </h3>
              <span className="text-sm font-semibold tracking-wide" style={{ color: "var(--text-soft)" }}>{j.when}</span>
            </div>
            <p className="m-0 mt-1 text-sm" style={{ color: "var(--muted)" }}>{j.place}</p>
            <ul className="mt-5 pl-5 grid gap-3" style={{ color: "var(--text-mid)", lineHeight: 1.7 }}>
              {j.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            {j.tech.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {j.tech.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
            )}
          </Reveal>
        ))}
      </ol>
    </div>
  </div>
);

export default Experience;
