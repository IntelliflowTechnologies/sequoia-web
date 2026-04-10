"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig, services } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

type FormState = "idle" | "submitting" | "success" | "error";

export default function ContactContent() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formState, setFormState] = useState<FormState>("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    budget: "",
    message: "",
  });

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-form-col > *", {
        opacity: 0, y: 24, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".contact-form-col", start: "top 82%", once: true },
      });
      gsap.from(".contact-info-col > *", {
        opacity: 0, y: 24, duration: 0.9, ease: "power2.out", stagger: 0.1,
        scrollTrigger: { trigger: ".contact-info-col", start: "top 82%", once: true },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(await res.text());
      setFormState("success");
    } catch (err) {
      console.error("[Contact form error]", err);
      setFormState("error");
    }
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    backgroundColor: "transparent",
    border: "none",
    borderBottom: "1px solid rgba(13,21,13,0.18)",
    padding: "0.75rem 0",
    fontFamily: "var(--font-dm-sans)",
    fontWeight: 300,
    fontSize: "0.95rem",
    color: "#0d150d",
    outline: "none",
    lineHeight: 1.5,
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontFamily: "var(--font-dm-sans)",
    fontWeight: 400,
    fontSize: "0.6rem",
    letterSpacing: "0.22em",
    textTransform: "uppercase" as const,
    color: "rgba(13,21,13,0.4)",
    marginBottom: "0.25rem",
  };

  return (
    <section ref={sectionRef} className="section-padding" style={{ backgroundColor: "#faf7f2" }}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-14 lg:gap-20">

          {/* Form — col-span-2 */}
          <div className="contact-form-col lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <span className="block h-px w-8" style={{ backgroundColor: "#4d6e44" }} />
              <span className="label-text" style={{ color: "#4d6e44", fontSize: "0.62rem", letterSpacing: "0.3em" }}>
                SEND A MESSAGE
              </span>
            </div>
            <h2 className="heading-md mb-10" style={{ color: "#0d150d" }}>Tell us about your project</h2>

            {formState === "success" ? (
              <div className="p-10 text-center" style={{ backgroundColor: "#f0ebe0" }}>
                <div className="mb-4">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="mx-auto" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="#4d6e44" strokeWidth="1.2" />
                    <path d="M8 12l3 3 5-5" stroke="#4d6e44" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3 className="heading-sm mb-3" style={{ color: "#0d150d" }}>Message sent!</h3>
                <p className="body-sm" style={{ color: "rgba(13,21,13,0.5)" }}>
                  Thank you for reaching out. We&apos;ll be in touch within 24 hours.
                </p>
              </div>
            ) : formState === "error" ? (
              <div className="p-10 text-center" style={{ backgroundColor: "#fdf0ee" }}>
                <div className="mb-4">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="none" className="mx-auto" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" stroke="#b85c4d" strokeWidth="1.2" />
                    <path d="M12 8v4M12 16h.01" stroke="#b85c4d" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </div>
                <h3 className="heading-sm mb-3" style={{ color: "#0d150d" }}>Something went wrong</h3>
                <p className="body-sm mb-5" style={{ color: "rgba(13,21,13,0.5)" }}>
                  Your message couldn&apos;t be sent. Please try again or email us directly at{" "}
                  <a href="mailto:info@sequoialandscapesolutions.com" style={{ color: "#4d6e44" }}>
                    info@sequoialandscapesolutions.com
                  </a>
                </p>
                <button
                  onClick={() => setFormState("idle")}
                  className="label-text px-7 py-3 transition-all duration-300"
                  style={{ fontSize: "0.65rem", letterSpacing: "0.2em", backgroundColor: "#1a2e1a", color: "#f5f0e6" }}
                >
                  TRY AGAIN
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <div>
                    <label htmlFor="name" style={labelStyle}>Full Name *</label>
                    <input
                      id="name" name="name" type="text" required
                      value={formData.name} onChange={handleChange}
                      placeholder="Your full name"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" style={labelStyle}>Email Address *</label>
                    <input
                      id="email" name="email" type="email" required
                      value={formData.email} onChange={handleChange}
                      placeholder="your@email.com"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" style={labelStyle}>Phone Number</label>
                    <input
                      id="phone" name="phone" type="tel"
                      value={formData.phone} onChange={handleChange}
                      placeholder="+91 XXXXX XXXXX"
                      style={inputStyle}
                    />
                  </div>
                  <div>
                    <label htmlFor="service" style={labelStyle}>Service of Interest</label>
                    <select
                      id="service" name="service"
                      value={formData.service} onChange={handleChange}
                      style={{ ...inputStyle, cursor: "pointer" }}
                    >
                      <option value="">Select a service</option>
                      {services.map((s) => (
                        <option key={s.slug} value={s.slug}>{s.title}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="mb-8">
                  <label htmlFor="budget" style={labelStyle}>Approximate Budget</label>
                  <select
                    id="budget" name="budget"
                    value={formData.budget} onChange={handleChange}
                    style={{ ...inputStyle, cursor: "pointer" }}
                  >
                    <option value="">Prefer not to say</option>
                    <option value="under-5l">Under ₹5 Lakhs</option>
                    <option value="5-15l">₹5 – ₹15 Lakhs</option>
                    <option value="15-50l">₹15 – ₹50 Lakhs</option>
                    <option value="50l-1cr">₹50 Lakhs – ₹1 Crore</option>
                    <option value="above-1cr">Above ₹1 Crore</option>
                  </select>
                </div>

                <div className="mb-10">
                  <label htmlFor="message" style={labelStyle}>Project Brief *</label>
                  <textarea
                    id="message" name="message" required rows={5}
                    value={formData.message} onChange={handleChange}
                    placeholder="Tell us about your site, goals, and what kind of outdoor space you envision..."
                    style={{ ...inputStyle, resize: "vertical" }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={formState === "submitting"}
                  className="label-text px-12 py-4 transition-all duration-300"
                  style={{
                    fontSize: "0.68rem",
                    letterSpacing: "0.22em",
                    backgroundColor: formState === "submitting" ? "#4d6e44" : "#1a2e1a",
                    color: "#f5f0e6",
                    cursor: formState === "submitting" ? "wait" : "pointer",
                  }}
                >
                  {formState === "submitting" ? "SENDING…" : "SEND MESSAGE"}
                </button>
              </form>
            )}
          </div>

          {/* Info sidebar */}
          <div className="contact-info-col flex flex-col gap-8">
            <div>
              <p className="label-text mb-6" style={{ fontSize: "0.62rem", letterSpacing: "0.3em", color: "#4d6e44" }}>
                CONTACT INFORMATION
              </p>
              <ul className="space-y-6">
                {[
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.47 10.8a19.79 19.79 0 01-3.07-8.67A2 2 0 012.38 0h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 14.92z" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    label: "Phone",
                    value: siteConfig.phone,
                    href: `tel:${siteConfig.phoneFormatted}`,
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <polyline points="22,6 12,13 2,6" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    label: "Email",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="12" cy="10" r="3" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" />
                      </svg>
                    ),
                    label: "Address",
                    value: siteConfig.address,
                    href: siteConfig.mapUrl,
                  },
                  {
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" />
                        <polyline points="12,6 12,12 16,14" stroke="rgba(77,110,68,0.6)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    ),
                    label: "Hours",
                    value: "Mon–Sat: 9:00 AM – 6:00 PM",
                    href: null,
                  },
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4">
                    <div className="w-9 h-9 flex items-center justify-center border flex-shrink-0 mt-0.5" style={{ borderColor: "rgba(77,110,68,0.2)" }}>
                      {item.icon}
                    </div>
                    <div>
                      <p className="label-text mb-1" style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "rgba(13,21,13,0.3)" }}>{item.label.toUpperCase()}</p>
                      {item.href ? (
                        <a href={item.href} target={item.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="body-sm transition-colors duration-200 hover:text-[#4d6e44]" style={{ color: "rgba(13,21,13,0.65)" }}>
                          {item.value}
                        </a>
                      ) : (
                        <p className="body-sm" style={{ color: "rgba(13,21,13,0.65)" }}>{item.value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Response promise */}
            <div className="p-7" style={{ backgroundColor: "#f0ebe0" }}>
              <p className="label-text mb-3" style={{ fontSize: "0.58rem", letterSpacing: "0.2em", color: "#4d6e44" }}>OUR PROMISE</p>
              <p className="body-sm" style={{ color: "rgba(13,21,13,0.55)", lineHeight: 1.85 }}>
                We respond to every enquiry within 24 hours. Your first consultation is always free — no obligation, no pressure.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
