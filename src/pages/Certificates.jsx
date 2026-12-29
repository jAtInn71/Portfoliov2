import React, { useEffect, useRef, useState } from "react";
import { Award, ArrowUpRight, X } from "lucide-react";
import Reveal from "../components/Reveal";
import ieeeExecutive from "../assets/ieee-executive-2025.jpg";

const certificates = [
  {
    id: 1,
    title: "Computer Networking Course",
    issuer: "National Skill Development Corporation",
    date: "2024",
    description: "Comprehensive course covering computer networking concepts, protocols, and security.",
    image: "https://wie20333.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-09-04-190752-1.png",
  },
  {
    id: 2,
    title: "Ethical Hacking Course",
    issuer: "National Skill Development Corporation",
    date: "2024",
    description: "Comprehensive course on ethical hacking, penetration testing, and network security.",
    image: "https://wie20333.wordpress.com/wp-content/uploads/2025/10/screenshot-2025-09-04-190844.png",
  },
  {
    id: 3,
    title: "Learn Java Beginner to Advanced",
    issuer: "IEEE Learning Network",
    date: "2024",
    description: "Comprehensive course covering Java programming from beginner to advanced topics.",
    image: "https://wie20333.wordpress.com/wp-content/uploads/2025/10/certificate-java.jpg",
  },
  {
    id: 4,
    title: "Python and Ethical Hacking",
    issuer: "Udemy",
    date: "2024",
    description: "Comprehensive course on Python programming with a focus on ethical hacking techniques.",
    image: "https://wie20333.wordpress.com/wp-content/uploads/2025/10/certificate-hacking.jpg",
  },
  {
    id: 5,
    title: "IEEE Executive Committee Member",
    issuer: "IEEE Silver Oak University Student Branch",
    date: "2025",
    description: "Recognized for initiative and leadership as Webmaster of the IEEE Women in Engineering (WIE) Affinity Group.",
    image: ieeeExecutive,
  },
];

const Certificates = () => {
  const [selected, setSelected] = useState(null);
  const [imgError, setImgError] = useState(false);
  const dialogRef = useRef(null);

  const openCertificate = (cert) => {
    setSelected(cert);
    setImgError(false);
  };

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
    setImgError(false);
  };

  return (
    <div className="section section-dark">
      <div className="glow" style={{ width: 460, height: 460, left: -210, bottom: 40 }} />
      <span className="sq" style={{ width: 16, height: 16, right: "7%", top: 80 }} />
      <div className="section-inner">
        <Reveal>
          <p className="eyebrow">Certificates</p>
          <h2 className="h-title">
            Verified <span className="thin">credentials</span>
          </h2>
          <p className="lead">Courses and milestones across networking, cybersecurity, programming and IEEE leadership.</p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certificates.map((cert, i) => (
            <Reveal key={cert.id} delay={i % 3} className="card flex flex-col md:max-lg:last:odd:col-span-2">
              <div className="flex items-start justify-between gap-4">
                <Award size={24} style={{ color: "var(--blue)", flexShrink: 0 }} />
                <span className="text-[11px] tracking-[0.14em] uppercase font-semibold" style={{ color: "var(--muted)" }}>
                  {cert.date}
                </span>
              </div>

              <h3 className="mt-5" style={{ fontSize: 20 }}>
                {cert.title}
              </h3>
              <p className="m-0 mt-1 text-xs tracking-[0.12em] uppercase font-semibold" style={{ color: "var(--blue)" }}>
                {cert.issuer}
              </p>
              <p className="mt-3 mb-5 flex-1" style={{ color: "var(--text-mid)", lineHeight: 1.7, fontSize: 15 }}>
                {cert.description}
              </p>

              {cert.image ? (
                <button
                  type="button"
                  onClick={() => openCertificate(cert)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold self-start hover:text-[var(--blue)] transition-colors"
                  style={{ background: "none", border: 0, padding: 0, color: "var(--text)", cursor: "pointer" }}
                >
                  View certificate <ArrowUpRight size={16} />
                </button>
              ) : (
                <span className="text-xs tracking-[0.14em] uppercase font-semibold" style={{ color: "var(--muted)" }}>
                  Credential issued
                </span>
              )}
            </Reveal>
          ))}
        </div>
      </div>

      <dialog
        ref={dialogRef}
        closedby="any"
        aria-labelledby="cert-dialog-title"
        onClose={handleClose}
        className="cert-dialog"
      >
        {selected && (
          <div className="flex flex-col max-h-[90vh]">
            <div
              className="flex items-center justify-between gap-4 px-5 py-4"
              style={{ borderBottom: "1px solid var(--line)" }}
            >
              <div>
                <h1 id="cert-dialog-title" style={{ fontSize: 18, fontWeight: 700 }}>
                  {selected.title}
                </h1>
                <p className="m-0 mt-0.5 text-xs tracking-[0.12em] uppercase" style={{ color: "var(--muted)" }}>
                  {selected.issuer} · {selected.date}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  aria-label="Close certificate"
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
              {!imgError ? (
                <img
                  src={selected.image}
                  alt={`${selected.title} certificate from ${selected.issuer}`}
                  onError={() => setImgError(true)}
                  className="max-w-full max-h-[72vh] w-auto h-auto object-contain"
                />
              ) : (
                <p className="m-0 py-8 text-sm text-center" style={{ color: "var(--muted)" }}>
                  Certificate image could not be loaded right now.
                </p>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
};

export default Certificates;
