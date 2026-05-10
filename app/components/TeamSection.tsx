const team = [
  {
    name: "Giulia Remondino",
    role: "Co-Founder",
    tags: ["TEDx coach", "In person training in 6 countries", "Author: Genius by Choice", "15+ years"],
    bio: "Cognitive performance expert, TEDx speaker, and author of Genius by Choice. Giulia has trained thousands of people in person across 6 countries and built the inGeniusly methodology over 15 years of hands-on work with professionals, business owners, and students."
  },
  {
    name: "Yaw Adom",
    role: "Co-Founder",
    tags: ["Goldman Sachs", "8+ years", "London and Accra", "Corporate and teams"],
    bio: "Former Goldman Sachs analyst turned cognitive performance trainer, eight years training professionals globally. Yaw started in London, and later expanded inGeniusly into Ghana, combining his corporate expertise with methods that help teams thrive with less stress."
  }
];

export default function TeamSection() {
  return (
    <section style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="max-w-6xl mx-auto px-6 py-24 md:py-32">
        <p className="section-label mb-6">Our people</p>
        <h2 className="heading-lg mb-16">The people behind inGeniusly</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {team.map((person) => (
            <div key={person.name} className="card" style={{ padding: "2.5rem" }}>
              <p style={{ fontFamily: "Georgia, serif", fontSize: "1.4rem", marginBottom: "0.25rem", color: "var(--text)" }}>{person.name}</p>
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.78rem", color: "var(--accent-green)", textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600, marginBottom: "1.5rem" }}>{person.role}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {person.tags.map((tag) => (
                  <span key={tag} style={{
                    fontFamily: "Helvetica Neue, sans-serif",
                    fontSize: "0.72rem",
                    padding: "0.3rem 0.75rem",
                    background: "var(--bg-muted)",
                    border: "1px solid var(--border)",
                    borderRadius: "2px",
                    color: "var(--text-muted)",
                    letterSpacing: "0.03em"
                  }}>{tag}</span>
                ))}
              </div>
              <p style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.9rem", color: "var(--text-muted)", lineHeight: "1.8" }}>{person.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
