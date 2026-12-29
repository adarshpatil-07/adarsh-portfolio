import { BookMarked, Crown, Film, Sparkles } from 'lucide-react'

import { portfolio } from '../../data/portfolio'

const interestIcons = {
  film: Film,
  'book-marked': BookMarked,
  sparkles: Sparkles,
  crown: Crown,
}

function Interests() {
  return (
    <div className="lg:col-span-6">
      <div className="mb-1 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">Beyond the Code</div>
      <h3 className="mb-3 font-display text-base font-semibold text-[var(--ink-secondary)]">Outside the terminal</h3>

      <div className="grid grid-cols-2 gap-3">
        {portfolio.interests.map((interest) => {
          const Icon = interestIcons[interest.icon]

          return (
            <div key={interest.title} className="surface rounded-xl p-4">
              <div className="mb-1 flex items-center gap-2 text-sm font-semibold text-[var(--ink)]">
                <Icon size={16} className="text-[var(--accent)]" aria-hidden="true" />
                {interest.title}
              </div>
              <p className="text-[13px] leading-snug text-[var(--ink-muted)]">{interest.description}</p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Interests
