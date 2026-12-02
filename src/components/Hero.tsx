'use client'

import { useEffect, useState } from 'react'
import { CalendarDays, Users } from 'lucide-react'
import { useLang } from './LangProvider'
import { hero, stats, statsNote, SEASON_START } from '@/lib/content-main'

function useDaysLeft() {
  const [days, setDays] = useState<number | null>(null)
  useEffect(() => {
    const ms = new Date(SEASON_START).getTime() - Date.now()
    setDays(Math.max(0, Math.ceil(ms / 86_400_000)))
  }, [])
  return days
}

export default function Hero() {
  const { t } = useLang()
  const days = useDaysLeft()

  return (
    <section id="top" className="relative overflow-hidden border-b border-cyan/20 bg-black">
      <img
        src="/hero-crowd.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-bottom opacity-80"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,4,16,0.9)_0%,rgba(0,4,16,0.55)_48%,rgba(0,4,16,0.35)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,4,16,0.15)_0%,rgba(0,4,16,0.1)_50%,rgba(0,4,16,0.92)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-cyan/70 shadow-[0_0_32px_rgba(1,208,251,0.95)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl gap-8 px-4 pb-16 pt-16 sm:px-6 sm:pt-24 lg:grid-cols-[1fr_340px] lg:items-end lg:px-8 lg:pb-20 lg:pt-32">
        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-3 rounded-full border border-white/15 bg-black/45 py-1.5 pl-1.5 pr-4 backdrop-blur">
            <img src="/spice-logo.png" alt="SPICE" className="h-10 w-10 rounded-full" />
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-gray-100 sm:text-xs">{t(hero.titlePartner)}</span>
          </div>
          <div className="mb-4 flex border-l-2 border-cyan pl-3 text-[11px] font-black uppercase tracking-[0.24em] text-cyan sm:text-xs">
            {t(hero.kicker)}
          </div>
          <h1 className="neon-title text-[2.3rem] font-black uppercase leading-[0.95] sm:text-6xl lg:text-7xl">
            {hero.title}
            <span className="mt-1 block text-cyan [text-shadow:0_0_24px_rgba(1,208,251,0.9)]">{hero.year}</span>
          </h1>
          <p className="mt-5 text-sm font-black uppercase tracking-[0.18em] text-cyan sm:text-base">{hero.tagline}</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-gray-100">{t(hero.intro)}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#calendar"
              className="inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-3 text-sm font-black uppercase text-navy shadow-[0_0_28px_rgba(1,208,251,0.45)] transition hover:bg-white"
            >
              <CalendarDays size={18} /> {t(hero.ctaCalendar)}
            </a>
            <a
              href="#clubs"
              className="inline-flex items-center gap-2 rounded-md border border-cyan/50 bg-black/35 px-5 py-3 text-sm font-bold uppercase text-cyan backdrop-blur transition hover:bg-cyan/10"
            >
              <Users size={18} /> {t(hero.ctaClubs)}
            </a>
          </div>
        </div>

        <div className="glass rounded-xl p-5 text-center">
          <div className="text-[11px] font-black uppercase tracking-[0.2em] text-cyan">{t(hero.countdownLabel)}</div>
          <div className="neon-title mt-3 text-6xl font-black tabular-nums" aria-live="polite">
            {days === null ? '—' : days}
          </div>
          <div className="mt-1 text-xs font-bold uppercase tracking-[0.3em] text-gray-300">{t(hero.days)}</div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-cyan/25 bg-cyan/20 sm:grid-cols-5">
          {stats.map((s, i) => (
            <div key={s.value + s.label.en} className={`bg-black/55 p-4 backdrop-blur ${i === stats.length - 1 ? 'col-span-2 sm:col-span-1' : ''}`}>
              <dt className="order-2 text-[11px] uppercase tracking-[0.16em] text-cyan">{t(s.label)}</dt>
              <dd className="text-2xl font-black text-white sm:text-3xl">{s.value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 text-xs text-gray-400">{t(statsNote)}</p>
      </div>
    </section>
  )
}
