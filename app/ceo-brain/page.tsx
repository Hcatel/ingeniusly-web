import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrustedBy from "../components/TrustedBy";
import CtaSection from "../components/CtaSection";

const cycleIncludes = [
  { num: "01", title: "Weekly 1:1 mentoring session", body: "Each session is built around you: your business, your challenges, the skills you are training this cycle. Like having a personal trainer for your brain rather than a generic coaching call." },
  { num: "02", title: "Personalised video curriculum", body: "Pre-recorded modules specific to your cycle's skill, selected and sequenced based on your IGA results. What you watch, and in what order, is built for your brain." },
  { num: "03", title: "Monthly group Booster session", body: "A live training session with other entrepreneurs on the Journey. Shared learning, different perspectives, and the kind of accountability that only comes from a room where everyone is doing serious work." },
  { num: "04", title: "inGenius Gym community", body: "Access to the community between sessions, for reflection, questions, and peer support that keeps momentum going between cycles. On Circle. And live dinners for those in London." },
  { num: "05", title: "Milestone reviews", body: "At the end of each Cycle, we step back and measure your progress through an objective assessment — so we can check how the skill has developed and where the business has moved as a result." }
];

const testimonials = [
  { quote: "I used to wake up at 3am worried about all the things I had to do. Now I don't anymore. I am relaxed and I know I have the systems in place to handle everything.", name: "Tembi Hlalakuhle", role: "Health & Regulation" },
  { quote: "I thought I was organised, but I now know that I was far from it! I am able to do in 4 days what I used to do in 5. And this means not only more revenue but also more undisturbed time with my children.", name: "Nick Hughes", role: "Accountancy" },
  { quote: "I have saved £50k in a negotiation by noticing a detail no one else had spotted.", name: "Gurmel Singh", role: "Compliance" },
  { quote: "I managed to bring in more clients and generate a revenue of around $200,000 in just a week, without even working more hours than normal.", name: "Edwin Moreno", role: "Insurance" }
];

