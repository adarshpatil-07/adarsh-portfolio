
import { useEffect, useState } from 'react'
import { ArrowUpRight, ExternalLink, Globe2, GitBranch, Pin, X } from 'lucide-react'
import { Link } from 'react-router-dom'

import { portfolio, type Project } from '../../data/portfolio'
import selfHealPreview from '../projects/selfheal-agent.png'

function getProjectImage(project: Project) {
  return project.id === 'selfheal-agent' ? selfHealPreview : project.image
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="15"
      height="15"
      aria-hidden="true"
      fill="currentColor"
    >
      <path d="M8 0C3.58 0 0 3.64 0 8.13c0 3.59 2.29 6.63 5.47 7.7.4.08.55-.18.55-.39 0-.19-.01-.83-.01-1.51-2.01.45-2.53-.5-2.69-.96-.09-.24-.48-.96-.82-1.15-.28-.16-.68-.56-.01-.57.63-.01 1.08.59 1.23.84.72 1.24 1.87.89 2.33.68.07-.53.28-.89.51-1.1-1.78-.21-3.64-.91-3.64-4.02 0-.89.31-1.62.82-2.19-.08-.2-.36-1.04.08-2.16 0 0 .67-.22 2.2.84A7.4 7.4 0 0 1 8 3.83c.68 0 1.36.09 2 .28 1.53-1.06 2.2-.84 2.2-.84.44 1.12.16 1.96.08 2.16.51.57.82 1.3.82 2.19 0 3.12-1.87 3.81-3.65 4.02.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.47.55.39A8.01 8.01 0 0 0 16 8.13C16 3.64 12.42 0 8 0Z" />
    </svg>
  )
}

