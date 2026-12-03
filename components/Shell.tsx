"use client"

import dynamic from "next/dynamic"
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react"

// three.js só carrega no cliente e em um chunk separado
const GravityField = dynamic(() => import("./GravityField"), { ssr: false })

const MIN_MS = 900 // tempo mínimo de loader (para a animação de entrada fazer sentido)
const MAX_MS = 3500 // nunca prende o visitante: depois disso o site abre de qualquer jeito

export default function Shell({ children }: { children: ReactNode }) {
  const [started, setStarted] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const [gone, setGone] = useState(false)
  const [pct, setPct] = useState(0)
  const readyRef = useRef(false)
  const t0 = useRef(0)

  const onReady = useCallback(() => { readyRef.current = true }, [])

  useEffect(() => {
    t0.current = performance.now()
    let raf = 0
    let value = 0
    let last = performance.now()
    let finished = false

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

    const finish = () => {
      if (finished) return
      finished = true
      setStarted(true)
      setLeaving(true)
      document.body.classList.add("revealed")
      setTimeout(() => setGone(true), 650)
    }

    if (reduce) { finish(); return }

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const elapsed = now - t0.current
      const ready = readyRef.current && elapsed > MIN_MS
      value += ((ready ? 100 : 92) - value) * (ready ? 6 : 1.7) * dt
      if (value >= 99.4) value = 100
      setPct(Math.floor(value))
      if ((ready && value >= 100) || elapsed > MAX_MS) { finish(); return }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  const done = pct >= 100

  return (
    <>
      <div id="bg" aria-hidden="true" />
      <GravityField started={started} onReady={onReady} />

      {!gone && (
        <div id="loader" className={leaving ? "leaving" : ""} role="status" aria-live="polite">
          <div className="ld" id="ldStatus">
            {done ? <>Started <b>PortfolioApplication</b></> : <>Starting <b>PortfolioApplication</b>…</>}
          </div>
          <div className="ld" id="ldTrack"><div id="ldFill" style={{ width: `${pct}%` }} /></div>
          <div className="ld" id="ldCount">{String(pct).padStart(3, "0")}%</div>
        </div>
      )}

      {children}
    </>
  )
}
