
import { useState } from 'react'
import { ArrowDownRight, AtSign, BookOpen, Check, Code2, Copy, FileText, GitBranch, Link as LinkIcon, Mail, Terminal } from 'lucide-react'

import heroImage from '../../assets/hero.png'
import heroAltImage from '../../assets/hero2.png'
import { portfolio } from '../../data/portfolio'

const socialIconMap = { github: GitBranch, linkedin: LinkIcon, x: AtSign, mail: Mail, code: Code2, terminal: Terminal, medium: BookOpen }
const yinYangHints = ['yo, click here!', 'plot twist · duality', 'same dev, diff lore', 'aura +1000, elo -500', 'okay go look at projects']

function YinYangIcon() {
  return <svg className="yinyang-svg h-full w-full" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><circle cx="50" cy="50" r="47" fill="#FFFFFF" stroke="#141413" strokeWidth="5" /><path d="M50,3 A47,47 0 0,1 50,97 A23.5,23.5 0 0,1 50,50 A23.5,23.5 0 0,0 50,3 Z" fill="#141413" /><circle cx="50" cy="26.5" r="7.5" fill="#141413" /><circle cx="50" cy="73.5" r="7.5" fill="#FFFFFF" /></svg>
}

function Hero() {
  const [copied, setCopied] = useState(false)
  const [showAlternateProfile, setShowAlternateProfile] = useState(false)
  const [yinYangClicks, setYinYangClicks] = useState(0)
  const { profile } = portfolio
  const profileImages = { [profile.avatarImage]: heroImage, [profile.avatarAlternateImage]: heroAltImage }

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 2000) } catch { setCopied(false) }
  }

  const toggleProfile = () => { setShowAlternateProfile((previous) => !previous); setYinYangClicks((previous) => previous + 1) }
  const yinYangHint = yinYangHints[yinYangClicks % yinYangHints.length]

  return (
    <section id="top" className="hairline-b pb-8 pt-9 sm:pb-9 sm:pt-11" aria-labelledby="hero-heading">
      <div className="page-container"><div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-10">
        <div className="order-2 md:col-span-8 md:order-1">
          <div className="mb-3.5 flex flex-wrap items-center gap-2.5"><span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--emerald-soft)] px-3 py-1 font-mono-meta text-xs font-medium text-[var(--emerald)]"><span className="h-2 w-2 rounded-full bg-[var(--emerald)]" aria-hidden="true" />{profile.availability}</span><span className="font-mono-meta text-xs text-[var(--ink-muted)]">{profile.location} · {profile.cohort}</span></div>

          <div className="flex flex-col gap-4">
            <h1 id="hero-heading" className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--ink)] sm:text-5xl">
              {profile.name}
            </h1>

            <p className="text-[15px] font-medium text-[var(--accent)] sm:text-base">
              {profile.roleLine}
            </p>

            <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
              {profile.heroTagline}
            </p>
          </div>

          <div className="mb-5 mt-5 flex flex-wrap items-center gap-2.5"><a href="#projects" style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }} className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90"><span>View Projects</span><ArrowDownRight size={16} aria-hidden="true" /></a><a href={profile.resumeUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--ink)] transition-opacity hover:opacity-90"><FileText size={16} aria-hidden="true" /><span>Resume PDF</span></a><button type="button" onClick={copyEmail} className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-opacity hover:opacity-90" aria-label="Copy email address">{copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}<span>{copied ? 'Copied' : profile.email}</span></button></div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-meta text-[13px] text-[var(--ink-muted)]">{portfolio.socials.filter(({ icon }) => icon !== 'mail').map(({ label, href, icon }) => { const Icon = socialIconMap[icon]; return <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-1.5 rounded text-[var(--ink-secondary)] hover:underline"><Icon size={16} aria-hidden="true" />{label}</a> })}</div>
        </div>

        <div className="order-1 flex items-center justify-start md:col-span-4 md:order-2 md:justify-end"><div className="relative inline-block"><div className="avatar-wrap relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-muted)] shadow-[var(--shadow-sm)] sm:h-40 sm:w-40 md:h-52 md:w-52"><img src={profileImages[profile.avatarImage]} alt={`${profile.name} profile`} className={`avatar-frame avatar-img-layer absolute inset-0 h-full w-full object-cover ${showAlternateProfile ? 'scale-95 opacity-0' : 'scale-100 opacity-100'}`} /><img src={profileImages[profile.avatarAlternateImage]} alt={`${profile.name} alternate profile`} className={`avatar-frame avatar-img-layer absolute inset-0 h-full w-full object-cover ${showAlternateProfile ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`} /></div>
          <button type="button" onClick={toggleProfile} className={`yinyang-btn focus-ring absolute -bottom-2.5 -right-2.5 z-20 flex cursor-pointer items-center justify-center p-0.5 ${showAlternateProfile ? 'yinyang-btn-active' : ''}`} aria-label="Switch profile picture" aria-pressed={showAlternateProfile} title="Flip profile pic (Yin-Yang)"><YinYangIcon /></button>
          <div className="hand-note pointer-events-none absolute -right-32 bottom-2 hidden w-28 select-none flex-col items-start xl:flex" aria-hidden="true"><span className="font-hand whitespace-nowrap text-[21px] font-semibold leading-none -rotate-6">{yinYangHint}</span><svg className="mt-0.5 -ml-5 h-10 w-16" viewBox="0 0 80 48" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M62 6 C 46 28, 28 32, 8 28" /><path d="M15 21 L 6 28 L 15 35" /></svg></div>
          <div className="hand-note pointer-events-none mt-3 flex select-none items-center justify-end gap-1 pr-1 xl:hidden" aria-hidden="true"><span className="font-hand text-[18px] font-semibold leading-none -rotate-3">{yinYangHint === yinYangHints[0] ? 'yo, click the yin-yang' : yinYangHint}</span><svg className="-mt-3 h-5 w-6 -rotate-12" viewBox="0 0 36 28" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"><path d="M6 22 C 16 18, 22 12, 26 4" /><path d="M19 8 L 26 3 L 29 12" /></svg></div>
        </div></div>
      </div></div>
    </section>
  )
}

export default Hero
