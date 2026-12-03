"use client"

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react"

type Props = {
  children: ReactNode
  as?: ElementType
  className?: string
  delay?: number
  fast?: boolean
  style?: CSSProperties
}

/** Revela o conteúdo uma única vez, ao entrar na viewport. */
export default function Reveal({ children, as: Tag = "div", className = "", delay = 0, fast = false, style }: Props) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") { el.classList.add("in"); return }
    // elementos mais altos que a viewport nunca chegam a 45% visíveis
    const tall = el.offsetHeight * 0.45 > window.innerHeight
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target) }
        }
      },
      { threshold: tall ? 0.08 : 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`reveal ${fast ? "fu" : ""} ${className}`} style={{ ["--d" as string]: `${delay}s`, ...style }}>
      {children}
    </Tag>
  )
}
