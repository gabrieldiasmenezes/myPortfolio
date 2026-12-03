"use client"

import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from "react"
import type { Bi } from "@/data/portfolio"

export type Lang = "pt" | "en"

interface LangContextType {
  lang: Lang
  setLang: (l: Lang) => void
  /** Resolve um texto bilíngue no idioma atual. */
  s: (b: Bi) => string
}

const LangContext = createContext<LangContextType | undefined>(undefined)
const KEY = "portfolio-lang"

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("pt")

  // Idioma salvo pelo visitante (ou o do navegador, na primeira visita)
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY) as Lang | null
      if (saved === "pt" || saved === "en") {
        setLangState(saved)
      } else if (!navigator.language.toLowerCase().startsWith("pt")) {
        setLangState("en")
      }
    } catch {}
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en"
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(KEY, l) } catch {}
  }, [])

  const s = useCallback((b: Bi) => b[lang], [lang])

  return <LangContext.Provider value={{ lang, setLang, s }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error("useLang must be used within LangProvider")
  return ctx
}
