import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const faqs = [
  {
    q: "When, Where & How Will The Assessment Be Delivered?",
    a: "The Inner Genius Assessment will take place online, at a date and time of your choosing. If you are able to travel to Central London, you could also meet us in person at our office!"
  },
  {
    q: "How Will The Inner Genius Assessment Help Me In Achieving My Goals?",
    a: "Chaos is the enemy of success. Our Inner Genius Assessment will help you create order by understanding where exactly you should focus your efforts if you want to achieve your goals. By analysing your perception, your goals and your objective starting point on the 12 different skills needed to unlock your Inner Genius, we'll provide you with a roadmap so you can discover exactly what skills you need to improve and in what order."
  },
  {
    q: "Can You Give Me An Example?",
    a: "Yes — we can share an example of the report you will receive as part of the experience. It shows how cognitive strengths, imbalances, and skill interactions are mapped and explained. Each Inner Genius Assessment includes both the report and a 1:1 results session, where your map is interpreted in the context of your goals and translated into clear next steps."
  },
  {
    q: "How Do You Differ From Other Similar Courses?",
    a: "What we love about our approach (which we haven't found anywhere else) is the combination of three elements: Analysis allows us to help you work on what you actually need at the core. Enhancement, through a carefully crafted programme, is designed to suit any type of learner. Integration, where a personal Mentor helps you to master each skill and make it your own."
  },
  {
    q: "How Does It Work?",
    a: "Once you enrol in the Inner Genius Assessment, you will get a link to complete a 75-minute online assessment in your own time. Rather than just sending you a report, a Mentor will sit down with you for one hour to walk you through all of your results and answer all the questions you might have."
  },
  {
    q: "Can I Reschedule The Delivery Session If I Am Unable To Attend?",
    a: "Yes, absolutely! You can reschedule the session by clicking the \"Reschedule\" button on your calendar invite."
  }
];

const caseStudies = [
  {
    name: "Nick",
    role: "Founder — Accountancy",
    perceived: "Time Management",
    actual: "Decision Making, Critical Thinking",
    why: "Saying yes to everything kept him firefighting. The schedule wasn't the problem, the decisions feeding it were.",
    result: "\"I now do in 4 days what I used to do in 5.\" Weekends back. Time with family back, earning capacity up."
  },
  {
    name: "Tembi",
    role: "Founder — Health & Regulatory",
    perceived: "Productivity, Time Management",
    actual: "Focus, Lateral Thinking",
    why: "Low focus meant her tools weren't being used. Better lateral thinking would help her adapt when emergencies landed.",
    result: "\"I used to wake up at 3am worried. Now I don't.\" Her business grew while her industry struggled."
  },
  {
    name: "Ed",
    role: "Data Analyst",
    perceived: "Presentation Skills",
    actual: "Focus, Critical Thinking",
    why: "The real gap was emotional regulation under pressure and processing complex information quickly.",
    result: "After years of going for the same promotion unsuccessfully, he was finally offered it. Because he finally worked on the root."
  },
  {
    name: "Rebekka",
    role: "Consultant",
    perceived: "Memory",
    actual: "Focus, Time Management",
    why: "Focus was scattered and time had no structure. She could not reach a calm state, so her memory was being blocked, not lost.",
    result: "Her manager later told her the \"memory course\" had really worked. Memory was never touched."
  }
];

