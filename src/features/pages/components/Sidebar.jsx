import React from "react";
import { SideLabel } from "../../../apps/common/components/CommonComponents";
import { CV } from "../../../apps/utils/datas/cv";
import { theme, BLUE } from "../../../apps/utils/theme";

export default function Sidebar({ t, BLUE, reg, fi, visible, dark }) {
  const c = theme({ dark, BLUE });
  return (
    <aside
      className="cv-sidebar"
      style={{
        width: 238,
        flexShrink: 0,
        background: c.sidebar,
        borderRight: `1px solid ${c.sidebarBorder}`,
        transition: "all 0.3s",
      }}
    >
      <div
        className="cv-sidebar-inner"
        style={{
          padding: "1.6rem 1.4rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.8rem",
        }}
      >
        <div className="cv-sidebar-section">
          <SideLabel c={c} text={t.sections.about} />
          <p
            style={{
              fontSize: "0.77rem",
              color: c.textSub,
              lineHeight: 1.75,
              marginTop: 9,
            }}
          >
            {t.about}
          </p>
        </div>

        <div
          className="cv-sidebar-section"
          id="skills"
          ref={reg("skills")}
          style={fi("skills")}
        >
          <SideLabel c={c} text={t.sections.skills} />
          <div
            style={{
              marginTop: 11,
              display: "flex",
              flexDirection: "column",
              gap: 9,
            }}
          >
            {t.skills.map((sk, i) => (
              <div key={i}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 4,
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.7rem",
                      color: c.text,
                      fontWeight: 500,
                    }}
                  >
                    {sk.label}
                  </span>
                  <span
                    style={{
                      fontSize: "0.6rem",
                      color: c.accentLight,
                      fontFamily: "'JetBrains Mono', monospace",
                    }}
                  >
                    {sk.level}
                  </span>
                </div>
                <div
                  style={{
                    height: 3,
                    borderRadius: 3,
                    background: c.barBg,
                    overflow: "hidden",
                  }}
                >
                  <div
                    className="skill-bar-fill"
                    style={{
                      height: "100%",
                      width: visible.skills ? `${sk.level}%` : "0%",
                      background: `linear-gradient(90deg, ${BLUE}, #60a5fa)`,
                      borderRadius: 3,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-sidebar-section">
          <SideLabel c={c} text={t.sections.language} />
          <div
            style={{
              marginTop: 11,
              display: "flex",
              flexDirection: "column",
              gap: 11,
            }}
          >
            {t.languages.map((l, i) => (
              <div key={i}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "baseline",
                  }}
                >
                  <span
                    style={{
                      fontSize: "0.77rem",
                      fontWeight: 600,
                      color: c.text,
                    }}
                  >
                    {l.lang}
                  </span>
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.58rem",
                      color: c.accentLight,
                    }}
                  >
                    {l.proficiency}
                  </span>
                </div>
                <div style={{ display: "flex", gap: 3, marginTop: 5 }}>
                  {[...Array(5)].map((_, j) => (
                    <div
                      key={j}
                      style={{
                        flex: 1,
                        height: 4,
                        borderRadius: 3,
                        background: j < l.bars ? BLUE : c.barBg,
                        transition: "background 0.3s",
                      }}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="cv-sidebar-section">
          <SideLabel c={c} text={t.sections.digital} />
          <div
            style={{
              marginTop: 9,
              display: "flex",
              flexWrap: "wrap",
              gap: 5,
            }}
          >
            {CV.digital.map((d, i) => (
              <span
                key={i}
                style={{
                  display: "inline-block",
                  background: c.tag,
                  color: c.tagText,
                  padding: "3px 8px",
                  borderRadius: 4,
                  fontSize: "0.62rem",
                  fontWeight: 500,
                }}
              >
                {d}
              </span>
            ))}
          </div>
        </div>

        <div className="cv-sidebar-section">
          <SideLabel c={c} text={t.sections.sim} />
          <div style={{ display: "flex", gap: 6, marginTop: 9 }}>
            {CV.driverLicense.map((l) => (
              <div
                key={l}
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: 6,
                  background: c.accentBg,
                  border: `1.5px solid ${BLUE}25`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "0.8rem",
                  fontWeight: 700,
                  color: c.accentLight,
                }}
              >
                {l}
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
