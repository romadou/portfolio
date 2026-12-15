import Button from '@/components/ui/Button'
import { CodeIcon, ExternalLinkIcon, LockIcon } from '@/components/ui/Icons'
import Tag from '@/components/ui/Tag'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
  interfacesLabel: string
  techStackLabel: string
}

function renderFormattedDescription(text: string, projectName: string) {
  const escapedName = projectName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const pattern = new RegExp(`(${escapedName}|pgvector)`, 'g')
  const parts = text.split(pattern)

  return parts.map((part, index) => {
    if (part === projectName) {
      return (
        <strong key={`${part}-${index}`} className="font-semibold text-foreground">
          {part}
        </strong>
      )
    }
    if (part === 'pgvector') {
      return (
        <code
          key={`${part}-${index}`}
          className="rounded border border-outline-variant/40 bg-surface-lowest/80 px-1.5 py-0.5 font-mono text-[0.85em] text-rose-light"
        >
          {part}
        </code>
      )
    }
    return part
  })
}

export default function ProjectCard({
  project,
  interfacesLabel,
  techStackLabel,
}: ProjectCardProps) {
  const hasLinks = Boolean(project.links && project.links.length > 0)

  return (
    <article className="surface-card glow-effect group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-rose/45 sm:p-7">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 size-56 rounded-full bg-rose/8 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative flex flex-col">
        <div className="mb-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant/55 bg-surface-lowest/70 px-3 py-1 font-mono text-[11px] leading-none font-semibold tracking-[0.08em] text-foreground/85 uppercase">
            <span className="size-1.5 rounded-full bg-rose" aria-hidden="true" />
            {project.category}
          </span>
        </div>

        <div className="mb-4 flex items-center gap-3.5">
          {project.logo && (
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-outline-variant/45 bg-surface-lowest/85 p-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-colors duration-300 group-hover:border-rose/45">
              <img
                src={project.logo}
                alt={project.logoAlt ?? `${project.name} logo`}
                className="size-full object-contain"
              />
            </div>
          )}
          <div>
            <h2 className="m-0 font-heading text-2xl leading-[1.15] font-semibold tracking-[-0.02em] text-foreground">
              {project.name}
            </h2>
            <p className="mt-1 mb-0 font-mono text-xs font-medium tracking-[0.04em] text-muted">
              {project.tagline}
            </p>
          </div>
        </div>

        <p className="mt-0 mb-5 text-sm leading-relaxed text-muted">
          {renderFormattedDescription(project.description, project.name)}
        </p>

        {project.interfaces.length > 0 && (
          <div className="mb-5">
            <p className="mt-0 mb-2 font-mono text-[11px] font-semibold tracking-[0.12em] text-muted/75 uppercase">
              {project.interfacesLabel ?? interfacesLabel}
            </p>
            <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
              {project.interfaces.map((item) => (
                <li
                  key={item}
                  className="rounded-lg border border-outline-variant/40 bg-surface-lowest/75 px-2.5 py-1 font-mono text-xs text-foreground/90"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        )}

        <ul
          className="m-0 flex list-none flex-wrap gap-2 p-0"
          aria-label={`${project.name} ${techStackLabel}`}
        >
          {project.techStack.map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
        </ul>
      </div>

      {(hasLinks || project.status) && (
        <div className="relative mt-6 flex flex-wrap items-center gap-3 border-t border-outline-variant/25 pt-5">
          {hasLinks ? (
            project.links!.map((link) => (
              <Button
                key={link.href}
                variant={link.kind === 'demo' ? 'solid' : 'outline'}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={
                  link.kind === 'demo' ? 'ml-auto px-5 py-2 text-xs' : 'px-4 py-2 text-xs'
                }
              >
                {link.kind === 'github' ? (
                  <CodeIcon width={15} height={15} />
                ) : (
                  <ExternalLinkIcon />
                )}
                <span>{link.label}</span>
              </Button>
            ))
          ) : (
            <div className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/40 bg-surface-lowest/75 px-3.5 py-2 font-mono text-xs text-muted">
              <LockIcon className="shrink-0 text-muted" />
              <span>{project.status}</span>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
