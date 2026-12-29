import { ArrowRight, Mail } from 'lucide-react'

import { portfolio } from '../../data/portfolio'

function Contact() {
  const { contact } = portfolio
  const email = portfolio.profile.email

  return (
    <section id="contact" className="scroll-mt-16 pb-4 pt-8">
      <div className="surface flex flex-col justify-between gap-5 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-7">
        <div>
          <div className="mb-1.5 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">07 / Get in Touch</div>
          <h2 className="mb-1.5 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">{contact.heading}</h2>
          <p className="text-[15px] text-[var(--ink-secondary)]">{contact.subheading}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <a href={`mailto:${email}`} style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }} className="focus-ring inline-flex h-10 items-center gap-2 rounded-md px-5 text-sm font-medium transition-opacity hover:opacity-90">
            <Mail size={16} aria-hidden="true" />
            <span>{contact.ctaLabel}</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
          <a href={`mailto:${email}`} className="focus-ring inline-flex h-10 items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--ink)] transition-opacity hover:opacity-90">
            <Mail size={16} aria-hidden="true" />
            <span>{email}</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
