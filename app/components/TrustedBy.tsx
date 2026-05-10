export default function TrustedBy() {
  const logos = ["Goldman Sachs", "Bloomberg", "HEC Paris", "Ashesi University", "University of East Anglia"];
  return (
    <div style={{ borderBottom: "1px solid var(--border)" }}>
      <div className="max-w-6xl mx-auto px-6 py-10">
        <p className="section-label text-center mb-8">Trusted by</p>
        <div className="flex flex-wrap justify-center gap-8 items-center">
          {logos.map((name) => (
            <span key={name} style={{ fontFamily: "Helvetica Neue, sans-serif", fontSize: "0.85rem", color: "var(--text-muted)", letterSpacing: "0.04em", fontWeight: 500 }}>
              {name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
