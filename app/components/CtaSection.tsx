import Link from "next/link";

interface CtaSectionProps {
  heading?: string;
  subheading?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
  useLink?: boolean;
}

export default function CtaSection({
  heading = "Your brain is your greatest asset.",
  subheading = "Has anybody taught you how to rewire it?",
  primaryHref = "/inner-genius-assessment",
  primaryLabel = "Book your Inner Genius Assessment",
  secondaryHref = "https://calendly.com/ingeniusly-team/brain-coach-call",
  secondaryLabel = "Speak to a Brain Coach",
  useLink = false,
}: CtaSectionProps) {
  return (
    <section style={{ background: "var(--bg-muted)", borderTop: "1px solid var(--border)" }}>
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="heading-lg mb-3">{heading}</h2>
        {subheading && (
          <p style={{ fontFamily: "Georgia, serif", fontSize: "1.15rem", fontStyle: "italic", color: "var(--text-muted)", marginBottom: "2.5rem" }}>
            {subheading}
          </p>
        )}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {useLink ? (
            <Link href={primaryHref} className="btn-primary">{primaryLabel}</Link>
          ) : (
            <a href={primaryHref} target={primaryHref.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="btn-primary">{primaryLabel}</a>
          )}
          <a href={secondaryHref} target="_blank" rel="noreferrer" className="btn-outline">{secondaryLabel}</a>
        </div>
      </div>
    </section>
  );
}
