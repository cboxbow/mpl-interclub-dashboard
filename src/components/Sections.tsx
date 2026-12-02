'use client'

import { Mail, Phone, ExternalLink } from 'lucide-react'
import { useLang } from './LangProvider'
import Icon from './Icon'
import { format } from '@/lib/content-main'
import { calendar, divisions } from '@/lib/content-season'
import { clubs, clubsSection } from '@/lib/content-clubs'
import { rules, partners, contact, footer } from '@/lib/content-info'

function Head({ eyebrow, title, intro }: { eyebrow: string; title: string; intro?: string }) {
  return (
    <header className="max-w-3xl">
      <div className="eyebrow">{eyebrow}</div>
      <h2 className="section-title mt-2">{title}</h2>
      {intro && <p className="mt-3 text-base leading-7 text-gray-300">{intro}</p>}
    </header>
  )
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-6 text-xs leading-5 text-gray-400">{children}</p>
}

const wrap = 'mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8'

export function Format() {
  const { t } = useLang()
  return (
    <section id="format" className={wrap}>
      <Head eyebrow={t(format.eyebrow)} title={t(format.title)} intro={t(format.intro)} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {format.cards.map(c => (
          <div key={c.title.en} className="glass rounded-xl p-5">
            <Icon name={c.icon} size={24} className="mb-3 text-cyan" />
            <h3 className="font-black uppercase text-white">{t(c.title)}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-300">{t(c.text)}</p>
          </div>
        ))}
      </div>
      <Note>{t(format.note)}</Note>
    </section>
  )
}

export function Calendar() {
  const { t } = useLang()
  const tone = {
    key: 'border-cyan/60 bg-cyan/10',
    md: 'border-white/10 bg-black/30',
    event: 'border-cyan/30 bg-black/40',
    break: 'border-dashed border-white/20 bg-white/5',
  } as const
  return (
    <section id="calendar" className="border-y border-cyan/10 bg-black/25">
      <div className={wrap}>
        <Head eyebrow={t(calendar.eyebrow)} title={t(calendar.title)} intro={t(calendar.intro)} />

        <div className="mt-8 glass rounded-xl p-5">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-cyan">{t(calendar.preseasonTitle)}</h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {calendar.preseason.map((s, i) => (
              <li key={s.label.en} className="rounded-lg border border-white/10 bg-black/30 p-3">
                <div className="text-xs font-black text-cyan">{i + 1}</div>
                <div className="mt-1 text-sm font-bold text-white">{t(s.date)}</div>
                <div className="mt-1 text-xs leading-5 text-gray-300">{t(s.label)}</div>
              </li>
            ))}
          </ol>
        </div>

        <ol className="mt-6 grid gap-3">
          {calendar.rows.map(r => (
            <li
              key={r.round.en + r.date.en}
              className={`grid gap-1 rounded-xl border p-4 sm:grid-cols-[220px_190px_1fr] sm:items-center sm:gap-4 ${tone[r.kind]}`}
            >
              <div className="font-bold text-white">{t(r.date)}</div>
              <div className={`text-sm font-black uppercase tracking-[0.12em] ${r.kind === 'break' ? 'text-gray-400' : 'text-cyan'}`}>
                {t(r.round)}
              </div>
              <div className="text-sm text-gray-300">{t(r.text)}</div>
            </li>
          ))}
        </ol>
        <Note>{t(calendar.note)}</Note>
      </div>
    </section>
  )
}

