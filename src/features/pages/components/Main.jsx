import React from "react";
import {
  Card,
  Chip,
  Section,
} from "../../../apps/common/components/CommonComponents";
import { CV } from "../../../apps/utils/datas/cv";
import { theme, BLUE } from "../../../apps/utils/theme";

export default function Main({ reg, fi, t, dark }) {
  const c = theme({ dark, BLUE });
  return (
    <div>
      <main
        className="maincol"
        style={{
          flex: 1,
          padding: "1.75rem 1.9rem",
          overflowX: "hidden",
        }}
      >
        <Section
          id="experience"
          r={reg("experience")}
          fi={fi("experience")}
          c={c}
          label={t.sections.experience}
          num="01"
          BLUE={BLUE}
        >
          {t.experience.map((exp, i) => (
            <Card key={i} c={c} last={i === t.experience.length - 1}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: c.text,
                      marginBottom: 2,
                    }}
                  >
                    {exp.org}
                  </div>
                  <div
                    style={{
                      fontSize: "0.77rem",
                      color: c.accentLight,
                      fontWeight: 600,
                    }}
                  >
                    {exp.role}
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-end",
                    gap: 4,
                  }}
                >
                  <Chip c={c} text={exp.period} mono BLUE={BLUE} />
                  <Chip c={c} text={exp.sector} accent BLUE={BLUE} />
                </div>
              </div>
              <ul style={{ paddingLeft: "1rem", marginTop: 8 }}>
                {exp.tasks.map((task, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: "0.76rem",
                      color: c.textSub,
                      lineHeight: 1.75,
                    }}
                  >
                    {task}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </Section>

        <Section
          id="education"
          r={reg("education")}
          fi={fi("education")}
          c={c}
          label={t.sections.education}
          num="02"
          BLUE={BLUE}
        >
          {t.education.map((edu, i) => (
            <Card key={i} c={c} last={i === t.education.length - 1}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: "0.95rem",
                      fontWeight: 700,
                      color: c.text,
                      marginBottom: 2,
                    }}
                  >
                    {edu.degree}
                  </div>
                  <div
                    style={{
                      fontSize: "0.77rem",
                      color: c.textSub,
                      marginBottom: 7,
                    }}
                  >
                    {edu.institution}
                  </div>
                  <Chip c={c} text={edu.field} accent BLUE={BLUE} />
                </div>
                <Chip c={c} text={edu.period} mono BLUE={BLUE} />
              </div>
            </Card>
          ))}
        </Section>

        <Section
          id="organizations"
          r={reg("organizations")}
          fi={fi("organizations")}
          c={c}
          label={t.sections.organizations}
          num="03"
          BLUE={BLUE}
        >
          {t.organizations.map((org, i) => (
            <Card key={i} c={c} last={i === t.organizations.length - 1}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 6,
                  marginBottom: 6,
                }}
              >
                <div
                  style={{
                    fontFamily: "'Lora', serif",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    color: c.text,
                  }}
                >
                  {org.org}
                </div>
                <Chip c={c} text={org.period} mono BLUE={BLUE} />
              </div>
              <ul style={{ paddingLeft: "1rem" }}>
                {org.roles.map((r, j) => (
                  <li
                    key={j}
                    style={{
                      fontSize: "0.76rem",
                      color: c.textSub,
                      lineHeight: 1.75,
                    }}
                  >
                    {r}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </Section>

        <Section
          id="presentations"
          r={reg("presentations")}
          fi={fi("presentations")}
          c={c}
          label={t.sections.presentations}
          num="04"
          BLUE={BLUE}
        >
          <div
            className="pres-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 9,
            }}
          >
            {t.presentations.map((p, i) => (
              <div
                key={i}
                className="pres-card"
                style={{
                  background: c.sidebar,
                  border: `1.5px solid ${c.cardBorder}`,
                  borderRadius: 7,
                  padding: "12px 14px",
                  cursor: "default",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    marginBottom: 5,
                  }}
                >
                  <div
                    style={{
                      width: 4,
                      height: 4,
                      borderRadius: "50%",
                      background: BLUE,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "0.6rem",
                      color: c.accentLight,
                      letterSpacing: "0.06em",
                    }}
                  >
                    {p.year}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.76rem",
                    fontWeight: 600,
                    color: c.text,
                    lineHeight: 1.45,
                    marginBottom: 4,
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: "0.66rem",
                    color: c.textSub,
                    fontStyle: "italic",
                  }}
                >
                  {p.venue}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section
          id="publication"
          r={reg("publication")}
          fi={fi("publication")}
          c={c}
          label={t.sections.publication}
          num="05"
          BLUE={BLUE}
        >
          <div
            style={{
              background: c.accentBg,
              border: `1.5px solid ${BLUE}18`,
              borderLeft: `4px solid ${BLUE}`,
              borderRadius: "0 8px 8px 0",
              padding: "1.1rem 1.4rem",
            }}
          >
            <div
              style={{
                fontFamily: "'Lora', serif",
                fontSize: "0.93rem",
                fontWeight: 600,
                color: c.text,
                lineHeight: 1.55,
                marginBottom: 3,
              }}
            >
              {t.publication.title}
            </div>
            <div
              style={{
                fontSize: "0.71rem",
                color: c.textSub,
                fontStyle: "italic",
                marginBottom: 10,
              }}
            >
              {t.publication.subtitle}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <span style={{ fontSize: "0.71rem", color: c.textSub }}>
                <strong style={{ color: c.text }}>
                  {t.publication.journal}
                </strong>{" "}
                · {t.publication.vol}
              </span>
              <a
                href={CV.publication.link}
                target="_blank"
                rel="noreferrer"
                className="pub-link"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 5,
                  background: BLUE,
                  color: "#fff",
                  padding: "5px 12px",
                  borderRadius: 5,
                  fontSize: "0.67rem",
                  fontWeight: 600,
                  textDecoration: "none",
                  letterSpacing: "0.03em",
                }}
              >
                {t.viewPublication}
              </a>
            </div>
          </div>
        </Section>

        <Section
          id="trainings"
          r={reg("trainings")}
          fi={fi("trainings")}
          c={c}
          label={t.sections.trainings}
          num="06"
          BLUE={BLUE}
        >
          {t.trainings.map((tr, i) => (
            <Card key={i} c={c} last={i === t.trainings.length - 1}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  flexWrap: "wrap",
                  gap: 6,
                }}
              >
                <div>
                  <div
                    style={{
                      fontFamily: "'Lora', serif",
                      fontSize: "0.93rem",
                      fontWeight: 700,
                      color: c.text,
                      marginBottom: 3,
                    }}
                  >
                    {tr.title}
                  </div>
                  <div style={{ fontSize: "0.74rem", color: c.textSub }}>
                    {tr.org}
                  </div>
                </div>
                <Chip c={c} text={tr.period} mono BLUE={BLUE} />
              </div>
            </Card>
          ))}
        </Section>
      </main>
    </div>
  );
}
