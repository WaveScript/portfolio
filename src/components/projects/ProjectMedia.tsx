import type { Project } from '../../data/projects'
import { EstalytixPreview } from './EstalytixPreview'
import { SwiiftPreview } from './SwiiftPreview'

export function ProjectMedia({ project }: { project: Project }) {
  if (project.screenshot) {
    return <img src={project.screenshot} alt={`${project.name} interface`} loading="lazy" decoding="async" width={1600} height={1000} className="aspect-[16/10] w-full rounded-2xl border border-white/12 object-cover object-top" />
  }
  if (project.preview === 'estalytix') return <EstalytixPreview />
  if (project.preview === 'swiift') return <SwiiftPreview />
  return null
}
