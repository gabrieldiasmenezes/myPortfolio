"use client"

import { useId, useState } from "react"
import { useLang } from "@/contexts/language-context"
import { Project, Status } from "@/data/type"
import Icon from "./Icon"
import { ui } from "@/data/portfolio"

function StatusTag({ status }: { status: Status }) {
  const { s } = useLang()
  return (
    <span className={`st st-${status}`}>
      <span className="dot" />
      {s(ui.status[status])}
    </span>
  )
}

export default function ProjectCase({ project: p, featured = false, defaultOpen = false }: { project: Project; featured?: boolean; defaultOpen?: boolean }) {
  const { s } = useLang()
  const [open, setOpen] = useState(defaultOpen)
  const panelId = useId()
  const t = ui.project

  return (
    <article className="card" aria-labelledby={`${panelId}-title`}>
      <div className="card-in">
        <div className="case-head">
          <div className="badges">
            {featured && <span className="badge feat">{s(t.featured)}</span>}
            <span className="badge">{s(ui.kind[p.kind])}</span>
            <span className={`badge st-${p.status}`}>
              <span className="dot" />
              {s(ui.status[p.status])}
            </span>
          </div>
          <h3 id={`${panelId}-title`} className="case-title">{p.name}</h3>
          <p className="case-tag">{s(p.tagline)}</p>
          {p.statusNote && <p className="case-note">{s(p.statusNote)}</p>}

          <div className="chips">
            {p.stack.slice(0, featured ? 7 : 5).map((x, i) => (
              <span key={x} className={`chip ${i < 2 && p.architecture.length ? "hl" : ""}`}>{x}</span>
            ))}
          </div>

          <div className="case-actions">
            {p.repo ? (
              <a className="btn primary" href={p.repo} target="_blank" rel="noopener noreferrer">
                <span>{s(t.repo)}</span>
                <span className="orb"><Icon name="github" /></span>
              </a>
            ) : (
              <span className="case-note" style={{ alignSelf: "center" }}>{s(t.noRepo)}</span>
            )}
            <button
              type="button"
              className="toggle glass"
              aria-expanded={open}
              aria-controls={panelId}
              onClick={() => setOpen((v) => !v)}
            >
              {s(open ? t.collapse : t.expand)}
              <Icon name="chevron-down" />
            </button>
          </div>
        </div>

        <div id={panelId} className={`collapsible ${open ? "open" : ""}`} inert={!open}>
          <div>
            <div className="case-grid cols-2">
              <div className="blk">
                <h4>{s(t.problem)}</h4>
                <p>{s(p.problem)}</p>
              </div>
              <div className="blk">
                <h4>{s(t.solution)}</h4>
                <p>{s(p.solution)}</p>
              </div>
            </div>

            <div className="case-grid cols-2" style={{ marginTop: 0, borderTop: 0, paddingTop: 0 }}>
              <div className="blk">
                <h4>{s(t.how)}</h4>
                <ol className="steps">
                  {p.how.map((h, i) => <li key={i}>{s(h)}</li>)}
                </ol>
              </div>
              <div className="blk" style={{ display: "flex", flexDirection: "column", gap: 26 }}>
                <div>
                  <h4>{s(t.role)}</h4>
                  <p>{s(p.role)}</p>
                </div>
                <div>
                  <h4>{s(t.stack)}</h4>
                  <div className="chips">
                    {p.stack.map((x) => <span key={x} className="chip">{x}</span>)}
                  </div>
                </div>
              </div>
            </div>

            {p.architecture.length > 0 && (
              <div className="case-grid" style={{ marginTop: 0 }}>
                <div className="blk">
                  <h4>{s(t.architecture)}</h4>
                  <div className="arch">
                    {p.architecture.map((layer, i) => (
                      <div key={i} style={{ display: "contents" }}>
                        {i > 0 && <span className="arch-arrow" aria-hidden="true" />}
                        <div className="arch-layer">
                          <div className="arch-title">{s(layer.title)}</div>
                          <div className="arch-nodes">
                            {layer.nodes.map((n) => (
                              <div key={n.name} className="arch-node">
                                <b>{n.name}</b>
                                <span>{s(n.note)}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {p.decisions.length > 0 && (
              <div className="case-grid" style={{ marginTop: 0 }}>
                <div className="blk">
                  <h4>{s(t.decisions)}</h4>
                  <div className="decisions">
                    {p.decisions.map((d, i) => (
                      <div key={i} className="dec">
                        <b>{s(d.what)}</b>
                        <span><i>{s(t.why)}</i>{s(d.why)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div className="case-grid cols-2" style={{ marginTop: 0 }}>
              <div className="blk">
                <h4>{s(t.features)}</h4>
                <ul className="feats">
                  {p.features.map((f, i) => (
                    <li key={i}>
                      <StatusTag status={f.status} />
                      <span>{s(f.text)}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="blk" style={{ display: "flex", flexDirection: "column", gap: 26 }}>
                {p.improvements.length > 0 && (
                  <div>
                    <h4>{s(t.improvements)}</h4>
                    <ul className="impr">
                      {p.improvements.map((m, i) => (
                        <li key={i}>
                          <StatusTag status="improve" />
                          <span>{s(m)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {p.challenges && p.challenges.length > 0 && (
                  <div>
                    <h4>{s(t.challenges)}</h4>
                    <ul className="ticks">
                      {p.challenges.map((c, i) => <li key={i}>{s(c)}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