function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  const featuredProjects = portfolio.projects.filter(
    (project) => project.featured
  )

  useEffect(() => {
    if (!selectedProject) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('keydown', handleEscape)
    }
  }, [selectedProject])

  return (
    <section id="projects" className="scroll-mt-16 pb-12 pt-8">
      <div className="page-container">
        <div className="relative py-2.5">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[var(--ink)]">
            Projects
          </h2>
        </div>

        <div className="relative">
          <div className="dotted-h" />
          <span className="anchor-dot -left-px -top-px" aria-hidden="true" />
          <span className="anchor-dot -right-px -top-px" aria-hidden="true" />
        </div>

        <div className="relative pt-7">
          <div
            className="pointer-events-none absolute bottom-0 left-1/2 top-0 hidden -translate-x-1/2 md:block"
            aria-hidden="true"
          >
            <div className="dotted-v h-full" />
          </div>

          <div className="grid grid-cols-1 gap-x-10 gap-y-10 pb-8 md:grid-cols-2 md:gap-y-0">
            {featuredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </div>

          <div className="relative hidden md:block" aria-hidden="true">
            <div className="dotted-h" />
            <span className="anchor-dot -left-px -top-px" />
            <span className="anchor-dot -right-px -top-px" />
            <span className="anchor-dot left-1/2 -top-px -translate-x-1/2" />
          </div>
        </div>

        <div className="relative">
          <div className="dotted-h" />
          <span className="anchor-dot -left-px -top-px" aria-hidden="true" />
          <span className="anchor-dot -right-px -top-px" aria-hidden="true" />

          <div className="flex justify-center">
            <Link
              to="/projects"
              className="para-view-all-wrap group focus-ring rounded-[11px]"
            >
              <span className="para-view-all-ring" aria-hidden="true" />

              <span className="para-view-all-btn">
                <span>View all projects</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </span>
            </Link>
          </div>
        </div>
      </div>

      {selectedProject && (
        <div
          className="modal-backdrop fixed inset-0 z-[60] flex items-center justify-center px-5 py-8"
          role="presentation"
          onMouseDown={() => setSelectedProject(null)}
        >
          <div
            className="surface max-h-full w-full max-w-2xl overflow-y-auto rounded-xl p-5 shadow-[var(--shadow-md)] sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between gap-4">
              <div>
                <span className="font-mono-meta text-xs text-[var(--ink-muted)]">
                  #{selectedProject.num}
                </span>

                <h3
                  id="project-dialog-title"
                  className="mt-1 font-display text-2xl font-bold text-[var(--ink)]"
                >
                  {selectedProject.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="focus-ring rounded-md p-1.5 text-[var(--ink-muted)] transition-colors hover:bg-[var(--bg-muted)] hover:text-[var(--ink)]"
                aria-label="Close project details"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <p className="mb-5 leading-relaxed text-[var(--ink-secondary)]">
              {selectedProject.description}
            </p>

            <p className="mb-5 rounded-md bg-[var(--bg-muted)] px-3 py-2 text-sm text-[var(--ink-secondary)]">
              {selectedProject.highlight}
            </p>

            <div className="mb-5 space-y-4">
              <div>
                <h4 className="mb-2 font-mono-meta text-xs text-[var(--ink-muted)]">
                  Categories
                </h4>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-[var(--border)] bg-[var(--bg-muted)] px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink-secondary)]"
                    >
                      {category}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="mb-2 font-mono-meta text-xs text-[var(--ink-muted)]">
                  Tech stack
                </h4>

                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.stack.map((technology) => (
                    <span
                      key={technology}
                      className="rounded border border-[var(--border)] px-2.5 py-0.5 font-mono-meta text-xs text-[var(--ink)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={selectedProject.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--ink)] px-4 text-sm font-medium text-[var(--bg)]"
              >
                <GitBranch size={15} aria-hidden="true" />
                View Source
              </a>

              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-ring inline-flex h-9 items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-4 text-sm font-medium text-[var(--ink)]"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}

type ProjectCardProps = {
  project: Project
  onOpen: () => void
}

function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const statusColor =
    project.status === 'Live' ? 'var(--emerald)' : 'var(--accent)'

  return (
    <article
      className="group flex cursor-pointer flex-col rounded-xl focus-ring"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen()
        }
      }}
    >
      <div className="para-preview-box">
        <div
          className="para-hover-bg"
          style={{ background: project.hoverGradient }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex min-h-6 items-center justify-end">
          <span
            className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-[var(--preview-border)] text-[var(--ink-muted)]"
            title={project.status === 'Pinned' ? 'Pinned project' : project.status}
          >
            <Pin size={14} aria-hidden="true" />
          </span>
        </div>

        <div className="para-shot-frame">
          {getProjectImage(project) ? (
            <img
              src={getProjectImage(project) as string}
              alt={`${project.title} preview`}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="project-image-fallback">
              <span>{project.title}</span>
              <small>Project preview</small>
            </div>
          )}
        </div>
      </div>

      <div className="mt-4 flex flex-1 flex-col px-0.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-[18px] font-bold leading-tight text-[var(--ink)]">
            {project.title}
          </h3>

          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink-secondary)]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ background: statusColor }}
              aria-hidden="true"
            />
            {project.status}
          </span>
        </div>

        <p className="mt-2 flex-1 pr-2 text-[14.5px] leading-relaxed text-[var(--ink-secondary)]">
          {project.tagline}
        </p>

        <div className="mt-3.5 flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((technology) => (
              <span
                key={technology}
                className="surface-muted rounded px-2 py-0.5 font-mono-meta text-xs text-[var(--ink-muted)]"
              >
                {technology}
              </span>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <a
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => event.stopPropagation()}
              className="project-link-icon focus-ring"
              aria-label={`Open ${project.title} on GitHub`}
              title="View source on GitHub"
            >
              <GitHubIcon />
            </a>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(event) => event.stopPropagation()}
                className="project-link-icon focus-ring"
                aria-label={`Open live ${project.title} website`}
                title="Open live website"
              >
                <Globe2 size={15} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

export default Projects
