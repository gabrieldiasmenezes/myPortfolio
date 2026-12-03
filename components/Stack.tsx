"use client"

import { useLang } from "@/contexts/language-context"
import { stack, ui } from "@/data/portfolio"
import Reveal from "./Reveal"

export default function Stack() {
  const { s } = useLang()
  const sec = ui.sections.stack
  return (
    <section id="stack" className="sec">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 className="h2">{s(sec.title)}</h2></Reveal>
        <Reveal delay={0.2}><p className="body-p" style={{ marginTop: 28, maxWidth: "36rem" }}>{s(sec.lead)}</p></Reveal>
        <div className="stack-grid">
          {stack.map((g, i) => (
            <Reveal key={i} delay={0.1 + i * 0.07} fast style={{ height: "100%" }}>
              <div className="card" style={{ height: "100%" }}>
                <div className={`card-in stack-card ${g.primary ? "primary" : ""}`}>
                  <h3>{s(g.title)}</h3>
                  <div className="chips">
                    {g.items.map((x) => <span key={x} className={`chip ${g.primary ? "hl" : ""}`}>{x}</span>)}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
