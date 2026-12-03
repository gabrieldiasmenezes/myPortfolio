"use client"

import { useEffect, useState } from "react"
import { useLang } from "@/contexts/language-context"
import { ui } from "@/data/portfolio"
import Icon from "./Icon"

const LINKS = [
  { id: "projects", label: ui.nav.projects },
  { id: "about", label: ui.nav.about },
  { id: "experience", label: ui.nav.experience },
  { id: "education", label: ui.nav.education },
  { id: "stack", label: ui.nav.stack },
] as const

export default function Header() {
  const { lang, setLang, s } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener("scroll", on, { passive: true })
    return () => window.removeEventListener("scroll", on)
  }, [])

  return (
    <header className={`site ${scrolled ? "scrolled" : ""}`}>
      <a href="#top" className="wordmark" aria-label="Gabriel Dias Menezes">
        GABRIEL<span>.</span>DIAS<span>.</span>MENEZES
      </a>

      <nav className="main" aria-label="Principal">
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`}>{s(l.label)}</a>
        ))}
      </nav>

      <div className="hdr-right">
        <div className="lang glass" role="group" aria-label="Idioma / Language">
          <button type="button" aria-pressed={lang === "pt"} onClick={() => setLang("pt")}>PT</button>
          <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button>
        </div>
        <a href="#contact" className="contact-pill glass">
          <span>{s(ui.nav.contact)}</span>
          <span className="orb"><Icon name="chevron-right" /></span>
        </a>
        <button
          type="button"
          className="menu-btn glass"
          aria-label="Menu"
          aria-expanded={menu}
          aria-controls="mobile-menu"
          onClick={() => setMenu((v) => !v)}
        >
          <Icon name={menu ? "x" : "menu"} />
        </button>
      </div>

      <nav id="mobile-menu" className={`mobile-menu glass ${menu ? "open" : ""}`} aria-label="Menu" inert={!menu}>
        {LINKS.map((l) => (
          <a key={l.id} href={`#${l.id}`} onClick={() => setMenu(false)}>{s(l.label)}</a>
        ))}
        <a href="#contact" className="cta" onClick={() => setMenu(false)}>{s(ui.nav.contact)}</a>
      </nav>
    </header>
  )
}
