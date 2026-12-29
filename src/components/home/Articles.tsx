import { ArrowUpRight } from 'lucide-react'

import { portfolio } from '../../data/portfolio'

function Articles() {
  return (
    <div id="blogs">
      <div className="mb-1 font-mono-meta text-xs text-[var(--ink-muted)]">05 / Writing</div>
      <h2 className="mb-4 font-display text-xl font-bold tracking-tight text-[var(--ink)] sm:text-2xl">Recent Article</h2>

      <div className="space-y-3">
        {portfolio.articles.map((article) => {
          const content = (
            <>
              <div className="mb-2 flex items-center justify-between gap-3 font-mono-meta text-xs text-[var(--ink-muted)]">
                <span>{article.platform} · {article.date}</span>
                {article.url && <ArrowUpRight size={16} className="shrink-0 text-[var(--accent)]" aria-hidden="true" />}
              </div>
              <h3 className="mb-3 font-display text-base font-semibold leading-snug text-[var(--ink)]">{article.title}</h3>
              <div className="flex flex-wrap gap-1.5">
                {article.tags.map((tag) => (
                  <span key={tag} className="surface-muted rounded px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink-secondary)]">{tag}</span>
                ))}
              </div>
            </>
          )

          return article.url ? (
            <a key={`${article.platform}-${article.title}`} href={article.url} target="_blank" rel="noopener noreferrer" className="surface project-card-alt focus-ring block rounded-xl p-5">
              {content}
            </a>
          ) : (
            <div key={`${article.platform}-${article.title}`} className="surface block rounded-xl p-5">
              {content}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default Articles
