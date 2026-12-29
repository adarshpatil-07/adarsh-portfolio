import { ArrowUpRight, CalendarDays, GitBranch } from 'lucide-react'

import { portfolio } from '../../data/portfolio'

function GitHubActivity() {
  const { github, stats } = portfolio
  const contributionStat = stats[0]
  const currentStreak = `${github.currentStreakDays}-day current streak`
  const languageLabel = github.topLanguages.map(({ name, percent }) => `${name} ${percent}%`).join(', ')

  return (
    <section id="github-activity" className="hairline-b py-7" aria-label="GitHub activity and contributions calendar">
      <div className="page-container">
        <div className="mb-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
            {stats.map((stat) => (
              <div key={stat.label} className="pr-3 sm:border-r sm:border-[var(--border)] last:border-r-0">
                <div className={`mb-1.5 font-display text-2xl font-bold leading-none ${stat.highlight ? 'text-[var(--emerald)]' : 'text-[var(--ink)]'}`}>
                  {stat.value}
                </div>
                <div className="font-mono-meta text-xs text-[var(--ink-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="border-[var(--border)] lg:col-span-5 lg:border-l lg:pl-6">
            <div className="mb-2 flex items-center justify-between gap-2 whitespace-nowrap font-mono-meta text-xs">
              <span className="truncate text-[var(--ink-muted)]">Top languages · {github.contributionsSince2025} total</span>
              <a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex shrink-0 items-center gap-1 rounded text-[var(--accent)] hover:underline">
                GitHub Profile
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>

            <div className="mb-2 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-[var(--bg-muted)]" role="img" aria-label={`Language breakdown: ${languageLabel}`}>
              {github.topLanguages.map((language) => (
                <div
                  key={language.name}
                  className="lang-bar-seg h-full"
                  style={{ width: `${language.percent}%`, backgroundColor: language.color }}
                  title={`${language.name}: ${language.percent}%`}
                />
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-meta text-xs text-[var(--ink-secondary)]">
              {github.topLanguages.map((language) => (
                <span key={language.name} className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: language.color }} aria-hidden="true" />
                  {language.name} {language.percent}%
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="surface rounded-xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
              <CalendarDays size={16} className="text-[var(--emerald)]" aria-hidden="true" />
              <span>{contributionStat.value} contributions in the last year</span>
              <span className="hidden font-mono-meta text-xs text-[var(--ink-muted)] sm:inline">· {currentStreak}</span>
            </div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[11px] text-[var(--ink-muted)]" aria-hidden="true">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((level) => <span key={level} className="h-2.5 w-2.5 rounded-[2px] bg-[var(--bg-muted)]" />)}
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="flex min-h-28 min-w-[42rem] items-center justify-center rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)]/40 px-4 text-center">
              <div className="max-w-md">
                <GitBranch size={18} className="mx-auto mb-2 text-[var(--ink-muted)]" aria-hidden="true" />
                <p className="text-sm font-medium text-[var(--ink-secondary)]">Contribution activity is waiting for live GitHub data.</p>
                <p className="mt-1 font-mono-meta text-[11px] text-[var(--ink-muted)]">The heatmap will populate when the integration is connected.</p>
              </div>
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between gap-3 font-mono-meta text-[11px] text-[var(--ink-muted)]">
            <span>Heatmap unavailable until live activity data is integrated.</span>
            <a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[var(--ink-secondary)] hover:underline">Live graph ↗</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default GitHubActivity
