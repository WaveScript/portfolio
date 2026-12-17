import type { Project } from '../../data/projects'
import { Icon } from '../ui/Icon'

export function ProjectLinks({ project }: { project: Project }) {
  return (
    <>
      {project.demo && <a className="btn btn-ghost" href={project.demo} target="_blank" rel="noreferrer">Live demo <Icon name="arrow" /></a>}
      {project.github && <a className="btn btn-ghost" href={project.github} target="_blank" rel="noreferrer">GitHub <Icon name="arrow" /></a>}
    </>
  )
}
