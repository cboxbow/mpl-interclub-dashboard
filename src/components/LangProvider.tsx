'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import type { Lang, L } from '@/lib/types'

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: <T>(v: L<T>) => T }

const LangContext = createContext<Ctx | null>(null)

export function LangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr')

  useEffect(() => {
    let next: Lang | null = null
    try {
      const q = new URLSearchParams(window.location.search).get('lang')
      if (q === 'fr' || q === 'en') next = q
      if (!next) {
        const saved = window.localStorage.getItem('mpl-lang')
        if (saved === 'fr' || saved === 'en') next = saved
      }
    } catch {
      /* storage can be unavailable */
    }
    if (next) setLangState(next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try {
      window.localStorage.setItem('mpl-lang', l)
    } catch {
      /* ignore */
    }
  }, [])

  const t = useCallback(<T,>(v: L<T>): T => v[lang], [lang])

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used inside LangProvider')
  return ctx
}
