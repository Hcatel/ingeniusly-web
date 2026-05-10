import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrustedBy from "../components/TrustedBy";
import TeamSection from "../components/TeamSection";
import CtaSection from "../components/CtaSection";

const faqs = [
  { q: "How does the programme start?", a: "Every programme begins with the Inner Genius Assessment for each team member, followed by a 1:1 session with an inGeniusly mentor to discuss their results and build their individual roadmap." },
  { q: "What cognitive skills does the programme focus on?", a: "The programme targets all 12 cognitive skills — including focus, critical thinking, lateral thinking, decision making, memory, productivity, and communication — prioritised based on what your team's assessment data reveals." },
  { q: "What makes inGenius Corporate different from other training programmes?", a: "The starting point is always diagnostic, not assumed. We don't design the programme until we know what your team actually needs. Everything that follows is built on that data." },
  { q: "Is training delivered in person or online?", a: "Both. inGeniusly delivers corporate programmes in person and online, adapted to your team's location and working style." },
  { q: "How do we get started?", a: "Book a call with a Brain Coach. We'll discuss your team's goals and context, and if we're a good fit, we'll design a programme from there." }
];

export default function IngeniusCorporate() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">inGenius Corporate</p>
            <h1 className="heading-xl mb-4">Your business grows as fast as</h1>
            <h1 className="heading-xl mb-10" style={{ color: "var(--accent-green)" }}>your team thinks.</h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "580px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              Train your team effectively and watch the results compound across your entire organisation.
            </p>
            <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-primary">Book a call with a Brain Coach</a>
          </div>
        </section>

        <TrustedBy />

        {/* Context */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  Analytical and creative thinking top the World Economic Forum&apos;s Future of Jobs report as the most sought-after skills — and they will remain so through 2027 and beyond.
                </p>
                <p className="mb-5">
                  These are cognitive skills. They&apos;re trainable. And most organisations are leaving them almost entirely to chance.
                </p>
                <p>
                  The companies that invest in developing their people&apos;s cognitive capacity don&apos;t just retain better talent — they build teams that think faster, adapt more readily, and perform under pressure in ways that generic training programmes simply don&apos;t produce.
                </p>
              </div>
              <div style={{ borderLeft: "3px solid var(--accent-green)", paddingLeft: "2.5rem" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "1.2rem", fontStyle: "italic", color: "var(--text)", lineHeight: "1.9" }}>
                  The most valuable skills at work are the ones nobody taught us.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">How it works</p>
            <h2 className="heading-lg mb-6">A programme built around your team&apos;s actual brain, not a generic curriculum.</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                { num: "01", title: "Analysis — Understand what your team actually needs", body: "Every programme begins with the Inner Genius Assessment. Each individual maps their 12 cognitive skills, then discusses their results 1:1 with an inGeniusly mentor, identifying their strengths, their gaps, and the specific skills that will unlock the most progress for them personally. The result is a precise, data-driven picture of your team's collective cognitive landscape." },
                { num: "02", title: "Enhancement — Targeted training that actually sticks", body: "Using the data from the assessment, inGeniusly designs a tailored programme built around the skills your team needs most. Training is delivered through a combination of theory and hands-on practice. The approach is deliberately engaging, because that's how the brain actually learns. The goal is unconscious competence: skills so embedded they become second nature." },
                { num: "03", title: "Integration — Making sure it transfers to real work", body: "Skills learned in a room need to be applied in the real world to become permanent. inGeniusly mentors work with your team periodically throughout the programme, tracking progress, reinforcing what's been learned, and adapting the approach as individual needs evolve. This is the difference between a training day and a genuine shift in how your team thinks." }
              ].map((item) => (
                <div key={item.num} className="card" style={{ borderTop: "3px solid var(--accent-green)" }}>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "0.75rem" }}>{item.num}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1rem", color: "var(--text)", marginBottom: "0.75rem" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Benefits</p>
            <h2 className="heading-lg mb-16">What changes for your team</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "Tailored to your people", body: "Every programme is built around your team's actual cognitive data. There are no off-the-shelf modules — only training that targets the skills identified as the highest-leverage areas for your specific people and context." },
                { title: "Sharper thinking under pressure", body: "Your team will focus more effectively, process information faster, and make better decisions — especially in high-pressure situations where cognitive quality matters most." },
                { title: "Greater confidence and independence", body: "When people understand how their brain works and have the skills to direct it, they develop genuine confidence in their own abilities. Less second-guessing, less dependence on escalation, more ownership." },
                { title: "Measurable productivity gains", body: "Time management, focus, and workload capacity all improve as cognitive skills develop. The same people, working smarter, not longer." }
              ].map((item, i) => (
                <div key={i} style={{ padding: "2rem", borderLeft: "3px solid var(--accent-green)" }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: "0.75rem" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why different */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Why inGeniusly</p>
            <h2 className="heading-lg mb-8">Why this approach is different</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                Most corporate training teaches content. inGeniusly trains the cognitive skills that determine how well your team uses any content they encounter. The result is not a one-time uplift — it&apos;s a compounding advantage. Teams who develop their cognitive skills keep getting better, keep adapting faster, and keep performing at a higher level long after the programme ends. Every programme is bespoke, every starting point is diagnostic, and every outcome is tracked.
              </p>
            </div>
          </div>
        </section>

        <TeamSection />

        {/* FAQ */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">FAQ</p>
            <h2 className="heading-lg mb-12">Frequently asked questions.</h2>
            <div className="flex flex-col gap-0">
              {faqs.map((faq, i) => (
                <div key={i} style={{ padding: "1.75rem 0", borderBottom: "1px solid var(--border)" }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.75rem" }}>{faq.q}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection
          heading="Ready to invest in the thinking behind your results?"
          subheading="Let's talk about what your team needs."
          primaryHref="https://calendly.com/ingeniusly-team/brain-coach-call"
          primaryLabel="Book a call with a Brain Coach →"
          secondaryHref="https://calendly.com/ingeniusly-team/brain-coach-call"
          secondaryLabel="Speak to a Brain Coach"
        />

      </main>

      <Footer />
    </>
  );
}
