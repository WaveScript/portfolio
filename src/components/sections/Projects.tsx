import { useState } from 'react'
import { projects, type Project } from '../../data/projects'
import { ProjectDialog } from '../projects/ProjectDialog'
import { ProjectLinks } from '../projects/ProjectLinks'
import { ProjectMedia } from '../projects/ProjectMedia'
import { Icon } from '../ui/Icon'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects({ onAsk }: { onAsk: (projectName: string) => void }) {
  const [selected, setSelected] = useState<Project | null>(null)
  const [lead, ...rest] = projects
  const second = rest.filter((p) => p.preview || p.screenshot)
  const compact = rest.filter((p) => !p.preview && !p.screenshot)

  const details = (project: Project) => (
    <div className="min-w-0">
      <h3 className="text-4xl tracking-[-0.03em] sm:text-5xl">{project.name}</h3>
      {project.status && <p className="mt-2 text-sm text-lilac">{project.status}</p>}
      <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">{project.summary}</p>
      <ul aria-label="Technology" className="mt-6 flex flex-wrap gap-2">
        {project.stack.map((tech) => <li key={tech} className="rounded-full border border-white/12 px-3 py-1.5 text-xs">{tech}</li>)}
      </ul>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" className="btn btn-primary" onClick={() => setSelected(project)}>View project<span className="sr-only">: {project.name}</span></button>
        <ProjectLinks project={project} />
      </div>
    </div>
  )

  return (
    <section id="projects" tabIndex={-1} aria-label="Featured projects" className="section outline-none">
      <div className="shell">
        <SectionHeading title="Featured projects" intro="The interactive previews use sample data to show how each interface behaves." />
        <div className="space-y-6">
          <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-charcoal p-5 sm:p-10">
            <div aria-hidden="true" className="pointer-events-none absolute -top-40 right-0 size-[36rem] bg-[radial-gradient(closest-side,rgb(139_108_240/0.18),transparent)]" />
            <div className="relative grid items-start gap-10 lg:grid-cols-[0.75fr_1.25fr]">
              {details(lead)}
              <div className="min-w-0"><ProjectMedia project={lead} /></div>
            </div>
          </article>
          {second.map((project) => (
            <article key={project.id} className="grid items-center gap-10 rounded-[2rem] border border-white/10 bg-charcoal p-5 sm:p-10 lg:grid-cols-2">
              {details(project)}
              <div className="min-w-0 lg:order-first"><ProjectMedia project={project} /></div>
            </article>
          ))}
          <div className="grid gap-6 md:grid-cols-2">
            {compact.map((project) => (
              <article key={project.id} className="group rounded-[2rem] border border-white/10 bg-charcoal transition-colors hover:border-violet/60">
                <button type="button" onClick={() => setSelected(project)} className="flex h-full min-h-56 w-full flex-col justify-between gap-10 rounded-[2rem] p-7 text-left sm:p-10">
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-display text-3xl tracking-tight sm:text-4xl">{project.name}</span>
                    <Icon name="arrow" className="size-6 shrink-0 text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-lilac" />
                  </span>
                  <span className="text-muted">{project.summary}</span>
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
      {selected && (
        <ProjectDialog project={selected} onClose={() => setSelected(null)} onAsk={() => { setSelected(null); onAsk(selected.name) }} />
      )}
    </section>
  )
}
