import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TrustedBy from "../components/TrustedBy";
import TeamSection from "../components/TeamSection";
import CtaSection from "../components/CtaSection";
import Marquee from "../components/Marquee";

const testimonials = [
  {
    quote: "This was a great year and it all started with the Inner Genius Assessment. The clarity I got was a key catalyst which informed my life and career decisions and set me up on a path to becoming a better and more successful version of myself.",
    name: "Chiraag Swaly",
    role: "Learning Design Professional",
    about: "About the Inner Genius Assessment"
  },
  {
    quote: "I thought I was organised, but I now know that I was far from it! I am able to do in 4 days what I used to do in 5. And this means not only more revenue but also more undisturbed time with my children.",
    name: "Bassanti Pathak",
    role: "Business Owner",
    about: "About the Genius Unlocked Bootcamp"
  },
  {
    quote: "I knew I had to say \"no\" when needed but couldn't bring myself to do it. Now I can confidently do it and the techniques learned have been a game changer for me. I have created 30–50% additional capacity each week, and I now handle ~25% more client projects per month without working overtime.",
    name: "Isaac Aryee",
    role: "Business Owner",
    about: "About the Journey"
  },
  {
    quote: "With my knowledge of neuroscience, I went into their assessment and bootcamp with very high expectations, and they were all surpassed. I loved meeting new people and have never enjoyed working in a team more than I did over the weekend of the bootcamp.",
    name: "Nick Hughes",
    role: "Business Owner — Accountancy",
    about: "About the Journey"
  }
];

export default function AboutUs() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <h1 className="heading-xl mb-6">
              We believe every brain is capable of more than it&apos;s currently doing.
            </h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "600px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              inGeniusly exists to give people the tools, the map, and the guidance to find out how much more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="/inner-genius-assessment" className="btn-primary">Book your Inner Genius Assessment</a>
              <a href="#meet-the-team" className="btn-outline">Meet the team ↓</a>
            </div>
          </div>
        </section>

        <TrustedBy />

        {/* The Origin */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">The origin</p>
            <h2 className="heading-lg mb-12">Where it started</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  inGeniusly was founded by Giulia Remondino after years of watching capable, driven people hit the same invisible walls — not because they lacked intelligence or effort, but because nobody had ever taught them how their brain actually works.
                </p>
                <p className="mb-5">
                  At school, we learn subjects. At work, we learn processes. But the instrument behind everything — the brain itself — is left to figure itself out.
                </p>
                <p>
                  That gap is what inGeniusly was built to close. Founded in London in 2016, inGeniusly has since trained thousands of people across the UK, US, Ghana, Nigeria, Spain, Italy, and Jordan — from students navigating their futures to senior executives navigating an AI-reshaped world.
                </p>
              </div>
              <div style={{ borderLeft: "3px solid var(--accent-green)", paddingLeft: "2.5rem" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "1.2rem", fontStyle: "italic", color: "var(--text)", lineHeight: "1.9" }}>
                  The core belief has never changed: cognitive skills are trainable. And when the right ones are developed, in the right order, everything built on top of them gets stronger.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What we do */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What we do</p>
            <h2 className="heading-lg mb-10">What we actually do</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  We train cognitive skills — the 12 specific, measurable abilities that determine how you focus, learn, decide, and communicate.
                </p>
                <p className="mb-5">
                  These skills aren&apos;t fixed. They&apos;re not personality traits. They compound over time when trained deliberately, and they interact — which means developing the right one first creates a domino effect across the others.
                </p>
                <p className="mb-8">
                  Every person who comes to inGeniusly starts with a precise map of how their brain currently works.
                </p>
                <p>
                  From there, the journey is tailored around them — not a template, not a course catalogue, but a structured system built around their brain&apos;s specific needs and goals.
                </p>
              </div>
              <div>
                <a href="/inner-genius-assessment" className="btn-primary">
                  ★ In 2 months, unlock your primary brain superpower
                </a>
              </div>
            </div>
          </div>
        </section>

        <Marquee text="What's missing is not effort, but clarity and strategy." />

        {/* How we work */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">How we work</p>
            <h2 className="heading-lg mb-16">
              A system built around{" "}
              <span style={{ fontStyle: "italic", color: "var(--accent-green)" }}>your brain</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                { title: "We start specifically from you", body: "Every journey begins with the Inner Genius Assessment — a 1:1 session that maps your brain, identifies your cognitive strengths and gaps, and builds a clear roadmap around you. Your brain needs to be understood; a one-size-fits-all programme would never cut it." },
                { title: "We develop skills, not just knowledge", body: "Knowing something and being able to do it are two very different things. Our programmes are built on deliberate practice, so what you learn becomes something you can actually use — even under pressure, whenever it counts. It will become second nature." },
                { title: "We make it genuinely fun", body: "Cognitive development happens through curiosity, experimentation, and play — at any age. Learning at inGeniusly is stimulating because that's how real change sticks. Whether you are taking group training or 1:1 coaching, you are not only going to learn a lot, but do so while having a great time." },
                { title: "We walk alongside you", body: "A one-day workshop can be impactful but changes little. Real growth takes time, repetition, and feedback — that's how our brain works. Dedicated mentors know your brain, track your progress, and adapt as you grow. Our goal: make yourself independent, with skills that become second nature in as few sessions as needed." }
              ].map((item, i) => (
                <div key={i} style={{ padding: "2rem", borderLeft: "3px solid var(--accent-green)" }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text)" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What clients say</p>
            <div className="flex flex-col gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="card" style={{ padding: "2rem 2.5rem" }}>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.72rem", color: "var(--accent-blue)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "1rem" }}>{t.about}</p>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8", color: "var(--text)", marginBottom: "1.25rem" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "var(--accent-blue)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{t.name}</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <div id="meet-the-team">
          <TeamSection />
        </div>

        <CtaSection useLink />

      </main>

      <Footer />
    </>
  );
}
