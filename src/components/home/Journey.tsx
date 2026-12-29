import { portfolio } from '../../data/portfolio'

const toneColors = {
  accent: 'var(--accent)',
  emerald: 'var(--emerald)',
  muted: 'var(--ink-muted)',
}

function Journey() {
  return (
    <div id="experience" className="lg:col-span-7">
      <div className="mb-1 font-mono-meta text-xs text-[var(--ink-muted)]">03 / Education &amp; Journey</div>
      <h2 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">Journey</h2>

      <div className="relative space-y-4 border-l border-[var(--border-strong)] pl-5">
        {portfolio.journey.map((entry) => (
          <div key={`${entry.title}-${entry.period}`} className="relative">
            <span className="absolute -left-[25px] top-1.5 h-2.5 w-2.5 rounded-full" style={{ backgroundColor: toneColors[entry.tone] }} aria-hidden="true" />
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[15px] font-semibold text-[var(--ink)]">{entry.title}</h3>
              <span className="font-mono-meta text-xs text-[var(--ink-muted)]">{entry.period}</span>
            </div>
            <p className="text-sm text-[var(--ink-secondary)]">{entry.subtitle}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Journey
