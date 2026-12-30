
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
  Terminal,
} from 'lucide-react'

import heroImage from '../../assets/hero.png'
import heroAltImage from '../../assets/hero2.png'
import { portfolio } from '../../data/portfolio'

const socialIcons = {
  github: GitBranch,
  linkedin: LinkIcon,
  x: AtSign,
  code: Code2,
  terminal: Terminal,
  medium: BookOpen,
} as const

const yinYangHints = [
  'yo, click here!',
  'plot twist · duality',
  'same dev, diff lore',
  'aura +1000, elo -500',
  'okay go look at projects',
]

function YinYangIcon() {
  return (
    <svg
      className="yinyang-svg h-full w-full"
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="#FFFFFF"
        stroke="#141413"
        strokeWidth="5"
      />
      <path
        d="M50,3 A47,47 0 0,1 50,97 A23.5,23.5 0 0,1 50,50 A23.5,23.5 0 0,0 50,3 Z"
        fill="#141413"
      />
      <circle cx="50" cy="26.5" r="7.5" fill="#141413" />
      <circle cx="50" cy="73.5" r="7.5" fill="#FFFFFF" />
    </svg>
  )
}

function Hero() {
  const [copied, setCopied] = useState(false)
  const [showAlternateProfile, setShowAlternateProfile] = useState(false)
  const [yinYangClicks, setYinYangClicks] = useState(0)

  const { profile } = portfolio
  const hint = yinYangHints[yinYangClicks % yinYangHints.length]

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
    <section
      id="top"
      className="hairline-b pb-8 pt-8 sm:pb-10 sm:pt-12"
      aria-labelledby="hero-heading"
    >
      <div className="page-container">
        <div className="mb-6 flex items-center justify-between gap-4 sm:mb-7">
          <div className="flex min-w-0 items-center gap-4 sm:gap-5">
            <div className="relative shrink-0">
              <div
                className="avatar-wrap relative h-[78px] w-[78px] overflow-hidden rounded-xl sm:h-24 sm:w-24"
                style={{
                  border: '1px solid var(--border-strong)',
                  background: 'var(--bg-muted)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <img
                  src={heroImage}
                  alt={`${profile.name} portrait — Day side`}
                  className={`avatar-frame avatar-img-layer absolute inset-0 h-full w-full object-cover ${
                    showAlternateProfile
                      ? 'scale-95 opacity-0'
                      : 'scale-100 opacity-100'
                  }`}
                />

                <img
                  src={heroAltImage}
                  alt={`${profile.name} portrait — After-hours side`}
                  className={`avatar-frame avatar-img-layer absolute inset-0 h-full w-full object-cover ${
                    showAlternateProfile
                      ? 'scale-100 opacity-100'
                      : 'scale-105 opacity-0'
                  }`}
                />
              </div>

              <button
                type="button"
                onClick={() => {
                  setShowAlternateProfile((value) => !value)
                  setYinYangClicks((value) => value + 1)
                }}
                className="yinyang-btn focus-ring absolute -bottom-2 -right-2 z-20 flex h-[30px] w-[30px] cursor-pointer items-center justify-center p-0.5"
                aria-label="Switch profile picture"
                aria-pressed={showAlternateProfile}
                title="Flip profile pic (Yin-Yang)"
              >
                <YinYangIcon />
              </button>
            </div>

            <div className="min-w-0">
              <h1
                id="hero-heading"
                className="font-display truncate text-2xl font-bold leading-tight tracking-tight sm:text-3xl"
              >
                {profile.name}
              </h1>

              <p className="hero-eyebrow mt-0.5 truncate">
                {profile.cohort.toLowerCase()}
                &nbsp; / &nbsp;
                {profile.location.toLowerCase()}
              </p>

              <div className="mt-1.5 flex items-center gap-2 font-mono-meta text-xs text-[var(--ink-secondary)]">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ink)]" />
                <span className="truncate">
                  {profile.availability.toLowerCase()}
                </span>
              </div>
            </div>
          </div>

          <div
            className="hand-note hidden shrink-0 select-none items-center gap-1.5 sm:flex"
            aria-hidden="true"
          >
            <svg
              className="h-5 w-6 rotate-12 opacity-75"
              viewBox="0 0 36 28"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M30 8 C 20 12, 12 16, 4 22" />
              <path d="M11 23 L 3 23 L 6 15" />
            </svg>

            <span className="font-hand text-[20px] font-medium leading-none -rotate-3 whitespace-nowrap">
              {hint}
            </span>
          </div>
        </div>

        <div
          className="hand-note -mt-4 mb-4 flex items-center gap-1 pl-2 select-none sm:hidden"
          aria-hidden="true"
        >
          <span className="font-hand text-[17px] font-medium leading-none">
            ↑ tap the yin-yang
          </span>
        </div>

        <div className="mb-4">
          <p className="font-editorial max-w-3xl text-[40px] leading-[1.03] tracking-tight sm:text-[56px]">
            I build software that{' '}
            <span className="font-normal italic text-[var(--ink-secondary)]">
              actually ships.
            </span>
          </p>
        </div>

        <div className="mb-6">
          <p className="max-w-2xl text-[15.5px] leading-[1.65] text-[var(--ink-secondary)] sm:text-[17px]">
            Computer Engineering student shipping{' '}
            <span className="hl-ink">full-stack products</span> and{' '}
            <span className="hl-ink">AI tools</span>—from{' '}
            <span className="hl-mark">FastAPI</span> backends and{' '}
            <span className="hl-mark">React</span> interfaces to RAG pipelines
            and autonomous agents. Contributing to{' '}
            <span className="hl-ink">open source</span> to learn in public.
          </p>
        </div>

        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <a
            href="#projects"
            className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md px-4 text-sm font-medium transition-opacity hover:opacity-90"
            style={{
              backgroundColor: 'var(--ink)',
              color: 'var(--bg)',
            }}
          >
            <span>View projects</span>
            <ArrowDownRight size={16} aria-hidden="true" />
          </a>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--ink)] transition-opacity hover:opacity-85"
          >
            <FileText size={16} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={copyEmail}
            className="focus-ring inline-flex h-10 max-w-full items-center gap-1.5 rounded-md border border-[var(--border)] px-3.5 font-mono-meta text-[13px] text-[var(--ink-secondary)] transition-opacity hover:opacity-85"
            aria-label="Copy email address"
          >
            {copied ? (
              <Check size={14} aria-hidden="true" />
            ) : (
              <Copy size={14} aria-hidden="true" />
            )}

            <span className="truncate">
              {copied ? 'Copied' : profile.email}
            </span>
          </button>
        </div>

        <div className="hairline-t flex flex-wrap items-center gap-x-5 gap-y-2 pt-4 font-mono-meta text-[13px] text-[var(--ink-muted)]">
          {portfolio.socials
            .filter(({ icon }) => icon !== 'mail')
            .map(({ label, href, icon }) => {
              const Icon = socialIcons[icon as keyof typeof socialIcons]

              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex items-center gap-1.5 rounded text-[var(--ink-secondary)] opacity-80 hover:opacity-100 hover:underline"
                >
                  <Icon size={14} aria-hidden="true" />
                  {label}
                </a>
              )
            })}
        </div>
      </div>
    </section>
  )
}

export default Hero
