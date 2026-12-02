'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useLang } from './LangProvider'
import { nav } from '@/lib/content-main'

export default function Navbar() {
  const { lang, setLang, t } = useLang()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-cyan/20 bg-[#010712]/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3" aria-label="SPICE MPL Interclub Championship 2027">
          <img src="/mpl-msra.png" alt="MSRA · Mauritius Padel League" className="h-9 w-auto rounded bg-black/40 object-contain" />
          <span className="hidden text-xs font-black uppercase tracking-[0.2em] text-white sm:block">
            Interclub <span className="text-cyan">2027</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {nav.map(item => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="rounded-md px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-300 transition hover:bg-cyan/10 hover:text-cyan"
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <div className="flex overflow-hidden rounded-md border border-cyan/40 text-xs font-black" role="group" aria-label="Language">
            {(['fr', 'en'] as const).map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={`px-3 py-1.5 uppercase transition ${lang === l ? 'bg-cyan text-navy' : 'text-cyan hover:bg-cyan/10'}`}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            onClick={() => setOpen(o => !o)}
            className="rounded-md border border-white/20 p-2 text-white lg:hidden"
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-cyan/15 bg-[#010712]/95 px-4 py-3 lg:hidden" aria-label="Mobile">
          <div className="grid grid-cols-2 gap-2">
            {nav.map(item => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className="rounded-md border border-white/10 px-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-gray-200 hover:border-cyan/50 hover:text-cyan"
              >
                {t(item.label)}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
