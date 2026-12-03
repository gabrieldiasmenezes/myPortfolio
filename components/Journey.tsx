"use client"

import { useLang } from "@/contexts/language-context"
import { about, education, experience, ui } from "@/data/portfolio"
import Reveal from "./Reveal"


export function About() {
  const { s } = useLang()
  const sec = ui.sections.about

  return (
    <section id="about" className="sec">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 className="h2">{s(sec.title)}</h2></Reveal>
        <div className="about-layout">
          {/* Fotografia */}
          <Reveal delay={0.1}>
            <div className="about-photo">
              <img
                src="/images/myself.jpg"
                alt="Gabriel Dias Menezes"
                loading="lazy"
              />
            </div>
          </Reveal>
          {/* Apresentação */}
          <div className="prose">
            {about.paragraphs.map((p, i) => (
              <Reveal key={i} delay={0.15 + i * 0.08}>
                <p className="body-p">{s(p)}</p>
              </Reveal>
            ))}
          </div>

          {/* Informações */}
          <Reveal delay={0.25}>
            <div className="facts">
              {about.facts.map((f, i) => (
                <div key={i} className="fact">
                  <small>{s(f.k)}</small>
                  <b>{s(f.v)}</b>
                </div>
              ))}
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  )
}

export function Experience() {
  const { s } = useLang()
  const sec = ui.sections.experience
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 className="h2">{s(sec.title)}</h2></Reveal>
        <Reveal delay={0.2} style={{ marginTop: 44 }}>
          <div className="card">
            <div className="card-in">
              <div className="xp-head">
                <small>{s(experience.period)}</small>
                <h3>{experience.company} <span style={{ color: "var(--muted)", fontWeight: 500 }}>· {s(experience.role)}</span></h3>
              </div>
              <p className="body-p" style={{ marginTop: 16, maxWidth: "46rem" }}>{s(experience.note)}</p>
              <ul className="ticks" style={{ marginTop: 18 }}>
                {experience.items.map((it, i) => <li key={i}>{s(it)}</li>)}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

export function Education() {
  const { s } = useLang()
  const sec = ui.sections.education
  return (
    <section id="education" className="sec">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 className="h2">{s(sec.title)}</h2></Reveal>
        <div className="two" style={{ gridTemplateColumns: undefined }}>
          <Reveal delay={0.15}>
            <div className="card">
              <div className="card-in">
                {education.degrees.map((d, i) => (
                  <div key={i} className="deg">
                    <div>
                      <b>{s(d.name)}</b>
                      <small>{d.school}</small>
                    </div>
                    <span className={`badge ${d.done ? "st-done" : "st-wip"}`}>
                      <span className="dot" />{s(d.state)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
          <Reveal delay={0.25}>
            <div className="card">
              <div className="card-in">
                <div className="badges"><span className="badge feat">{s(education.recognition.tag)}</span></div>
                <h3 className="case-title" style={{ fontSize: "1.6rem", marginTop: 14 }}>{s(education.recognition.name)}</h3>
                <p className="body-p" style={{ marginTop: 12 }}>{s(education.recognition.desc)}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
