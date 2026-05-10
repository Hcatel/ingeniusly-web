import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import CtaSection from "../components/CtaSection";

const primeStages = [
  { num: "01", letter: "P", title: "Prepare", body: "Develop a growth mindset that empowers you to tackle challenges with confidence, maximise your productivity through efficient time management, and boost your discipline to keep you focused on your goals." },
  { num: "02", letter: "R", title: "Read", body: "Double your reading speed, sharpen your focus, and master the strategy behind effective reading. These essential skills will save you time, improve your efficiency, and elevate your grasp of any material." },
  { num: "03", letter: "I", title: "Internalise", body: "Enhancing your understanding, refining your note-taking, and organizing your thoughts with clarity will boost your effectiveness, help you retain and apply information better, and transform the way you acquire new concepts." },
  { num: "04", letter: "M", title: "Memorise", body: "Learn how to retain complex information, memorise foreign languages, numbers, abstract concepts, and lists, and anchor knowledge in your long-term memory to keep it accessible whenever you need it." },
  { num: "05", letter: "E", title: "Express", body: "Learn to manage your nerves under pressure, excel in exams, and enhance your ability to express what you've learned with clarity. These techniques will empower you to succeed and communicate your knowledge effectively." }
];

const testimonials = [
  { quote: "The results have been across the board. I used mind maps and the memory palace to write my essays faster and hold onto the concepts through to the end. I memorised the first 50 digits of pi in 10 minutes, which felt like a proper test of the method. My note-taking has completely changed, and I now feel equipped to do well in my assessments — rather than just hoping I can retain enough.", name: "Warren Brown", role: "University Student" },
  { quote: "I came to the module during my final year of law undergraduate studies — high stakes timing. The techniques helped me prepare effectively for my final exams, and the results followed. The insight that has stayed with me most is this: the fear I had around certain tasks was almost entirely a product of poor planning. With the right approach in place, those tasks became manageable.", name: "Ruby Agyemang-Dwomoh", role: "Law Student" },
  { quote: "I was barely taking in information from my university lectures and had no structure in how I studied. The change has been dramatic. I can now recall lecture content and explain topics coherently. I've also found myself more engaged in lectures themselves — the techniques have sparked genuine interest rather than just passive attendance.", name: "Muqtadir Ali", role: "Telecoms Engineer (studying alongside work)" },
  { quote: "I disliked presentations because of the attention they put on me — managing that anxiety was my biggest challenge. I delivered a presentation to an unfamiliar audience and kept them engaged throughout. The shift in self-perception has been the most significant result: I used to believe I was bad at presenting. I now believe I have a genuine knack for it.", name: "Afif Ibrahim Kwame Kyeretwie Jawhary", role: "Student" }
];

