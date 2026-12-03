"use client"

import { useLang } from "@/contexts/language-context"
import { complementary, projects, ui } from "@/data/portfolio"
import { profile } from "@/data/profile"
import Icon from "./Icon"
import ProjectCase from "./ProjectCase"
import Reveal from "./Reveal"

export default function Projects() {
  const { s } = useLang()
  const sec = ui.sections.projects

  return (
    <section id="projects" className="sec" aria-labelledby="projects-title">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 id="projects-title" className="h2">{s(sec.title)}</h2></Reveal>
        <Reveal delay={0.2}><p className="body-p" style={{ marginTop: 28, maxWidth: "36rem" }}>{s(sec.lead)}</p></Reveal>

        <div className="cases">
          {projects.map((p, i) => (
            <Reveal key={p.id} delay={0.05}>
              <ProjectCase project={p} featured={i === 0} defaultOpen={i === 0} />
            </Reveal>
          ))}
        </div>

        <div style={{ marginTop: 84 }}>
          <Reveal><div className="label">{s(sec.more)}</div></Reveal>
          <Reveal delay={0.08}><p className="body-p" style={{ marginTop: 14, maxWidth: "32rem" }}>{s(sec.moreLead)}</p></Reveal>
          <div className="mini-grid">
            {complementary.map((c, i) => (
              <Reveal key={c.name} delay={0.1 + i * 0.08} fast style={{ height: "100%" }}>
                <div className="card mini" style={{ height: "100%" }}>
                  <div className="card-in">
                    <div className="badges"><span className="badge">{s(ui.kind[c.kind])}</span></div>
                    <h3>{c.name}</h3>
                    <p>{s(c.blurb)}</p>
                    <div className="chips">{c.stack.map((x) => <span key={x} className="chip">{x}</span>)}</div>
                    <a className="link-arrow" href={c.repo} target="_blank" rel="noopener noreferrer">
                      GitHub <Icon name="arrow-up-right" />
                    </a>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.2} fast>
            <a className="btn glass ghost" href={profile.githubRepos} target="_blank" rel="noopener noreferrer" style={{ marginTop: 28 }}>
              <Icon name="github" /> {s(sec.allRepos)}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