export default function CeoBrain() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">CEO Brain</p>
            <h1 className="heading-xl mb-2">One superpower.</h1>
            <h1 className="heading-xl mb-2">Two months.</h1>
            <h1 className="heading-xl mb-10" style={{ color: "var(--accent-green)" }}>Built around your brain.</h1>
            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", fontStyle: "italic", color: "var(--text-muted)", maxWidth: "580px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              The CEO Brain is a 1:1 cognitive training programme for business owners and CEOs who know their brain is the real lever for growth.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/inner-genius-assessment" className="btn-primary">Book your Inner Genius Assessment</Link>
              <a href="#how-it-works" className="btn-outline">Find out how it works ↓</a>
            </div>
          </div>
        </section>

        <TrustedBy />

        {/* Context */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">You have built something real. The business is growing, the team is there, the strategy makes sense on paper. But somewhere in the daily reality of running it all, decisions take longer than they should. Energy gets spent on the wrong things. You end up working harder to compensate for a brain that nobody ever actually trained.</p>
                <p className="mb-5">Most business owners treat performance as an external problem: the wrong tools, the wrong team, the wrong market.</p>
                <p>Very few look at what is actually running the show: how they process information, how they decide, how they focus, how they lead when the pressure is high.</p>
              </div>
              <div style={{ borderLeft: "3px solid var(--accent-green)", paddingLeft: "2.5rem" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", fontStyle: "italic", color: "var(--text)", lineHeight: "1.9" }}>
                  The CEO Brain programme enhances the cognitive skills that determine how well you think, how fast you learn, and how clearly you act.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What the journey is</p>
            <h2 className="heading-lg mb-6">How it works</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", maxWidth: "640px", lineHeight: "1.8", marginBottom: "3rem" }}>
              After completing your Inner Genius Assessment, you begin a series of 2-month cycles, each dedicated to one main cognitive skill identified as a strategic priority for your brain and your business. You work directly with a Brain Mentor in weekly 1:1 sessions, supported by a personalised video curriculum and a community of entrepreneurs doing the same work.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { step: "1", title: "Inner Genius Assessment", label: "Start here.", body: "A full cognitive diagnostic. You leave with a clear picture of your 12 skills, which superpowers to prioritise for your business, and exactly where to start." },
                { step: "2", title: "Cycle 1 (2 months)", label: null, body: "Weekly 1:1 sessions structured around your brain map + a video curriculum built around your skill + online group Booster Sessions. You apply what you learn directly in your business, from the first week." },
                { step: "3", title: "Cycle 2 and beyond", label: null, body: "Each cycle builds on the last. Skills compound. The business impact compounds with them. Most popular cycle choice is 2." }
              ].map((item) => (
                <div key={item.step} className="card" style={{ borderTop: "3px solid var(--accent-green)" }}>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--border)", lineHeight: 1, marginBottom: "1.25rem" }}>{item.step}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.5rem" }}>{item.title}</h3>
                  {item.label && <p style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "var(--accent-green)", fontSize: "0.9rem", marginBottom: "0.75rem" }}>{item.label}</p>}
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>

            <div className="card mt-8" style={{ borderLeft: "4px solid var(--accent-yellow)", padding: "1.75rem 2rem" }}>
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.5rem" }}>★ Optional add-on</p>
              <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: "0.75rem" }}>The Genius Unlocked Bootcamp</h3>
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>
                A 3-day intensive that strengthens the cognitive foundations sitting underneath everything else: Focus, Critical Thinking, Lateral Thinking, Problem Solving, Attention to Detail. It runs twice a year and is designed to slot in before, during or alongside your cycles. Most clients do it. It is not compulsory, but it changes the pace of everything.
              </p>
            </div>
          </div>
        </section>

        {/* What's in each cycle */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Cycles</p>
            <h2 className="heading-lg mb-16">What&apos;s in each cycle</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {cycleIncludes.map((item) => (
                <div key={item.num} className="card">
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "0.75rem" }}>{item.num}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.75rem" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What changes</p>
            <h2 className="heading-lg mb-4">Real results, in their own words.</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", color: "var(--text-muted)", marginBottom: "3rem", fontSize: "0.9rem" }}>These are not projected outcomes.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="card">
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8", color: "var(--text)", marginBottom: "1.25rem" }}>&ldquo;{t.quote}&rdquo;</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "var(--accent-blue)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{t.name}</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.role}</p>
                </div>
              ))}
            </div>
            <div className="card mt-8" style={{ padding: "2rem 2.5rem", background: "var(--text)", color: "var(--bg)" }}>
              <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8" }}>
                &ldquo;Business owners are surrounded by advice about strategy, systems, and tools. What I rarely see addressed is the quality of thinking behind all of it. That is what we work on here. When the thinking improves, everything else follows: the decisions, the time, the results.&rdquo;
              </p>
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.82rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", marginTop: "1rem", color: "var(--accent-yellow)" }}>Giulia Remondino — Founder of inGeniusly</p>
            </div>
          </div>
        </section>

        {/* Investment */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Investment</p>
            <h2 className="heading-lg mb-16">The investment</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card">
                <p style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--text)", marginBottom: "0.5rem" }}>£5,000</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Each Cycle</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7" }}>2 months of 1:1 mentoring and coaching, personalised video curriculum, monthly Booster sessions, Gym community access, Milestone Review</p>
              </div>
              <div className="card">
                <p style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--text)", marginBottom: "0.5rem" }}>£1,500</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 700, color: "var(--text)", marginBottom: "0.75rem" }}>Bootcamp</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7" }}>3-day intensive on the 5 foundational cognitive skills</p>
              </div>
              <div className="card" style={{ borderColor: "var(--accent-green)" }}>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.72rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "0.75rem" }}>★ Best value</p>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--text)", marginBottom: "0.5rem" }}>£6,500</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7" }}>1 Cycle + Bootcamp — and your second cycle is included.<br /><strong style={{ color: "var(--text)" }}>Total: 2 Cycles (4 months) + Bootcamp</strong></p>
              </div>
            </div>
          </div>
        </section>

        {/* Who it's for */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Who it is for</p>
            <h2 className="heading-lg mb-8">Who the CEO Brain is for</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", maxWidth: "680px", lineHeight: "1.9" }}>
              The CEO Brain is for business owners and CEOs who are already performing well and want to perform at a different level. People who have tried the productivity tools and the time management frameworks, and know the issue runs deeper than that. People who are willing to invest in their brain the way they would invest in any other part of the business — with seriousness, and with patience.
            </p>
          </div>
        </section>

        {/* How to start */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">How to start</p>
            <h2 className="heading-lg mb-16">Where to begin</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: "1", title: "Book your Inner Genius Assessment", body: "A 1:1 session that maps your cognitive profile and tells you exactly which skill to start with." },
                { step: "2", title: "Meet your Brain Coach", body: "Your IGA results include a personalised roadmap. We discuss it together and confirm your first cycle." },
                { step: "3", title: "Begin", body: "Your first 1:1 session is typically within 7 days of completing the IGA. No long onboarding. No waiting." }
              ].map((item) => (
                <div key={item.step} style={{ borderTop: "2px solid var(--accent-green)", paddingTop: "1.75rem" }}>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "2.5rem", color: "var(--border)", lineHeight: 1, marginBottom: "1rem" }}>{item.step}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.75rem" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4 mt-12">
              <Link href="/inner-genius-assessment" className="btn-primary">Book your Inner Genius Assessment</Link>
              <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-outline">Have a question first? Get in touch</a>
            </div>
          </div>
        </section>

        <CtaSection useLink />

      </main>

      <Footer />
    </>
  );
}
