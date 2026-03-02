import React from "react";

export default function NavHeader({
  dark,
  setDark,
  lang,
  setLang,
  c,
  BLUE,
  EUStars,
  t,
  LANGS,
  T,
}) {
  return (
    <nav
      className="topbar"
      style={{
        position: "sticky",
        top: 0,
        zIndex: 200,
        background: dark ? "rgba(15,18,25,0.96)" : "rgba(238,240,245,0.96)",
        backdropFilter: "blur(18px)",
        borderBottom: `1px solid ${c.border}`,
        padding: "10px 22px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        transition: "background 0.3s",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 11 }}>
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: "50%",
            background: BLUE,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <EUStars size={18} count={8} />
        </div>
        <div>
          <div
            style={{
              fontSize: "0.55rem",
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              color: c.textFaint,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {t.portfolio}
          </div>
          <div
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              color: c.text,
              marginTop: 1,
              lineHeight: 1,
            }}
          >
            Sinyo Gamma Timisela
          </div>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {/* Language switcher */}
        <div
          style={{
            display: "flex",
            gap: 4,
            background: c.sidebar,
            border: `1px solid ${c.border}`,
            borderRadius: 7,
            padding: 3,
          }}
        >
          {LANGS.map((l) => (
            <button
              key={l}
              className="lang-btn"
              onClick={() => setLang(l)}
              style={{
                background: lang === l ? BLUE : "transparent",
                color: lang === l ? "#fff" : c.textSub,
              }}
            >
              {T[l].lang}
            </button>
          ))}
        </div>

        {/* Dark toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span
            style={{
              fontSize: "0.6rem",
              color: c.textFaint,
              fontFamily: "'JetBrains Mono', monospace",
            }}
          >
            {dark ? t.nav.dark : t.nav.light}
          </span>
          <button
            onClick={() => setDark(!dark)}
            aria-label="Toggle dark mode"
            style={{
              width: 42,
              height: 22,
              borderRadius: 11,
              border: "none",
              background: dark ? BLUE : c.barBg,
              cursor: "pointer",
              position: "relative",
              transition: "background 0.3s",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                position: "absolute",
                top: 2,
                left: dark ? 21 : 2,
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: dark ? "#fff" : BLUE,
                transition: "left 0.3s",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
              }}
            >
              {dark ? "☀" : "☾"}
            </div>
          </button>
        </div>
      </div>
    </nav>
  );
}
