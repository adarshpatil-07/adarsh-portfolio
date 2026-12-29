import { ArrowUpRight, GitMerge } from 'lucide-react'

import { portfolio, type OpenSourcePR } from '../../data/portfolio'

function OpenSource() {
  const { openSource } = portfolio

  return (
    <section id="opensource" className="hairline-b scroll-mt-16 py-8">
      <div className="page-container">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <div className="mb-1 font-mono-meta text-xs text-[var(--ink-muted)]">02 / Public Work</div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">Open Source Contributions</h2>
          </div>
          <a href={portfolio.github.allMergedPrsUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex items-center gap-1 text-sm font-medium text-[var(--accent)] hover:underline">
            <span>View all PRs</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="surface mt-4 divide-y divide-[var(--border)] rounded-xl">
          {openSource.map((pullRequest) => <PullRequestCard key={`${pullRequest.repo}-${pullRequest.prNumber}`} pullRequest={pullRequest} />)}
        </div>
      </div>
    </section>
  )
}

function PullRequestCard({ pullRequest }: { pullRequest: OpenSourcePR }) {
  const content = (
    <>
      <div className="mb-1 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <GitMerge size={16} className="shrink-0 text-[var(--emerald)]" aria-hidden="true" />
          <span className="truncate text-[15px] font-semibold text-[var(--ink)]">{pullRequest.repo}</span>
          <span className="shrink-0 font-mono-meta text-xs text-[var(--ink-muted)]">#{pullRequest.prNumber}</span>
        </div>
        <span className={`shrink-0 rounded px-2 py-0.5 font-mono-meta text-xs ${pullRequest.status === 'Merged' ? 'bg-[var(--emerald-soft)] text-[var(--emerald)]' : 'bg-[var(--accent-soft)] text-[var(--accent-ink)]'}`}>
          {pullRequest.status}
        </span>
      </div>
      <p className="pl-6 text-sm text-[var(--ink-secondary)]">{pullRequest.title}</p>
    </>
  )

  if (!pullRequest.url) {
    return <div className="px-4 py-3.5">{content}</div>
  }

  return (
    <a href={pullRequest.url} target="_blank" rel="noopener noreferrer" className="focus-ring block px-4 py-3.5 transition-opacity hover:opacity-85 first:rounded-t-xl last:rounded-b-xl">
      {content}
    </a>
  )
}

export default OpenSource
