import React from "react";
import { Code2, Server, LayoutTemplate, Bot, Database, Cloud } from "lucide-react";
import Reveal from "../components/Reveal";
import Stack3D from "../components/Stack3D";

const groups = [
  { icon: Code2, title: "Languages", items: ["C", "C++", "Java (core)", "Python (Pandas, NumPy)", "JavaScript", "TypeScript", "SQL"] },
  { icon: Server, title: "Backend", items: ["FastAPI", "SQLAlchemy", "Flask", "Node.js", "Express", "Ruby on Rails", "REST APIs", "JWT / RBAC"] },
  { icon: LayoutTemplate, title: "Frontend", items: ["HTML5", "CSS3", "React.js", "Next.js", "Vue.js", "TailwindCSS", "Bootstrap 5"] },
  { icon: Bot, title: "AI & automation", items: ["n8n", "Activepieces", "ElevenLabs Conversational AI", "LLM APIs", "RAG (pgvector)", "Webhooks"] },
  { icon: Database, title: "Databases", items: ["PostgreSQL (pgvector)", "MySQL", "MongoDB", "Redis", "Firebase Firestore", "Supabase"] },
  { icon: Cloud, title: "Cloud & DevOps", items: ["AWS (EC2, S3, IAM, Amplify)", "Docker & Compose", "Kubernetes", "Git / GitHub", "pytest", "Postman", "Firebase"] },
];

const Skills = () => (
  <div className="section section-dark">
    <div className="glow" style={{ width: 440, height: 440, left: -200, top: 60 }} />
    <div className="section-inner">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
        <Reveal>
          <p className="eyebrow">Skills</p>
          <h2 className="h-title">
            Tools I <span className="thin">work with</span>
          </h2>
          <p className="lead">Python-first on the backend, comfortable across the stack, and practical about automation.</p>
        </Reveal>
        <Reveal delay={1} className="shrink-0 self-center">
          <Stack3D />
        </Reveal>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {groups.map(({ icon: Icon, title, items }, i) => (
          <Reveal key={title} delay={i % 3} className="card">
            <Icon size={24} style={{ color: "var(--blue)" }} />
            <h3 className="mt-4 mb-4" style={{ fontSize: 18 }}>{title}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((it) => (
                <span key={it} className="chip">{it}</span>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  </div>
);

export default Skills;
