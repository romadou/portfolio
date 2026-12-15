import ProjectCard from '@/components/features/ProjectCard'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import { projectsContent, projectsTitleId } from '@/data/projects'
import { useLanguage } from '@/hooks/useLanguage'

export default function Projects() {
  const { language } = useLanguage()
  const {
    label,
    heading,
    description,
    interfacesLabel,
    techStackLabel,
    projects,
  } = projectsContent[language]

  return (
    <Section
      id="projects"
      className="min-h-[calc(100svh-6rem)] py-12 md:py-16"
      labelledBy={projectsTitleId}
    >
      <div className="mb-10 max-w-2xl">
        <SectionLabel>{label}</SectionLabel>
        <h1
          id={projectsTitleId}
          className="mb-4 mt-0 font-heading text-3xl leading-[1.1] font-bold tracking-[-0.03em] text-foreground sm:text-5xl"
        >
          {heading}
        </h1>
        <p className="m-0 text-sm leading-relaxed text-muted md:text-base">{description}</p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            interfacesLabel={interfacesLabel}
            techStackLabel={techStackLabel}
          />
        ))}
      </div>
    </Section>
  )
}
