import React from "react";
import { Mail, Phone, Linkedin, Github } from "lucide-react";
import Reveal from "../components/Reveal";
import portrait from "../assets/me_photo.jpg";

const lines = [
  { icon: Mail, text: "jatinkavani877@gmail.com", href: "mailto:jatinkavani877@gmail.com" },
  { icon: Phone, text: "+91 9265769775", href: "tel:+919265769775" },
  { icon: Linkedin, text: "LinkedIn: Jatin Kavani", href: "https://www.linkedin.com/in/jatin-kavani", ext: true },
  { icon: Github, text: "GitHub: jAtInn71", href: "https://github.com/jAtInn71", ext: true },
];

const Closing = () => (
  <div className="relative" style={{ minHeight: 560, overflowX: "clip" }}>
    <div className="glow" style={{ width: 520, height: 520, right: -120, top: -80 }} />
    <span className="sq" style={{ width: 20, height: 20, left: "6%", top: 60 }} />

    <div
      className="absolute bottom-0 right-0 h-[88%] sm:h-[80%] lg:h-full pointer-events-none"
      style={{ zIndex: 2, WebkitMaskImage: "linear-gradient(to right, transparent 0%, #000 60%)", maskImage: "linear-gradient(to right, transparent 0%, #000 60%)" }}
    >
      <div
        className="h-full"
        style={{ WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)", maskImage: "linear-gradient(to bottom, transparent 0%, #000 40%)" }}
      >
        <img
          src={portrait}
          alt="Jatin Kavani"
          className="block h-full w-auto max-w-none select-none"
          style={{ filter: "var(--portrait-filter) brightness(0.95)", opacity: 0.92 }}
        />
      </div>
    </div>

    <div className="relative max-w-[1120px] mx-auto px-6 pt-24 pb-14 flex flex-col justify-between" style={{ minHeight: 560, zIndex: 10 }}>
      <Reveal>
        <h2 style={{ fontSize: "clamp(48px, 9vw, 120px)", lineHeight: 0.95, letterSpacing: "-0.03em", textTransform: "uppercase" }}>
          <span style={{ fontWeight: 800 }}>Thank</span>
          <br />
          <span style={{ fontWeight: 400 }}>you.</span>
        </h2>
      </Reveal>

      <Reveal delay={1} className="mt-16">
        <p className="m-0 mb-4 text-sm font-bold tracking-[0.14em] uppercase">Contact</p>
        <ul className="list-none m-0 p-0 grid gap-2">
          {lines.map(({ icon: Icon, text, href, ext }) => (
            <li key={text}>
              <a
                href={href}
                {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="inline-flex items-center gap-3 text-sm hover:text-[var(--blue)] transition-colors"
              >
                <Icon size={16} style={{ color: "var(--blue)" }} /> {text}
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  </div>
);

export default Closing;
