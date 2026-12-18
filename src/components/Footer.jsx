import React from "react";
import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => (
  <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--line)" }}>
    <div className="max-w-[1120px] mx-auto px-6 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
      <p className="m-0 text-sm" style={{ color: "var(--muted)" }}>
        © {new Date().getFullYear()} Jatin Kavani. Built with React and Tailwind.
      </p>
      <div className="flex items-center gap-5">
        <a href="https://github.com/jAtInn71" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-[var(--blue)] transition-colors">
          <Github size={20} />
        </a>
        <a href="https://www.linkedin.com/in/jatin-kavani" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-[var(--blue)] transition-colors">
          <Linkedin size={20} />
        </a>
        <a href="mailto:jatinkavani877@gmail.com" aria-label="Email" className="hover:text-[var(--blue)] transition-colors">
          <Mail size={20} />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
