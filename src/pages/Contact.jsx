import React, { useState } from "react";
import { Send, MapPin } from "lucide-react";
import Reveal from "../components/Reveal";

const apiBase = (import.meta.env.VITE_CONTACT_API_URL || (import.meta.env.DEV ? "http://localhost:5100" : ""))
  .replace(/\/+$/, "")
  .replace(/\/api\/contact$/, "");
const CONTACT_ENDPOINT = `${apiBase}/api/contact`;

const empty = { name: "", email: "", subject: "", message: "", phone: "" };


const Contact = () => {
  const [formData, setFormData] = useState(empty);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    fetch(CONTACT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...formData, phone: formData.phone || "" }),
    })
      .then(async (res) => {
        const data = await res.json().catch(() => ({}));
        if (!res.ok) {
          throw new Error((data && data.errors && data.errors.join("\n")) || data.error || "Failed to send message");
        }
        setFormData(empty);
        setSuccess("Message sent. I'll get back to you soon.");
        setTimeout(() => setSuccess(null), 5000);
      })
      .catch((err) => {
        console.error("Contact submit error", err);
        setError(err.message || "Couldn't send your message. Try again later.");
      })
      .finally(() => setSubmitting(false));
  };

  return (
    <div className="section section-dark">
      <div className="glow" style={{ width: 560, height: 560, left: -240, bottom: -220 }} />
      <div className="glow" style={{ width: 420, height: 420, right: -180, top: 0 }} />
            <div className="section-inner grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div>
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="h-title" style={{ fontSize: "clamp(40px, 6vw, 76px)" }}>
              <span style={{ fontWeight: 800 }}>Get in</span> <span className="thin">touch</span>
            </h2>
            <p className="lead">Open to backend, full-stack and AI automation roles. Send a message or reach me directly.</p>
          </Reveal>
          <Reveal delay={1} className="mt-9 flex items-center gap-4" style={{ color: "var(--muted)" }}>
            <MapPin size={20} style={{ color: "var(--blue)" }} />
            <span className="text-[15px]">Ahmedabad, Gujarat, India</span>
          </Reveal>
        </div>

        <Reveal delay={2}>
          <form onSubmit={handleSubmit} className="card grid gap-4" style={{ padding: 28 }}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="block text-xs tracking-[0.14em] uppercase mb-2" style={{ color: "var(--muted)" }}>Name</label>
                <input id="name" name="name" className="field" value={formData.name} onChange={handleChange} placeholder="Your name" required />
              </div>
              <div>
                <label htmlFor="email" className="block text-xs tracking-[0.14em] uppercase mb-2" style={{ color: "var(--muted)" }}>Email</label>
                <input id="email" name="email" type="email" className="field" value={formData.email} onChange={handleChange} placeholder="name@company.com" required />
              </div>
            </div>
            <div>
              <label htmlFor="phone" className="block text-xs tracking-[0.14em] uppercase mb-2" style={{ color: "var(--muted)" }}>Phone (optional)</label>
              <input id="phone" name="phone" type="tel" className="field" value={formData.phone} onChange={handleChange} placeholder="+91 98765 43210" />
            </div>
            <div>
              <label htmlFor="subject" className="block text-xs tracking-[0.14em] uppercase mb-2" style={{ color: "var(--muted)" }}>Subject</label>
              <input id="subject" name="subject" className="field" value={formData.subject} onChange={handleChange} placeholder="Backend engineer role" required />
            </div>
            <div>
              <label htmlFor="message" className="block text-xs tracking-[0.14em] uppercase mb-2" style={{ color: "var(--muted)" }}>Message</label>
              <textarea id="message" name="message" rows={5} className="field" value={formData.message} onChange={handleChange} placeholder="Tell me about the role or project" required />
            </div>
            <button type="submit" disabled={submitting} className="btn btn-solid justify-center" style={{ opacity: submitting ? 0.7 : 1 }}>
              <Send size={16} /> {submitting ? "Sending…" : "Send message"}
            </button>
            {error && <p role="alert" className="m-0 text-sm" style={{ color: "var(--err)" }}>{error}</p>}
            {success && <p role="status" className="m-0 text-sm" style={{ color: "var(--ok)" }}>{success}</p>}
          </form>
        </Reveal>
      </div>
    </div>
  );
};

export default Contact;