export default function InnerGeniusAssessment() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">Inner Genius Assessment</p>
            <h1 className="heading-xl mb-4">Stop guessing.</h1>
            <h1 className="heading-xl mb-10" style={{ color: "var(--accent-green)" }}>Get a clear map of your brain.</h1>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1.05rem", color: "var(--text-muted)", maxWidth: "560px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              You&apos;re putting in the effort. The missing piece is knowing exactly where it will make the biggest difference.
            </p>
            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", fontStyle: "italic", color: "var(--text)", maxWidth: "560px", marginBottom: "2.5rem" }}>
              The Inner Genius Assessment shows you how your brain works as a system, and which skills — trained first — will unlock everything else.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://calendly.com/ingeniusly-team/200-inner-genius-assessment" target="_blank" rel="noreferrer" className="btn-primary">
                Book your Inner Genius Assessment
              </a>
              <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-outline">
                Speak with a brain coach
              </a>
            </div>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.82rem", color: "var(--text-muted)", marginTop: "1.25rem" }}>
              £200 · Online or in person · CPD certified
            </p>
          </div>
        </section>

        {/* The Problem */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">The problem</p>
            <h2 className="heading-lg mb-4">You are working hard.</h2>
            <h2 className="heading-lg mb-16" style={{ fontStyle: "italic", color: "var(--accent-green)" }}>Your brain deserves a better strategy.</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
                  People come to the Inner Genius Assessment wanting different things:
                </p>
                <div className="flex flex-col gap-4">
                  {[
                    "To do more in less time, without burning out",
                    "To grow their business with more direction",
                    "To think more clearly and decide with more confidence",
                    "To stay sharp and relevant as AI reshapes their world",
                    "To finally understand why certain things feel harder than they should"
                  ].map((item, i) => (
                    <div key={i} className="flex gap-4 items-start">
                      <span style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, minWidth: "1.5rem", paddingTop: "0.1rem" }}>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text)", lineHeight: "1.7" }}>{item}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ borderLeft: "2px solid var(--border)", paddingLeft: "2.5rem" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", fontStyle: "italic", color: "var(--text)", lineHeight: "1.9", marginBottom: "1.5rem" }}>
                  These feel like different problems. At the root, they share the same cause: you&apos;re trying to improve outcomes before you know which levers actually move them.
                </p>
                <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1rem", color: "var(--accent-green)", fontStyle: "italic" }}>
                  The Inner Genius Assessment finds those levers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Brain as a system */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">The brain as a system</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="heading-lg mb-4">Your brain works as a system.</h2>
                <h2 className="heading-lg" style={{ fontStyle: "italic", color: "var(--accent-green)" }}>Most people have never seen the map.</h2>
              </div>
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  Your cognitive skills — how you focus, decide, think, and communicate — don&apos;t work in isolation. They interact. When one is undertrained, several others feel it. When the right one is developed, several others improve alongside it.
                </p>
                <p className="mb-5">
                  Most people can feel the friction: the procrastination, the mental fog, the decisions that take too long. What they can&apos;t see is the source.
                </p>
                <p style={{ fontStyle: "italic", color: "var(--text)" }}>
                  That&apos;s what the Inner Genius Assessment gives you: a precise, personalised picture of how your brain&apos;s skills interact — and which ones, trained first, will create the biggest shift across everything else.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* What's included */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What&apos;s included</p>
            <h2 className="heading-lg mb-4">Everything you get in your assessment</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", color: "var(--text-muted)", marginBottom: "3rem" }}>
              Four components that turn cognitive insight into a plan you can act on today.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  num: "01",
                  title: "A comprehensive cognitive assessment",
                  body: "Covering your brain's 12 core skills: how you focus, how you learn and think, how you make decisions, and how you interact and communicate."
                },
                {
                  num: "02",
                  title: "A 60-min 1:1 session with a Brain Coach",
                  body: "Your results are explained clearly, connected to your real-life goals, and translated into practical next steps. This is where the map becomes a plan."
                },
                {
                  num: "03",
                  title: "Your personalised brain roadmap",
                  body: "You'll know which skill to focus on first, what to leave for later, and how to create a domino effect across your performance."
                },
                {
                  num: "04",
                  title: "A tailored brain exercise to start immediately",
                  body: "Based on your report, you receive a specific exercise designed to begin rewiring the most strategic skill for your brain right now."
                }
              ].map((item) => (
                <div key={item.num} className="card">
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-green)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "1rem" }}>{item.num}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", marginBottom: "0.75rem", color: "var(--text)" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">How it works</p>
            <h2 className="heading-lg mb-16">What happens after you book your session</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: "1",
                  title: "Complete the assessment form",
                  body: "After booking you'll receive your assessment form by email. It takes around 20–30 minutes to complete in your own time."
                },
                {
                  step: "2",
                  title: "Meet your Brain Coach",
                  body: "You'll meet online or in person for a 60-minute results session. Your coach walks you through your profile and roadmap, connects it to your goals, and answers all the questions you have."
                },
                {
                  step: "3",
                  title: "Walk away with your brain map",
                  body: "You leave with your personalised report, your tailored brain exercise, and a clear picture of where to focus first — and why."
                }
              ].map((item) => (
                <div key={item.step} style={{ position: "relative", padding: "2.5rem", borderTop: "2px solid var(--accent-green)" }}>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "3rem", color: "var(--border)", fontWeight: 400, marginBottom: "1.5rem", lineHeight: 1 }}>
                    {item.step}
                  </p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", marginBottom: "1rem", color: "var(--text)" }}>{item.title}</h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Case studies */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">The root cause</p>
            <h2 className="heading-lg mb-4">The map often reveals something you didn&apos;t expect.</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1rem", color: "var(--text-muted)", marginBottom: "3rem", maxWidth: "600px" }}>
              Most people arrive with a clear idea of what they need to fix. The assessment usually tells a different story — and a more useful one.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caseStudies.map((cs, i) => (
                <div key={i} className="card">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: "0.25rem" }}>{cs.name}</p>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.78rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{cs.role}</p>
                    </div>
                  </div>
                  <hr className="divider my-4" />
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>Perceived</p>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text)" }}>{cs.perceived}</p>
                    </div>
                    <div>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.7rem", color: "var(--accent-green)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.4rem" }}>Actual Priority</p>
                      <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text)" }}>{cs.actual}</p>
                    </div>
                  </div>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", lineHeight: "1.7", marginBottom: "1rem" }}>{cs.why}</p>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "0.9rem", fontStyle: "italic", color: "var(--accent-green)", borderLeft: "2px solid var(--accent-green)", paddingLeft: "1rem", lineHeight: "1.7" }}>
                    {cs.result}
                  </p>
                </div>
              ))}
            </div>

            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", color: "var(--text-muted)", marginTop: "3rem", maxWidth: "600px" }}>
              The IGA doesn&apos;t confirm your assumptions. It shows you what&apos;s actually there, and where one well-placed change creates a shift you feel everywhere.
            </p>
          </div>
        </section>

        {/* Is this for you */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Is this for you?</p>
            <h2 className="heading-lg mb-12">This is for you if…</h2>

            <div className="flex flex-col gap-0">
              {[
                "You're tired of trying everything at once and seeing mixed results",
                "You want to work with your brain, not push against it",
                "You want clarity on what will actually move the needle",
                "You're ready to invest in understanding how your brain actually works",
                "You sense something could work better, but can't pinpoint what",
                "You care about long-term growth built on a solid foundation"
              ].map((item, i) => (
                <div key={i} style={{ padding: "1.25rem 0", borderBottom: "1px solid var(--border)", display: "flex", gap: "1.5rem", alignItems: "center" }}>
                  <span style={{ color: "var(--accent-green)", fontSize: "1rem" }}>→</span>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1rem", color: "var(--text)" }}>{item}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-4xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">FAQ</p>
            <h2 className="heading-lg mb-12">Frequently asked questions.</h2>

            <div className="flex flex-col gap-0">
              {faqs.map((faq, i) => (
                <div key={i} style={{ padding: "1.75rem 0", borderBottom: "1px solid var(--border)" }}>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", color: "var(--text)", marginBottom: "0.75rem" }}>
                    {faq.q}
                  </h3>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section>
          <div className="max-w-4xl mx-auto px-6 py-28 text-center">
            <h2 className="heading-lg mb-4">
              Your brain is your greatest asset.
            </h2>
            <p style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", fontStyle: "italic", color: "var(--text-muted)", marginBottom: "2.5rem" }}>
              Has anybody taught you how to rewire it?
            </p>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1rem", color: "var(--text-muted)", marginBottom: "2.5rem" }}>
              The Inner Genius Assessment is where that starts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://calendly.com/ingeniusly-team/200-inner-genius-assessment" target="_blank" rel="noreferrer" className="btn-primary">
                Book your Inner Genius Assessment
              </a>
              <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-outline">
                Speak to a brain coach
              </a>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
