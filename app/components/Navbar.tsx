"use client";

import Link from "next/link";
import { useState } from "react";

const programmes = [
  { label: "CEO Brain", href: "/ceo-brain", desc: "For business owners" },
  { label: "inGenius Students", href: "/ingenius-students", desc: "For students" },
  { label: "inGenius Corporate", href: "/ingenius-corporate", desc: "For organisations" },
  { label: "Genius Unlocked Bootcamp", href: "/genius-unlocked-bootcamp", desc: "2.5-day intensive" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  return (
    <header
      style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)", backdropFilter: "blur(8px)" }}
      className="fixed top-0 left-0 right-0 z-50"
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" style={{ fontFamily: "Georgia, serif", fontSize: "1.25rem", color: "var(--text)", textDecoration: "none", fontWeight: 400 }}>
          in<span style={{ color: "var(--accent-green)", fontStyle: "italic" }}>Genius</span>ly
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {/* Programmes dropdown */}
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => setDropdownOpen(false)}
          >
            <button style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.3rem" }}>
              Programmes
              <span style={{ fontSize: "0.65rem", opacity: 0.6 }}>▼</span>
            </button>
            {dropdownOpen && (
              <div style={{
                position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)",
                paddingTop: "0.5rem"
              }}>
              <div style={{
                background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: "4px",
                padding: "0.5rem", minWidth: "220px", boxShadow: "0 8px 24px rgba(0,0,0,0.08)"
              }}>
                {programmes.map((p) => (
                  <Link key={p.href} href={p.href} style={{ display: "block", padding: "0.65rem 1rem", textDecoration: "none", borderRadius: "2px" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-muted)")}
                    onMouseLeave={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text)", marginBottom: "0.1rem" }}>{p.label}</p>
                    <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--text-muted)" }}>{p.desc}</p>
                  </Link>
                ))}
              </div>
              </div>
            )}
          </div>

          <Link href="/inner-genius-assessment" style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", textDecoration: "none" }}>
            Assessment
          </Link>
          <Link href="/about-us" style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", textDecoration: "none" }}>
            About
          </Link>
          <Link href="/contact" style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", textDecoration: "none" }}>
            Contact
          </Link>
          <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: "0.6rem 1.4rem", fontSize: "0.82rem" }}>
            Talk to a brain expert
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)", transition: "transform 0.2s", transform: mobileOpen ? "rotate(45deg) translateY(5px)" : "none" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)", opacity: mobileOpen ? 0 : 1, transition: "opacity 0.2s" }} />
          <span style={{ display: "block", width: "22px", height: "2px", background: "var(--text)", transition: "transform 0.2s", transform: mobileOpen ? "rotate(-45deg) translateY(-5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{ background: "var(--bg-muted)", borderTop: "1px solid var(--border)" }} className="md:hidden px-6 py-6 flex flex-col gap-1">
          <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.12em", padding: "0.5rem 0", marginTop: "0.5rem" }}>Programmes</p>
          {programmes.map((p) => (
            <Link key={p.href} href={p.href} onClick={() => setMobileOpen(false)}
              style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text)", textDecoration: "none", padding: "0.6rem 0", borderBottom: "1px solid var(--border)" }}>
              {p.label}
            </Link>
          ))}
          <div style={{ height: "0.75rem" }} />
          <Link href="/inner-genius-assessment" onClick={() => setMobileOpen(false)} style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text)", textDecoration: "none", padding: "0.6rem 0", borderBottom: "1px solid var(--border)" }}>Assessment</Link>
          <Link href="/about-us" onClick={() => setMobileOpen(false)} style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text)", textDecoration: "none", padding: "0.6rem 0", borderBottom: "1px solid var(--border)" }}>About</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)} style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text)", textDecoration: "none", padding: "0.6rem 0", borderBottom: "1px solid var(--border)" }}>Contact</Link>
          <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-primary" style={{ textAlign: "center", marginTop: "1rem" }}>
            Talk to a brain expert
          </a>
        </div>
      )}
    </header>
  );
}
