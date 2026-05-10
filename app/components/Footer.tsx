import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ background: "var(--text)" }}>
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-1">
            <p className="text-2xl mb-3" style={{ fontFamily: "Georgia, serif", color: "var(--bg)" }}>
              in<span style={{ color: "var(--accent-yellow)", fontStyle: "italic" }}>Genius</span>ly
            </p>
            <p style={{ color: "rgba(248,247,242,0.55)", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", lineHeight: "1.7" }}>
              Your brain is your greatest asset.<br />We help you train it.
            </p>
          </div>

          <div>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(248,247,242,0.4)", marginBottom: "1.25rem" }}>Programmes</p>
            <nav className="flex flex-col gap-3">
              {[
                { label: "CEO Brain", href: "/ceo-brain" },
                { label: "inGenius Students", href: "/ingenius-students" },
                { label: "inGenius Corporate", href: "/ingenius-corporate" },
                { label: "Genius Unlocked Bootcamp", href: "/genius-unlocked-bootcamp" },
              ].map((item) => (
                <Link key={item.href} href={item.href} style={{ color: "rgba(248,247,242,0.7)", textDecoration: "none", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem" }}>{item.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(248,247,242,0.4)", marginBottom: "1.25rem" }}>Company</p>
            <nav className="flex flex-col gap-3">
              {[
                { label: "About Us", href: "/about-us" },
                { label: "Inner Genius Assessment", href: "/inner-genius-assessment" },
                { label: "Programmes", href: "/programmes" },
                { label: "Contact", href: "/contact" },
              ].map((item) => (
                <Link key={item.href} href={item.href} style={{ color: "rgba(248,247,242,0.7)", textDecoration: "none", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem" }}>{item.label}</Link>
              ))}
            </nav>
          </div>

          <div>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", textTransform: "uppercase", color: "rgba(248,247,242,0.4)", marginBottom: "1.25rem" }}>Get Started</p>
            <p style={{ color: "rgba(248,247,242,0.55)", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", lineHeight: "1.7", marginBottom: "1.25rem" }}>
              Not sure where to start? Book a free call with a brain expert.
            </p>
            <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer"
              style={{ display: "inline-block", background: "transparent", color: "var(--bg)", padding: "0.7rem 1.4rem", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 600, borderRadius: "2px", border: "1px solid rgba(248,247,242,0.4)", textDecoration: "none" }}>
              Book a call →
            </a>
          </div>
        </div>

        <hr style={{ border: "none", borderTop: "1px solid rgba(248,247,242,0.15)", margin: "3rem 0 2rem" }} />

        <div className="flex flex-col md:flex-row justify-between gap-4" style={{ color: "rgba(248,247,242,0.4)", fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.8rem" }}>
          <p>© {new Date().getFullYear()} inGeniusly. All rights reserved.</p>
          <p>Co-founded by Giulia Remondino & Yaw Adom</p>
        </div>
      </div>
    </footer>
  );
}
