import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const items = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certificates", label: "Certificates" },
  { id: "contact", label: "Contact" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let current = "home";
      for (const { id } of items) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.offsetTop - 60, behavior: "smooth" });
  };

  return (
    <nav
      className="fixed top-0 left-0 w-full z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? "var(--nav-bg)" : "transparent",
        backdropFilter: scrolled || open ? "blur(14px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <div className="max-w-[1120px] mx-auto px-6 h-[68px] flex items-center justify-between">
        <a href="#home" onClick={(e) => go(e, "home")} className="flex items-center gap-3">
          <span className="grid grid-cols-2 gap-[3px]" aria-hidden="true">
            <i className="block w-[7px] h-[7px]" style={{ background: "var(--sq)" }} />
            <i className="block w-[7px] h-[7px] bg-transparent" />
            <i className="block w-[7px] h-[7px] bg-transparent" />
            <i className="block w-[7px] h-[7px]" style={{ background: "var(--sq)" }} />
          </span>
          <span style={{ fontFamily: "var(--display)", fontWeight: 700, letterSpacing: "0.06em", fontSize: 13 }}>
            JATIN KAVANI
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8 list-none m-0 p-0">
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                className="text-[12px] tracking-[0.16em] uppercase font-semibold pb-1 transition-colors"
                style={{
                  color: active === id ? "var(--text)" : "var(--muted)",
                  borderBottom: active === id ? "1px solid var(--text)" : "1px solid transparent",
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            className="md:hidden p-2"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
            style={{ background: "none", border: 0, color: "var(--text)", cursor: "pointer" }}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {open && (
        <ul className="md:hidden list-none m-0 px-6 pb-6 pt-2 flex flex-col gap-1">
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => go(e, id)}
                className="block py-3 text-sm tracking-[0.16em] uppercase font-semibold"
                style={{ color: active === id ? "var(--text)" : "var(--muted)", borderBottom: "1px solid var(--line)" }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
