import { useState } from 'react'
import {
  ArrowDownRight,
  AtSign,
  BookOpen,
  Check,
  Code2,
  Copy,
  FileText,
  GitBranch,
  Link as LinkIcon,
  Mail,
  Terminal,
} from 'lucide-react'

import heroImage from '../../assets/hero.png'
import { portfolio } from '../../data/portfolio'

const socialIconMap = {
  github: GitBranch,
  linkedin: LinkIcon,
  x: AtSign,
  mail: Mail,
  code: Code2,
  terminal: Terminal,
  medium: BookOpen,
}

function Hero() {
  const [copied, setCopied] = useState(false)
  const [avatarSrc, setAvatarSrc] = useState(portfolio.profile.avatarImage)
  const { profile } = portfolio

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="top" className="hairline-b py-9 sm:py-11" aria-labelledby="hero-heading">
      <div className="page-container">
        <div className="grid grid-cols-1 items-center gap-7 md:grid-cols-12 md:gap-10">
          <div className="order-2 md:col-span-8 md:order-1">
            <div className="mb-3.5 flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--emerald-soft)] px-3 py-1 font-mono-meta text-xs font-medium text-[var(--emerald)]">
                <span className="h-2 w-2 rounded-full bg-[var(--emerald)]" aria-hidden="true" />
                {profile.availability}
              </span>
              <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                {profile.location} · {profile.cohort}
              </span>
            </div>

            <div className="flex flex-col gap-4">
              <h1
                id="hero-heading"
                className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[var(--ink)] sm:text-5xl"
              >
                {profile.name}
              </h1>

              <p className="text-[15px] font-medium text-[var(--accent)] sm:text-base">
                {profile.roleLine}
              </p>

              <p className="max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                {profile.heroTagline}
              </p>
            </div>

            <div className="mb-5 mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href="#projects"
                style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90"
              >
                <span>View Projects</span>
                <ArrowDownRight size={16} aria-hidden="true" />
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--ink)] transition-opacity hover:opacity-90"
              >
                <FileText size={16} aria-hidden="true" />
                <span>Resume PDF</span>
              </a>

              <button
                type="button"
                onClick={copyEmail}
                className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 text-sm font-medium text-[var(--ink-secondary)] transition-opacity hover:opacity-90"
                aria-label="Copy email address"
              >
                {copied ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <Copy size={14} aria-hidden="true" />
                )}
                <span>{copied ? 'Copied' : profile.email}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-meta text-[13px] text-[var(--ink-muted)]">
              {portfolio.socials.filter(({ icon }) => icon !== 'mail').map(({ label, href, icon }) => {
                const Icon = socialIconMap[icon]

                return (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="focus-ring inline-flex items-center gap-1.5 rounded text-[var(--ink-secondary)] hover:underline"
                  >
                    <Icon size={16} aria-hidden="true" />
                    {label}
                  </a>
                )
              })}
            </div>
          </div>

          <div className="order-1 flex md:col-span-4 md:order-2 md:justify-end">
            <div className="avatar-wrap relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-muted)] shadow-[var(--shadow-sm)] sm:h-40 sm:w-40 md:h-52 md:w-52">
              <img
                src={avatarSrc}
                alt={`${profile.name} portfolio illustration`}
                onError={() => setAvatarSrc(heroImage)}
                className="avatar-frame h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero