import { useEffect, useState } from 'react'
import { ArrowLeft, ExternalLink, Globe2, GitBranch, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import { portfolio, type Project } from '../data/portfolio'
import selfHealPreview from '../components/projects/selfheal-agent.png'

function getProjectImage(project: Project) {
  return project.id === 'selfheal-agent' ? selfHealPreview : project.image
}

function GitHubIcon() {
  return <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden="true" fill="currentColor"><path d="M8 0C3.58 0 0 3.64 0 8.13c0 3.59 2.29 6.63 5.47 7.7.4.08.55-.18.55-.39 0-.19-.01-.83-.01-1.51-2.01.45-2.53-.5-2.69-.96-.09-.24-.48-.96-.82-1.15-.28-.16-.68-.56-.01-.57.63-.01 1.08.59 1.23.84.72 1.24 1.87.89 2.33.68.07-.53.28-.89.51-1.1-1.78-.21-3.64-.91-3.64-4.02 0-.89.31-1.62.82-2.19-.08-.2-.36-1.04.08-2.16 0 0 .67-.22 2.2.84A7.4 7.4 0 0 1 8 3.83c.68 0 1.36.09 2 .28 1.53-1.06 2.2-.84 2.2-.84.44 1.12.16 1.96.08 2.16.51.57.82 1.3.82 2.19 0 3.12-1.87 3.81-3.65 4.02.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.47.55.39A8.01 8.01 0 0 0 16 8.13C16 3.64 12.42 0 8 0Z" /></svg>
}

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
      <div className="mb-4 aspect-video overflow-hidden rounded-lg border border-[var(--border)]">{getProjectImage(project) ? <img src={getProjectImage(project) as string} alt={`${project.title} preview`} className="h-full w-full object-cover" /> : <div className="project-image-fallback"><span>{project.title}</span><small>Project preview</small></div>}</div>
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
        <div className="flex shrink-0 items-center gap-1.5">
          <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="project-link-icon focus-ring" aria-label={`Open ${project.title} on GitHub`} title="View source on GitHub"><GitHubIcon /></a>
          {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={(event) => event.stopPropagation()} className="project-link-icon focus-ring" aria-label={`Open live ${project.title} website`} title="Open live website"><Globe2 size={15} aria-hidden="true" /></a>}
        </div>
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
