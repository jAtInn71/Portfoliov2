import React, { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import gsap from "gsap";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navbarRef = useRef(null);
  const mobileMenuRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50;
      if (isScrolled !== scrolled) {
        setScrolled(isScrolled);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [scrolled]);

  const toggleMenu = () => {
    setIsOpen(!isOpen);

    if (!isOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(mobileMenuRef.current, { height: 0, opacity: 0 });
      gsap.to(mobileMenuRef.current, {
        height: "auto",
        opacity: 1,
        duration: 0.3,
        ease: "power2.out",
      });
      gsap.fromTo(
        ".mobile-nav-item",
        { opacity: 0, x: -20 },
        { opacity: 1, x: 0, duration: 0.2, stagger: 0.05 }
      );
    } else {
      document.body.style.overflow = "";
      gsap.to(mobileMenuRef.current, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.in",
      });
    }
  };

  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsOpen(false);
    document.body.style.overflow = "";
    const section = document.getElementById(id);
    if (section) {
      const yOffset = -80;
      const y = section.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const menuItems = [
    { href: "home", label: "Home" },
    { href: "about", label: "About" },
    { href: "skills", label: "Skills" },
    { href: "projects", label: "Projects" },
    { href: "certificates", label: "Certificates" },
    { href: "contact", label: "Contact" },
  ];

  return (
    <nav
      ref={navbarRef}
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/80 backdrop-blur-xl shadow-lg shadow-indigo-500/5" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => scrollToSection(e, "home")}
            className="group flex items-center gap-2"
          >
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 group-hover:scale-105">
              <span className="text-white font-bold text-lg sm:text-xl" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>JK</span>
            </div>
            <span className="hidden sm:block text-xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Jatin Kavani
            </span>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-1">
            {menuItems.map((item, index) => (
              <a
                key={item.href}
                href={`#${item.href}`}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-lg group ${
                  item.href === "contact"
                    ? "ml-2 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-600 text-white hover:shadow-lg hover:shadow-indigo-500/30 hover:-translate-y-0.5"
                    : "text-slate-600 hover:text-indigo-600"
                }`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {item.label}
                {item.href !== "contact" && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-300 group-hover:w-3/4"></span>
                )}
              </a>
            ))}
          </div>

          {/* Mobile Button */}
          <div className="md:hidden">
            <button
              onClick={toggleMenu}
              className={`w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-300 ${
                isOpen 
                  ? "bg-indigo-500 text-white rotate-90" 
                  : "bg-slate-100 text-slate-700 hover:bg-indigo-50 hover:text-indigo-600"
              }`}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        ref={mobileMenuRef}
        className="md:hidden w-full bg-white/95 backdrop-blur-xl border-t border-slate-100 overflow-hidden shadow-xl"
        style={{ height: 0, opacity: 0 }}
      >
        <div className="px-4 py-4 space-y-1">
          {menuItems.map((item, index) => (
            <div key={item.href} className="mobile-nav-item">
              <a
                href={`#${item.href}`}
                onClick={(e) => scrollToSection(e, item.href)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-all duration-300 ${
                  item.href === "contact"
                    ? "text-center bg-gradient-to-r from-indigo-500 to-purple-600 text-white mt-3 shadow-lg shadow-indigo-500/20"
                    : "text-slate-700 hover:text-indigo-600 hover:bg-indigo-50"
                }`}
                style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              >
                {item.label}
              </a>
            </div>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
