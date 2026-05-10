import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CtaSection from "../components/CtaSection";

export default function GeniusUnlockedBootcamp() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">Genius Unlocked Bootcamp</p>
            <h1 className="heading-xl mb-4">2.5 days.</h1>
            <h1 className="heading-xl mb-10" style={{ color: "var(--accent-green)" }}>Remove the mental rust.</h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "580px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              An immersive cognitive training experience. Build the foundations, and shift from overwhelmed to intentional.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://calendly.com/ingeniusly-team/clarity-call-bootcamp" target="_blank" rel="noreferrer" className="btn-primary">Book a clarity call</a>
              <Link href="/inner-genius-assessment" className="btn-outline">Start with the IGA first</Link>
            </div>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "1.25rem" }}>£1,500 · Runs twice a year</p>
          </div>
        </section>

        {/* What it is */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What it is</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="heading-lg mb-6">The cognitive foundation everything else is built on.</h2>
              </div>
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  The Genius Unlocked Bootcamp is a 2.5-day intensive that strengthens the five foundational cognitive skills sitting underneath everything else: Focus, Critical Thinking, Lateral Thinking, Problem Solving, and Attention to Detail.
                </p>
                <p className="mb-5">
                  It runs twice a year and is designed to slot in before, during, or alongside the CEO Brain cycles. Most clients do it. It is not compulsory, but it changes the pace of everything.
                </p>
                <p>
                  Practical, hands-on, and energising — this is not a lecture. It&apos;s an experience designed to shift how you think.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 5 skills */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">The 5 foundations</p>
            <h2 className="heading-lg mb-16">What you train over 2.5 days</h2>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { skill: "Focus", desc: "Eliminate distraction. Strengthen attention span. Work with full presence." },
                { skill: "Critical Thinking", desc: "Evaluate information clearly, spot assumptions, and reason without bias." },
                { skill: "Lateral Thinking", desc: "Break patterns, generate new ideas, and approach problems from unexpected angles." },
                { skill: "Problem Solving", desc: "Structure challenges clearly and reach decisions with speed and confidence." },
                { skill: "Attention to Detail", desc: "Catch what others miss. Act with precision. Raise the quality of everything you do." }
              ].map((item, i) => (
                <div key={i} className="card" style={{ textAlign: "center", padding: "2rem 1.5rem" }}>
                  <div style={{ width: "40px", height: "40px", background: "var(--accent-green)", borderRadius: "2px", margin: "0 auto 1rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <span style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "#fff", fontWeight: 700 }}>{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1rem", color: "var(--text)", marginBottom: "0.75rem" }}>{item.skill}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.82rem", color: "var(--text-muted)", lineHeight: "1.7" }}>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Investment */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Investment</p>
            <h2 className="heading-lg mb-12">The investment</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="card">
                <p style={{ fontFamily: "Georgia, serif", fontSize: "3rem", color: "var(--text)", marginBottom: "0.5rem" }}>£1,500</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Bootcamp standalone</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7" }}>2.5-day intensive covering all 5 foundational cognitive skills. Runs twice a year.</p>
              </div>
              <div className="card" style={{ borderColor: "var(--accent-green)" }}>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.72rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>★ Best value</p>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "3rem", color: "var(--text)", marginBottom: "0.5rem" }}>£6,500</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Bootcamp + 1 CEO Brain Cycle</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7" }}>Includes 2 full CEO Brain cycles (4 months) + the Bootcamp. Second cycle included.</p>
              </div>
            </div>
          </div>
        </section>

        <CtaSection
          heading="Ready to build the foundations?"
          subheading="Most clients say the bootcamp changed the pace of everything."
          primaryHref="https://calendly.com/ingeniusly-team/clarity-call-bootcamp"
          primaryLabel="Book a clarity call"
          secondaryHref="https://calendly.com/ingeniusly-team/brain-coach-call"
          secondaryLabel="Talk to a brain expert"
        />

      </main>

      <Footer />
    </>
  );
}
