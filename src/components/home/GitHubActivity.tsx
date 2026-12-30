import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, CalendarDays, GitBranch } from 'lucide-react'

import { portfolio } from '../../data/portfolio'

type ContributionDay = {
  date: string
  contributionCount: number
  contributionLevel: string
  color: string
}

type GitHubData = {
  mergedPullRequests: number
  publicRepos: number
  totalContributions: number
  weeks: Array<{ contributionDays: ContributionDay[] }>
}

type LoadState = 'loading' | 'ready' | 'error'

function calculateStreaks(days: ContributionDay[]) {
  const sortedDays = [...days].sort((a, b) => a.date.localeCompare(b.date))
  let longest = 0
  let run = 0

  for (const day of sortedDays) {
    if (day.contributionCount > 0) {
      run += 1
      longest = Math.max(longest, run)
    } else {
      run = 0
    }
  }

  let current = 0
  for (let index = sortedDays.length - 1; index >= 0 && sortedDays[index].contributionCount > 0; index -= 1) current += 1
  return { current, longest }
}

function GitHubActivity() {
  const { github } = portfolio
  const [data, setData] = useState<GitHubData | null>(null)
  const [loadState, setLoadState] = useState<LoadState>('loading')

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/github', { signal: controller.signal })
      .then(async (response) => {
        const payload = await response.json() as GitHubData | { error?: string }
        if (!response.ok || 'error' in payload) throw new Error(('error' in payload ? payload.error : undefined) || 'Unable to load GitHub data.')
        return payload
      })
      .then((payload) => {
        setData(payload as GitHubData)
        setLoadState('ready')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setLoadState('error')
      })
    return () => controller.abort()
  }, [])

  const contributionDays = useMemo(() => data?.weeks.flatMap((week) => week.contributionDays) || [], [data])
  const streaks = useMemo(() => calculateStreaks(contributionDays), [contributionDays])
  const isLoading = loadState === 'loading'
  const liveUnavailable = loadState === 'error' || !data
  const metricValue = (value: number | string | undefined) => isLoading ? '…' : value ?? '—'
  const languageLabel = github.topLanguages.map(({ name, percent }) => `${name} ${percent}%`).join(', ')

  const stats = [
    { value: metricValue(data?.totalContributions), label: 'Contribs (1 yr)' },
    { value: metricValue(data ? `${streaks.longest}d` : undefined), label: 'Longest streak' },
    { value: metricValue(data?.publicRepos), label: 'Public repos' },
    { value: metricValue(data?.mergedPullRequests), label: 'Merged PRs', highlight: true },
  ]

  return (
    <section id="github-activity" className="hairline-b py-7" aria-label="GitHub activity and contributions calendar">
      <div className="page-container">
        <div className="mb-5 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:col-span-7">
            {stats.map((stat) => (
              <div key={stat.label} className="pr-3 sm:border-r sm:border-[var(--border)] last:border-r-0">
                <div className={`mb-1.5 font-display text-2xl font-bold leading-none ${stat.highlight ? 'text-[var(--emerald)]' : 'text-[var(--ink)]'}`}>{stat.value}</div>
                <div className="font-mono-meta text-xs text-[var(--ink-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="border-[var(--border)] lg:col-span-5 lg:border-l lg:pl-6">
            <div className="mb-2 flex items-center justify-between gap-2 whitespace-nowrap font-mono-meta text-xs">
              <span className="truncate text-[var(--ink-muted)]">Top languages{data ? ` · ${data.totalContributions} total` : ''}</span>
              <a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex shrink-0 items-center gap-1 rounded text-[var(--accent)] hover:underline">GitHub Profile <ArrowUpRight size={14} aria-hidden="true" /></a>
            </div>
            <div className="mb-2 flex h-2.5 w-full gap-0.5 overflow-hidden rounded-full bg-[var(--bg-muted)]" role="img" aria-label={`Language breakdown: ${languageLabel}`}>
              {github.topLanguages.map((language) => <div key={language.name} className="lang-bar-seg h-full" style={{ width: `${language.percent}%`, backgroundColor: language.color }} title={`${language.name}: ${language.percent}%`} />)}
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono-meta text-xs text-[var(--ink-secondary)]">
              {github.topLanguages.map((language) => <span key={language.name} className="inline-flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: language.color }} aria-hidden="true" />{language.name} {language.percent}%</span>)}
            </div>
          </div>
        </div>

        <div className="surface rounded-xl p-4 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-sm font-medium text-[var(--ink)]">
              <CalendarDays size={16} className="text-[var(--emerald)]" aria-hidden="true" />
              <span>{isLoading ? 'Loading GitHub contributions…' : data ? `${data.totalContributions} contributions in the last year` : 'GitHub contributions unavailable'}</span>
              {data && <span className="hidden font-mono-meta text-xs text-[var(--ink-muted)] sm:inline">· {streaks.current}-day current streak</span>}
            </div>
            <div className="flex items-center gap-1.5 font-mono-meta text-[11px] text-[var(--ink-muted)]" aria-hidden="true"><span>Less</span>{[0, 1, 2, 3, 4].map((level) => <span key={level} className="h-2.5 w-2.5 rounded-[2px] bg-[var(--bg-muted)]" />)}<span>More</span></div>
          </div>

          {data && contributionDays.length > 0 ? (
            <div className="overflow-x-auto pb-1">
              <div className="grid min-w-max grid-flow-col grid-rows-7 gap-[3.5px]" aria-label="GitHub contribution heatmap">
                {data.weeks.flatMap((week) => week.contributionDays).map((day) => <span key={day.date} className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: day.color }} title={`${day.contributionCount} contributions on ${day.date}`} aria-label={`${day.contributionCount} contributions on ${day.date}`} />)}
              </div>
            </div>
          ) : (
            <div className="flex min-h-28 w-full min-w-0 items-center justify-center rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-muted)]/40 px-4 text-center">
              <div className="max-w-md"><GitBranch size={18} className="mx-auto mb-2 text-[var(--ink-muted)]" aria-hidden="true" /><p className="text-sm font-medium text-[var(--ink-secondary)]">{isLoading ? 'Loading live contribution activity…' : 'Contribution activity is unavailable right now.'}</p><p className="mt-1 font-mono-meta text-[11px] text-[var(--ink-muted)]">{isLoading ? 'GitHub data is being requested securely.' : 'Connect a server-side GitHub token to enable the live graph.'}</p></div>
            </div>
          )}

          <div className="mt-2 flex items-center justify-between gap-3 font-mono-meta text-[11px] text-[var(--ink-muted)]"><span>{liveUnavailable ? 'Live activity data is not available.' : 'Live GitHub contribution activity.'}</span><a href={github.profileUrl} target="_blank" rel="noopener noreferrer" className="shrink-0 text-[var(--ink-secondary)] hover:underline">Live graph ↗</a></div>
        </div>
      </div>
    </section>
  )
}

export default GitHubActivity