export default function IngeniusStudents() {
  return (
    <>
      <Navbar />

      <main style={{ paddingTop: "64px" }}>

        {/* Hero */}
        <section style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-28 md:py-36">
            <p className="section-label mb-6">inGenius Students</p>
            <h1 className="heading-xl mb-4">It all starts from your brain.</h1>
            <h2 className="heading-lg mb-10" style={{ color: "var(--accent-blue)" }}>To improve your academic results.</h2>
            <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "1rem", color: "var(--text-muted)", maxWidth: "580px", lineHeight: "1.8", marginBottom: "2.5rem" }}>
              In order to succeed academically, it is paramount to master the ability to learn. Learning how to learn is never taught at school — but it can be.
            </p>
            <a href="https://calendly.com/ingeniusly-team/brain-coach-call" target="_blank" rel="noreferrer" className="btn-primary">Talk with a brain expert today</a>
          </div>
        </section>

        {/* Intro */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.95rem", color: "var(--text-muted)", lineHeight: "1.9" }}>
                <p className="mb-5">
                  If you don&apos;t possess the necessary skills to absorb large amounts of knowledge efficiently and be able to apply it, it&apos;s incredibly difficult to succeed and attain the success you desire.
                </p>
                <p className="mb-5">
                  Regardless of the subject of study, learning must go through five stages: acquiring information from external sources, processing it inside our brains, retaining what we need and then using that information.
                </p>
              </div>
              <div style={{ borderLeft: "3px solid var(--accent-blue)", paddingLeft: "2.5rem" }}>
                <p style={{ fontFamily: "Georgia, serif", fontSize: "1.2rem", fontStyle: "italic", color: "var(--text)", lineHeight: "1.9" }}>
                  Welcome to the Genius PRIME Method.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">What we offer</p>
            <h2 className="heading-lg mb-16">Your journey to Excellence, step by step</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { num: "01", title: "Inner Genius Student Assessment", label: "Start here.", body: "A 1:1 session with a Brain Coach that maps exactly how your brain works, your strengths, your gaps, and your clearest path forward." },
                { num: "02", title: "PRIME Bootcamp", label: null, body: "This 3-day experience will lay the foundation for your mastery of the PRIME method. Having fun while learning is fundamental — get ready to have an amazing time while working on improving your focus, reading faster, enhancing information processing, boosting your memory, and so much more." },
                { num: "03", title: "PRIME Modules", label: null, body: "With the support of your personal Mentor, you will learn how to personalise each learning technique based on your unique cognitive profile and your goals. This will help you to reach a level of mastery at learning — the most important skill to help you achieve your most ambitious goals." }
              ].map((item) => (
                <div key={item.num} className="card">
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.75rem", color: "var(--accent-blue)", fontWeight: 700, letterSpacing: "0.1em", marginBottom: "0.75rem" }}>{item.num}</p>
                  <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: "0.5rem" }}>{item.title}</h3>
                  {item.label && <p style={{ fontFamily: "Georgia, serif", fontStyle: "italic", color: "var(--accent-blue)", fontSize: "0.9rem", marginBottom: "0.75rem" }}>{item.label}</p>}
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.88rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PRIME stages */}
        <section style={{ borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-6">Genius prime method</p>
            <h2 className="heading-lg mb-4">What are the stages you need to master when learning?</h2>
            <div className="flex flex-col gap-0 mt-12">
              {primeStages.map((stage) => (
                <div key={stage.num} style={{ display: "flex", gap: "2rem", alignItems: "flex-start", padding: "2rem 0", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ minWidth: "56px", height: "56px", background: "var(--accent-blue)", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "2px", flexShrink: 0 }}>
                    <span style={{ fontFamily: "Georgia, serif", fontSize: "1.5rem", color: "#fff", fontWeight: 400 }}>{stage.letter}</span>
                  </div>
                  <div>
                    <h3 style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", marginBottom: "0.5rem" }}>{stage.title}</h3>
                    <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{stage.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student testimonials */}
        <section style={{ background: "var(--bg-muted)", borderBottom: "1px solid var(--border)" }}>
          <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
            <p className="section-label mb-12">What students say</p>
            <div className="flex flex-col gap-6">
              {testimonials.map((t, i) => (
                <div key={i} className="card" style={{ padding: "2rem 2.5rem" }}>
                  <p style={{ fontFamily: "Georgia, serif", fontSize: "1.05rem", fontStyle: "italic", lineHeight: "1.8", color: "var(--text)", marginBottom: "1.25rem" }}>&ldquo;{t.quote}&rdquo;</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", fontWeight: 600, color: "var(--accent-blue)", textTransform: "uppercase", letterSpacing: "0.05em" }}>— {t.name}</p>
                  <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.8rem", color: "var(--text-muted)" }}>{t.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <CtaSection
          heading="Your brain is your greatest asset."
          subheading="Has anybody taught you how to rewire it?"
          primaryHref="https://calendly.com/ingeniusly-team/brain-coach-call"
          primaryLabel="Talk with a brain expert today"
          secondaryHref="https://calendly.com/ingeniusly-team/brain-coach-call"
          secondaryLabel="Speak to a Brain Coach"
        />

      </main>

      <Footer />
    </>
  );
}
