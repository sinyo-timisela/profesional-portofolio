import React from "react";
import { EUStars } from "../../../apps/utils/euStars";

export default function Footer({ c, BLUE, t }) {
  return (
    <div
      style={{
        borderTop: `1px solid ${c.divider}`,
        padding: "13px 2rem",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: 8,
        background: c.sidebar,
        transition: "all 0.3s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <div
          style={{
            width: 20,
            height: 20,
            borderRadius: "50%",
            background: BLUE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <EUStars size={13} count={8} />
        </div>
        <span
          style={{
            fontSize: "0.6rem",
            color: c.textFaint,
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: "0.06em",
          }}
        >
          {t.footer}
        </span>
      </div>
      <span
        style={{
          fontSize: "0.6rem",
          color: c.textFaint,
          fontFamily: "'JetBrains Mono', monospace",
        }}
      >
        {new Date().getFullYear()} · Jayapura, Papua, Indonesia
      </span>
    </div>
  );
}
