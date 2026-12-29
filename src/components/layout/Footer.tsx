import { AtSign, Code2, GitBranch, Link as LinkIcon, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'

import { portfolio } from '../../data/portfolio'

const socialIconMap = {
  github: GitBranch,
  linkedin: LinkIcon,
  x: AtSign,
  mail: Mail,
  code: Code2,
  terminal: Code2,
  medium: LinkIcon,
}

function Footer() {
  const footerSocials = portfolio.socials.filter(({ icon }) => ['github', 'linkedin', 'x', 'mail'].includes(icon))

  return (
    <footer className="page-container mt-4 pb-8">
      {portfolio.profile.footerBannerImage && (
        <div className="mb-4 h-24 w-full overflow-hidden rounded-lg bg-[var(--bg-muted)] sm:h-32" aria-hidden="true" />
      )}
      <div className="hairline-t flex flex-col items-center justify-between gap-3 pt-4 font-mono-meta text-xs text-[var(--ink-muted)] sm:flex-row">
        <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 sm:justify-start">
          <span>© {portfolio.profile.year} {portfolio.profile.name}</span>
          <span aria-hidden="true">·</span>
          <span>{portfolio.profile.visitorsCount} visitors</span>
        </div>

        <div className="flex items-center gap-4">
          {footerSocials.map((social) => {
            const Icon = socialIconMap[social.icon]
            const isEmail = social.href.startsWith('mailto:')
            return (
              <a key={social.label} href={social.href} target={isEmail ? undefined : '_blank'} rel={isEmail ? undefined : 'noopener noreferrer'} className="focus-ring rounded text-[var(--ink)] opacity-75 transition-opacity hover:opacity-100" aria-label={social.label}>
                <Icon size={16} aria-hidden="true" />
              </a>
            )
          })}
        </div>
      </div>

      <nav className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[var(--ink-muted)] sm:justify-end" aria-label="Footer navigation">
        <Link to="/#projects" className="hover:text-[var(--ink)]">Projects</Link>
        <Link to="/#opensource" className="hover:text-[var(--ink)]">Open Source</Link>
        <Link to="/#about" className="hover:text-[var(--ink)]">About</Link>
        <Link to="/contact" className="hover:text-[var(--ink)]">Contact</Link>
      </nav>
    </footer>
  )
}

export default Footer
