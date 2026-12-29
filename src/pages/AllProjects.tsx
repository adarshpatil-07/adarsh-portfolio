import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUpRight, ExternalLink, GitBranch, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import { portfolio, type Project } from '../data/portfolio'

function AllProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  useEffect(() => {
    if (!selectedProject) return
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null)
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [selectedProject])

  return (
    <main className="page-container min-h-[70vh] py-9">
      <Link to="/" className="focus-ring mb-6 inline-flex items-center gap-1.5 rounded text-sm font-medium text-[var(--ink-secondary)] hover:underline">
        <ArrowLeft size={16} aria-hidden="true" /> Back to Home
      </Link>
      <div className="mb-7">
        <div className="mb-1 font-mono-meta text-xs uppercase tracking-wider text-[var(--ink-muted)]">/projects</div>
        <h1 className="font-display text-3xl font-bold tracking-tight text-[var(--ink)] sm:text-4xl">All Projects</h1>
        <p className="mt-1.5 text-base text-[var(--ink-secondary)]">Experiments, tools, and systems shaped by curiosity, constraints, and practical problem solving.</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {portfolio.projects.map((project) => <ProjectCard key={project.id} project={project} onOpen={() => setSelectedProject(project)} />)}
      </div>

      {selectedProject && <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />}
    </main>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const statusColor = project.status === 'Live' ? 'var(--emerald)' : 'var(--accent)'
  return (
    <article className="surface project-card-alt group flex cursor-pointer flex-col rounded-xl p-5 focus-ring" tabIndex={0} onClick={onOpen} onKeyDown={(event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()
        onOpen()
      }
    }}>
      {project.image && <div className="mb-4 aspect-video overflow-hidden rounded-lg border border-[var(--border)]"><img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover" onError={(event) => { event.currentTarget.style.display = 'none' }} /></div>}
      <div className="mb-1.5 flex items-start justify-between gap-2">
        <h2 className="font-display text-lg font-bold leading-tight text-[var(--ink)]">{project.title}</h2>
        <span className="shrink-0 font-mono-meta text-xs text-[var(--ink-muted)]">#{project.num}</span>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]"><span className="h-1.5 w-1.5 rounded-full" style={{ background: statusColor }} aria-hidden="true" />{project.status}</span>
        {project.categories.map((category) => <span key={category} className="surface-muted rounded px-2 py-0.5 font-mono-meta text-xs text-[var(--ink-muted)]">{category}</span>)}
      </div>
      <p className="mb-4 flex-1 text-sm leading-relaxed text-[var(--ink-secondary)]">{project.tagline}</p>
      <div className="flex items-end justify-between gap-3 border-t border-[var(--border)] pt-3">
        <div className="flex flex-wrap gap-1.5">{project.stack.map((technology) => <span key={technology} className="surface-muted rounded px-2 py-0.5 font-mono-meta text-xs text-[var(--ink-muted)]">{technology}</span>)}</div>
        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[var(--ink-muted)] group-hover:underline">View Project <ArrowUpRight size={14} aria-hidden="true" /></span>
      </div>
    </article>
  )
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  return (
    <div className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center px-5 py-8" role="presentation" onMouseDown={onClose}>
      <div className="surface max-h-full w-full max-w-2xl overflow-y-auto rounded-xl p-5 shadow-[var(--shadow-md)] sm:p-6" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title" onMouseDown={(event) => event.stopPropagation()}>
        <div className="mb-5 flex items-start justify-between gap-4"><div><span className="font-mono-meta text-xs text-[var(--ink-muted)]">#{project.num}</span><h2 id="project-dialog-title" className="mt-1 font-display text-2xl font-bold text-[var(--ink)]">{project.title}</h2></div><button type="button" onClick={onClose} className="focus-ring rounded-md p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]" aria-label="Close project details"><X size={18} aria-hidden="true" /></button></div>
        <p className="mb-5 leading-relaxed text-[var(--ink-secondary)]">{project.description}</p>
        <p className="mb-5 rounded-md bg-[var(--bg-muted)] px-3 py-2 text-sm text-[var(--ink-secondary)]">{project.highlight}</p>
        <div className="mb-5 space-y-4">
          <div><h3 className="mb-2 font-mono-meta text-xs text-[var(--ink-muted)]">Categories</h3><div className="flex flex-wrap gap-1.5">{project.categories.map((category) => <span key={category} className="rounded-full border border-[var(--border)] bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink-secondary)]">{category}</span>)}</div></div>
          <div><h3 className="mb-2 font-mono-meta text-xs text-[var(--ink-muted)]">Tech stack</h3><div className="flex flex-wrap gap-1.5">{project.stack.map((technology) => <span key={technology} className="rounded border border-[var(--border)] px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink)]">{technology}</span>)}</div></div>
        </div>
        <div className="flex flex-wrap gap-2">
          {project.sourceUrl && <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--ink)] px-4 text-sm font-medium text-[var(--bg)]"><GitBranch size={15} aria-hidden="true" />View Source</a>}
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--ink)]"><ExternalLink size={15} aria-hidden="true" />Live Demo</a>}
        </div>
      </div>
    </div>
  )
}

export default AllProjects