export function Divisions() {
  const { t } = useLang()
  const col = (label: string, items: typeof divisions.men) => (
    <div>
      <h3 className="mb-3 text-xs font-black uppercase tracking-[0.2em] text-cyan">{label}</h3>
      <ul className="grid gap-3">
        {items.map(d => (
          <li key={d.code} className="glass flex items-center justify-between gap-4 rounded-xl p-4">
            <div className="flex items-center gap-4">
              <span className="grid h-12 w-14 place-items-center rounded-lg border border-cyan/40 bg-cyan/10 text-sm font-black text-cyan">{d.code}</span>
              <div>
                <div className="font-black uppercase text-white">{d.name}</div>
                <div className="text-xs text-gray-400">{t(d.level)}</div>
              </div>
            </div>
            <div className="text-right text-xs text-gray-300">
              {t(divisions.upTo)} <span className="text-lg font-black text-white">{d.teams}</span> {t(divisions.teams)}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <section id="divisions" className={wrap}>
      <Head eyebrow={t(divisions.eyebrow)} title={t(divisions.title)} intro={t(divisions.intro)} />
      <div className="mt-8 grid gap-8 lg:grid-cols-2">
        {col(t(divisions.menLabel), divisions.men)}
        {col(t(divisions.womenLabel), divisions.women)}
      </div>
      <Note>{t(divisions.note)}</Note>
    </section>
  )
}

export function Clubs() {
  const { t } = useLang()
  return (
    <section id="clubs" className="border-y border-cyan/10 bg-black/25">
      <div className={wrap}>
        <Head eyebrow={t(clubsSection.eyebrow)} title={t(clubsSection.title)} intro={t(clubsSection.intro)} />
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {clubs.map(c => (
            <li key={c.name} className="glass flex flex-col items-center rounded-xl p-4 text-center">
              <div className="grid h-20 w-full place-items-center rounded-lg bg-white/95 p-2">
                {c.logo ? (
                  <img src={`/club-logos/${c.logo}`} alt={c.name} className="max-h-16 w-auto max-w-full object-contain" loading="lazy" />
                ) : (
                  <span className="text-sm font-black uppercase text-navy">{c.name}</span>
                )}
              </div>
              <div className="mt-3 text-sm font-bold leading-tight text-white">{c.name}</div>
              <div className="mt-1 text-xs text-gray-400">
                {c.place} · {t(c.zone)}
              </div>
            </li>
          ))}
        </ul>
        <Note>{t(clubsSection.note)}</Note>
      </div>
    </section>
  )
}

export function Rules() {
  const { t } = useLang()
  return (
    <section id="rules" className={wrap}>
      <Head eyebrow={t(rules.eyebrow)} title={t(rules.title)} intro={t(rules.intro)} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rules.items.map(r => (
          <div key={r.title.en} className="glass rounded-xl p-5">
            <Icon name={r.icon} size={22} className="mb-3 text-cyan" />
            <h3 className="font-black uppercase text-white">{t(r.title)}</h3>
            <p className="mt-2 text-sm leading-6 text-gray-300">{t(r.text)}</p>
          </div>
        ))}
      </div>
      <Note>{t(rules.note)}</Note>
    </section>
  )
}

export function Partners() {
  const { t } = useLang()
  return (
    <section id="partners" className="border-y border-cyan/10 bg-black/25">
      <div className={wrap}>
        <Head eyebrow={t(partners.eyebrow)} title={t(partners.title)} intro={t(partners.intro)} />
        <div className="glass mt-8 flex flex-col items-center gap-5 rounded-xl p-6 sm:flex-row">
          <img src="/spice-logo.png" alt="SPICE" className="h-24 w-24 shrink-0 rounded-full" />
          <div>
            <div className="text-xs font-black uppercase tracking-[0.2em] text-cyan">{t(partners.titlePartner.label)}</div>
            <div className="mt-1 text-xl font-black uppercase text-white sm:text-2xl">{partners.titlePartner.name}</div>
            <p className="mt-2 text-sm leading-6 text-gray-300">{t(partners.titlePartner.note)}</p>
          </div>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {partners.items.map(p => (
            <div key={p.title.en} className="glass rounded-xl p-5">
              <Icon name={p.icon} size={24} className="mb-3 text-cyan" />
              <h3 className="font-black uppercase text-white">{t(p.title)}</h3>
              <p className="mt-2 text-sm leading-6 text-gray-300">{t(p.text)}</p>
            </div>
          ))}
        </div>
        <a
          href="#contact"
          className="mt-8 inline-flex items-center gap-2 rounded-md bg-cyan px-5 py-3 text-sm font-black uppercase text-navy shadow-[0_0_28px_rgba(1,208,251,0.45)] transition hover:bg-white"
        >
          {t(partners.cta)}
        </a>
      </div>
    </section>
  )
}

export function Contact() {
  const { t } = useLang()
  return (
    <section id="contact" className={wrap}>
      <Head eyebrow={t(contact.eyebrow)} title={t(contact.title)} intro={t(contact.intro)} />
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {contact.people.map(p => (
          <div key={p.name} className="glass rounded-xl p-5">
            <div className="font-black uppercase text-white">{p.name}</div>
            <div className="text-xs text-gray-400">{t(p.role)}</div>
            <a href={`tel:${p.phone.replace(/\s/g, '')}`} className="mt-4 flex items-center gap-2 text-sm text-gray-200 hover:text-cyan">
              <Phone size={15} className="text-cyan" /> {p.phone}
            </a>
            <a href={`mailto:${p.email}`} className="mt-2 flex items-center gap-2 text-sm text-gray-200 hover:text-cyan">
              <Mail size={15} className="text-cyan" /> {p.email}
            </a>
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap gap-4">
        {contact.links.map(l => (
          <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-cyan hover:text-white">
            {l.label} <ExternalLink size={14} />
          </a>
        ))}
      </div>
    </section>
  )
}

export function Footer() {
  const { t } = useLang()
  return (
    <footer className="border-t border-cyan/20 bg-black/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div className="flex items-center gap-4">
          <img src="/mpl-msra.png" alt="MSRA · Mauritius Padel League" className="h-10 w-auto rounded bg-black/40 object-contain" />
          <div className="text-xs text-gray-300">{footer.org}</div>
        </div>
        <div className="text-xs leading-5 text-gray-400 md:text-right">
          <div>{t(footer.legal)}</div>
          <div>{t(footer.updated)}</div>
        </div>
      </div>
    </footer>
  )
}
