import React from "react";
import PHOTO from "../../../assets/photo.png";
import { getAge } from "../../../apps/utils/getAge";
import { CV } from "../../../apps/utils/datas/cv";
import { theme, BLUE } from "../../../apps/utils/theme";

export default function Hero({ lang, EUStars, t, dark }) {
  const c = theme({ dark, BLUE });
  return (
    <div
      style={{ borderBottom: `1px solid ${c.divider}`, position: "relative" }}
    >
      <div
        style={{
          height: 4,
          background: `linear-gradient(90deg, ${BLUE} 0%, #60a5fa 100%)`,
        }}
      />
      <div style={{ display: "flex", alignItems: "stretch", minHeight: 240 }}>
        {/* LEFT — konten */}
        <div
          style={{
            flex: 1,
            minWidth: 0,
            padding: "1.8rem 2rem 1.6rem",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                background: c.accentBg,
                border: `1px solid ${BLUE}1a`,
                borderRadius: 20,
                padding: "3px 11px 3px 6px",
                marginBottom: 13,
              }}
            >
              <div
                style={{
                  width: 17,
                  height: 17,
                  borderRadius: "50%",
                  background: BLUE,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <EUStars size={11} count={8} />
              </div>
              <span
                style={{
                  fontSize: "0.56rem",
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  color: c.accentLight,
                  fontFamily: "'JetBrains Mono', monospace",
                  fontWeight: 500,
                }}
              >
                {t.portfolio}
              </span>
            </div>

            <h1
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "clamp(1.5rem, 2.8vw, 2.1rem)",
                fontWeight: 700,
                color: c.text,
                lineHeight: 1.1,
                marginBottom: 8,
                letterSpacing: "-0.015em",
              }}
            >
              {CV.name}
            </h1>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "0.72rem",
                  color: c.accentLight,
                  letterSpacing: "0.08em",
                  fontWeight: 500,
                }}
              >
                {CV.credentials}
              </span>
              <span
                style={{
                  width: 1,
                  height: 14,
                  background: c.divider,
                  flexShrink: 0,
                }}
              />
              <span style={{ fontSize: "0.8rem", color: c.textSub }}>
                {t.tagline}
              </span>
            </div>
          </div>

          {/* Contact strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "6px 0",
              paddingTop: 14,
              borderTop: `1px solid ${c.divider}`,
              marginTop: 20,
            }}
          >
            {[
              { emoji: "📞", text: CV.contact.phone },
              { emoji: "✉️", text: CV.contact.email },
              { emoji: "🎂", text: getAge(CV.contact.dob, t) },
              { emoji: "♂", text: CV.contact.sex[lang] },
            ].map((item, i, arr) => (
              <div
                key={i}
                className="contact-item"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 5,
                  cursor: "default",
                }}
              >
                <span
                  style={{ fontSize: "0.68rem", lineHeight: 1, flexShrink: 0 }}
                >
                  {item.emoji}
                </span>
                <span
                  style={{
                    fontSize: "0.71rem",
                    color: c.textSub,
                    lineHeight: 1,
                    transition: "color 0.2s",
                  }}
                >
                  {item.text}
                </span>
                {i < arr.length - 1 && (
                  <span
                    style={{
                      display: "inline-block",
                      width: 1,
                      height: 10,
                      background: c.divider,
                      margin: "0 12px",
                      flexShrink: 0,
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT — foto fixed 220px */}
        <div
          style={{
            width: 220,
            flexShrink: 0,
            overflow: "hidden",
            background: "transparent",
            minHeight: 200,
          }}
        >
          <img
            src={PHOTO}
            alt="Sinyo Gamma Timisela"
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
              minHeight: 200,
            }}
          />
        </div>
      </div>
    </div>
  );
}
