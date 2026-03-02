import { BLUE } from "../../utils/theme";

export function SideLabel({ c, text }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <div
        style={{ width: 14, height: 3, borderRadius: 2, background: BLUE }}
      />
      <span
        style={{
          fontSize: "0.58rem",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: c.accentLight,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {text}
      </span>
    </div>
  );
}

export function Section({ id, r, fi, c, label, num, children }) {
  return (
    <div id={id} ref={r} style={{ marginBottom: "1.8rem", ...fi }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 12,
        }}
      >
        <span
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "0.54rem",
            color: c.accentLight,
            letterSpacing: "0.14em",
          }}
        >
          {num}
        </span>
        <div
          style={{ width: 3, height: 14, borderRadius: 2, background: BLUE }}
        />
        <span
          style={{
            fontSize: "0.58rem",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: c.accentLight,
            fontFamily: "'JetBrains Mono', monospace",
          }}
        >
          {label}
        </span>
        <div style={{ flex: 1, height: 1, background: c.divider }} />
      </div>
      {children}
    </div>
  );
}

export function Card({ c, children, last }) {
  return (
    <div
      className="entry-card"
      style={{
        background: c.row,
        border: `1.5px solid ${c.cardBorder}`,
        borderRadius: 8,
        padding: "0.9rem 1rem",
        marginBottom: last ? 0 : 8,
        cursor: "default",
      }}
    >
      {children}
    </div>
  );
}

export function Chip({ c, text, mono, accent }) {
  return (
    <span
      style={{
        display: "inline-block",
        padding: "2px 8px",
        borderRadius: 4,
        flexShrink: 0,
        fontSize: "0.6rem",
        fontWeight: accent ? 600 : 400,
        fontFamily: mono ? "'JetBrains Mono', monospace" : "inherit",
        letterSpacing: mono ? "0.04em" : 0,
        background: accent ? c.accentBg : c.tag,
        color: accent ? c.accentLight : c.textSub,
        border: accent ? `1px solid ${BLUE}18` : "none",
      }}
    >
      {text}
    </span>
  );
}
