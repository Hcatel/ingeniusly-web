export default function Marquee({ text }: { text: string }) {
  const repeated = Array(6).fill(text + " 〰️ ").join("");
  return (
    <div style={{ background: "var(--accent-yellow)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", overflow: "hidden", padding: "1.1rem 0" }}>
      <div className="marquee-track" style={{ display: "flex", whiteSpace: "nowrap", width: "max-content" }}>
        <span style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", paddingRight: "2rem" }}>{repeated}</span>
        <span style={{ fontFamily: "Georgia, serif", fontSize: "1.1rem", color: "var(--text)", paddingRight: "2rem" }}>{repeated}</span>
      </div>
    </div>
  );
}
