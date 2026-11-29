import portrait from '@/assets/images/portrait.jpg'
import { aboutContent, aboutTitleId } from '@/data/about'
import { skills, skillsLabel } from '@/data/skills'
import { useLanguage } from '@/hooks/useLanguage'
import ProfilePhoto from '@/components/features/ProfilePhoto'
import Section from '@/components/layout/Section'
import SectionLabel from '@/components/ui/SectionLabel'
import Tag from '@/components/ui/Tag'

export default function About() {
  const { language } = useLanguage()
  const { label, heading, headingAccent, biography, portraitAlt } = aboutContent[language]

  return (
    <Section
      id="about"
      className="mt-20 scroll-mt-[72px] py-20"
      labelledBy={aboutTitleId}
    >
      <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
        <div className="relative flex justify-center md:col-span-5">
          <ProfilePhoto src={portrait} alt={portraitAlt} />
        </div>
        <div className="md:col-span-7 md:pl-12">
          <SectionLabel>{label}</SectionLabel>
          <h2
            className="mb-6 mt-0 font-heading text-2xl leading-[1.2] font-semibold text-foreground md:text-[32px] md:tracking-[-0.01em]"
            id={aboutTitleId}
          >
            {heading}
            <span>{headingAccent}</span>
          </h2>
          <p className="mb-6 mt-0 text-base leading-relaxed text-muted">{biography}</p>
          <ul className="mt-8 flex list-none flex-wrap gap-3 p-0" aria-label={skillsLabel[language]}>
            {skills.map((skill) => (
              <Tag key={skill}>{skill}</Tag>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  )
}
