import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

const options = [
  {
    title: "Book your Inner Genius Assessment",
    desc: "A 1:1 session with a Brain Coach that maps exactly how your brain works. The starting point for everything.",
    href: "https://calendly.com/ingeniusly-team/200-inner-genius-assessment",
    label: "Book now — £200",
    external: true
  },
  {
    title: "Book a free brain coach call",
    desc: "Not sure where to start? Talk to a brain expert. No commitment, no pressure — just clarity.",
    href: "https://calendly.com/ingeniusly-team/brain-coach-call",
    label: "Book a free call",
    external: true
  },
  {
    title: "Enquire about CEO Brain",
    desc: "For business owners and CEOs looking to train one cognitive superpower at a time.",
    href: "https://calendly.com/ingeniusly-team/brain-coach-call",
    label: "Get in touch",
    external: true
  },
  {
    title: "Enquire about inGenius Corporate",
    desc: "For organisations looking to build a sharper, faster-thinking team.",
    href: "https://calendly.com/ingeniusly-team/brain-coach-call",
    label: "Book a corporate call",
    external: true
  }
];

export default function Contact() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">Contact</p>
            <h1 className="heading-xl mb-6">Let&apos;s work together.</h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "500px", lineHeight: "1.8" }}>
              Our mentors will be very happy to have a chat with you and answer any questions you may have about your specific goals and needs.
            </p>
          </div>
        </section>

        {/* Contact options */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
            <div className="flex flex-col gap-6">
              {options.map((opt, i) => (
                <div key={i} className="card" style={{ padding: "2rem 2.5rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
                  <div>
                    <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", color: "var(--text)", marginBottom: "0.5rem" }}>{opt.title}</h3>
                    <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.7" }}>{opt.desc}</p>
                  </div>
                  <a href={opt.href} target="_blank" rel="noreferrer" className="btn-primary" style={{ alignSelf: "flex-start", fontSize: "0.85rem", padding: "0.7rem 1.4rem" }}>
                    {opt.label}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Direct contact */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-20">
            <p className="section-label mb-6">Direct contact</p>
            <div className="flex flex-col gap-4">
              <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
                <span style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", minWidth: "80px" }}>Phone</span>
                <a href="tel:+442080584674" style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", textDecoration: "none" }}>+44 020 805 84674</a>
              </div>
            </div>
          </div>
        </section>

        {/* Not sure */}
        <section>
          <div className="max-w-4xl mx-auto px-6 py-20 text-center">
            <h2 className="heading-md mb-4">Not sure which path is right?</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", marginBottom: "2rem" }}>
              Start with the Inner Genius Assessment. It maps your brain and tells you exactly where to focus.
            </p>
            <Link href="/inner-genius-assessment" className="btn-primary">Learn about the IGA</Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
