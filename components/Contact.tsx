"use client"

import { useLang } from "@/contexts/language-context"
import { ui } from "@/data/portfolio"
import { profile } from "@/data/profile"
import useHandleSubmit from "@/hooks/useHandleSubmit"
import Icon from "./Icon"
import Reveal from "./Reveal"

export default function Contact() {
  const { s } = useLang()
  const sec = ui.sections.contact
  const { handleSubmit, loading, success } = useHandleSubmit()

  return (
    <section id="contact" className="sec">
      <div className="wrap">
        <Reveal><div className="label">{s(sec.label)}</div></Reveal>
        <Reveal delay={0.1}><h2 className="h2">{s(sec.title)}</h2></Reveal>

        <div className="contact-grid">
          <div>
            <Reveal delay={0.15}><p className="body-p">{s(sec.lead)}</p></Reveal>
            <Reveal delay={0.25} fast>
              <div className="social-row">
                {profile.linkedin && (
                  <a className="glass" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Icon name="linkedin" /> LinkedIn</a>
                )}
                {profile.github && (
                  <a className="glass" href={profile.github} target="_blank" rel="noopener noreferrer"><Icon name="github" /> GitHub</a>
                )}
                {profile.email && (
                  <a className="glass" href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
                )}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.2}>
            <div className="card">
              <div className="card-in">
                <form className="form" onSubmit={handleSubmit}>
                  <div className="field">
                    <label htmlFor="c-name">{s(sec.name)}</label>
                    <input id="c-name" name="name" required type="text" autoComplete="name" placeholder={s(sec.namePh)} />
                  </div>
                  <div className="field">
                    <label htmlFor="c-email">{s(sec.email)}</label>
                    <input id="c-email" name="email" required type="email" autoComplete="email" placeholder={s(sec.emailPh)} />
                  </div>
                  <div className="field">
                    <label htmlFor="c-msg">{s(sec.message)}</label>
                    <textarea id="c-msg" name="message" required rows={5} placeholder={s(sec.messagePh)} />
                  </div>
                  <button type="submit" className="btn primary" disabled={loading}>
                    <span>{loading ? s(sec.sending) : s(sec.send)}</span>
                    <span className="orb"><Icon name="send" /></span>
                  </button>
                  {success && <p className="ok-msg" role="status">{s(sec.sent)}</p>}
                </form>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
