"use client"

import { useLang } from "@/contexts/language-context"
import { ui } from "@/data/portfolio"
import { profile } from "@/data/profile"
import Icon from "./Icon"

const HERO_STACK = [
  "Java",
  "Spring Boot",
  "APIs REST",
  "SQL",
  "Resolução de Problemas",
  "Pensamento Analítico"
]

export default function Hero() {
  const { s } = useLang()
  const h = ui.hero

  return (
    <section id="top" style={{ minHeight: "100svh" }}>
      <div id="hero">
        <div className="hero-wrap">
          <div className="hero-row">
            <div className="hero-left">
              <div className="eyebrow he" style={{ ["--y" as string]: "14px", ["--d" as string]: ".15s" }}>{s(h.eyebrow)}</div>
              <h1 className="h1 he" style={{ ["--y" as string]: "22px", ["--d" as string]: ".28s" }}>{s(h.title)}</h1>
            </div>

            <div className="hero-right he" style={{ ["--y" as string]: "16px", ["--d" as string]: ".45s" }}>
              <p>{s(h.lead)}</p>
              <div className="hero-ctas">
                <a href="#projects" className="btn primary">
                  <span>{s(h.ctaProjects)}</span>
                  <span className="orb"><Icon name="arrow-down" /></span>
                </a>
                {profile.github && (
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn ghost glass" aria-label="GitHub">
                    <Icon name="github" /> GitHub
                  </a>
                )}
                {profile.linkedin && (
                  <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn ghost glass" aria-label="LinkedIn">
                    <Icon name="linkedin" /> LinkedIn
                  </a>
                )}
              </div>
            </div>
          </div>

          <div className="hero-meta he" style={{ ["--y" as string]: "20px", ["--d" as string]: ".6s" }}>
            <span className="live">{s(h.status)}</span>
            <span>{s(h.credit)}</span>
            <div className="chips" style={{ marginLeft: "auto" }}>
              {HERO_STACK.map((t, i) => <span key={t} className={`chip ${i < 4 ? "hl" : ""}`}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
