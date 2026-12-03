import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { Project } from '../../types'
import Chip from '../ui/Chip'
import CountUp from '../ui/CountUp'
import Reveal from '../ui/Reveal'
import ProjectVisual from './ProjectVisual'

interface ProjectCardProps {
  project: Project
  index?: number // position in its grid, to stagger the entrance
}

export default function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const metric = project.metrics.find((item) => item.status !== 'pending')

  return (
    <Reveal delay={(index % 3) * 0.1} className="h-full">
    <article
      className="group surface-card spotlight card-lift flex h-full flex-col overflow-hidden"
     
    >
      <Link
        to={`/projects/${project.slug}`}
        className="flex h-full flex-col focus-visible:outline-offset-[-2px]"
      >
        <ProjectVisual project={project} />

        <div className="flex flex-1 flex-col p-6">
          <p className="font-mono text-xs tracking-[0.18em] text-ink-muted uppercase">
            {project.category === 'professional' ? 'Professional work' : 'Personal project'}
          </p>

          <h3 className="mt-4 text-xl transition-colors group-hover:text-accent-strong">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{project.summary}</p>

          {metric ? (
            <p className="mt-5 border-l-2 border-accent pl-3">
              <span className="block font-mono text-xs tracking-[0.12em] text-ink-muted uppercase">
                {metric.label}
              </span>
              <span className="mt-1 block text-lg font-semibold text-ink">
                <CountUp value={metric.value} />
              </span>
              {metric.note ? (
                <span className="mt-1 block text-xs text-ink-muted">{metric.note}</span>
              ) : null}
            </p>
          ) : null}

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li key={tag}>
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>

          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink transition-colors group-hover:text-accent">
            View case study
            <ArrowUpRight
              className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </Link>
    </article>
    </Reveal>
  )
}
