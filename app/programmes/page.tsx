import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CtaSection from "../components/CtaSection";

const programmes = [
  {
    audience: "For Business Owners",
    name: "CEO Brain",
    tagline: "One superpower at a time. Built around your brain.",
    description: "A cognitive training programme that combines 1:1 sessions with an optional 3-day intensive. Designed for business owners who know that how they think is what determines how they grow. Each 2-month cycle focuses on one main skill, trained with direct coaching, a personalised curriculum, and a community of entrepreneurs doing the same work.",
    href: "/ceo-brain",
    accent: "var(--accent-green)"
  },
  {
    audience: "For Students",
    name: "inGenius Students",
    tagline: "Build the brain behind the grades.",
    description: "Academic performance is not just about how hard you study. It is about how well your brain processes, retains, and applies what you learn. inGenius Students trains the cognitive skills that make learning faster, retention stronger, and performance more consistent — inside the classroom and beyond it.",
    href: "/ingenius-students",
    accent: "var(--accent-blue)"
  },
  {
    audience: "For Organisations",
    name: "inGenius Teams",
    tagline: "A sharper team thinks and performs differently.",
    description: "When cognitive skills improve across a team, the effect compounds. Decisions get cleaner. Communication gets sharper. Problems that used to create friction get solved faster. inGenius Teams brings inGeniusly's methodology into organisations through diagnostics, group training, and tailored programmes built around what your team actually needs.",
    href: "/ingenius-corporate",
    accent: "var(--accent-yellow)"
  }
];

export default function Programmes() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">Programmes</p>
            <h1 className="heading-xl mb-6">Where would you like to begin?</h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "600px", lineHeight: "1.8" }}>
              Every brain is different. Every context is different. inGeniusly works across three distinct areas — each one built on the same foundation, designed for where you are and what you are trying to achieve.
            </p>
          </div>
        </section>

        {/* Programme cards */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <div className="flex flex-col gap-8">
              {programmes.map((p, i) => (
                <div key={i} className="card" style={{ padding: "2.5rem 3rem", borderLeft: `4px solid ${p.accent}` }}>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.72rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "0.75rem" }}>{p.audience}</p>
                  <h2 style={{ fontFamily: "Georgia, serif", fontSize: "2rem", color: "var(--text)", marginBottom: "0.5rem" }}>{p.name}</h2>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "1rem", fontStyle: "italic", color: "var(--text-muted)", marginBottom: "1.25rem" }}>{p.tagline}</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.8", maxWidth: "700px", marginBottom: "1.75rem" }}>{p.description}</p>
                  <Link href={p.href} className="btn-outline" style={{ fontSize: "0.85rem", padding: "0.7rem 1.4rem" }}>
                    Learn more →
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Not sure where to start */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-24 text-center">
            <h2 className="heading-lg mb-4">Not sure where to start?</h2>
            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", color: "var(--text-muted)", marginBottom: "1.25rem" }}>
              Every journey begins with knowing where you actually are.
            </p>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", maxWidth: "580px", margin: "0 auto 2.5rem", lineHeight: "1.8" }}>
              Before choosing a programme, most people benefit from a precise picture of how their brain currently performs. The Inner Genius Assessment maps all 12 cognitive skills, identifies your strongest superpowers, and tells you exactly where to focus first.
            </p>
            <Link href="/inner-genius-assessment" className="btn-primary">Find your starting point</Link>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
