import { useState, type FormEvent } from 'react'
import { AtSign, ArrowLeft, Code2, GitBranch, Link as LinkIcon, Mail, Send } from 'lucide-react'
import { Link } from 'react-router-dom'

import { portfolio } from '../data/portfolio'

type FormStatus = { type: 'success' | 'error'; message: string } | null

const socialIconMap = {
  github: GitBranch,
  linkedin: LinkIcon,
  x: AtSign,
  code: Code2,
  terminal: Code2,
  medium: Code2,
  mail: Mail,
}

function ContactPage() {
  const { contact, profile } = portfolio
  const accessKey = import.meta.env.VITE_WEB3FORMS_KEY
  const directSocials = portfolio.socials.filter(({ icon }) => ['github', 'linkedin', 'x'].includes(icon))
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<FormStatus>(null)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus(null)

    const form = event.currentTarget
    const formData = new FormData(form)
    const name = String(formData.get('name') ?? '').trim()
    const email = String(formData.get('email') ?? '').trim()
    const message = String(formData.get('message') ?? '').trim()

    if (!name || !email || !message) {
      setStatus({ type: 'error', message: 'Please complete your name, email, and message.' })
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' })
      return
    }

    if (!accessKey || accessKey === 'your_access_key') {
      setStatus({ type: 'error', message: 'Contact form is not configured yet. Please email me directly instead.' })
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ access_key: accessKey, name, email, message, subject: `Portfolio contact from ${name}` }),
      })
      const result = await response.json() as { success?: boolean; message?: string }

      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Unable to send your message right now.')
      }

      form.reset()
      setStatus({ type: 'success', message: 'Thanks — your message was sent successfully.' })
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Unable to send your message right now.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="page-container min-h-[70vh] max-w-3xl py-9">
      <Link to="/" className="focus-ring mb-6 inline-flex items-center gap-1.5 rounded text-sm font-medium text-[var(--ink-secondary)] hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Back to Home
      </Link>

      <div className="mb-7">
        <div className="mb-1 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">/contact</div>
        <h1 className="mb-2 font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">{contact.heading}</h1>
        <p className="text-base text-[var(--ink-secondary)]">Drop a message below or reach out directly via email or socials. {contact.replyNote}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <form className="surface space-y-4 rounded-xl p-6 md:col-span-7" onSubmit={handleSubmit} noValidate>
          <div>
            <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Name</label>
            <input id="contact-name" name="name" type="text" required placeholder="Your name" className="focus-ring h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)]" />
          </div>
          <div>
            <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Email</label>
            <input id="contact-email" name="email" type="email" required placeholder="you@example.com" className="focus-ring h-10 w-full rounded-md border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)]" />
          </div>
          <div>
            <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-[var(--ink)]">Message</label>
            <textarea id="contact-message" name="message" rows={4} required placeholder="Tell me about your project, role, or idea..." className="focus-ring w-full resize-y rounded-md border border-[var(--border-strong)] bg-[var(--bg)] p-3 text-sm text-[var(--ink)]" />
          </div>
          <button type="submit" disabled={isSubmitting} className="focus-ring inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[var(--ink)] text-sm font-medium text-[var(--bg)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60">
            <Send size={16} aria-hidden="true" />
            <span>{isSubmitting ? 'Sending…' : 'Send message'}</span>
          </button>
          {status && <p role="status" className={`text-sm ${status.type === 'success' ? 'text-[var(--emerald)]' : 'text-[var(--accent)]'}`}>{status.message}</p>}
        </form>

        <div className="space-y-3 md:col-span-5">
          <div className="surface space-y-3 rounded-xl p-5">
            <div className="font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">Direct Channels</div>
            <a href={`mailto:${profile.email}`} className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)] hover:underline"><Mail size={16} className="text-[var(--accent)]" aria-hidden="true" /><span>{profile.email}</span></a>
            {directSocials.map((social) => {
              const Icon = socialIconMap[social.icon]
              return <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2.5 text-sm font-medium text-[var(--ink)] hover:underline"><Icon size={16} className="text-[var(--ink-muted)]" aria-hidden="true" /><span>{social.label}</span></a>
            })}
          </div>
          <div className="surface-muted rounded-xl p-4 text-xs text-[var(--ink-muted)]">{accessKey && accessKey !== 'your_access_key' ? 'Messages are delivered securely through Web3Forms.' : 'Web3Forms is not configured in this environment. Use the email link above to get in touch.'}</div>
        </div>
      </div>
    </main>
  )
}

export default ContactPage
