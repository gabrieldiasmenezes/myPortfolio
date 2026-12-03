"use client"

import { useLang } from "@/contexts/language-context"
import { ui } from "@/data/portfolio"
import { profile } from "@/data/profile"
import Icon from "./Icon"

export default function Footer() {
  const { s } = useLang()
  const words = ui.marquee.map((w) => s(w))
  const seq = [...words, ...words]

  const cols = [
    {
      title: s({ pt: "Navegar", en: "Navigate" }),
      links: [
        { label: s(ui.nav.projects), href: "#projects" },
        { label: s(ui.nav.about), href: "#about" },
        { label: s(ui.nav.experience), href: "#experience" },
        { label: s(ui.nav.education), href: "#education" },
      ],
    },
    {
      title: s({ pt: "Código", en: "Code" }),
      links: [
        { label: "Sovrano API", href: "https://github.com/gabrieldiasmenezes/sovrano-api/tree/refatoracao", ext: true },
        { label: "Ayra API", href: "https://github.com/gabrieldiasmenezes/Ayra_Api", ext: true },
        { label: "GitHub", href: profile.github, ext: true },
      ],
    },
    {
      title: s({ pt: "Contato", en: "Contact" }),
      links: [
        ...(profile.linkedin ? [{ label: "LinkedIn", href: profile.linkedin, ext: true }] : []),
        ...(profile.email ? [{ label: profile.email, href: `mailto:${profile.email}`, ext: false }] : []),
        { label: s(ui.nav.contact), href: "#contact" },
      ],
    },
  ]

  return (
    <footer className="site">
      <div className="bloom a" /><div className="bloom b" />
      <div className="marquee" aria-hidden="true">
        <div className="track">
          {seq.map((w, i) => <span key={i}>{w}<i /></span>)}
          {seq.map((w, i) => <span key={`b${i}`}>{w}<i /></span>)}
        </div>
      </div>
      <div className="f-body">
        <div className="f-grid">
          <div>
            <div className="mono-t">[ Let&apos;s collaborate ]</div>
            <div className="cta-h">{s(ui.footer.cta)}</div>
            {profile.linkedin && (
              <a className="btn glass" href={profile.linkedin} target="_blank" rel="noopener noreferrer" style={{ marginTop: 32, padding: "8px 8px 8px 26px" }}>
                <span>LinkedIn</span>
                <span className="orb" style={{ width: 40, height: 40 }}><Icon name="arrow-up-right" /></span>
              </a>
            )}
          </div>
          <div className="cols">
            {cols.map((c) => (
              <div key={c.title}>
                <h3>{c.title}</h3>
                <ul>
                  {c.links.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{l.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="f-bottom">
          <div>
            <span className="wm">GABRIEL.DIAS</span>
            <span className="c">© {profile.year} {profile.name} — {s(ui.footer.rights)}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
