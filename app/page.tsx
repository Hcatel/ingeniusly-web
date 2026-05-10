import Link from "next/link";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TrustedBy from "./components/TrustedBy";
import Marquee from "./components/Marquee";

export default function Home() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">In 2 months</p>
            <h1 className="heading-xl mb-4">
              unlock your
            </h1>
            <h1 className="heading-xl mb-10" style={{ color: "var(--accent-green)", WebkitTextStroke: "unset" }}>
              brain superpower
            </h1>
            <p className="heading-md mb-4" style={{ color: "var(--text-muted)", maxWidth: "520px" }}>
              It all starts from your brain.
            </p>
            <p className="mb-12" style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "480px" }}>
              Think better. Work better. Interact better.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://calendly.com/ingeniusly-team/200-inner-genius-assessment" target="_blank" rel="noreferrer" className="btn-primary">
                Book your Inner Genius Assessment
              </a>
              <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-outline">
                Talk with a brain expert today
              </a>
            </div>
          </div>
        </section>

        {/* Trusted by */}
        <TrustedBy />

        {/* Brain is greatest asset */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-8">4 superpowers. 12 skills</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="heading-lg mb-6">
                  Your brain is your greatest asset.
                </h2>
                <h2 className="heading-lg" style={{ fontStyle: "italic" }}>
                  Has anybody taught you how to{" "}
                  <span style={{ color: "var(--accent-green)", fontStyle: "italic" }}>rewire</span>{" "}
                  it?
                </h2>
              </div>
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", color: "var(--text-muted)", lineHeight: "1.8", fontSize: "1rem" }}>
                <p className="mb-6">
                  You spent years in education learning <em>what</em> to think. But the instrument doing all the thinking? Left to figure itself out.
                </p>
                <p className="mb-6">
                  The result is that most of us are running on autopilot, capable of far more than we&apos;re currently accessing — and with less stress. The way you focus, decide, learn, and problem-solve are trainable cognitive skills.
                </p>
                <p className="mb-8">
                  Your brain has four superpowers. Train them deliberately, from the inside out, and everything changes.
                </p>
                <p className="mb-10" style={{ color: "var(--text)", fontStyle: "italic" }}>
                  inGeniusly gives you the system to switch your brain superpowers on, starting from a precise, tailored map of how your brain works right now.
                </p>
                <a href="https://calendly.com/ingeniusly-team/200-inner-genius-assessment" target="_blank" rel="noreferrer" className="btn-primary">
                  ★ In 2 months, unlock your primary brain superpower
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What we offer</p>
            <h2 className="heading-lg mb-16">Your journey, step by step</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Service 1 */}
              <div className="card">
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "1rem" }}>01</p>
                <h3 className="heading-md mb-2">Inner Genius Assessment</h3>
                <p style={{ fontStyle: "italic", color: "var(--accent-green)", fontFamily: "Georgia, serif", marginBottom: "1.5rem", fontSize: "1rem" }}>Start here.</p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                  A 1:1 session with a Brain Coach that maps exactly how your brain works, your strengths, your gaps, and your clearest path forward.
                </p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text)", marginBottom: "1.5rem" }}>£200</p>
                <Link href="/inner-genius-assessment" className="btn-outline" style={{ fontSize: "0.85rem", padding: "0.65rem 1.2rem" }}>
                  Learn more →
                </Link>
              </div>

              {/* Service 2 */}
              <div className="card">
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "1rem" }}>02</p>
                <h3 className="heading-md mb-4">Genius Unlocked Bootcamp</h3>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                  2.5 days of immersive cognitive training. Remove the mental rust, build the foundations, and shift from overwhelmed to intentional.
                </p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.1rem", fontWeight: 600, color: "var(--text)", marginBottom: "1.5rem" }}>£1,500</p>
                <a href="https://calendly.com/ingeniusly-team/clarity-call-bootcamp" target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: "0.85rem", padding: "0.65rem 1.2rem" }}>
                  Book a clarity call →
                </a>
              </div>

              {/* Service 3 */}
              <div className="card">
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "1rem" }}>03</p>
                <h3 className="heading-md mb-4">Cognitive Skills Cycles</h3>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                  Weekly 1:1 mentoring, structured around your brain map. A personalised e-learning platform. Unblock one skill at a time, compounding over months until your superpowers become second nature.
                </p>
                <a href="https://calendly.com/ingeniusly-team/clarity-call-cognitive-skill" target="_blank" rel="noreferrer" className="btn-outline" style={{ fontSize: "0.85rem", padding: "0.65rem 1.2rem" }}>
                  Explore cycles →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Marquee */}
        <Marquee text="Your brain is your most powerful asset. We help you train it." />

        {/* Who it's for */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Who it&apos;s for</p>
            <h2 className="heading-lg mb-16">
              Built for people{" "}
              <span style={{ fontStyle: "italic", color: "var(--accent-green)" }}>who want more</span>{" "}
              from their brain
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-px" style={{ background: "var(--border)" }}>
              {[
                {
                  num: "01",
                  title: "Business owners",
                  body: "You're running the show, and your brain is the engine behind every call you make. When focus slips and decisions pile up, you become the bottleneck. Train your brain, and",
                  highlight: "your business grows",
                  end: "with it.",
                  quote: "\"I'm busy, but not sure I'm moving in the right direction.\""
                },
                {
                  num: "02",
                  title: "Professionals",
                  body: "You're ambitious, capable, and under pressure. You want to",
                  highlight: "think faster",
                  end: ", communicate better, and make sharper decisions — without burning out. Your brain can get you there.",
                  quote: "\"I know I'm capable of more, but something keeps getting in the way.\""
                },
                {
                  num: "03",
                  title: "Future-ready thinkers",
                  body: "AI is reshaping everything, fast. The people who stay",
                  highlight: "irreplaceable",
                  end: " — whether student or professional — are those who develop the skills AI can't replicate. That starts with your brain.",
                  quote: "\"I want to work with AI, not be overtaken by it.\""
                }
              ].map((item) => (
                <div key={item.num} style={{ background: "var(--bg)", padding: "2.5rem" }}>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "1.25rem" }}>{item.num}</p>
                  <h3 className="heading-md mb-4">{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "1.5rem" }}>
                    {item.body} <span style={{ color: "var(--accent-green)", fontStyle: "italic" }}>{item.highlight}</span>{item.end}
                  </p>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "0.9rem", fontStyle: "italic", color: "var(--text-muted)", borderLeft: "2px solid var(--accent-green)", paddingLeft: "1rem" }}>
                    {item.quote}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why inGeniusly */}
        <section id="about" style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Why inGeniusly</p>
            <h2 className="heading-lg mb-16">
              A system built around{" "}
              <span style={{ fontStyle: "italic", color: "var(--accent-green)" }}>your brain</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {[
                {
                  title: "We start specifically from you",
                  body: "Every journey begins with the Inner Genius Assessment — a 1:1 session that maps your brain, identifies your cognitive strengths and gaps, and builds a clear roadmap around you. Your brain needs to be understood; a one-size-fits-all programme would never cut it."
                },
                {
                  title: "We develop skills, not just knowledge",
                  body: "Knowing something and being able to do it are two very different things. Our programmes are built on deliberate practice, so what you learn becomes something you can actually use — even under pressure, whenever it counts. It will become second nature."
                },
                {
                  title: "We make it genuinely fun",
                  body: "Cognitive development happens through curiosity, experimentation, and play — at any age. Learning at inGeniusly is stimulating because that's how real change sticks. You are not only going to learn a lot, but do so while having a great time."
                },
                {
                  title: "We walk alongside you",
                  body: "A one-day workshop can be impactful but changes little. Real growth takes time, repetition, and feedback — that's how our brain works. Dedicated mentors know your brain, track your progress, and adapt as you grow. Our goal: make yourself independent, with skills that become second nature in as few sessions as needed."
                }
              ].map((item, i) => (
                <div key={i} style={{ padding: "2rem", borderLeft: "3px solid var(--accent-green)" }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", marginBottom: "1rem", color: "var(--text)" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Founder */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Meet the founder</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
              <div>
                <h2 className="heading-lg mb-2">Giulia Remondino</h2>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--accent-green)", letterSpacing: "0.05em", marginBottom: "2rem", textTransform: "uppercase" }}>
                  Founder &amp; Lead Brain Coach
                </p>
                <div style={{ width: "80px", height: "2px", background: "var(--accent-green)", marginBottom: "2rem" }} />
              </div>
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  Cognitive performance expert, TEDx speaker, author of <em>Genius by Choice</em>, and founder of inGeniusly. Giulia has spent years helping professionals and business owners unlock what their brains are truly capable of — through science, structure, and a genuine belief that every brain can grow.
                </p>
                <p className="mb-5">
                  She has served as a TEDx coach, guiding entrepreneurs, professors, and CEOs to deliver compelling talks at HEC Paris Business School, Ashesi University, and the University of East Anglia.
                </p>
                <p>
                  She has trained thousands of individuals in the UK, United States, Ghana, Nigeria, Spain, Italy, and Jordan — and worked with clients from Goldman Sachs, Bloomberg, and beyond.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What clients say</p>
            <h2 className="heading-lg mb-16">Real brains. Real results.</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  quote: "I used to wake up at 3am worried about all the things I had to do. Now I don't anymore. I am relaxed and I know I have the systems in place to handle everything.",
                  name: "Tembi Hlalakuhle",
                  role: "Health & Regulation"
                },
                {
                  quote: "I thought I was organised, but I now know that I was far from it! I am able to do in 4 days what I used to do in 5. And this means not only more revenue but also more undisturbed time with my children.",
                  name: "Nick Hughes",
                  role: "Accountancy"
                },
                {
                  quote: "I have saved £50k in a negotiation by noticing a detail no one else had spotted.",
                  name: "Gurmel Singh",
                  role: "Compliance"
                },
                {
                  quote: "I managed to bring in more clients and generate a revenue of around $200,000 in just a week, without even working more hours than normal.",
                  name: "Edwin Moreno",
                  role: "Insurance"
                }
              ].map((t, i) => (
                <div key={i} className="card">
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8", color: "var(--text)", marginBottom: "1.5rem" }}>
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "var(--accent-blue)", textTransform: "uppercase", letterSpacing: "0.05em" }}>
                    {t.name}
                  </p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>
                    {t.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Where to start */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Not sure where to start?</p>
            <h2 className="heading-lg mb-4">Tell us where you are right now.</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", color: "var(--text-muted)", marginBottom: "3rem", fontSize: "1rem" }}>
              Pick the option that sounds most like you.
            </p>

            <div className="flex flex-col gap-6">
              {[
                {
                  label: "I want more clarity about my brain and where to focus first.",
                  body: "The best place to start is understanding how your brain actually works. The Inner Genius Assessment gives you a full cognitive profile, identifies your strengths and gaps, and creates a personalised roadmap so you know exactly where to focus for maximum impact.",
                  cta: "Book Your Inner Genius Assessment",
                  href: "https://calendly.com/ingeniusly-team/200-inner-genius-assessment"
                },
                {
                  label: "I want to boost my brain and build strong foundations.",
                  body: "The Genius Unlocked Bootcamp is your starting point. Over 2.5 days you will build the cognitive foundations that underpin everything else — focus, critical thinking, lateral thinking, attention to detail, and problem solving. Practical, hands-on, and energising.",
                  cta: "Find Out More About the Bootcamp",
                  href: "https://calendly.com/ingeniusly-team/clarity-call-bootcamp"
                },
                {
                  label: "I already know which skill I want to work on.",
                  body: "Choose from seven Cognitive Skills Cycles, each one a personalised 1:1 mentoring programme focused on mastering one specific skill at a time. Book a call and we will find the best way to get you started.",
                  cta: "Explore the Cognitive Skills Cycles",
                  href: "https://calendly.com/ingeniusly-team/clarity-call-cognitive-skill"
                }
              ].map((item, i) => (
                <div key={i} className="card" style={{ padding: "2rem 2.5rem" }}>
                  <h4 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", fontStyle: "italic", color: "var(--text)", marginBottom: "0.75rem" }}>
                    {item.label}
                  </h4>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8", marginBottom: "1.25rem" }}>
                    {item.body}
                  </p>
                  <a href={item.href} target="_blank" rel="noreferrer" className="btn-primary" style={{ fontSize: "0.85rem", padding: "0.7rem 1.4rem" }}>
                    {item.cta}
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <Marquee text="Your brain is trainable. The question is: where do you start?" />

        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-28 text-center">
            <h2 className="heading-lg mb-6">
              Your brain is trainable.
            </h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "2.5rem" }}>
              The question is: where do you start?
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://calendly.com/ingeniusly-team/200-inner-genius-assessment" target="_blank" rel="noreferrer" className="btn-primary">
                Book your Inner Genius Assessment
              </a>
              <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-outline">
                Talk with a brain expert today
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
